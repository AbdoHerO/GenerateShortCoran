"""Brand a built «علاقات» podcast reel with the owner's brand (owner request 2026-12-20): the round logo and the Instagram
handle @without_riya2 at the top of every frame, and the brand end card (logo, the reel's title, Instagram, handle)
in place of the old «علاقات» outro.

  python pipeline/podcast_brand.py c01 [c02 ...] | --all          (podcast_build.py calls it after every build)

Works in out/podcast/<clip>/: the clean render is kept as video_unbranded.mp4 (a fresh build replaces it), the old
1.6 s outro is cut off, the watermark is laid over the whole film and renderer/brand_card.html is appended. Then the
cover (0.5 s) and the 720p preview are cut again and release.json gets the new video_sha256, duration and "brand".
A changed video_sha256 makes podcast_publish.py upload the reel next to the old draft as « - v2 ».
"""
import json, shutil, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "pipeline"))
import brand_reel as BR  # noqa: E402  (same watermark, same end card, same brand constants)


def brand(cid):
    d = ROOT / "out" / "podcast" / cid
    rf = d / "release.json"
    rel = json.loads(rf.read_text(encoding="utf-8"))
    if (rel.get("brand") or {}).get("version") == BR.BRAND["version"]:
        print(f"{cid}: already branded"); return False
    rd = json.loads((d / "render_data.json").read_text(encoding="utf-8"))
    video, raw = d / rel["video"], d / "video_unbranded.mp4"
    # release.json without "brand" = video.mp4 is a fresh clean render, unless this step was interrupted after the move:
    # then the clean render is already the raw file, and video.mp4 is a fragment
    if not (raw.exists() and BR.sha256(raw) == rel["video_sha256"]):
        shutil.move(video, raw)
    film_end = rd["cover"] + rd["clip_duration"] + 0.05   # drop the old «علاقات» outro: the brand card replaces it
    wm = BR.watermark(ROOT / "out" / "brand" / f"watermark_v{BR.BRAND['version']}.png")
    card = BR.end_card({"title_ar": rel["title"], "title_en": ""}, ROOT / "out" / "brand" / f"podcast_{cid}")
    fps = rd.get("fps", 30)
    fc = (f"[0:v]trim=0:{film_end:.3f},setpts=PTS-STARTPTS,fps={fps},setsar=1[v0];[v0][1:v]overlay=(W-w)/2:46:format=auto[vb];"
          f"[0:a]atrim=0:{film_end:.3f},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo[a0];"
          f"[2:v]fps={fps},scale=1080:1920,setsar=1[vc];[2:a]aresample=48000,aformat=channel_layouts=stereo[ac];"
          f"[vb][a0][vc][ac]concat=n=2:v=1:a=1[v][a]")
    BR.run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-i", wm, "-i", card, "-filter_complex", fc, "-map", "[v]", "-map", "[a]",
            "-c:v", "libx264", "-preset", "medium", "-crf", "21" if fps == 24 else "18", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
            "-movflags", "+faststart", video], "brand compose")
    BR.run(["ffmpeg", "-v", "error", "-y", "-ss", "0.5", "-i", video, "-frames:v", "1", "-q:v", "2", d / rel["cover"]], "cover")
    BR.run(["ffmpeg", "-v", "error", "-y", "-i", video, "-vf", "scale=720:1280", "-c:v", "libx264", "-crf", "28", "-preset", "veryfast",
            "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", d / rel["preview"]], "preview")
    dur = float(BR.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", video], "duration").strip())
    rel.update(video_sha256=BR.sha256(video), duration=round(dur, 2),
               brand={"version": BR.BRAND["version"], "handle": BR.BRAND["handle"], "end_card_s": BR.CARD_S, "unbranded": raw.name})
    rf.write_text(json.dumps(rel, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"{cid}: branded ({dur:.1f} s)")
    return True


if __name__ == "__main__":
    ids = sorted(p.parent.name for p in (ROOT / "out" / "podcast").glob("c*/release.json")) if "--all" in sys.argv else sys.argv[1:]
    for c in ids:
        brand(c)
