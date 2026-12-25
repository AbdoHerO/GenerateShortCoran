"""Pictures that live inside the places: computer screens, phones, letters, notes, maps, newspapers. Each function returns f(t) -> (key, maker) for Pic(img=...) or Thing(pics={"face": ...}); t = seconds of the shot.

A picture is drawn again only when its key changes (a letter typed, a line more), so keep steps coarse. Nothing here is a working instruction: codes and addresses are invented, texts come from the story.
"""
import functools
import json
import math
import zlib
from pathlib import Path

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent.parent
F = ROOT / "renderer" / "fonts"
MONO, MONOB = "/usr/share/fonts/truetype/jetbrains-mono/JetBrainsMono-Bold.ttf", "/usr/share/fonts/truetype/jetbrains-mono/JetBrainsMono-ExtraBold.ttf"
MONO = MONO if Path(MONO).exists() else "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"


@functools.lru_cache(None)
def same(v):
    """A fingerprint that stays the same in every run (Python's own hash() does not: the drawn shots would never be found again)."""
    return zlib.crc32(repr(v).encode())


def font(n, s):
    return ImageFont.truetype(MONO if n == "mono" else str(F / {"key": "Tajawal-ExtraBold.ttf", "text": "Tajawal-Bold.ttf", "small": "Tajawal-Medium.ttf", "hand": "ArefRuqaa-Regular.ttf", "title": "ArefRuqaa-Bold.ttf", "latin": "Montserrat-SemiBold.ttf"}[n]), s, layout_engine=ImageFont.Layout.RAQM)


def ar(s):
    return any("\u0600" <= c <= "\u06ff" for c in s)


def put(d, xy, s, f, fill, anchor="ra", spacing=1.0):
    d.text(xy, s, font=f, fill=fill, anchor=anchor, **(dict(direction="rtl", language="ar") if ar(s) else {}))


def crt_lines(im, k=.16, step=3):
    a = np.asarray(im.convert("RGB")).astype("f4"); a[::step] *= 1 - k; return Image.fromarray(a.clip(0, 255).astype("u1"))


def glow(im, r=7, k=.7):
    return ImageChops.add(im, im.filter(ImageFilter.GaussianBlur(r)).point(lambda v: int(v * k)))


# ------------------------------------------------------------------ screens
HEX = "0123456789abcdef"


def lines_of(kind, n, seed):
    """Invented lines that look like a log, a config or a cipher; they do nothing."""
    r = np.random.default_rng(seed); ip = lambda: ".".join(str(v) for v in r.integers(1, 254, 4)); hx = lambda k: "".join(HEX[i] for i in r.integers(0, 16, k)); out = []   # noqa: E731
    for i in range(n):
        if kind == "log":
            q = r.integers(0, 5); out.append([f"[{i * 37 % 60:02d}:{r.integers(0, 60):02d}] node {ip()}  open", f"  route {hx(8)} -> {hx(8)}", f"[{i * 37 % 60:02d}:{r.integers(0, 60):02d}] waiting ...", f"  packet {r.integers(1000, 9999)}  {r.integers(40, 1500)} bytes", f"  {ip()}   no answer"][q])
        elif kind == "cipher":
            out.append("  ".join(hx(4) for _ in range(9)))
        elif kind == "config":
            out.append(f"{['rate', 'fps_max', 'volume', 'sensitivity', 'crosshair', 'gamma', 'bind', 'screen', 'net_speed', 'color'][i % 10]}  \"{r.integers(1, 250) / (1 if i % 3 else 10):g}\"")
        else:
            out.append(hx(r.integers(8, 44)))
    return out


def terminal(kind="log", size=(1024, 640), col=(120, 255, 170), bg=(3, 8, 8), rate=5.0, seed=1, fs=22, start=12, till=None, head=None):
    """Text that keeps coming (rate = lines a second); after `till` it stands still (the machine is frozen)."""
    L = lines_of(kind, 900, seed); rows = int((size[1] - 40) / (fs * 1.32)) - (2 if head else 0)

    def f(t):
        n = start + int(min(t, till if till is not None else 1e9) * rate)

        def mk():
            im = Image.new("RGB", size, bg); d = ImageDraw.Draw(im); fo = font("mono", fs); y = 20
            if head:
                put(d, (24, y), head, font("mono", fs), tuple(int(c * .6) for c in col), "la"); y += int(fs * 2.4)
            for i, q in enumerate(L[max(0, n - rows):n]):
                k = .45 + .55 * ((i * 7 + n * 0) % 5 == 0 or i >= min(n, rows) - 2); d.text((24, y), q, font=fo, fill=tuple(int(c * k) for c in col)); y += int(fs * 1.32)
            d.rectangle((24, y, 24 + fs * .6, y + fs), fill=col); return glow(crt_lines(im))
        return (f"term{kind}{seed}{size}{col}{n}", mk)
    return f


