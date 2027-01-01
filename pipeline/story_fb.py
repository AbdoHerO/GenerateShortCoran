"""Facebook version of an uncut prophet film: the same film in a smaller picture. The Hub converts every film itself (H.264, CRF 21) and sends it to Facebook in
one request, which refuses big ones (« Meta 413 Request Entity Too Large »): 124 MB after conversion was refused on 1 Jan 2027. So what counts is the size
AFTER the Hub's conversion, measured here with its own settings, never the size of our file. Name, caption and cover come from the first upload's plan file.

  python pipeline/story_fb.py musa_khidr_long@v2 out/story_movie/fb/musa_khidr_long_720.mp4 [--as _fb2] [--upload]   # key = the id in publish/ledger_stories.json

Always a draft; ledger key « <key>_fb » (or --as). Then plan it as FB_VIDEO and point the plan file (strategy-2027.json) to the new post.
"""
import datetime
import json
import os
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "pipeline"))
from publish_hub import TOOLS, sha256  # noqa: E402

LEDGER, PLANS = ROOT / "publish" / "ledger_stories.json", ROOT / "publish" / "plans_stories"


LIMIT = 90e6             # after the conversion


def sent_size(f):
    """Size of the file that the Hub sends: its own conversion (src/worker/media.ts, socialVideo)."""
    out = f.with_suffix(".sent.mp4")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(f), "-map", "0:v:0", "-map", "0:a:0", "-c:a", "aac", "-b:a", "128k", "-ar", "48000", "-ac", "2", "-c:v", "libx264", "-preset",
                    "veryfast", "-crf", "21", "-maxrate", "10M", "-bufsize", "20M", "-profile:v", "high", "-pix_fmt", "yuv420p", "-r", "30", "-movflags", "+faststart", str(out)], check=True)
    n = out.stat().st_size; out.unlink()
    return n


def seconds(f):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)], capture_output=True, text=True).stdout)


def main():
    key, vid = sys.argv[1], (ROOT / sys.argv[2]).resolve()
    ledger = json.loads(LEDGER.read_text(encoding="utf-8")); tail = sys.argv[sys.argv.index("--as") + 1] if "--as" in sys.argv else "_fb"; new = key + tail
    if new in ledger:
        raise SystemExit(f"{new} is already on the hub: {ledger[new]['url']}")
    first = next(c for f in sorted(PLANS.glob("*.json"), reverse=True) for p in [json.loads(f.read_text(encoding="utf-8"))] for k, c in zip(p["_ids"], p["creatives"]) if k == key)
    old = Path(next(x["source"] for x in first["files"] if not x.get("versionType") and not x.get("label")))
    size, sha = int(sys.argv[sys.argv.index("--sent") + 1]) if "--sent" in sys.argv else sent_size(vid), sha256(vid)      # --sent: bytes measured before
    if size > LIMIT or abs(seconds(vid) - seconds(old)) > 0.1 or sha256(old) != ledger[key]["video_sha256"]:
        raise SystemExit(f"stop: {size / 1e6:.0f} MB once converted, {seconds(vid):.1f} s against {seconds(old):.1f} s, or the local film is not the one on the hub")
    c = {**first, "name": f"{first['name']} - Facebook" + (" " + tail[3:] if tail != "_fb" else ""), "channels": ["FACEBOOK"], "badges": [b for b in first["badges"]] + ["Facebook version"],
         "tags": first["tags"] + ["facebook-version"], "files": [{**x, "source": str(vid)} if x["source"] == str(old) else x for x in first["files"]],
         "description": f"{first['description'].split(' · video sha256')[0]} · lighter file for Facebook · video sha256 {sha[:12]}"}
    stamp = datetime.datetime.now(datetime.timezone.utc).strftime("%Y%m%d-%H%M%S")
    zip_path = ROOT / "out" / "_publish" / f"story-{stamp}.zip"; up = "--upload" in sys.argv
    plan = PLANS / f"story-{stamp}.json" if up else zip_path.with_suffix(".plan.json")
    zip_path.parent.mkdir(parents=True, exist_ok=True)
    plan.write_text(json.dumps({"platform": "without_riyaa", "zip": str(zip_path), "badges": [{"name": b, "color": "#1F4D3F"} for b in c["badges"]], "creatives": [c], "_ids": [new],
                                "_video_sha256": {new: sha}}, ensure_ascii=False, indent=1), encoding="utf-8")
    r = subprocess.run([sys.executable, str(TOOLS / "build_creative_zip.py"), str(plan)], capture_output=True, text=True, encoding="utf-8")
    if r.returncode:
        raise SystemExit("the ZIP did not validate:\n" + r.stdout[-800:] + r.stderr[-800:])
    print(f"{c['name']}: {size / 1e6:.0f} MB once converted, {seconds(vid):.1f} s", [x["source"].split("/")[-1] for x in c["files"]])
    if not up:
        zip_path.unlink(missing_ok=True); return
    r = subprocess.run(["node", str(TOOLS / "creative-hub-agent.mjs"), "import", str(zip_path), "--confirm"], capture_output=True, text=True, encoding="utf-8",
                       env=dict(os.environ, NODE_USE_ENV_PROXY="1"))
    sys.stderr.write(r.stderr[-1200:]); res = json.loads(r.stdout)
    if r.returncode or res.get("status") != "COMPLETED":
        raise SystemExit(f"import did not complete: {res.get('status')} {res.get('importId')}")
    url = next((x.get("url") for x in res.get("creatives", []) if isinstance(x, dict)), None)
    ledger[new] = {"creative": c["name"], "url": url, "import_id": res.get("importId"), "video_sha256": sha, "status": "DRAFT (needs human review)",
                   "uploaded": datetime.date.today().isoformat(), "version": "recitation (never YouTube), lighter file for Facebook"}
    LEDGER.write_text(json.dumps(ledger, ensure_ascii=False, indent=1), encoding="utf-8"); zip_path.unlink(missing_ok=True)
    print("uploaded", url)


if __name__ == "__main__":
    main()
