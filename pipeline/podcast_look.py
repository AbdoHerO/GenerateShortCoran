"""Quick look at a storyboard before the real build: gate, render data, 12 frames with their times on one picture.

  podcast_look.py <clip> [<seconds in the clip>,…]      -> out/cine/look/<clip>.jpg    (CHROME_PATH must be set)
Uses its own folder: it never touches out/podcast/<clip>/.
"""
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "pipeline"))
import podcast_build as B  # noqa: E402
import podcast_common as PC  # noqa: E402
from podcast_verify import verify  # noqa: E402

cid = sys.argv[1]
project, clip = PC.clip(cid)
errs, _ = verify(cid, project)
if errs:
    sys.exit("gate: " + "; ".join(errs[:6]))
sb = json.loads((ROOT / "podcast" / project / "storyboard" / f"{cid}.json").read_text(encoding="utf-8"))
dur = round(clip["end"] - clip["start"], 3)
rd = {"kind": "podcast", "id": cid, "style": sb["style"], "fps": 24, "W": 1080, "H": 1920, "thumb_at": B.thumb_time(sb, dur), "cover": B.COVER, "clip_duration": dur,
      "duration": round(B.COVER + dur + 0.25, 3), "title": sb["title"], "series": PC.source(project)["series"], "credit": PC.source(project)["credit"],
      "emphasis": sb.get("emphasis", []), "cast": sb["cast"], "scenes": sb["scenes"], "words": B.caption_words(cid, project, clip, sb), "audio": {"file": "none.wav"}}
d = ROOT / "data" / "cine_look"
d.mkdir(parents=True, exist_ok=True)
f = d / f"{cid}.json"
f.write_text(json.dumps(rd, ensure_ascii=False), encoding="utf-8")
if len(sys.argv) > 2:
    times = [float(x) for x in sys.argv[2].split(",")]
else:                                             # the cover, then a moment inside each framing, spread over the film
    cuts = sorted({s["at"] for s in sb["scenes"]} | {b["at"] for s in sb["scenes"] for b in s.get("beats", []) if b.get("do") == "shot"})
    mids = [min(a + 0.62 * (b - a), a + 2.2) for a, b in zip(cuts, cuts[1:] + [dur])]
    step = max(1.0, len(mids) / 11)
    times = [-0.5] + sorted({round(mids[int(i * step)], 2) for i in range(11) if int(i * step) < len(mids)} | {round(dur - 0.4, 2)})[:11]
o = ROOT / "out" / "cine" / "look"
o.mkdir(parents=True, exist_ok=True)
png = o / f"{cid}.png"
r = subprocess.run(["node", str(ROOT / "renderer/render.mjs"), "sheet", "--page", "cine.html", "--data", str(f.relative_to(ROOT)), "--t",
                    ",".join(f"{t + B.COVER:.2f}" for t in times), "--cols", "6", "--out", str(png.relative_to(ROOT))], cwd=ROOT, capture_output=True, text=True)
if r.returncode:
    sys.exit((r.stdout + r.stderr)[-900:])
from PIL import Image  # noqa: E402
im = Image.open(png).convert("RGB")
im.thumbnail((1400, 1400))
im.save(o / f"{cid}.jpg", quality=82)
png.unlink()
print(f"out/cine/look/{cid}.jpg · frames at clip seconds: " + ", ".join(f"{t:.1f}" for t in times))
