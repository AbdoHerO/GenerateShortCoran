"""Animation-style lab: render one short excerpt of a podcast clip in every style of renderer/podlab.html.

  podcast_lab.py <project> <start_s> <end_s> [style ...]   -> data/podcast/<project>/lab/<style>.json + excerpt.wav
  then: node renderer/render.mjs video --page podlab.html --data data/podcast/<project>/lab/<style>.json --out out/lab/<style>.mp4

The captions use pass-1 words (prototype only: real reels use pass-2 words checked by ear). Nothing here is committed
except this script and the page: audio, words and videos stay in data/ and out/.
"""
import json, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
STYLES = ["parchment", "flat", "night", "painterly", "doodle"]


def main():
    project, a, b = sys.argv[1], float(sys.argv[2]), float(sys.argv[3])
    styles = sys.argv[4:] or STYLES
    src = json.loads((ROOT / "podcast" / project / "source.json").read_text(encoding="utf-8"))
    T = json.loads((ROOT / "data" / "podcast" / project / "transcript.json").read_text(encoding="utf-8"))
    words = [{"w": w["w"], "s": round(max(0.0, w["s"] - a), 2), "e": round(min(b, w["e"]) - a, 2)}
             for s in T["segments"] for w in s["words"] if a + 0.3 <= w["s"] < b - 0.25]
    out = ROOT / "data" / "podcast" / project / "lab"
    out.mkdir(parents=True, exist_ok=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{a:.3f}", "-t", f"{b - a:.3f}", "-i", str(ROOT / src["audio"]["path"]),
                    "-map", "0:a", "-ac", "2", "-ar", "48000", "-af", f"afade=t=in:d=0.05,afade=t=out:st={b - a - 0.1:.3f}:d=0.1",
                    str(out / "excerpt.wav")], check=True)
    for st in styles:
        d = {"kind": "podlab", "style": st, "fps": 30, "W": 1080, "H": 1920, "duration": round(b - a, 2),
             "source": {"project": project, "start": a, "end": b}, "words": words, "audio": {"file": "excerpt.wav"}}
        (out / f"{st}.json").write_text(json.dumps(d, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"LAB DATA OK {len(words)} words, {b - a:.2f}s, styles: {', '.join(styles)} -> {out}")


if __name__ == "__main__":
    main()
