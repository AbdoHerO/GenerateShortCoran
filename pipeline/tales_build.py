"""Build the films of a true story: gate -> voice + render data -> video (renderer/tales_render.mjs) -> cover, preview,
contact sheet, review sheet PDF, release.json.

  tales_build.py <story> [--only wide|reel] [--lanes 2] [--sheet]     -> out/tales/<story>w/ (16:9) and out/tales/<story>r/ (9:16)

--sheet stops before the video: render data, cover and contact sheet only (a look at the film in about a minute).
A build that was cut off continues where it stopped: finished 10 s chunks are kept and named after what they show.
Drawn, branded and encoded once: watermark and end card are part of the render (no second encode as in podcast_brand.py).
Nothing here is committed: out/ is git-ignored.
"""
import datetime, json, math, os, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "pipeline"))
import brand_reel as BR  # noqa: E402  (brand constants and the watermark picture)
import podcast_build as PB  # noqa: E402  (loudness, review sheet, hashing)
import podcast_common as PC  # noqa: E402
import tales_common as T  # noqa: E402
import tales_sound as S  # noqa: E402

OUT = ROOT / "out" / "tales"
CARD_S = {"wide": 5.4, "reel": 3.6}               # YouTube lets end-screen elements cover the last 5 s of a desktop film
JOIN = 0.012                                      # s: fade on both sides of a cut in the voice, so that no cut clicks
ENV = {**os.environ, "CHROME_PATH": os.environ.get("CHROME_PATH", "/opt/pw-browsers/chromium")}


def voice(project, clip, sb, fmt, out):
    """The sheikh's voice for this film: the kept parts of the recording joined, the cover's second before it."""
    parts, m = T.kept(clip), T.reel_map(sb, T.duration(clip)) if fmt == "reel" else None
    if m:                                          # reel parts are in story time: back to the recording
        src = []
        for _, s0, ln in m:
            o = 0.0
            for a, b in parts:
                x0, x1 = max(s0, o), min(s0 + ln, o + b - a)
                if x1 - x0 > 0.01:
                    src.append([a + x0 - o, a + x1 - o])
                o += b - a
        parts = src
    f, lab = [], []
    for i, (a, b) in enumerate(parts):
        d = b - a
        f.append(f"[0:a]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,"
                 f"afade=t=in:d={0.04 if i == 0 else JOIN},afade=t=out:st={d - (0.12 if i == len(parts) - 1 else JOIN):.3f}:d={0.12 if i == len(parts) - 1 else JOIN}[p{i}]")
        lab.append(f"[p{i}]")
    ms = int(T.COVER * 1000)
    f.append(f"{''.join(lab)}concat=n={len(parts)}:v=0:a=1,adelay={ms}|{ms},apad=pad_dur={T.TAIL}[v]")
    raw, wav = out / "audio_raw.wav", out / "audio.wav"
    PB.run(["ffmpeg", "-v", "error", "-y", "-i", ROOT / PC.source(project)["audio"]["path"], "-filter_complex", ";".join(f), "-map", "[v]", "-ac", "2", "-ar", "48000", raw], "voice")
    af = PB.loud_filter(raw, -15.5 if sb.get("sound") else PB.LOUD_MIN)          # the horror films stand side by side on the channel: all at -14
    if af:
        PB.run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-af", af, "-ac", "2", "-ar", "48000", wav], "loudness")
        raw.unlink()
    else:
        raw.replace(wav)
    if sb.get("sound") and fmt == "wide":            # long horror films: a quiet synthesised bed and events under the voice (tales_sound.py)
        wav.replace(raw)
        print("  sound", S.mix(raw, sb["sound"], T.COVER, wav), flush=True)
        raw.unlink()


