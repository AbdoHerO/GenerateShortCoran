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


def quran_mask(words, n=3):
    """words: [str]. Returns a list of booleans, True where a word belongs to a Quran-matching run of >= n words."""
    g = quran_ngrams(n)
    nw = [norm_word(w) for w in words]
    mask = [False] * len(words)
    for i in range(len(nw) - n + 1):
        if all(nw[i:i + n]) and tuple(nw[i:i + n]) in g:
            for k in range(i, i + n):
                mask[k] = True
    i = 0
    while i < len(mask):                       # unmask a run that is exactly one everyday formula
        if mask[i]:
            j = i
            while j < len(mask) and mask[j]:
                j += 1
            if tuple(nw[i:j]) in EVERYDAY:
                for k in range(i, j):
                    mask[k] = False
            i = j
        else:
            i += 1
    return mask
