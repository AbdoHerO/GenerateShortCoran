"""Prophet stories as cartoon MOVIES (owner, 2026-12-22): full-screen scenes like the « بدون رياء » story reels
(renderer/parable.html + renderer/js/parables/<scene>.js), never the Quran-card layout.

Each part follows a sequence that alternates the two voices, so the story moves on without repeating itself:
  {"narrate": "18:61"}   the narrator (ElevenLabs) reads the verse's Al-Muyassar slices (voiced by story_build.py voice)
  {"recite": "18:67-69"}  ad-Dussary recites the verses (cut from the passage's prepared audio at clean pauses), the
                          API word text is shown word by word over the film
Prophets are labelled light figures (K.lightFigure), never people. Verses whose tafsir holds Quran wording are only
recited. A recitation never starts or ends at a JOINED boundary (audit_surah.py: after 18:65 and 18:80).

  python pipeline/story_movie.py prepare pipeline/story/<id>.json <part>   -> data/story_movie/<id>_p<part>/
  python pipeline/story_movie.py render  pipeline/story/<id>.json <part>   -> out/story_movie/<id>/<id>_part<part>.mp4
  python pipeline/story_movie.py sheet   pipeline/story/<id>.json <part>   -> out/wip/<id>_p<part>_sheet.png
  python pipeline/story_movie.py long    pipeline/story/<id>.json          -> out/story_movie/<id>/<id>_long.mp4
  python pipeline/story_movie.py publish pipeline/story/<id>.json [--upload] Creative Hub drafts (own ledger)
  python pipeline/story_movie.py publish  pipeline/story/<id>.json --yt [--upload]     the YouTube version's drafts
  python pipeline/story_movie.py schedule pipeline/story/<id>.json --yt --from <date> [--dry]   YouTube only, public

Another reciter (owner, 2026-12-22: YouTube blocks long ad-Dussary recitations by Content ID): add `--reciter <id>` to
passages / prepare / sheet / render. `passages` builds the part's recitation passages for that reciter (fetch from the
API, the reviewed storyboard with the reciter's id and no ad-Dussary timing corrections, verify.py must PASS, then
prepare.py); the JOINED boundaries come from that reciter's audit (audit_surah.py <ch> --reciter <id>, run first).
Outputs carry the suffix _r<id> (data/story_movie/<id>_p<n>_r<id>/, out/story_movie/<id>/<id>_part<n>_r<id>.mp4).
  python pipeline/story_movie.py passages pipeline/story/<id>.json <part> --reciter 6

Narration-only version for YouTube (owner, 2026-12-22: the Quran version goes to the other platforms, this one to
YouTube): add `--yt` to prepare / sheet / render / long. Every recitation slot is narrated from Al-Muyassar instead
(verses in story["youtube"]["skip"] stay silent), no verse is shown or recited, and the part's reviewed film is replayed
on a time map (render_data "timewarp") so each shot plays while its verse is told. Needs the Quran version prepared.
"""
import json
import os
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "pipeline"))
import story_build as SB  # noqa: E402

HOOK_S, LEAD, GAP, TAIL, OUTRO_S = 3.6, 0.2, 0.55, 0.9, 4.6
MAX_RATE = 1.5                              # narration-only version: the film never plays faster than this
JOINED_AFTER = {"18:65", "18:80"}          # audit_surah.py 18 (ad-Dussary): never cut a recitation right after these verses
AR_DIGITS = SB.AR_DIGITS
RECITER = int(sys.argv[sys.argv.index("--reciter") + 1]) if "--reciter" in sys.argv else 97
YT = "--yt" in sys.argv
TAG = "_yt" if YT else ("" if RECITER == 97 else f"_r{RECITER}")


def rpass(p):
    """The passage id for the chosen reciter (the story's passages are the ad-Dussary ones, <ch>_<a>-<b>_r97)."""
    return p if RECITER == 97 else p.replace("_r97", f"_r{RECITER}")


def joined_after(ch):
    a = ROOT / "data" / "_analysis" / f"{ch}_r{RECITER}" / "audit.json"
    if a.exists():
        au = SB.load(a)                                   # JOINED, and boundaries with no clean audio cut
        return {f"{ch}:{v}" for v in au["joined_after"] + (au.get("nocut_after") or [])}
    if RECITER != 97:
        raise SystemExit(f"run pipeline/audit_surah.py {ch} --reciter {RECITER} first")
    return JOINED_AFTER


def ar(n):
    return str(n).translate(AR_DIGITS)


def passage_of(story, vkey):
    for part in story["parts"]:
        for p in part["passages"]:
            if vkey in (v["verse_key"] for v in SB.source_of(p)["verses"]):
                return p
    raise SystemExit(f"{vkey}: no passage of the story holds it")


