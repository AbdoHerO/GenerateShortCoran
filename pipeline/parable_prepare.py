"""Build render_data.json for a « بدون رياء » PARABLE reel (kind "parable", renderer/parable.html).

A parable reel tells a hadith with an animated painted scene (faceless characters, light, camera) and almost no text:
  hook   = the HadeethEnc title (ar + en) on the cover and in the first seconds;
  labels = one or two very short words CUT from the hadith itself (e.g. «غَرِيبٌ» / "a stranger"), shown in the story;
  end    = the full hadith (ar + en, verbatim, on 1-2 pages), the source block, then the brand.

Accuracy: every religious string is copied from data/h_<id>/source.json (and verified.json for the references).
Labels and page splits are found with plain-letter SEARCH KEYS (written below, never displayed) and then SLICED out of
the source text, so what is drawn is always the exact source characters (diacritics included); every slice is checked.
The only other text is LABELS from hadith_prepare.py (credit line, grade label, cover label, brand).
The one mechanical edit: a trailing comma/colon at the very end of the title is dropped for the title card.

Usage: python pipeline/parable_prepare.py h4704 [h3127 ...]   -> data/h_<id>_P/render_data.json
       then: python pipeline/sfx.py data/h_<id>_P/render_data.json
"""
import json, pathlib, re, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from hadith_prepare import LABELS, split_intro  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parents[1]
FPS, W, H = 30, 1080, 1920
OUTRO_MIN = 4.5                    # seconds of end card (logo, hadith title, Instagram account)
SOCIAL_HANDLE = "@without_riya2"   # the owner's Instagram account (instagram.com/without_riya2)
DIAC = "[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]*"
ALEF = "[اأإآٱ]"

# Per scene: style, timing (seconds), label search keys [key, occurrence], page split keys, sound events.
# Search keys are plain letters; the text drawn is the slice of the source that they match.
SCENES = {
    "h4704": {
        "hid": "4704", "style": "journey", "theme": "night", "duration": 27.0,
        "hook": [1.0, 4.4],
        "labels": [
            {"key": "stranger", "ar": ["غريب", 1], "en": ["a stranger", 1], "start": 5.2, "end": 8.6},
            {"key": "wayfarer", "ar": ["عابر سبيل", 1], "en": ["a wayfarer", 1], "start": 9.4, "end": 12.8},
        ],
        "split": {"ar": ["وكان ابن عمر", 1], "en": ["Ibn ‘Umar used to say", 1]},
        "pages": [14.2, 19.8, 25.0], "source_at": 21.8, "outro": [25.0, 27.0],
        # walk: one step every `period` s from `offset` (the renderer reads the same entry: steps and sound stay in sync)
        "sfx": [
            {"type": "steps", "start": 0.0, "end": 25.5, "period": 0.575, "offset": 0.0, "gain": 1.6},
            {"type": "crickets", "start": 6.0, "end": 13.5, "gain": 0.3},
            {"type": "shimmer", "start": 12.5, "end": 27.0, "gain": 0.2},
        ],
    },
    "h3127": {
        "hid": "3127", "style": "landscape", "theme": "ivory", "duration": 27.5,
        "hook": [1.0, 4.4],
        "labels": [
            {"key": "musk", "ar": ["حامل المسك", 2], "en": ["the carrier of the musk", 1], "start": 5.0, "end": 9.2},
            {"key": "bellows", "ar": ["نافخ الكير", 2], "en": ["the blower of the bellows", 1], "start": 11.0, "end": 15.0},
        ],
        "split": {"ar": ["فحامل المسك", 1], "en": ["The carrier of the musk", 1]},
        "pages": [17.0, 21.8, 25.6], "source_at": 23.4, "outro": [25.6, 27.5],
        "sfx": [
            {"type": "shimmer", "start": 3.5, "end": 10.0, "gain": 0.35},
            {"type": "fire", "start": 8.8, "end": 16.6, "gain": 1.1},
            {"type": "bellows", "start": 9.4, "end": 15.8, "period": 1.6, "offset": 9.4, "gain": 1.0},
            {"type": "shimmer", "start": 15.6, "end": 27.5, "gain": 0.25},
        ],
    },
    "h5516": {
        "hid": "5516", "style": "night_house", "theme": "night", "duration": 22.0,
        "hook": [1.0, 4.2],
        "labels": [
            {"key": "times", "ar": ["مائة مرة", 1], "en": ["one hundred times", 1], "start": 4.6, "end": 10.6},
            {"key": "foam", "ar": ["زبد البحر", 1], "en": ["the foam of the sea", 1], "start": 11.6, "end": 15.0},
        ],
        # the counter of the story: 1 -> 100 (the hadith says «مِائَةَ مَرَّةٍ»; the label above is cut from it)
        "counter": {"from": 1, "to": 100, "start": 4.6, "end": 9.8},
        "split": None,
        "pages": [15.4, 20.4], "source_at": 17.8, "outro": [20.4, 22.0],
        "sfx": [
            {"type": "crickets", "start": 0.5, "end": 11.5, "gain": 0.25},
            {"type": "waves", "start": 9.5, "end": 22.0, "gain": 1.2},
            {"type": "shimmer", "start": 12.4, "end": 16.0, "gain": 0.25},
        ],
    },
}


