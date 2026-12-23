"""Daily publishing plan on Creative Hub: 4 reels a day (owner decision 2026-12-20).

  08:00  Quran (Coran)           Facebook Reel + Instagram Reel (+ their Stories) + TikTok       — never YouTube
  12:00  Hadith (without_riyaa)  Facebook Reel + Instagram Reel (+ Stories) + TikTok + YouTube Short
  16:00  Podcast (podcast_reels) same as the hadith; once the 38 podcast reels are used, a hadith reel instead
  20:00  Quran (Coran)           as at 08:00

Times are UTC (the hub shows them as such). The Quran reels already planned keep their order and are moved to the new
Quran slots; the days after them get Quran reels never published nor planned (final version of each video, surah 2
and the videos named in docs/progress/DECISIONS_NEEDED.md left out). Hadith reels: only `status-ready`
(publish/without_riyaa_status.json). Podcast reels: the « - v2 » versions, in series order.

  python pipeline/hub_schedule.py plan  --from 2026-12-21 --to 2027-01-31   # writes publish/schedule/plan-<from>_<to>.json
  python pipeline/hub_schedule.py apply publish/schedule/plan-….json        # moves and creates (resumable; state file)
  python pipeline/hub_schedule.py check publish/schedule/plan-….json        # compares the hub calendar with the plan
  python pipeline/hub_schedule.py insert publish/schedule/plan-….json publish/ledger_stories.json \
         --ids musa_khidr_part1,… --from 2026-12-24 [--dry]        # a story series, one part a day in the 12:00 slot

  python pipeline/hub_schedule.py postpone publish/schedule/plan-….json publish/ledger_stories.json --prefix musa_khidr [--dry]

`postpone` undoes an `insert` whose story is held back: every queued post of the story's creatives (YouTube version
included) is cancelled, the drafts stay, and each hadith reel goes back to the slot it had left.

`insert` (prophet stories, owner request 2026-12-22): each part takes the 12:00 slot of one day; the hadith reel that
held it is not cancelled but moved (its queued posts) to the first free 12:00 slot after the plan. Stories contain
Quran recitation, so they never go to YouTube (Facebook Reel + Instagram Reel + TikTok, like the Quran reels).

TikTok keeps the current behaviour (« Only me » videos) until the owner's TikTok app is audited.
"""
import datetime as dt
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUTDIR = ROOT / "publish" / "schedule"
FB, IG = "cmxb8k37900ec3do2lzzmdf3g", "cmxc1r0bd00003epfy8wuaqe1"      # « بدون رياء - Without Riyaa » page and account
TT, YT = "cmxcb61yr00003dw5ukjp9mbr", "cmxc2t4pi00033epfkh9t32t8"      # TikTok jinntales, the owner's YouTube channel
SLOTS = {"q1": "08:00", "hadith": "12:00", "podcast": "16:00", "q2": "20:00"}
QURAN_KINDS = ("FB_REEL", "IG_REEL", "TIKTOK_VIDEO")
# videos named in DECISIONS_NEEDED.md (published drafts to check) and passages blocked there: never added here
DECISION_IDS = {"18_45-49", "18_79-81", "2_97-101", "2_107-110"}
BLOCKED_VERSES = {11: [(13, 13), (15, 17), (41, 49)], 12: [(39, 42), (50, 52), (90, 93)], 13: [(37, 37)]}


def api(method, path, body=None):
    base = os.environ["CREATIVE_HUB_URL"].rstrip("/") + "/api/agent/v1"
    req = urllib.request.Request(base + path, method=method, data=None if body is None else json.dumps(body).encode(),
                                 headers={"Authorization": "Bearer " + os.environ["CREATIVE_HUB_TOKEN"],
                                          "Content-Type": "application/json", "User-Agent": "creative-hub-agent/1.0"})
    for attempt in range(6):
        try:
            with urllib.request.urlopen(req, timeout=90) as r:
                raw = r.read()
            return json.loads(raw) if raw else {}
        except urllib.error.HTTPError as e:
            if e.code not in (429, 500, 502, 503, 504) or attempt == 5:
                raise RuntimeError(f"{method} {path}: HTTP {e.code} {e.read()[:500]!r}")
            time.sleep(int(e.headers.get("Retry-After") or 0) or 5 * (attempt + 1))
        except (TimeoutError, urllib.error.URLError, ConnectionError) as e:   # slow read or dropped connection
            if attempt == 5 or (method != "GET" and not isinstance(e, ConnectionRefusedError)):
                raise
            time.sleep(5 * (attempt + 1))


