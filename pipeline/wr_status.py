"""Publishing-status badges for the « بدون رياء » creatives (platform without_riyaa).

Every creative in publish/ledger_without_riyaa.json gets exactly ONE status, so a scheduling agent knows which draft
may be published and which may not:

  status-ready          the reel's latest version: ElevenLabs voice + brand (logo, @without_riya2, end card), checked.
  status-needs-review   the latest version, but an open question for the owner (see REVIEW below): do not schedule
                        until the owner clears it.
  status-not-modified   the latest version was NOT re-made with the new voice and brand: do not schedule.
  status-superseded     an older version; a newer version of the same reel exists: never publish it.

Writes publish/without_riyaa_status.json (machine-readable). With --apply it also sets, on Creative Hub:
  - the tag (any previous status-* tag is replaced),
  - a « Publishing status » text (Arabic + English, with the creative to use instead when superseded),
  - a [STATUS] prefix on the description.
It never changes the creative's status (drafts stay drafts), its files, its captions or its name.

  python pipeline/wr_status.py            # write the status file only
  python pipeline/wr_status.py --apply    # also tag the creatives (needs CREATIVE_HUB_URL / CREATIVE_HUB_TOKEN)
"""
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LEDGER = ROOT / "publish" / "ledger_without_riyaa.json"
OUT = ROOT / "publish" / "without_riyaa_status.json"

# Open questions for the owner (reel id -> reason). Voice words flagged by speech recognition that the lead could not
# clear, and source-text oddities that are kept verbatim.
REVIEW = {
    "h3055_P": ("voice: «الحياء» may sound like «الحياة» — listen before publishing",
                "الصوت: كلمة «الحياء» قد تُسمع «الحياة»، استمع قبل النشر"),
    "h3441_P": ("voice: «بسبع وعشرين» may sound like «بسبعين» — listen before publishing",
                "الصوت: «بسبع وعشرين» قد تُسمع «بسبعين»، استمع قبل النشر"),
    "h3031_P": ("voice: check the word «سوّوا»", "الصوت: راجع كلمة «سوّوا»"),
    "h3753_P": ("voice: check the word «يداين»", "الصوت: راجع كلمة «يداين»"),
    "h3518_P": ("source text: HadeethEnc writes «أن رسول صلى عليه وسلم» (the word «الله» is missing twice); kept "
                "verbatim — check before publishing",
                "نص المصدر: في HadeethEnc «أن رسول صلى عليه وسلم» بدون كلمة «الله» مرتين، تُرك كما هو، راجعه قبل النشر"),
}

LABELS = {
    "status-ready": ("READY", "جاهز للنشر",
                     "Latest version, ElevenLabs voice and brand, checked. This is the creative to publish.",
                     "آخر نسخة، بصوت ElevenLabs والشعار، تم فحصها. هذه هي النسخة التي تُنشر."),
    "status-needs-review": ("NEEDS REVIEW", "يحتاج مراجعة",
                            "Latest version, but the owner must check it first. Do not schedule yet.",
                            "آخر نسخة، لكن يجب أن يراجعها المالك أولاً. لا تُجدول بعد."),
    "status-not-modified": ("NOT MODIFIED", "لم يُعدَّل",
                            "Not re-made with the new voice and brand. Do not schedule.",
                            "لم يُعَد بالصوت الجديد والشعار. لا تُجدول."),
    "status-superseded": ("SUPERSEDED", "نسخة قديمة",
                          "Old version: a newer version of this reel exists. Never publish this one.",
                          "نسخة قديمة: توجد نسخة أحدث من هذا الريل. لا تُنشر هذه أبداً."),
}
TEXT_LABEL = "Publishing status"


def version_of(key):
    return int(key.split("@v")[1]) if "@v" in key else 1


def reel_state(rid):
    """(current sha or None, has ElevenLabs voice, has brand)"""
    rel = ROOT / "out" / "wr" / rid / "release.json"
    if not rel.exists():
        return None, False, False
    r = json.loads(rel.read_text(encoding="utf-8"))
    hid, kind = rid[1:].split("_")
    vo = ROOT / "data" / f"h_{hid}_{kind}" / "vo" / "vo.json"
    eleven = bool(r.get("voice")) and vo.exists() and "Eleven" in json.loads(vo.read_text(encoding="utf-8")).get("engine", "")
    rd = ROOT / "data" / f"h_{hid}_{kind}" / "render_data.json"
    brand = bool(r.get("brand")) or (rd.exists() and bool((json.loads(rd.read_text(encoding="utf-8")).get("brand") or {}).get("logo")))
    return r["video_sha256"], eleven, brand


