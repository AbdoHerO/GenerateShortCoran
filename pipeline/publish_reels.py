"""Publish built « بدون رياء » reels to Creative Hub, platform « without_riyaa », as DRAFTS (never approved).

  python pipeline/publish_reels.py plan [--ids h2962_A,h5382_B] [--max 40]   build + validate the plan and ZIP
  python pipeline/publish_reels.py upload <plan.json>                          import it (--confirm, never --approve)

Own ledger: publish/ledger_without_riyaa.json (the Quran ledger is never touched). Each reel = one creative: MP4,
720p preview, cover, review sheet PDF. Captions are made only from HadeethEnc fields (title, hadith, attribution,
grade, verified references, English title/translation) and fixed labels; nothing religious is typed.
Needs CREATIVE_HUB_URL and CREATIVE_HUB_TOKEN in the environment (never in a file, never printed).
"""
import datetime, json, os, pathlib, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "pipeline"))
from publish_hub import TOOLS, sha256, tag  # noqa: E402

PLATFORM = "without_riyaa"
CATEGORY = "MARKETING_VIDEO"
CHANNELS = ["INSTAGRAM", "TIKTOK", "YOUTUBE", "FACEBOOK"]
LEDGER = ROOT / "publish" / "ledger_without_riyaa.json"
OUT = ROOT / "out" / "wr"
COLORS = {"series": "#1F4D3F", "format": "#B08A43", "grade": "#0F766E", "kind": "#BE185D", "status": "#CA8A04"}
SERIES = {"265": "الفضائل", "266": "الأخلاق", "267": "الآداب", "268": "الأدعية والأذكار", "269": "الرقائق",
          "134": "الصلاة", "137": "الصيام", "136": "الزكاة", "138": "الحج والعمرة", "133": "الطهارة", "39": "القرآن",
          "40": "القرآن", "31": "القرآن", "92": "الإيمان", "94": "الإيمان", "95": "الإيمان", "73": "التوحيد", "97": "التوحيد"}


def load_ledger():
    return json.loads(LEDGER.read_text(encoding="utf-8")) if LEDGER.exists() else {}


def series_of(rel):
    for c in map(str, rel.get("categories") or []):
        if c in SERIES:
            return SERIES[c]
    cat = json.loads((ROOT / "plans" / "without_riyaa" / "catalog.json").read_text(encoding="utf-8"))
    for h in cat["hadiths"]:
        if h["id"] == rel["hadeethenc_id"]:
            for c in h.get("list_cats", []):
                if c in SERIES:
                    return SERIES[c]
    return "حديث"


def sound_line(rel):
    v = rel.get("voice")
    if not v:
        return "Sound: ambience only (no music, no voice)."
    return (f"Sound: ambience and an AI Arabic voice ({v['engine']}) reading the narrator line and the hadith text, never the Quran; "
            f"every piece checked by speech recognition ({v['check']})" + (f"; {len(v['flagged'])} piece(s) flagged for review." if v["flagged"] else "."))


