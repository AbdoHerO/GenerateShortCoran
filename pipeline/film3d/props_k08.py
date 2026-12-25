"""Things of film k08 that move or change: the door of the desert hut, a flame, a bank note, the sand round a driving car, a map without borders, pages and cards, the hand before the lens.
`python props_k08.py` (with bpy) writes the meshes to data/actors3d/lib; things() does it when they are missing. The picture functions need no bpy."""
import math
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

sys.path.insert(0, str(Path(__file__).parent))
LIB = Path(__file__).resolve().parents[2] / "data/actors3d/lib"


# ------------------------------------------------------------------ meshes (run once)
def door(s):
    """The leaf of the hut's door: upright grey boards on two cross pieces, a rope for a handle. Hinge at 0, 0; it reaches to x = -.93; its outside looks towards -y."""
    from kit import slab
    from kit_k08 import lathe
    r = np.random.default_rng(9); a = 0.0; C = ("#6f5b47", "#7b6650", "#635040")
    while a < .92:
        w = min(float(r.uniform(.13, .19)), .93 - a); s.box(-a - w + .007, -.015, .05 + float(r.uniform(-.02, .02)), -a, .015, 1.98 + float(r.uniform(-.02, .02)), s.plain("dw" + C[int(r.integers(0, 3))], C[int(r.integers(0, 3))], .92), bevel=.004); a += w
    for z in (.35, 1.55):
        s.box(-.90, .015, z, -.03, .045, z + .12, s.plain("dcross", "#54442f", .9), bevel=.005); s.box(-.90, -.02, z, -.03, -.013, z + .02, s.plain("dcross", "#54442f", .9))
    lathe(s, [(.012, 0), (.012, .16)], (-.84, -.035, .98), s.plain("drope", "#a58b5e", .95), n=8)


def ball(s):
    """A round cushion of embroidered silk (.5 m)."""
    from kit_k08 import lathe
    lathe(s, [(.001, 0), (.20, .01), (.255, .06), (.26, .12), (.20, .19), (.02, .215), (.001, .205)], (0, 0, 0), s.plain("silk8", "#8d2430", .5)); lathe(s, [(.256, .08), (.264, .09), (.256, .10)], (0, 0, 0), s.plain("gold8", "#c08a34", .35, .8)); lathe(s, [(.03, .19), (.035, .215), (.001, .225)], (0, 0, 0), s.plain("gold8", "#c08a34", .35, .8))


def wax(s):
    """A candle .2 m high that stands on a tin dish, with runs of wax."""
    from kit_k08 import lathe
    lathe(s, [(.001, 0), (.050, 0), (.058, .010), (.052, .010), (.044, .004), (.001, .004)], (0, 0, 0), s.plain("dish8", "#7a6a50", .4, .7)); lathe(s, [(.032, .003), (.027, .010), (.0245, .03), (.024, .185), (.022, .196), (.012, .192), (.001, .190)], (0, 0, 0), s.plain("wax8", "#e6d2a4", .45)); lathe(s, [(.0016, .188), (.0016, .204), (.0005, .205)], (0, 0, 0), s.plain("wick8", "#1c1410", .9))
    for x, y, h in ((.024, .004, .11), (-.012, .021, .14), (.006, -.024, .08)):
        lathe(s, [(.004, h), (.0052, h + .012), (.003, h + .03), (.002, .19)], (x, y, 0), s.plain("wax8", "#e6d2a4", .45))


def headcloth(s, jewel=False):
    """A wound head cloth (sits on a head: origin at the middle of the skull, metres; it covers the hair down to the forehead)."""
    from kit_k04 import pipes
    from kit_k08 import lathe
    c = s.plain("cloth8", "#d9cba8", .9); a = np.linspace(0, 2 * np.pi, 48)
    for k, (z, R) in enumerate(((-.012, .083), (.006, .091), (.020, .097), (.036, .099), (.050, .097), (.066, .090), (.080, .078), (.092, .060))):      # each turn leans another way: it is wound, not stacked
        q = 2.4 * k; pipes(s, [(np.stack([R * np.cos(a), 1.16 * R * np.sin(a) + .006, z - .30 * R * np.sin(a) + .017 * np.cos(a + q)], -1), .0205 + .003 * np.cos(2 * a + q))], c, n=9)
    lathe(s, [(.088, .02), (.092, .05), (.075, .088), (.045, .108), (.001, .114)], (0, .006, 0), c, n=28, squash=1.14).rotation_euler = (math.radians(-14), 0, 0)
    if jewel:
        g = s.plain("gold8", "#d29a3c", .28, 1.0); lathe(s, [(.001, 0), (.016, .003), (.019, .010), (.012, .016), (.001, .018)], (0, 0, 0), g, n=16, name="pin"); o = s.layers["back"][-1]; o.rotation_euler = (math.radians(90), 0, 0); o.location = (0, -.128, .066)
        lathe(s, [(.001, 0), (.007, .003), (.001, .012)], (0, 0, 0), s.plain("ruby8", "#a01020", .1), n=10, name="stone"); o = s.layers["back"][-1]; o.rotation_euler = (math.radians(90), 0, 0); o.location = (0, -.142, .066)


