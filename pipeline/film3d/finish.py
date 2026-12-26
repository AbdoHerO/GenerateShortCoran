"""After `build.py join`: cover, preview, checks of the finished file, review sheet and release.json; then the upload as a Creative Hub DRAFT (never approved).

  $BP -X utf8 pipeline/film3d/finish.py cover   <film> [out.jpg]     the cover alone (copy/<film>.json: "cover": {"t": second, "title": "...", "sub": "...", "side": "right"})
  $BP -X utf8 pipeline/film3d/finish.py make    <film>               all files in out/film3d/<film>/ + release.json
  $BP -X utf8 pipeline/film3d/finish.py publish <film> [--dry]       upload; ledger publish/ledger_podcast_reels.json (a new render: k02@v2 = « - v2 »)

pipeline/film3d/copy/<film>.json: title, idea, cover, youtube {title, ar [], en, chapters [[second of the recording or "=film second", name]], tags []}, review [], cuts [[a, b, why]], credit.
Needs CREATIVE_HUB_URL and CREATIVE_HUB_TOKEN in the environment (never in a file, never printed); in the cloud also NODE_USE_ENV_PROXY=1 (the network adds the key)."""
import datetime
import hashlib
import json
import re
import subprocess
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

import build
import engine as eg
import texts as TX

ROOT, SER, HANDLE = eg.ROOT, "قصص رعب", TX.HANDLE
sha = lambda p: hashlib.sha256(Path(p).read_bytes()).hexdigest()   # noqa: E731


def names(film):
    """{placeholder: name}: names that must not be in the public repo (data/film3d/credits.json, git-ignored)."""
    p = ROOT / "data/film3d/credits.json"; return {"{" + k + "}": v for k, v in (json.loads(p.read_text(encoding="utf-8")).get(film, {}) if p.exists() else {}).items()}


def copy(film):
    """The texts of a film, with the names in place of their {placeholders}."""
    s = (Path(__file__).parent / "copy" / f"{film}.json").read_text(encoding="utf-8")
    for k, v in names(film).items():
        s = s.replace(k, json.dumps(v, ensure_ascii=False)[1:-1])
    assert not (q := re.findall(r"\{[a-z_]+\}", s)), f"no name for {q} in data/film3d/credits.json"; return json.loads(s)

run = lambda *c: subprocess.run([str(x) for x in c], check=True, capture_output=True, text=True)   # noqa: E731


def grab(v, t, w=eg.W, h=eg.H):
    r = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{t:.3f}", "-i", str(v), "-frames:v", "1", "-vf", f"scale={w}:{h}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True, check=True).stdout; return Image.frombytes("RGB", (w, h), r)


def cover(film, out=None):
    """1920x1080: a picture of the film without its texts, darker towards the title; two or three very large words that are read on a phone."""
    F = build.load(film); c = copy(film); q = c["cover"]; i = max(k for k, s in enumerate(F.shots) if s.t <= q["t"]); F.F["over"] = []
    if F.F.get("cover"):                                          # a picture made for the cover alone (a Shot that is not in the film)
        o = F.shots[i]; n = F.shots[i] = F.F["cover"]; n.t, n.i, n.d, n.join = o.t, o.i, o.d, "cut"
    keep, F.shots[i].over = F.shots[i].over, None
    F.draw(q["t"]); im = Image.fromarray(np.asarray(F.E.read()).copy()).convert("RGB"); F.shots[i].over = keep; W, H = im.size
    if q.get("crop"):                                             # [x, y, width] parts of the frame
        x, y, w = q["crop"]; im = im.crop((int(x * W), int(y * H), int((x + w) * W), int((y + w) * H))).resize((W, H), Image.LANCZOS)
    a = np.asarray(im, "f4") / 255; a = np.clip(a * q.get("gain", 1.25), 0, 1) ** q.get("gamma", .92); x = np.linspace(0, 1, W)[None, :, None]; right = q.get("side", "right") == "right"
    s = np.clip(((x if right else 1 - x) - .30) / .55, 0, 1); a *= 1 - .80 * s * s; im = Image.fromarray((a * 255).astype("u1")); L = q["title"].split("\n"); size = q.get("size", 230)
    T = [TX.img(t, "poster", size, tuple(q.get("col", (255, 236, 200))) if k == len(L) - 1 and len(L) > 1 else (255, 255, 255), pad=110, shadow=1.0, stroke=0) for k, t in enumerate(L)]; h = int(size * q.get("lead", 1.12)); y = int(H * .5 - h * len(L) / 2 - 90)
    for t in T:
        im.paste(t, (W - 90 - t.width + 110 if right else 90 - 110, y - 70), t); y += h
    if q.get("sub"):
        t = TX.img(q["sub"], "key", 64, (255, 90, 70), pad=30); im.paste(t, (W - 90 - t.width + 30 if right else 60, y + q.get("sub_y", 78)), t)
    lg = Image.open(ROOT / "renderer/brand/without_riyaa_logo_round.png").convert("RGBA").resize((112, 112), Image.LANCZOS); im.paste(lg, (48 if right else W - 160, 44), lg); out = Path(out or build.out(film) / "cover.jpg"); im.save(out, quality=93); print("COVER", out, out.stat().st_size // 1024, "KB"); return out


def checks(film, F, v):
    """What a machine can see of the finished film: length, black or frozen stretches, loudness."""
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(v), "-vf", "fps=6,scale=320:-1,blackdetect=d=1.6:pix_th=0.05:pic_th=0.99,freezedetect=n=0.0004:d=3", "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    B = [q.split("blackdetect")[1].split("] ")[1] for q in r.splitlines() if "black_start" in q]; Z = [q.split("freezedetect")[1].split("] ")[1] for q in r.splitlines() if "freeze_start" in q or "freeze_duration" in q]; S = [q.strip() for q in r[r.rfind("Summary"):].splitlines() if q.strip().startswith(("I:", "LRA:", "Peak:"))]
    d = float(run("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", v).stdout); assert abs(d - F.duration) < .4, (d, F.duration); return dict(seconds=round(d, 2), black=B, frozen=Z, sound=S)


