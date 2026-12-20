"""Fetch one hadith from HadeethEnc (Arabic + English) and the cited books' texts from a second source.

Nothing is typed by hand: the hadith, its title, grade, attribution, references, explanation, benefits and the English
translation are saved untouched in data/h_<id>/source.json, with the second-source texts used by verify_hadith.py.

Sources:
  HadeethEnc       https://hadeethenc.com/api/v1          (Encyclopedia of Translated Prophetic Hadiths)
  second source    https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-<book>/<n>.json

Usage:
  python pipeline/hadith_fetch.py 2962 [more ids...]
"""
import json, pathlib, re, sys, time, urllib.error, urllib.request

ROOT = pathlib.Path(__file__).resolve().parents[1]
BASE = "https://hadeethenc.com/api/v1"
CDN = "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions"
UA = "quran-video-builder/0.1"
# reference line prefix (as HadeethEnc writes it) -> hadith-api edition
BOOKS = [("صحيح البخاري", "bukhari"), ("صحيح مسلم", "muslim"), ("سنن أبي داود", "abudawud"), ("جامع الترمذي", "tirmidhi"),
         ("سنن الترمذي", "tirmidhi"), ("سنن النسائي", "nasai"), ("سنن ابن ماجه", "ibnmajah"), ("موطأ مالك", "malik")]
AR_NUM = str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789")


def get(url, allow_404=False):
    for attempt in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"}), timeout=60) as r:
                return json.loads(r.read().decode("utf-8-sig"))
        except urllib.error.HTTPError as e:
            if e.code == 404 and allow_404:
                return None
            if attempt == 4: raise
        except Exception:
            if attempt == 4: raise
        time.sleep(1.5 * (attempt + 1))


def parse_refs(reference):
    """Each reference line naming a book we can check: (line, edition, number)."""
    out = []
    for line in (reference or "").splitlines():
        line = line.strip().lstrip("-–— ").strip()
        for prefix, ed in BOOKS:
            if line.startswith(prefix):
                nums = []
                for a, b in re.findall(r"\((\d+)(?:\s*-\s*(\d+))?\)", line.translate(AR_NUM)):
                    a = int(a); b = int(b) if b else a
                    nums += list(range(a, min(b, a + 5) + 1))
                # a line that names the book without a hadith number: verify_hadith searches the whole book
                out.append({"line": line if nums else prefix, "edition": ed, "numbers": nums, "book": prefix})
                break
    return out


EDITIONS = {}


def edition(ed):
    """The whole book from the second source, cached in data/_hadith_api, indexed by number (both numberings)."""
    if ed in EDITIONS:
        return EDITIONS[ed]
    cache = ROOT / "data" / "_hadith_api"
    cache.mkdir(parents=True, exist_ok=True)
    f = cache / f"ara-{ed}.min.json"
    if not f.exists():
        data = get(f"{CDN}/ara-{ed}.min.json")
        f.write_text(json.dumps(data, ensure_ascii=False), encoding="utf-8")
    hs = json.loads(f.read_text(encoding="utf-8"))["hadiths"]
    idx = {}
    for h in hs:
        keys = {int(h["hadithnumber"])} if str(h.get("hadithnumber", "")).replace(".", "").isdigit() else set()
        try:
            keys.add(int(float(h.get("arabicnumber"))))
        except (TypeError, ValueError):
            pass
        for k in keys:
            idx.setdefault(k, []).append({"hadithnumber": h.get("hadithnumber"), "arabicnumber": h.get("arabicnumber"), "text": h.get("text", "")})
    EDITIONS[ed] = idx
    return idx


def fetch(hid, out_root=ROOT / "data"):
    hid = str(int(hid))
    ar = get(f"{BASE}/hadeeths/one/?language=ar&id={hid}")
    en = get(f"{BASE}/hadeeths/one/?language=en&id={hid}", allow_404=True)
    refs = parse_refs(ar.get("reference"))
    second = []
    for r in refs:
        idx = edition(r["edition"])
        found = [e for n in r["numbers"] for e in idx.get(n, [])]
        second.append({**r, "url": f"{CDN}/ara-{r['edition']}.min.json", "found": bool(found), "entries": found})
    src = {"meta": {"hadeethenc_id": hid, "fetched": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
                    "source_ar": f"https://hadeethenc.com/ar/browse/hadith/{hid}",
                    "source_en": f"https://hadeethenc.com/en/browse/hadith/{hid}",
                    "api": BASE, "second_source": CDN},
           "ar": ar, "en": en, "second_source": second}
    d = out_root / f"h_{hid}"
    d.mkdir(parents=True, exist_ok=True)
    (d / "source.json").write_text(json.dumps(src, ensure_ascii=False, indent=1), encoding="utf-8")
    return src


if __name__ == "__main__":
    for x in sys.argv[1:]:
        s = fetch(x)
        print(x, s["ar"].get("grade"), "|", s["ar"].get("title"), "| refs:", [(r["edition"], r["numbers"], len(r["entries"])) for r in s["second_source"]])