def message(text, t0=0.6, rate=14.0, size=(1024, 640), col=(255, 74, 58), bg=(6, 4, 6), fs=62, font_="key", prompt=True, under=None, wait=0.0):
    """One message typed letter by letter in the middle of a black screen; `under` = a picture function shown before t0."""
    words = text.split("\n")

    def f(t):
        if t < t0 and under:
            return under(t)
        n = max(0, min(int((t - t0 - wait) * rate), len(text))); b = int(t * 2) % 2

        def mk():
            im = Image.new("RGB", size, bg); d = ImageDraw.Draw(im); fo = font(font_ if ar(text) else "mono", fs); left = n; H = fs * 1.5; y = size[1] / 2 - H * len(words) / 2; cx = size[0] / 2
            for q in words:
                part = q[:max(left, 0)]; left -= len(q) + 1; full = d.textlength(q, font=fo, **(dict(direction="rtl", language="ar") if ar(q) else {})); x = cx + full / 2 if ar(q) else cx - full / 2
                if part:
                    put(d, (x, y), part, fo, col, "ra" if ar(q) else "la")
                w = d.textlength(part, font=fo, **(dict(direction="rtl", language="ar") if ar(q) else {})) if part else 0
                if prompt and b and (0 <= left + len(q) + 1 <= len(q) or (q is words[-1] and left + 1 >= 0)):
                    X = x - w - fs * .45 if ar(q) else x + w + fs * .1; d.rectangle((X, y + fs * .12, X + fs * .3, y + fs * 1.02), fill=col)
                y += H
            return glow(crt_lines(im), 12, .9)
        return (f"msg{same(text)}{size}{col}{n}{b}", mk)
    return f


def frozen(of, t0, size=(1024, 640), hold=.9):
    """The picture `of` breaks at t0: torn lines and colour shift, then stands still, then goes black after `hold`."""
    def f(t):
        if t < t0:
            return of(t)
        s = min(int((t - t0) * 12), int(hold * 12)); key, mk = of(t0); dead = t > t0 + hold

        def mk2():
            if dead:
                return Image.new("RGB", size, (2, 2, 3))
            im = (mk() if callable(mk) else mk).convert("RGB"); a = np.asarray(im).copy(); r = np.random.default_rng(s)
            for _ in range(9):
                y = r.integers(0, a.shape[0] - 30); h = r.integers(4, 46); a[y:y + h] = np.roll(a[y:y + h], r.integers(-160, 160), 1)
            a[..., 0] = np.roll(a[..., 0], r.integers(3, 14), 1); a[..., 2] = np.roll(a[..., 2], -r.integers(3, 14), 1); return Image.fromarray(a)
        return (f"frz{key}{s}{dead}", mk2)
    return f


def window98(text, title_="", t0=.5, rate=16.0, size=(800, 640), fs=40, button="موافق"):
    """A message window of the nineties: teal desktop, grey box, blue bar."""
    words = text.split("\n")

    def f(t):
        op = t >= t0; n = max(0, min(int((t - t0 - .3) * rate), len(text)))

        def mk():
            im = Image.new("RGB", size, (0, 118, 120)); d = ImageDraw.Draw(im); W, H = size; d.rectangle((0, H - 38, W, H), fill=(192, 192, 192)); d.line((0, H - 38, W, H - 38), fill=(240, 240, 240), width=2); d.rectangle((6, H - 32, 104, H - 6), fill=(178, 178, 178), outline=(90, 90, 90))
            for i in range(4):
                d.rectangle((26, 26 + i * 104, 74, 68 + i * 104), fill=(232, 232, 220), outline=(40, 40, 40)); d.rectangle((22, 78 + i * 104, 78, 86 + i * 104), fill=(210, 230, 230))
            if op:
                x0, y0, x1, y1 = int(W * .15), int(H * .2), int(W * .95), int(H * .78); d.rectangle((x0, y0, x1, y1), fill=(196, 196, 196)); d.line((x0, y1, x0, y0, x1, y0), fill=(250, 250, 250), width=3); d.line((x0, y1, x1, y1, x1, y0), fill=(70, 70, 70), width=3); d.rectangle((x0 + 5, y0 + 5, x1 - 5, y0 + 44), fill=(8, 28, 130))
                put(d, (x1 - 18, y0 + 6), title_, font("text", 27), (255, 255, 255)); d.rectangle((x0 + 12, y0 + 12, x0 + 38, y0 + 37), fill=(196, 196, 196), outline=(40, 40, 40)); d.line((x0 + 18, y0 + 17, x0 + 32, y0 + 32), fill=0, width=3); d.line((x0 + 32, y0 + 17, x0 + 18, y0 + 32), fill=0, width=3); left = n; y = y0 + 78
                for q in words:
                    p = q[:max(left, 0)]; left -= len(q) + 1
                    if p:
                        put(d, (x1 - 40, y), p, font("text", fs), (14, 14, 18))
                    y += int(fs * 1.55)
                d.rectangle((x0 + 40, y1 - 66, x0 + 200, y1 - 22), fill=(206, 206, 206), outline=(60, 60, 60)); put(d, (x0 + 120, y1 - 62), button, font("text", 26), (20, 20, 20), "ma")
            return im
        return (f"w98{same(text)}{op}{n}", mk)
    return f


