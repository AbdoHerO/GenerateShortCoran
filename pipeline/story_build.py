"""Prophet story reels (owner request 2026-12-22; pilot: Musa and al-Khidr, Al-Kahf 18:60-82).

A story is told in parts. Each part plays, for every Quran passage it covers:
  1. the NARRATION: an AI voice (ElevenLabs) reads verbatim slices of the Al-Muyassar tafsir of the passage's verses,
     over the passage's own reviewed scenes (renderer narration mode: the scenes run on the narrator's timeline, the
     narrator's line replaces the verse card, its source is named under it);
  2. the RECITATION: the passage's Quran reel (ad-Dussary), exactly as built by produce.py, without its cover.
Each part opens on a designed cover and ends on the brand end card; the long version is all parts in a row.

Accuracy rules enforced here:
  - every narration piece is an exact substring of the Al-Muyassar text of its verse (data/<passage>/source.json);
  - no piece holds 4 or more consecutive words of any verse of the story (the AI voice never reads the Quran);
  - every voiced piece is heard back by speech recognition; low matches are listed in the voice report.

  python pipeline/story_build.py check    pipeline/story/<id>.json
  python pipeline/story_build.py voice    pipeline/story/<id>.json      (ELEVENLABS_API_KEY, ASR_PY = a faster-whisper python)
  python pipeline/story_build.py prepare  pipeline/story/<id>.json
  python pipeline/story_build.py render   pipeline/story/<id>.json
  python pipeline/story_build.py assemble pipeline/story/<id>.json      -> out/story/<id>/part_N.mp4, <id>_long.mp4
"""
import difflib
import json
import os
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "pipeline"))
from verify import skel  # noqa: E402
from parable_prepare import find_span  # noqa: E402  (plain-letter keys, tolerant to diacritics)

TAFSIR = "16"                      # Al-Muyassar
MAX_RUN = 4                        # consecutive Quran words a narration piece may never contain
GAP, LEAD, SKIP_S = 0.5, 0.15, 1.4  # pause between pieces, scene lead-in, time given to a verse left to the recitation
COVER_S = 1.0
AR_DIGITS = str.maketrans("0123456789", "٠١٢٣٤٥٦٧٨٩")


def load(p):
    return json.loads(Path(p).read_text(encoding="utf-8"))


def dump(p, d):
    Path(p).parent.mkdir(parents=True, exist_ok=True)
    Path(p).write_text(json.dumps(d, ensure_ascii=False, indent=1), encoding="utf-8")


def run(cmd, what, quiet=True):
    r = subprocess.run([str(c) for c in cmd], cwd=ROOT, capture_output=quiet, text=True, encoding="utf-8")
    if r.returncode:
        raise SystemExit(f"FAILED at {what}:\n{(r.stdout or '')[-1500:]}\n{(r.stderr or '')[-1500:]}")
    return r.stdout


def plain(s):
    return re.sub(r"<[^>]+>", "", s or "")


def source_of(passage):
    return load(ROOT / "data" / passage / "source.json")


def tafsir_text(src, vkey):
    t = src["tafsirs"][TAFSIR][vkey]
    return plain(t["text"] if isinstance(t, dict) else t)


def verse_words(src):
    out = {}
    for v in src["verses"]:
        toks = []
        for w in v["words"]:
            if w.get("char_type_name", "word") == "word":
                toks += skel(w.get("text_uthmani") or w.get("text") or "")
        out[v["verse_key"]] = toks
    return out


def runs(text, verse_toks, n=MAX_RUN):
    """Every stretch of >= n consecutive words shared with a verse (letters-only skeletons)."""
    words = re.findall(r"[\u0600-\u06FF]+", text)
    ts = [(skel(w) or [""])[0] for w in words]
    hits = []
    for vt in verse_toks:
        for i in range(len(ts)):
            for j in range(len(vt)):
                k = 0
                while i + k < len(ts) and j + k < len(vt) and ts[i + k] and ts[i + k] == vt[j + k]:
                    k += 1
                if k >= n:
                    hits.append(" ".join(words[i:i + k]))
    return hits


