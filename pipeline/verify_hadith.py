"""Verification gate for « بدون رياء » reels. Exit code 1 = do NOT render.

Hadith checks (data/h_<id>/source.json, from hadith_fetch.py):
  A. grade is exactly «صحيح» (owner decision 2026-12-18: authentic only).
  B. every quoted segment «…» of the hadith (or, without quotes, the text after the narrator's intro) is found word for
     word (diacritics and punctuation ignored) in at least one cited book of the second source, by book and number.
     The references that confirm it are written to data/h_<id>/verified.json; only those are shown on screen.
  C. no Quran quotation typed inside HadeethEnc text that would be shown ({…} or ﴿…﴾).
Reel checks (data/h_<id>_<F>/render_data.json, from hadith_prepare.py), when a format is given:
  D. every string drawn equals, character for character, its HadeethEnc field, or is one of the fixed LABELS.
  E. only allowed motifs; banned motifs never; no motif other than `scroll`/`seal` when the unseen is mentioned.
  F. every character drawn exists in the font that draws it (no silent fallback).
  G. timing: cards in order, each long enough to read, total under 60 s.

Usage:
  python pipeline/verify_hadith.py 2962            (hadith only)
  python pipeline/verify_hadith.py 2962 A          (hadith + reel h_2962_A)
"""
import json, pathlib, re, sys, unicodedata

ROOT = pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "pipeline"))
import hadith_prepare as HP  # noqa: E402

FONTS = ROOT / "renderer" / "fonts"
ALLOWED_MOTIFS = {m for _, m in HP.KEYWORDS} | {"scroll", "seal"}
BANNED_MOTIFS = {"fire", "chains", "lightning", "crown", "coins", "scales", "key", "geometric", "light", "crowd", "burst"}
results = []


def ok(area, msg): results.append(("PASS", area, msg))
def fail(area, msg): results.append(("FAIL", area, msg))


def canon(s):
    """Letters only, for word-for-word comparison: diacritics, tatweel, punctuation, zero-width marks removed; alef
    forms unified; dotless ya == ya; spaces collapsed. Nothing else is changed (no ة/ه folding)."""
    s = unicodedata.normalize("NFC", s or "")
    s = re.sub(r"[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u200b-\u200f\u202a-\u202e\u2066-\u2069]", "", s)
    s = re.sub(r"[إأآٱ]", "ا", s).replace("ى", "ي")   # dotless ya (old print orthography) == ya
    s = re.sub(r"[^\u0621-\u064A\s]", " ", s)
    return re.sub(r"\s+", " ", s).strip()


def segments(ar):
    """What must be found in the books: the quoted segments, else the text after the intro."""
    full = ar.get("hadeeth", "")
    segs = [x for x in re.findall(r"«([^»]+)»", full) if len(canon(x).split()) >= 2]
    if segs:
        return segs, "quoted"
    intro, body = HP.split_intro(ar)
    return [body], "body"


def story_clauses(text):
    """The clauses of a hadith (3+ words between punctuation), without the narrator line, canonicalised."""
    out = []
    for part in re.split(r"[،,.؛:!?؟«»\n]+", text or ""):
        c = canon(part)
        if len(c.split()) < 3:
            continue
        if "رضي الله عن" in c or c.startswith("عن ") or ("صلي الله عليه وسلم" in c and len(c.split()) <= 9 and ("قال" in c or c.startswith("عن"))):
            continue
        out.append(c)
    return out


def font_cmap(name):
    from fontTools.ttLib import TTFont
    return set(TTFont(FONTS / name).getBestCmap().keys())