def words_of(vv, off):
    """One entry per word of the verse, in order; a word the reciter repeats keeps its first reading as s/e and the
    later readings in "reps" (the renderer brings the highlight back to it), so the verse is never shown altered."""
    words, at = [], {}
    for sg in vv["segments"]:
        s, e = round(off + sg[1], 3), round(off + sg[2], 3)
        if sg[0] in at:
            words[at[sg[0]]].setdefault("reps", []).append([s, e])
        else:
            at[sg[0]] = len(words)
            words.append({"text": vv["words"][sg[0] - 1]["text"], "s": s, "e": e})
    if [k for k in at] != sorted(at):
        raise SystemExit(f"{vv.get('n')}: word segments out of order")
    return words


def run(cmd, what, env=None):
    r = subprocess.run([str(c) for c in cmd], cwd=ROOT, capture_output=True, text=True, encoding="utf-8", env=env)
    if r.returncode:
        raise SystemExit(f"FAILED at {what}:\n{(r.stdout or '')[-1200:]}\n{(r.stderr or '')[-1200:]}")
    return r.stdout


def cmd_prepare(story, n):
    if YT:
        return cmd_prepare_yt(story, n)
    mv = next(p for p in story["movie"]["parts"] if p["n"] == n)
    part = next(p for p in story["parts"] if p["n"] == n)
    nparts = len(story["parts"])
    meta = SB.load(ROOT / "data" / "story" / story["id"] / "vo" / "vo.json")
    # every voiced narration piece of the story, by verse (keys of story_build.py voice: p<part>_<index>)
    by_verse = {}
    for pt in story["parts"]:
        for i, pc in enumerate(pt["narration"]):
            by_verse.setdefault(pc["verse"], []).append({**pc, "key": f"p{pt['n']}_{i + 1:02d}"})
    d = ROOT / "data" / "story_movie" / f"{story['id']}_p{n}{TAG}"
    vdir = d / "vo"
    reciter_en = None
    vdir.mkdir(parents=True, exist_ok=True)
    cur = HOOK_S + 0.3
    narration, quran, timeline, segs, cues = [], [], [], [], []
    for item in mv["sequence"]:
        if "narrate" in item:
            vk = item["narrate"]
            pieces = [pc for pc in by_verse.get(vk) or [] if "pieces" not in item or pc["key"] in item["pieces"]]   # "pieces": only these keys
            if not pieces:
                raise SystemExit(f"{vk}: no narration piece (its tafsir holds Quran wording: recite it)")
            t0 = cur
            for pc in pieces:
                pm = meta["pieces"][pc["key"]]
                at = cur + LEAD
                narration.append({"start": round(at, 3), "end": round(at + pm["duration"], 3), "text": pc["text"],
                                  "source": SB.source_label(story, pc), "verse": vk, "key": pc["key"]})
                src = ROOT / "data" / "story" / story["id"] / "vo" / pm["wav"]
                segs.append({"wav": str(src), "part": "narration", "text": pc["text"], "duration": pm["duration"]})
                cues.append({"seg": len(segs) - 1, "part": "narration", "at": round(at, 3), "end": round(at + pm["duration"], 3)})
                cur = at + pm["duration"] + GAP
            timeline.append({"kind": "narrate", "verses": [vk], "start": round(t0, 3), "end": round(cur - GAP, 3)})
        else:
            ch, rng = item["recite"].split(":")
            a, b = (int(x) for x in (rng.split("-") + [rng])[:2])
            keys = [f"{ch}:{v}" for v in range(a, b + 1)]
            joined = joined_after(ch)
            if f"{ch}:{a - 1}" in joined or keys[-1] in joined:
                raise SystemExit(f"{item['recite']}: starts or ends at a JOINED boundary for reciter {RECITER} - extend the range")
            passage = passage_of(story, keys[0])
            if passage_of(story, keys[-1]) != passage:
                raise SystemExit(f"{item['recite']}: crosses two passages")
            passage = rpass(passage)
            reciter_en = (SB.load(ROOT / "data" / passage / "source.json").get("reciter_en") or {}).get("name")
            rd = SB.load(ROOT / "data" / passage / "render_data.json")
            vs = {v["n"]: v for v in rd["verses"]}
            first, last = vs[a], vs[b]
            s0 = first["segments"][0][1] - 0.35
            if a - 1 in vs:
                s0 = max(s0, vs[a - 1]["segments"][-1][2] + 0.05)
            s1 = last["segments"][-1][2] + 0.55
            if b + 1 in vs:
                s1 = min(s1, vs[b + 1]["segments"][0][1] - 0.05)
            wav = vdir / f"recite_{a}-{b}.wav"
            run(["ffmpeg", "-v", "error", "-y", "-ss", f"{s0:.3f}", "-to", f"{s1:.3f}", "-i", ROOT / "data" / passage / "audio_master.wav",
                 "-af", f"afade=t=in:d=0.04,afade=t=out:st={max(0, s1 - s0 - 0.08):.3f}:d=0.08", "-ar", "48000", wav], "recitation cut")
            dur = s1 - s0
            t0 = cur
            for v in range(a, b + 1):
                vv = vs[v]
                quran.append({"start": round(t0 + vv["segments"][0][1] - s0, 3), "end": round(t0 + vv["segments"][-1][2] - s0, 3),
                              "ref_ar": f"سورة {rd['surah']['name_ar']} · الآية {ar(v)}", "verse": f"{ch}:{v}",
                              "words": words_of(vv, t0 - s0)})
            segs.append({"wav": str(wav), "part": "recitation", "text": item["recite"], "duration": dur})
            cues.append({"seg": len(segs) - 1, "part": "recitation", "at": round(t0, 3), "end": round(t0 + dur, 3)})
            timeline.append({"kind": "recite", "verses": keys, "start": round(t0, 3), "end": round(t0 + dur, 3)})
            cur = t0 + dur + GAP
    end_story = cur - GAP + TAIL
    dur = round(end_story + OUTRO_S, 2)
    dump_vo = {"engine": f"ElevenLabs eleven_multilingual_v2, voice {story['voice']} + recitation {reciter_en or 'ad-Dussary'} (Quran Foundation)",
               "segments": segs, "flagged": [k for k in meta.get("flagged", [])]}
    SB.dump(vdir / "vo.json", dump_vo)
    allv = sorted({int(v.split(":")[1]) for x in timeline for v in x["verses"]})
    add_marks(story, narration)
    rd = {"kind": "parable", "id": f"{story['id']}_p{n}{TAG}", "fps": 30, "W": 1080, "H": 1920, "duration": dur,
          "scene": mv["scene"], "style": mv.get("style", "story"), "theme": mv.get("theme", "dawn"),
          "brand": {"ar": "بدون رياء", "en": "WITHOUT RIYAA", "logo": "assets/brand/without_riyaa_logo.png",
                    "handle": "@without_riya2", "platform": "Instagram"},
          "cover": {"title_ar": part["title_ar"], "title_en": part["title_en"],
                    "label_ar": f"{story['series_ar']} · {story['story_ar']} · الجزء {ar(n)} من {ar(nparts)}",
                    "label_en": f"{story['series_en']} · {story['story_en']} · part {n}/{nparts}"},
          "labels": [], "pages": [], "source": None,
          "cards": [{"type": "hook", "ar": part["title_ar"], "en": part["title_en"], "start": 0.0, "end": HOOK_S},
                    {"type": "outro", "start": round(end_story, 2), "end": dur}],
          "sfx": mv.get("sfx", []),
          "narration": narration, "quran": quran,
          "story": {"id": story["id"], "part": n, "parts": nparts, "timeline": timeline, "verses": allv,
                    "story_end": round(end_story, 2)},
          "vo": {"dir": "vo", "cues": cues, "gain": 1.0, "bed": mv.get("bed", 0.32), "flagged": dump_vo["flagged"]},
          "audio": {"file": "audio_master.wav"}}
    SB.dump(d / "render_data.json", rd)
    import sfx
    sfx.build(d / "render_data.json")
    print(f"{d.relative_to(ROOT)}: {dur:.1f} s | " + " | ".join(f"{x['kind']} {','.join(x['verses'])} {x['start']:.1f}-{x['end']:.1f}" for x in timeline))


