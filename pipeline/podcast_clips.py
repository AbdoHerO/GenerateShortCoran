"""Helpers for picking podcast clips from the pass-1 transcript.

  podcast_clips.py <project> find <word> [<word> ...]     segments containing all the words (with times)
  podcast_clips.py <project> show <start> <end>           transcript between two times (seconds or h:mm:ss)
  podcast_clips.py <project> pauses <start> <end>         gaps >= 0.35 s between words (where a cut is clean)
  podcast_clips.py <project> list                         the clip plan with durations and status
  podcast_clips.py <project> cut <clip_id>                cut the clip's audio -> data/podcast/<project>/clips/<id>.wav
  podcast_clips.py <project> snap [<clip_id> ...]         move cut points onto measured silences (once per clip)
  podcast_clips.py <project> md                           write podcast/<project>/CLIPS.md (readable plan)
  podcast_clips.py <project> previews                     MP3 of every clip -> media/podcast/previews/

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
    elif cmd == "md":
        # readable clip plan for the owner: podcast/<project>/CLIPS.md (generated, do not edit by hand)
        plan = json.loads(plan_path.read_text(encoding="utf-8"))
        rows = ["# Clip plan (generated from clips.json by `podcast_clips.py <project> md`, do not edit by hand)", "",
                "| id | at | length | status | score | title | idea | review |", "|---|---|---|---|---|---|---|---|"]
        for c in plan["clips"]:
            rows.append(f"| {c['id']} | {hms(c['start'])[:-3]} | {c['duration']:.0f} s | {c['status']} | {c['score']} | "
                        f"{c['title']} | {c['idea']} | {c['review'].replace('|', '/')} |")
        (plan_path.parent / "CLIPS.md").write_text("\n".join(rows) + "\n", encoding="utf-8")
        print(f"wrote {plan_path.parent / 'CLIPS.md'}")
    elif cmd == "previews":
        # MP3 previews of every clip for the owner to listen to -> media/podcast/previews/ (never committed)
        plan = json.loads(plan_path.read_text(encoding="utf-8"))
        src = json.loads((ROOT / "podcast" / project / "source.json").read_text(encoding="utf-8"))
        out_dir = ROOT / "media" / "podcast" / "previews"
        out_dir.mkdir(parents=True, exist_ok=True)
        for c in plan["clips"]:
            d = c["end"] - c["start"]
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{c['start']:.3f}", "-t", f"{d:.3f}",
                            "-i", str(ROOT / src["audio"]["path"]), "-map", "0:a", "-ac", "1", "-b:a", "96k",
                            "-af", f"afade=t=in:d=0.04,afade=t=out:st={d - 0.08:.3f}:d=0.08",
                            str(out_dir / f"{c['id']} - {c['title']}.mp3")], check=True)
        print(f"PREVIEWS OK {len(plan['clips'])} -> {out_dir}")
    elif cmd == "snap":
        # Whisper word times run back to back, so they do not show real pauses: measure silence in the audio itself.
        plan = json.loads(plan_path.read_text(encoding="utf-8"))
        src = json.loads((ROOT / "podcast" / project / "source.json").read_text(encoding="utf-8"))
        audio = ROOT / src["audio"]["path"]
        only = set(args)
        for c in plan["clips"]:
            if only and c["id"] not in only:
                continue
            if c.get("snapped"):
                continue
            s, gs = silence_cut(audio, c["start"], "start")
            e, ge = silence_cut(audio, c["end"], "end")
            c.update(start=s, end=e, duration=round(e - s, 1), pause_before=gs, pause_after=ge, snapped=True)
            note = "" if gs and ge else "  NO PAUSE FOUND: check by ear"
            print(f"{c['id']} {hms(s)} {c['duration']:5.1f}s  pause in {gs} out {ge}{note}")
        plan_path.write_text(json.dumps(plan, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    else:
        sys.exit(__doc__)


def envelope(audio):
    """Loudness of the whole episode in 10 ms frames (dBFS), cached in data/ (seeking in the MP3 is slow)."""
    import numpy as np
    cache = ROOT / "data" / "podcast" / audio.stem / "rms10ms.npy"
    if cache.exists():
        return np.load(cache)
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(audio), "-map", "0:a", "-ac", "1", "-ar", "16000",
                          "-f", "s16le", "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
    n = len(x) // 160
    rms = np.sqrt((x[: n * 160].reshape(n, 160) ** 2).mean(axis=1) + 1e-12)
    db = (20 * np.log10(rms)).astype(np.float32)
    cache.parent.mkdir(parents=True, exist_ok=True)
    np.save(cache, db)
    return db


def silences(audio, a, b, noise, min_len=0.12):
    db = envelope(audio)
    i0, i1 = max(0, int(a * 100)), min(len(db), int(b * 100))
    quiet = db[i0:i1] < noise
    out, k = [], 0
    while k < len(quiet):
        if quiet[k]:
            j = k
            while j < len(quiet) and quiet[j]:
                j += 1
            if (j - k) / 100 >= min_len:
                out.append(((i0 + k) / 100, (i0 + j) / 100))
            k = j
        else:
            k += 1
    return out


def silence_cut(audio, t, side, win=1.6):
    """Cut point inside the real pause nearest to t (start: 0.12 s before speech resumes; end: 0.2 s into the pause).
    Returns (cut, pause length) or (t, None) when no pause is found within +-win seconds."""
    for noise in (-38, -32, -27):
        sil = silences(audio, max(0.0, t - win), t + win, noise)
        if sil:
            # start: speech resumes (y) where the clip's first word begins; end: the pause opens (x) after its last word
            x, y = min(sil, key=lambda p: abs((p[1] if side == "start" else p[0]) - t))
            cut = max(x, y - 0.12) if side == "start" else min(y, x + 0.2)
            return round(cut, 2), round(y - x, 2)
    return round(t, 2), None


if __name__ == "__main__":
    main()