def cid_of(url):
    return url.rstrip("/").split("/")[-1]


def all_posts():
    out, off = [], 0
    while True:
        r = api("GET", f"/posts?limit=100&offset={off}")
        out += r["posts"]
        if not r["posts"] or len(out) >= r["total"]:
            return out
        off += len(r["posts"])


def keep5(text):
    """Instagram keeps 5 hashtags: keep the first five, drop the others (the rest of the caption is unchanged)."""
    n = [0]

    def rep(m):
        n[0] += 1
        return m.group(0) if n[0] <= 5 else ""
    t = re.sub(r"#[^\s#]+", rep, text)
    t = "\n".join(re.sub(r"[ \t]+", " ", line).rstrip() for line in t.split("\n"))
    return re.sub(r"\n{3,}", "\n\n", t).strip()


def iso(day, hhmm):
    return f"{day.isoformat()}T{hhmm}:00+00:00"


def quran_pool(used_cids):
    """Final version of each Quran video never published nor planned, in a surah rotation (variety)."""
    led = json.loads((ROOT / "publish" / "ledger.json").read_text(encoding="utf-8"))
    best = {}
    for key, e in led.items():
        if not e.get("url"):                                      # an import that never made a creative
            continue
        vid, ver = key.split("@")[0], int(key.split("@v")[1]) if "@v" in key else 1
        best.setdefault(vid, []).append((ver, e))
    by_surah = {}
    for vid, vs in best.items():
        if vid.split("_r")[0] in DECISION_IDS:
            continue
        if any(cid_of(e["url"]) in used_cids for _, e in vs):     # any version of it already published or planned
            continue
        s, rng = vid.split("_")[0], vid.split("_")[1]
        s, (a, b) = int(s), (int(x) for x in (rng.split("-") + [rng])[:2])
        if s == 2 or any(a <= hi and lo <= b for lo, hi in BLOCKED_VERSES.get(s, [])):
            continue
        ver, e = max(vs, key=lambda x: x[0])
        by_surah.setdefault(s, []).append((a, vid, ver, e))
    order = []
    queues = {s: sorted(v) for s, v in sorted(by_surah.items())}
    while any(queues.values()):
        for s in list(queues):
            if queues[s]:
                a, vid, ver, e = queues[s].pop(0)
                order.append({"video": vid, "version": ver, "creative_id": cid_of(e["url"]), "name": e["creative"]})
    return order


def hadith_pool():
    st = json.loads((ROOT / "publish" / "without_riyaa_status.json").read_text(encoding="utf-8"))
    ready = [r for r in st["creatives"] if r["status"] == "status-ready"]
    cats = {}
    for r in ready:
        rel = ROOT / "out" / "wr" / r["reel"] / "release.json"
        c = json.loads(rel.read_text(encoding="utf-8")).get("categories") if rel.exists() else None
        cats[r["reel"]] = (c or ["?"])[0] if isinstance(c, list) else str(c)
    # newest story episodes and older reels mixed; never the same first category twice in a row
    rest = sorted(ready, key=lambda r: -int(re.sub(r"\D", "", r["reel"]) or 0) % 7919)
    order, last = [], None
    while rest:
        i = next((k for k, r in enumerate(rest) if cats[r["reel"]] != last), 0)
        r = rest.pop(i)
        order.append({"reel": r["reel"], "ledger_key": r["ledger_key"], "creative_id": r["creative_id"]})
        last = cats[r["reel"]]
    return order


