"""Put a podcast project's reels in the daily publishing calendar, one a day at the podcast slot (16:00 UTC).

  CREATIVE_HUB_URL=… CREATIVE_HUB_TOKEN=… podcast_schedule.py <project> --from 2027-02-01 [--slot 16:00] [--only ids | --skip ids] [--dry]

Each clip (in clips.json order) gets the newest version in publish/ledger_podcast_reels.json, planned on Facebook
Reels, Instagram Reels, TikTok and YouTube Shorts with the same targets as hub_schedule.targets() (owner decision
2026-12-20: podcast reels also go to YouTube), except the YouTube title, which is «<reel title> | <series>». Every
post is checked first (checkOnly). The plan and its state go to publish/schedule/plan-<from>_<to>_<project>.json;
re-running skips what is already done. Nothing already in the calendar is moved. `--only` and `--skip` take clip ids
separated by commas (a reel tied to a date, such as b09 for Ramadan, gets its own run).
"""
import datetime as dt, json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "pipeline"))
import hub_schedule as H  # noqa: E402
import podcast_common as PC  # noqa: E402


def newest(led, clip):
    keys = [k for k in [clip] + [f"{clip}@v{n}" for n in range(2, 30)] if k in led]
    return keys[-1] if keys else None


def targets(item, series):
    tg = H.targets(item)
    for t in tg:
        if t["kind"] == "YT_SHORT":
            t.setdefault("overrides", {})["title"] = f"{item['title']} | {series}"[:100]
    return tg


def main():
    project = sys.argv[1]
    d0 = dt.date.fromisoformat(sys.argv[sys.argv.index("--from") + 1])
    slot = sys.argv[sys.argv.index("--slot") + 1] if "--slot" in sys.argv else "16:00"
    dry = "--dry" in sys.argv
    series = PC.source(project)["series"]
    led = json.loads((ROOT / "publish" / "ledger_podcast_reels.json").read_text(encoding="utf-8"))
    pick = {a: sys.argv[sys.argv.index(a) + 1].split(",") for a in ("--only", "--skip") if a in sys.argv}
    clips = [c for c in PC.clips(project) if newest(led, c["id"]) and c["id"] not in pick.get("--skip", [])
             and ("--only" not in pick or c["id"] in pick["--only"])]
    d1 = d0 + dt.timedelta(days=len(clips) - 1)
    planf = ROOT / "publish" / "schedule" / f"plan-{d0}_{d1}_{project}.json"
    statef = planf.with_name(planf.name.replace("plan-", "state-"))
    state = json.loads(statef.read_text(encoding="utf-8")) if statef.exists() else {}
    items = []
    for n, c in enumerate(clips):
        key = newest(led, c["id"])
        sb = json.loads((ROOT / "podcast" / project / "storyboard" / f"{c['id']}.json").read_text(encoding="utf-8"))
        items.append({"at": f"{d0 + dt.timedelta(days=n)}T{slot}:00+00:00", "series": "podcast", "source": "new",
                      "clip": c["id"], "ledger_key": key, "creative_id": H.cid_of(led[key]["url"]),
                      "name": led[key]["creative"], "title": sb["title"]})
    summary = {"from": str(d0), "to": str(d1), "slots_utc": {"podcast": slot}, "project": project, "series": series,
               "counts": {"podcast": len(items)},
               "note": "«%s» reels, one a day at %s UTC, added at the owner's request; nothing else moved." % (series, slot)}
    if not dry:
        planf.write_text(json.dumps({"summary": summary, "items": items}, ensure_ascii=False, indent=1), encoding="utf-8")
    now = dt.datetime.now(dt.timezone.utc)
    for item in items:
        k = f"{item['at']}|{item['creative_id']}"
        if state.get(k, {}).get("done"):
            continue
        if dt.datetime.fromisoformat(item["at"]) <= now + dt.timedelta(minutes=10):
            print(f"{item['clip']} {item['at']}: time already passed"); continue
        tg = targets(item, series)
        chk = H.api("POST", f"/creatives/{item['creative_id']}/plan", {"when": {"mode": "at", "at": item["at"]}, "targets": tg, "checkOnly": True})
        bad = [(r["kindLabel"], r["errors"]) for r in chk["results"] if not r["ok"]]
        if bad or dry:
            print(f"{item['clip']} {item['at'][:16]} {item['ledger_key']}: check {'ok' if not bad else bad}")
            if bad and not dry:
                state[k] = {"done": False, "error": f"check failed: {bad}"}
            continue
        res = H.api("POST", f"/creatives/{item['creative_id']}/plan", {"when": {"mode": "at", "at": item["at"]}, "targets": tg})
        state[k] = {"done": bool(res.get("created")), "result": res.get("posts") or res.get("results")}
        statef.write_text(json.dumps(state, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"{item['clip']} {item['at'][:16]} {item['ledger_key']}: {'planned' if state[k]['done'] else 'NOT planned'}")
    done = sum(1 for v in state.values() if v.get("done"))
    print(f"planned {done}/{len(items)}; plan {planf.relative_to(ROOT) if planf.exists() else '(dry)'}")


if __name__ == "__main__":
    main()