def add_marks(story, narration):
    """The time of every heard word (story_words.py), so that the lit text and its pages follow the voice."""
    p = ROOT / "data" / "story" / story["id"] / "vo" / "words.json"
    words = SB.load(p) if p.exists() else {}
    for n in narration:
        w = words.get(n["key"])
        if w and w["text"] == n["text"] and w["matched"] >= 0.6:
            n["marks"] = [[f, round(n["start"] + t, 3)] for f, t in w["marks"]]
        else:
            print(f"WARNING {n['key']}: no word times (run pipeline/story_words.py): the text is lit evenly")


def pieces_by_verse(story):
    """Every voiced narration piece of the story, by verse (keys of story_build.py voice: p<part>_<index>)."""
    out = {}
    for pt in story["parts"]:
        for i, pc in enumerate(pt["narration"]):
            out.setdefault(pc["verse"], []).append({**pc, "key": f"p{pt['n']}_{i + 1:02d}"})
    return out


def cmd_prepare_yt(story, n):
    mv = next(p for p in story["movie"]["parts"] if p["n"] == n)
    old = SB.load(ROOT / "data" / "story_movie" / f"{story['id']}_p{n}" / "render_data.json")   # the Quran version
    meta = SB.load(ROOT / "data" / "story" / story["id"] / "vo" / "vo.json")
    by_verse, skip = pieces_by_verse(story), set((story.get("youtube") or {}).get("skip", []))
    d = ROOT / "data" / "story_movie" / f"{story['id']}_p{n}_yt"
    vdir = d / "vo"
    vdir.mkdir(parents=True, exist_ok=True)
    cur = HOOK_S + 0.3
    narration, timeline, segs, cues, knots = [], [], [], [], [(0.0, 0.0)]
    if len(old["story"]["timeline"]) != len(mv["sequence"]):
        raise SystemExit("the Quran version's timeline does not match the part's sequence: prepare it again first")
    for item, o in zip(mv["sequence"], old["story"]["timeline"]):
        if "narrate" in item:
            verses = [item["narrate"]]
        else:
            ch, rng = item["recite"].split(":")
            a, b = (int(x) for x in (rng.split("-") + [rng])[:2])
            verses = [f"{ch}:{v}" for v in range(a, b + 1)]
        only = item.get("yt_pieces", item.get("pieces"))                        # what is told there instead of the recitation
        take = {v: [pc for pc in by_verse.get(v) or [] if only is None or pc["key"] in only] for v in verses if v not in skip}
        told = [v for v in verses if take.get(v)]
        if not told and only != []:                                              # "yt_pieces": [] = the scene is held without words
            raise SystemExit(f"{item}: nothing can be told there (all its verses are skipped)")
        t0 = cur
        for vk in told:
            for pc in take[vk]:
                pm = meta["pieces"][pc["key"]]
                at = cur + LEAD
                narration.append({"start": round(at, 3), "end": round(at + pm["duration"], 3), "text": pc["text"],
                                  "source": SB.source_label(story, pc), "verse": vk, "key": pc["key"]})
                segs.append({"wav": str(ROOT / "data" / "story" / story["id"] / "vo" / pm["wav"]), "part": "narration",
                             "text": pc["text"], "duration": pm["duration"]})
                cues.append({"seg": len(segs) - 1, "part": "narration", "at": round(at, 3), "end": round(at + pm["duration"], 3)})
                cur = at + pm["duration"] + GAP
        t1 = cur - GAP if told else t0
        top = item.get("yt_rate", MAX_RATE)                                      # "yt_rate": a slot of light, haze and water only may run faster
        if not told or (o["end"] - o["start"]) / (t1 - t0) > top:        # never fast-forward the film: hold the scene in silence
            t1 = t0 + (o["end"] - o["start"]) / top
            cur = t1 + GAP
        timeline.append({"kind": "narrate", "verses": told, "start": round(t0, 3), "end": round(t1, 3)})
        knots += [(round(t0, 3), o["start"]), (round(t1, 3), o["end"])]
    end_story = cur - GAP + TAIL
    dur = round(end_story + OUTRO_S, 2)
    knots += [(round(end_story, 3), old["story"]["story_end"]), (dur, old["duration"])]
    for (a0, b0), (a1, b1) in zip(knots, knots[1:]):
        if a1 <= a0 or b1 <= b0:
            raise SystemExit(f"time map not increasing at {a0}->{a1} / {b0}->{b1}")
    rates = [round((b1 - b0) / (a1 - a0), 2) for (a0, b0), (a1, b1) in zip(knots, knots[1:])]

    def inv(x):                                           # Quran-version time -> this video's time
        for (a0, b0), (a1, b1) in zip(knots, knots[1:]):
            if x <= b1:
                return round(a0 + (a1 - a0) * (x - b0) / (b1 - b0), 3) if x >= b0 else round(a0, 3)
        return round(knots[-1][0] + (x - knots[-1][1]), 3)
    sfx = []
    for e in mv.get("sfx", []):
        e2 = dict(e)
        for k in ("start", "end", "at", "offset"):
            if k in e2:
                e2[k] = [inv(float(x)) for x in e2[k]] if isinstance(e2[k], list) else inv(float(e2[k]))
        sfx.append(e2)
    allv = sorted({int(v.split(":")[1]) for x in timeline for v in x["verses"]})
    SB.dump(vdir / "vo.json", {"engine": f"ElevenLabs eleven_multilingual_v2, voice {story['voice']} (narration only, no Quran)",
                               "segments": segs, "flagged": [k for k in meta.get("flagged", [])]})
    add_marks(story, narration)
    rd = {"kind": "parable", "id": f"{story['id']}_p{n}_yt", "fps": 30, "W": 1080, "H": 1920, "duration": dur,
          "scene": old["scene"], "style": old.get("style"), "theme": old.get("theme"), "brand": old["brand"], "cover": old["cover"],
          "cards": [{"type": "hook", "ar": old["cards"][0]["ar"], "en": old["cards"][0]["en"], "start": 0.0, "end": HOOK_S},
                    {"type": "outro", "start": round(end_story, 2), "end": dur}],
          "labels": [], "pages": [], "source": None, "sfx": sfx, "narration": narration, "quran": [],
          "story": {"id": story["id"], "part": n, "parts": old["story"]["parts"], "timeline": timeline, "verses": allv,
                    "story_end": round(end_story, 2), "youtube": True},
          "vo": {"dir": "vo", "cues": cues, "gain": 1.0, "bed": mv.get("bed", 0.32),
                 "flagged": sorted({pc["key"] for pc in narration} & set(meta.get("flagged", [])))},
          "timewarp": [list(k) for k in knots], "scene_data": old, "audio": {"file": "audio_master.wav"}}
    SB.dump(d / "render_data.json", rd)
    import sfx as SFX
    SFX.build(d / "render_data.json")
    print(f"{d.relative_to(ROOT)}: {dur:.1f} s (Quran version {old['duration']:.1f} s), film speed {min(rates)}-{max(rates)} | "
          + " | ".join(f"{','.join(x['verses'])} {x['start']:.1f}-{x['end']:.1f}" for x in timeline))