def render_data(project, clip, sb, fmt, out):
    dur, src = T.duration(clip), PC.source(project)
    ws, name = T.words(project, clip, sb)
    if name != "pass2":
        raise SystemExit(f"FAILED: no pass-2 words for {clip['id']} (podcast_transcribe.py {project} --clip {clip['id']})")
    R = sb.get("reel", {}) if fmt == "reel" else {}
    m, film = (T.reel_map(sb, dur), T.reel_length(sb, dur)) if fmt == "reel" else (None, dur)
    wide = fmt == "wide"
    rd = {"kind": "podcast", "id": clip["id"] + ("w" if wide else "r"), "style": sb["style"], "fps": 24, "W": 1920 if wide else 1080, "H": 1080 if wide else 1920,
          "thumb_at": R.get("thumb_at", PB.thumb_time(sb, dur)), "cover": T.COVER, "clip_duration": dur, "duration": round(T.COVER + film + T.TAIL, 3),
          "title": R.get("title", sb["title"]), "series": clip.get("series", src["series"]), "credit": clip.get("credit", src["credit"]), "emphasis": sb.get("emphasis", []),
          "cast": sb["cast"], "scenes": sb["scenes"], "words": ws, "audio": {"file": "audio.wav"},
          "brand": {"mark": BR.watermark(ROOT / "out" / "brand" / f"watermark_v{BR.BRAND['version']}.png").relative_to(ROOT).as_posix()},
          "source": {"project": project, "clip": clip["id"], "start": clip["start"], "end": clip["end"], "words": name}}
    if wide:
        rd["format"] = "wide"
    if m:
        rd["map"] = m
    T.break_lines(ws, wide, [x for part in (R.get("keep") or [] if m else []) for x in part])
    T.on_voice(project, clip, ws, [[s0, s0 + ln] for _, s0, ln in m or []])          # after the breaks: they were read and approved
    if m:
        rd["words"] = T.reel_words(ws, sb)
        rd["scenes"] = T.reel_scenes(sb)
    card = {"kind": "brand_card", "fps": 24, "duration": CARD_S[fmt], "title_ar": rd["title"], "title_en": "", **({"format": "wide"} if wide else {}),
            **{k: BR.BRAND[k] for k in ("handle", "brand_ar", "brand_en", "follow_ar", "follow_en")}}
    (out / "card.json").write_text(json.dumps(card, ensure_ascii=False), encoding="utf-8")
    rd["card"] = {"data": (out / "card.json").relative_to(ROOT).as_posix(), "duration": CARD_S[fmt]}
    (out / "render_data.json").write_text(json.dumps(rd, ensure_ascii=False, indent=1), encoding="utf-8")
    return rd


def film_words(rd):
    """The caption words of this film with their times in the film (a reel cut from the story keeps only some of them)."""
    if "map" not in rd:
        return rd["words"]
    return [{**w, "s": round(o + w["s"] - s0, 2), "e": round(o + w["e"] - s0, 2)} for o, s0, ln in rd["map"] for w in rd["words"] if s0 - 0.001 <= w["s"] < s0 + ln - 0.04]


def film_times(rd, n):
    return [round(rd["cover"] + (rd["duration"] - rd["cover"] - 0.4) * (i + 0.5) / n, 2) for i in range(n)]


