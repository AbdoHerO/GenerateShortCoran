"""Compact brief of one or more clips for a storyboard writer: the idea, the notes and the words with clip times.

  podcast_brief.py <clip> [<clip> ...]        (pass-2 words when they exist, else pass 1; printed only, never committed)

Each line is `seconds| words`. A line breaks at a pause, a full stop or 7 words. ⟦…⟧ = a Quran phrase, hidden on screen.
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "pipeline"))
import podcast_common as PC  # noqa: E402


def words_of(project, clip):
    f = ROOT / "data" / "podcast" / project / "clips" / f"{clip['id']}.words.json"
    src = "pass 2"
    if not f.exists():
        f, src = ROOT / "data" / "podcast" / project / "transcript.json", "pass 1"
    W = json.loads(f.read_text(encoding="utf-8"))
    return [(w["w"].strip(), w["s"] - clip["start"], w["e"] - clip["start"]) for s in W["segments"] for w in s["words"]
            if w["e"] > clip["start"] + 0.05 and w["s"] < clip["end"] - 0.05], src


def main():
    for cid in sys.argv[1:]:
        project, c = PC.clip(cid)
        ws, src = words_of(project, c)
        hid = PC.quran_mask([w[0] for w in ws])
        print(f"\n=== {cid} · {c['title']} · {c['end'] - c['start']:.1f} s · words: {src}")
        for k in ("idea", "visual", "review"):
            if c.get(k):
                print(f"{k}: {c[k]}")
        line, t0 = [], None
        for i, (w, s, e) in enumerate(ws):
            t0 = max(0.0, s) if t0 is None else t0
            line.append(f"⟦{w}⟧" if hid[i] else w)
            gap = ws[i + 1][1] - e if i + 1 < len(ws) else 9
            if len(line) >= 7 or gap > 0.4 or w[-1:] in ".؟?!":
                print(f"{t0:5.1f}| {' '.join(line)}")
                line, t0 = [], None


if __name__ == "__main__":
    main()
