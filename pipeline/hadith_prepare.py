"""Build render_data.json for a « بدون رياء » reel from data/h_<id>/source.json (see docs/without_riyaa/SPEC.md).

Every religious string is copied verbatim from source.json (HadeethEnc). The only other text is LABELS (fixed UI
labels, approved list in SPEC.md). Timings are computed from text length; motifs come from keywords present in the
hadith or its explanation; with none, the neutral `scroll`.

Usage:
  python pipeline/hadith_prepare.py 2962 A      -> data/h_2962_A/render_data.json (+ audio via sfx.py)
"""
import json, pathlib, re, sys, unicodedata

ROOT = pathlib.Path(__file__).resolve().parents[1]
FPS, W, H = 30, 1080, 1920
LABELS = {
    "benefit_ar": "من فوائد الحديث", "benefit_en": "Lessons from the hadith",
    "explain_ar": "شرح الحديث", "explain_en": "Explanation",
    "grade_label_ar": "الدرجة", "grade_label_en": "Grade",
    "credit_ar": "المصدر: موسوعة الأحاديث النبوية المترجمة", "credit_en": "Source: HadeethEnc.com",
    "brand_ar": "بدون رياء", "brand_en": "Without Riyaa",
    "cover_label_ar": "حديث صحيح", "cover_label_en": "Authentic hadith",
}
# format limits (Arabic letters, diacritics not counted)
MAX_HADITH = {"A": 320, "B": 260, "C": 260}
MAX_BENEFIT, MAX_EXPLAIN, MAX_TITLE = 150, 430, 90
# whole-word stems (diacritics removed; optional و/ف/ب/ل/ك and ال before, a pronoun suffix after) -> motif.
# Matched in the hadith and its title only. Motifs never used in v1: fire, chains, lightning, crown, coins, scales, key,
# geometric, light.
KEYWORDS = [
    (["نهر"], "river"), (["وضوء", "توضا", "يتوضا"], "drop"), (["فجر", "صبح", "شمس"], "sun"), (["قمر"], "moon"),
    (["ليل", "قيام"], "stars"), (["دعاء", "دعوة", "دعوات", "يدعو", "دعا", "ادعوا"], "hands"),
    (["قران", "يقرا", "اقرءوا", "قرا", "علم"], "book"), (["قلم"], "pen"),
    (["صدقة", "صدقات", "تصدق", "انفق", "نفقة"], "growth"), (["سنبلة", "زرع", "غرس", "يغرس"], "wheat"),
    (["نخلة", "نخل", "شجرة"], "palm"), (["طير"], "bird"), (["ورق", "تحات", "تتحات"], "leaf"),
    (["بيت", "بيوت"], "house"), (["مساجد", "مسجد", "مشى", "يمشي", "خطوة", "خطا"], "footsteps"),
    (["فراغ", "وقت"], "hourglass"), (["طريق", "طريقا", "سبيل"], "two_paths"), (["مطر", "غيث"], "cloud_rain"),
    (["جبل", "جبال"], "mountain"), (["نور", "سراج", "مصباح"], "lamp"), (["ريح", "رياح"], "wind"),
    (["سفينة"], "ship"), (["كلب"], "dog"),
]
UNSEEN = ["جنة", "نار", "جهنم", "قيامة", "ملائكة", "ملك", "قبر", "صراط", "ميزان", "حساب", "شيطان", "ابليس", "جن", "حور"]
NIGHT = ["ليل", "قيام", "قمر", "نوم", "نام", "عشاء", "وتر", "سحر"]
DAWN = ["فجر", "صبح", "شمس", "ضحى", "صلاة", "صلوات", "يصلي", "صلى"]
SALAWAT = r"صلى الله عليه وسلم|رضي الله عنهما|رضي الله عنهم|رضي الله عنها|رضي الله عنه"
QURAN_QUOTE = r"[{}﴿﴾]"
AR_DIGITS = str.maketrans("0123456789", "٠١٢٣٤٥٦٧٨٩")


def plain(s):
    """Arabic letters only (diacritics, tatweel, punctuation removed) - used for lengths and keyword tests."""
    s = unicodedata.normalize("NFC", s or "")
    s = re.sub(r"[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]", "", s)
    return re.sub(r"[إأآٱ]", "ا", s)


def letters(s):
    return len(re.findall(r"[\u0621-\u064A]", plain(s)))


def find(stems, text):
    """First whole-word match of one of the stems in the text (blessing formulas removed first)."""
    t = re.sub(SALAWAT, " ", plain(text))
    pat = r"(?<![\u0621-\u064A])[وفبلك]?(?:ال)?(?:" + "|".join(stems) + r")(?:ه|ها|هم|هما|كم|كما|ي|نا|ك)?(?![\u0621-\u064A])"
    return re.search(pat, t)


