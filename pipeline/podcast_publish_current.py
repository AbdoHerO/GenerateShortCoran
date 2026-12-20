"""Publish every podcast reel whose build is current (engine + storyboard hashes match) and not yet in the ledger.

  CREATIVE_HUB_URL=… CREATIVE_HUB_TOKEN=… podcast_publish_current.py [--dry]

Plans and uploads in one batch (drafts only), then rewrites podcast/fanjan_277/PROGRESS.md.
"""
import hashlib, json, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "pipeline"))
import podcast_build as B  # noqa: E402

PY = [str(ROOT / ".venv" / "bin" / "python"), "-I", "-X", "utf8"]
eng = B.engine_sha()
led = json.loads((ROOT / "publish" / "ledger_podcast_reels.json").read_text(encoding="utf-8"))
ready = []
for i in range(1, 39):
    c = f"c{i:02d}"
    rf = ROOT / "out" / "podcast" / c / "release.json"
    if not rf.exists() or (ROOT / "out" / "podcast" / c / "HOLD").exists():
        continue
    r = json.loads(rf.read_text(encoding="utf-8"))
    # already uploaded with this exact video (first upload or any later version): nothing to do
    if any(led[k]["video_sha256"] == r.get("video_sha256") for k in [c] + [f"{c}@v{n}" for n in range(2, 20)] if k in led):
        continue
    sb = hashlib.sha256((ROOT / "podcast" / "fanjan_277" / "storyboard" / f"{c}.json").read_bytes()).hexdigest()
    if r.get("engine_sha256") == eng and r.get("storyboard_sha256") == sb:
        ready.append(c)
print("ready:", ",".join(ready) or "none")
if ready and "--dry" not in sys.argv:
    out = subprocess.run(PY + [str(ROOT / "pipeline" / "podcast_publish.py"), "plan", "--ids", ",".join(ready), "--max", "40"],
                         capture_output=True, text=True, encoding="utf-8").stdout
    plan = next((l.split()[1].rstrip(":") for l in out.splitlines() if l.startswith("plan ")), None)
    if not plan:
        sys.exit("plan failed:\n" + out[-1500:])
    up = subprocess.run(PY + [str(ROOT / "pipeline" / "podcast_publish.py"), "upload", plan], capture_output=True, text=True, encoding="utf-8")
    print(up.stdout.strip().splitlines()[-1] if up.stdout.strip() else up.stderr[-800:])
subprocess.run(PY + [str(ROOT / "pipeline" / "podcast_progress.py")], capture_output=True)
print(next(l for l in (ROOT / "podcast" / "fanjan_277" / "PROGRESS.md").read_text(encoding="utf-8").splitlines() if l.startswith("**Totals")))