def chrome_env():
    return {**os.environ, "CHROME_PATH": os.environ.get("CHROME_PATH", "/usr/bin/google-chrome")}


def cmd_sheet(story, n):
    d = (ROOT / "data" / "story_movie" / f"{story['id']}_p{n}{TAG}").relative_to(ROOT).as_posix()
    rd = SB.load(ROOT / d / "render_data.json")
    out = f"out/wip/{story['id']}_p{n}{TAG}_sheet.png"
    (ROOT / "out" / "wip").mkdir(parents=True, exist_ok=True)
    print(run(["node", "renderer/render.mjs", "sheet", "--page", "parable.html", "--data", f"{d}/render_data.json", "--from", "0.2",
               "--to", str(rd["duration"] - 0.3), "--n", "16", "--cols", "4", "--out", out], "sheet", env=chrome_env()).strip())


def cmd_render(story, n):
    d = (ROOT / "data" / "story_movie" / f"{story['id']}_p{n}{TAG}").relative_to(ROOT).as_posix()
    out = ROOT / "out" / "story_movie" / story["id"] / f"{story['id']}_part{n}{TAG}.mp4"
    out.parent.mkdir(parents=True, exist_ok=True)
    print(run(["node", "renderer/tests/motion_check.mjs", "--page", "parable.html", "--data", f"{d}/render_data.json"], "motion check", env=chrome_env()).strip().splitlines()[-1])
    run(["node", "renderer/render.mjs", "video", "--page", "parable.html", "--data", f"{d}/render_data.json", "--crf", "18",
         "--workers", os.environ.get("RENDER_WORKERS", "2"),       # about 2 GB each: 2 leave room for a quick Blender look (3 + a look: killed)
         "--out", out.relative_to(ROOT).as_posix()], "render", env=chrome_env())
    run(["ffmpeg", "-v", "error", "-y", "-i", out, "-frames:v", "1", "-q:v", "2", out.with_name(out.stem + "_cover.jpg")], "cover")
    print(f"rendered {out.relative_to(ROOT)}")


