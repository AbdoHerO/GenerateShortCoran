"""True stories told by sheikhs («قصص حقيقية», owner request 2026-12-24): shared helpers.

One story = one storyboard = two films: the desktop film (16:9, the whole story, for YouTube's Videos tab) and the reel
(9:16, the whole story when it is short, else a cut of it). Ids: m01 = the story; its films are m01w (desktop) and m01r (reel).

Three clocks:
  source time  seconds in the sheikh's recording (clips.json start / end / cut, pass-2 words)
  story time   the story after the `cut` ranges are taken out: everything in the storyboard uses it
  film time    story time + the 1 s cover (desktop); for a reel with "keep" ranges, the kept parts joined + the cover

clips.json of a stories project: {"id", "start", "end", "cut": [[a, b], ...], "title", "style", "credit"?, "idea", "review", ...}
storyboard: as docs/podcast_reels/STORYBOARD.md, in story time, plus "reel": {"keep": [[a, b], ...], "title"?, "thumb_at"?}
"""
import json
from functools import lru_cache
from pathlib import Path

import podcast_common as PC

ROOT = PC.ROOT
COVER, TAIL = 1.0, 0.25
REEL_MAX = 178.0                                  # YouTube Shorts and Instagram reels end at 3 minutes; the end card needs none of it
PROJECTS = [p for p in PC.projects() if p.startswith("stories_")]


def stories():
    return [(p, c) for p in PROJECTS for c in PC.clips(p)]


def story(sid):
    for p, c in stories():
        if c["id"] == sid:
            return p, c
    raise SystemExit(f"no story {sid} in podcast/stories_*/clips.json")


def kept(clip):
    """The parts of the recording that make the story, in source time: [[a, b], ...]."""
    out, a = [], clip["start"]
    for x, y in sorted(clip.get("cut", [])):
        if not (clip["start"] <= x < y <= clip["end"]):
            raise SystemExit(f"{clip['id']}: cut [{x}, {y}] is outside the story")
        if x - a > 0.01:
            out.append([a, x])
        a = y
    if clip["end"] - a > 0.01:
        out.append([a, clip["end"]])
    return out


def duration(clip):
    return round(sum(b - a for a, b in kept(clip)), 3)


def to_story(clip, t):
    """Source time -> story time; None inside a cut."""
    o = 0.0
    for a, b in kept(clip):
        if a - 1e-6 <= t <= b + 1e-6:
            return o + t - a
        o += b - a
    return None


def board(project, sid):
    return json.loads((ROOT / "podcast" / project / "storyboard" / f"{sid}.json").read_text(encoding="utf-8"))


def raw_words(project, clip, src=None):
    """Pass-2 words (pass 1 while they are missing) in story time: [{"w", "s", "e"}], and which pass they come from."""
    f = ROOT / "data" / "podcast" / project / "clips" / f"{clip['id']}.words.json"
    src, name = (src, "pass1") if src else (f, "pass2") if f.exists() else (ROOT / "data" / "podcast" / project / "transcript.json", "pass1")
    data, out = json.loads(src.read_text(encoding="utf-8")), []
    # Whisper sometimes glues several words into one token: they share its time
    for w in (w for s in data["segments"] for w in s["words"]):
        o = 0.0
        for a, b in kept(clip):
            s, e = max(w["s"], a), min(w["e"], b)
            # a word belongs to a part when at least half of it (or 80 ms) is heard there
            if e - s > min(0.08, (w["e"] - w["s"]) / 2) and w["s"] < b - 0.05:
                out.append({"w": w["w"], "s": round(o + s - a, 2), "e": round(o + e - a, 2)})
                break
            o += b - a
    return out, name


def other_hearing(project, clip):
    """The words of the fast first pass in story time, when the accurate ones are in use: a second hearing of the same speech."""
    f = ROOT / "data" / "podcast" / project / "transcript.json"
    return raw_words(project, clip, f)[0] if f.exists() and (f.parent / "clips" / f"{clip['id']}.words.json").exists() else []


SOUNDS = str.maketrans({"ص": "س", "ث": "س", "ط": "ت", "ظ": "د", "ض": "د", "ذ": "د", "ز": "د", "ق": "ك", "غ": "ك", "ج": "ك", "ح": "ه", "ة": "ه", "أ": "ا", "إ": "ا", "آ": "ا", "ى": "ا", "ع": "ا", "ؤ": "و", "ئ": "ي", "ء": None})


def sounds(text):
    """The text as it sounds, roughly: letters that a recogniser of dialect mixes up are one letter, no spaces."""
    return "".join(c for c in text.translate(SOUNDS) if "\u0621" <= c <= "\u064a")


def unlike(heard, right):
    """0 = sounds the same, 1 = nothing in common."""
    a, b = sounds(heard), sounds(right)
    return PC._ed(a, b) / max(1, len(a), len(b))


def retext(ws, a, b, text):
    """Put the right words in place of those heard between a and b (caption_text). They share the time of the heard ones."""
    i = next((k for k, w in enumerate(ws) if w["s"] >= a - 0.02), len(ws))
    j = next((k for k, w in enumerate(ws) if w["s"] >= b - 0.02), len(ws))
    old, new = ws[i:j], text.split()
    if not old or not new:
        return ws
    if len(old) == len(new):
        put = [{**w, "asr": w["w"], "w": n} for w, n in zip(old, new)]
    else:
        # the voiced time of the old words, shared out by the number of letters
        total, put, pos = sum(w["e"] - w["s"] for w in old), [], 0.0
        def at(x):
            for w in old:
                if x <= w["e"] - w["s"] + 1e-6:
                    return w["s"] + x
                x -= w["e"] - w["s"]
            return old[-1]["e"]
        n = sum(len(x) + 1 for x in new)
        for x in new:
            d = total * (len(x) + 1) / n
            put.append({"w": x, "s": round(at(pos + 0.002), 2), "e": round(at(pos + d), 2), "asr": ""})
            pos += d
    return ws[:i] + put + ws[j:]


