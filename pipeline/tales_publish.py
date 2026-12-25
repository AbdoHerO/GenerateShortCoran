"""Publish the built films of the true stories to Creative Hub as DRAFTS (never approved): the desktop film and the reel.

  tales_publish.py [--ids m01w,m01r] [--max 12] [--dry]     plan + upload what is built, current and not yet uploaded
  tales_publish.py texts [--ids …]                          rewrite the texts of uploaded films from copy/<story>.json
  tales_publish.py record <plan.json> <importId>            the upload was cut off here but the Hub completed it: write it in the ledger

Platform « podcast_reels », ledger publish/ledger_podcast_reels.json (keys m01w, m01r, a new render: m01w@v2). A film is ready when its
storyboard is the one it was built with and copy/<story>.json exists. An existing draft is never replaced or deleted: a new
render goes up as « - vN ». Needs CREATIVE_HUB_URL and CREATIVE_HUB_TOKEN in the environment (never in a file, never printed).
"""
import datetime, json, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "pipeline"))
import podcast_common as PC  # noqa: E402
import podcast_publish as PP  # noqa: E402  (upload, ledger, ZIP tools)
import tales_common as T  # noqa: E402

OUT = ROOT / "out" / "tales"
NAMES = {"stories_mashari": ("الشيخ بدر المشاري", "Sheikh Badr Al-Mashari"), "stories_nabulsi": ("د. محمد راتب النابلسي", "Dr Muhammad Ratib An-Nabulsi"),
         "stories_tamimi": ("علي التميمي · برنامج الأجاويد", "Ali Al-Tamimi · Al-Ajawid programme"), "stories_bahili": ("الشيخ عبد الرحمن الباهلي", "Sheikh Abdulrahman Al-Bahili")}
SEP, HANDLE = "━━━━━━━━━━━━", "@without_riya2"
COLORS = {"قصص رعب": "#312E4A", "قصص حقيقية": "#7A2B2B", "Desktop 16:9": "#1D4ED8", "Reel 9:16": "#0F766E", "Needs review": "#CA8A04"}
arg = lambda k, d=None: sys.argv[sys.argv.index(k) + 1] if k in sys.argv else d


def teller(project, clip):
    ar, en = NAMES.get(project, (None, None))
    return clip.get("credit") or ar, clip.get("credit_en") or en or "from the sheikhs' stories"


def stamp(t):
    t = int(t)
    return f"{t // 3600}:{t % 3600 // 60:02d}:{t % 60:02d}" if t >= 3600 else f"{t // 60}:{t % 60:02d}"


def tags(L, clip):
    """Every hashtag once; « true stories » only for the stories that are told as true ones."""
    return " ".join(dict.fromkeys(x for x in L if not (clip.get("series") and x in ("#قصص_حقيقية", "#TrueStories"))))


horror = lambda clip: clip.get("series") == "قصص رعب"            # ids j…: docs/podcast_reels/HORROR_PRODUCTION.md


def texts(project, clip, fmt, title):
    c = json.loads((ROOT / "podcast" / project / "copy" / f"{clip['id']}.json").read_text(encoding="utf-8"))
    ar, en = teller(project, clip)
    ser, ser_en = clip.get("series", "قصص حقيقية"), clip.get("series_en", "True Stories")      # a tale or a story of the Seerah is not sold as « real story »
    tag, tag_en = "#" + ser.replace(" ", "_"), "#" + "".join(w.capitalize() for w in ser_en.split())
    if fmt == "reel":
        r = c["reel"]
        a = "\n\n".join([*r["ar"], f"🎙️ {ar}\n🎬 سلسلة «{ser}»\n📲 تابعنا على إنستغرام: {HANDLE}", tags([tag, "#قصص_مؤثرة", *r["tags_ar"]], clip)])
        e = "\n\n".join([*r["en"], f"🎙️ {en}\n🎬 «{ser_en}» series\n📲 Follow us on Instagram: {HANDLE}", tags([tag_en, "#Storytelling", *r["tags_en"]], clip)])
        cap = f"{a}\n\n{SEP}\n\n{e}"
        if len(cap) > 2200:
            raise SystemExit(f"{clip['id']}: the reel caption has {len(cap)} letters, Instagram takes 2200")
        return [{"label": "Instagram caption", "text": cap}, {"label": "Facebook caption", "text": cap},
                {"label": "YouTube title", "text": f"{title} | {ser} #Shorts"[:100]}, {"label": "YouTube description", "text": cap}]
    y = c["youtube"]
    ch = y.get("chapters") or []
    lines = [f"{stamp(0 if i == 0 else t + T.COVER)} {name}" for i, (t, name) in enumerate(ch)]     # YouTube wants the first chapter at 0:00
    body = "\n\n".join([*y["ar"], *(["⏱️ فصول القصة:\n" + "\n".join(lines)] if len(ch) >= 3 else []), f"🎙️ {ar}\n🎬 سلسلة «{ser}»\n📲 تابعنا على إنستغرام: {HANDLE}",
                        SEP, y["en"], f"🎙️ {en}\n🎬 «{ser_en}» series · illustrated film, original voice\n📲 Instagram: {HANDLE}", f"{tag} {'#قصص_مرعبة #رعب' if horror(clip) else '#قصص_مؤثرة'} {tag_en}"])
    if len(y["title"]) > 100 or len(body) > 4900:
        raise SystemExit(f"{clip['id']}: YouTube title or description too long ({len(y['title'])}, {len(body)})")
    return [{"label": "YouTube title", "text": y["title"]}, {"label": "YouTube description", "text": body}, {"label": "YouTube tags", "text": ", ".join(x for x in y.get("tags", []) if not (clip.get("series") and x in ("قصص حقيقية", "true stories")))[:480]}]


