"""Puts the true stories in the publishing calendar, one story a day in a slot of their own (18:00 UTC, owner 2026-12-24).

  CREATIVE_HUB_URL=… CREATIVE_HUB_TOKEN=… tales_schedule.py plan --ids t02,r04,… --from 2026-12-26 [--slot 18:00] [--dry]
                                          tales_schedule.py check publish/schedule/plan-….json

Each story, in the order of --ids, takes one day: the desktop film goes to YouTube as a normal video (YT_VIDEO, its own title and
description), the reel to Facebook, Instagram, TikTok and YouTube Shorts with the targets of the podcast reels. The newest version in
publish/ledger_podcast_reels.json is used. A story that is only a desktop film (`"only": "wide"` in its
storyboard, the j films) goes to YouTube alone. A story named in part 1 or 2 of docs/podcast_reels/STORIES_REVIEW.md or HORROR_REVIEW.md
waits for the owner: it is refused unless --decided names it. Every post is checked by the Hub first (checkOnly). Re-running skips what is
planned; nothing that is already in the calendar is moved."""
import datetime as dt
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "pipeline"))
import hub_schedule as H  # noqa: E402
import tales_common as T  # noqa: E402

SHORT_MAX = 180.0                      # YouTube: a vertical video longer than three minutes is not a Short
YT = {"titleLabel": "YouTube title", "descriptionLabel": "YouTube description", "categoryId": "27", "privacy": "public"}


def arg(name, default=None):
    return sys.argv[sys.argv.index(name) + 1] if name in sys.argv else default


def waiting():
    """Stories that the review list keeps for the owner or for a scholar."""
    out = set()
    for f in ("STORIES_REVIEW.md", "HORROR_REVIEW.md"):
        s = (ROOT / "docs" / "podcast_reels" / f).read_text(encoding="utf-8")
        out |= set(re.findall(r"^\| ([a-z]\d\d) ", s[s.index("## 1. "):s.index("## 3. ")], re.M))
    return out


def newest(led, film):
    keys = [k for k in [film] + [f"{film}@v{n}" for n in range(2, 30)] if k in led]
    return keys[-1] if keys else None


def targets(film, cid):
    if film.endswith("w"):
        return [{"accountId": H.YT, "kind": "YT_VIDEO", "template": dict(YT)}]
    tg = [t for t in H.targets({"creative_id": cid, "series": "hadith"}) if t["kind"] != "YT_SHORT"]      # Facebook, Instagram, TikTok
    dur = json.loads((ROOT / "out" / "tales" / film / "release.json").read_text(encoding="utf-8"))["duration"]
    return tg + ([{"accountId": H.YT, "kind": "YT_SHORT", "template": dict(YT)}] if dur <= SHORT_MAX else [])


def cmd_plan():
    ids, d0, slot, dry = arg("--ids").split(","), dt.date.fromisoformat(arg("--from")), arg("--slot", "18:00"), "--dry" in sys.argv
    held = (waiting() & set(ids)) - set((arg("--decided") or "").split(","))
    if held:
        raise SystemExit(f"FAILED: waiting for the owner (STORIES_REVIEW.md, HORROR_REVIEW.md): {', '.join(sorted(held))}")
    led = json.loads((ROOT / "publish" / "ledger_podcast_reels.json").read_text(encoding="utf-8"))
    d1 = d0 + dt.timedelta(days=len(ids) - 1)
    planf = ROOT / "publish" / "schedule" / f"plan-{d0}_{d1}_stories.json"
    statef = planf.with_name(planf.name.replace("plan-", "state-"))
    state = json.loads(statef.read_text(encoding="utf-8")) if statef.exists() else {}
    items = []
    for n, sid in enumerate(ids):
        project, _ = T.story(sid)
        for film in [sid + "w"] + ([] if T.board(project, sid).get("only") == "wide" else [sid + "r"]):                    # "only": "wide" = a story without a reel
            key = newest(led, film)
            if not key:
                raise SystemExit(f"FAILED: {film} is not on the Hub")
            cid = H.cid_of(led[key]["url"])
            items.append({"at": f"{d0 + dt.timedelta(days=n)}T{slot}:00+00:00", "story": sid, "film": film, "ledger_key": key, "creative_id": cid,
                          "name": led[key]["creative"], "title": T.board(project, sid)["title"], "targets": targets(film, cid)})
    bad = 0
    for it in items:                                                                                       # all are checked before the first is planned
        chk = H.api("POST", f"/creatives/{it['creative_id']}/plan", {"when": {"mode": "at", "at": it["at"]}, "targets": it["targets"], "checkOnly": True})
        err = [(r["kindLabel"], r["errors"]) for r in chk["results"] if not r["ok"]]
        warn = sorted({str(w)[:90] for r in chk["results"] for w in r.get("warnings") or []})
        bad += bool(err)
        yt = next((r.get("title") for r in chk["results"] if "YouTube" in r["kindLabel"]), None)
        print(f"{it['at'][:16]} {it['ledger_key']:8} {'+'.join(t['kind'] for t in it['targets'])}: {'ok' if not err else err} | {yt}" + (f" | {warn}" if warn else ""))
    if bad or dry:
        raise SystemExit(f"{len(items)} films checked, {bad} refused; nothing planned")
    planf.write_text(json.dumps({"summary": {"from": str(d0), "to": str(d1), "slot_utc": slot, "stories": len(ids),
                                             "note": "True stories, one a day: desktop film on YouTube, reel (if the story has one) on Facebook, Instagram, TikTok and YouTube Shorts (owner, 2026-12-24)."},
                                 "items": items}, ensure_ascii=False, indent=1), encoding="utf-8")
    for it in items:
        k = f"{it['at']}|{it['creative_id']}"
        if state.get(k, {}).get("done"):
            continue
        res = H.api("POST", f"/creatives/{it['creative_id']}/plan", {"when": {"mode": "at", "at": it["at"]}, "targets": it["targets"]})
        state[k] = {"done": bool(res.get("created")), "film": it["film"], "kinds": [t["kind"] for t in it["targets"]], "post_ids": res.get("postIds")}
        statef.write_text(json.dumps(state, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"{it['at'][:16]} {it['ledger_key']}: {'planned' if state[k]['done'] else 'NOT planned ' + str(res)[:200]}")
    print(f"planned {sum(v['done'] for v in state.values())}/{len(items)} films; {planf.relative_to(ROOT)}")


def cmd_check():
    plan = json.loads(Path(sys.argv[2]).read_text(encoding="utf-8"))
    ev, got, bad = H.api("GET", f"/calendar?from={plan['summary']['from']}T00:00:00Z&to={plan['summary']['to']}T23:59:59Z")["events"], {}, 0
    for e in ev:
        if e.get("creative") and e["status"] in ("QUEUED", "PLANNED", "RUNNING", "PUBLISHED"):
            got.setdefault((e["at"][:16], e["creative"]["id"]), []).append(e["kind"])
    for it in plan["items"]:
        want, have = sorted(t["kind"] for t in it["targets"]), sorted(got.get((it["at"][:16], it["creative_id"]), []))
        if want != have:
            bad += 1
            print("MISMATCH", it["at"][:16], it["film"], "wanted", want, "found", have)
    print(f"{len(plan['items'])} films compared with the Hub calendar, {bad} mismatch(es)")
    raise SystemExit(1 if bad else 0)


if __name__ == "__main__":
    {"plan": cmd_plan, "check": cmd_check}[sys.argv[1]]()
