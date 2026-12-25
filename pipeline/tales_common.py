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
import subprocess
from functools import lru_cache
from pathlib import Path

import podcast_common as PC

ROOT = PC.ROOT
COVER, TAIL = 1.0, 0.25
REEL_MAX = 175.0                                  # the whole reel with its cover, tail and 3.6 s end card stays under 180 s: longer is not a YouTube Short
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
        one = min(((abs(w["s"] - t), r) for t, h, r in at if h == k and abs(w["s"] - t) < 0.35), default=(0, None))[1]      # the nearest: a word may be said twice in a row
        if one is not None or k in fix:
            w["asr"], w["w"] = w["w"], w["w"].replace(k, one if one is not None else fix[k])
        if q or any(a <= w["s"] <= b for a, b in nc):
            w["hide"] = True
    return ws, name


# words that must not stand at the end of a caption line: what follows belongs to them (a negation, a preposition, a vocative ...)
CLINGS = set("في من على إلى الى عن مع ثم أو او يا لا ما لم لن ليس مو مش مهو إن أن ان إنه أنه كان كانت قال قالت يقول تقول قلت قالوا هذا هذه ذا هو هي بعد قبل عند كل أي اي غير بين حتى لما إذا اذا لو يعني اللي الذي التي "
             "أبو ابو أم ام ابن بن عبد بنت والله صلى الله عليه عليها إلا الا بس لكن ولكن وفي ومن ولا وما ولم وقال وقالت فقال فقالت وهو وهي سبحانه رضي رحمه ست سبع ثلاث أربع خمس".split())
STICKS = {("صلى", "الله"), ("الله", "عليه"), ("عليه", "وسلم"), ("عليه", "الصلاة"), ("الصلاة", "والسلام"), ("رضي", "الله"), ("الله", "عنه"), ("الله", "عنها"), ("سبحانه", "وتعالى"), ("عز", "وجل"), ("رحمه", "الله"), ("إن", "شاء"), ("شاء", "الله"),
          ("لا", "إله"), ("إلا", "الله"), ("الحمد", "لله"), ("جزاك", "الله"), ("رسول", "الله"), ("الله", "عز"), ("الله", "سبحانه"), ("ربنا", "عز"), ("ربنا", "سبحانه"), ("تدبير", "الله"), ("اذكري", "الله")}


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
            if p["w"][-1] in ".؟?!" or any(p["s"] + 0.1 < c <= w["s"] + 0.1 for c in cuts) or gap > 0.8 or (gap > 0.35 and bare(p) not in CLINGS):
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


@lru_cache(None)
def levels(project):
    """Loudness of the whole recording in dB, one value per 20 ms (measured once, kept next to the transcript)."""
    import numpy as np
    f, src = ROOT / "data" / "podcast" / project / "levels_20ms.npy", ROOT / PC.source(project)["audio"]["path"]
    if not f.exists():
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(src), "-ac", "1", "-ar", "16000", "-f", "s16le", "-"], capture_output=True, check=True).stdout
        x = np.frombuffer(raw, np.int16).astype("f4") / 32768
        n = len(x) // 320
        np.save(f, (20 * np.log10(np.sqrt((x[:n * 320].reshape(n, 320) ** 2).mean(1)) + 1e-6)).astype("f2"))
    return np.load(f)