def creative_for(rel, d, src):
    ar, en = src["ar"], src.get("en") or {}
    series = series_of(rel)
    ver = rel.get("_key", "").partition("@v")[2]
    name = f"Reel - {rel['title_ar']} - {rel['format_en']} - {rel['id']}"[:185] + (f" - v{ver}" if ver else "")
    refs = " · ".join(rel["verified_refs"])
    caption = "\n".join([rel["title_ar"], "", ar["hadeeth"].strip(), "", f"{rel['attribution_ar']} · {rel['grade_ar']}", refs, "",
                         rel["title_en"], en.get("hadeeth", "").strip(), f"{rel['attribution_en']} · {rel['grade_en']}", "",
                         "المصدر: موسوعة الأحاديث النبوية المترجمة · Source: HadeethEnc.com", "",
                         " ".join(["#حديث", "#السنة_النبوية", tag(series), "#بدون_رياء", "#Hadith", "#Sunnah"])]).strip()
    yt_title = f"{rel['title_ar']} | {rel['attribution_ar']} | بدون رياء"[:100]
    yt_desc = "\n".join([rel["title_ar"], ar["hadeeth"].strip(), f"{rel['attribution_ar']} · {rel['grade_ar']} · {refs}", "",
                         rel["title_en"], en.get("hadeeth", "").strip(), "",
                         f"HadeethEnc: {rel['url_ar']}", sound_line(rel)]).strip()
    alt = f"Vertical video: the authentic hadith « {rel['title_en']} » in Arabic with an English translation, its source, and " + ("an animated cartoon story with faceless characters" if rel["format"] == "P" else "a calm animated symbol") + (", narrated by an AI Arabic voice." if rel.get("voice") else ".")
    f = rel["files"]
    return {
        "name": name, "category": CATEGORY, "folder": f"reels/{series}",
        "badges": [series[:40], rel["format_ar"][:40], "حديث صحيح", "Reel 9:16", "Needs review"] + (["Voice flagged"] if (rel.get("voice") or {}).get("flagged") else []),
        "channels": CHANNELS,
        "copies": [{"label": "Instagram caption", "text": caption[:2200]}, {"label": "YouTube title", "text": yt_title},
                   {"label": "YouTube description", "text": yt_desc[:4900]}, {"label": "Alt text", "text": alt}],
        "tags": ["hadith", rel["format_en"].lower(), f"hadeethenc-{rel['hadeethenc_id']}"],
        "keywords": ["hadith", "sunnah", "reminder"],
        "description": f"{rel['id']} · HadeethEnc {rel['hadeethenc_id']} · video sha256 {rel['video_sha256'][:12]}",
        "files": [{"source": str(d / f["video"])}, {"source": str(d / f["preview"]), "versionType": "PREVIEW"},
                  {"source": str(d / f["cover"]), "label": "Cover"}, {"source": str(d / f["review_sheet"]), "label": "Review sheet"}],
    }


def cmd_plan(ids=None, mx=40):
    ledger = load_ledger()
    rels = []
    for d in sorted(OUT.glob("h*_*")):
        rf = d / "release.json"
        if not rf.exists() or (ids and d.name not in ids):
            continue
        rel = json.loads(rf.read_text(encoding="utf-8"))
        if (d / "HOLD").exists():
            continue
        key = rel["id"]
        if key in ledger:
            # already uploaded: a NEW render goes up next to it as « - vN » (v2, v3…), never as a duplicate
            versions = [key] + [f"{key}@v{n}" for n in range(2, 20) if f"{key}@v{n}" in ledger]
            if any(ledger[k]["video_sha256"] == rel["video_sha256"] for k in versions):
                continue
            key = f"{rel['id']}@v{len(versions) + 1}"
        rel["_key"] = key
        if sha256(d / rel["files"]["video"]) != rel["video_sha256"]:
            print(f"SKIP {rel['id']}: the MP4 on disk does not match release.json"); continue
        rels.append((rel, d))
        if len(rels) >= mx:
            break
    if not rels:
        print("nothing to publish"); return None
    stamp = datetime.datetime.now(datetime.timezone.utc).strftime("%Y%m%d-%H%M%S")
    creatives, badges = [], {}
    for rel, d in rels:
        src = json.loads((ROOT / "data" / f"h_{rel['hadeethenc_id']}" / "source.json").read_text(encoding="utf-8"))
        c = creative_for(rel, d, src)
        creatives.append(c)
        for k, b in zip(["series", "format", "grade", "kind", "status"], c["badges"]):
            badges.setdefault(b, COLORS[k])
    zip_path = ROOT / "out" / "_publish" / f"wr-{stamp}.zip"
    zip_path.parent.mkdir(parents=True, exist_ok=True)
    plan = {"platform": PLATFORM, "zip": str(zip_path), "badges": [{"name": n, "color": col} for n, col in badges.items()],
            "creatives": creatives, "_ids": [r["_key"] for r, _ in rels], "_video_sha256": {r["_key"]: r["video_sha256"] for r, _ in rels}}
    pdir = ROOT / "publish" / "plans_without_riyaa"
    pdir.mkdir(parents=True, exist_ok=True)
    plan_path = pdir / f"wr-{stamp}.json"
    plan_path.write_text(json.dumps(plan, ensure_ascii=False, indent=1), encoding="utf-8")
    r = subprocess.run([sys.executable, str(TOOLS / "build_creative_zip.py"), str(plan_path)], capture_output=True, text=True, encoding="utf-8")
    print(r.stdout[-1500:])
    if r.returncode:
        raise SystemExit("the Creative Hub ZIP did not validate")
    print(f"plan {plan_path.relative_to(ROOT)}: {len(creatives)} reel(s)")
    return plan_path


