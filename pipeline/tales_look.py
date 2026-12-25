"""Contact sheets of a story while it is being written: a frame every few seconds, in both formats, no voice.

  tales_look.py <story> [--at 0-40] [--step 2.5] [--only w|r] [--big 12.4] [--style other] [--tag 2]     -> out/tales/look/<story>_{w,r}.jpg

--at: a part of the story (seconds of story time); --big: one full-size frame of each format at that time.
Both sheets show the same story times, whether or not the reel keeps them.
"""
import json, os, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "pipeline"))
import podcast_build as PB  # noqa: E402
import podcast_common as PC  # noqa: E402
import tales_common as T  # noqa: E402

arg = lambda k, d=None: sys.argv[sys.argv.index(k) + 1] if k in sys.argv else d


def main():
    if len(sys.argv) < 2 or sys.argv[1].startswith("-"):
        raise SystemExit(__doc__)
    sid = sys.argv[1]
    project, clip = T.story(sid)
    sb, dur, src = T.board(project, sid), T.duration(clip), PC.source(project)
    a, b = (float(x) for x in arg("--at", f"0-{dur}").split("-"))
    step, big = float(arg("--step", max(2.0, (min(b, dur) - a) / 40))), arg("--big")
    ws, _ = T.words(project, clip, sb)
    out = ROOT / "out" / "tales" / "look"
    out.mkdir(parents=True, exist_ok=True)
    times = [round(T.COVER + a + 0.6 + i * step, 2) for i in range(int((min(b, dur) - a - 0.6) / step) + 1)]
    if a == 0:
        times.insert(0, 0.5)                       # the cover
    for f, wide in (("w", True), ("r", False)):
        if arg("--only", f) != f:
            continue
        rd = {"kind": "podcast", "id": sid + f, "style": arg("--style", sb["style"]), "fps": 24, "W": 1080, "H": 1920, "thumb_at": PB.thumb_time(sb, dur), "cover": T.COVER,
              "clip_duration": dur, "duration": round(T.COVER + dur + T.TAIL, 3), "title": sb["title"], "series": clip.get("series", src["series"]), "credit": clip.get("credit", src["credit"]),
              "emphasis": sb.get("emphasis", []), "cast": sb["cast"], "scenes": sb["scenes"], "words": T.break_lines([dict(w) for w in ws], wide), "audio": {"file": "x"}, **({"format": "wide"} if wide else {})}
        data = out / f"{sid}_{f}{arg('--tag', '')}.json"
        data.write_text(json.dumps(rd, ensure_ascii=False), encoding="utf-8")
        cmd = ["still", "--t", str(T.COVER + float(big)), "--out", out / f"{sid}_{f}_big"] if big else \
              ["sheet", "--t", ",".join(map(str, times)), "--cols", "4" if wide else "8", "--thumb", "480" if wide else "240", "--out", out / f"{sid}_{f}{arg('--tag', '')}.jpg"]
        r = subprocess.run(["node", str(ROOT / "renderer" / "tales_render.mjs"), cmd[0], "--data", str(data.relative_to(ROOT)), *map(str, cmd[1:])], cwd=ROOT,
                           env={**os.environ, "CHROME_PATH": os.environ.get("CHROME_PATH", "/opt/pw-browsers/chromium")}, capture_output=True, text=True)
        print(r.stdout.strip() or "ok" if r.returncode == 0 else "FAILED: " + r.stderr[-900:])
    if not big:
        print("frames at story time:", ", ".join(f"{t - T.COVER:.1f}" for t in times))


if __name__ == "__main__":
    main()
