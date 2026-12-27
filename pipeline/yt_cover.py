"""Puts the cover (thumbnail) on planned YouTube posts.

`POST /creatives/:id/plan` (the way every calendar script plans) sends YouTube `thumbnailFileId: null`, so YouTube picks a frame by
itself. Only `POST /creatives/:id/posts` takes `thumbnailFileId`, and a planned post cannot be edited. So each queued YouTube post is
replaced by the same post (same creative, title, description, privacy, minute) with its « Cover » image: the new one is made first, the old
one is cancelled after; if the cancel fails, the new one is cancelled, so a film is never published twice.

  python pipeline/yt_cover.py [--from 2026-12-27] [--to 2026-12-27] [--dry] [--state <file>]   # re-runnable: state in publish/schedule/yt_covers.json

Three changes per post, so about 16 posts a minute under the Hub's limit of 60 changes. For a long run give a copy of the state outside git and
copy it back at the end; then `strategy_apply.py check` (a dropped connection could leave a post twice).
"""
import json
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import hub_schedule as H  # noqa: E402

STATE = H.OUTDIR / "yt_covers.json"


def main():
    a = sys.argv
    d0 = a[a.index("--from") + 1] if "--from" in a else "2026-12-27"
    d1 = a[a.index("--to") + 1] if "--to" in a else "2099-01-01"
    global STATE
    if "--state" in a:
        STATE = Path(a[a.index("--state") + 1])
    state = json.loads(STATE.read_text(encoding="utf-8")) if STATE.exists() else {}
    mine = {v["new"] for v in state.values() if v.get("new")}
    posts = [p for p in H.all_posts() if p["kind"] in ("YT_SHORT", "YT_VIDEO") and p["status"] == "QUEUED" and p["accountId"] == H.YT
             and d0 <= p["scheduledFor"][:10] <= d1 and p["id"] not in mine and p.get("creative")]
    ok = bad = 0
    for p in sorted(posts, key=lambda p: p["scheduledFor"]):
        t0 = time.time(); cid = p["creative"]["id"]; c = H.api("GET", f"/creatives/{cid}")
        files = [f for f in c["files"] if f.get("isCurrent", True)]
        video = [f for f in files if f["versionType"] == "FULL" and f["mediaType"] == "VIDEO"]
        cover = [f for f in files if f["mediaType"] == "IMAGE" and (f.get("label") == "Cover" or "cover" in f["filename"].lower())]
        text = {t["label"]: t["body"] for t in c["texts"]}
        desc = text.get("YouTube description") or text.get("Instagram caption")
        line = f"{p['scheduledFor'][:16]} {p['kind']} {p['title'][:60]}"
        if len(video) != 1 or not cover or not desc or not p["title"]:
            print(line, "| SKIPPED: videos", len(video), "covers", len(cover), "text", bool(desc)); bad += 1; continue
        opt = {"title": p["title"], "description": desc, "categoryId": "27", "privacy": "public", "videoFileId": video[0]["id"], "thumbnailFileId": cover[0]["id"]}
        body = {"accountId": H.YT, "kind": p["kind"], "options": opt}
        chk = H.api("POST", f"/creatives/{cid}/posts", {**body, "checkOnly": True})
        if not chk.get("valid") or chk["options"]["title"] != p["title"] or not chk["options"]["thumbnailFileId"]:
            print(line, "| CHECK FAILED", str(chk)[:200]); bad += 1; continue
        if "--dry" in a:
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
        ok += good; bad += not good; print(line, "| replaced, with cover" if good else f"| LOOK: {fresh['status']} {fresh['scheduledFor']}", flush=True)
        time.sleep(max(0, 3.7 - (time.time() - t0)))
    print(f"{ok} done, {bad} not done")


if __name__ == "__main__":
    main()