def classify():
    led = json.loads(LEDGER.read_text(encoding="utf-8"))
    by_reel = {}
    for key, e in led.items():
        by_reel.setdefault(key.split("@")[0], []).append((version_of(key), key, e))
    rows = []
    for rid, vers in sorted(by_reel.items()):
        vers.sort()
        sha, eleven, brand = reel_state(rid)
        cur = [v for v in vers if v[2]["video_sha256"] == sha]
        current = (cur or vers)[-1]
        for ver, key, e in vers:
            crid = e["url"].rstrip("/").split("/")[-1]
            if key != current[1]:
                st, why = "status-superseded", None
            elif not (sha and current[2]["video_sha256"] == sha and eleven and brand):
                st, why = "status-not-modified", None
            elif rid in REVIEW:
                st, why = "status-needs-review", REVIEW[rid]
            else:
                st, why = "status-ready", None
            rows.append({"ledger_key": key, "reel": rid, "version": ver, "creative_id": crid, "url": e["url"],
                         "status": st, "publish": st == "status-ready",
                         "use_instead": None if st != "status-superseded" else {"ledger_key": current[1], "url": current[2]["url"]},
                         "reason_en": why[0] if why else None, "reason_ar": why[1] if why else None})
    return rows


def api(method, path, body=None):
    base = os.environ["CREATIVE_HUB_URL"].rstrip("/") + "/api/agent/v1"
    req = urllib.request.Request(base + path, method=method, data=None if body is None else json.dumps(body).encode(),
                                 headers={"Authorization": "Bearer " + os.environ["CREATIVE_HUB_TOKEN"],
                                          "Content-Type": "application/json", "User-Agent": "creative-hub-agent/1.0"})
    for attempt in range(6):
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                raw = r.read()
            return json.loads(raw) if raw else {}
        except urllib.error.HTTPError as e:
            if e.code not in (429, 500, 502, 503, 504) or attempt == 5:
                raise
            time.sleep(int(e.headers.get("Retry-After") or 0) or 5 * (attempt + 1))


def apply(row):
    cid = row["creative_id"]
    cur = api("GET", f"/creatives/{cid}")
    if cur.get("status") != "DRAFT":   # only drafts are touched; anything the owner already moved on is left alone
        return f"skipped ({cur.get('status')})"
    en, ar, den, dar = LABELS[row["status"]]
    tags = [t for t in cur.get("tags", []) if not t.startswith("status-")] + [row["status"]]
    desc = re.sub(r"^\[[A-Z ]+\] ", "", cur.get("description") or "")
    api("PATCH", f"/creatives/{cid}", {"tags": tags, "description": f"[{en}] {desc}"})
    lines = [f"{en} — {ar}", den, dar]
    if row["reason_en"]:
        lines += [row["reason_en"], row["reason_ar"]]
    if row["use_instead"]:
        lines += [f"Use instead / استخدم بدلاً منها: {row['use_instead']['ledger_key']} {row['use_instead']['url']}"]
    lines += [f"({row['ledger_key']})"]
    for t in cur.get("texts", []):
        if t.get("label") == TEXT_LABEL:
            api("DELETE", f"/creatives/{cid}/texts/{t['id']}")
    api("POST", f"/creatives/{cid}/texts", {"label": TEXT_LABEL, "body": "\n".join(lines)})
    return "ok"


def main():
    rows = classify()
    counts = {}
    for r in rows:
        counts[r["status"]] = counts.get(r["status"], 0) + 1
    OUT.write_text(json.dumps({"platform": "without_riyaa", "statuses": {k: {"en": v[0], "ar": v[1], "meaning_en": v[2],
                                                                            "meaning_ar": v[3]} for k, v in LABELS.items()},
                               "counts": counts, "creatives": rows}, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"{OUT.relative_to(ROOT)}: {len(rows)} creatives {counts}")
    if "--apply" in sys.argv:
        for i, r in enumerate(rows, 1):
            res = apply(r)
            if res != "ok" or i % 25 == 0:
                print(f"  {i}/{len(rows)} {r['ledger_key']} {r['status']}: {res}", flush=True)
        print("applied")


if __name__ == "__main__":
    main()
