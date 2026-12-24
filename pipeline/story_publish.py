"""Creative Hub drafts of a prophet story film (the parts + the uncut film), for story_movie.py publish [--yt] [--upload].

Two versions of every story (owner, 2026-12-22): with ad-Dussary's recitation for Instagram, Facebook and TikTok, and --yt: narration only, for
YouTube. The surahs, verses and tafsirs in the captions are read from the prepared data of the films, never typed. Always drafts (--confirm, never
--approve); own ledger publish/ledger_stories.json: a film whose sha256 is already there is skipped, a new film of the same part becomes « - v2 ».

Options: --only 1,2,long  only these films · --allow-old 1  a film older than its data (checked by hand that the change does not touch it)
Per story (movie block): "review_notes" {part: [...]} for the reviewer, "caption_notes" {part: "..."} one more line in the caption."""
import datetime
import json
import os
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "pipeline"))
import story_build as SB  # noqa: E402
from publish_hub import TOOLS, sha256  # noqa: E402

LEDGER = ROOT / "publish" / "ledger_stories.json"
SOURCE_EN = {"التفسير الميسر": "Tafsir Al-Muyassar", "تفسير السعدي": "Tafsir As-Sa'di"}
COLORS = ["#1F4D3F", "#B08A43", "#0F766E", "#7C3AED", "#CA8A04", "#BE185D"]


def ar(x):
    return str(x).translate(SB.AR_DIGITS)


def ranges(nums, gap=1):
    out = []
    for n in sorted(set(nums)):
        if out and n <= out[-1][1] + gap:
            out[-1][1] = n
        else:
            out.append([n, n])
    return out


def facts(rds, yt):
    """Surahs (in the order of the film) with their verse ranges, and the tafsirs, that these films really use."""
    names = {s["n"]: s for s in SB.load(ROOT / "data" / "catalog.json")["surahs"]}
    verses, sources = {}, []
    for rd in rds:
        for x in rd["narration"] + rd["quran"]:
            s, v = map(int, x["verse"].split(":")); verses.setdefault(s, []).append(v)
        for x in rd["narration"]:
            if x["source"] not in sources:
                sources.append(x["source"])
    line = lambda lang: " · ".join(   # noqa: E731  (YouTube: one verse left silent does not cut a range)
        (f"سورة {names[s]['name_ar']} " if lang == "ar" else f"Surah {names[s]['name_en']} ")
        + ("، " if lang == "ar" else ", ").join((ar if lang == "ar" else str)(a) + ("" if a == b else "–" + (ar if lang == "ar" else str)(b)) for a, b in ranges(v, 2 if yt else 1))
        for s, v in verses.items())
    return {"ar": line("ar"), "en": line("en"), "src_ar": " و".join(sources), "src_en": " and ".join(SOURCE_EN[s] for s in sources),
            "tags": [f"#سورة_{names[s]['name_ar'].replace(' ', '_')}" for s in verses]}


def files_of(vid, notes):
    """Cover, 720p preview and review sheet beside the film, made at the same time; kept when they are newer than the film (and the notes)."""
    cover, preview, pdf = (vid.with_name(vid.stem + e) for e in ("_cover.jpg", "_preview.mp4", "_review.pdf"))
    said = vid.with_name(vid.stem + "_review_notes.json"); fresh = lambda f: f.exists() and f.stat().st_mtime > vid.stat().st_mtime   # noqa: E731
    jobs = []
    if not fresh(cover):
        jobs.append(lambda: SB.run(["ffmpeg", "-v", "error", "-y", "-i", vid, "-frames:v", "1", "-q:v", "2", cover], "cover"))
    if not fresh(preview):
        tmp = preview.with_suffix(".tmp.mp4")
        jobs.append(lambda: (SB.run(["ffmpeg", "-v", "error", "-y", "-i", vid, "-vf", "scale=720:-2", "-c:v", "libx264", "-preset", "superfast", "-crf", "27",
                                     "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", tmp], "720p preview"), tmp.replace(preview)))
    if not fresh(pdf) or not said.exists() or SB.load(said) != notes:
        jobs.append(lambda: (SB.review_pdf(vid, pdf, notes=notes), SB.dump(said, notes)))
    with ThreadPoolExecutor(3) as ex:
        for j in [ex.submit(x) for x in jobs]:
            j.result()
    return cover, preview, pdf