def creative(key, rel, d, project, clip):
    fmt, wide = rel["format"], rel["format"] == "wide"
    ver, ser = key.partition("@v")[2], clip.get("series") if horror(clip) else "قصص حقيقية"
    note = "\n".join([f"«{rel['title']}» · {ser} · {rel['id']}", teller(project, clip)[0], f"Recording {clip['start']:.1f}–{clip['end']:.1f} s · {clip['idea']}", "",
                      f"For the reviewer: {clip.get('review', '')}", f"Audio rights: {PC.source(project).get('rights', '')}",
                      ("Desktop film (16:9): publish it as a normal YouTube video (kind YT_VIDEO, Videos tab), not as a Short." if wide else "Reel (9:16): Instagram, Facebook, TikTok, YouTube Shorts."),
                      "Check the captions by ear (speech recognition of dialect): see the review sheet."])
    U = lambda n, new: str(PP.unique(d, n, f"qisas_{rel['id']}{new}"))
    return {"name": f"{ser} - {rel['title']} - {rel['id']}" + (f" - v{ver}" if ver else ""), "category": "MARKETING_VIDEO",
            "folder": f"{'horror' if horror(clip) else 'stories'}/{'desktop' if wide else 'reels'}/{project}", "badges": [ser, "Desktop 16:9" if wide else "Reel 9:16", "Needs review"],
            "channels": ["YOUTUBE"] if wide else ["INSTAGRAM", "FACEBOOK", "TIKTOK", "YOUTUBE"], "copies": [*texts(project, clip, fmt, rel["title"]), {"label": "Note", "text": note}],
            "tags": ["horror-stories" if horror(clip) else "true-stories", project.replace("_", "-"), "desktop-16x9" if wide else "reel-9x16", rel["style"], rel["id"]], "keywords": ["horror stories" if horror(clip) else "true stories", "animated story", "faceless"],
            "description": f"{rel['id']} · {project} · video sha256 {rel['video_sha256'][:12]}",
            "files": [{"source": U(rel["video"], ".mp4")}, {"source": U(rel["preview"], "_preview.mp4"), "versionType": "PREVIEW"},
                      {"source": U(rel["cover"], "_cover.jpg"), "label": "Cover"}, {"source": U(rel["review"], "_review_sheet.pdf"), "label": "Review sheet"}]}


def ready(ids, ledger):
    for project, clip in T.stories():
        sbp, cp = ROOT / "podcast" / project / "storyboard" / f"{clip['id']}.json", ROOT / "podcast" / project / "copy" / f"{clip['id']}.json"
        for s in "wr":
            fid = clip["id"] + s
            d = OUT / fid
            rf = d / "release.json"
            if (ids and fid not in ids) or not rf.exists() or (d / "HOLD").exists() or not sbp.exists():
                continue
            rel = json.loads(rf.read_text(encoding="utf-8"))
            keys = [k for k in [fid] + [f"{fid}@v{n}" for n in range(2, 20)] if k in ledger]
            if any(ledger[k]["video_sha256"] == rel["video_sha256"] for k in keys):
                continue
            if rel["storyboard_sha256"] != PP.sha256(sbp):
                print(f"{fid}: the storyboard has changed since the build, not uploaded"); continue
            if not cp.exists():
                print(f"{fid}: no copy/{clip['id']}.json, not uploaded"); continue
            if PP.sha256(d / rel["video"]) != rel["video_sha256"]:
                print(f"{fid}: the film on disk is not the one in release.json"); continue
            yield (f"{fid}@v{len(keys) + 1}" if keys else fid), rel, d, project, clip