def resolve(story):
    """Cut every narration piece from the API text: «from» and «to» are plain-letter search keys (inclusive);
    no key means the start or the end of the verse's Al-Muyassar text. Nothing religious is typed in the script."""
    for part in story["parts"]:
        srcs = {v["verse_key"]: source_of(p) for p in part["passages"] for v in source_of(p)["verses"]}
        for piece in part["narration"]:
            full = tafsir_text(srcs[piece["verse"]], piece["verse"])
            a = find_span(full, piece["from"])[0] if piece.get("from") else 0
            b = find_span(full[a:], piece["to"])[1] + a if piece.get("to") else len(full)
            piece["text"] = full[a:b].strip()
    return story


def segments(story):
    """Per part: one narration + one recitation segment per passage."""
    out = []
    for part in story["parts"]:
        for k, passage in enumerate(part["passages"]):
            vkeys = [v["verse_key"] for v in source_of(passage)["verses"]]
            out.append({"part": part, "k": k, "passage": passage, "seg": f"p{part['n']}_{k + 1}",
                        "pieces": [p for p in part["narration"] if p["verse"] in vkeys]})
    return out


# ---------------------------------------------------------------- check
def cmd_check(story):
    all_toks = {}
    for part in story["parts"]:
        for passage in part["passages"]:
            all_toks.update(verse_words(source_of(passage)))
    bad = 0
    for part in story["parts"]:
        srcs = {v["verse_key"]: source_of(p) for p in part["passages"] for v in source_of(p)["verses"]}
        for i, piece in enumerate(part["narration"]):
            full = tafsir_text(srcs[piece["verse"]], piece["verse"])
            if piece["text"] not in full:
                bad += 1; print(f"  FAIL part {part['n']} piece {i + 1} ({piece['verse']}): not a verbatim slice of Al-Muyassar")
            hits = runs(piece["text"], all_toks.values())
            if hits:
                bad += 1; print(f"  FAIL part {part['n']} piece {i + 1} ({piece['verse']}): Quran wording {sorted(set(hits))}")
            if re.search(r"[{}﴿﴾]", piece["text"]):
                bad += 1; print(f"  FAIL part {part['n']} piece {i + 1}: a quotation mark of the Quran")
    print("PASSED" if not bad else f"FAILED ({bad})")
    return not bad


# ---------------------------------------------------------------- voice
ASR_WORKER = r'''
import json, sys, subprocess, numpy as np
from faster_whisper import WhisperModel
m = WhisperModel("small", device="cpu", compute_type="int8")
items = json.load(open(sys.argv[1]))
out = []
for it in items:
    a = np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",it["wav"],"-ac","1","-ar","16000","-f","f32le","-"],capture_output=True).stdout, np.float32)
    a = np.concatenate([np.zeros(8000, np.float32), a, np.zeros(8000, np.float32)])
    seg, _ = m.transcribe(a, language="ar", vad_filter=False, beam_size=5)
    out.append({"wav": it["wav"], "heard": "".join(s.text for s in seg).strip()})
json.dump(out, open(sys.argv[2], "w"), ensure_ascii=False)
'''


def match(a, b):
    x, y = sum((skel(w) for w in a.split()), []), sum((skel(w) for w in b.split()), [])
    return round(difflib.SequenceMatcher(None, x, y).ratio(), 3)


