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
JOINED_AFTER = {"18:65", "18:80"}          # audit_surah.py 18: never cut a recitation right after these verses
AR_DIGITS = SB.AR_DIGITS


def ar(n):
    return str(n).translate(AR_DIGITS)


def passage_of(story, vkey):
    for part in story["parts"]:
        for p in part["passages"]:
            if vkey in (v["verse_key"] for v in SB.source_of(p)["verses"]):
                return p
    raise SystemExit(f"{vkey}: no passage of the story holds it")


def run(cmd, what, env=None):
    r = subprocess.run([str(c) for c in cmd], cwd=ROOT, capture_output=True, text=True, encoding="utf-8", env=env)
    if r.returncode:
        raise SystemExit(f"FAILED at {what}:\n{(r.stdout or '')[-1200:]}\n{(r.stderr or '')[-1200:]}")
    return r.stdout


def cmd_prepare(story, n):
    mv = next(p for p in story["movie"]["parts"] if p["n"] == n)
    part = next(p for p in story["parts"] if p["n"] == n)
    nparts = len(story["parts"])
    meta = SB.load(ROOT / "data" / "story" / story["id"] / "vo" / "vo.json")
    # every voiced narration piece of the story, by verse (keys of story_build.py voice: p<part>_<index>)
    by_verse = {}
    for pt in story["parts"]:
        for i, pc in enumerate(pt["narration"]):
            by_verse.setdefault(pc["verse"], []).append({**pc, "key": f"p{pt['n']}_{i + 1:02d}"})
    d = ROOT / "data" / "story_movie" / f"{story['id']}_p{n}"
    vdir = d / "vo"
    vdir.mkdir(parents=True, exist_ok=True)
    cur = HOOK_S + 0.3
    narration, quran, timeline, segs, cues = [], [], [], [], []
    for item in mv["sequence"]:
        if "narrate" in item:
            vk = item["narrate"]
            pieces = by_verse.get(vk)
            if not pieces:
                raise SystemExit(f"{vk}: no narration piece (its tafsir holds Quran wording: recite it)")
            t0 = cur
            for pc in pieces:
                pm = meta["pieces"][pc["key"]]
                at = cur + LEAD
                narration.append({"start": round(at, 3), "end": round(at + pm["duration"], 3), "text": pc["text"],
                                  "source": story["narration_source"], "verse": vk})
                src = ROOT / "data" / "story" / story["id"] / "vo" / pm["wav"]
                segs.append({"wav": str(src), "part": "narration", "text": pc["text"], "duration": pm["duration"]})
                cues.append({"seg": len(segs) - 1, "part": "narration", "at": round(at, 3), "end": round(at + pm["duration"], 3)})
                cur = at + pm["duration"] + GAP
            timeline.append({"kind": "narrate", "verses": [vk], "start": round(t0, 3), "end": round(cur - GAP, 3)})
        else:
            ch, rng = item["recite"].split(":")
            a, b = (int(x) for x in (rng.split("-") + [rng])[:2])
            keys = [f"{ch}:{v}" for v in range(a, b + 1)]
            if f"{ch}:{a - 1}" in JOINED_AFTER or keys[-1] in JOINED_AFTER:
                raise SystemExit(f"{item['recite']}: starts or ends at a JOINED boundary - extend the range")
            passage = passage_of(story, keys[0])
            if passage_of(story, keys[-1]) != passage:
                raise SystemExit(f"{item['recite']}: crosses two passages")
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
                              "words": [{"text": vv["words"][sg[0] - 1]["text"], "s": round(t0 + sg[1] - s0, 3), "e": round(t0 + sg[2] - s0, 3)}
                                        for sg in vv["segments"]]})
            segs.append({"wav": str(wav), "part": "recitation", "text": item["recite"], "duration": dur})
            cues.append({"seg": len(segs) - 1, "part": "recitation", "at": round(t0, 3), "end": round(t0 + dur, 3)})
            timeline.append({"kind": "recite", "verses": keys, "start": round(t0, 3), "end": round(t0 + dur, 3)})
            cur = t0 + dur + GAP
    end_story = cur - GAP + TAIL
    dur = round(end_story + OUTRO_S, 2)
    dump_vo = {"engine": f"ElevenLabs eleven_multilingual_v2, voice {story['voice']} + recitation ad-Dussary (Quran Foundation)",
               "segments": segs, "flagged": [k for k in meta.get("flagged", [])]}
    SB.dump(vdir / "vo.json", dump_vo)
    allv = sorted({int(v.split(":")[1]) for x in timeline for v in x["verses"]})
    rd = {"kind": "parable", "id": f"{story['id']}_p{n}", "fps": 30, "W": 1080, "H": 1920, "duration": dur,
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


def chrome_env():
    return {**os.environ, "CHROME_PATH": os.environ.get("CHROME_PATH", "/usr/bin/google-chrome")}


def cmd_sheet(story, n):
    d = (ROOT / "data" / "story_movie" / f"{story['id']}_p{n}").relative_to(ROOT).as_posix()
    rd = SB.load(ROOT / d / "render_data.json")
    out = f"out/wip/{story['id']}_p{n}_sheet.png"
    (ROOT / "out" / "wip").mkdir(parents=True, exist_ok=True)
    print(run(["node", "renderer/render.mjs", "sheet", "--page", "parable.html", "--data", f"{d}/render_data.json", "--from", "0.2",
               "--to", str(rd["duration"] - 0.3), "--n", "16", "--cols", "4", "--out", out], "sheet", env=chrome_env()).strip())


def cmd_render(story, n):
    d = (ROOT / "data" / "story_movie" / f"{story['id']}_p{n}").relative_to(ROOT).as_posix()
    out = ROOT / "out" / "story_movie" / story["id"] / f"{story['id']}_part{n}.mp4"
    out.parent.mkdir(parents=True, exist_ok=True)
    print(run(["node", "renderer/tests/motion_check.mjs", "--page", "parable.html", "--data", f"{d}/render_data.json"], "motion check", env=chrome_env()).strip().splitlines()[-1])
    run(["node", "renderer/render.mjs", "video", "--page", "parable.html", "--data", f"{d}/render_data.json", "--crf", "18",
         "--out", out.relative_to(ROOT).as_posix()], "render", env=chrome_env())
    run(["ffmpeg", "-v", "error", "-y", "-i", out, "-frames:v", "1", "-q:v", "2", out.with_name(out.stem + "_cover.jpg")], "cover")
    print(f"rendered {out.relative_to(ROOT)}")


def cmd_long(story, _n=None):
    """All parts in a row: every part keeps its own title over the film; only the last part keeps its end card."""
    out = ROOT / "out" / "story_movie" / story["id"]
    parts = sorted(p["n"] for p in story["movie"]["parts"])
    ins, fc = [], []
    for i, n in enumerate(parts):
        rd = SB.load(ROOT / "data" / "story_movie" / f"{story['id']}_p{n}" / "render_data.json")
        cut = None if n == parts[-1] else rd["story"]["story_end"] + 0.3
        ins += (["-to", f"{cut:.2f}"] if cut else []) + ["-i", out / f"{story['id']}_part{n}.mp4"]
        fc.append(f"[{i}:v]fps=30,scale=1080:1920,setsar=1[v{i}];[{i}:a]aresample=48000,aformat=channel_layouts=stereo[a{i}]")
    fc.append("".join(f"[v{i}][a{i}]" for i in range(len(parts))) + f"concat=n={len(parts)}:v=1:a=1[v][a]")
    long = out / f"{story['id']}_long.mp4"
    run(["ffmpeg", "-v", "error", "-y", *ins, "-filter_complex", ";".join(fc), "-map", "[v]", "-map", "[a]", "-c:v", "libx264",
         "-preset", "medium", "-crf", "19", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", long], "long version")
    print(f"long: {SB.probe_dur(long):.1f} s -> {long.relative_to(ROOT)}")


def cmd_publish(story, _n=None):
    SB.cmd_publish(story, upload="--upload" in sys.argv, out=ROOT / "out" / "story_movie" / story["id"], movie=True)


if __name__ == "__main__":
    cmd, path = sys.argv[1], sys.argv[2]
    n = int(sys.argv[3]) if len(sys.argv) > 3 and sys.argv[3].isdigit() else None
    st = SB.resolve(SB.load(path))
    {"prepare": cmd_prepare, "render": cmd_render, "sheet": cmd_sheet, "long": cmd_long, "publish": cmd_publish}[cmd](st, n)
