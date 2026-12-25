"""Build one podcast reel: gate -> render data + audio -> video -> cover.jpg -> frame sheet -> review sheet PDF -> release.json.

  podcast_build.py <clip> [--fast]      -> out/podcast/<clip>/   (project found from the clip id)

Stops at the first failure. Captions use the pass-2 words (data/podcast/<p>/clips/<clip>.words.json); if they are
missing the build stops (pass 1 is not good enough for captions). Nothing here is committed: out/ is git-ignored.
"""
import base64, datetime, hashlib, html, json, os, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PY = [str(ROOT / ".venv" / "bin" / "python"), "-I", "-X", "utf8"]
COVER, OUTRO = 1.0, 1.6
LOUD, LOUD_MIN = -14.0, -17.0          # LUFS: the target for a quiet recording; from LOUD_MIN up the sound is left as it is
sys.path.insert(0, str(ROOT / "pipeline"))
import podcast_common as PC  # noqa: E402


def run(cmd, what, env=None):
    r = subprocess.run([str(c) for c in cmd], cwd=ROOT, capture_output=True, text=True, encoding="utf-8", env=env)
    if r.returncode:
        raise SystemExit(f"FAILED at {what}:\n{(r.stdout or '')[-2500:]}\n{(r.stderr or '')[-2500:]}")
    return r.stdout


def engine_sha(style=None):
    return PC.engine_sha(style)


def sha256(p):
    h = hashlib.sha256()
    with open(p, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def thumb_time(sb, dur):
    """The cover/thumbnail moment: the storyboard's thumb_at, else the busiest scene (people and props), 2 s in."""
    if isinstance(sb.get("thumb_at"), (int, float)) and 0 <= sb["thumb_at"] < dur:
        return float(sb["thumb_at"])
    sc = sb["scenes"]
    best, bt = -1, 0.0
    for i, s in enumerate(sc):
        t0, t1 = s["at"], sc[i + 1]["at"] if i + 1 < len(sc) else dur
        visible = sum(1 for c in s.get("cast", {}).values() if not c.get("hidden"))
        score = visible * 2 + len(s.get("props", [])) + (t1 - t0) * 0.05
        if score > best:
            best, bt = score, t0 + min(2.0, (t1 - t0) / 2)
    return round(bt, 2)


def caption_words(cid, project, clip, sb):
    """The clip's pass-2 words in clip seconds; Quran quotes and no_captions ranges are marked hide."""
    wf = ROOT / "data" / "podcast" / project / "clips" / f"{cid}.words.json"
    if not wf.exists():
        raise SystemExit(f"FAILED: no pass-2 words for {cid} (run podcast_transcribe.py {project} --clip {cid})")
    W = json.loads(wf.read_text(encoding="utf-8"))
    dur = round(clip["end"] - clip["start"], 3)
    # every word heard inside the clip: a first word Whisper times at 0.0 belongs to the clip (dropping it once lost a
    # negation from the captions), so keep any word that ends after the clip starts and starts before it ends
    words = [{"w": w["w"], "s": round(max(0.0, w["s"] - clip["start"]), 2), "e": round(w["e"] - clip["start"], 2)}
             for s in W["segments"] for w in s["words"] if w["e"] - clip["start"] > 0.08 and w["s"] - clip["start"] < dur - 0.05]
    # Quran quotes in the guest's speech: the voice stays, the caption is hidden (never type Quran text on screen),
    # plus any hand-marked no_captions ranges (hadith quotes) from the storyboard
    qm = PC.quran_mask([w["w"] for w in words])
    # a word speech recognition misspelt (same word, one or two letters): {"heard form": "right spelling"}, gate-checked,
    # listed on the review sheet. Never used to change what the guest says.
    fix = sb.get("caption_fix", {})
    for w in words:
        k = w["w"].strip(".،؟?! ")
        if k in fix:
            w["asr"], w["w"] = w["w"], w["w"].replace(k, fix[k])
    nc = sb.get("no_captions", [])
    for w, q in zip(words, qm):
        if q or any(a <= w["s"] <= b for a, b in nc):
            w["hide"] = True
    return words


def loudness(path, af="anull"):
    """Integrated loudness (LUFS) of an audio or video file after the filter chain `af`."""
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(path), "-map", "0:a", "-af", f"{af},ebur128", "-f", "null", "-"], capture_output=True, text=True)
    v = [ln.split()[1] for ln in r.stderr.splitlines() if ln.strip().startswith("I:")]
    return float(v[-1])