def read_time(ar, en="", lo=3.2, hi=15.0):
    return round(min(hi, max(lo, 1.4 + letters(ar) / 12.5 + 0.05 * len((en or "").split()))), 2)


def split_intro(ar):
    full, intro = ar.get("hadeeth", "").strip(), (ar.get("hadeeth_intro") or "").strip()
    if intro and full.startswith(intro):
        return intro, full[len(intro):].strip()
    return "", full


ALLAH_CATS = {"59", "72", "73", "74"}          # faith in Allah, His lordship, worship, names and attributes
LORD = ["ربنا", "ربكم", "ربه", "ربك", "ربي", "ربهم"]


def about_allah(ar):
    """Hadiths whose subject is Allah (His names, attributes, acts): no symbol and the plain theme, so nothing on
    screen can be read as standing for Him."""
    return bool(ALLAH_CATS & set(map(str, ar.get("categories") or [])) or find(LORD, ar.get("hadeeth", "")))


def choose_motif(ar):
    body = ar.get("hadeeth", "")
    if about_allah(ar):
        return "scroll", "about Allah: neutral motif"
    if find(UNSEEN, body) or find(UNSEEN, ar.get("title", "")):
        return "scroll", "unseen mentioned: neutral motif"
    for text, where in ((body, "hadith"), (ar.get("title", ""), "title")):
        for pat, motif in KEYWORDS:
            m = find(pat, text)
            if m:
                return motif, f"«{m.group(0)}» in the {where}"
    return "scroll", "no keyword: neutral motif"


def choose_theme(ar):
    if about_allah(ar):
        return "ivory"
    t = ar.get("hadeeth", "") + " " + ar.get("title", "")
    if find(NIGHT, t): return "night"
    if find(DAWN, t): return "dawn"
    return "ivory"


def eligible(src, fmt):
    """(ok, reason) - format limits only; grade and second-source checks are verify_hadith.py's job."""
    ar, en = src["ar"], src.get("en") or {}
    if not en.get("hadeeth"): return False, "no English translation"
    if letters(ar.get("title", "")) > MAX_TITLE: return False, "title too long"
    if letters(ar.get("hadeeth", "")) > MAX_HADITH[fmt]: return False, f"hadith too long for format {fmt}"
    if re.search(QURAN_QUOTE, ar.get("hadeeth", "") + ar.get("title", "")): return False, "contains a Quran quotation"
    if fmt == "B":
        ben = pick_benefits(ar, en)
        if len(ben) < 2: return False, "fewer than 2 short benefits with English"
    if fmt == "C":
        if not ar.get("explanation") or not en.get("explanation"): return False, "no explanation"
        if letters(ar["explanation"]) > MAX_EXPLAIN: return False, "explanation too long"
        if re.search(QURAN_QUOTE, ar["explanation"]): return False, "explanation quotes the Quran"
    return True, "ok"


def pick_benefits(ar, en, k=3):
    a, e = ar.get("hints") or [], en.get("hints") or []
    if len(a) != len(e): return []
    out = [(x.strip(), y.strip()) for x, y in zip(a, e) if x.strip() and y.strip() and letters(x) <= MAX_BENEFIT and not re.search(QURAN_QUOTE, x)]
    return out[:k]


def card_time(cards, ref, f):
    """'hadith' / 'benefit#2' + fraction f of that card -> seconds; None when this format has no such card."""
    name, _, k = ref.partition("#")
    hits = [c for c in cards if c["type"] == name]
    k = int(k) if k else 1
    if len(hits) < k:
        return None
    c = hits[k - 1]
    return round(c["start"] + max(0.0, min(1.0, float(f))) * (c["end"] - c["start"]), 2)


def stage_for(hid, cards):
    """The hadith's stage storyboard (storyboard/wr/h<id>.json), with its beats and events timed in seconds."""
    p = ROOT / "storyboard" / "wr" / f"h{hid}.json"
    if not p.exists():
        return None
    sb = json.loads(p.read_text(encoding="utf-8"))
    def timed(items):
        out = []
        for b in items or []:
            at = card_time(cards, b["card"], b.get("f", 0))
            if at is not None:
                o = {k: v for k, v in b.items() if k not in ("card", "f")} | {"at": [at]}
                if "do" in o and "type" not in o and items is sb.get("events"):
                    o["type"] = o["do"]          # the stage engine reads an event's name from "type"
                out.append(o)
        return sorted(out, key=lambda b: b["at"][0])
    return {"setting": sb["setting"], "time": sb.get("time", "day"), "actors": sb.get("actors", []),
            "events": timed(sb.get("events")), "beats": timed(sb.get("beats")), "why": sb.get("why", "")}


