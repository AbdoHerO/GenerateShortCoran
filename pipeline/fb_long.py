"""Facebook: a film longer than 90 seconds goes out as a normal video (FB_VIDEO), not as a Reel. The Hub cuts a FB_REEL at 90 s (Meta's limit for
Reels sent by an app), so a true story or an uncut film would lose its end (found on 29 Dec 2026). Facebook shows such a video among the Reels all the same.

  python pipeline/fb_long.py [--from 2026-12-31] [--to …] [--durations <file.json>] [--dry]      # re-runnable: it looks at the live calendar

Each queued FB_REEL whose video is longer than 90 s is replaced by the same post (time, caption, Story) of the kind FB_VIDEO, then cancelled; the
plan file (strategy-2027.json) follows. State: publish/schedule/fb_long.json. Run it after every new plan that holds films longer than 90 s.
"""
import json
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import hub_schedule as H  # noqa: E402

STATE, PLAN, LIMIT = H.OUTDIR / "fb_long.json", H.OUTDIR / "strategy-2027.json", 90.5


def main():
    a = sys.argv
    opt = lambda n, d: a[a.index(n) + 1] if n in a else d
    d0, d1, dry = opt("--from", "2026-12-30"), opt("--to", "2099-01-01"), "--dry" in a
    known = json.loads(Path(opt("--durations", "")).read_text(encoding="utf-8")) if "--durations" in a else {}      # {creative: [[file id, seconds]]}
    state = json.loads(STATE.read_text(encoding="utf-8")) if STATE.exists() else {}
    every = H.all_posts()
    live = {(p["creative"]["id"], p["kind"]) for p in every if p.get("creative") and p["status"] in ("QUEUED", "RUNNING", "PUBLISHED")}
    ok = bad = 0
    for p in sorted((p for p in every if p["kind"] == "FB_REEL" and p["status"] == "QUEUED" and p.get("creative") and d0 <= p["scheduledFor"][:10] <= d1), key=lambda p: p["scheduledFor"]):
        cid = p["creative"]["id"]
        if cid in known and known[cid] and max(x[1] or 0 for x in known[cid]) <= LIMIT:
            continue
        t0 = time.time(); c = H.api("GET", f"/creatives/{cid}")
        video = [f for f in c["files"] if f.get("isCurrent", True) and f["versionType"] == "FULL" and f["mediaType"] == "VIDEO"]
        if len(video) == 1 and (video[0]["durationSeconds"] or 0) <= LIMIT:
            continue
        caption = next((t["body"] for t in c["texts"] if "instagram" in t["label"].lower()), None)
        line = f"{p['scheduledFor'][:16]} {round(video[0]['durationSeconds'] or 0) if video else '?'} s {c['name'][:60]}"
        if len(video) != 1 or not caption or (cid, "FB_VIDEO") in live:
            print(line, "| SKIPPED: videos", len(video), "caption", bool(caption), "FB_VIDEO already", (cid, "FB_VIDEO") in live); bad += 1; continue
        body = {"accountId": p["accountId"], "kind": "FB_VIDEO", "options": {"caption": caption, "videoFileId": video[0]["id"], "toStory": True}}
        chk = H.api("POST", f"/creatives/{cid}/posts", {**body, "checkOnly": True})
        if not chk.get("valid") or not chk["options"]["caption"].startswith(p["title"][:30]):
            print(line, "| CHECK FAILED", str(chk)[:300]); bad += 1; continue
        if dry:
            print(line, "| ok (dry)"); ok += 1; continue
        new = H.api("POST", f"/creatives/{cid}/posts", {**body, "scheduledFor": p["scheduledFor"]})
        new = new.get("post", new); nid = new.get("id") or new.get("postId")
        if not nid:
            raise SystemExit(f"{line} | no id in the answer, stop and look: {str(new)[:300]}")
        H.api("POST", f"/posts/{p['id']}/cancel", {})
        old, fresh = H.api("GET", f"/posts/{p['id']}"), H.api("GET", f"/posts/{nid}")
        if old["status"] != "CANCELLED":
            H.api("POST", f"/posts/{nid}/cancel", {}); raise SystemExit(f"{line} | the old post is {old['status']}: the new one was cancelled, stop")
        good = fresh["status"] == "QUEUED" and fresh["scheduledFor"][:16] == p["scheduledFor"][:16]
        state[p["id"]] = {"new": nid, "at": p["scheduledFor"], "creative": cid, "ok": good}
        STATE.write_text(json.dumps(state, ensure_ascii=False, indent=1), encoding="utf-8")
        plan = json.loads(PLAN.read_text(encoding="utf-8"))
        for x in (x for it in plan["items"] for x in it.get("posts", []) if x["id"] == p["id"]):
            x.update(id=nid, kind="FB_VIDEO")
        PLAN.write_text(json.dumps(plan, ensure_ascii=False, indent=0), encoding="utf-8")
        ok += good; bad += not good; print(line, "| now a video" if good else f"| LOOK: {fresh['status']} {fresh['scheduledFor']}", flush=True)
        time.sleep(max(0, 3.7 - (time.time() - t0)))
    print(f"{ok} done, {bad} not done")


if __name__ == "__main__":
    main()
