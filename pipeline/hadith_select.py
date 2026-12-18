"""Select the hadiths for « بدون رياء » reels: list the chosen HadeethEnc categories, fetch every hadith, run the gate
(verify_hadith.check_hadith) and record which formats each one can make. Writes plans/without_riyaa/catalog.json.

Chosen categories (v1): virtues, character, manners, duas and adhkar, heart-softeners, prayer, fasting, zakat, hajj,
purification, the Quran's virtues and etiquette, faith, worship of Allah, shirk (riyaa). Left out: the unseen
(angels, jinn, the grave, signs of the Hour, the hereafter), jihad, transactions, family law, rulings on women,
politics, the Seerah, the prophets.

Usage: python pipeline/hadith_select.py [--workers 6]
"""
import concurrent.futures as cf, json, pathlib, sys, threading, time

ROOT = pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "pipeline"))
import hadith_fetch as HF       # noqa: E402
import hadith_prepare as HP     # noqa: E402
import verify_hadith as V       # noqa: E402

CATEGORIES = {"265": "الفضائل", "266": "فقه الأخلاق", "267": "الآداب الشرعية", "268": "فقه الأدعية والأذكار",
              "269": "الرقائق والمواعظ", "134": "الصلاة", "137": "الصيام", "136": "الزكاة", "138": "الحج والعمرة",
              "133": "الطهارة", "39": "فضل العناية بالقرآن", "40": "فضائل السور والآيات", "31": "آداب قراءة القرآن",
              "92": "زيادة الإيمان ونقصانه", "94": "شعب الإيمان", "95": "الإحسان", "73": "توحيد الألوهية", "97": "الشرك"}
EXCLUDED_CATS = {"60", "75", "76", "63", "83", "84", "85", "139", "205", "327", "367", "80", "81", "82", "122", "124"}
# calm reminders only: no killing, punishments or weapons in the text
VLOCK = threading.Lock()   # verify_hadith keeps its results in one module-level list
EXCLUDED_WORDS = ["قتل", "يقتل", "اقتلوا", "قاتل", "رجم", "جلد", "السيف", "سيف", "دماء", "الدماء", "دم", "ضرب", "يضرب", "اضربوا"]


def list_ids():
    ids = {}
    for cid, name in CATEGORIES.items():
        page = 1
        while True:
            j = HF.get(f"{HF.BASE}/hadeeths/list/?language=ar&category_id={cid}&page={page}&per_page=100")
            for h in j.get("data", []):
                ids.setdefault(h["id"], {"cats": [], "has_en": "en" in h.get("translations", [])})["cats"].append(cid)
            meta = j.get("meta", {})
            if page >= int(meta.get("last_page", page)) or not j.get("data"):
                break
            page += 1
    return ids


def one(hid, info):
    rec = {"id": hid, "list_cats": info["cats"]}
    try:
        src = HF.fetch(hid)
    except Exception as e:
        return {**rec, "status": "fetch_error", "why": str(e)[:200]}
    ar = src["ar"]
    rec.update(title=ar.get("title"), grade=ar.get("grade"), cats=ar.get("categories"))
    if EXCLUDED_CATS & set(map(str, ar.get("categories") or [])):
        return {**rec, "status": "excluded", "why": "also in an excluded category"}
    if HP.find(EXCLUDED_WORDS, ar.get("hadeeth", "")) or HP.find(EXCLUDED_WORDS, ar.get("title", "")):
        return {**rec, "status": "excluded", "why": "violence word in the text"}
    with VLOCK:
        V.results.clear()
        _, verified = V.check_hadith(hid)
        fails = [r for r in V.results if r[0] == "FAIL"]
    if fails:
        return {**rec, "status": "rejected", "why": "; ".join(f"[{r[1]}] {r[2]}" for r in fails)[:300]}
    fmts = {}
    for f in ("A", "B", "C"):
        okk, why = HP.eligible(src, f)
        fmts[f] = "ok" if okk else why
    return {**rec, "status": "ok", "verified_refs": verified, "formats": fmts,
            "theme": HP.choose_theme(ar), "motif": HP.choose_motif(ar)[0], "letters": HP.letters(ar.get("hadeeth", ""))}


def main():
    workers = int(sys.argv[sys.argv.index("--workers") + 1]) if "--workers" in sys.argv else 6
    for ed in sorted({e for _, e in HF.BOOKS}):
        HF.edition(ed)                       # load every book once, before the threads
    ids = list_ids()
    print(f"{len(ids)} hadiths in {len(CATEGORIES)} categories", flush=True)
    out, t0 = [], time.time()
    with cf.ThreadPoolExecutor(workers) as ex:
        futs = {ex.submit(one, h, info): h for h, info in ids.items()}
        for i, fu in enumerate(cf.as_completed(futs)):
            out.append(fu.result())
            if i % 100 == 0:
                print(f"{i}/{len(ids)} {time.time() - t0:.0f}s", flush=True)
    out.sort(key=lambda r: int(r["id"]))
    d = ROOT / "plans" / "without_riyaa"
    d.mkdir(parents=True, exist_ok=True)
    (d / "catalog.json").write_text(json.dumps({"generated": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
                                                "categories": CATEGORIES, "hadiths": out}, ensure_ascii=False, indent=1), encoding="utf-8")
    from collections import Counter
    print(Counter(r["status"] for r in out))
    okr = [r for r in out if r["status"] == "ok"]
    print({f: sum(1 for r in okr if r["formats"][f] == "ok") for f in "ABC"}, "eligible reels per format")


if __name__ == "__main__":
    main()