def cmd_passages(story, n):
    """The part's recitation passages for RECITER: fetch, reviewed storyboard re-pointed, verify PASSED, prepare."""
    if RECITER == 97:
        raise SystemExit("ad-Dussary passages are the published ones (produce.py); use --reciter <id>")
    mv = next(p for p in story["movie"]["parts"] if p["n"] == n)
    done = set()
    for item in mv["sequence"]:
        if "recite" not in item:
            continue
        ch, rng = item["recite"].split(":")
        p97 = passage_of(story, f"{ch}:{rng.split('-')[0]}")
        pid = rpass(p97)
        if pid in done:
            continue
        done.add(pid)
        data = ROOT / "data" / pid
        c, ab = p97.split("_")[0], p97.split("_")[1]
        a, b = ab.split("-")
        if not (data / "source.json").exists():
            run([sys.executable, "-I", "-X", "utf8", "pipeline/fetch_data.py", "--chapter", c, "--from", a, "--to", b,
                 "--recitation", RECITER, "--out", f"data/{pid}"], f"fetch {pid}")
        sbp = data / "storyboard.json"                    # under data/ (git-ignored): a story recitation, not a Quran reel
        if sbp.exists():                                  # kept: it may hold beats added for this reciter's pace
            sb = None
        else:
            sb = SB.load(ROOT / "storyboard" / f"{p97}.json")
        src = SB.load(data / "source.json")
        if sb is not None:
            sb.update({"data_dir": f"data/{pid}", "recitation_id": RECITER, "timing_corrections": []})
            cr = dict(sb.get("credits") or {})
            for k, lang in (("reciter_ar", "reciter_ar"), ("reciter_en", "reciter_en")):
                r = src.get(lang) or {}
                if r.get("translated_name", {}).get("name") or r.get("name"):
                    cr[k] = (r.get("translated_name") or {}).get("name") or r.get("name")
            sb["credits"] = cr
            SB.dump(sbp, sb)
        out = run([sys.executable, "-I", "-X", "utf8", "pipeline/verify.py", sbp.relative_to(ROOT).as_posix()], f"verify {pid}")
        if "PASSED" not in out:
            raise SystemExit(f"verify {pid} did not pass:\n{out[-1500:]}")
        print(f"{pid}: verify PASSED")
        print(run([sys.executable, "-I", "-X", "utf8", "pipeline/prepare.py", sbp.relative_to(ROOT).as_posix()], f"prepare {pid}").strip()[-400:])


def long_plan(story):
    """The full film (owner, 2026-12-23: one uncut video besides the parts, to publish in one shot). It opens on the story's own title,
    the later chapters keep theirs without « الجزء ٢ من ٦ », and the end card carries the story's title. Only these seconds are drawn
    again: [part, name, first frame, last frame + 1, series line, title ar, title en]."""
    parts = sorted(p["n"] for p in story["movie"]["parts"]); f = round(HOOK_S * 30) + 3; out = []
    for n in parts:
        rd = SB.load(ROOT / "data" / "story_movie" / f"{story['id']}_p{n}{TAG}" / "render_data.json"); hook = rd["cards"][0]
        if n == parts[0]:
            out.append((n, "head", 0, f, f"{story['series_ar']} · القصة كاملة", story["story_ar"], story["story_en"]))
        else:
            out.append((n, "head", 0, f, f"{story['series_ar']} · {story['story_ar']}", hook["ar"], hook["en"]))
        if n == parts[-1]:
            out.append((n, "tail", int(rd["story"]["story_end"] * 30), round(rd["duration"] * 30), rd["cover"]["label_ar"], story["story_ar"], story["story_en"]))
    return out