THINGS = {"k08_door": door, "k08_cushion": ball, "k08_turban": headcloth, "k08_crown": lambda s: headcloth(s, True), "k08_candle": wax}


def things(force=False, only=None):
    from props_k04 import from_blender, quad, ring
    todo = [n for n in THINGS if (force or not (LIB / f"{n}.npz").exists()) and (only is None or n in only)]
    for n in todo:
        from_blender(n, THINGS[n])
    if not (LIB / "k04_flame.npz").exists():
        Image.new("RGBA", (8, 8), (255, 255, 255, 255)).save(LIB / "_white.png"); quad("k04_flame", .62, .80, True, (.5, .02), 1.0)
    if not (LIB / "k04_card.npz").exists():
        quad("k04_card", 1.0, 1.0, True, (.5, .5))
    if not (LIB / "k04_ahead.npz").exists():
        ring("k04_ahead", -58, 58, n=48); ring("k04_behind", 98, 262, n=64)


# ------------------------------------------------------------------ things on a body
def on_head(name, at=(0, -.006, .098), rz=0.0, s=1.0, bone="head"):
    """The 4x4 matrix that sets a thing on the head of this person (metres from the joint of the head: right, back, up, in the rest pose)."""
    import json
    z = np.load(LIB / f"{name}.npz"); B = json.loads(str(z["bones"])) if "bones" in z.files else None; B = B or [str(b) for b in z["names"]]; R = z["rest"][B.index(bone)]; a = math.radians(rz); M = np.eye(4); M[:3, :3] = np.array([[math.cos(a), -math.sin(a), 0], [math.sin(a), math.cos(a), 0], [0, 0, 1]]) * s; M[:3, 3] = R[:3, 3] + np.array(at); return np.linalg.inv(R) @ M


