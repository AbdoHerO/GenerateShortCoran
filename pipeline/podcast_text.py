"""Print a pass-1 transcript in few tokens, for choosing clips: one line per breath, `seconds| words`.

  podcast_text.py <project> [from_s to_s]      (printed or redirected to the scratchpad; never committed)
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
p = sys.argv[1]
a, b = (float(sys.argv[2]), float(sys.argv[3])) if len(sys.argv) > 3 else (0.0, 1e9)
d = ROOT / "data" / "podcast" / p
f = d / "transcript.json"
segs = json.loads(f.read_text(encoding="utf-8"))["segments"] if f.exists() else [s for c in sorted((d / "chunks").glob("*.json")) for s in json.loads(c.read_text(encoding="utf-8"))["segments"]]
line, t0, last = [], None, 0.0
for s in segs:
    if s["e"] < a or s["s"] > b:
        continue
    if line and (s["s"] - last > 0.7 or len(" ".join(line)) > 110):
        print(f"{t0:.1f}| {' '.join(line)}"); line, t0 = [], None
    t0 = s["s"] if t0 is None else t0
    line.append(s["text"].strip()); last = s["e"]
if line:
    print(f"{t0:.1f}| {' '.join(line)}")