def main():
    ids, ledger = (arg("--ids").split(",") if "--ids" in sys.argv else None), PP.load_ledger()
    if sys.argv[1:2] == ["texts"]:
        import podcast_copy as CP
        for project, clip in T.stories():
            for s, fmt in (("w", "wide"), ("r", "reel")):
                fid = clip["id"] + s
                keys = [k for k in [fid] + [f"{fid}@v{n}" for n in range(2, 20)] if k in ledger]
                if not keys or (ids and fid not in ids):
                    continue
                sb = T.board(project, clip["id"])
                title = sb.get("reel", {}).get("title", sb["title"]) if fmt == "reel" else sb["title"]
                for t in texts(project, clip, fmt, title):
                    CP.api("POST", f"/creatives/{ledger[keys[-1]]['url'].rstrip('/').split('/')[-1]}/texts", {"label": t["label"], "body": t["text"]})
                print(f"{keys[-1]}: texts set")
        return
    if sys.argv[1:2] == ["record"]:                      # record <plan.json> <importId>: an upload that this machine lost sight of but the Hub completed
        import podcast_copy as CP
        plan, view = json.loads((ROOT / sys.argv[2]).read_text(encoding="utf-8")), CP.api("GET", f"/imports/{sys.argv[3]}?items=problems")
        urls = {c["name"]: c["url"] for c in view.get("creatives", [])}
        if view["status"] != "COMPLETED" or view["counts"]["imported"] != sum(len(c["files"]) for c in plan["creatives"]) or set(urls) != {c["name"] for c in plan["creatives"]}:
            raise SystemExit(f"import {sys.argv[3]} is {view['status']} or is not this plan: nothing recorded")
        for k, c in zip(plan["_ids"], plan["creatives"]):
            if k in ledger:
                raise SystemExit(f"{k} is already in the ledger")
            ledger[k] = {"creative": c["name"], "url": urls[c["name"]], "import_id": sys.argv[3], "video_sha256": plan["_video_sha256"][k], "status": "DRAFT (needs human review)", "published_at": view["completedAt"][:19] + "+00:00"}
            print("recorded", k)
        PP.LEDGER.write_text(json.dumps(ledger, ensure_ascii=False, indent=1, sort_keys=True), encoding="utf-8")
        Path(plan["zip"]).unlink(missing_ok=True)
        return
    items = list(ready(ids, ledger))[: int(arg("--max", 12))]
    print("ready:", ", ".join(k for k, *_ in items) or "none")
    if not items:
        return
    creatives = [creative(*x) for x in items]
    now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y%m%d-%H%M%S")
    zp, pp = ROOT / "out" / "_publish" / f"tales-{now}.zip", ROOT / "publish" / "plans_podcast_reels" / f"tales-{now}.json"
    if "--dry" in sys.argv:
        print(json.dumps(creatives, ensure_ascii=False, indent=1)); return
    zp.parent.mkdir(parents=True, exist_ok=True)
    pp.write_text(json.dumps({"platform": PP.PLATFORM, "zip": str(zp), "badges": [{"name": n, "color": c} for n, c in COLORS.items()], "creatives": creatives,
                              "_ids": [k for k, *_ in items], "_video_sha256": {k: r["video_sha256"] for k, r, *_ in items}}, ensure_ascii=False, indent=1), encoding="utf-8")
    import subprocess
    r = subprocess.run([sys.executable, str(PP.TOOLS / "build_creative_zip.py"), str(pp)], capture_output=True, text=True, encoding="utf-8")
    if r.returncode:
        raise SystemExit("the Creative Hub ZIP did not validate:\n" + r.stdout[-1500:] + r.stderr[-500:])
    PP.cmd_upload(pp.relative_to(ROOT))


if __name__ == "__main__":
    main()