# more scenes, one JSON file each (so several people can add scenes at once): pipeline/parable_scenes/h<id>.json
for _f in sorted((ROOT / "pipeline" / "parable_scenes").glob("*.json")) if (ROOT / "pipeline" / "parable_scenes").exists() else []:
    SCENES[_f.stem] = json.loads(_f.read_text(encoding="utf-8"))


def key_regex(key):
    """Plain-letter search key -> regex tolerant to diacritics, tatweel and alef forms (Arabic) or exact (Latin)."""
    if not re.search(r"[\u0600-\u06FF]", key):
        return re.escape(key)
    out = []
    for ch in key:
        if ch == " ":
            out.append(r"\s+")
        elif ch in "اأإآٱ":
            out.append(ALEF + DIAC)
        else:
            out.append(re.escape(ch) + DIAC)
    return "".join(out)


def find_span(text, key, occ=1):
    ms = list(re.finditer(key_regex(key), text))
    if len(ms) < occ:
        raise SystemExit(f"search key «{key}» (occurrence {occ}) not found in the source text")
    m = ms[occ - 1]
    return m.start(), m.end()


def cut(text, key, occ=1):
    a, b = find_span(text, key, occ)
    s = text[a:b]
    assert s and s in text
    return s


def norm(s):
    return " ".join(str(s).split())


def split_at(text, key, occ=1):
    a, _ = find_span(text, key, occ)
    p1, p2 = text[:a].strip(), text[a:].strip()
    if norm(p1 + " " + p2) != norm(text):
        raise SystemExit("page split changed the text")
    return p1, p2