def loud_filter(path, enough=LOUD_MIN):
    """A quiet recording is lifted to -14 LUFS (what the platforms play) with a peak limiter; a clip that is already loud
    enough is left exactly as it is (None)."""
    now = loudness(path)
    if now >= enough:
        return None
    gain, lim = LOUD - now, "alimiter=limit=0.82:attack=5:release=90:level=disabled"
    for _ in range(3):                                   # the limiter takes a little back: correct the gain
        af = f"volume={gain:.2f}dB,{lim}"
        got = loudness(path, af)
        if abs(got - LOUD) < 0.4:
            break
        gain += LOUD - got
    print(f"  sound: {now:.1f} -> {got:.1f} LUFS (gain {gain:.1f} dB, limited)", flush=True)
    return af


def prepare(cid, project):
    plan = json.loads((ROOT / "podcast" / project / "clips.json").read_text(encoding="utf-8"))
    clip = next(c for c in plan["clips"] if c["id"] == cid)
    src = json.loads((ROOT / "podcast" / project / "source.json").read_text(encoding="utf-8"))
    sb = json.loads((ROOT / "podcast" / project / "storyboard" / f"{cid}.json").read_text(encoding="utf-8"))
    words = caption_words(cid, project, clip, sb)
    dur = round(clip["end"] - clip["start"], 3)
    cine = sb["style"] in PC.CINE
    OUTRO = 0.25 if cine else globals()["OUTRO"]       # the brand card replaces the outro: cinematic reels do not render one
    out = ROOT / "out" / "podcast" / cid
    out.mkdir(parents=True, exist_ok=True)
    run(["ffmpeg", "-v", "error", "-y", "-ss", f"{clip['start']:.3f}", "-t", f"{dur:.3f}", "-i", ROOT / src["audio"]["path"], "-map", "0:a",
         "-af", f"afade=t=in:d=0.04,afade=t=out:st={dur - 0.12:.3f}:d=0.12,adelay={int(COVER * 1000)}|{int(COVER * 1000)},apad=pad_dur={OUTRO}",
         "-ac", "2", "-ar", "48000", out / "audio.wav"], "audio")
    af = loud_filter(out / "audio.wav")
    if af:
        (out / "audio.wav").rename(out / "audio_raw.wav")
        run(["ffmpeg", "-v", "error", "-y", "-i", out / "audio_raw.wav", "-af", af, "-ac", "2", "-ar", "48000", out / "audio.wav"], "loudness")
        (out / "audio_raw.wav").unlink()
    rd = {"kind": "podcast", "id": cid, "style": sb["style"], "fps": 24 if cine else 30, "W": 1080, "H": 1920, "thumb_at": thumb_time(sb, dur),
          "cover": COVER, "clip_duration": dur, "duration": round(COVER + dur + OUTRO, 3),
          "title": sb["title"], "series": PC.source(project)["series"], "credit": PC.source(project)["credit"], "emphasis": sb.get("emphasis", []),
          "cast": sb["cast"], "scenes": sb["scenes"], "words": words, "audio": {"file": "audio.wav"},
          "source": {"project": project, "clip": cid, "start": clip["start"], "end": clip["end"], "words": "pass2"}}
    (out / "render_data.json").write_text(json.dumps(rd, ensure_ascii=False, indent=1), encoding="utf-8")
    return rd, clip, out