def sheet(film, F, v, c, k):
    """The review sheet: what the owner must know, then one picture of every shot with its time."""
    A = lambda *a, **q: TX.img(*a, shadow=0, pad=2, **q)   # noqa: E731
    W, H, M = 1654, 2339, 90; P = []; pg = Image.new("RGB", (W, H), "white"); y = M; ink = (24, 24, 28)

    def line(t, font="text", size=34, col=ink):
        nonlocal pg, y
        words, cur, rows = t.split(), "", []
        for w in words:
            q = (cur + " " + w).strip()
            if A(q, font, size, col).width > W - 2 * M and cur:
                rows.append(cur); cur = w
            else:
                cur = q
        for q in rows + [cur]:
            im = A(q, font, size, col)
            if y + im.height > H - M:
                P.append(pg); pg = Image.new("RGB", (W, H), "white"); y = M
            ar = any("\u0600" <= x <= "\u06ff" for x in q); pg.paste(im, (W - M - im.width if ar else M, y), im); y += int(size * 1.5)
    st = lambda t: f"{int(t) // 60}:{int(t) % 60:02d}"   # noqa: E731
    line(f"ورقة المراجعة: « {c['title']} »", "key", 58); line(f"{film} · {st(F.duration)} · {len(F.shots)} لقطة · مسودة تنتظر موافقتك"); y += 20
    line("ما يحتاج إلى نظرك", "key", 42, (160, 40, 30)); [line("• " + q) for q in c.get("review", [])]; y += 20
    line("ما حُذف من التسجيل ولماذا", "key", 42, (160, 40, 30)); [line(f"• {st(a)} إلى {st(b)}: {w}") for a, b, w in c.get("cuts", [])]; y += 20
    line("فحص آلي", "key", 42, (160, 40, 30)); line(f"• الشاشة السوداء: {len(k['black'])} · الصورة الثابتة: {len(k['frozen'])}"); line("• " + " ".join(k["sound"]), "latin", 24)
    P.append(pg); n, w = 4, (W - 2 * M - 3 * 14) // 4; h = w * 9 // 16; rows = (H - 2 * M) // (h + 44); S = [(q.t + q.d * .55, f"{i} · {st(q.t)}") for i, q in enumerate(F.shots)]
    for a in range(0, len(S), n * rows):
        pg = Image.new("RGB", (W, H), "white"); d = ImageDraw.Draw(pg)
        for j, (t, s) in enumerate(S[a:a + n * rows]):
            x, y = M + (j % n) * (w + 14), M + (j // n) * (h + 44); pg.paste(grab(v, t, w, h), (x, y)); d.text((x, y + h + 4), s.replace("·", "-"), fill=ink, font_size=20)
        P.append(pg)
    o = v.parent / "review_sheet.pdf"; P[0].save(o, save_all=True, append_images=P[1:], resolution=200, quality=82); return o, len(P)


def make(film):
    F = build.load(film); d = build.out(film); v = d / f"{film}.mp4"; c = copy(film); k = checks(film, F, v); print(json.dumps(k, ensure_ascii=False)); cover(film)
    run("ffmpeg", "-v", "error", "-y", "-i", v, "-vf", "scale=1280:720", "-c:v", "libx264", "-preset", "veryfast", "-crf", "27", "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", d / "preview.mp4"); s, n = sheet(film, F, v, c, k)
    (d / "release.json").write_text(json.dumps(dict(id=film, title=c["title"], seconds=k["seconds"], shots=len(F.shots), checks=k, video=v.name, video_sha256=sha(v), preview="preview.mp4", cover="cover.jpg", review=s.name, made=datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds")), ensure_ascii=False, indent=1), encoding="utf-8"); print("MADE", d, f"{v.stat().st_size / 1e6:.0f} MB, review sheet {n} pages")


def texts(film, F, c):
    y = c["youtube"]; at = lambda t: float(t[1:]) if isinstance(t, str) else F.m.S(t); st = lambda t: f"{int(t) // 60:02d}:{int(t) % 60:02d}"   # noqa: E731
    ch = [f"{st(0 if i == 0 else at(t))} {n}" for i, (t, n) in enumerate(y["chapters"])]
    body = "\n\n".join([*y["ar"], "⏱️ فصول القصة:\n" + "\n".join(ch), *([f"🎙️ {c['credit']}"] if c.get("credit") else []), f"🎬 سلسلة «{SER}» · إعادة تمثيل بالرسوم المتحركة\n📲 تابعنا على إنستغرام: {HANDLE}", "━━━━━━━━━━━━", *y["en"], f"📲 Instagram: {HANDLE}", " ".join(y["hash"])])
    assert len(y["title"]) <= 100 and len(body) < 4900, (len(y["title"]), len(body)); return [{"label": "YouTube title", "text": y["title"]}, {"label": "YouTube description", "text": body}, {"label": "YouTube tags", "text": ", ".join(y["tags"])[:480]}]


def publish(film):
    sys.path.insert(0, str(ROOT / "pipeline")); import podcast_publish as PP
    F = build.load(film, gl=False); d = build.out(film); c = copy(film); r = json.loads((d / "release.json").read_text(encoding="utf-8")); L = PP.load_ledger(); keys = [k for k in [film] + [f"{film}@v{n}" for n in range(2, 20)] if k in L]
    if any(L[k]["video_sha256"] == r["video_sha256"] for k in keys):
        raise SystemExit(f"{film}: this render is already uploaded")
    assert sha(d / r["video"]) == r["video_sha256"], "the film on disk is not the one in release.json"; ver = f"v{len(keys) + 1}" if keys else ""; key = f"{film}@{ver}" if ver else film; U = lambda n, e: str(PP.unique(d, n, f"film_{film}{('_' + ver) if ver else ''}{e}"))   # noqa: E731
    note = "\n".join([f"« {c['title']} » · {SER} · {film}", c["idea"], "", "For the reviewer:", *["- " + q for q in c.get("review", [])], "", "Desktop film (16:9): publish it as a normal YouTube video (Videos tab), not as a Short. Upload it as PRIVATE first and look at YouTube's copyright checks: the voice belongs to its storyteller."])
    C = [{"name": f"{SER} - {c['title']} - {film}" + (f" - {ver}" if ver else ""), "category": "MARKETING_VIDEO", "folder": "horror/desktop/films3d", "badges": [SER, "Desktop 16:9", "Needs review"], "channels": ["YOUTUBE"], "copies": [*texts(film, F, c), {"label": "Note", "text": note}],
          "tags": ["horror-stories", "film-3d", "desktop-16x9", film], "keywords": ["horror stories", "animated story", "3D"], "description": f"{film} · video sha256 {r['video_sha256'][:12]}",
          "files": [{"source": U(r["video"], ".mp4")}, {"source": U(r["preview"], "_preview.mp4"), "versionType": "PREVIEW"}, {"source": U(r["cover"], "_cover.jpg"), "label": "Cover"}, {"source": U(r["review"], "_review_sheet.pdf"), "label": "Review sheet"}]}]
    if "--dry" in sys.argv:
        print(json.dumps(C, ensure_ascii=False, indent=1)); return
    now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y%m%d-%H%M%S"); z, p = ROOT / "out/_publish" / f"film3d-{now}.zip", ROOT / "publish/plans_podcast_reels" / f"film3d-{now}.json"; z.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(json.dumps({"platform": PP.PLATFORM, "zip": str(z), "badges": [{"name": SER, "color": "#312E4A"}, {"name": "Desktop 16:9", "color": "#1D4ED8"}, {"name": "Needs review", "color": "#CA8A04"}], "creatives": C, "_ids": [key], "_video_sha256": {key: r["video_sha256"]}}, ensure_ascii=False, indent=1), encoding="utf-8")
    q = subprocess.run([sys.executable, str(PP.TOOLS / "build_creative_zip.py"), str(p)], capture_output=True, text=True, encoding="utf-8")
    if q.returncode:
        raise SystemExit("the Creative Hub ZIP did not validate:\n" + q.stdout[-1500:] + q.stderr[-500:])
    s = p.read_text(encoding="utf-8")
    for k, v in names(film).items():                              # the archive has the names; the plan that is committed has the placeholders again
        s = s.replace(json.dumps(v, ensure_ascii=False)[1:-1], k)
    p.write_text(s, encoding="utf-8"); PP.cmd_upload(p.relative_to(ROOT))


if __name__ == "__main__":
    dict(cover=lambda: cover(sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else None), make=lambda: make(sys.argv[2]), publish=lambda: publish(sys.argv[2]))[sys.argv[1]]()
