"""Publish every podcast reel whose build is current (engine + storyboard hashes match) and not yet in the ledger.

  CREATIVE_HUB_URL=… CREATIVE_HUB_TOKEN=… podcast_publish_current.py [--dry]

Plans and uploads in one batch (drafts only), then rewrites podcast/<project>/PROGRESS.md for every project.
"""
import hashlib, json, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "pipeline"))
import podcast_build as B  # noqa: E402
import podcast_common as PC  # noqa: E402

PY = [str(ROOT / ".venv" / "bin" / "python"), "-I", "-X", "utf8"]
eng = {}
led = json.loads((ROOT / "publish" / "ledger_podcast_reels.json").read_text(encoding="utf-8"))
ready = []
for proj, cl in PC.all_clips():
    c = cl["id"]
    rf = ROOT / "out" / "podcast" / c / "release.json"
    if not rf.exists() or (ROOT / "out" / "podcast" / c / "HOLD").exists():
        continue
    r = json.loads(rf.read_text(encoding="utf-8"))
    # already uploaded with this exact video (first upload or any later version): nothing to do
    if any(led[k]["video_sha256"] == r.get("video_sha256") for k in [c] + [f"{c}@v{n}" for n in range(2, 20)] if k in led):
        continue
    sbp = ROOT / "podcast" / proj / "storyboard" / f"{c}.json"
    if not sbp.exists():
        continue
    sb = hashlib.sha256(sbp.read_bytes()).hexdigest()
    st = r.get("style") if r.get("style") in PC.CINE else None
    if st not in eng:
        eng[st] = B.engine_sha(st)
    if r.get("engine_sha256") == eng[st] and r.get("storyboard_sha256") == sb:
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
for proj in [p for p in PC.projects() if PC.clips(p)]:
    subprocess.run(PY + [str(ROOT / "pipeline" / "podcast_progress.py"), proj], capture_output=True)
    print(proj, next(l for l in (ROOT / "podcast" / proj / "PROGRESS.md").read_text(encoding="utf-8").splitlines() if l.startswith("**Totals")))