def cmd_voice(story):
    import vo                                                    # ElevenLabs helper and the owner's voice pool
    vdir = ROOT / "data" / "story" / story["id"] / "vo"
    vdir.mkdir(parents=True, exist_ok=True)
    meta_p = vdir / "vo.json"
    meta = load(meta_p) if meta_p.exists() else {"voice": story["voice"], "pieces": {}}
    asr_py = os.environ.get("ASR_PY")
    if not asr_py:
        raise SystemExit("set ASR_PY to a python with faster-whisper")
    todo = []
    for part in story["parts"]:
        for i, piece in enumerate(part["narration"]):
            key = f"p{part['n']}_{i + 1:02d}"
            old = meta["pieces"].get(key)
            if old and old["text"] == piece["text"] and (vdir / old["wav"]).exists() and old.get("match", 0) >= 0.85:
                continue
            todo.append((key, piece["text"]))
    for attempt, seed in enumerate((11, 202, 303)):
        if not todo:
            break
        items = [{"text": t, "seed": seed, "wav": str(vdir / f"{k}_s{seed}.wav")} for k, t in todo]
        vo.run_tts_eleven(items, vo.EL_VOICES[story["voice"]], vdir)
        job, res, w = vdir / "_asr_job.json", vdir / "_asr_res.json", vdir / "_asr_worker.py"
        dump(job, [{"wav": it["wav"]} for it in items]); w.write_text(ASR_WORKER, encoding="utf-8")
        run([asr_py, "-I", w, job, res], "speech recognition")
        heard = {x["wav"]: x["heard"] for x in load(res)}
        left = []
        for (k, t), it in zip(todo, items):
            m = match(t, heard[it["wav"]])
            best = meta["pieces"].get(k)
            if not best or best["text"] != t or m > best.get("match", 0):
                meta["pieces"][k] = {"text": t, "wav": Path(it["wav"]).name, "heard": heard[it["wav"]], "match": m, "seed": seed,
                                     "duration": float(run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", it["wav"]], "duration"))}
            if meta["pieces"][k]["match"] < 0.85:
                left.append((k, t))
        todo = left
        dump(meta_p, meta)
    meta["flagged"] = sorted(k for k, p in meta["pieces"].items() if p["match"] < 0.85)
    dump(meta_p, meta)
    for k, p in sorted(meta["pieces"].items()):
        print(f"  {k} match {p['match']:.2f} {p['duration']:.1f}s{'  FLAG' if p['match'] < 0.85 else ''}")
    print(f"voice: {len(meta['pieces'])} pieces, flagged {meta['flagged']}")


# ---------------------------------------------------------------- prepare (narration render data)
def remap_factory(windows):
    """windows: {verse_n: (orig_start, orig_end, new_start, new_end)} -> f(orig_time, verse_n)"""
    def f(t, n):
        os_, oe, ns, ne = windows[n]
        if oe <= os_:
            return ns
        return round(ns + (min(max(t, os_), oe) - os_) * (ne - ns) / (oe - os_), 3)
    return f


def cmd_prepare(story):
    meta = load(ROOT / "data" / "story" / story["id"] / "vo" / "vo.json")
    nparts = len(story["parts"])
    for sg in segments(story):
        part, passage = sg["part"], sg["passage"]
        rd = load(ROOT / "data" / passage / "render_data.json")
        keys = {id(p): f"p{part['n']}_{part['narration'].index(p) + 1:02d}" for p in sg["pieces"]}
        first = sg["k"] == 0
        cur = COVER_S + 0.7 if first else 0.6
        windows, narr = {}, []
        for v in rd["verses"]:
            mine = [p for p in sg["pieces"] if p["verse"] == f"{rd['surah']['number']}:{v['n']}"]
            os_, oe = v["segments"][0][1], v["segments"][-1][2]
            if not mine:
                windows[v["n"]] = (os_, oe, cur, cur + SKIP_S); cur += SKIP_S + 0.2
                continue
            ws = cur
            for p in mine:
                pm = meta["pieces"][keys[id(p)]]
                narr.append({"start": round(cur + LEAD, 3), "end": round(cur + LEAD + pm["duration"], 3), "text": p["text"],
                             "source": story["narration_source"], "verse": p["verse"], "wav": pm["wav"]})
                cur += LEAD + pm["duration"] + GAP
            windows[v["n"]] = (os_, oe, ws, cur - GAP)
        dur = round(cur + 0.4, 2)
        f = remap_factory(windows)
        for v in rd["verses"]:
            v["segments"] = [[s[0], f(s[1], v["n"]), f(s[2], v["n"])] for s in v["segments"]]
            for k in ("start", "first_word", "last_word", "end"):
                if k in v:
                    v[k] = f(v[k], v["n"])
            v["glosses"] = []
        for i, c in enumerate(rd["chapters"]):
            c["start"] = 0.0 if i == 0 else windows[c["verses"][0]][2] - 0.25
        for i, c in enumerate(rd["chapters"]):
            c["end"] = rd["chapters"][i + 1]["start"] if i + 1 < len(rd["chapters"]) else dur
        all_v = [n for p in part["passages"] for n in (vv["verse_number"] for vv in source_of(p)["verses"])]
        if first:
            ct = rd["cover"]["t"]
            vn = next((v["n"] for v in reversed(rd["verses"]) if windows[v["n"]][0] <= ct), rd["verses"][0]["n"])
            rd["cover"] = {"dur": COVER_S, "t": f(ct, vn),
                           "series_ar": f"{story['story_ar']} · الجزء {str(part['n']).translate(AR_DIGITS)} من {str(nparts).translate(AR_DIGITS)}",
                           "series_en": f"{story['series_en']} · part {part['n']}/{nparts}",
                           "title_ar": part["title_ar"], "title_en": part["title_en"]}
            rd["surah"].update({"from": min(all_v), "to": max(all_v), "from_ar": str(min(all_v)).translate(AR_DIGITS),
                                "to_ar": str(max(all_v)).translate(AR_DIGITS)})
        else:
            rd["cover"] = None
        rd.update(duration=dur, intro=COVER_S if first else 0.0, outro_start=dur + 10, narration=narr,
                  audio={"file": "audio_master.wav", "slice_start": 0, "slice_end": dur},
                  story={"id": story["id"], "part": part["n"], "segment": sg["seg"], "passage": passage})
        out = ROOT / "data" / "story" / story["id"] / sg["seg"]
        dump(out / "render_data.json", rd)
        # the narration track: each voiced piece at its time on silence, loudness like the recitation (-14 LUFS)
        vdir = ROOT / "data" / "story" / story["id"] / "vo"
        ins = ["-f", "lavfi", "-t", str(dur), "-i", "anullsrc=r=48000:cl=mono"]
        fl = []
        for i, n in enumerate(narr, 1):
            ins += ["-i", vdir / n["wav"]]
            fl.append(f"[{i}:a]aresample=48000,aformat=channel_layouts=mono,adelay={int(n['start'] * 1000)}:all=1[a{i}]")
        mix = "".join(f"[a{i}]" for i in range(1, len(narr) + 1))
        fc = ";".join(fl) + f";[0:a]{mix}amix=inputs={len(narr) + 1}:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11[out]"
        run(["ffmpeg", "-v", "error", "-y", *ins, "-filter_complex", fc, "-map", "[out]", "-ar", "48000", out / "audio_master.wav"], "narration audio")
        print(f"  {sg['seg']} ({passage}): {dur:.1f} s, {len(narr)} narration pieces")


# ---------------------------------------------------------------- render
def cmd_render(story):
    chrome = {**os.environ, "CHROME_PATH": os.environ.get("CHROME_PATH", "/usr/bin/google-chrome")}
    for sg in segments(story):
        d = (ROOT / "data" / "story" / story["id"] / sg["seg"]).relative_to(ROOT).as_posix()
        out = ROOT / "out" / "story" / story["id"] / f"{sg['seg']}_narration.mp4"
        if out.exists() and out.stat().st_mtime > (ROOT / d / "render_data.json").stat().st_mtime:
            print(f"  {sg['seg']}: already rendered"); continue
        r = subprocess.run(["node", "renderer/tests/motion_check.mjs", "--data", f"{d}/render_data.json"], cwd=ROOT,
                           capture_output=True, text=True, env=chrome)
        print(f"  {sg['seg']}: {(r.stdout or r.stderr).strip().splitlines()[-1] if (r.stdout or r.stderr).strip() else 'motion check ?'}")
        subprocess.run(["node", "renderer/render.mjs", "video", "--data", f"{d}/render_data.json", "--crf", "17",
                        "--out", out.relative_to(ROOT).as_posix()], cwd=ROOT, env=chrome, check=True,
                       stdout=subprocess.DEVNULL)
        print(f"  {sg['seg']}: rendered")


# ---------------------------------------------------------------- assemble
def probe_dur(p):
    return float(run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p], "duration").strip())


