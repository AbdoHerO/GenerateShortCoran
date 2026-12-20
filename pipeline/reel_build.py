"""Build one « بدون رياء » reel: gate -> prepare -> reel gate -> sound -> render -> cover -> preview -> review PDF -> release.json -> brand.

  python pipeline/reel_build.py <hadeethenc_id> <A|B|C>      -> out/wr/h<id>_<F>/

Stops at the first failure. verify_hadith.py must PASS twice: on the hadith (grade صحيح + second source) before the
render data is written, and on the reel (every string verbatim, motifs, fonts, timing) before anything is drawn.
"""
import base64, datetime, hashlib, html, json, pathlib, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
PY = [str(ROOT / ".venv" / "bin" / "python"), "-I", "-X", "utf8"]
NODE = "node"
FMT_NAME = {"A": ("بطاقة حديث", "Hadith card"), "B": ("من فوائد الحديث", "Lessons"), "C": ("شرح الحديث", "Explanation"),
            "P": ("مثل نبوي", "Parable")}


def run(cmd, what):
    r = subprocess.run([str(c) for c in cmd], cwd=ROOT, capture_output=True, text=True, encoding="utf-8")
    if r.returncode:
        raise SystemExit(f"FAILED at {what}:\n{(r.stdout or '')[-1500:]}\n{(r.stderr or '')[-1500:]}")
    return r.stdout