# ------------------------------------------------------------------ pictures
def sandsea(kind="noon", speed=9.0, a=(-58, 58), size=(704, 176), eye=1.1, r=9.0, z=(-5.0, 7.0), seed=3, start=0.0):
    """What one sees round the car between dunes: two ruts, rippled sand, three rows of dunes with a lit and a shadow side. kind: noon, gold (late sun)."""
    from props_k04 import _bumps
    w, h = size; th = np.radians(a[0] + (np.arange(w) + .5) / w * (a[1] - a[0])); zz = z[1] - (np.arange(h) + .5) / h * (z[1] - z[0]); TH, EL = np.meshgrid(th, (zz - eye) / r); sx, cy = np.sin(TH), np.cos(TH); c = lambda q: np.array(q, np.float32)   # noqa: E731
    P = dict(noon=dict(sky=((112, 158, 206), (226, 222, 206)), lit=(228, 188, 134), dark=(168, 124, 82), ground=(214, 172, 120), rut=(150, 112, 74)), gold=dict(sky=((108, 128, 168), (248, 200, 140)), lit=(236, 162, 92), dark=(122, 76, 60), ground=(206, 142, 86), rut=(128, 82, 56)))[kind]
    base = c(P["sky"][0]) + (c(P["sky"][1]) - c(P["sky"][0])) * np.clip(1 - EL * 1.7, 0, 1)[..., None] ** 1.5; g = EL < -.004; dist = np.where(g, eye / np.maximum(-EL, .004), 1e3); gx, gy = sx * dist, cy * dist; hz = c(P["sky"][1]) * .97; rows = []
    far = _bumps(np.degrees(TH) + 500, seed + 2, 17.0); fh = .05 + .10 * far; base = np.where((EL < fh)[..., None], c(P["lit"]) * .55 + hz * .45, base).astype(np.float32)
    for L, top, wd in ((95.0, 25.0, 74.0), (46.0, 13.5, 41.0), (17.0, 3.6, 20.0)):
        for sd in (-1, 1):
            with np.errstate(divide="ignore", invalid="ignore"):
                q = L / np.where(sx * sd > .02, sx * sd, np.nan)
            ok = np.isfinite(q) & (q < 420); q = np.where(ok, q, 0); rows.append((ok, cy * q, eye + EL * q, top, wd, seed + int(L) + (50 if sd > 0 else 0), q))
    def mk(i):                                                     # noqa: E306
        y = start + speed * i / 24.0; im = base.copy(); Y = gy + y; X = gx + .5 * np.sin(Y * .05); n = .5 + .5 * np.sin(Y * 5.5 + 1.6 * np.sin(X * 1.3 + Y * .2)) * np.exp(-dist / 9); m = .5 + .5 * np.sin(X * .6 + np.sin(Y * .4) * 2); col = c(P["ground"]) * (.86 + .10 * n + .12 * m)[..., None]; rt = np.abs(np.abs(X) - .72) < .15; col = np.where(rt[..., None], c(P["rut"]) * (.92 + .12 * m)[..., None], col); k = np.exp(-dist / 150)[..., None]; im = np.where(g[..., None], col * k + hz * (1 - k), im)
        for ok, yy, zt, top, wd, sd, q in rows:
            v = yy + y; b = lambda o: _bumps(v + o, sd, wd, 1.25) * .8 + .2 * _bumps(v + o, sd + 5, wd * .3)   # noqa: E731
            hh = top * b(0.0); sl = (b(wd * .03) - b(-wd * .03)) * 9; ms = ok & (zt < hh) & (zt > 0); u = np.clip(zt / np.maximum(hh, .1), 0, 1); e = 1 / (1 + np.exp(-(sl + (u - .55) * 1.5 + .5 * np.sin(v * .5 + zt * 1.4)) * 5)); cc = c(P["dark"]) + (c(P["lit"]) - c(P["dark"])) * e[..., None]; kk = np.exp(-q / 260)[..., None]; im = np.where(ms[..., None], cc * kk + hz * (1 - kk), im)
        return Image.fromarray(np.clip(im, 0, 255).astype("u1")).filter(ImageFilter.GaussianBlur(.9))
    name = f"sea{kind}{speed}{a[0]}{seed}{start}"; return lambda t: (f"{name}-{int(t * 24)}", lambda: mk(int(t * 24)))


def _to(size, lon0, lon1, lat0):
    k = size[0] / (lon1 - lon0); c = math.cos(math.radians(lat0 + 2.6)); return lambda lon, lat: ((lon - lon0) * k, size[1] - (lat - lat0) * k / c)


RABAT, CASA, SOMEWHERE = (-6.84, 34.02), (-7.59, 33.57), (-4.35, 31.35)