def podcast_pool():
    led = json.loads((ROOT / "publish" / "ledger_podcast_reels.json").read_text(encoding="utf-8"))
    keys = sorted((k for k in led if k.endswith("@v2")), key=lambda k: int(re.sub(r"\D", "", k.split("@")[0])))
    return [{"clip": k.split("@")[0], "ledger_key": k, "creative_id": cid_of(led[k]["url"]), "name": led[k]["creative"]}
            for k in keys]


def cmd_plan(d0, d1):
    posts = all_posts()
    used = {p["creative"]["id"] for p in posts if p.get("creative")}
    queued = [p for p in posts if p["status"] == "QUEUED" and p["kind"] in QURAN_KINDS and p.get("scheduledFor")
              and p["accountId"] in (FB, IG, TT)]
    start = dt.datetime.fromisoformat(iso(d0, "00:00"))
    keep = [p for p in queued if dt.datetime.fromisoformat(p["scheduledFor"].replace("Z", "+00:00")) < start]
    move = [p for p in queued if p not in keep]
    by_cr = {}
    for p in sorted(move, key=lambda p: p["scheduledFor"]):
        by_cr.setdefault(p["creative"]["id"], {"name": p["creative"]["name"], "old": p["scheduledFor"], "posts": []})
        by_cr[p["creative"]["id"]]["posts"].append({"id": p["id"], "kind": p["kind"]})
    quran = [{"creative_id": c, **v, "source": "already planned"} for c, v in by_cr.items()]
    days = [d0 + dt.timedelta(days=i) for i in range((d1 - d0).days + 1)]
    need = 2 * len(days) - len(quran)
    extra = quran_pool(used)[:max(0, need)]
    quran += [{"creative_id": e["creative_id"], "name": e["name"], "source": "new", "posts": []} for e in extra]
    hadith, podcast = hadith_pool(), podcast_pool()
    plan, hi, pi = [], 0, 0
    for i, day in enumerate(days):
        for slot, hhmm in SLOTS.items():
            at = iso(day, hhmm)
            if slot in ("q1", "q2"):
                k = 2 * i + (slot == "q2")
                if k < len(quran):
                    plan.append({"at": at, "series": "quran", **quran[k]})
            elif slot == "podcast" and pi < len(podcast):
                plan.append({"at": at, "series": "podcast", "source": "new", **podcast[pi]}); pi += 1
            elif hi < len(hadith):
                plan.append({"at": at, "series": "hadith", "source": "new", **hadith[hi]}); hi += 1
    ids = [p["creative_id"] for p in plan]
    assert len(ids) == len(set(ids)), "a creative is planned twice"
    OUTDIR.mkdir(parents=True, exist_ok=True)
    out = OUTDIR / f"plan-{d0}_{d1}.json"
    summary = {"from": str(d0), "to": str(d1), "slots_utc": SLOTS, "kept_before_start": len({p["creative"]["id"] for p in keep}),
               "counts": {s: sum(1 for p in plan if p["series"] == s) for s in ("quran", "hadith", "podcast")},
               "quran_moved": sum(1 for p in plan if p["series"] == "quran" and p["source"] != "new"),
               "quran_new": sum(1 for p in plan if p["series"] == "quran" and p["source"] == "new")}
    out.write_text(json.dumps({"summary": summary, "items": plan}, ensure_ascii=False, indent=1), encoding="utf-8")
    print(out.relative_to(ROOT), json.dumps(summary, ensure_ascii=False))


def targets(item):
    cr = api("GET", f"/creatives/{item['creative_id']}")
    cap = next((t["body"] for t in cr["texts"] if t["label"] == "Instagram caption"), "")
    tg = [{"accountId": FB, "kind": "FB_REEL", "template": {"captionLabel": "Instagram", "hashtags": False}},
          {"accountId": IG, "kind": "IG_REEL", "template": {"captionLabel": "Instagram", "hashtags": False, "shareToFeed": True},
           "overrides": {"caption": keep5(cap)}},
          {"accountId": TT, "kind": "TIKTOK_VIDEO", "template": {"privacyLevel": "SELF_ONLY"}}]
    if item["series"] == "hadith":
        tg.append({"accountId": YT, "kind": "YT_SHORT", "template": {"titleLabel": "YouTube title", "descriptionLabel":
                   "YouTube description", "categoryId": "27", "privacy": "public"}})
    elif item["series"] == "podcast":                     # « علاقات - <title> - cNN - v2 »
        title = re.sub(r"^علاقات - ", "", re.sub(r" - c\d+ - v\d+$", "", cr["name"])).strip()
        tg.append({"accountId": YT, "kind": "YT_SHORT", "template": {"categoryId": "27", "privacy": "public"},
                   "overrides": {"title": f"{title} | علاقات"[:100], "description": cap}})
    return tg