def prepare(hid, fmt, out_root=ROOT / "data"):
    src = json.loads((ROOT / "data" / f"h_{hid}" / "source.json").read_text(encoding="utf-8"))
    ar, en = src["ar"], src.get("en") or {}
    ok, why = eligible(src, fmt)
    if not ok:
        raise SystemExit(f"h{hid} format {fmt}: not eligible ({why})")
    intro, body = split_intro(ar)
    intro_en, body_en = "", en["hadeeth"].strip()
    vf = ROOT / "data" / f"h_{hid}" / "verified.json"
    refs = [x.rstrip(".") for x in json.loads(vf.read_text(encoding="utf-8"))["verified_refs"]] if vf.exists() else []
    if not refs:
        raise SystemExit(f"h{hid}: no verified reference (run verify_hadith.py {hid} first; it must PASS)")
    motif, motif_why = choose_motif(ar)
    t, cards = 1.0, []

    def add(card, dur):
        nonlocal t
        cards.append({**card, "start": round(t, 2), "end": round(t + dur, 2)})
        t += dur

    add({"type": "hook", "ar": ar["title"].strip(), "en": en.get("title", "").strip()}, read_time(ar["title"], "", 3.4, 6.0))
    t_hadith = t
    add({"type": "hadith", "intro_ar": intro, "ar": body, "en": body_en}, read_time(intro + " " + body, body_en, 5.0, 16.0))
    if fmt == "B":
        ben = pick_benefits(ar, en)
        for i, (a, e) in enumerate(ben):
            add({"type": "benefit", "n": i + 1, "of": len(ben), "label_ar": LABELS["benefit_ar"], "label_en": LABELS["benefit_en"],
                 "ar": a, "en": e}, read_time(a, e, 4.0, 9.0))
    if fmt == "C":
        add({"type": "explain", "label_ar": LABELS["explain_ar"], "label_en": LABELS["explain_en"],
             "ar": ar["explanation"].strip(), "en": en["explanation"].strip()}, read_time(ar["explanation"], en["explanation"], 6.0, 18.0))
    t_source = t
    add({"type": "source", "attribution_ar": ar.get("attribution", "").strip(), "grade_ar": ar.get("grade", "").strip(),
         "grade_label_ar": LABELS["grade_label_ar"], "grade_label_en": LABELS["grade_label_en"],
         "attribution_en": en.get("attribution", "").strip(), "grade_en": en.get("grade", "").strip(),
         "refs_ar": refs, "credit_ar": LABELS["credit_ar"], "credit_en": LABELS["credit_en"]}, 4.2)
    add({"type": "outro"}, 1.8)
    duration = round(t, 2)
    rid = f"h{hid}_{fmt}"
    stage = stage_for(hid, cards)
    rd = {"kind": "reminder", "format": fmt, "id": rid, "fps": FPS, "W": W, "H": H, "duration": duration,
          "theme": choose_theme(ar), "brand": {"ar": LABELS["brand_ar"], "en": LABELS["brand_en"]},
          "cover": {"title_ar": ar["title"].strip(), "title_en": en.get("title", "").strip(),
                    "label_ar": LABELS["cover_label_ar"], "label_en": LABELS["cover_label_en"]},
          "cards": cards,
          "motifs": [] if stage else [{"motif": motif, "at": [1.2], "until": [t_source], "place": "center", "size": "l"},
                                      {"motif": "seal", "at": [t_source + 0.2], "until": [duration], "place": "center", "size": "m"}],
          **({"stage": stage} if stage else {}),
          "motif_reason": motif_why,
          "hadeethenc": {"id": str(hid), "url_ar": src["meta"]["source_ar"], "url_en": src["meta"]["source_en"]},
          "audio": {"file": "audio_master.wav"}}
    d = out_root / f"h_{hid}_{fmt}"
    d.mkdir(parents=True, exist_ok=True)
    (d / "render_data.json").write_text(json.dumps(rd, ensure_ascii=False, indent=1), encoding="utf-8")
    return d, rd


if __name__ == "__main__":
    d, rd = prepare(sys.argv[1], sys.argv[2].upper())
    print(f"{d}/render_data.json  format {rd['format']}  {rd['duration']} s  theme {rd['theme']}  " + (f"stage {rd['stage']['setting']}/{rd['stage']['time']}" if rd.get('stage') else f"motif {rd['motifs'][0]['motif']} ({rd['motif_reason']})"))
