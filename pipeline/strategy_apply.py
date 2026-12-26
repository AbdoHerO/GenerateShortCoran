"""Puts publish/schedule/strategy-2027.json into the Hub's calendar (owner's decision of 26 Dec 2026).

  python pipeline/strategy_apply.py apply [--from 2026-12-27] [--to 2026-12-27] [--dry]     # re-runnable, state in strategy-2027_state.json
  python pipeline/strategy_apply.py check [--from …] [--to …]                               # the live calendar against the plan

A film already planned keeps its posts: only their time changes (PATCH scheduledFor). A film never planned (Quran, hadith) gets its posts with the
targets of hub_schedule.py: Quran on Facebook, Instagram and TikTok, hadith also as a YouTube Short. YouTube posts get their cover afterwards
(pipeline/yt_cover.py). Nothing is cancelled here.
"""
import concurrent.futures as cf
import json
import sys
import threading
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import hub_schedule as H  # noqa: E402

PLAN, STATE, LOCK = H.OUTDIR / "strategy-2027.json", H.OUTDIR / "strategy-2027_state.json", threading.Lock()
RUNNING = H.ROOT / "out" / "strategy-2027_running.json"          # the state while a run lasts (git-ignored); copied to STATE at the end


def arg(name, default):
    return sys.argv[sys.argv.index(name) + 1] if name in sys.argv else default


PACE, NEXT, COVERS, COVERED_AT = threading.Lock(), [0.0], {}, {}


def write(method, path, body):
    """The Hub takes about 60 changes a minute from one token: --per-minute (50) for all threads together."""
    with PACE:
        wait = NEXT[0] - time.monotonic()
        if wait > 0:
            time.sleep(wait)
        NEXT[0] = time.monotonic() + 60 / int(arg("--per-minute", 50))
    return H.api(method, path, body)


def covers():
    f = H.OUTDIR / "yt_covers.json"
    c = json.loads(f.read_text(encoding="utf-8")) if f.exists() else {}
    COVERED_AT.update({v["new"]: v["at"] for v in c.values()})
    return {k: v["new"] for k, v in c.items()}


def live_id(pid, cov):
    """yt_cover.py replaces a YouTube post by a new one with its cover: follow it."""
    while pid in cov:
        pid = cov[pid]
    return pid


def one(it, state, dry):
    at = f"{it['day']}T{it['at']}:00.000Z"
    out = []
    for p in it.get("posts", []):
        pid = live_id(p["id"], COVERS)
        now = state["moved"].get(pid) or (COVERED_AT[pid] if pid in COVERED_AT else p["from"])       # where the live post stands
        if now[:16] == at[:16]:
            continue
        if not dry:
            r = write("PATCH", f"/posts/{pid}", {"scheduledFor": at})
            r = r.get("post", r)
            if (r.get("scheduledFor") or "")[:16] != at[:16]:
                return False, f"{at[:16]} {it['name'][:40]} {p['kind']}: not moved {str(r)[:160]}"
            with LOCK:
                state["moved"][pid] = at
        out.append(p["kind"])
    if it.get("new") and it["creative_id"] not in state["created"]:
        cid = it["creative_id"]
        there = H.api("GET", f"/creatives/{cid}/posts")
        posts = [p for p in (there.get("posts") if isinstance(there, dict) else there) or [] if p["status"] in ("QUEUED", "RUNNING", "PUBLISHED")]
        want = {t["kind"] for t in H.targets({"creative_id": cid, "series": it["new"]})}
        if posts and {p["kind"] for p in posts if "STORY" not in p["kind"]} == want and all((p.get("scheduledFor") or "")[:16] == at[:16] for p in posts):
            with LOCK:                                                # made by a run that was cut off
                state["created"][cid] = {"at": at, "posts": [p["id"] for p in posts]}
            return True, f"{at[:16]} {it['name'][:46]} was there already"
        busy = [p["kind"] for p in posts]
        if busy:
            return False, f"{at[:16]} {it['name'][:40]}: has posts already {busy}"
        body = {"when": {"mode": "at", "at": at}, "targets": H.targets({"creative_id": cid, "series": it["new"]})}
        chk = write("POST", f"/creatives/{cid}/plan", {**body, "checkOnly": True})
        bad = [(r["kindLabel"], r["errors"]) for r in chk["results"] if not r["ok"]]
        if bad:
            return False, f"{at[:16]} {it['name'][:40]}: refused {bad}"
        if not dry:
            res = write("POST", f"/creatives/{cid}/plan", body)
            if not res.get("created"):
                return False, f"{at[:16]} {it['name'][:40]}: not created {str(res)[:200]}"
            with LOCK:
                state["created"][cid] = {"at": at, "posts": res.get("postIds")}
        out += ["new " + t["kind"] for t in body["targets"]]
    return True, f"{at[:16]} {it['type']:8} {it['name'][:46]} {' '.join(out) or 'in place'}"