def creative(story, part, yt, key, vid, sha, rds, flagged):
    n_parts, f, mv = len(story["parts"]), facts(rds, yt), story["movie"]
    notes = SB.reviewer_notes(story, part)
    head = f"{story['story_ar']} · " + (f"الجزء {ar(part['n'])} من {ar(n_parts)}: {part['title_ar']}" if part else "القصة كاملة")
    head_en = f"{story['story_en']} · " + (f"part {part['n']}/{n_parts}: {part['title_en']}" if part else "the full story")
    name = story["story_ar"].replace(" عليه السلام", ""); tag = "#" + ("" if " " in name else "قصة_") + name.replace(" ", "_")
    more = [mv.get("caption_notes", {}).get(str(part["n"]))] if part else []
    told = f"القصة بصوت الراوي من {f['src_ar']}" if yt else f"القصة من {f['src_ar']}، والتلاوة بصوت القارئ ياسر الدوسري"
    told_en = f"narration: {f['src_en']}" + (" (text: Quran Foundation, quran.com)" if yt else " · recitation: Yasser ad-Dussary")
    text = "\n".join([head, f["ar"], "", told] + [m for m in more if m] + (["تابع الجزء التالي 👇"] if part and part["n"] < n_parts else [])
                     + ["", head_en, f"{f['en']} · {told_en}", "", "📲 تابعنا على إنستغرام: @without_riya2", "",
                        " ".join(["#قصص_الأنبياء", tag] + f["tags"] + ["#بدون_رياء"] + (["#Shorts"] if yt and part else []) + ([] if yt else ["#القرآن_الكريم"]))])
    alt = (f"Vertical animated film: the story of {story['story_en']} ({f['en']}). "
           + (f"An AI Arabic voice reads {f['src_en']}. No Quran recitation and no verse text. " if yt
              else f"An AI Arabic voice reads {f['src_en']} and Yasser ad-Dussary recites the verses, shown word by word. ")
           + "Prophets appear only as labelled light figures; other people are faceless.")
    note = (("YouTube version (owner 2026-12-22): narration only, no Quran recitation (the Quran version goes to Facebook, Instagram and TikTok). "
             "Thumbnail: set the Cover by hand in YouTube Studio (the hub does not send it).") if yt
            else "Contains Quran recitation: do not publish to YouTube (copyright).") \
        + (f" Voice pieces to listen to: {', '.join(flagged)}." if flagged else "") + "".join(f"\n- {x}" for x in notes)
    cover, preview, pdf = files_of(vid, notes)
    base, _, ver = key.partition("@v")
    title = f"Story{' YouTube' if yt else ''} - {story['story_ar']} - " + (f"{part['n']}-{n_parts} {part['title_ar']}" if part else "full") + f" - {base}" + (f" - v{ver}" if ver else "")
    return {"name": title[:190], "category": "MARKETING_VIDEO", "folder": f"stories/{story['id']}",
            "badges": ["قصص الأنبياء", story["story_ar"], "Reel 9:16" if part else "Long video"] + (["YouTube version"] if yt else []) + ["Needs review"]
            + (["Voice flagged"] if flagged else []),
            "channels": ["YOUTUBE"] if yt else ["INSTAGRAM", "FACEBOOK", "TIKTOK"],
            "copies": ([{"label": "YouTube title", "text": f"{head} | {story['series_ar']}"[:100]}, {"label": "YouTube description", "text": text[:4900]}] if yt else [])
            + [{"label": "Instagram caption", "text": text[:2200]}, {"label": "Alt text", "text": alt}, {"label": "Note", "text": note}],
            "tags": ["prophet-stories", story["id"]] + (["youtube-version"] if yt else []) + ["status-needs-review"],
            "keywords": ["prophets", "story", "tafsir"] + ([] if yt else ["quran"]),
            "description": f"[NEEDS REVIEW] {base} · verbatim slices of {f['src_en']} · {f['en']} · video sha256 {sha[:12]}",
            "files": [{"source": str(vid)}, {"source": str(preview), "versionType": "PREVIEW"}, {"source": str(cover), "label": "Cover"},
                      {"source": str(pdf), "label": "Review sheet"}]}


def option(name):
    return sys.argv[sys.argv.index(name) + 1].split(",") if name in sys.argv else []


