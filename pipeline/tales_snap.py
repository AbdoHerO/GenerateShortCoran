"""Put the cuts of the true stories onto measured silences and show every joint for checking.

  tales_snap.py <story> [<story> …]      moves start, end and every `cut` edge of clips.json onto the real pause next to it (once: "snapped")
  tales_snap.py show <story> […]         prints the words around the start, each joint and the end (first or accurate pass, whichever exists)

A `cut` [a, b] is written by hand between two words: a = after the last kept word, b = before the next kept word.
"""
import json, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "pipeline"))
import podcast_clips as CL  # noqa: E402
import podcast_common as PC  # noqa: E402
import tales_common as T  # noqa: E402


def recording_words(project, clip):
    f = ROOT / "data" / "podcast" / project / "clips" / f"{clip['id']}.words.json"
    if f.exists():
        d = json.loads(f.read_text(encoding="utf-8"))["segments"]
    else:                                          # a transcription that is still running has only its chunks
        t = ROOT / "data" / "podcast" / project / "transcript.json"
        d = json.loads(t.read_text(encoding="utf-8"))["segments"] if t.exists() else \
            [s for c in sorted((ROOT / "data" / "podcast" / project / "chunks").glob("*.json")) for s in json.loads(c.read_text(encoding="utf-8"))["segments"]]
    return [w for s in d for w in s["words"]]


def show(sid):
    project, c = T.story(sid)
    W = recording_words(project, c)
    kept = T.kept(c)
    say = lambda a, b: " ".join(w["w"] for w in W if a <= (w["s"] + w["e"]) / 2 <= b)
    print(f"{sid} «{c['title']}» {T.duration(c):.0f} s in {len(kept)} parts")
    print(f"   opens {kept[0][0]:.2f}: {say(kept[0][0], kept[0][0] + 7)}")
    for (a, b), (x, y) in zip(kept, kept[1:]):
        print(f"   joint {b:.2f} -> {x:.2f} ({x - b:.0f} s out): … {say(max(a, b - 5), b)} ‖ {say(x, min(y, x + 5))} …")
    print(f"   ends {kept[-1][1]:.2f}: {say(max(kept[-1][0], kept[-1][1] - 7), kept[-1][1])}")


def snap(sid):
    project, _ = T.story(sid)
    f = ROOT / "podcast" / project / "clips.json"
    plan = json.loads(f.read_text(encoding="utf-8"))
    c = next(x for x in plan["clips"] if x["id"] == sid)
    if not c.get("snapped"):
        audio = ROOT / PC.source(project)["audio"]["path"]
        s, g0 = CL.silence_cut(audio, c["start"], "start", 1.0)
        e, g1 = CL.silence_cut(audio, c["end"], "end", 1.0)
        cuts, bad = [], [n for n, g in (("start", g0), ("end", g1)) if not g]
        for a, b in c.get("cut", []):
            (a2, ga), (b2, gb) = CL.silence_cut(audio, a, "end", 0.7), CL.silence_cut(audio, b, "start", 0.7)
            bad += [f"cut {a}"] * (not ga) + [f"cut {b}"] * (not gb)
            cuts.append([a2, b2])
        c.update(start=s, end=e, snapped=True, **({"cut": cuts} if cuts else {}))
        c["duration"] = T.duration(c)
        f.write_text(json.dumps(plan, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        PC.clips.cache_clear() if hasattr(PC.clips, "cache_clear") else None
        print(f"{sid}: snapped" + (f"; NO PAUSE at {', '.join(bad)}: move it" if bad else ""))
    show(sid)


if __name__ == "__main__":
    a = sys.argv[1:]
    for x in a[1:] if a[0] == "show" else a:
        show(x) if a[0] == "show" else snap(x)