def editor98(kind="config", rate=2.5, size=(800, 640), seed=3, fs=24, name="config.cfg", start=3):
    L = lines_of(kind, 60, seed)

    def f(t):
        c = int(t * rate * 9); n = start + c // 9; k = c % 9

        def mk():
            im = Image.new("RGB", size, (0, 118, 120)); d = ImageDraw.Draw(im); W, H = size; d.rectangle((14, 14, W - 14, H - 20), fill=(196, 196, 196)); d.rectangle((20, 20, W - 20, 56), fill=(8, 28, 130)); d.text((32, 24), name, font=font("latin", 24), fill=(255, 255, 255)); d.rectangle((24, 66, W - 24, H - 30), fill=(252, 252, 250)); y = 80; rows = int((H - 130) / (fs * 1.4)); V = L[max(0, n - rows):n + 1]
            for i, q in enumerate(V):
                q = q if i < len(V) - 1 else q[:int(len(q) * k / 9)]; d.text((40, y), q, font=font("mono", fs), fill=(20, 20, 40)); y += int(fs * 1.4)
            return im
        return (f"ed98{seed}{n}{k}", mk)
    return f


def phone(text, who="رقم مجهول", t0=.5, size=(480, 1032), bg=(12, 14, 20), fs=50, time_="02:47", call=False):
    """A phone screen: the hour, and a message that drops in at t0 (or an incoming call)."""
    def f(t):
        s = min(max(int((t - t0) / .35 * 6), 0), 6); ring = int(t * 3) % 2 if call else 0

        def mk():
            W, H = size; y, x = np.mgrid[0:H, 0:W]; k = (y / H)[..., None]; c = np.array([20, 30, 74.0]) * (1 - k) + np.array([92, 52, 104.0]) * k      # a wallpaper: night above, a glow below
            c = c + np.array([90, 60, 40.0]) * np.exp(-((x / W - .5) ** 2 * 3 + (y / H - 1.02) ** 2 * 14))[..., None]; im = Image.fromarray(np.clip(c * (sum(bg) / 46), 0, 255).astype("u1")); d = ImageDraw.Draw(im); d.text((W / 2, 130), time_, font=font("latin", 100), fill=(235, 238, 245), anchor="ma")
            if call:
                put(d, (W / 2, 330), who, font("key", 58), (245, 245, 250), "ma"); [d.ellipse((W * x - 58, H * .78 - 58, W * x + 58, H * .78 + 58), fill=c) for x, c in ((.27, (205, 48, 44)), (.73, (58, 186, 92) if ring else (44, 146, 72)))]
            elif s:
                y = int(330 - (6 - s) * 14); W1 = W - 28; L = wrap(d, text, font("text", fs), W1 - 80); h = 96 + int(len(L) * fs * 1.45); b = Image.new("RGBA", (W1 - 28, h), (0, 0, 0, 0)); e = ImageDraw.Draw(b); e.rounded_rectangle((0, 0, W1 - 29, h - 1), 34, fill=(238, 240, 246, int(240 * s / 6))); put(e, (W1 - 60, 18), who, font("small", 32), (90, 96, 110)); yy = 70
                for q in L:
                    put(e, (W1 - 60, yy), q, font("text", fs), (18, 20, 28)); yy += int(fs * 1.45)
                im.paste(b, (28, y), b)
            return im
        return (f"ph{same(text)}{who}{s}{ring}{time_}", mk)
    return f