def route(t0=.4, leg=(True, False), size=(1280, 720), seed=3):
    """An old map with the coast only (no borders): the way from Rabat to Casablanca, then to a place in the desert that has no name."""
    from pictures import font, geo, paper, put
    B = {}

    def base():
        if "b" not in B:
            to = _to(size, -11.4, .4, 30.05); im = paper(*size, (206, 190, 154), seed, .5, 0).copy(); sea = Image.new("L", size, 255); d = ImageDraw.Draw(sea)
            for p in geo("ne_50m_land"):
                if (p[:, 0].min() < 2) and (p[:, 0].max() > -13) and (p[:, 1].max() > 28) and (p[:, 1].min() < 38):
                    d.polygon([to(*q) for q in p], fill=0)
            tint = Image.new("RGB", size, (150, 164, 158)); im = Image.composite(Image.blend(im, tint, .62), im, sea); d = ImageDraw.Draw(im); E = sea.filter(ImageFilter.FIND_EDGES).point(lambda v: 255 if v > 60 else 0)
            for k in (1, 2, 3):
                s = sea.filter(ImageFilter.GaussianBlur(5 * k)).point(lambda v: 90 if 118 < v < 134 else 0); im.paste((110, 124, 120), (0, 0), Image.composite(s, Image.new("L", size, 0), sea))
            im.paste((74, 58, 44), (0, 0), E.filter(ImageFilter.MaxFilter(3))); r = np.random.default_rng(seed)
            for _ in range(150):                                     # small dunes and hills
                lon, lat = r.uniform(-7.2, -.6), r.uniform(30.2, 32.2); x, y = to(lon, lat); w = r.uniform(9, 20)
                if lat < 32.3 - abs(lon + 3.6) * .22:
                    d.arc((x - w, y - w * .5, x + w, y + w * .6), 190, 330, fill=(140, 108, 70), width=2)
            for i in range(26):
                lon = -8.6 + i * .235; lat = 31.0 + i * .062 + .10 * math.sin(i * 1.9); x, y = to(lon, lat); q = 10 + 5 * math.sin(i * 2.3) ** 2; d.line([(x - q, y + q), (x, y - q), (x + q, y + q)], fill=(104, 82, 60), width=3)
            a, b = to(-10.4, 34.9); d.line((a, b - 44, a, b + 44), fill=(74, 58, 44), width=3); d.line((a - 30, b, a + 30, b), fill=(74, 58, 44), width=2); d.polygon([(a, b - 58), (a - 9, b - 34), (a + 9, b - 34)], fill=(74, 58, 44)); B["b"] = (im, to)
        return B["b"]

    def f(t):
        n = int(max(t - t0, 0) * 15)

        def mk():
            b, to = base(); im = b.copy(); d = ImageDraw.Draw(im); red, ink = (150, 34, 26), (44, 32, 28); q = n / 15; A, C, S = to(*RABAT), to(*CASA), to(*SOMEWHERE)
            def way(P, k):                                           # noqa: E306
                P = np.array(P); L = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; e = L[-1] * min(max(k, 0), 1); s = np.arange(0, e, 17.0)
                for u in s:
                    p = [np.interp(v, L, P[:, j]) for v in (u, min(u + 10, e)) for j in (0, 1)]; d.line(p, fill=red, width=7)
                return tuple(np.interp(e, L, P[:, j]) for j in (0, 1))
            def spot(p, name, dx, dy, an):                           # noqa: E306
                d.ellipse((p[0] - 12, p[1] - 12, p[0] + 12, p[1] + 12), fill=red, outline=(236, 224, 196), width=4); put(d, (p[0] + dx, p[1] + dy), name, font("key", 44), ink, an)
            m = lambda u, v, o: ((u[0] * .5 + v[0] * .5) + o[0], (u[1] * .5 + v[1] * .5) + o[1])   # noqa: E731
            if leg[0]:
                h = way([A, m(A, C, (-7, -3)), C], q / 2.2); spot(A, "الرباط", 24, -56, "la")
                if q > 2.1:
                    spot(C, "الدار البيضاء", -24, -50, "ra")
            else:
                spot(A, "الرباط", 24, -56, "la"); spot(C, "الدار البيضاء", -24, -50, "ra")
            if leg[1]:
                h = way([C, (C[0] + 90, C[1] + 60), (C[0] + 200, C[1] + 78), m(C, S, (40, 14)), (S[0] - 60, S[1] - 66), S], q / 4.0)
                if q > 3.9:
                    e = 34 + 5 * math.sin(q * 4); d.ellipse((S[0] - e, S[1] - e, S[0] + e, S[1] + e), outline=red, width=5); put(d, (S[0], S[1] - 128), "؟", font("key", 64), red, "ma")
                    return im
            d.ellipse((h[0] - 9, h[1] - 9, h[0] + 9, h[1] + 9), fill=(236, 224, 196), outline=red, width=5); return im
        return (f"route{leg}{min(n, 90) if n < 90 else 90 + n % 24}", mk)
    return f


