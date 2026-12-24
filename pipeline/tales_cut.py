"""Take passages out of a story after its storyboard is written: the recording, the words and the pictures move together.

  tales_cut.py <story> <a-b> [<a-b> …]     story times (as tales_words.py prints them); a = 0 moves the start of the story

Every time of the storyboard behind a cut moves back. Scenes that lie wholly inside a cut disappear; a scene that starts inside one starts at
the joint, with everything that had already happened in it (props moved, people entered) done at once; pictures that only belong to the removed
words (shots, gestures, talk, labels, bubbles, effects) go. Look at every joint afterwards (tales_look.py) and run tales_verify.py.
"""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import podcast_common as PC  # noqa: E402
import tales_common as T  # noqa: E402

PASSING = {"shot", "gesture", "talk", "label", "bubble", "fx", "counter", "look", "shake"}       # leave no trace in the next picture


def to_source(clip, t):
    o = 0.0
    for a, b in T.kept(clip):
        if t <= o + b - a + 1e-6:
            return round(a + t - o, 2)
        o += b - a
    return clip["end"]


def main(sid, ranges):
    project, clip = T.story(sid)
    f, g = PC.ROOT / "podcast" / project / "storyboard" / f"{sid}.json", PC.ROOT / "podcast" / project / "clips.json"
    sb, dur = json.loads(f.read_text(encoding="utf-8")), T.duration(clip)
    ranges = sorted(ranges)

    def new(t):
        """New story time; a time inside a cut falls on the joint."""
        return round(max(0.0, t - sum(min(t, b) - a for a, b in ranges if t > a)), 2)
    inside = lambda t: any(a <= t < b for a, b in ranges)
    doc = json.loads(g.read_text(encoding="utf-8"))
    c = next(x for x in doc["clips"] if x["id"] == sid)
    cuts = [list(x) for x in c.get("cut", [])]
    for a, b in ranges:
        if a <= 0:
            c["start"] = to_source(clip, b)
        elif b >= dur:
            c["end"] = to_source(clip, a)
        else:
            cuts.append([to_source(clip, a), to_source(clip, b)])
    # cuts that touch or lie inside one another become one
    out = []
    for a, b in sorted(x for x in cuts if x[1] > c["start"] and x[0] < c["end"]):
        if out and a <= out[-1][1] + 0.02: out[-1][1] = max(b, out[-1][1])
        else: out.append([a, b])
    c["cut"] = out
    c["duration"] = T.duration(c)

    scenes, S = [], sb["scenes"]
    for i, sc in enumerate(S):
        t0, t1 = sc["at"], S[i + 1]["at"] if i + 1 < len(S) else dur
        if new(t1) - new(t0) < 0.35:                                # a flash is no scene
            print(f"  scene at {t0} ({sc['set']}) is gone"); continue
        beats = []
        for b in sc.get("beats", []):
            if inside(b["at"]):
                if b["do"] in PASSING or not any(x <= t0 for x, y in ranges if x <= b["at"] < y) and any(y >= t1 - 0.3 for x, y in ranges if x <= b["at"] < y):
                    continue                                    # nothing left of it, or the scene ends with the cut
                b = {**b, "at": new(b["at"]) + (0.05 if b["at"] > t0 else 0)}
                b["at"] = round(b["at"], 2)
            else:
                b = {**b, "at": new(b["at"])}
            beats.append(b)
        scenes.append({**sc, "at": new(t0), "beats": sorted(beats, key=lambda b: b["at"])})
    sb["scenes"] = scenes
    if "thumb_at" in sb: sb["thumb_at"] = new(sb["thumb_at"])
    span = lambda L: [[new(x[0]), new(x[1]), *x[2:]] for x in L if not any(a <= x[0] + 0.02 and x[1] - 0.02 <= b for a, b in ranges) and new(x[1]) - new(x[0]) > 0.05]
    for k in ("no_captions", "caption_text"):
        if k in sb: sb[k] = span(sb[k])
    if "caption_fix_at" in sb: sb["caption_fix_at"] = [[new(x[0]), *x[1:]] for x in sb["caption_fix_at"] if not inside(x[0])]
    R = sb.get("reel") or {}
    if R.get("keep"): R["keep"] = span(R["keep"])
    if R.get("cut_at"): R["cut_at"] = {str(new(float(k))): new(v) for k, v in R["cut_at"].items()}
    if "thumb_at" in R: R["thumb_at"] = new(R["thumb_at"])
    f.write_text(json.dumps(sb, ensure_ascii=False, indent=1), encoding="utf-8")
    g.write_text(json.dumps(doc, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"{sid}: {dur:.2f} -> {c['duration']:.2f} s, joints at {[new(a) for a, b in ranges if a > 0]}")


if __name__ == "__main__":
    main(sys.argv[1], [tuple(float(x) for x in r.split("-")) for r in sys.argv[2:]])