def cmd_assemble(story):
    import brand_reel
    out = ROOT / "out" / "story" / story["id"]
    nparts = len(story["parts"])
    wm = brand_reel.watermark(ROOT / "out" / "brand" / f"watermark_v{brand_reel.BRAND['version']}.png")
    parts = []
    for part in story["parts"]:
        pieces = []
        for sg in [s for s in segments(story) if s["part"] is part]:
            pieces.append((out / f"{sg['seg']}_narration.mp4", 0.0, None))
            rel = load(ROOT / "out" / sg["passage"] / "release.json")
            rd = load(ROOT / "data" / sg["passage"] / "render_data.json")
            rec = ROOT / "out" / sg["passage"] / rel["files"]["video"]
            last = sg["passage"] == part["passages"][-1]
            # the recitation without its cover; the Quran reel's credits stay only at the end of the part
            pieces.append((rec, rd["cover"]["dur"] + 0.5, None if last else rd["outro_start"] + 0.2))
        card = brand_reel.end_card({"title_ar": part["title_ar"],
                                    "title_en": f"{story['story_en']} · part {part['n']}/{nparts}"}, out / f"card_p{part['n']}")
        ins, fc, k = [], [], 0
        for src, a, b in pieces:
            ins += (["-ss", str(a)] if a else []) + (["-to", str(b)] if b else []) + ["-i", src]
        ins += ["-i", wm, "-i", card]
        n = len(pieces)
        for i in range(n):
            fc.append(f"[{i}:v]fps=30,scale=1080:1920,setsar=1[v{i}];[{i}:a]aresample=48000,aformat=channel_layouts=stereo[a{i}]")
        cat = "".join(f"[v{i}][a{i}]" for i in range(n))
        fc.append(f"{cat}concat=n={n}:v=1:a=1[vb][ab]")
        fc.append(f"[vb][{n}:v]overlay=(W-w)/2:H-h-70:format=auto[vw]")
        fc.append(f"[{n + 1}:v]fps=30,scale=1080:1920,setsar=1[vc];[{n + 1}:a]aresample=48000,aformat=channel_layouts=stereo[ac]")
        fc.append("[vw][ab][vc][ac]concat=n=2:v=1:a=1[v][a]")
        dst = out / f"{story['id']}_part{part['n']}.mp4"
        run(["ffmpeg", "-v", "error", "-y", *ins, "-filter_complex", ";".join(fc), "-map", "[v]", "-map", "[a]",
             "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k",
             "-ar", "48000", "-movflags", "+faststart", dst], f"part {part['n']}")
        run(["ffmpeg", "-v", "error", "-y", "-i", dst, "-frames:v", "1", "-q:v", "2", dst.with_name(dst.stem + "_cover.jpg")], "cover")
        parts.append(dst)
        print(f"  part {part['n']}: {probe_dur(dst):.1f} s -> {dst.relative_to(ROOT)}")
    lst = out / "concat.txt"
    lst.write_text("".join(f"file '{p.name}'\n" for p in parts), encoding="utf-8")
    long = out / f"{story['id']}_long.mp4"
    run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", "-movflags", "+faststart", long], "long version")
    print(f"  long: {probe_dur(long):.1f} s -> {long.relative_to(ROOT)}")


if __name__ == "__main__":
    cmd, path = sys.argv[1], sys.argv[2]
    st = resolve(load(path))
    {"check": lambda s: sys.exit(0 if cmd_check(s) else 1), "voice": cmd_voice, "prepare": cmd_prepare,
     "render": cmd_render, "assemble": cmd_assemble}[cmd](st)
