"""Shared helpers for the podcast-reel projects (podcast/<project>/): find a clip's project, its source facts, and
the Quran-quote mask that keeps verse text off the screen.

Clip ids are unique across projects (each project has a `clip_prefix` in source.json: Fanjan 277 = c01…, Fahem 36 =
f01…), so out/podcast/<clip>/ and the Creative Hub ledger stay flat.
"""
import json, re, urllib.request
from functools import lru_cache
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DEFAULTS = {"series": "علاقات", "credit": "ياسر الحزيمي · بودكاست فنجان", "clip_prefix": "c"}


# drawing engines: the five cartoon styles share podcast.html; each cinematic style has its own backend (a change in one
# backend never makes the reels of another style look out of date)
_OLD = ["renderer/js/podcast.js", "renderer/js/podcast_world.js", "renderer/js/puppet.js", "renderer/podcast.html"]
CINE = {"cinematic_25d": "style_25d", "shadow_play": "style_shadow", "diorama_3d": "style_3d"}


def engine_files(style=None):
    if style not in CINE:
        return [ROOT / f for f in _OLD]
    d = ROOT / "renderer" / "js" / "cine"
    return [ROOT / "renderer" / "cine.html", d / "core.js", *sorted(d.glob(CINE[style] + "*.js"))]


def engine_sha(style=None):
    import hashlib
    h = hashlib.sha256()
    for f in engine_files(style):
        h.update(f.read_bytes())
    return h.hexdigest()


def projects():
    return sorted(p.parent.name for p in (ROOT / "podcast").glob("*/source.json"))


@lru_cache(None)
def source(project):
    s = json.loads((ROOT / "podcast" / project / "source.json").read_text(encoding="utf-8"))
    return {**DEFAULTS, **s}


def clips(project):
    p = ROOT / "podcast" / project / "clips.json"
    return json.loads(p.read_text(encoding="utf-8"))["clips"] if p.exists() else []


def all_clips():
    return [(pr, c) for pr in projects() for c in clips(pr)]


def project_of(cid):
    for pr, c in all_clips():
        if c["id"] == cid:
            return pr
    raise SystemExit(f"no clip {cid} in any podcast/*/clips.json")


def clip(cid):
    pr = project_of(cid)
    return pr, next(c for c in clips(pr) if c["id"] == cid)


# ---------------------------------------------------------------- Quran quotes in the guest's speech
# The guest's voice is kept, but Quran text is never typed on screen (CLAUDE.md rule 1). Captions come from Whisper,
# so any run of >= 3 consecutive words that also appears, in order, in the Quran is hidden from the captions and
# listed on the review sheet. Normalised: no diacritics, one alef, ya/alef maqsura, ta marbuta/ha, no tatweel.
QURAN_CACHE = ROOT / "data" / "quran_simple_clean.json"
_DIAC = re.compile("[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]")


def norm_word(w):
    w = _DIAC.sub("", w)
    w = re.sub("[إأآٱا]", "ا", w).replace("ى", "ي").replace("ة", "ه").replace("ؤ", "و").replace("ئ", "ي")
    return re.sub(r"[^\u0621-\u064A]", "", w)


def _ed(a, b):
    """Edit distance between two words."""
    d = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        p, d[0] = d[0], i
        for j, y in enumerate(b, 1):
            p, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, p + (x != y))
    return d[-1]


def _ed1(a, b):
    """True when a and b differ by at most one letter (one substitution, insertion or deletion)."""
    if a == b:
        return True
    if abs(len(a) - len(b)) > 1:
        return False
    if len(a) == len(b):
        return sum(x != y for x, y in zip(a, b)) == 1
    if len(a) > len(b):
        a, b = b, a
    return any(b[:i] + b[i + 1:] == a for i in range(len(b)))


@lru_cache(None)
def quran_fuzzy4():
    """Quran 4-word runs keyed with one position blanked: (key) -> the words that fill the blank."""
    quran_ngrams()
    data = json.loads(QURAN_CACHE.read_text(encoding="utf-8"))
    idx = {}
    for s in data["data"]["surahs"]:
        for a in s["ayahs"]:
            ws = [w for w in (norm_word(x) for x in a["text"].split()) if w]
            for i in range(len(ws) - 3):
                t = ws[i:i + 4]
                for j in range(4):
                    idx.setdefault((j,) + tuple(t[:j] + t[j + 1:]), set()).add(t[j])
    return idx


@lru_cache(None)
def quran_ngrams(n=3):
    if not QURAN_CACHE.exists():
        req = urllib.request.Request("https://api.alquran.cloud/v1/quran/quran-simple-clean", headers={"User-Agent": "quran-video-builder/0.1"})
        with urllib.request.urlopen(req, timeout=120) as r:
            data = json.loads(r.read())
        QURAN_CACHE.parent.mkdir(parents=True, exist_ok=True)
        QURAN_CACHE.write_text(json.dumps(data, ensure_ascii=False), encoding="utf-8")
    data = json.loads(QURAN_CACHE.read_text(encoding="utf-8"))
    grams = set()
    for s in data["data"]["surahs"]:
        for a in s["ayahs"]:
            ws = [norm_word(w) for w in a["text"].split()]
            ws = [w for w in ws if w]
            for i in range(len(ws) - n + 1):
                grams.add(tuple(ws[i:i + n]))
    return grams


# everyday formulas that are speech, not a quotation, when they stand alone (a longer Quran run stays hidden)
EVERYDAY = {("ان", "شاء", "الله"), ("ما", "شاء", "الله")}
# whole sentences of a speaker, read by a person, that share three words with a verse by chance (a dialect «there is no hope»): the
# exact sentence only, never part of it, and only when the matching run does not reach beyond the sentence
SPEECH = ["قال له ما في امل ابدا", "انا اعلم ان الله عادل", "انا اعلم ان الله عاد"]


def quran_mask(words, n=3):
    """words: [str]. Returns a list of booleans, True where a word belongs to a Quran-matching run of >= n words."""
    g = quran_ngrams(n)
    nw = [norm_word(w) for w in words]
    mask = [False] * len(words)
    fz = quran_fuzzy4()
    for i in range(len(nw) - n + 1):
        t = nw[i:i + n]
        if not all(t):
            continue
        if tuple(t) in g:
            for k in range(i, i + n):
                mask[k] = True
    # a 4-word Quran run with one misheard letter in one word (Whisper: «وعجلت إليك ربي لترضى» for «رب»)
    for i in range(len(nw) - 3):
        t = nw[i:i + 4]
        if not all(t):
            continue
        for j in range(4):
            if len(t[j]) >= 3 and any(_ed1(t[j], c) for c in fz.get((j,) + tuple(t[:j] + t[j + 1:]), ())):
                for k in range(i, i + 4):
                    mask[k] = True
                break
    i = 0
    while i < len(mask):                       # unmask a run that is exactly one everyday formula
        if mask[i]:
            j = i
            while j < len(mask) and mask[j]:
                j += 1
            run = nw[i:j]
            takbir = j - i == 3 and any(run[k:k + 2] == ["الله", "اكبر"] for k in range(2))   # «الله أكبر» + one word
            if tuple(run) in EVERYDAY or takbir:
                for k in range(i, j):
                    mask[k] = False
            for s in (x.split() for x in SPEECH):
                if any(nw[k:k + len(s)] == s and k + len(s) >= j for k in range(max(0, j - len(s)), i + 1)):
                    for k in range(i, j):
                        mask[k] = False
            i = j
        else:
            i += 1
    return mask
