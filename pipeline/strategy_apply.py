"""Puts publish/schedule/strategy-2027.json into the Hub's calendar (owner's decision of 26 Dec 2026).

  python pipeline/strategy_apply.py apply [--from 2026-12-27] [--to 2026-12-27] [--dry]     # re-runnable: it changes only what differs
  python pipeline/strategy_apply.py check [--from …] [--to …]                               # the live calendar against the plan

A film already planned keeps its posts: only their time changes (PATCH scheduledFor). A film never planned (Quran, hadith) gets its posts with the
targets of hub_schedule.py: Quran on Facebook, Instagram and TikTok, hadith also as a YouTube Short. YouTube posts get their cover afterwards
(pipeline/yt_cover.py), and films longer than 90 s become videos on Facebook (pipeline/fb_long.py). Nothing is cancelled here.

TikTok (owner, 26 Dec): the videos of a day all go up together in the evening, 21:00, 21:05, 21:10 …, whatever the hour of the film on the other
platforms: the account has to be private while the app uploads, and the owner keeps it public the rest of the day.
"""
import collections
import datetime as dt
import json
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import hub_schedule as H  # noqa: E402

PLAN = H.OUTDIR / "strategy-2027.json"
TT_START, TT_STEP = "21:00", 5
ON = ("QUEUED", "RUNNING", "PUBLISHED")
NEXT = [0.0]
KINDS = {"quran": ("FB_REEL", "IG_REEL", "TIKTOK_VIDEO"), "hadith": ("FB_REEL", "IG_REEL", "TIKTOK_VIDEO", "YT_SHORT")}         # as H.targets


def arg(name, default):
    return sys.argv[sys.argv.index(name) + 1] if name in sys.argv else default


def write(method, path, body):
    """The Hub takes about 60 changes a minute from one token: --per-minute (50)."""
    time.sleep(max(0, NEXT[0] - time.monotonic()))
    NEXT[0] = time.monotonic() + 60 / int(arg("--per-minute", 50))
    return H.api(method, path, body)


def read(items, d0, d1):
    """want and live: {(creative, kind): time}, and the live posts themselves."""
    again = {p["id"] for p in json.loads(PLAN.read_text(encoding="utf-8")).get("again", [])}      # a film sent a second time on the owner's word
    posts = [p for p in H.all_posts() if p.get("creative") and p["id"] not in again and p["connector"] != "ETSY" and p["kind"] not in ("FB_STORY", "IG_STORY")]
    owner = {p["id"]: p["creative"]["id"] for p in posts}
    want, new = {}, {}
    days = collections.defaultdict(list)
    for it in items:
        at = f"{it['day']}T{it['at']}"
        keys = [(owner[p["id"]], same(p["kind"])) for p in it.get("posts", [])]
        if it.get("new"):
            keys += [(it["creative_id"], k) for k in KINDS[it["new"]]]
            new[it["creative_id"]] = it
        want.update({k: at for k in keys})
        days[it["day"]] += [(it["at"], k) for k in keys if k[1] == "TIKTOK_VIDEO"]
    for day, L in days.items():
        t0 = dt.datetime.fromisoformat(f"{day}T{TT_START}")
        for i, (_, k) in enumerate(sorted(L)):
            want[k] = (t0 + dt.timedelta(minutes=TT_STEP * i)).strftime("%Y-%m-%dT%H:%M")
    live = {}
    for p in posts:
        if p["status"] in ON and ((p["creative"]["id"], same(p["kind"])) in want or d0 <= (p.get("scheduledFor") or p["createdAt"])[:10] <= d1):
            live[(p["creative"]["id"], same(p["kind"]))] = p
    return want, new, live


def same(kind):
    """On Facebook a film longer than 90 s is a video, not a Reel (pipeline/fb_long.py): the same place in the plan."""
    return "FB_REEL" if kind == "FB_VIDEO" else kind


def when(p):
    return (p.get("scheduledFor") or p["createdAt"])[:16] if p else None


def apply(items, d0, d1, dry):
    want, new, live = read(items, d0, d1)
    made = bad = 0
    for cid, it in new.items():                                      # films never planned
        if any(k[0] == cid for k in live):
            continue
        body = {"when": {"mode": "at", "at": f"{it['day']}T{it['at']}:00.000Z"}, "targets": H.targets({"creative_id": cid, "series": it["new"]})}
        chk = write("POST", f"/creatives/{cid}/plan", {**body, "checkOnly": True})
        no = [(r["kindLabel"], r["errors"]) for r in chk["results"] if not r["ok"]]
        if no or (not dry and not write("POST", f"/creatives/{cid}/plan", body).get("created")):
            bad += 1; print("NOT CREATED", it["day"], it["name"][:50], no, flush=True)
        else:
            made += 1
    if made and not dry:
        want, new, live = read(items, d0, d1)
    now = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M")
    todo = sorted((want[k], k) for k in want if k in live and live[k]["status"] == "QUEUED" and when(live[k]) != want[k] and want[k] > now)
    print(f"{made} films created, {len(todo)} posts to move:", dict(collections.Counter(k[1] for _, k in todo)), flush=True)
    if dry:
        for at, k in todo[:12]:
            print("  ", when(live[k]), "→", at, k[1], live[k]["creative"]["name"][:50])
        return
    done = 0
    for at, k in todo:                                               # nearest days first
        try:
            r = write("PATCH", f"/posts/{live[k]['id']}", {"scheduledFor": at + ":00.000Z"})
            good = when(r.get("post", r)) == at
        except Exception as e:                                       # e.g. it has just started: run again and look
            good, r = False, f"{type(e).__name__} {str(e)[:160]}"
        done += good
        if not good:
            bad += 1; print("NOT MOVED", at, k, str(r)[:200], flush=True)
        if done % 50 == 0:
            print(f"{done}/{len(todo)}", flush=True)
    print(f"{done} posts moved, {bad} not done")


def check(items, d0, d1):
    want, new, live = read(items, d0, d1)
    miss = [(k, want[k], when(live.get(k))) for k in want if when(live.get(k)) != want[k] and not (live.get(k) and live[k]["status"] == "PUBLISHED")]
    extra = [(k, when(live[k])) for k in live if k not in want]
    quran = {it["creative_id"] for it in items if it["type"] == "quran"}
    print(f"{len(want)} posts in the plan, {len(live)} in the calendar, {len(miss)} different, {len(extra)} not in the plan,",
          f"{sum(1 for k in live if k[0] in quran and k[1].startswith('YT'))} Quran posts on YouTube")
    for m in miss[:12]:
        print("  different:", m)
    for m in extra[:12]:
        print("  not in the plan:", m)


if __name__ == "__main__":
    a, b = arg("--from", "2026-12-27"), arg("--to", "2099-01-01")
    its = [o for o in json.loads(PLAN.read_text(encoding="utf-8"))["items"] if a <= o["day"] <= b]
    apply(its, a, b, "--dry" in sys.argv) if sys.argv[1] == "apply" else check(its, a, b)