def check_hadith(hid):
    d = ROOT / "data" / f"h_{hid}"
    src = json.loads((d / "source.json").read_text(encoding="utf-8"))
    ar = src["ar"]
    k = f"h{hid}"
    # A. grade
    if (ar.get("grade") or "").strip() == "صحيح":
        ok("grade", f"{k}: «صحيح»")
    else:
        fail("grade", f"{k}: grade «{ar.get('grade')}» is not exactly «صحيح»")
    # C. Quran quotations in the hadith / title
    if re.search(HP.QURAN_QUOTE, ar.get("hadeeth", "") + ar.get("title", "")):
        fail("quran", f"{k}: the hadith or title contains a Quran quotation (Quran text must come from the Quran API)")
    # B. second source
    segs, mode = segments(ar)
    verified = []
    for r in src.get("second_source", []):
        if not r.get("numbers"):
            # the reference names the book only: search the whole book of the second source; the number shown is the
            # number of the entry where the text was found, word for word
            import hadith_fetch as HF
            idx = HF.edition(r["edition"])
            seen = {}
            for lst in idx.values():
                for e in lst:
                    seen[e.get("hadithnumber")] = e
            hits = sorted({str(e.get("arabicnumber") or n).split(".")[0] for n, e in seen.items()
                           if all(canon(s) in canon(e.get("text", "")) for s in segs)}, key=lambda x: int(x) if x.isdigit() else 0)
            if hits:
                verified.append(f"{r.get('book', r['line'])} ({hits[0]})")
            continue
        texts = [canon(e.get("text", "")) for e in r.get("entries", [])]
        if texts and all(any(canon(s) in t for t in texts) for s in segs):
            verified.append(r["line"])
    if verified:
        ok("second", f"{k}: {len(segs)} {mode} segment(s) found word for word in " + " ; ".join(verified))
    elif not src.get("second_source"):
        fail("second", f"{k}: no reference in a book the second source has (only {[l for l in (ar.get('reference') or '').splitlines()[:2]]})")
    else:
        miss = [canon(s)[:60] for s in segs if not any(canon(s) in canon(e.get("text", "")) for r in src["second_source"] for e in r.get("entries", []))]
        fail("second", f"{k}: text not found word for word in the cited books ({len(miss)} segment(s), e.g. «{miss[0] if miss else ''}»)")
    if not verified and src.get("second_source"):
        # long narrated stories: HadeethEnc often gives the wording of a compilation (e.g. Riyad as-Salihin) whose
        # sentences are the book's own but whose narrator line or joins differ. Then EVERY clause (3+ words, between
        # punctuation), except the narrator line, must be found word for word in at most 3 narrations of the cited book.
        cl = story_clauses(ar.get("hadeeth", ""))
        for r in src["second_source"]:
            if r.get("numbers"):
                pool = r.get("entries", [])
            else:
                import hadith_fetch as HF
                seen = {}
                for lst in HF.edition(r["edition"]).values():
                    for e in lst:
                        seen[e.get("hadithnumber")] = e
                pool = list(seen.values())
            scored = sorted(((sum(1 for c in cl if c in canon(e.get("text", ""))), e) for e in pool), key=lambda x: -x[0])
            best = [e for n, e in scored[:3] if n]
            if cl and best and all(any(c in canon(e.get("text", "")) for e in best) for c in cl):
                nums = sorted({str(e.get("arabicnumber") or e.get("hadithnumber")).split(".")[0] for e in best}, key=lambda x: int(x) if x.isdigit() else 0)
                verified.append(f"{r.get('book', r['line'])} ({'، '.join(nums)})" if not r.get("numbers") else r["line"])
                mode = "clauses"
        if verified:
            results.pop(next(i for i in range(len(results) - 1, -1, -1) if results[i][1] == "second"))
            ok("second", f"{k}: all {len(cl)} clauses found word for word in " + " ; ".join(verified))
    (d / "verified.json").write_text(json.dumps({"verified_refs": verified, "mode": mode}, ensure_ascii=False, indent=1), encoding="utf-8")
    return src, verified