def publish(story, yt, upload):
    y, ledger = "_yt" if yt else "", SB.load(LEDGER) if LEDGER.exists() else {}
    voice = set(SB.load(ROOT / "data" / "story" / story["id"] / "vo" / "vo.json").get("flagged", [])) - set(story["movie"].get("voice_heard", {}).get("pieces", []))   # heard and accepted by the owner: no flag
    only, old_ok, items, wrong = option("--only"), option("--allow-old"), [], []
    for part in story["parts"] + [None]:
        who = str(part["n"]) if part else "long"
        if only and who not in only:
            continue
        vid = ROOT / "out" / "story_movie" / story["id"] / (f"{story['id']}_part{who}{y}.mp4" if part else f"{story['id']}_long{y}.mp4")
        data = [ROOT / "data" / "story_movie" / f"{story['id']}_p{n}{y}" / "render_data.json" for n in ([part["n"]] if part else [p["n"] for p in story["parts"]])]
        if not vid.exists():
            wrong.append(f"{vid.name}: not exported"); continue
        if vid.stat().st_mtime < max(d.stat().st_mtime for d in data) and who not in old_ok:
            wrong.append(f"{vid.name}: older than its prepared data; export it again, or --allow-old {who} after checking"); continue
        sha = sha256(vid); key = SB.version_key(ledger, vid.stem, sha)
        if not key:
            print(f"{vid.name}: this file is already on the hub"); continue
        rds = [SB.load(d) for d in data]
        items.append((key, sha, creative(story, part, yt, key, vid, sha, rds, sorted({x["key"] for rd in rds for x in rd["narration"]} & voice))))
    if wrong:
        raise SystemExit("NOT PUBLISHED:\n  " + "\n  ".join(wrong))
    if not items:
        print("nothing new to publish"); return
    stamp = datetime.datetime.now(datetime.timezone.utc).strftime("%Y%m%d-%H%M%S")
    names = list(dict.fromkeys(b for _, _, c in items for b in c["badges"]))
    zip_path, plan_path = ROOT / "out" / "_publish" / f"story-{stamp}.zip", ROOT / "publish" / "plans_stories" / f"story-{stamp}.json"
    if not upload:                                                               # a rehearsal leaves nothing in publish/
        plan_path = ROOT / "out" / "_publish" / f"story-{stamp}.plan.json"
    zip_path.parent.mkdir(parents=True, exist_ok=True)
    SB.dump(plan_path, {"platform": "without_riyaa", "zip": str(zip_path), "badges": [{"name": b, "color": COLORS[i % len(COLORS)]} for i, b in enumerate(names)],
                        "creatives": [c for _, _, c in items], "_ids": [k for k, _, _ in items], "_video_sha256": {k: s for k, s, _ in items}})
    r = subprocess.run([sys.executable, str(TOOLS / "build_creative_zip.py"), str(plan_path)], capture_output=True, text=True, encoding="utf-8")
    if r.returncode:
        raise SystemExit("the Creative Hub ZIP did not validate:\n" + r.stdout[-800:] + r.stderr[-800:])
    print(f"plan {plan_path.relative_to(ROOT)}: {len(items)} creative(s): " + ", ".join(k for k, _, _ in items))
    if not upload:
        zip_path.unlink(missing_ok=True); return
    r = subprocess.run(["node", str(TOOLS / "creative-hub-agent.mjs"), "import", str(zip_path), "--confirm"], capture_output=True, text=True,
                       encoding="utf-8", env=dict(os.environ, NODE_USE_ENV_PROXY="1"))   # Node's fetch uses the environment proxy only with this
    sys.stderr.write(r.stderr[-1200:])
    res = json.loads(r.stdout)
    if r.returncode or res.get("status") != "COMPLETED":
        raise SystemExit(f"import did not complete: {res.get('status')} {res.get('importId')}")
    urls = {c.get("name"): c.get("url") for c in res.get("creatives", []) if isinstance(c, dict)}
    for key, sha, c in items:
        ledger[key] = {"creative": c["name"], "url": urls.get(c["name"]), "import_id": res.get("importId"), "video_sha256": sha, "status": "DRAFT (needs human review)",
                       "uploaded": datetime.date.today().isoformat(), "version": "youtube (narration only)" if yt else "recitation (never YouTube)"}
    SB.dump(LEDGER, ledger); zip_path.unlink(missing_ok=True)
    print(f"uploaded {len(items)}: " + ", ".join(f"{k} {ledger[k]['url']}" for k, _, _ in items))
