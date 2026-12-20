"""Brand a built « بدون رياء » reel (owner request 2026-12-20): the logo and the Instagram handle on every frame, and an
end card (logo, the hadith's HadeethEnc title, the Instagram handle, a follow line) appended at the end.

  python pipeline/brand_reel.py out/wr/<rid> [more dirs...]      (reel_build.py calls it at the end of every build)
  python pipeline/brand_reel.py --all                             every out/wr/* with a release.json not yet branded

What it changes in out/wr/<rid>/: the MP4 (the unbranded render is kept as *_unbranded.mp4 and is always the input, so
running twice never stacks two watermarks), the cover (cut again at 0.5 s), the 720p preview, and release.json
(video_sha256, duration_s, "brand"). The review sheet is kept. A changed video_sha256 makes publish_reels.py upload the
reel next to the old draft as « - v2 » (never a duplicate).

Text rule: the end card shows the HadeethEnc title copied from release.json (title_ar / title_en, verbatim) and the
brand labels below; nothing religious is typed here.
"""
import json, subprocess, sys, hashlib, shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BRAND = {"version": 1, "handle": "@without_riya2", "instagram": "https://www.instagram.com/without_riya2/",
         "brand_ar": "بدون رياء", "brand_en": "WITHOUT RIYAA", "follow_ar": "تابعنا على إنستغرام", "follow_en": "Follow us on Instagram"}
CARD_S = 3.6
LOGO = ROOT / "renderer" / "brand" / "without_riyaa_logo_round.png"
FONT = ROOT / "renderer" / "fonts" / "Montserrat-SemiBold.ttf"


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


def watermark(path):
    """A small pill at the top centre: the round logo and the handle, readable on light and dark scenes."""
    if path.exists():
        return path
    from PIL import Image, ImageDraw, ImageFont
    f = ImageFont.truetype(str(FONT), 36)
    tw = int(f.getlength(BRAND["handle"]))
    h, logo_s, pad = 104, 88, 16
    w = pad + logo_s + 18 + tw + 30
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([0, 0, w - 1, h - 1], radius=h // 2, fill=(251, 246, 236, 214), outline=(31, 77, 63, 110), width=2)
    lg = Image.open(LOGO).convert("RGBA").resize((logo_s, logo_s), Image.LANCZOS)
    im.alpha_composite(lg, (pad, (h - logo_s) // 2))
    d.text((pad + logo_s + 18, h // 2), BRAND["handle"], font=f, fill=(31, 77, 63, 255), anchor="lm")
    path.parent.mkdir(parents=True, exist_ok=True)
    im.save(path)
    return path


def end_card(rel, work):
    """Render the animated end card (CARD_S seconds, silent) with renderer/brand_card.html."""
    work.mkdir(parents=True, exist_ok=True)
    run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo", "-t", str(CARD_S), work / "silence.wav"], "silence")
    rd = {"kind": "brand_card", "fps": 30, "duration": CARD_S, "title_ar": rel.get("title_ar", ""), "title_en": rel.get("title_en", ""),
          **{k: BRAND[k] for k in ("handle", "brand_ar", "brand_en", "follow_ar", "follow_en")}, "audio": {"file": "silence.wav"}}
    (work / "render_data.json").write_text(json.dumps(rd, ensure_ascii=False), encoding="utf-8")
    card = work / "card.mp4"
    run(["node", "renderer/render.mjs", "video", "--page", "brand_card.html", "--data", (work / "render_data.json").relative_to(ROOT).as_posix(),
         "--from", "0", "--to", str(CARD_S), "--crf", "18", "--out", card.relative_to(ROOT).as_posix()], "end card render")
    return card


def brand(d):
    d = Path(d)
    rf = d / "release.json"
    rel = json.loads(rf.read_text(encoding="utf-8"))
    if (rel.get("brand") or {}).get("version") == BRAND["version"]:
        print(f"{d.name}: already branded"); return False
    f = rel["files"]
    video = d / f["video"]
    raw = d / f["video"].replace(".mp4", "_unbranded.mp4")
    if not raw.exists():
        shutil.move(video, raw)            # the clean render is kept and is always the input
    wm = watermark(ROOT / "out" / "brand" / f"watermark_v{BRAND['version']}.png")
    card = end_card(rel, ROOT / "out" / "brand" / d.name)
    probe = json.loads(run(["ffprobe", "-v", "error", "-show_entries", "stream=width,height,r_frame_rate,codec_type", "-of", "json", raw], "probe"))
    vs = next(s for s in probe["streams"] if s["codec_type"] == "video")
    W, H = vs["width"], vs["height"]
    has_audio = any(s["codec_type"] == "audio" for s in probe["streams"])
    a0 = "[0:a]aresample=48000,aformat=channel_layouts=stereo[a0];" if has_audio else f"anullsrc=r=48000:cl=stereo[a0n];[a0n]atrim=0.01[a0];"
    fc = (f"[0:v]fps=30,scale={W}:{H},setsar=1[v0];[1:v]scale=-1:-1[wm];[v0][wm]overlay=(W-w)/2:46:format=auto[vb];"
          f"[2:v]fps=30,scale={W}:{H},setsar=1[vc];{a0}[2:a]aresample=48000,aformat=channel_layouts=stereo[ac];"
          f"[vb][a0][vc][ac]concat=n=2:v=1:a=1[v][a]")
    run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-i", wm, "-i", card, "-filter_complex", fc, "-map", "[v]", "-map", "[a]",
         "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
         "-movflags", "+faststart", video], "brand compose")
    cover, preview = d / f["cover"], d / f["preview"]
    run(["ffmpeg", "-v", "error", "-y", "-ss", "0.5", "-i", video, "-frames:v", "1", "-q:v", "2", cover], "cover")
    run(["ffmpeg", "-v", "error", "-y", "-i", video, "-vf", "scale=720:-2", "-c:v", "libx264", "-preset", "veryfast", "-crf", "27",
         "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", preview], "720p preview")
    dur = float(run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", video], "duration").strip())
    rel.update(video_sha256=sha256(video), duration_s=round(dur, 2),
               brand={"version": BRAND["version"], "handle": BRAND["handle"], "end_card_s": CARD_S, "unbranded": raw.name})
    rf.write_text(json.dumps(rel, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"{d.name}: branded ({dur:.1f} s)")
    return True


if __name__ == "__main__":
    dirs = sorted(p.parent for p in (ROOT / "out" / "wr").glob("*/release.json")) if "--all" in sys.argv else sys.argv[1:]
    for d in dirs:
        brand(d)