# stage storyboards (storyboard/wr/h<id>.json): only these values may be used in « بدون رياء » reels
STAGE_SETTINGS = {"desert", "city", "sea_shore", "mountains", "garden", "river", "home", "prayer_hall", "market", "fields"}
STAGE_TIMES = {"day", "dawn", "dusk", "night"}
STAGE_ACTORS = {"man", "believers", "birds", "camel", "dog", "ship"}   # not "people": its mixed groups include a woman figure
STAGE_LOOKS = {"plain", "rich", "poor", "traveller"}
STAGE_POSES = {"stand", "walk", "sit", "sleep", "gather"}
STAGE_PLACES = {"left", "center", "right"}
STAGE_EVENTS = {"rain", "growth", "sunset_far", "sunrise_open", "moonrise"}
STAGE_BEATS = {"shot_wide", "shot_close", "shot_sky", "shot_ground", "pan_left", "pan_right", "push_in",
               "turn", "point", "raise_hands", "bow", "pray", "ruku", "sujud", "rise", "give", "read", "speak", "shake_head",
               "walk_to", "look_up", "wring_hands", "sit", "stand_up", "birds", "wind", "sparkle", "clouds_part", "leaves"}
CARD_NAMES = {"hook", "hadith", "benefit", "benefit#1", "benefit#2", "benefit#3", "explain", "source", "outro"}


def check_storyboard(hid):
    p = ROOT / "storyboard" / "wr" / f"h{hid}.json"
    if not p.exists():
        return None
    k = f"h{hid} storyboard"
    sb = json.loads(p.read_text(encoding="utf-8"))
    if sb.get("skip"):
        fail("stage", f"{k}: marked skip ({sb['skip']})"); return sb
    if sb.get("setting") not in STAGE_SETTINGS: fail("stage", f"{k}: setting «{sb.get('setting')}» not allowed")
    if sb.get("time", "day") not in STAGE_TIMES: fail("stage", f"{k}: time «{sb.get('time')}» not allowed")
    ids = set()
    for a in sb.get("actors", []):
        ids.add(a.get("id"))
        if a.get("type") not in STAGE_ACTORS: fail("stage", f"{k}: actor type «{a.get('type')}» not allowed (only faceless men, groups, animals)")
        if a.get("look", "plain") not in STAGE_LOOKS: fail("stage", f"{k}: look «{a.get('look')}»")
        if a.get("pose", "stand") not in STAGE_POSES: fail("stage", f"{k}: pose «{a.get('pose')}»")
        if a.get("place", "center") not in STAGE_PLACES: fail("stage", f"{k}: place «{a.get('place')}»")
        if a.get("label"): fail("stage", f"{k}: actors carry no label in these reels")
    if len(sb.get("actors", [])) > 3: fail("stage", f"{k}: more than 3 actors")
    for e in sb.get("events", []):
        if e.get("do", e.get("event")) not in STAGE_EVENTS and e.get("type") not in STAGE_EVENTS: fail("stage", f"{k}: event {e} not allowed")
    beats = sb.get("beats", [])
    for b in beats:
        if b.get("do") not in STAGE_BEATS: fail("stage", f"{k}: beat «{b.get('do')}» not allowed")
        if b.get("card") not in CARD_NAMES or not (0 <= float(b.get("f", 0)) <= 1): fail("stage", f"{k}: beat timing {b}")
        if b.get("who") and b["who"] not in ids and b["who"] not in ("center", "sky", "ground"): fail("stage", f"{k}: beat who «{b['who']}» is not an actor")
    if not beats: fail("stage", f"{k}: no beats (the scene must move)")
    if not (sb.get("why") or "").strip(): fail("stage", f"{k}: no 'why' (which words of the hadith the scene shows)")
    return sb