def on_voice(project, clip, ws, parts=()):
    """The recogniser starts a word that follows a pause too early, sometimes by more than a second. Move such a word to the moment
    the voice is really heard (measured), so that no caption runs ahead of the sheikh. `parts`: [[a, b], ...] of the reel, whose
    words must stay inside their part. The text and the line breaks do not change."""
    import numpy as np
    full = levels(project)
    db = np.concatenate([full[round(a / 0.02):round(b / 0.02)] for a, b in kept(clip)])
    lo, hi = np.percentile(db, 8), np.percentile(db, 90)
    voice = db > lo + 0.4 * (hi - lo)
    first, new_line = [], True                                                 # the word opens a caption line (hidden words have no lines)
    for w in ws:
        first.append(new_line); new_line = bool(w.get("br")) or (new_line and bool(w.get("hide")))

    def onset(k):
        """When the voice starts again after a silence at the start of word k; None = no such silence, its end = nothing but silence."""
        w = ws[k]
        if w.get("br") and not first[k]: return None                              # the last word of a line was said before the pause
        v, q, most = voice[round(w["s"] / 0.02):round(w["e"] / 0.02)], 0, 10 if first[k] else 3
        while q < len(v) and v[q:q + 3].sum() == 3 and q <= most: q += 1          # the last breath of the word before
        if q > most or q >= len(v): return None
        r = next((n for n in range(q, len(v) - 2) if v[n:n + 3].all()), len(v))
        return None if (r - q) * 0.02 < 0.24 else round(w["s"] + r * 0.02, 2)
    moved, i = 0, 0
    while i < len(ws):
        j, o = i, onset(i)
        while o is not None and o >= ws[j]["e"] - 0.04 and not ws[j].get("br") and j + 1 < len(ws) and ws[j + 1]["s"] - ws[j]["e"] < 0.06:
            j += 1; o2 = onset(j); o = ws[j]["s"] if o2 is None else o2
        if o is not None and o < ws[j]["e"] - 0.04:
            t = max(ws[i]["s"], o - 0.06); step = min(0.16, (ws[j]["e"] - 0.05 - t) / (j - i + 1))
            top = next((b for a, b in parts if a - 0.05 <= ws[i]["s"] < b), None)
            if step > 0 and (top is None or t + step * (j - i) < top - 0.15):
                for k in range(i, j + 1):
                    new = round(t + step * (k - i), 2)
                    if new > ws[k]["s"]: ws[k]["s"] = new; ws[k]["e"] = max(ws[k]["e"], round(new + 0.05, 2)); moved += 1
        i = j + 1
    return moved


def reel_parts(sb):
    """The parts of the story that the reel keeps, cut where the voice is quiet. `keep` names the words (each cut at a word's start as the
    recogniser gives it, which is up to a quarter of a second off); `cut_at` {"<keep time>": <time>} says where the film is really cut."""
    R = sb.get("reel") or {}
    at = {round(float(k), 2): float(v) for k, v in (R.get("cut_at") or {}).items()}
    return [[at.get(round(a, 2), a), at.get(round(b, 2), b)] for a, b in R.get("keep") or []]


def reel_words(ws, sb):
    """Only the words that the reel keeps, inside their part: no caption of a sentence that was cut out shows at a cut."""
    R, out = sb.get("reel") or {}, []
    if not R.get("keep"):
        return ws
    for (a, b), (x, y) in zip(R["keep"], reel_parts(sb)):
        for w in ws:
            if a - 0.05 <= w["s"] < b - 0.05:
                s0 = min(max(w["s"], x), y - 0.05)
                out.append({**w, "s": round(s0, 2), "e": round(max(min(w["e"], y), s0 + 0.05), 2)})
    return out


def reel_map(sb, dur):
    """The reel as [[film time, story time, length], ...], or None when the reel is the whole story."""
    if not (sb.get("reel") or {}).get("keep"):
        return None
    out, o = [], 0.0
    for a, b in reel_parts(sb):
        out.append([round(o, 3), a, round(b - a, 3)])
        o += b - a
    return out


def reel_scenes(sb):
    """The scenes of the reel, without flashes at its joints: a scene that begins just after a joint begins at the joint, and a scene that would
    show for less than 0.7 s before a joint (or before the end card) does not begin there. (Up to 0.1 / 0.25 s the dark joint hides it.)"""
    parts, out = reel_parts(sb), [dict(s) for s in sb["scenes"]]
    for n, (a, b) in enumerate(parts):
        end = b + (TAIL if n == len(parts) - 1 else 0)
        for s in out:
            if n and a + 0.1 <= s["at"] <= a + 0.7:
                s["at"] = a
            elif b - 0.7 < s["at"] < end - 0.25:
                s["at"] = round(end + 0.01, 2)
    return out


def cut_levels(project, clip):
    """(level(t): the louder of the 20 ms before and after a story time, the level of quiet, the level of the voice), in dB."""
    import numpy as np
    full = levels(project)
    db = np.concatenate([full[round(a / 0.02):round(b / 0.02)] for a, b in kept(clip)]).astype(float)
    lo, hi = float(np.percentile(db, 8)), float(np.percentile(db, 90))
    return (lambda t: float(max(db[max(0, min(len(db) - 1, round(t / 0.02) + k))] for k in (-1, 0)))), lo, hi


def reel_length(sb, dur):
    m = reel_map(sb, dur)
    return dur if m is None else round(sum(x[2] for x in m), 3)


@lru_cache(None)
def catalog():
    return json.loads((ROOT / "renderer" / "js" / "cine" / "catalog.json").read_text(encoding="utf-8"))