def notes(head, lines, t0=.3, rate=17.0, size=(840, 1100), ring=None, seed=5, col=(34, 40, 78)):
    """A page of a reporter's note book, ruled, written by hand; a line that begins with « - » is struck out; ring = the number of the line he circles at the end."""
    from pictures import font, paper, put
    T = [head] + list(lines)

    def f(t):
        n = int(max(t - t0, 0) * rate); total = sum(len(x) for x in T); rg = min(max((n - total - 5) / 12, 0), 1) if ring is not None else 0; n = min(n, total)

        def mk():
            W, H = size; im = paper(W, H, (232, 226, 206), seed, .06, 0).copy(); d = ImageDraw.Draw(im); [d.line((30, y, W - 30, y), fill=(168, 184, 200), width=2) for y in range(190, H - 40, 86)]; d.line((W - 96, 30, W - 96, H - 30), fill=(196, 120, 112), width=3); left = n
            for x in range(46, W - 30, 44):
                d.ellipse((x - 9, 18, x + 9, 36), fill=(50, 46, 44))
            for i, x in enumerate(T):
                s = x[:max(left, 0)]; left -= len(x); cut = s.startswith("-"); s2 = s.lstrip("-").strip()
                if not s2:
                    continue
                y = 100 if i == 0 else 190 + (i - 1) * 86 + 12; fo = font("hand", 62 if i == 0 else 52); put(d, (W - 118, y), s2, fo, (150, 34, 30) if i == 0 else col, "ra"); L = d.textlength(s2, font=fo, direction="rtl", language="ar")
                if cut and left >= 0:
                    d.line((W - 112, y + 44, W - 124 - L, y + 38), fill=(150, 34, 30), width=5)
                if ring == i and rg > 0:
                    d.arc((W - 150 - L, y - 6, W - 96, y + 84), -90, -90 + 372 * rg, fill=(150, 34, 30), width=6)
            return im
        return (f"notes{head}{seed}{n}{int(rg * 12)}", mk)
    return f


def article(head, t0=.4, rate=16.0, size=(1024, 640), body=9, back=None):
    """A page he writes on his computer: a headline, then grey lines that grow; back = second from which he deletes the headline again."""
    from pictures import font, put

    def f(t):
        n = int(max(t - t0, 0) * rate); q = min(n, len(head)); g = min(max(n - len(head) - 4, 0), body * 14)
        if back is not None and t > back:
            q = max(len(head) - int((t - back) * 22), 0)
        on = int(t * 2.2) % 2

        def mk():
            W, H = size; im = Image.new("RGB", size, (222, 226, 232)); d = ImageDraw.Draw(im); d.rectangle((0, 0, W, 54), fill=(58, 70, 92)); d.rectangle((150, 78, W - 150, H), fill=(250, 250, 248)); fo = font("key", 54); put(d, (W - 200, 116), head[:q], fo, (30, 32, 40), "ra"); L = d.textlength(head[:q], font=fo, direction="rtl", language="ar") if q else 0
            if on:
                d.rectangle((W - 208 - L, 122, W - 204 - L, 182), fill=(180, 40, 40))
            r = np.random.default_rng(4)
            for i in range(body):
                k = min(max(g - i * 14, 0), 14) / 14; w = (W - 420) * (1 if i % 4 != 3 else .6) * k
                if w > 4:
                    x = W - 200; e = x - w
                    while x > e:
                        a = float(r.uniform(26, 96)); d.rounded_rectangle((max(x - a, e), 216 + i * 44, x, 232 + i * 44), 6, fill=(120, 124, 134)); x -= a + 12
            return im
        return (f"art{head}{q}{g}{on}", mk)
    return f


def money(seed=2):
    """A folded bank note: only its colour and the number, no real design."""
    from pictures import font
    def mk():                                                      # noqa: E306
        W, H = 900, 440; r = np.random.default_rng(seed); y, x = np.mgrid[0:H, 0:W]; a = np.array([150, 122, 92.0]) + 26 * np.sin(x * .02 + 2 * np.sin(y * .018))[..., None] * np.array([.6, .5, .3]) + 12 * np.sin((x + y) * .35)[..., None]; im = Image.fromarray(np.clip(a + r.normal(0, 4, a.shape), 0, 255).astype("u1")); d = ImageDraw.Draw(im); d.rectangle((18, 18, W - 18, H - 18), outline=(92, 62, 44), width=6)
        [d.ellipse((W * .5 - 40 * k, H * .5 - 40 * k, W * .5 + 40 * k, H * .5 + 40 * k), outline=(110, 74, 52), width=4) for k in (1, 2, 3, 4)]; d.text((60, 40), "100", font=font("latin", 110), fill=(84, 48, 34)); d.text((W - 60, H - 40), "100", font=font("latin", 110), fill=(84, 48, 34), anchor="rs"); return im
    return lambda t: (f"money{seed}", mk)