def cmd_upload(plan_path):
    for k in ("CREATIVE_HUB_URL", "CREATIVE_HUB_TOKEN"):
        if not os.environ.get(k):
            raise SystemExit(f"{k} is not set in the environment")
    plan = json.loads((ROOT / plan_path).read_text(encoding="utf-8"))
    ledger = load_ledger()
    already = [i for i in plan["_ids"] if i in ledger]
    if already:
        raise SystemExit(f"refusing: {already} are already in the ledger (would create duplicates)")
    r = subprocess.run(["node", str(TOOLS / "creative-hub-agent.mjs"), "import", plan["zip"], "--confirm"],
                       capture_output=True, text=True, encoding="utf-8")
    sys.stderr.write(r.stderr[-2000:])
    try:
        res = json.loads(r.stdout)
    except json.JSONDecodeError:
        raise SystemExit(f"client failed (exit {r.returncode}); nothing recorded. stdout: {r.stdout[-500:]}")
    if r.returncode != 0 or res.get("status") != "COMPLETED":
        raise SystemExit(f"import did not complete (exit {r.returncode}, status {res.get('status')}, importId {res.get('importId')}); nothing recorded")
    counts = res.get("counts", {})
    files = sum(len(c["files"]) for c in plan["creatives"])
    ok = counts.get("failed", 0) == 0 and counts.get("rejected", 0) == 0 and counts.get("imported") == files and counts.get("newCreatives") == len(plan["creatives"])
    urls = {c.get("name"): c.get("url") for c in res.get("creatives", []) if isinstance(c, dict)}
    now = datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds")
    for pid, c in zip(plan["_ids"], plan["creatives"]):
        ledger[pid] = {"creative": c["name"], "url": urls.get(c["name"]), "import_id": res.get("importId"),
                       "video_sha256": plan["_video_sha256"][pid], "status": "DRAFT (needs human review)", "published_at": now}
    LEDGER.parent.mkdir(exist_ok=True)
    LEDGER.write_text(json.dumps(ledger, ensure_ascii=False, indent=1, sort_keys=True), encoding="utf-8")
    pathlib.Path(plan["zip"]).unlink(missing_ok=True)      # the ZIP is a temporary copy; the reels stay in out/wr
    print(json.dumps({"importId": res.get("importId"), "status": res.get("status"), "counts": counts, "all_ok": ok,
                      "reels": len(plan["creatives"])}, ensure_ascii=False))
    if not ok:
        raise SystemExit("import COMPLETED but the counts do not match the plan - check it (ledger updated)")


if __name__ == "__main__":
    a = sys.argv[1:]
    if not a or a[0] not in ("plan", "upload"):
        print(__doc__); sys.exit(2)
    if a[0] == "plan":
        ids = a[a.index("--ids") + 1].split(",") if "--ids" in a else None
        mx = int(a[a.index("--max") + 1]) if "--max" in a else 40
        cmd_plan(ids, mx)
    else:
        cmd_upload(a[1])