def apply(items, dry):
    COVERS.update(covers())
    state = {"moved": {}, "created": {}}
    for f in (STATE, RUNNING):
        if f.exists():
            for k, v in json.loads(f.read_text(encoding="utf-8")).items():
                state[k].update(v)
    ok, bad = 0, []
    with cf.ThreadPoolExecutor(int(arg("--threads", 4))) as ex:
        futs = {ex.submit(one, it, state, dry): it for it in items if it.get("posts") or it.get("new")}
        for i, f in enumerate(cf.as_completed(futs), 1):
            try:
                good, line = f.result()
            except Exception as e:                                   # the state keeps what is done: run again
                good, line = False, f"{futs[f]['day']} {futs[f]['name'][:40]}: {type(e).__name__} {str(e)[:200]}"
            ok += good
            if not good:
                bad.append(line)
            if len(items) < 15 or not good:
                print(line, flush=True)
            if i % 10 == 0 and not dry:
                with LOCK:
                    RUNNING.write_text(json.dumps(state, indent=0), encoding="utf-8")
                print(f"{i}/{len(futs)}", flush=True)
    if not dry:
        STATE.write_text(json.dumps(state, indent=0), encoding="utf-8")
        RUNNING.unlink(missing_ok=True)
    print(f"{'dry: ' if dry else ''}{ok} films done, {len(bad)} not done")


def check(items, d0, d1):
    live = {}
    for p in H.all_posts():
        if p["status"] in ("QUEUED", "RUNNING", "PUBLISHED") and p.get("creative") and p["kind"] not in ("FB_STORY", "IG_STORY", "NEW_LISTING"):
            t = p.get("scheduledFor") or p["createdAt"]
            if d0 <= t[:10] <= d1 and p["connector"] != "ETSY":
                live[(p["creative"]["id"], p["kind"])] = t[:16]
    want = {}
    kinds = {"FB": "FB_REEL", "IG": "IG_REEL", "YTS": "YT_SHORT"}
    state = json.loads(STATE.read_text(encoding="utf-8")) if STATE.exists() else {"created": {}}
    cr = {}
    for p in H.all_posts():
        if p.get("creative"):
            cr[p["id"]] = p["creative"]["id"]
    for it in items:
        at = f"{it['day']}T{it['at']}"
        for p in it.get("posts", []):
            want[(cr.get(p["id"]), p["kind"])] = at
        if it.get("new") and it["creative_id"] in state["created"]:
            for k in ["FB_REEL", "IG_REEL", "TIKTOK_VIDEO"] + (["YT_SHORT"] if it["new"] == "hadith" else []):
                want[(it["creative_id"], k)] = at
        elif it.get("new"):
            want[(it["creative_id"], "NOT CREATED")] = at
    miss = [(k, want[k], live.get(k)) for k in want if live.get(k) != want[k]]
    extra = [(k, live[k]) for k in live if k not in want]
    quran_ids = {it["creative_id"] for it in items if it["type"] == "quran"}
    print(f"{len(want)} posts in the plan, {len(live)} in the calendar, {len(miss)} different, {len(extra)} not in the plan,",
          f"{sum(1 for k in live if k[0] in quran_ids and k[1].startswith('YT'))} Quran posts on YouTube")
    for m in miss[:12]:
        print("  different:", m)
    for m in extra[:12]:
        print("  not in the plan:", m)


if __name__ == "__main__":
    d0, d1 = arg("--from", "2026-12-27"), arg("--to", "2099-01-01")
    its = [o for o in json.loads(PLAN.read_text(encoding="utf-8"))["items"] if d0 <= o["day"] <= d1]
    apply(its, "--dry" in sys.argv) if sys.argv[1] == "apply" else check(its, d0, d1)