# ------------------------------------------------------------------ over the finished picture
def hand_over(t0, t1, out=None, side=1, col=(30, 17, 12)):
    """A hand comes before the lens (t0..t1), quite out of focus, until everything is dark; out = (from, to): it goes away again."""
    W, H = 3000, 2100; K = "k08hand"
    def mk():                                                      # noqa: E306
        w, h = W // 5, H // 5; a = Image.new("L", (w, h), 0); d = ImageDraw.Draw(a); cx, cy = w * .52, h * .60; d.ellipse((cx - 130, cy - 120, cx + 130, cy + 150), fill=255); d.polygon([(cx - 88, cy + 60), (cx + 88, cy + 60), (cx + 78, h + 40), (cx - 78, h + 40)], fill=255)
        for i, (x, l, an) in enumerate(((-96, 150, -14), (-36, 190, -4), (28, 184, 5), (88, 142, 15))):
            q = math.radians(an); p0 = (cx + x, cy - 60); p1 = (cx + x + l * math.sin(q), cy - 60 - l * math.cos(q)); d.line([p0, p1], fill=255, width=56); d.ellipse((p1[0] - 28, p1[1] - 28, p1[0] + 28, p1[1] + 28), fill=255)
        p0, p1 = (cx - 90, cy + 40), (cx - 205, cy - 50); d.line([p0, p1], fill=255, width=60); d.ellipse((p1[0] - 30, p1[1] - 30, p1[0] + 30, p1[1] + 30), fill=255); a = a.filter(ImageFilter.GaussianBlur(17)); y, x = np.mgrid[0:h, 0:w]; s = np.exp(-(((x - cx) / 150) ** 2 + ((y - cy) / 170) ** 2)); e = np.asarray(a).astype("f4") / 255; rim = np.clip(4 * e * (1 - e), 0, 1)
        c = np.array(col, "f4")[None, None] * (.55 + .5 * s[..., None]) + np.array([96, 48, 26.0])[None, None] * (rim * .8)[..., None]; im = np.dstack([np.clip(c, 0, 255), np.clip(e * 1.1, 0, 1) * 255]).astype("u1"); im = Image.fromarray(im, "RGBA"); return (im if side > 0 else im.transpose(Image.FLIP_LEFT_RIGHT)).resize((W, H), Image.BICUBIC)
    def f(E, t, d):                                                # noqa: E306
        from texts import _get
        if out and t > out[1] or t < t0:
            return
        k = min(max((t - t0) / max(t1 - t0, .01), 0), 1); k = k * k * (3 - 2 * k); g = min(max((t - out[0]) / (out[1] - out[0]), 0), 1) if out else 0; g = g * g * (3 - 2 * g); x = -W * .52 + E.w / 2 + side * (1 - k) * E.w * 1.25 - side * g * E.w * 1.35; y = -H * .60 + E.h / 2 + (1 - k) * E.h * .75 + g * E.h * .35; dark = min(max((t - t0) / max(t1 - t0, .01) - .55, 0) / .45, 1) * (1 - min(g * 2.2, 1))
        E.text(K + str(side), _get(K + str(side), mk), x, y, 1.0)
        if dark > 0:
            E.text("k08black", _get("k08black", lambda: Image.new("RGBA", (64, 36), (3, 2, 3, 255)).resize((1920, 1080))), 0, 0, dark)
    return f


def dust(n=60, seed=1, col=(255, 214, 150), a=.5, up=.012, area=(0, 1, 0, 1)):
    """Motes that float slowly in warm light."""
    r = np.random.default_rng(seed); P = r.random((n, 5))
    def dot():                                                     # noqa: E306
        y, x = np.mgrid[-1:1:33j, -1:1:33j]; q = np.clip(1 - np.hypot(x, y), 0, 1) ** 2; im = np.zeros((33, 33, 4), "u1"); im[..., :3] = col; im[..., 3] = (q * 255).astype("u1"); return Image.fromarray(im)
    def f(E, t, d):                                                # noqa: E306
        from texts import _get
        im = _get(("k08dot", col), dot)
        for i, (x, y, s, p, v) in enumerate(P):
            k = int(6 + 20 * s * s); X = (area[0] + (area[1] - area[0]) * ((x + .02 * math.sin(t * (.3 + v * .5) + p * 6)) % 1)) * E.w; Y = (area[2] + (area[3] - area[2]) * ((y - up * t * (.4 + v)) % 1)) * E.h; E.text(("k08dot", col, k), _get(("k08dot", col, k), lambda: im.resize((k, k), Image.BICUBIC)), X, Y, a * (.35 + .65 * s) * (.6 + .4 * math.sin(t * (1 + v) + p * 6)))
    return f


if __name__ == "__main__":
    things(True, sys.argv[1:] or None)