def cmd_apply(path):
    plan = json.loads(Path(path).read_text(encoding="utf-8"))
    sf = Path(path).with_name(Path(path).name.replace("plan-", "state-"))
    state = json.loads(sf.read_text(encoding="utf-8")) if sf.exists() else {}
    now = dt.datetime.now(dt.timezone.utc)
    for n, item in enumerate(plan["items"], 1):
        key = f"{item['at']}|{item['creative_id']}"
        if state.get(key, {}).get("done"):
            continue
        if dt.datetime.fromisoformat(item["at"]) <= now + dt.timedelta(minutes=10):
            state[key] = {"done": False, "error": "time already passed"}; continue
        try:
            if item["series"] == "quran" and item["source"] != "new":
                for p in item["posts"]:
                    api("PATCH", f"/posts/{p['id']}", {"scheduledFor": item["at"]})
                state[key] = {"done": True, "moved": [p["id"] for p in item["posts"]]}
            else:
                tg = targets(item)
                chk = api("POST", f"/creatives/{item['creative_id']}/plan", {"when": {"mode": "at", "at": item["at"]},
                                                                            "targets": tg, "checkOnly": True})
                bad = [(r["kindLabel"], r["errors"]) for r in chk["results"] if not r["ok"]]
                if bad:
                    state[key] = {"done": False, "error": f"check failed: {bad}"}
                else:
                    res = api("POST", f"/creatives/{item['creative_id']}/plan", {"when": {"mode": "at", "at": item["at"]},
                                                                                "targets": tg})
                    state[key] = {"done": bool(res.get("created")), "result": res.get("posts") or res.get("results")}
        except Exception as e:                                   # noqa: BLE001 — keep going, report at the end
            state[key] = {"done": False, "error": str(e)[:400]}
        sf.write_text(json.dumps(state, ensure_ascii=False, indent=1), encoding="utf-8")
        if n % 20 == 0 or not state[key]["done"]:
            print(f"  {n}/{len(plan['items'])} {item['at']} {item['series']}: {'ok' if state[key]['done'] else state[key]['error']}",
                  flush=True)
    done = sum(1 for v in state.values() if v.get("done"))
    print(f"applied: {done}/{len(plan['items'])} done; state {sf}")


def cmd_check(path):
    plan = json.loads(Path(path).read_text(encoding="utf-8"))
    d0 = plan["summary"]["from"]
    d1 = max([plan["summary"]["to"]] + [it["at"][:10] for it in plan["items"]])
    cal = api("GET", f"/calendar?from={d0}T00:00:00Z&to={d1}T23:59:59Z")["events"]
    got = {}
    for e in cal:
        if e.get("creative") and e["accountId"] in (FB, IG, TT, YT) and e["status"] in ("QUEUED", "PLANNED"):
            got.setdefault((e["at"][:16], e["creative"]["id"]), set()).add(e["kind"])
    bad = 0
    for item in plan["items"]:
        yt = item["series"] in ("hadith", "podcast")
        want = set(QURAN_KINDS) | ({"YT_SHORT"} if yt else set())
        have = got.get((item["at"][:16], item["creative_id"]), set())
        if not want <= have or (not yt and "YT_SHORT" in have):
            bad += 1
            print("  MISMATCH", item["at"], item["series"], item.get("name") or item.get("reel") or item.get("clip"), sorted(have))
    per_day = {}
    for (at, _), kinds in got.items():
        per_day.setdefault(at[:10], set()).add(at[11:16])
    print(f"checked {len(plan['items'])} planned reels: {bad} mismatch(es); slots per day: "
          f"{sorted({tuple(sorted(v)) for v in per_day.values()})}")