def sha256(p):
    h = hashlib.sha256()
    with open(p, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def voice_info(rd, video=None):
    """The AI voice of a reel (render_data `vo` + vo.json): every voiced piece with its speech-recognition match."""
    vo = rd.get("vo")
    if not vo or not vo.get("cues"):
        return None
    ddir = ROOT / "data" / rd["id"].replace("h", "h_", 1)
    meta = json.loads((ddir / vo.get("dir", "vo") / "vo.json").read_text(encoding="utf-8"))
    pieces = []
    for c in vo["cues"]:
        sg = meta["segments"][c["seg"]]
        pieces.append({"text": sg["text"], "at": c["at"], "match": sg["match"], "heard": sg["heard"], "flagged": bool(sg["flagged"])})
    return {"engine": meta.get("engine", ""), "check": meta.get("check", ""), "pieces": pieces,
            "flagged": [p for p in pieces if p["flagged"]]}


def review_pdf(rd, src, verified, video, out_pdf, tmp):
    """One A4 page per reel: what the reviewer must check, the exact API texts with links, and 8 frames."""
    frames = []
    n = 8
    for i in range(n):
        t = 0.5 + (rd["duration"] - 1.0) * i / (n - 1)
        fp = tmp / f"rv_{i}.jpg"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", str(video), "-frames:v", "1", "-vf", "scale=270:-2", "-q:v", "4", str(fp)], check=True)
        frames.append((t, base64.b64encode(fp.read_bytes()).decode()))
    ar, en = src["ar"], src.get("en") or {}
    e = html.escape
    rows = "".join(f'<figure><img src="data:image/jpeg;base64,{b}"><figcaption>{t:.1f} s</figcaption></figure>' for t, b in frames)
    cards = "".join(f"<li><b>{e(c['type'])}</b> {c['start']:.1f}–{c['end']:.1f} s</li>" for c in rd["cards"])
    vo = voice_info(rd, video)
    if vo:
        sound = (f"Sound: ambience + sound effects, and an AI Arabic voice ({e(vo['engine'])}) that reads only the narrator line and the "
                 f"hadith captions (never the Quran). Every piece was transcribed back ({e(vo['check'])}): "
                 f"<b>{len(vo['pieces']) - len(vo['flagged'])}/{len(vo['pieces'])} matched</b>"
                 + (f", <b style='color:#b00020'>{len(vo['flagged'])} FLAGGED — please listen to them (list below)</b>." if vo['flagged'] else "."))
        vrows = "".join(f"<li{' style=\"color:#b00020\"' if v['flagged'] else ''}><span class='ar'>{e(v['text'])}</span> · {v['at']:.1f} s · "
                        f"match {v['match']:.2f}{' · heard: <span class=ar>' + e(v['heard']) + '</span>' if v['flagged'] else ''}</li>" for v in vo['pieces'])
        vbox = f'<div class="box"><b>Voice pieces</b> (AI voice, checked by speech recognition){" — FLAGGED pieces in red" if vo["flagged"] else ""}<ul>{vrows}</ul></div>'
    else:
        sound, vbox = "Sound: ambience + sound effects only (no voice, no music).", ""
    page = f"""<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:S;src:url(file://{ROOT}/renderer/fonts/ScheherazadeNew-Regular.ttf)}}
body{{font:11px/1.45 sans-serif;margin:18px;color:#1f2b2b}} h1{{font-size:16px;margin:0 0 4px}} .ar{{font-family:S;font-size:15px;direction:rtl;text-align:right}}
.grid{{display:grid;grid-template-columns:repeat(8,1fr);gap:4px}} figure{{margin:0}} img{{width:100%}} figcaption{{text-align:center;font-size:9px}}
.box{{border:1px solid #ccc;border-radius:6px;padding:6px 8px;margin:6px 0}} .ok{{color:#0a7a3a}} ul{{margin:2px 0 2px 16px;padding:0}}
</style></head><body>
<h1>Review sheet · {e(rd['id'])} · « بدون رياء » · format {rd.get('format') or rd['id'].rsplit('_', 1)[-1]} ({e(FMT_NAME[rd.get('format') or rd['id'].rsplit('_', 1)[-1]][1])}) · {rd['duration']} s · theme {e(rd['theme'])} · {e(rd.get('scene') or (rd['stage']['setting'] if rd.get('stage') else (rd['motifs'][0]['motif'] if rd.get('motifs') else '')))}</h1>
<div class="box"><b>Gate:</b> <span class="ok">verify_hadith.py PASSED</span> — grade «{e(ar.get('grade',''))}», every string verbatim from HadeethEnc, text found word for word in:
<ul>{''.join(f'<li class="ar">{e(v)}</li>' for v in verified)}</ul>
Picture: {e(rd.get('motif_reason') or (rd.get('stage') or {}).get('why') or ('hand-made parable scene from the hadith own image' if rd.get('kind') == 'parable' else ''))}. {sound}<br>
HadeethEnc: <a href="{e(src['meta']['source_ar'])}">{e(src['meta']['source_ar'])}</a> · <a href="{e(src['meta']['source_en'])}">{e(src['meta']['source_en'])}</a></div>
<div class="box"><b>Please check:</b> the text is readable on every frame; nothing for Allah, never the Prophet ﷺ, people only as faceless adult men (no women, no children); the picture follows the hadith and adds no event; the source line is right.</div>
<div class="box ar"><b>{e(ar.get('title',''))}</b><br>{e(ar.get('hadeeth',''))}<br><small>{e(ar.get('attribution',''))} · {e(ar.get('grade',''))}</small></div>
<div class="box"><b>{e(en.get('title',''))}</b><br>{e(en.get('hadeeth',''))}</div>
{vbox}<div class="box"><b>Timeline</b><ul>{cards}</ul></div>
<div class="grid">{rows}</div></body></html>"""
    hp = tmp / "review.html"
    hp.write_text(page, encoding="utf-8")
    js = f"""import {{ launchBrowser }} from '{ROOT}/renderer/browser.mjs';
const b = await launchBrowser(); const p = await b.newPage();
await p.goto('file://{hp}'); await p.waitForTimeout(400);
await p.pdf({{ path: '{out_pdf}', format: 'A4', printBackground: true, margin: {{ top: '8mm', bottom: '8mm', left: '8mm', right: '8mm' }} }});
await b.close();"""
    jp = tmp / "review.mjs"
    jp.write_text(js, encoding="utf-8")
    run([NODE, jp], "review sheet")


def build(hid, fmt):
    hid, fmt = str(int(hid)), fmt.upper()
    rid = f"h{hid}_{fmt}"
    page = "parable.html" if fmt == "P" else "reminder.html"
    run(PY + ["pipeline/verify_hadith.py", hid], "hadith gate")
    if fmt == "P":   # hand-made parable scene: every string is a verbatim slice, asserted by parable_prepare.py
        run(PY + ["pipeline/parable_prepare.py", f"h{hid}"], "prepare (parable)")
    else:
        run(PY + ["pipeline/hadith_prepare.py", hid, fmt], "prepare")
        run(PY + ["pipeline/verify_hadith.py", hid, fmt], "reel gate")
    ddir = ROOT / "data" / f"h_{hid}_{fmt}"
    run(PY + ["pipeline/sfx.py", ddir / "render_data.json"], "sound")
    run([NODE, "renderer/tests/motion_check.mjs", "--page", page, "--data", (ddir / "render_data.json").relative_to(ROOT).as_posix()], "motion check (something moves in every 2 s)")
    rd = json.loads((ddir / "render_data.json").read_text(encoding="utf-8"))
    src = json.loads((ROOT / "data" / f"h_{hid}" / "source.json").read_text(encoding="utf-8"))
    verified = json.loads((ROOT / "data" / f"h_{hid}" / "verified.json").read_text(encoding="utf-8"))["verified_refs"]
    out = ROOT / "out" / "wr" / rid
    out.mkdir(parents=True, exist_ok=True)
    name = f"BidunRiyaa_{rid}"
    video, preview, cover, sheet = out / f"{name}.mp4", out / f"{name}_preview.mp4", out / f"{name}_cover.jpg", out / f"{name}_review.pdf"
    run([NODE, "renderer/render.mjs", "video", "--page", page, "--data", (ddir / "render_data.json").relative_to(ROOT).as_posix(),
         "--from", "0", "--to", str(rd["duration"]), "--crf", "18", "--out", video.relative_to(ROOT).as_posix()], "render")
    run(["ffmpeg", "-v", "error", "-y", "-ss", "0.5", "-i", video, "-frames:v", "1", "-q:v", "2", cover], "cover")
    run(["ffmpeg", "-v", "error", "-y", "-i", video, "-vf", "scale=720:-2", "-c:v", "libx264", "-preset", "veryfast", "-crf", "27",
         "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", preview], "720p preview")
    review_pdf(rd, src, verified, video, sheet, out)
    for f in out.glob("rv_*.jpg"):
        f.unlink()
    for f in ("review.html", "review.mjs"):
        (out / f).unlink(missing_ok=True)
    probe = json.loads(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration:stream=codec_name,width,height", "-of", "json", str(video)],
                                      capture_output=True, text=True).stdout)
    ar, en = src["ar"], src.get("en") or {}
    release = {"id": rid, "hadeethenc_id": hid, "format": fmt, "format_ar": FMT_NAME[fmt][0], "format_en": FMT_NAME[fmt][1],
               "title_ar": ar["title"].strip(), "title_en": (en.get("title") or "").strip(),
               "attribution_ar": (ar.get("attribution") or "").strip(), "attribution_en": (en.get("attribution") or "").strip(),
               "grade_ar": (ar.get("grade") or "").strip(), "grade_en": (en.get("grade") or "").strip(), "verified_refs": verified,
               "categories": ar.get("categories"), "theme": rd["theme"], "motif": (rd.get("scene") or ((rd.get("motifs") or [{}])[0].get("motif")) or (rd.get("stage") or {}).get("setting")),
               "url_ar": src["meta"]["source_ar"], "url_en": src["meta"]["source_en"],
               "duration_s": round(float(probe["format"]["duration"]), 2),
               "streams": [{k: s.get(k) for k in ("codec_name", "width", "height")} for s in probe["streams"]],
               "files": {"video": video.name, "preview": preview.name, "cover": cover.name, "review_sheet": sheet.name},
               "video_sha256": sha256(video), "render_data_sha256": sha256(ddir / "render_data.json"),
               "voice": (lambda v: None if not v else {"engine": v["engine"], "check": v["check"], "pieces": len(v["pieces"]),
                         "flagged": [{"text": f["text"], "heard": f["heard"], "match": f["match"], "at": f["at"]} for f in v["flagged"]]})(voice_info(rd)),
               "built_at": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds")}
    (out / "release.json").write_text(json.dumps(release, ensure_ascii=False, indent=1), encoding="utf-8")
    # owner request 2026-12-20: logo + Instagram handle on every frame, and the brand end card (updates release.json).
    # Parable reels draw the brand in the renderer itself (parable_core.js: cover logo, logo + handle mark, animated end
    # card over the scene, render_data brand.logo) - branding them again would show the logo and the end card twice.
    if (rd.get("brand") or {}).get("logo"):
        print(f"built {rid}: {video.relative_to(ROOT)} (branded in the renderer)")
        return
    run(PY + ["pipeline/brand_reel.py", out.relative_to(ROOT).as_posix()], "brand (logo, handle, end card)")
    print(f"built {rid}: {video.relative_to(ROOT)} (branded)")


if __name__ == "__main__":
    build(sys.argv[1], sys.argv[2])
