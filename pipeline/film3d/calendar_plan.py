"""Puts the story films (k01, k02 …) in the publishing calendar of the Creative Hub: one film a day on YouTube as a normal video.

  CREATIVE_HUB_URL=… CREATIVE_HUB_TOKEN=… calendar_plan.py --ids k01,k02,… --from 2027-02-18 [--slot 18:00] [--dry]
                                          tales_schedule.py check publish/schedule/plan-…_films3d.json

The films take the days in the order of --ids; the newest version in publish/ledger_podcast_reels.json is used. A film that is not on the Hub
yet keeps its day: run the same line again after its upload. Every post is checked by the Hub first (checkOnly), and a day whose slot is taken
by something else is refused. Running it again skips what is planned; nothing that is already in the calendar is moved."""
import datetime as dt
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(ROOT / "pipeline"))
import hub_schedule as H  # noqa: E402
from tales_schedule import YT, arg, newest  # noqa: E402


def main():
    ids, d0, slot, dry = arg("--ids").split(","), dt.date.fromisoformat(arg("--from")), arg("--slot", "18:00"), "--dry" in sys.argv
    led = json.loads((ROOT / "publish" / "ledger_podcast_reels.json").read_text(encoding="utf-8")); d1 = d0 + dt.timedelta(days=len(ids) - 1)
    planf = ROOT / "publish" / "schedule" / f"plan-{d0}_{d1}_films3d.json"; statef = planf.with_name(planf.name.replace("plan-", "state-"))
    state = json.loads(statef.read_text(encoding="utf-8")) if statef.exists() else {}
    taken = {}
    for e in H.api("GET", f"/calendar?from={d0}T00:00:00Z&to={d1}T23:59:59Z")["events"]:
        if e["at"][11:16] == slot and e["status"] in ("QUEUED", "PLANNED", "RUNNING", "PUBLISHED"):
            taken.setdefault(e["at"][:10], set()).add((e.get("creative") or {}).get("id"))
    items, bad = [], 0
    for n, film in enumerate(ids):
        day, key = d0 + dt.timedelta(days=n), newest(led, film)
        if not key:
            print(f"{day} {slot} {film}: not on the Hub yet, its day stays free"); continue
        cid = H.cid_of(led[key]["url"]); at = f"{day}T{slot}:00+00:00"; tg = [{"accountId": H.YT, "kind": "YT_VIDEO", "template": dict(YT)}]
        items.append({"at": at, "film": film, "ledger_key": key, "creative_id": cid, "name": led[key]["creative"], "targets": tg}); k = f"{at}|{cid}"
        if state.get(k, {}).get("done"):
            continue
        r = H.api("POST", f"/creatives/{cid}/plan", {"when": {"mode": "at", "at": at}, "targets": tg, "checkOnly": True})["results"][0]
        err = [] if r["ok"] else r["errors"]; err += ["the slot is taken"] if taken.get(str(day), set()) - {cid} else []; err += ["already planned here"] if cid in taken.get(str(day), set()) else []
        bad += bool(err); print(f"{at[:16]} {key:7} {'ok' if not err else err} | {r.get('title')} | {[str(w)[:90] for w in r.get('warnings') or []]}")
    if bad or dry:
        raise SystemExit(f"{len(items)} films checked, {bad} refused; nothing planned")
    planf.write_text(json.dumps({"summary": {"from": str(d0), "to": str(d1), "slot_utc": slot, "stories": len(ids), "note": "Story films in 3D (k01 …), one a day on YouTube (owner, 2026-12-26)."}, "items": items}, ensure_ascii=False, indent=1), encoding="utf-8")
    for it in items:
        k = f"{it['at']}|{it['creative_id']}"
        if state.get(k, {}).get("done"):
            continue
        res = H.api("POST", f"/creatives/{it['creative_id']}/plan", {"when": {"mode": "at", "at": it["at"]}, "targets": it["targets"]})
        state[k] = {"done": bool(res.get("created")), "film": it["film"], "kinds": ["YT_VIDEO"], "post_ids": res.get("postIds")}; statef.write_text(json.dumps(state, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"{it['at'][:16]} {it['ledger_key']}: {'planned' if state[k]['done'] else 'NOT planned ' + str(res)[:200]}")
    print(f"planned {sum(v['done'] for v in state.values())}/{len(ids)} films; {planf.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