def review_pdf(rd, clip, sb, out):
    frames = []
    n = 10
    for i in range(n):
        t = 0.5 + (rd["duration"] - 1.0) * i / (n - 1)
        fp = out / f".rv_{i}.jpg"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", str(out / "video.mp4"), "-frames:v", "1", "-vf", "scale=216:-2", "-q:v", "4", str(fp)], check=True)
        frames.append((t, base64.b64encode(fp.read_bytes()).decode()))
        fp.unlink()
    e = html.escape
    # captions grouped in lines of about 8 words with their times, for the check by ear
    lines, cur = [], []
    for w in rd["words"]:
        cur.append(w)
        if len(cur) >= 8:
            lines.append(cur); cur = []
    if cur: lines.append(cur)
    cap = "".join(f"<tr><td>{rd['cover'] + l[0]['s']:.1f}</td><td class='ar'>{e(' '.join(('⟦' + w['w'] + '⟧') if w.get('hide') else w['w'] for w in l))}</td></tr>" for l in lines)
    hidden = sum(1 for w in rd["words"] if w.get("hide"))
    fixed = " · ".join(f"{e(w['asr'])} ← {e(w['w'])}" for w in rd["words"] if w.get("asr"))
    scenes = "".join(f"<li>{s['at']:.1f} s · {e(s['set'])} · {e(s.get('mood', 'day'))} · {e(s.get('transition', 'cut'))}</li>" for s in sb["scenes"])
    rows = "".join(f'<figure><img src="data:image/jpeg;base64,{b}"><figcaption>{t:.1f} s</figcaption></figure>' for t, b in frames)
    fnt = ROOT / "renderer" / "fonts" / "Tajawal-Bold.ttf"
    page = f"""<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:T;src:url(file://{fnt})}}
body{{font:11px/1.45 sans-serif;margin:16px;color:#1f2b2b}} h1{{font-size:15px;margin:0 0 4px}} .ar{{font-family:T;font-size:13px;direction:rtl;text-align:right}}
.grid{{display:grid;grid-template-columns:repeat(10,1fr);gap:3px}} figure{{margin:0}} img{{width:100%}} figcaption{{text-align:center;font-size:9px}}
.box{{border:1px solid #ccc;border-radius:6px;padding:6px 8px;margin:6px 0}} table{{width:100%;border-collapse:collapse}} td{{border-bottom:1px solid #eee;padding:2px 4px;vertical-align:top}} td:first-child{{width:40px;color:#888}}
</style></head><body>
<h1>Review sheet · {e(rd['id'])} · «{e(rd['title'])}» · series «{e(rd['series'])}» · style {e(rd['style'])} · {rd['duration']} s</h1>
<div class="box"><b>Source:</b> {e(PC.source(rd['source']['project']).get('title') or rd['source']['project'])}, {clip['start']:.2f}–{clip['end']:.2f} s of the episode ({e(clip['title'])}). {e(PC.source(rd['source']['project']).get('rights', ''))}<br>
<b>Gate:</b> podcast_verify.py PASSED. <b>Idea:</b> {e(clip['idea'])}<br><b>Film:</b> {e(sb.get('summary', ''))}<br><b>Scenes:</b><ul>{scenes}</ul></div>
<div class="box"><b>Please check:</b> captions against the audio (Whisper errors in dialect); no one has a face; women in abaya and hijab; no religious depiction; nothing violent or mocking; the pictures do not change the guest's meaning.<br><b>Review notes for this clip:</b> {e(clip['review'])}</div>
<div class="box"><b>Captions (time in the video, s).</b> Words in ⟦…⟧ ({hidden}) are a Quran or hadith quote: heard in the guest's voice, never shown as text. Check that no verse is captioned.{'<br><b>Spelling corrected (check by ear):</b> <span class="ar">' + fixed + '</span>' if fixed else ''}<table>{cap}</table></div>
<div class="grid">{rows}</div></body></html>"""
    hp = out / ".review.html"
    hp.write_text(page, encoding="utf-8")
    run(["node", ROOT / "renderer" / "pdf.mjs", hp, out / "review_sheet.pdf"], "review pdf", env={**os.environ, "CHROME_PATH": os.environ.get("CHROME_PATH", "/opt/pw-browsers/chromium")})
    hp.unlink()


