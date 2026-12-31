"""Facebook version of an uncut prophet film: the same film in a lighter file. Facebook refused 251 MB as a normal video (« Meta 413 Request Entity Too
Large », 31 Dec 2026; 173 MB passed), so files over 170 MB need this. Same name, caption and cover as the first upload, read from its plan file.

  python pipeline/story_fb.py musa_khidr_long@v2 out/story_movie/fb/musa_khidr_long_fb.mp4 [--upload]      # key = the id in publish/ledger_stories.json

Always a draft; ledger key « <key>_fb ». Then plan it as FB_VIDEO and point the plan file (strategy-2027.json) to the new post.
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


def seconds(f):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)], capture_output=True, text=True).stdout)


def main():
    key, vid = sys.argv[1], (ROOT / sys.argv[2]).resolve()
    ledger = json.loads(LEDGER.read_text(encoding="utf-8")); new = f"{key}_fb"
    if new in ledger:
        raise SystemExit(f"{new} is already on the hub: {ledger[new]['url']}")
    first = next(c for f in sorted(PLANS.glob("*.json"), reverse=True) for p in [json.loads(f.read_text(encoding="utf-8"))] for k, c in zip(p["_ids"], p["creatives"]) if k == key)
    old = Path(next(x["source"] for x in first["files"] if not x.get("versionType") and not x.get("label")))
    size, sha = vid.stat().st_size, sha256(vid)
    if size > 170e6 or abs(seconds(vid) - seconds(old)) > 0.1 or sha256(old) != ledger[key]["video_sha256"]:
        raise SystemExit(f"stop: {size / 1e6:.0f} MB, {seconds(vid):.1f} s against {seconds(old):.1f} s, or the local film is not the one on the hub")
    c = {**first, "name": f"{first['name']} - Facebook", "channels": ["FACEBOOK"], "badges": [b for b in first["badges"]] + ["Facebook version"],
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
    print(f"{c['name']}: {size / 1e6:.0f} MB, {seconds(vid):.1f} s", [x["source"].split("/")[-1] for x in c["files"]])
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
