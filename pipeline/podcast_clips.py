"""Helpers for picking podcast clips from the pass-1 transcript.

  podcast_clips.py <project> find <word> [<word> ...]     segments containing all the words (with times)
  podcast_clips.py <project> show <start> <end>           transcript between two times (seconds or h:mm:ss)
  podcast_clips.py <project> pauses <start> <end>         gaps >= 0.35 s between words (where a cut is clean)
  podcast_clips.py <project> list                         the clip plan with durations and status
  podcast_clips.py <project> cut <clip_id>                cut the clip's audio -> data/podcast/<project>/clips/<id>.wav

Reads data/podcast/<project>/transcript.json (pass 1) and podcast/<project>/clips.json. Prints only to the terminal:
transcript text is never written into the repository.
"""
import json, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def secs(v):
    if ":" in v:
        n = 0.0
        for p in v.split(":"):
            n = n * 60 + float(p)
        return n
    return float(v)


def hms(t):
    return f"{int(t // 3600)}:{int(t % 3600 // 60):02d}:{t % 60:05.2f}"


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    project, cmd, args = sys.argv[1], sys.argv[2], sys.argv[3:]
    work = ROOT / "data" / "podcast" / project
    plan_path = ROOT / "podcast" / project / "clips.json"

    def segments():
        return json.loads((work / "transcript.json").read_text(encoding="utf-8"))["segments"]

    if cmd == "find":
        for s in segments():
            if all(w in s["text"] for w in args):
                print(f"{hms(s['s'])}  {s['s']:8.2f}  {s['text']}")
    elif cmd == "show":
        a, b = secs(args[0]), secs(args[1])
        for s in segments():
            if s["e"] > a and s["s"] < b:
                print(f"{hms(s['s'])}  {s['s']:8.2f}-{s['e']:8.2f}  {s['text']}")
    elif cmd == "pauses":
        a, b = secs(args[0]), secs(args[1])
        words = [w for s in segments() for w in s["words"] if a <= w["s"] <= b]
        for x, y in zip(words, words[1:]):
            if y["s"] - x["e"] >= 0.35:
                print(f"{hms(x['e'])}  gap {y['s'] - x['e']:.2f}s  cut at {(x['e'] + y['s']) / 2:.2f}   …{x['w']} | {y['w']}…")
    elif cmd == "list":
        plan = json.loads(plan_path.read_text(encoding="utf-8"))
        for c in plan["clips"]:
            print(f"{c['id']:>4}  {hms(c['start'])}  {c['end'] - c['start']:5.1f}s  {c['status']:<9}  {c['title']}")
    elif cmd == "cut":
        plan = json.loads(plan_path.read_text(encoding="utf-8"))
        src = json.loads((ROOT / "podcast" / project / "source.json").read_text(encoding="utf-8"))
        c = next(c for c in plan["clips"] if c["id"] == args[0])
        out = work / "clips" / f"{c['id']}.wav"
        out.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{c['start']:.3f}", "-t", f"{c['end'] - c['start']:.3f}",
                        "-i", str(ROOT / src["audio"]["path"]), "-ac", "2", "-ar", "48000", str(out)], check=True)
        print(f"CUT OK {out} ({c['end'] - c['start']:.1f}s)")
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main()
