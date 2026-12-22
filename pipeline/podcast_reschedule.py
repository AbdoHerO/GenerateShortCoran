"""Move planned podcast posts to the newest version of their reel (after a fix is uploaded as « - vN »).

  CREATIVE_HUB_URL=… CREATIVE_HUB_TOKEN=… podcast_reschedule.py <plan.json> [--dry] [--ids c03,c04]

For every podcast item of a publishing-calendar plan (publish/schedule/plan-*.json) that is still ahead (more than
15 min away) and whose planned creative is not the clip's newest version in publish/ledger_podcast_reels.json: plan
the newest version at the same time with the same targets (hub_schedule.targets; checkOnly first), then cancel the
old creative's queued posts for that slot, and update the plan and its state file. Nothing else in the calendar moves.
"""
import datetime as dt, json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "pipeline"))
import hub_schedule as H  # noqa: E402


def newest(led, clip):
    keys = [clip] + [f"{clip}@v{n}" for n in range(2, 30) if f"{clip}@v{n}" in led]
    return keys[-1]


def main():
    planf = Path(sys.argv[1]).resolve()
    dry = "--dry" in sys.argv
    ids = set(sys.argv[sys.argv.index("--ids") + 1].split(",")) if "--ids" in sys.argv else None
    statef = planf.with_name(planf.name.replace("plan-", "state-"))
    plan = json.loads(planf.read_text(encoding="utf-8"))
    state = json.loads(statef.read_text(encoding="utf-8")) if statef.exists() else {}
    led = json.loads((ROOT / "publish" / "ledger_podcast_reels.json").read_text(encoding="utf-8"))
    soon = dt.datetime.now(dt.timezone.utc) + dt.timedelta(minutes=15)
    for item in plan["items"]:
        clip = item.get("clip")
        if item["series"] != "podcast" or not clip or (ids and clip not in ids):
            continue
        if dt.datetime.fromisoformat(item["at"]) <= soon:
            continue
        key = newest(led, clip)
        new = H.cid_of(led[key]["url"])
        if new == item["creative_id"]:
            continue
        old = item["creative_id"]
        posts = H.api("GET", f"/creatives/{old}/posts")
        posts = posts.get("posts", posts) if isinstance(posts, dict) else posts
        slot = item["at"][:16]
        q = [p for p in posts if p["status"] == "QUEUED" and (p.get("scheduledFor") or "")[:16] == slot]
        tg = H.targets({**item, "creative_id": new})
        chk = H.api("POST", f"/creatives/{new}/plan", {"when": {"mode": "at", "at": item["at"]}, "targets": tg, "checkOnly": True})
        bad = [(r["kindLabel"], r["errors"]) for r in chk["results"] if not r["ok"]]
        print(f"{clip} {item['at']}: {item['ledger_key']} -> {key}; old queued posts {len(q)}; check {'ok' if not bad else bad}")
        if dry or bad:
            continue
        res = H.api("POST", f"/creatives/{new}/plan", {"when": {"mode": "at", "at": item["at"]}, "targets": tg})
        if not res.get("created"):
            print("  NOT planned:", str(res)[:300]); continue
        for p in q:
            H.api("POST", f"/posts/{p['id']}/cancel", {})
        old_key = f"{item['at']}|{old}"
        item.update(creative_id=new, ledger_key=key, name=led[key]["creative"])
        state[f"{item['at']}|{new}"] = {"done": True, "result": res.get("posts") or res.get("results"), "replaces": old_key}
        planf.write_text(json.dumps(plan, ensure_ascii=False, indent=1), encoding="utf-8")
        statef.write_text(json.dumps(state, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"  moved: {len(q)} old post(s) cancelled")


if __name__ == "__main__":
    main()