def cmd_long(story, _n=None):
    """All parts in a row, without the end cards between them, as one uncut film (long_plan)."""
    from concurrent.futures import ThreadPoolExecutor
    out = ROOT / "out" / "story_movie" / story["id"]
    parts = sorted(p["n"] for p in story["movie"]["parts"])
    if len(parts) != len(story["parts"]):
        raise SystemExit(f"the story has {len(story['parts'])} parts, only {parts} are films yet")
    work = ROOT / "data" / "story_movie" / f"{story['id']}_long{TAG}"
    work.mkdir(parents=True, exist_ok=True)

    def draw(job):
        n, name, f0, f1, label, title, en = job
        d = ROOT / "data" / "story_movie" / f"{story['id']}_p{n}{TAG}"
        rd = SB.load(d / "render_data.json")
        rd["cover"].update(label_ar=label, title_ar=title, title_en=en); rd["cards"][0].update(ar=title, en=en)
        var = d / f"render_data_long_{name}.json"; clip = work / f"{name}{n}.mp4"; SB.dump(var, rd)
        run(["node", "renderer/render.mjs", "video", "--page", "parable.html", "--data", var.relative_to(ROOT).as_posix(), "--crf", "16", "--frame0", f0,
             "--frame1", f1, "--segment", clip, "--out", work / f"_{name}{n}.mp4"], f"{name} of part {n}", env=chrome_env())
        return (n, name), (clip, f0, f1)
    with ThreadPoolExecutor(int(os.environ.get("RENDER_WORKERS", "2"))) as ex:
        clips = dict(ex.map(draw, long_plan(story)))
    ins, fc, k = [], [], 0
    vf = "fps=30,scale=1080:1920,setsar=1,format=yuv420p"
    for i, n in enumerate(parts):
        rd = SB.load(ROOT / "data" / "story_movie" / f"{story['id']}_p{n}{TAG}" / "render_data.json")
        film, (head, _, f1) = out / f"{story['id']}_part{n}{TAG}.mp4", clips[n, "head"]
        last = n == parts[-1]; end = clips[n, "tail"][1] if last else round((rd["story"]["story_end"] + 0.3) * 30)
        ins += ["-i", film, "-i", head] + (["-i", clips[n, "tail"][0]] if last else [])
        fc += [f"[{k + 1}:v]{vf},setpts=PTS-STARTPTS[h{i}]", f"[{k}:v]{vf},trim=start_frame={f1}:end_frame={end},setpts=PTS-STARTPTS[m{i}]"]
        if last:
            fc += [f"[{k + 2}:v]{vf},setpts=PTS-STARTPTS[t{i}]", f"[h{i}][m{i}][t{i}]concat=n=3:v=1:a=0[v{i}]"]
        else:
            fc.append(f"[h{i}][m{i}]concat=n=2:v=1:a=0[v{i}]")
        fc.append(f"[{k}:a]aresample=48000,aformat=channel_layouts=stereo" + ("" if last else f",atrim=end={end / 30:.4f}") + f"[a{i}]")
        k += 3 if last else 2
    fc.append("".join(f"[v{i}][a{i}]" for i in range(len(parts))) + f"concat=n={len(parts)}:v=1:a=1[v][a]")
    long = out / f"{story['id']}_long{TAG}.mp4"
    run(["ffmpeg", "-v", "error", "-y", *ins, "-filter_complex", ";".join(fc), "-map", "[v]", "-map", "[a]", "-c:v", "libx264",
         "-preset", "medium", "-crf", "19", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", long], "long version")
    run(["ffmpeg", "-v", "error", "-y", "-i", long, "-frames:v", "1", "-q:v", "2", long.with_name(long.stem + "_cover.jpg")], "cover")
    print(f"long: {SB.probe_dur(long):.1f} s -> {long.relative_to(ROOT)}")


def cmd_publish(story, _n=None):
    SB.cmd_publish(story, upload="--upload" in sys.argv, out=ROOT / "out" / "story_movie" / story["id"], movie=True)


def cmd_publish_yt(story, _n=None):
    """The narration-only version as Creative Hub drafts for YouTube (6 Shorts + the long film), own ledger keys *_yt."""
    import datetime
    from publish_hub import TOOLS, sha256
    out = ROOT / "out" / "story_movie" / story["id"]
    ledger_p = ROOT / "publish" / "ledger_stories.json"
    ledger = SB.load(ledger_p) if ledger_p.exists() else {}
    meta = SB.load(ROOT / "data" / "story" / story["id"] / "vo" / "vo.json")
    nparts = len(story["parts"])
    ar_ = lambda x: str(x).translate(AR_DIGITS)                                  # noqa: E731
    items = []
    for part in story["parts"] + [None]:
        key = f"{story['id']}_part{part['n']}_yt" if part else f"{story['id']}_long_yt"
        vid = out / (f"{story['id']}_part{part['n']}_yt.mp4" if part else f"{story['id']}_long_yt.mp4")
        sha = sha256(vid)
        key = SB.version_key(ledger, key, sha)
        if not key:
            continue
        notes = SB.reviewer_notes(story, part)
        cover, preview, pdf = vid.with_name(vid.stem + "_cover.jpg"), vid.with_name(vid.stem + "_preview.mp4"), vid.with_name(vid.stem + "_review.pdf")
        run(["ffmpeg", "-v", "error", "-y", "-i", vid, "-frames:v", "1", "-q:v", "2", cover], "cover")
        run(["ffmpeg", "-v", "error", "-y", "-i", vid, "-vf", "scale=720:-2", "-c:v", "libx264", "-preset", "veryfast", "-crf", "27",
             "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", preview], "720p preview")
        SB.review_pdf(vid, pdf, notes=notes)
        ns = [part["n"]] if part else [pp["n"] for pp in story["parts"]]
        rds = [SB.load(ROOT / "data" / "story_movie" / f"{story['id']}_p{x}_yt" / "render_data.json") for x in ns]
        allv = [v for rd in rds for v in rd["story"]["verses"]]
        used = {x["key"] for rd in rds for x in rd["narration"]}
        flagged = sorted(used & set(meta.get("flagged", [])))
        head = (f"{story['story_ar']} · الجزء {ar_(part['n'])} من {ar_(nparts)}: {part['title_ar']}" if part
                else f"{story['story_ar']} · القصة كاملة")
        head_en = f"{story['story_en']} · " + (f"part {part['n']}/{nparts}: {part['title_en']}" if part else "the full story")
        desc = "\n".join([head, f"من سورة الكهف · الآيات {ar_(min(allv))}–{ar_(max(allv))}", "",
                          "القصة بصوت الراوي من التفسير الميسر",
                          "تابع الجزء التالي 👇" if part and part["n"] < nparts else "", "",
                          head_en, f"From Surah Al-Kahf {min(allv)}–{max(allv)} · narration: Tafsir Al-Muyassar (text: Quran Foundation, quran.com)", "",
                          "📲 تابعنا على إنستغرام: @without_riya2", "",
                          "#قصص_الأنبياء #موسى_والخضر #سورة_الكهف #بدون_رياء" + (" #Shorts" if part else "")]).strip()
        title = (f"{head} | {story['series_ar']}")[:100]
        name = f"Story YouTube - {story['story_ar']} - " + (f"{part['n']}-{nparts} {part['title_ar']}" if part else "full") + f" - {key.split('@')[0]}" + (f" - v{key.split('@v')[1]}" if "@v" in key else "")
        badges = ["قصص الأنبياء", story["story_ar"], "Reel 9:16" if part else "Long video", "YouTube version", "Needs review"] + (["Voice flagged"] if flagged else [])
        items.append((key, sha, {
            "name": name[:190], "category": "MARKETING_VIDEO", "folder": f"stories/{story['id']}", "badges": badges, "channels": ["YOUTUBE"],
            "copies": [{"label": "YouTube title", "text": title}, {"label": "YouTube description", "text": desc[:4900]},
                       {"label": "Instagram caption", "text": desc[:2200]},
                       {"label": "Alt text", "text": f"Vertical animated film: the story of {story['story_en']} (from Surah Al-Kahf {min(allv)}-{max(allv)}), "
                                                     "told by an AI Arabic voice reading the Al-Muyassar tafsir. No Quran recitation and no verse text. "
                                                     "Prophets appear only as labelled light figures; other people are faceless."},
                       {"label": "Note", "text": "YouTube version (owner 2026-12-22): narration only, no Quran recitation (the Quran version goes to Facebook, Instagram and TikTok). "
                                                 "Thumbnail: set the Cover by hand in YouTube Studio (the hub does not send it)."
                                                 + (f" Voice pieces to listen to: {', '.join(flagged)}." if flagged else "")
                                                 + "".join(f"\n- {x}" for x in notes)}],
            "tags": ["prophet-stories", story["id"], "youtube-version", "status-needs-review"], "keywords": ["prophets", "story", "tafsir"],
            "description": f"[NEEDS REVIEW] {key} · narration only (Al-Muyassar verbatim slices) · video sha256 {sha[:12]}",
            "files": [{"source": str(vid)}, {"source": str(preview), "versionType": "PREVIEW"},
                      {"source": str(cover), "label": "Cover"}, {"source": str(pdf), "label": "Review sheet"}]}))
    if not items:
        print("nothing new to publish"); return
    stamp = datetime.datetime.now(datetime.timezone.utc).strftime("%Y%m%d-%H%M%S")
    colors = ["#1F4D3F", "#B08A43", "#0F766E", "#7C3AED", "#CA8A04", "#BE185D", "#1F4D3F"]
    names = list(dict.fromkeys(b for _, _, c in items for b in c["badges"]))
    zip_path = ROOT / "out" / "_publish" / f"story-{stamp}.zip"
    plan = {"platform": "without_riyaa", "zip": str(zip_path), "badges": [{"name": b, "color": colors[i % len(colors)]} for i, b in enumerate(names)],
            "creatives": [c for _, _, c in items], "_ids": [k for k, _, _ in items], "_video_sha256": {k: x for k, x, _ in items}}
    plan_path = ROOT / "publish" / "plans_stories" / f"story-{stamp}.json"
    SB.dump(plan_path, plan)
    r = subprocess.run([sys.executable, str(TOOLS / "build_creative_zip.py"), str(plan_path)], capture_output=True, text=True, encoding="utf-8")
    if r.returncode:
        raise SystemExit("the Creative Hub ZIP did not validate:\n" + r.stdout[-800:] + r.stderr[-800:])
    print(f"plan {plan_path.relative_to(ROOT)}: {len(items)} creative(s)")
    if "--upload" not in sys.argv:
        return
    r = subprocess.run(["node", str(TOOLS / "creative-hub-agent.mjs"), "import", str(zip_path), "--confirm"], capture_output=True, text=True,
                       encoding="utf-8", env=dict(os.environ, NODE_USE_ENV_PROXY="1"))
    sys.stderr.write(r.stderr[-1200:])
    res = json.loads(r.stdout)
    if r.returncode or res.get("status") != "COMPLETED":
        raise SystemExit(f"import did not complete: {res.get('status')} {res.get('importId')}")
    urls = {c.get("name"): c.get("url") for c in res.get("creatives", []) if isinstance(c, dict)}
    for key, sha, c in items:
        ledger[key] = {"creative": c["name"], "url": urls.get(c["name"]), "import_id": res.get("importId"), "video_sha256": sha,
                       "uploaded": datetime.date.today().isoformat(), "version": "youtube (narration only)"}
    SB.dump(ledger_p, ledger)
    print(f"uploaded {len(items)}: " + ", ".join(f"{k} {ledger[k]['url']}" for k, _, _ in items))


def cmd_schedule_yt(story, _n=None):
    """YouTube only: the Shorts one a day at 12:00 UTC from --from, the long film at 20:00 UTC on the last day (public)."""
    import datetime as dt
    import hub_schedule as H
    d0 = dt.date.fromisoformat(sys.argv[sys.argv.index("--from") + 1])
    ledger = SB.load(ROOT / "publish" / "ledger_stories.json")
    plan, nparts = [], len(story["parts"])
    for pt in story["parts"]:
        plan.append((f"{story['id']}_part{pt['n']}_yt", "YT_SHORT", H.iso(d0 + dt.timedelta(days=pt["n"] - 1), "12:00")))
    plan.append((f"{story['id']}_long_yt", "YT_VIDEO", H.iso(d0 + dt.timedelta(days=nparts - 1), "20:00")))
    plan = [(SB.latest_key(ledger, k), kind, at) for k, kind, at in plan]           # always the newest upload (@v2, ...)
    rec_p = ROOT / "publish" / "schedule" / f"youtube_{story['id']}.json"
    rec = SB.load(rec_p) if rec_p.exists() else {"note": "narration-only version on YouTube (owner 2026-12-22)", "items": {}}
    tpl = {"titleLabel": "YouTube title", "descriptionLabel": "YouTube description", "categoryId": "27", "privacy": "public"}
    for key, kind, at in plan:
        if rec["items"].get(key, {}).get("done"):
            continue
        cid = H.cid_of(ledger[key]["url"])
        tg = [{"accountId": H.YT, "kind": kind, "template": dict(tpl)}]
        chk = H.api("POST", f"/creatives/{cid}/plan", {"when": {"mode": "at", "at": at}, "targets": tg, "checkOnly": True})
        bad = [(r["kindLabel"], r["errors"]) for r in chk["results"] if not r["ok"]]
        if bad:
            print(f"  {key} {kind} {at[:16]}: check failed {bad}"); rec["items"][key] = {"done": False, "error": str(bad)[:300]}; continue
        if "--dry" in sys.argv:
            print(f"  {key} {kind} {at[:16]}: ok (dry)"); continue
        res = H.api("POST", f"/creatives/{cid}/plan", {"when": {"mode": "at", "at": at}, "targets": tg})
        rec["items"][key] = {"done": bool(res.get("created")), "kind": kind, "at": at, "post_ids": res.get("postIds"), "creative_id": cid}
        print(f"  {key} {kind} {at[:16]}: {'planned' if res.get('created') else res}")
        SB.dump(rec_p, rec)
    SB.dump(rec_p, rec)


if __name__ == "__main__":
    cmd, path = sys.argv[1], sys.argv[2]
    n = int(sys.argv[3]) if len(sys.argv) > 3 and sys.argv[3].isdigit() else None
    st = SB.resolve(SB.load(path))
    {"prepare": cmd_prepare, "render": cmd_render, "sheet": cmd_sheet, "long": cmd_long,
     "publish": cmd_publish_yt if YT else cmd_publish, "passages": cmd_passages, "schedule": cmd_schedule_yt}[cmd](st, n)
