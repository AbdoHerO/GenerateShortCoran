"""The words of a story with their times (story time), for the storyboard writer: one line per breath.

  tales_words.py <story> [--words]      -> data/podcast/<project>/clips/<story>.lines.txt (and printed)
  tales_words.py <story> --both         under each line that the first pass heard differently: what it heard
  tales_words.py <story> --captions     the caption lines of both films exactly as they will be shown (corrections in, hidden words out)

  12.35-15.10 (+0.62) خرج من البيت ...      start-end, the silence before the line in seconds, then the words as heard
`--words` adds the start of every word. ⟦ ⟧ = matches the Quran: heard, never captioned. ‖ = a cut of the recording.
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "pipeline"))
import podcast_common as PC  # noqa: E402
import tales_common as T  # noqa: E402


def lines(sid, each=False, both=False):
    project, clip = T.story(sid)
    other = T.other_hearing(project, clip) if both else []
    ws, name = T.raw_words(project, clip)
    mask, out, cur, last = PC.quran_mask([w["w"] for w in ws]), [], [], 0.0
    joins, o = [], 0.0
    for a, b in T.kept(clip)[:-1]:
        o += b - a
        joins.append(round(o, 2))

    def flush():
        nonlocal last, cur
        if not cur:
            return
        s, e = cur[0][0]["s"], cur[-1][0]["e"]
        cut = "‖ " if any(last - 0.3 <= j <= s + 0.3 for j in joins) and out else ""
        txt = " ".join((f"[{w['s']:.2f}]" if each else "") + (f"⟦{w['w']}⟧" if q else w["w"]) for w, q in cur)
        out.append(f"{s:7.2f}-{e:7.2f} (+{max(0, s - last):.2f}) {cut}{txt}")
        second = " ".join(w["w"] for w in other if s - 0.12 <= w["s"] < e - 0.05)
        if second and T.sounds(second) != T.sounds(" ".join(w["w"] for w, _ in cur)):
            out.append(f"{'':16} other hearing: {second}")
        last, cur = e, []

    for w, q in zip(ws, mask):
        if cur and (w["s"] - cur[-1][0]["e"] > 0.28 or len(cur) >= 11 or cur[-1][0]["w"][-1] in ".؟?!"):
            flush()
        cur.append((w, q))
    flush()
    head = f"{sid} · {T.duration(clip):.2f} s of story · {name} words · cuts at story time {joins or 'none'}"
    return project, [head, *out]


def captions(sid):
    project, clip = T.story(sid)
    ws, _ = T.words(project, clip, T.board(project, sid))
    for name, wide in (("16:9 film", True), ("9:16 film", False)):
        print(f"== {name}")
        cur = []
        for w in T.break_lines([dict(w) for w in ws], wide):
            if not w.get("hide"):
                cur.append(w)
                if w.get("br"):
                    print(f"{cur[0]['s']:7.2f}  {' '.join(x['w'] for x in cur)}")
                    cur = []


if __name__ == "__main__":
    if "--captions" in sys.argv:
        captions(sys.argv[1])
        sys.exit()
    project, L = lines(sys.argv[1], "--words" in sys.argv, "--both" in sys.argv)
    f = ROOT / "data" / "podcast" / project / "clips" / f"{sys.argv[1]}.lines.txt"
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_text("\n".join(L) + "\n", encoding="utf-8")
    print("\n".join(L))