def prepare(scene_id):
    cfg = SCENES[scene_id]
    hid = cfg["hid"]
    src = json.loads((ROOT / "data" / f"h_{hid}" / "source.json").read_text(encoding="utf-8"))
    ar, en = src["ar"], src.get("en") or {}
    if ar.get("grade", "").strip() != "صحيح":
        raise SystemExit(f"h{hid}: grade is not صحيح")
    vf = ROOT / "data" / f"h_{hid}" / "verified.json"
    refs = [x.rstrip(".") for x in json.loads(vf.read_text(encoding="utf-8"))["verified_refs"]] if vf.exists() else []
    if not refs:
        raise SystemExit(f"h{hid}: no verified reference (run verify_hadith.py {hid} first)")

    title_ar = ar["title"].strip()          # exactly as HadeethEnc wrote it (no punctuation trimmed: nothing is "fixed")
    title_en = en.get("title", "").strip()
    intro, body = split_intro(ar)
    body_en = en["hadeeth"].strip()
    if cfg["split"]:
        a1, a2 = split_at(body, *cfg["split"]["ar"])
        e1, e2 = split_at(body_en, *cfg["split"]["en"])
        pages = [{"intro_ar": intro, "ar": a1, "en": e1}, {"ar": a2, "en": e2}]
    else:
        pages = [{"intro_ar": intro, "ar": body, "en": body_en}]
    # integrity: the pages put together are the whole hadith
    if norm(" ".join([intro] + [p["ar"] for p in pages])) != norm(ar["hadeeth"]):
        raise SystemExit("pages do not rebuild the Arabic hadith")
    if norm(" ".join(p["en"] for p in pages)) != norm(en["hadeeth"]):
        raise SystemExit("pages do not rebuild the English hadith")
    pt = cfg["pages"]
    for i, p in enumerate(pages):
        p["start"], p["end"] = pt[i], pt[i + 1]

    labels = []
    for lb in cfg["labels"]:
        labels.append({"key": lb["key"], "ar": cut(ar["hadeeth"], *lb["ar"]), "en": cut(en["hadeeth"], *lb["en"]),
                       "start": lb["start"], "end": lb["end"]})

    source = {"attribution_ar": ar.get("attribution", "").strip(), "grade_ar": ar.get("grade", "").strip(),
              "grade_label_ar": LABELS["grade_label_ar"], "grade_label_en": LABELS["grade_label_en"],
              "attribution_en": en.get("attribution", "").strip(), "grade_en": en.get("grade", "").strip(),
              "refs_ar": refs, "credit_ar": LABELS["credit_ar"], "credit_en": LABELS["credit_en"],
              "start": cfg["source_at"], "end": cfg["outro"][0]}
    D = cfg["duration"]
    # end card (owner 2026-12-20): logo, hadith title and the Instagram account - at least OUTRO_MIN seconds, the reel
    # is lengthened if the scene gave it less (the picture keeps playing under the card)
    outro = [float(cfg["outro"][0]), float(cfg["outro"][1])]
    if outro[1] - outro[0] < OUTRO_MIN:
        outro[1] = round(outro[0] + OUTRO_MIN, 2)
        D = round(max(D, outro[1]), 2)
    # cards: the same timing contract as the reminder reels (sfx.py puts a whoosh at each card start)
    cards = [{"type": "hook", "ar": title_ar, "en": title_en, "start": cfg["hook"][0], "end": cfg["hook"][1]},
             {"type": "hadith", "start": pt[0], "end": pt[-1]},
             {"type": "source", "start": cfg["source_at"], "end": outro[0]},
             {"type": "outro", "start": outro[0], "end": outro[1]}]
    rd = {"kind": "parable", "id": f"h{hid}_P", "fps": FPS, "W": W, "H": H, "duration": D,
          "scene": scene_id, "style": cfg["style"], "theme": cfg["theme"],
          "brand": {"ar": LABELS["brand_ar"], "en": LABELS["brand_en"], "logo": "assets/brand/without_riyaa_logo.png",
                    "handle": SOCIAL_HANDLE, "platform": "Instagram"},
          "cover": {"title_ar": title_ar, "title_en": title_en,
                    "label_ar": LABELS["cover_label_ar"], "label_en": LABELS["cover_label_en"]},
          "labels": labels, "pages": pages, "source": source, "cards": cards,
          **({"counter": cfg["counter"] | {"label": "times"}} if cfg.get("counter") else {}),
          "sfx": cfg["sfx"],
          "hadeethenc": {"id": hid, "url_ar": src["meta"]["source_ar"], "url_en": src["meta"]["source_en"]},
          "audio": {"file": "audio_master.wav"}}
    d = ROOT / "data" / f"h_{hid}_P"
    d.mkdir(parents=True, exist_ok=True)
    if cfg.get("vo"):
        # voice-over (pipeline/vo.py must have run: data/h_<id>_P/vo/vo.json): the title over the hook, then the hadith
        # sentence by sentence from `hadith_at` (or per-sentence times in `at`), with `gap` seconds between sentences
        vcfg, meta = cfg["vo"], json.loads((d / "vo" / "vo.json").read_text(encoding="utf-8"))
        cues, t = [], None
        if vcfg.get("mode") == "labels":
            # story mode: the narrator line at `intro_at`, then each caption's words at the caption's start (+lead)
            lab = {l["key"]: l for l in labels}
            for i, sg in enumerate(meta["segments"]):
                at = float(vcfg.get("intro_at", cfg["hook"][1] + 0.3)) if sg["part"] == "intro" else lab[sg["key"]]["start"] + float(vcfg.get("lead", 0.25))
                cues.append({"seg": i, "part": sg["part"], "key": sg.get("key"), "at": round(at, 2), "end": round(at + sg["duration"], 2), "text": sg["text"]})
            cues.sort(key=lambda c: c["at"])
            for a, b in zip(cues, cues[1:]):
                if a["end"] > b["at"] + 0.05:
                    raise SystemExit(f"{scene_id}: the voice of «{a['key']}» ({a['at']}–{a['end']} s) runs into «{b['key']}» at {b['at']} s - give that caption more time")
            meta["segments"] = meta["segments"]
        for i, sg in (enumerate(meta["segments"]) if vcfg.get("mode") != "labels" else []):
            if sg["part"] == "title":
                at = float(vcfg.get("title_at", cfg["hook"][0] + 0.25))
            else:
                at = float(vcfg["at"][len([c for c in cues if c["part"] != "title"])]) if vcfg.get("at") else \
                     (float(vcfg["hadith_at"]) if t is None else t + float(vcfg.get("gap", 0.35)))
                t = at + sg["duration"]
            cues.append({"seg": i, "part": sg["part"], "at": round(at, 2), "end": round(at + sg["duration"], 2), "text": sg["text"]})
        last = max(c["end"] for c in cues)
        if last > cfg["outro"][0] + 0.2:
            raise SystemExit(f"{scene_id}: the voice ends at {last:.1f} s, after the outro ({cfg['outro'][0]} s) - retime the scene")
        rd["vo"] = {"dir": "vo", "cues": cues, "gain": vcfg.get("gain", 1.0), "bed": vcfg.get("bed", 0.42),
                    "flagged": meta.get("flagged", [])}
    (d / "render_data.json").write_text(json.dumps(rd, ensure_ascii=False, indent=1), encoding="utf-8")
    return d / "render_data.json", rd


if __name__ == "__main__":
    for s in sys.argv[1:] or list(SCENES):
        p, rd = prepare(s)
        print(p, rd["duration"], "s |", " | ".join(f"{l['key']}: «{l['ar']}» / {l['en']}" for l in rd["labels"]),
              "| pages", len(rd["pages"]))