def fix_sound(cid):
    """--loud <clip>: lift the sound of a finished reel without drawing it again (the picture is copied)."""
    out = ROOT / "out" / "podcast" / cid
    rel = json.loads((out / "release.json").read_text(encoding="utf-8"))
    af = loud_filter(out / "video.mp4")
    if not af:
        print(f"{cid}: already loud enough"); return
    for name in ("video.mp4", "video_unbranded.mp4", "preview.mp4"):
        if (out / name).exists():
            tmp = out / f"loud_{name}"
            run(["ffmpeg", "-v", "error", "-y", "-i", out / name, "-map", "0", "-c", "copy", "-af", af, "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-movflags", "+faststart", tmp], "sound")
            tmp.replace(out / name)
    rel["video_sha256"] = sha256(out / "video.mp4")
    (out / "release.json").write_text(json.dumps(rel, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"SOUND OK {cid}: {loudness(out / 'video.mp4'):.1f} LUFS")


def main():
    if sys.argv[1] == "--loud":
        fix_sound(sys.argv[2]); return
    if sys.argv[1] == "--engine-sha":                  # for scripts/podcast_queue.sh
        print(engine_sha(sys.argv[2] if len(sys.argv) > 2 else None)); return
    cid = sys.argv[1]
    project = sys.argv[sys.argv.index("--project") + 1] if "--project" in sys.argv else PC.project_of(cid)
    fast = "--fast" in sys.argv
    gate = run(PY + [ROOT / "pipeline" / "podcast_verify.py", cid], "gate")
    if "PASSED" not in gate:
        raise SystemExit("FAILED at gate:\n" + gate)
    rd, clip, out = prepare(cid, project)
    cine = rd["style"] in PC.CINE
    eng = engine_sha(rd["style"])  # fingerprint of the engine this video is rendered with (taken before rendering)
    page = "cine.html" if cine else "podcast.html"
    sb = json.loads((ROOT / "podcast" / project / "storyboard" / f"{cid}.json").read_text(encoding="utf-8"))
    env = {**os.environ, "CHROME_PATH": os.environ.get("CHROME_PATH", "/opt/pw-browsers/chromium")}
    data = (out / "render_data.json").relative_to(ROOT)
    run(["node", ROOT / "renderer" / "render.mjs", "video", "--page", page, "--data", data, "--out", out / "video.mp4",
         "--crf", "21" if fast else "17" if cine else "18", "--preset", "veryfast" if fast or cine else "medium"], "render", env=env)
    run(["ffmpeg", "-v", "error", "-y", "-ss", "0.5", "-i", out / "video.mp4", "-frames:v", "1", "-q:v", "2", out / "cover.jpg"], "cover")
    run(["ffmpeg", "-v", "error", "-y", "-i", out / "video.mp4", "-vf", "scale=720:1280", "-c:v", "libx264", "-crf", "28", "-preset", "veryfast",
         "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", out / "preview.mp4"], "preview")
    times = ",".join(f"{rd['cover'] + rd['clip_duration'] * i / 11:.2f}" for i in range(12))
    run(["node", ROOT / "renderer" / "render.mjs", "sheet", "--page", page, "--data", data, "--t", times, "--cols", "6",
         "--out", out / "sheet.png"], "sheet", env=env)
    review_pdf(rd, clip, sb, out)
    rel = {"id": cid, "title": rd["title"], "style": rd["style"], "duration": rd["duration"], "built": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds"),
           "video": "video.mp4", "video_sha256": sha256(out / "video.mp4"), "preview": "preview.mp4", "cover": "cover.jpg", "review": "review_sheet.pdf",
           "storyboard_sha256": sha256(ROOT / "podcast" / project / "storyboard" / f"{cid}.json"), "engine_sha256": eng,
           "words_rule": 2}   # 2: a first word timed at 0.0 is captioned (2026-12-22)
    (out / "release.json").write_text(json.dumps(rel, ensure_ascii=False, indent=1), encoding="utf-8")
    # owner request 2026-12-20: logo + @without_riya2 on every frame and the brand end card (updates release.json)
    run(PY + [ROOT / "pipeline" / "podcast_brand.py", cid], "brand", env=env)
    print(f"BUILD OK {cid} -> {out.relative_to(ROOT)} (branded)")


if __name__ == "__main__":
    main()