def close(sid, fmt, clip, sb, rd, out, sb_sha, eng):
    """What follows the drawing: cover, preview, review sheet and release.json."""
    PB.run(["ffmpeg", "-v", "error", "-y", "-ss", "0.5", "-i", out / "video.mp4", "-frames:v", "1", "-q:v", "2", out / "cover.jpg"], "cover")
    PB.run(["ffmpeg", "-v", "error", "-y", "-i", out / "video.mp4", "-vf", "scale=1280:720" if fmt == "wide" else "scale=720:1280", "-c:v", "libx264", "-crf", "28", "-preset", "veryfast",
            "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", out / "preview.mp4"], "preview")
    PB.review_pdf({**rd, "words": film_words(rd)}, clip, sb, out)
    dur = float(PB.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", out / "video.mp4"], "duration").strip())
    rel = {"id": rd["id"], "story": sid, "format": fmt, "title": rd["title"], "style": rd["style"], "duration": round(dur, 2), "built": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds"),
           "video": "video.mp4", "video_sha256": PB.sha256(out / "video.mp4"), "preview": "preview.mp4", "cover": "cover.jpg", "review": "review_sheet.pdf",
           "storyboard_sha256": sb_sha, "engine_sha256": eng,
           "brand": {"version": BR.BRAND["version"], "handle": BR.BRAND["handle"], "end_card_s": CARD_S[fmt]}}
    (out / "release.json").write_text(json.dumps(rel, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"BUILD OK {rd['id']} -> {out.relative_to(ROOT)} ({dur:.1f} s)", flush=True)


def finish(sid, fmt):
    """The film is drawn and only the last steps failed: do them without drawing again. The storyboard must be older than the drawing."""
    project, clip = T.story(sid)
    f, out = ROOT / "podcast" / project / "storyboard" / f"{sid}.json", OUT / (sid + ("w" if fmt == "wide" else "r"))
    if f.stat().st_mtime > (out / "render_data.json").stat().st_mtime:
        raise SystemExit(f"FAILED: {sid}: the storyboard is newer than the drawing: build it again")
    close(sid, fmt, clip, T.board(project, sid), json.loads((out / "render_data.json").read_text(encoding="utf-8")), out, PB.sha256(f), "closed later")


def build(sid, fmt, lanes, sheet_only):
    project, clip = T.story(sid)
    sb_sha = PB.sha256(ROOT / "podcast" / project / "storyboard" / f"{sid}.json")    # taken first: a storyboard edited while this film renders must build again
    sb = T.board(project, sid)
    out = OUT / (sid + ("w" if fmt == "wide" else "r"))
    out.mkdir(parents=True, exist_ok=True)
    rd = render_data(project, clip, sb, fmt, out)
    data, node = (out / "render_data.json").relative_to(ROOT), ["node", ROOT / "renderer" / "tales_render.mjs"]
    n = max(12, math.ceil(rd["duration"] / 6 / 3) * 3) if fmt == "wide" else max(12, math.ceil(rd["duration"] / 6 / 6) * 6)
    PB.run(node + ["sheet", "--data", data, "--t", ",".join(map(str, [0.5] + film_times(rd, n - 1))), "--out", out / "sheet.jpg"], "contact sheet", env=ENV)
    if sheet_only:
        print(f"SHEET OK {rd['id']} -> {(out / 'sheet.jpg').relative_to(ROOT)}"); return
    voice(project, clip, sb, fmt, out)
    eng = PC.engine_sha(sb["style"])               # taken before rendering
    p = subprocess.Popen([str(c) for c in node + ["video", "--data", data, "--out", out / "video.mp4", "--lanes", str(lanes), "--crf", "19" if fmt == "wide" else "20", "--prune"]],
                         cwd=ROOT, env=ENV, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    tail = []
    for ln in p.stdout:
        tail = (tail + [ln])[-12:]
        print(f"  {rd['id']} {ln.rstrip()}", flush=True)
    if p.wait():
        raise SystemExit(f"FAILED at render {rd['id']}:\n{''.join(tail)}")
    close(sid, fmt, clip, sb, rd, out, sb_sha, eng)


def main():
    sid, only = sys.argv[1], sys.argv[sys.argv.index("--only") + 1] if "--only" in sys.argv else None
    lanes = int(sys.argv[sys.argv.index("--lanes") + 1]) if "--lanes" in sys.argv else 1
    gate = subprocess.run([sys.executable, "-I", "-X", "utf8", str(ROOT / "pipeline" / "tales_verify.py"), sid], cwd=ROOT, capture_output=True, text=True, encoding="utf-8").stdout
    if "PASSED" not in gate:
        raise SystemExit("FAILED at gate:\n" + gate)
    for fmt in [only] if only else ["reel", "wide"]:
        if "--finish" in sys.argv:
            finish(sid, fmt)
            continue
        build(sid, fmt, lanes, "--sheet" in sys.argv)


if __name__ == "__main__":
    main()