def wrap(d, text, fo, w):
    out = []
    for para in text.split("\n"):
        cur = ""
        for q in para.split():
            n = (cur + " " + q).strip()
            if cur and d.textlength(n, font=fo, **(dict(direction="rtl", language="ar") if ar(n) else {})) > w:
                out.append(cur); cur = q
            else:
                cur = n
        out.append(cur)
    return out


# ------------------------------------------------------------------ papers
@functools.lru_cache(8)
def paper(w, h, col=(226, 214, 188), seed=1, old=.5, folds=1):
    """Old paper: fibres, stains, darker edges, folds."""
    r = np.random.default_rng(seed); a = np.ones((h, w), "f4")
    for s, k in ((4, .05), (24, .07), (110, .12)):
        n = Image.fromarray((r.random((h // s + 2, w // s + 2)) * 255).astype("u1")).resize((w, h), Image.BICUBIC); a += (np.asarray(n) / 255 - .5) * k * (1 + old)
    a += r.normal(0, .012, a.shape); y, x = np.mgrid[0:h, 0:w]; e = np.minimum(np.minimum(x, w - x) / w, np.minimum(y, h - y) / h); a *= 1 - old * .5 * np.exp(-e * 22)
    for i in range(folds):
        p = h * (i + 1) / (folds + 1); a *= 1 - .10 * np.exp(-((y - p) / 2.2) ** 2) + .05 * np.exp(-((y - p - 5) / 3) ** 2)
    return Image.fromarray((np.clip(a[..., None] * np.array(col, "f4"), 0, 255)).astype("u1"))


def letter(text, size=(840, 1184), fs=64, font_="hand", col=(38, 30, 34), t0=0.0, rate=None, paper_=(226, 214, 188), seed=1, old=.5, top=.16, align="ra", lh=1.6):
    """Ink on paper; rate = letters a second (None: it is already written)."""
    def f(t):
        n = len(text) if rate is None else max(0, min(int((t - t0) * rate), len(text)))

        def mk():
            im = paper(*size, paper_, seed, old).copy(); ink = Image.new("L", size, 0); d = ImageDraw.Draw(ink); y = size[1] * top; left = n; W = size[0]
            for q in wrap(d, text, font(font_, fs), W * .8):
                p = q[:max(left, 0)]; left -= len(q) + 1
                if p:
                    put(d, (W * .9 if align == "ra" else W / 2 if align == "ma" else W * .1, y), p, font(font_, fs), 255, align)
                y += fs * lh
            im.paste(Image.new("RGB", size, col), mask=ImageChops.multiply(ink, paper(*size, (255, 255, 255), seed + 5, .2).convert("L"))); return im
        return (f"let{same(text)}{size}{font_}{fs}{n}{seed}", mk)
    return f


def struck(rows=7, t0=1.0, step=.45, size=(840, 1184), seed=2):
    """A list of names one cannot read (pen strokes), crossed out one after the other with black bars: names were changed."""
    r = np.random.default_rng(seed); S = [(r.uniform(.42, .7), [(r.uniform(0, 1), r.uniform(-1, 1)) for _ in range(26)]) for _ in range(rows)]

    def f(t):
        n = max(0, min(int((t - t0) / step * 5), rows * 5))

        def mk():
            im = paper(*size, (222, 212, 190), seed, .5).copy(); d = ImageDraw.Draw(im); W, H = size
            for i, (w, z) in enumerate(S):
                y = H * (.16 + i * .105); x1 = W * .88; x0 = x1 - W * w; pts = [(x1 - (x1 - x0) * k / 60, y + 12 * math.sin(k * 1.9 + i) * z[k % 26][1] + 5 * math.sin(k * .7)) for k in range(61)]; d.line(pts, fill=(40, 34, 60), width=5, joint="curve"); [d.ellipse((x - 3, y + 20, x + 3, y + 26), fill=(40, 34, 60)) for x in (x0 + 60 + 47 * q for q in range(int((x1 - x0) / 60)))]
                k = min(max(n - i * 5, 0), 5) / 5
                if k:
                    d.rectangle((x1 + 14 - (x1 - x0 + 28) * k, y - 26, x1 + 14, y + 34), fill=(14, 13, 15))
            return im
        return (f"struck{seed}{n}", mk)
    return f


def sums(rate=1.6, size=(840, 1184), seed=4):
    """Pages of mathematics written by hand, line after line."""
    L = ["x² + y² = r²", "f(x) = 3x³ − 7x + 2", "f′(x) = 9x² − 7", "∑ n = n(n+1)/2", "a·b ≡ 1 (mod p)", "p = 61 , q = 53", "n = p·q = 3233", "φ(n) = 3120", "e·d ≡ 1", "√2 ≈ 1.41421", "Δ = b² − 4ac"]
    r = np.random.default_rng(seed); J = [(r.uniform(-12, 12), r.uniform(-1.6, 1.6), r.uniform(.05, .22)) for _ in L]; fo = "/usr/share/fonts/truetype/freefont/FreeSerifItalic.ttf"; fo = fo if Path(fo).exists() else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"

    def f(t):
        n = int(2 + t * rate * 1.0) if t > 0 else 2; c = int((t * rate % 1) * 6)

        def mk():
            im = paper(*size, (230, 224, 206), seed, .3).copy(); W, H = size
            for i in range(0, H, 46):
                ImageDraw.Draw(im).line((0, i, W, i), fill=(176, 190, 206), width=2)
            for i, q in enumerate(L[:n + 1]):
                q = q if i < n else q[:int(len(q) * c / 6)]; dy, a, x = J[i]
                if q:
                    m = Image.new("L", (W, 130), 0); ImageDraw.Draw(m).text((W * x, 24), q, font=ImageFont.truetype(fo, 62), fill=235); m = m.rotate(a, Image.BICUBIC); im.paste(Image.new("RGB", (W, 130), (28, 38, 96)), (0, int(H * .04 + i * 101 + dy)), m)
            return im
        return (f"sums{seed}{n}{c}", mk)
    return f


# ------------------------------------------------------------------ maps (Natural Earth, public domain)
@functools.lru_cache(None)
def geo(name):
    d = json.loads((ROOT / "data/film3d/geo" / f"{name}.json").read_text()); out = []
    for q in d["features"]:
        g = q["geometry"]
        if g and "Line of control" not in str(q["properties"].get("FEATURECLA", q["properties"].get("featurecla"))):   # neutral maps: no lines of control
            c = g["coordinates"]; T = g["type"]; out += [np.array(p[0]) for p in c] if T == "MultiPolygon" else [np.array(c[0])] if T == "Polygon" else [np.array(c)] if T == "LineString" else [np.array(p) for p in c] if T == "MultiLineString" else []
    return out


STYLES = {"dark": dict(sea=(6, 10, 16), land=(20, 30, 42), edge=(70, 120, 160), line=(48, 74, 98), ink=(225, 235, 245), hot=(255, 84, 60)), "coast": dict(sea=(12, 34, 58), land=(74, 62, 46), edge=(214, 186, 140), line=(104, 88, 66), ink=(250, 244, 232), hot=(255, 92, 60)), "old": dict(sea=(196, 178, 142), land=(224, 208, 172), edge=(92, 68, 44), line=(150, 118, 84), ink=(52, 34, 24), hot=(176, 32, 24))}


@functools.lru_cache(12)
def map_base(lon, lat, span, size, style, states):
    """A map centred on lon, lat; span = degrees of longitude across. Mercator."""
    W, H = size; C = STYLES[style]; m = lambda p: np.degrees(np.log(np.tan(np.pi / 4 + np.radians(np.clip(p, -84, 84)) / 2))); k = W / span; y0 = m(lat); to = lambda P: np.stack([W / 2 + (P[:, 0] - lon) * k, H / 2 - (m(P[:, 1]) - y0) * k], -1); S = 2; im = Image.new("RGB", (W * S, H * S), C["sea"]); d = ImageDraw.Draw(im)   # noqa: E731
    see = lambda P: P[:, 0].max() > -40 and P[:, 0].min() < W + 40 and P[:, 1].max() > -40 and P[:, 1].min() < H + 40   # noqa: E731
    for g in geo("ne_50m_land"):
        P = to(g)
        if see(P):
            d.polygon([tuple(q) for q in P * S], fill=C["land"]); d.line([tuple(q) for q in P * S], fill=C["edge"], width=3 * S // 2)
    for g in geo("ne_50m_lakes"):
        P = to(g)
        if see(P) and np.ptp(P[:, 0]) > 3:
            d.polygon([tuple(q) for q in P * S], fill=C["sea"])
    for n, w in (("ne_50m_admin_0_boundary_lines_land", 2), *((("ne_50m_admin_1_states_provinces_lines", 1),) if states else ())):
        for g in geo(n):
            P = to(g)
            if len(P) > 1 and see(P):
                d.line([tuple(q) for q in P * S], fill=C["line"], width=w * S // (1 if n.endswith("land") else 1))
    im = im.resize(size, Image.LANCZOS)
    if style == "old":
        im = ImageChops.multiply(im, paper(W, H, (255, 250, 238), 9, .8, 2))
    return im, to


def world(lon=10, lat=22, span=300, size=(1280, 720), style="dark", points=(), links=(), t0=.4, step=.45, states=False, fs=38):
    """points = [(lon, lat, name | None)] (a name that starts with _ is written under its point), appear one after the other; links = [(i, j)] lines that grow between them once both are there."""
    def f(t):
        q = int(max(t - t0, 0) / step * 6); q = min(q, 6 * (len(points) + len(links) + 1)); b = int(t * 2.5) % 4

        def mk():
            base, to = map_base(lon, lat, span, size, style, states); im = base.copy(); d = ImageDraw.Draw(im); C = STYLES[style]; P = to(np.array([(a, c) for a, c, _ in points], float)) if points else []
            for j, (a, c) in enumerate(links):
                k = min(max(q / 6 - max(a, c) - .6, 0), 1)
                if k:
                    A, B = P[a], P[c]; n = 40; mid = (A + B) / 2 - np.array([0, (-.16 if style == "coast" else .22) * np.linalg.norm(B - A)]); pts = [tuple((1 - u) ** 2 * A + 2 * u * (1 - u) * mid + u * u * B) for u in np.linspace(0, k, n)]; d.line(pts, fill=C["hot"], width=4, joint="curve")
            for i, (x, n) in enumerate(zip(P, [p[2] for p in points])):
                k = min(max(q / 6 - i, 0), 1)
                if k:
                    r = 9 * k; e = r + 7 + 4 * b; d.ellipse((x[0] - e, x[1] - e, x[0] + e, x[1] + e), outline=tuple(int(c * .6) for c in C["hot"]), width=3); d.ellipse((x[0] - r, x[1] - r, x[0] + r, x[1] + r), fill=C["hot"]); n and k == 1 and put(d, (x[0], x[1] + (fs * .6 if n[0] == "_" else -fs * 1.75)), n.lstrip("_"), font("key", fs), C["ink"], "ma")
            return glow(im, 6, .35) if style in ("dark", "coast") else im
        return (f"map{lon}{lat}{span}{style}{same(tuple(points))}{q}{b}", mk)
    return f


def newspaper(head, sub="", name="THE DAILY NEWS", date="", size=(900, 1180), seed=6, picture=None):
    """An old front page: its title, one Arabic headline (from the story), grey text that cannot be read."""
    def mk():
        im = paper(*size, (214, 202, 172), seed, .7, 1).copy(); d = ImageDraw.Draw(im); W, H = size; ink = (36, 32, 30); d.text((W / 2, 44), name, font=font("latin", 66), fill=ink, anchor="ma"); d.line((50, 136, W - 50, 136), fill=ink, width=4); date and d.text((W / 2, 146), date, font=font("latin", 24), fill=ink, anchor="ma"); d.line((50, 184, W - 50, 184), fill=ink, width=2); y = 206
        for q in wrap(d, head, font("key", 78), W - 120):
            put(d, (W / 2, y), q, font("key", 78), ink, "ma"); y += 100
        for q in wrap(d, sub, font("text", 38), W - 160) if sub else []:
            put(d, (W / 2, y + 6), q, font("text", 38), ink, "ma"); y += 54
        y += 34; r = np.random.default_rng(seed); cw = (W - 100 - 40) / 3
        if picture:
            p = Image.open(ROOT / picture).convert("L").resize((int(cw * 2 + 20), 380)); im.paste(Image.merge("RGB", [p.point(lambda v, c=c: int(30 + v * c)) for c in (.70, .66, .55)]), (50, int(y)))
        for c in range(3):
            yy = y + (410 if picture and c < 2 else 0)
            while yy < H - 50:
                x = 50 + c * (cw + 20); d.rectangle((x, yy, x + cw * (r.uniform(.4, .8) if r.random() < .14 else 1), yy + 6), fill=(112, 104, 92)); yy += 15
        return im
    return lambda t: (f"news{same(head)}{seed}", mk)