def check_reel(hid, fmt, src, verified):
    rd = json.loads((ROOT / "data" / f"h_{hid}_{fmt}" / "render_data.json").read_text(encoding="utf-8"))
    ar, en = src["ar"], src.get("en") or {}
    k = f"h{hid}_{fmt}"
    L = set(HP.LABELS.values())
    exp_hints = list(zip(ar.get("hints") or [], en.get("hints") or []))
    drawn_ar, drawn_en, drawn_title = [], [], []

    def same(area, got, want, what):
        if got != want:
            fail(area, f"{k}: {what} differs from HadeethEnc"); return False
        return True

    same("text", rd["cover"]["title_ar"], ar["title"].strip(), "cover title")
    same("text", rd["cover"]["title_en"], (en.get("title") or "").strip(), "cover English title")
    for lab in ("label_ar", "label_en"):
        if rd["cover"][lab] not in L: fail("text", f"{k}: cover {lab} is not a fixed label")
    if rd["brand"]["ar"] != HP.LABELS["brand_ar"] or rd["brand"]["en"] != HP.LABELS["brand_en"]: fail("text", f"{k}: brand changed")
    drawn_title += [rd["cover"]["title_ar"], rd["cover"]["label_ar"], rd["brand"]["ar"]]
    drawn_en += [rd["cover"]["title_en"], rd["cover"]["label_en"], rd["brand"]["en"]]
    prev_end, types = 0.0, []
    for c in rd["cards"]:
        types.append(c["type"])
        if c["start"] < prev_end - 1e-6 or c["end"] <= c["start"]: fail("timing", f"{k}: card {c['type']} out of order")
        prev_end = c["end"]
        dur = c["end"] - c["start"]
        t = c["type"]
        if t == "hook":
            same("text", c["ar"], ar["title"].strip(), "hook"); same("text", c["en"], (en.get("title") or "").strip(), "hook English")
            drawn_title.append(c["ar"]); drawn_en.append(c["en"])
            if dur < 3.0: fail("timing", f"{k}: hook shorter than 3 s")
        elif t == "hadith":
            intro, body = HP.split_intro(ar)
            same("text", c["intro_ar"], intro, "hadith intro"); same("text", c["ar"], body, "hadith text")
            same("text", c["en"], en["hadeeth"].strip(), "hadith English")
            if (c["intro_ar"] + (" " if c["intro_ar"] else "") + c["ar"]).replace(" ", "") != ar["hadeeth"].strip().replace(" ", ""):
                fail("text", f"{k}: intro + text do not rebuild the hadith")
            drawn_ar += [c["intro_ar"], c["ar"]]; drawn_en.append(c["en"])
            if dur < HP.read_time(intro + " " + body, c["en"], 5.0, 16.0) - 0.01: fail("timing", f"{k}: hadith card too short to read")
        elif t == "benefit":
            if (c["ar"], c["en"]) not in [(a.strip(), b.strip()) for a, b in exp_hints]: fail("text", f"{k}: benefit {c['n']} is not a HadeethEnc benefit pair")
            if c["label_ar"] not in L or c["label_en"] not in L: fail("text", f"{k}: benefit label is not fixed")
            if re.search(HP.QURAN_QUOTE, c["ar"]): fail("quran", f"{k}: benefit {c['n']} quotes the Quran")
            drawn_ar.append(c["ar"]); drawn_en += [c["en"], c["label_en"]]; drawn_title.append(c["label_ar"])
        elif t == "explain":
            same("text", c["ar"], ar["explanation"].strip(), "explanation"); same("text", c["en"], en["explanation"].strip(), "explanation English")
            if re.search(HP.QURAN_QUOTE, c["ar"]): fail("quran", f"{k}: explanation quotes the Quran")
            drawn_ar.append(c["ar"]); drawn_en += [c["en"], c["label_en"]]; drawn_title.append(c["label_ar"])
        elif t == "source":
            same("text", c["attribution_ar"], (ar.get("attribution") or "").strip(), "attribution")
            same("text", c["grade_ar"], (ar.get("grade") or "").strip(), "grade")
            same("text", c["attribution_en"], (en.get("attribution") or "").strip(), "attribution English")
            same("text", c["grade_en"], (en.get("grade") or "").strip(), "grade English")
            if not c["refs_ar"] or any(r.rstrip(".") not in [v.rstrip(".") for v in verified] for r in c["refs_ar"]):
                fail("text", f"{k}: a reference on screen is not a verified reference line")
            for lab in ("grade_label_ar", "grade_label_en", "credit_ar", "credit_en"):
                if c[lab] not in L: fail("text", f"{k}: {lab} is not a fixed label")
            drawn_ar += [c["attribution_ar"], c["grade_ar"]] + c["refs_ar"]; drawn_title += [c["grade_label_ar"], c["credit_ar"]]
            drawn_en += [c["attribution_en"], c["grade_en"], c["credit_en"], c["grade_label_en"]]
            if dur < 3.5: fail("timing", f"{k}: source card shorter than 3.5 s")
    want = {"A": ["hook", "hadith", "source", "outro"], "B": None, "C": ["hook", "hadith", "explain", "source", "outro"]}[fmt]
    if fmt == "B":
        if not (types[:2] == ["hook", "hadith"] and types[-2:] == ["source", "outro"] and 2 <= types.count("benefit") <= 4):
            fail("timing", f"{k}: card sequence {types} is not format B")
    elif types != want:
        fail("timing", f"{k}: card sequence {types} is not format {fmt}")
    if rd["duration"] > 60 or abs(rd["duration"] - prev_end) > 0.05: fail("timing", f"{k}: duration {rd['duration']} s")
    # E. motifs
    unseen = bool(HP.find(HP.UNSEEN, ar.get("hadeeth", "")) or HP.find(HP.UNSEEN, ar.get("title", "")))
    for m in rd["motifs"]:
        mid = m["motif"]
        if mid in BANNED_MOTIFS or mid not in ALLOWED_MOTIFS: fail("motif", f"{k}: motif «{mid}» not allowed")
        elif unseen and mid not in ("scroll", "seal"): fail("motif", f"{k}: «{mid}» drawn while the unseen is mentioned")
    # F. fonts
    sch, ruq, mon = font_cmap("ScheherazadeNew-Regular.ttf"), font_cmap("ArefRuqaa-Bold.ttf"), font_cmap("Montserrat-SemiBold.ttf")
    for strings, cm, fname in ((drawn_ar, sch, "Scheherazade New"), (drawn_title, ruq, "Aref Ruqaa"), (drawn_en, mon | sch, "Montserrat")):
        miss = sorted({ch for s in strings for ch in s if not ch.isspace() and ord(ch) not in cm and ch not in "\u200c\u200d"})
        if miss: fail("fonts", f"{k}: {fname} lacks " + " ".join(f"U+{ord(c):04X}" for c in miss[:8]))
    if not any(r[0] == "FAIL" and r[2].startswith(k + ":") for r in results):
        ok("reel", f"{k}: {len(rd['cards'])} cards, {rd['duration']} s, " + (f"stage {rd['stage']['setting']}" if rd.get('stage') else f"motif {rd['motifs'][0]['motif']}") + ", every string verbatim")


def main():
    hid = str(int(sys.argv[1]))
    src, verified = check_hadith(hid)
    check_storyboard(hid)
    if len(sys.argv) > 2:
        p = ROOT / "data" / f"h_{hid}_{sys.argv[2].upper()}" / "render_data.json"
        if p.exists():
            check_reel(hid, sys.argv[2].upper(), src, verified)
        else:
            fail("reel", f"h{hid}_{sys.argv[2].upper()}: render_data.json missing")
    bad = [r for r in results if r[0] == "FAIL"]
    for r in results:
        if r[0] == "FAIL" or "-v" in sys.argv: print(f"{r[0]} [{r[1]}] {r[2]}")
    print("FAILED" if bad else "PASSED", f"({len(results) - len(bad)} pass, {len(bad)} fail)")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