def cmd_insert(path, ledger_path, ids, d0, dry=False):
    plan = json.loads(Path(path).read_text(encoding="utf-8"))
    sf = Path(path).with_name(Path(path).name.replace("plan-", "state-"))
    state = json.loads(sf.read_text(encoding="utf-8")) if sf.exists() else {}
    led = json.loads(Path(ledger_path).read_text(encoding="utf-8"))
    hh = SLOTS["hadith"]
    now = dt.datetime.now(dt.timezone.utc)
    taken = {it["at"] for it in plan["items"] if it["at"][11:16] == hh}
    planned = {it["creative_id"] for it in plan["items"]}
    free = dt.date.fromisoformat(plan["summary"]["to"]) + dt.timedelta(days=1)
    stories, moves = [], []
    for i, k in enumerate(ids):
        at = iso(d0 + dt.timedelta(days=i), hh)
        if dt.datetime.fromisoformat(at) <= now + dt.timedelta(hours=1):
            raise SystemExit(f"{at} is too close or already passed")
        cid = cid_of(led[k]["url"])
        if cid in planned:
            raise SystemExit(f"{k} is already in the plan")
        stories.append({"at": at, "series": "story", "source": "new", "story": k, "creative_id": cid, "name": led[k]["creative"]})
        old = next((it for it in plan["items"] if it["at"] == at), None)
        if old:
            if old["series"] != "hadith":
                raise SystemExit(f"{at} holds a {old['series']} item, not a hadith reel")
            while iso(free, hh) in taken:
                free += dt.timedelta(days=1)
            moves.append((old, iso(free, hh))); taken.add(iso(free, hh)); free += dt.timedelta(days=1)
    for st in stories:                                   # check every story target first: nothing moves if one fails
        chk = api("POST", f"/creatives/{st['creative_id']}/plan", {"when": {"mode": "at", "at": st["at"]},
                                                                  "targets": targets(st), "checkOnly": True})
        bad = [(r["kindLabel"], r["errors"]) for r in chk["results"] if not r["ok"]]
        print(f"  check {st['at'][:16]} {st['story']}: {'ok' if not bad else bad}")
        if bad:
            raise SystemExit("a story target failed the check: nothing was changed")
    posts = all_posts()
    for old, new_at in moves:
        q = [p for p in posts if p.get("creative") and p["creative"]["id"] == old["creative_id"] and p["status"] == "QUEUED"
             and (p.get("scheduledFor") or "")[:16] == old["at"][:16]]
        print(f"  move {old.get('reel')} {old['at'][:16]} -> {new_at[:16]} ({len(q)} posts)")
        if dry:
            continue
        for p in q:
            api("PATCH", f"/posts/{p['id']}", {"scheduledFor": new_at})
        state[f"{new_at}|{old['creative_id']}"] = {"done": True, "moved": [p["id"] for p in q], "from": old["at"]}
        old["moved_from"], old["at"] = old["at"], new_at
    for st in stories:
        if dry:
            continue
        res = api("POST", f"/creatives/{st['creative_id']}/plan", {"when": {"mode": "at", "at": st["at"]}, "targets": targets(st)})
        state[f"{st['at']}|{st['creative_id']}"] = {"done": bool(res.get("created")), "result": res.get("posts") or res.get("results")}
        print(f"  planned {st['at'][:16]} {st['story']}: {'ok' if res.get('created') else res}")
        plan["items"].append(st)
    if dry:
        return
    plan["items"].sort(key=lambda it: it["at"])
    plan["summary"].setdefault("inserted", []).append({"ledger": Path(ledger_path).name, "ids": ids, "from": str(d0),
                                                       "hadith_moved": [{"reel": o.get("reel"), "from": o["moved_from"],
                                                                         "to": o["at"]} for o, _ in moves]})
    plan["summary"]["counts"]["story"] = sum(1 for it in plan["items"] if it["series"] == "story")
    Path(path).write_text(json.dumps(plan, ensure_ascii=False, indent=1), encoding="utf-8")
    sf.write_text(json.dumps(state, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"inserted {len(stories)} stories, moved {len(moves)} hadith reels; {path}")


def cmd_postpone(path, ledger_path, prefix, dry=False):
    plan = json.loads(Path(path).read_text(encoding="utf-8"))
    sf = Path(path).with_name(Path(path).name.replace("plan-", "state-"))
    state = json.loads(sf.read_text(encoding="utf-8")) if sf.exists() else {}
    led = json.loads(Path(ledger_path).read_text(encoding="utf-8"))
    cids = {cid_of(e["url"]): k for k, e in led.items() if k.startswith(prefix) and e.get("url")}
    posts, soon = all_posts(), dt.datetime.now(dt.timezone.utc) + dt.timedelta(minutes=15)
    mine = [p for p in posts if p.get("creative") and p["creative"]["id"] in cids and p["status"] == "QUEUED"]
    stories = [it for it in plan["items"] if it["series"] == "story" and it["creative_id"] in cids]
    freed = {it["at"] for it in stories}
    back = [it for it in plan["items"] if it["series"] == "hadith" and it.get("moved_from") in freed]
    for p in sorted(mine, key=lambda p: p["scheduledFor"]):
        print(f"  cancel {p['scheduledFor'][:16]} {p['kind']:<13} {cids[p['creative']['id']]}")
        if not dry:
            api("POST", f"/posts/{p['id']}/cancel", {})
    for it in back:
        old, new = it["at"], it["moved_from"]
        q = [p for p in posts if p.get("creative") and p["creative"]["id"] == it["creative_id"] and p["status"] == "QUEUED"
             and (p.get("scheduledFor") or "")[:16] == old[:16]]
        if dt.datetime.fromisoformat(new) <= soon:
            print(f"  {it.get('reel')} stays on {old[:16]}: its slot {new[:16]} has passed"); continue
        print(f"  back   {old[:16]} -> {new[:16]} {it.get('reel')} ({len(q)} posts)")
        if dry:
            continue
        for p in q:
            api("PATCH", f"/posts/{p['id']}", {"scheduledFor": new})
        state.pop(f"{old}|{it['creative_id']}", None)
        state[f"{new}|{it['creative_id']}"] = {"done": True, "moved": [p["id"] for p in q], "from": old}
        it["at"] = new; it.pop("moved_from")
    if dry:
        return
    for it in stories:
        state.pop(f"{it['at']}|{it['creative_id']}", None)
    plan["items"] = sorted((it for it in plan["items"] if it not in stories), key=lambda it: it["at"])
    plan["summary"]["counts"]["story"] = sum(1 for it in plan["items"] if it["series"] == "story")
    plan["summary"].setdefault("postponed", []).append({"prefix": prefix, "on": dt.date.today().isoformat(), "slots": sorted(freed),
                                                        "cancelled_posts": len(mine)})
    Path(path).write_text(json.dumps(plan, ensure_ascii=False, indent=1), encoding="utf-8")
    sf.write_text(json.dumps(state, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"postponed {len(stories)} stories, cancelled {len(mine)} posts, {len(back)} hadith reels back in place")


if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "plan":
        a = sys.argv.index("--from"); b = sys.argv.index("--to")
        cmd_plan(dt.date.fromisoformat(sys.argv[a + 1]), dt.date.fromisoformat(sys.argv[b + 1]))
    elif cmd == "apply":
        cmd_apply(sys.argv[2])
    elif cmd == "check":
        cmd_check(sys.argv[2])
    elif cmd == "postpone":
        cmd_postpone(sys.argv[2], sys.argv[3], sys.argv[sys.argv.index("--prefix") + 1], dry="--dry" in sys.argv)
    elif cmd == "insert":
        f = sys.argv.index("--from")
        cmd_insert(sys.argv[2], sys.argv[3], sys.argv[sys.argv.index("--ids") + 1].split(","),
                   dt.date.fromisoformat(sys.argv[f + 1]), dry="--dry" in sys.argv)