def words(project, clip, sb):
    """Caption words in story time: spelling corrected (caption_fix, caption_text), Quran quotes and no_captions ranges marked `hide`."""
    ws, name = raw_words(project, clip)
    heard = PC.quran_mask([w["w"] for w in ws])
    for w, q in zip(ws, heard):
        if q:
            w["q"] = True
    for a, b, text in sb.get("caption_text", []):
        ws = retext(ws, a, b, text)
    mask, fix, nc = PC.quran_mask([w["w"] for w in ws]), sb.get("caption_fix", {}), sb.get("no_captions", [])
    mask = [m or bool(w.pop("q", False)) for m, w in zip(mask, ws)]
    at = sb.get("caption_fix_at", [])             # [[time, heard, right], ...]: one place only, when the same heard form is right elsewhere
    for w, q in zip(ws, mask):
        k = w["w"].strip(".،؟?! ")
        one = next((r for t, h, r in at if h == k and abs(w["s"] - t) < 0.35), None)
        if one is not None or k in fix:
            w["asr"], w["w"] = w["w"], w["w"].replace(k, one if one is not None else fix[k])
        if q or any(a <= w["s"] <= b for a, b in nc):
            w["hide"] = True
    return ws, name


# words that must not stand at the end of a caption line: what follows belongs to them (a negation, a preposition, a vocative ...)
CLINGS = set("في من على إلى الى عن مع ثم أو او يا لا ما لم لن ليس مو مش مهو إن أن ان إنه أنه كان كانت قال قالت يقول تقول قلت قالوا هذا هذه ذا هو هي بعد قبل عند كل أي اي غير بين حتى لما إذا اذا لو يعني اللي الذي التي "
             "أبو ابو أم ام ابن بن عبد بنت والله صلى الله عليه عليها إلا الا بس لكن ولكن وفي ومن ولا وما ولم وقال وقالت فقال فقالت وهو وهي سبحانه رضي رحمه ست سبع ثلاث أربع خمس".split())
STICKS = {("صلى", "الله"), ("الله", "عليه"), ("عليه", "وسلم"), ("عليه", "الصلاة"), ("الصلاة", "والسلام"), ("رضي", "الله"), ("الله", "عنه"), ("الله", "عنها"), ("سبحانه", "وتعالى"), ("عز", "وجل"), ("رحمه", "الله"), ("إن", "شاء"), ("شاء", "الله"),
          ("لا", "إله"), ("إلا", "الله"), ("الحمد", "لله"), ("جزاك", "الله"), ("رسول", "الله")}


def break_lines(ws, wide, cuts=()):
    """Mark the last word of every caption line with `br`. Lines end at a full stop or a real pause; between those the words are
    shared out so that no word stands alone, no line ends on a word that needs the next one, and lines are about equally long.
    `cuts`: story times where the reel jumps; a line never runs across one."""
    per, letters = (7, 42) if wide else (4, 24)
    seen, segs, cur = [w for w in ws if not w.get("hide")], [], []
    bare = lambda w: w["w"].strip(".،؟?! ")
    for w in seen:
        w.pop("br", None)
        if cur:
            gap, p = w["s"] - cur[-1]["e"], cur[-1]
            if p["w"][-1] in ".؟?!" or any(p["s"] < c <= w["s"] + 0.05 for c in cuts) or gap > 0.8 or (gap > 0.35 and bare(p) not in CLINGS):
                segs.append(cur); cur = []
        cur.append(w)
    if cur:
        segs.append(cur)
    size = lambda a: sum(len(w["w"]) for w in a)
    for g in segs:
        n, aim = len(g), size(g) / max(1, -(-size(g) // (letters * 0.86)))
        best = [0.0] + [1e9] * n; prev = [0] * (n + 1)
        for j in range(1, n + 1):
            for i in range(max(0, j - per), j):
                a = g[i:j]
                if size(a) > letters and j - i > 1:
                    continue
                c = 1.0 + ((size(a) - aim) / aim) ** 2 * 2
                if j < n:
                    c += 2.5 * (bare(a[-1]) in CLINGS) + 6 * ((bare(a[-1]), bare(g[j])) in STICKS) - 0.8 * min(1, (g[j]["s"] - a[-1]["e"]) / 0.25) - 0.8 * (a[-1]["w"][-1] == "،")
                c += (3 if j - i == 1 and n > 1 else 0) + (1.5 if a[-1]["e"] - a[0]["s"] < 0.7 and n > 1 else 0)
                if best[i] + c < best[j]:
                    best[j], prev[j] = best[i] + c, i
        j = n
        while j:
            g[j - 1]["br"] = True
            j = prev[j]
    return ws


def reel_map(sb, dur):
    """The reel as [[film time, story time, length], ...], or None when the reel is the whole story."""
    keep = (sb.get("reel") or {}).get("keep")
    if not keep:
        return None
    out, o = [], 0.0
    for a, b in keep:
        out.append([round(o, 3), a, round(b - a, 3)])
        o += b - a
    return out


def reel_length(sb, dur):
    m = reel_map(sb, dur)
    return dur if m is None else round(sum(x[2] for x in m), 3)


@lru_cache(None)
def catalog():
    return json.loads((ROOT / "renderer" / "js" / "cine" / "catalog.json").read_text(encoding="utf-8"))
