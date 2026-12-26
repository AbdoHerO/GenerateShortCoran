"""Things and pictures of film k07: the black pickup, a boy's bicycle, the small tracker, two chess pawns, a hole in plaster; the town round a driving car, the town map with two points, letters, a dark page, papers; and the overlays of the film (field glasses, two pictures side by side).
`data/plates3d/_bvenv/bin/python -X utf8 props_k07.py` (with bpy) writes the meshes to data/actors3d/lib; the rest needs no bpy. No real name, no real page, no real number anywhere.
"""
import math
import sys
import types
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

sys.path.insert(0, str(Path(__file__).parent))
from pictures import font, paper, put, same, wrap  # noqa: E402

RED, WHITE, INK = (255, 62, 44), (238, 240, 244), (38, 34, 40)
AHEAD, BEHIND = (-58, 58), (98, 262)


# ------------------------------------------------------------------ meshes (run once)
def bike(s, col="#b8402c"):
    """A boy's bicycle standing on its wheels along y, its front towards -y; 1.45 m long."""
    from kit_k07 import pipes, slab
    p, k, c, t = s.plain("bikepaint", col, .35, .3), s.plain("bikeblack", "#101113", .6), s.plain("bikechrome", "#a4a8ac", .25, .9), s.plain("biketyre", "#121214", .9); R = .27; F, B = np.array([0, -.50, R]), np.array([0, .50, R])
    for w in (F, B):
        a = np.linspace(0, 2 * np.pi, 40); pipes(s, [(np.stack([np.zeros(40), w[1] + R * np.cos(a), w[2] + R * np.sin(a)], -1), np.full(40, .021))], t, "back", 8, "tyre"); pipes(s, [(np.stack([np.zeros(40), w[1] + (R - .03) * np.cos(a), w[2] + (R - .03) * np.sin(a)], -1), np.full(40, .010))], c, "back", 6, "rim"); pipes(s, [(np.array([w + [.02 * (-1) ** i, 0, 0], w + [0, (R - .03) * math.cos(q), (R - .03) * math.sin(q)]]), np.full(2, .0016)) for i, q in enumerate(np.linspace(0, 2 * np.pi, 19)[:-1])], c, "back", 4, "spokes"); pipes(s, [(np.array([w - [.05, 0, 0], w + [.05, 0, 0]]), np.full(2, .018))], c, "back", 8, "hub")
    S, C, H, H2 = np.array([0, .20, .66]), np.array([0, .06, .28]), np.array([0, -.36, .70]), np.array([0, -.39, .56]); W = lambda a, b, r=.015, m=p: pipes(s, [(np.array([a, b], float), np.full(2, r))], m, "back", 10, "frame")   # noqa: E731
    W(C, S); W(C, H2, .018); W(S - [0, .02, .06], H, .016); W(H2, H + [0, 0, .07], .018)
    for x in (-.035, .035):
        W(C + [x, 0, 0], B + [x, 0, 0], .009); W(S + [x, 0, -.05], B + [x, 0, 0], .008); W(H2 + [x, 0, 0], F + [x, 0, 0], .011)
    W(S, S + [0, .03, .10], .012, c); slab(s, (.13, .24, .05), tuple(S + [0, .05, .10]), 0, k, bevel=.02); W(H + [0, 0, .06], H + [0, -.03, .16], .012, c); pipes(s, [(np.array([(-.27, -.27, .92), (-.22, -.36, .90), (-.05, -.40, .86), (.05, -.40, .86), (.22, -.36, .90), (.27, -.27, .92)]), np.full(6, .011))], c, "back", 8, "bar"); [W((sg * .27, -.27, .92), (sg * .29, -.20, .925), .017, k) for sg in (-1, 1)]
    a = np.linspace(0, 2 * np.pi, 24); pipes(s, [(np.stack([np.full(24, .05), C[1] + .085 * np.cos(a), C[2] + .085 * np.sin(a)], -1), np.full(24, .008))], c, "back", 6, "ring"); W(C + [.06, 0, 0], C + [.07, .06, -.13], .009, c); W(C - [.06, 0, 0], C + [-.07, -.06, .13], .009, c); slab(s, (.09, .07, .02), tuple(C + [.11, .06, -.145]), 0, k); slab(s, (.09, .07, .02), tuple(C + [-.11, -.06, .125]), 0, k)


def tracker(s):
    """A small black box with a magnet plate and a red lamp, 7 cm; lies flat."""
    from kit_k07 import slab
    b, m = s.plain("tbox", "#17181b", .45), s.plain("tmag", "#9da1a6", .3, .9); slab(s, (.072, .046, .020), (0, 0, .004), 0, b, bevel=.005); slab(s, (.050, .030, .004), (0, 0, 0), 0, m, bevel=.001); slab(s, (.030, .018, .0012), (-.012, 0, .0238), 0, s.plain("tlab", "#5b5e63", .6)); slab(s, (.007, .007, .0026), (.024, .010, .0236), 0, s.plain("tlamp", "#ff2a18", .3), bevel=.001)


def device(s):
    """A thin strange box with a small screen and a cable (what the man carried to the bank), 17 cm; no detail of any use."""
    from kit_k07 import pipes, slab
    b, m = s.plain("dbox", "#22252a", .4), s.plain("dmet", "#8f9499", .3, .8); slab(s, (.17, .10, .022), (0, 0, 0), 0, b, bevel=.006); slab(s, (.15, .035, .004), (0, .018, .022), 0, m, bevel=.001); slab(s, (.05, .020, .003), (-.045, -.026, .022), 0, s.plain("dglass", "#0d3a2c", .15)); slab(s, (.007, .007, .003), (.06, -.028, .022), 0, s.plain("tlamp", "#ff2a18", .3)); pipes(s, [(np.array([(.08, -.03 + i * .012, .010), (.11, -.04 + i * .018, .018), (.13, .0 + i * .02, .004), (.15, .03 - i * .03, .003)]), np.full(4, .0017)) for i in range(1)], s.plain("dwire", "#24262b", .5), "back", 6, "wire")


def pawn(col):
    """A chess pawn, 9 cm."""
    def f(s):
        from kit_k04 import lathe
        P = [(0, 0), (.026, 0), (.028, .004), (.027, .010), (.021, .015), (.022, .019), (.015, .025), (.011, .036), (.0092, .052), (.010, .057), (.0155, .060), (.0155, .063), (.010, .066)] + [(.0150 * math.sin(a), .0775 - .0150 * math.cos(a)) for a in np.radians(np.linspace(40, 180, 12))]; lathe(s, P, (0, 0, 0), s.plain("pawn", col, .22), n=48)
    return f


def make(only=None):
    import kit_k07 as k
    from props_k04 import from_blender, quad
    J = {"k07_truck": lambda: from_blender("k07_truck", lambda s: k.pickup(s, layer="car"), {"lens#fff": ("head", .02), "lens#7a": ("tail", .02)}),
         "k07_bike": lambda: from_blender("k07_bike", bike), "k07_bike2": lambda: from_blender("k07_bike2", lambda s: bike(s, "#2f6f8a")), "k07_tracker": lambda: from_blender("k07_tracker", tracker, {"tlamp": ("lamp", 1.0)}), "k07_device": lambda: from_blender("k07_device", device, {"tlamp": ("lamp", 1.0)}),
         "k07_pawn_red": lambda: from_blender("k07_pawn_red", pawn("#8e1710")), "k07_pawn_white": lambda: from_blender("k07_pawn_white", pawn("#e2dccc")), "k07_card": lambda: quad("k07_card", 1.0, 1.0, True, (.5, .5))}
    [f() for n, f in J.items() if not only or n in only]


# ------------------------------------------------------------------ pictures: helpers
def fixed(key, fn):
    """A picture that does not change."""
    return lambda t: (key, fn)


def _soft(k):
    k = min(max(k, 0.0), 1.0); return k * k * (3 - 2 * k)


def _hash(a, b, k=0):
    q = np.sin(a * 127.1 + b * 311.7 + k * 74.7) * 43758.5453; return q - np.floor(q)


# ------------------------------------------------------------------ the town round the car
def town(speed=11.0, a=AHEAD, size=(704, 176), eye=1.1, r=9.0, z=(-5.0, 7.0), seed=3, start=0.0, kind="town", fps=24):
    """What one sees round the car at night in the town: lit fronts, neon, street lamps, wet asphalt. kind "home": low dark houses with few lights; "way": an empty road out of the town (speed 0 = standing: a still picture with a slow flicker)."""
    w, h = size; th = np.radians(a[0] + (np.arange(w) + .5) / w * (a[1] - a[0])); zz = z[1] - (np.arange(h) + .5) / h * (z[1] - z[0]); TH, EL = np.meshgrid(th, (zz - eye) / r); sx, cy = np.sin(TH), np.cos(TH); sky = np.array([9, 14, 30], "f4") + np.array([34, 26, 34], "f4") * np.exp(-np.clip(EL, 0, 9) * 5)[..., None]
    dn = dict(town=(.34, .9, 9.0), home=(.07, .0, 3.4), way=(.0, .0, .0))[kind]; NE = np.array([(255, 60, 90), (70, 200, 255), (255, 176, 60), (255, 120, 200), (110, 255, 180), (255, 214, 150)], "f4")
    g = EL < 0; dist = np.where(g, eye / np.maximum(-EL, .004), 1e3); gx, gy = sx * dist, cy * dist
    def front(y):                                                  # noqa: E306   colour and place of the house fronts on both sides (and mirrored in the road)
        im = sky.copy(); W = np.zeros((h, w), bool)
        for sg in (-1, 1):
            with np.errstate(divide="ignore", invalid="ignore"):
                q = np.where(sx * sg > .03, 10.5 / (sx * sg), np.nan)
            q = np.where(q < 320, q, np.nan); yy = np.nan_to_num(cy * q) + y; zt = np.nan_to_num(eye + np.abs(EL) * q, nan=99.0); blk = np.floor(yy / 14.0); top = (dn[2] + 9 * _hash(blk, sg, seed) if kind == "town" else dn[2] * (.8 + .5 * _hash(blk, sg, seed))) * (dn[2] > 0); m = np.isfinite(q) & (zt < top) & ((yy / 14.0 - blk > .06) if kind == "town" else (yy / 14.0 - blk > .34)); u, v = np.floor(yy / 1.9), np.floor((zt - 3.4) / 2.9); fu, fv = yy / 1.9 - u, (zt - 3.4) / 2.9 - v
            if kind == "home":
                v, fv = np.zeros_like(v), (zt - .8) / 1.6
            lit = (_hash(u, v + 9 * sg, seed) < dn[0]) & (fu > .22) & (fu < .82) & (fv > .20) & (fv < .78) & (zt > (3.4 if kind == "town" else .8)); hue = _hash(u, v, seed + 2)[..., None]; k = np.exp(-np.nan_to_num(q, nan=900.) / 95)[..., None]; c = np.array([20, 22, 31], "f4") * (.7 + .6 * _hash(blk, sg, 5))[..., None] * 1.0
            c = np.where(lit[..., None], (np.array([255, 190, 112], "f4") * (1 - hue) + np.array([190, 214, 255], "f4") * hue) * .62, c)
            if dn[1]:
                sh = (zt < 3.1) & (zt > .5) & (_hash(blk, sg, seed + 7) < dn[1]) & (np.mod(yy, 14.0) > 1.6) & (np.mod(yy, 14.0) < 12.8) & (np.mod(yy, 2.8) > .16); hu = NE[(_hash(blk, sg, seed + 8) * 6).astype(int) % 6]; c = np.where(sh[..., None], hu * (.30 + .22 * _hash(np.floor(yy / 2.8), sg, 3))[..., None], c); si = (np.abs(zt - 4.0) < .16) & (np.mod(yy, 14.0) > 4) & (np.mod(yy, 14.0) < 9.5) & (_hash(blk, sg, seed + 7) < .5); c = np.where(si[..., None], NE[(_hash(blk, sg, 4) * 6).astype(int) % 6] * .95, c)
            im = np.where(m[..., None], c * k + sky * (1 - k), im); W |= m
        return im
    def mk(i):                                                     # noqa: E306
        y = start + speed * i / fps; F = front(y); rd = np.abs(gx + 1.75) < 7.2; wetk = .34 + .20 * np.sin(gx * .9 + np.sin((gy + y) * .7) * 1.6) * np.sin((gy + y) * .45); G = np.array([15, 17, 23], "f4") * (1 + 1.5 * np.exp(-dist / 14))[..., None] + F * np.clip(wetk, .08, .6)[..., None] * .8; ln = (np.abs(gx + 1.75) < .08) & (np.mod(gy + y, 9.0) < 3.2) & (dist < 90); G = np.where((ln & rd)[..., None], G + 46, G); im = np.where(g[..., None], G, F)
        for sg in (-1, 1):                                         # street lamps
            for j in range(12):
                Y = 24.0 * (j - 2) + (9 if sg > 0 else 0) - math.fmod(y, 24.0); X = 6.0 * sg; d = math.hypot(X, Y); az = math.atan2(X, Y); el = (6.6 - eye) / d
                for q in ((el, 1.0), (-(6.6 + eye) / d, .30)):
                    da = (TH - az + np.pi) % (2 * np.pi) - np.pi; e = np.hypot(da, (EL - q[0]) * (1 if q[1] > .9 else .28)); R = 1.0 / d; im = im + np.array([255, 164, 84], "f4") * (q[1] * (1.1 * np.exp(-(e / (R * .28 + .006)) ** 2) + .16 * np.exp(-e / (R * 1.5 + .03))))[..., None] * (min(1, 70 / d))
        return Image.fromarray(np.clip(im, 0, 255).astype("u1")).filter(ImageFilter.GaussianBlur(.7))
    return lambda t: (f"town{kind}{seed}{a[0]}-{int(t * fps) if speed else 0}-{start}", lambda: mk(int(t * fps) if speed else 0))


def around(view, speed=11.0, e=2.4, **k):
    """The Thing with the town round the car for a view of car_cabin."""
    from script import Thing
    b = view == "back"; return Thing("k04_ahead" if b else "k04_behind", at=(0, -.2, 0), pics={"face": town(speed, AHEAD if b else BEHIND, **k)}, emit={"face": e / 2.4}, casts=False, soft=0.0, r=9.0)


# ------------------------------------------------------------------ the map with two points
def streets(size=(1280, 720), seed=4):
    """The town from above at night: blocks, wide roads, a dark hill side (no names)."""
    W, H = size; r = np.random.default_rng(seed); im = Image.new("RGB", size, (9, 13, 24)); d = ImageDraw.Draw(im); X = np.cumsum(r.uniform(46, 104, 40)) - 60; Y = np.cumsum(r.uniform(40, 86, 30)) - 50; sk = lambda x, y: (x + .10 * (y - H / 2) + 14 * math.sin(y * .006), y - .07 * (x - W / 2) + 10 * math.sin(x * .005))   # noqa: E731
    for i in range(len(X) - 1):
        for j in range(len(Y) - 1):
            x0, x1, y0, y1 = X[i] + 5, X[i + 1] - 5, Y[j] + 5, Y[j + 1] - 5; c = (17, 24, 40) if r.random() > .10 else (18, 38, 34); d.polygon([sk(*p) for p in ((x0, y0), (x1, y0), (x1, y1), (x0, y1))], fill=c)
            for _ in range(int(r.integers(1, 6))):
                a, b = r.uniform(x0 + 3, x1 - 12), r.uniform(y0 + 3, y1 - 10); d.polygon([sk(*p) for p in ((a, b), (a + 9, b), (a + 9, b + 7), (a, b + 7))], fill=(28, 38, 60))
    for k, V in enumerate((X, Y)):
        for i, v in enumerate(V):
            big = i % 4 == 2; P = [sk(v, q) if k == 0 else sk(q, v) for q in np.linspace(-80, (H if k == 0 else W) + 80, 30)]; d.line(P, fill=(70, 78, 104) if big else (38, 46, 68), width=7 if big else 3)
    P = [(W * .02 + i * W / 29, H * (.80 - .42 * i / 29 + .05 * math.sin(i * .5))) for i in range(31)]; d.line(P, fill=(96, 84, 70), width=11); d.line(P, fill=(150, 124, 84), width=3); return im.filter(ImageFilter.GaussianBlur(.6))


ROUTES = {"hunt": ([(.30, .70), (.34, .52), (.47, .50), (.50, .33), (.66, .31), (.70, .22)], [(.22, .30), (.24, .44), (.39, .47), (.42, .62)]), "two": ([(.74, .26), (.68, .40), (.60, .42), (.58, .54)], [(.24, .74), (.33, .72), (.36, .60), (.44, .58)]), "far": ([(.30, .34), (.34, .40)], [(.66, .64), (.64, .62)])}


def citymap(kind="hunt", t0=.4, dur=6.0, size=(1280, 720), marks=(), me=True, him=True, label=None, fs=30):
    """Two points move through the town: red = the hunter, white = the teller. marks = [(u, v, text, t)] places that light up."""
    A, B = ROUTES[kind]; base = []
    def at(P, k):                                                  # noqa: E306
        P = np.array(P); L = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; q = k * L[-1]; return np.array([np.interp(q, L, P[:, 0]), np.interp(q, L, P[:, 1])]), [tuple(p) for p, l in zip(P, L) if l < q]
    def f(t):                                                      # noqa: E306
        n = int(t * 15)
        def mk():                                                  # noqa: E306
            if not base:
                base.append(streets(size))
            q = n / 15; W, H = size; im = base[0].copy(); gl = Image.new("RGB", size); d = ImageDraw.Draw(im); e = ImageDraw.Draw(gl); k = _soft((q - t0) / dur) if dur else 1.0; pu = .5 + .5 * math.sin(q * 5)
            for u, v, tx, tt in marks:
                if q > tt:
                    x, y = u * W, v * H; s = 1 + .6 * (1 - _soft((q - tt) / .5)); d.ellipse((x - 9 * s, y - 9 * s, x + 9 * s, y + 9 * s), outline=(255, 206, 130), width=4); put(d, (x, y + 16), tx, font("key", int(fs * 1.5)), (255, 222, 170), "ma") if tx else None
            for P, col, on in ((A, RED, him), (B, WHITE, me)):
                if on:
                    p, tr = at(P, k); L = [(x * W, y * H) for x, y in (*tr, tuple(p))]; d.line(L, fill=tuple(int(c * .55) for c in col), width=5) if len(L) > 1 else None; x, y = p[0] * W, p[1] * H; e.ellipse((x - 26, y - 26, x + 26, y + 26), fill=tuple(int(c * (.35 + .25 * pu)) for c in col)); R = 13 + 16 * (q * 1.1 % 1); d.ellipse((x - R, y - R, x + R, y + R), outline=tuple(int(c * (1 - q * 1.1 % 1)) for c in col), width=3); d.ellipse((x - 10, y - 10, x + 10, y + 10), fill=col)
            gl = gl.filter(ImageFilter.GaussianBlur(16)); im = Image.fromarray(np.clip(np.asarray(im, "f4") + np.asarray(gl, "f4"), 0, 255).astype("u1")); d = ImageDraw.Draw(im)
            if label:
                put(d, (W * .94, H * .07), label, font("key", 40), (232, 236, 244), "ra")
            return im
        return (f"cmap{kind}{len(marks)}{label}{n}", mk)
    return f


# ------------------------------------------------------------------ screens
def orders(t0=0.0, seed=2, size=(1024, 608)):
    """The endless list of orders at work: grey rows that move up."""
    def f(t):
        n = int(max(t - t0, 0) * 3)
        def mk():                                                  # noqa: E306
            W, H = size; im = Image.new("RGB", size, (206, 210, 214)); d = ImageDraw.Draw(im); d.rectangle((0, 0, W, 54), fill=(96, 108, 122)); put(d, (W - 30, 6), "الطلبات", font("key", 34), (240, 242, 244)); d.rectangle((0, 54, W, 92), fill=(176, 182, 188)); C = (W - 40, W - 200, W - 520, W - 760, W - 930); [put(d, (x, 58), q, font("small", 24), (60, 66, 74)) for x, q in zip(C, ("رقم", "الصنف", "الكمية", "التاريخ", ""))]
            for i in range(14):
                k = n + i; r = np.random.default_rng(k + seed); y = 96 + i * 38; d.rectangle((0, y, W, y + 37), fill=(222, 225, 228) if k % 2 else (212, 216, 220)); d.text((C[0], y + 5), str(4120 + k), font=font("latin", 24), fill=(56, 62, 70), anchor="ra"); [d.rounded_rectangle((x - q, y + 14, x, y + 23), 4, fill=(150, 156, 164)) for x, q in ((C[1], r.integers(120, 260)), (C[2], r.integers(24, 60)), (C[3], r.integers(70, 110)))]; d.rectangle((20, y + 9, 40, y + 29), outline=(120, 126, 134), width=2)
            d.rectangle((0, 96 + 38 * 6, W, 96 + 38 * 7 - 1), outline=(70, 110, 170), width=3); return im
        return (f"ord{seed}{n}", mk)
    return f


def dots(size=(1024, 580), cell=58, t0=.3, rate=3.2):
    """The dots of the screen, big as tiles: he counts them one by one."""
    def f(t):
        n = max(0, int((t - t0) * rate))
        def mk():                                                  # noqa: E306
            W, H = size; im = Image.new("RGB", size, (10, 11, 13)); d = ImageDraw.Draw(im); nx, ny = W // cell, H // cell; m = 5 * nx + 4 + n
            for j in range(ny + 1):
                for i in range(nx + 1):
                    v = .55 + .18 * _hash(np.float64(i), np.float64(j)); on = j * nx + i <= m and i < nx; [d.rectangle((i * cell + 5 + q * 16, j * cell + 5, i * cell + 18 + q * 16, j * cell + cell - 6), fill=tuple(int(c * v * (1.0 if on else .55)) for c in col)) for q, col in enumerate(((236, 96, 88), (96, 214, 120), (96, 140, 244)))]
            i, j = m % nx, m // nx; d.rectangle((i * cell + 1, j * cell + 1, i * cell + cell - 2, j * cell + cell - 2), outline=(255, 255, 255), width=5); s = f"{12407 + n:,}"; d.rounded_rectangle((W / 2 - 150, H - 112, W / 2 + 150, H - 28), 16, fill=(8, 9, 11)); d.text((W / 2, H - 70), s, font=font("latin", 54), fill=(240, 242, 246), anchor="mm"); return im
        return (f"dots{n}", mk)
    return f


def page(head, lines, t0=.5, rate=13.0, size=(1024, 640), bg=(20, 22, 27), ink=(226, 230, 236), accent=(255, 92, 70), fs=46, who=None, button=None):
    """A plain page of a net forum: a head, then a few lines that are being written."""
    text = "\n".join(lines)
    def f(t):                                                      # noqa: E306
        n = max(0, min(int((t - t0) * rate), len(text))) if rate else len(text); c = int(t * 2) % 2 if n < len(text) else 0
        def mk():                                                  # noqa: E306
            W, H = size; im = Image.new("RGB", size, bg); d = ImageDraw.Draw(im); lt = sum(bg) > 380; d.rectangle((0, 0, W, 66), fill=tuple(int(v * (.92 if lt else 1.6)) for v in bg)); [d.ellipse((28 + i * 34, 24, 46 + i * 34, 42), fill=(120, 124, 132)) for i in range(3)]; d.rounded_rectangle((150, 18, W - 40, 50), 14, fill=tuple(int(v * (.84 if lt else .7)) for v in bg)); y = 96
            if who:
                d.ellipse((W - 104, y, W - 44, y + 60), fill=(120, 126, 136)); put(d, (W - 126, y + 6), who, font("small", 30), (150, 156, 166)); y += 78
            put(d, (W - 44, y), head, font("key", fs + 8), accent); y += int((fs + 8) * 1.7); left = n
            for q in wrap(d, text, font("text", fs), W - 96):
                p = q[:max(left, 0)]; left -= len(q) + 1
                if p:
                    put(d, (W - 44, y), p, font("text", fs), ink)
                    if left <= 0 and c:
                        x = W - 44 - d.textlength(p, font=font("text", fs), direction="rtl", language="ar"); d.rectangle((x - 10, y + 10, x - 6, y + fs + 8), fill=accent)
                y += int(fs * 1.62)
            if button and n >= len(text):
                w2 = d.textlength(button, font=font("key", 34), direction="rtl", language="ar") + 70; d.rounded_rectangle((44, H - 104, 44 + w2, H - 40), 14, fill=accent); put(d, (44 + w2 - 35, H - 100), button, font("key", 34), (255, 255, 255))
            return im
        return (f"pg{same((head, text))}{n}{c}", mk)
    return f


def darkpage(text="إن كانت لديك مشكلة…", under="استأجر عامل تنظيف", t0=.6, size=(1024, 580)):
    """A black page with one line; no address, no name, nothing one could look for."""
    def f(t):
        a, b = int(12 * _soft((t - t0) / 1.0)), int(12 * _soft((t - t0 - 1.7) / 1.0)); j = int(t * 9) if int(t * 9) % 7 == 0 else 0
        def mk():                                                  # noqa: E306
            W, H = size; im = Image.new("RGB", size, (5, 5, 7)); d = ImageDraw.Draw(im); y, x = np.mgrid[0:H, 0:W]; r = np.random.default_rng(3); [d.rounded_rectangle((W * .5 - q / 2, H * .82 + i * 26, W * .5 + q / 2, H * .82 + 8 + i * 26), 4, fill=(24, 24, 28)) for i, q in enumerate((r.integers(260, 420), r.integers(140, 260)))]; put(d, (W / 2 + (3 if j else 0), H * .26), text, font("key", 74), tuple(int(v * a / 12) for v in (232, 232, 236)), "ma"); put(d, (W / 2 - (3 if j else 0), H * .48), under, font("key", 62), tuple(int(v * b / 12) for v in (240, 60, 46)), "ma"); return Image.fromarray(np.clip(np.asarray(im, "f4") + 10 * np.exp(-((x / W - .5) ** 2 + (y / H - .5) ** 2) * 5)[..., None], 0, 255).astype("u1"))
        return (f"dark{same((text, under))}{a}{b}{j}", mk)
    return f


def target(t0=.5, size=(1024, 640), head="الهدف", rows=("الاسم: أنا", "كثير الحركة", "أريد أفضل رجالكم"), stamp=None):
    """The message with his own data: a grey silhouette, a few lines, a red frame that closes round it."""
    def f(t):
        n = int(np.clip((t - t0) * 1.0 + 1, 0, len(rows))); k = int(10 * _soft((t - t0) / .9)); st = stamp and t > t0 + len(rows) * 1.0 + .6
        def mk():                                                  # noqa: E306
            W, H = size; im = Image.new("RGB", size, (16, 18, 23)); d = ImageDraw.Draw(im); cx, cy = W * .24, H * .50; d.rounded_rectangle((cx - 150, cy - 200, cx + 150, cy + 200), 10, fill=(46, 52, 62)); d.ellipse((cx - 52, cy - 116, cx + 52, cy + 14), fill=(128, 136, 148)); d.pieslice((cx - 118, cy + 24, cx + 118, cy + 330), 180, 360, fill=(128, 136, 148)); d.rectangle((cx - 150, cy + 177, cx + 150, cy + 200), fill=(46, 52, 62)); d.rectangle((cx - 160, cy + 201, cx + 160, H), fill=(16, 18, 23)); q = 230 - 7 * k
            for sx in (-1, 1):
                for sy in (-1, 1):
                    x, y = cx + sx * q * .82, cy + sy * q; d.line([(x - sx * 46, y), (x, y), (x, y - sy * 46)], fill=RED, width=6)
            put(d, (W - 60, 70), head, font("key", 66), RED); [put(d, (W - 60, 210 + i * 96), s, font("text", 48), (228, 232, 238)) for i, s in enumerate(rows[:n])]
            if st:
                put(d, (W - 60, H - 118), stamp, font("key", 54), (120, 220, 150))
            return im
        return (f"tgt{len(rows)}{same(rows)}{stamp}{n}{k}{int(bool(st))}", mk)
    return f


def account(t0=.8, dur=5.0, a=9400, b=2150, size=(1024, 640)):
    """The bank page: the sum falls."""
    def f(t):
        k = _soft((t - t0) / dur); v = int(a + (b - a) * k) // 10 * 10; m = int(np.clip((t - t0) / dur * 5, 0, 5))
        def mk():                                                  # noqa: E306
            W, H = size; im = Image.new("RGB", size, (232, 235, 238)); d = ImageDraw.Draw(im); d.rectangle((0, 0, W, 84), fill=(38, 62, 88)); put(d, (W - 40, 16), "حسابي", font("key", 44), (240, 243, 246)); put(d, (W / 2, 120), "الرصيد", font("small", 36), (100, 108, 118), "ma"); d.text((W / 2, 226), f"{v:,} $", font=font("latin", 96), fill=(190, 40, 30) if m else (40, 48, 58), anchor="mm")
            for i in range(m):
                y = 320 + i * 58; d.rounded_rectangle((60, y, W - 60, y + 48), 8, fill=(246, 247, 248)); put(d, (W - 90, y + 2), "سحب", font("small", 30), (90, 96, 104)); d.text((90, y + 24), f"- {(1300, 1550, 1240, 1660, 1500)[i]:,} $", font=font("latin", 30), fill=(190, 40, 30), anchor="lm")
            return im
        return (f"acc{v}{m}", mk)
    return f


# ------------------------------------------------------------------ papers
def dossier(t0=.4, size=(840, 1184)):
    """What the registry knows: a grey head, a name, an age, a state."""
    R = ("الاسم: مايك", "العمر: 35", "الولاية: أريزونا")
    def f(t):                                                      # noqa: E306
        k = int(np.clip((t - t0) / .9 + 1, 0, 3))
        def mk():                                                  # noqa: E306
            W, H = size; im = paper(W, H, (226, 224, 214), 12, .18).copy(); d = ImageDraw.Draw(im); d.rectangle((W * .56, 120, W * .90, 120 + W * .42), fill=(150, 152, 152)); cx, cy = W * .73, 120 + W * .19; d.ellipse((cx - 50, cy - 66, cx + 50, cy + 56), fill=(70, 74, 80)); d.pieslice((cx - 112, cy + 64, cx + 112, cy + 260), 180, 360, fill=(70, 74, 80)); d.rectangle((W * .55, 120 + W * .42, W * .92, 120 + W * .62), fill=im.getpixel((40, 500))); [d.rounded_rectangle((W * .10, 140 + i * 44, W * (.10 + q), 152 + i * 44), 5, fill=(168, 166, 158)) for i, q in enumerate((.30, .36, .24, .33, .28))]
            for i, s in enumerate(R):
                put(d, (W * .90, 540 + i * 120), s, font("key", 66), (34, 38, 46)) if i < k else d.rounded_rectangle((W * .40, 570 + i * 120, W * .90, 600 + i * 120), 8, fill=(176, 174, 166))
            [d.line((W * .10, 930 + i * 50, W * (.90 if i < 3 else .55), 930 + i * 50), fill=(186, 184, 176), width=8) for i in range(4)]; return im
        return (f"dos{k}", mk)
    return f


def slip(text="7 4 · K", size=(900, 420), seed=8, fs=190):
    """A torn piece of paper with a car's number (invented)."""
    def mk():
        im = paper(*size, (236, 230, 206), seed, .15, 0).copy(); d = ImageDraw.Draw(im); [d.line((0, y, size[0], y), fill=(176, 196, 214), width=2) for y in range(60, size[1], 58)]; d.text((size[0] / 2, size[1] / 2), text, font=font("latin", fs), fill=(30, 44, 92), anchor="mm"); return im
    return fixed(f"slip{text}", mk)


def score(steps, size=(900, 1180), seed=9):
    """The score of his game on a sheet of paper: strokes under « أنا » and « هو ». steps = [(second, side)] with side 0 = I, 1 = he."""
    def f(t):
        k = [sum(1 for a, s in steps if s == i and t >= a) for i in (0, 1)]; fr = max([a for a, s in steps if t >= a], default=-9); p = int(8 * min((t - fr) / .28, 1)) if fr > -9 else 8
        def mk():                                                  # noqa: E306
            W, H = size; im = paper(W, H, (228, 220, 198), seed, .3).copy(); d = ImageDraw.Draw(im); d.line((W / 2, 130, W / 2 + 6, H - 260), fill=(60, 56, 60), width=6); d.line((90, 300, W - 90, 292), fill=(60, 56, 60), width=6); [put(d, (x, 130), s, font("hand", 110), c, "ma") for x, s, c in ((W * .74, "أنا", (40, 44, 58)), (W * .27, "هو", (168, 32, 24)))]; last = [s for a, s in steps if t >= a][-1:] or [0]
            for i, (x, c) in enumerate(((W * .62, (40, 44, 58)), (W * .14, (168, 32, 24)))):
                for j in range(k[i]):
                    q = p / 8 if j == k[i] - 1 and i == last[0] else 1; x0 = x + (j % 5) * 52; y0 = 380 + (j // 5) * 230; d.line((x0 + 10, y0, x0 + 10 - 16 * q, y0 + 180 * q), fill=c, width=15)
            return im
        return (f"sc{seed}{k}{p}", mk)
    return f


def board(size=(1024, 1024), marks=()):
    """A game board of 8 x 8 squares, worn."""
    def mk():
        W = size[0]; n = W // 8; w = np.asarray(paper(W, W, (206, 176, 130), 21, .2, 0), "f4"); k = np.asarray(paper(W, W, (92, 58, 40), 22, .2, 0), "f4"); y, x = np.mgrid[0:W, 0:W]; m = ((x // n + y // n) % 2)[..., None]; return Image.fromarray((w * (1 - m) + k * m).astype("u1"))
    return fixed("board8", mk)


def hole(seed=2, size=(256, 256)):
    """A small round hole in plaster with cracks and dust, for k07_card (transparent round it)."""
    def mk():
        W, H = size; r = np.random.default_rng(seed); y, x = np.mgrid[0:H, 0:W]; a = np.arctan2(y - H / 2, x - W / 2); d = np.hypot(x - W / 2, y - H / 2) / (W / 2); w = sum(np.sin(a * k + p) * q for k, p, q in zip((3, 5, 9, 14), r.uniform(0, 6, 4), (.06, .05, .04, .02))); chip = d < .40 + w * 1.4; core = d < .15 + w * .3; c = np.zeros((H, W, 4), "f4"); c[..., :3] = np.where(core[..., None], (14, 10, 9), np.where(chip[..., None], np.array([206, 194, 176]) * (.72 + .5 * np.clip((y - H / 2) / H + .5, 0, 1))[..., None], (60, 44, 36))); im = np.where(chip, 255, np.clip(120 * np.exp(-((d - .40) / .12) ** 2), 0, 255)); c[..., 3] = im; I = Image.fromarray(np.clip(c, 0, 255).astype("u1"), "RGBA"); e = ImageDraw.Draw(I)
        for i in range(6):
            q = r.uniform(0, 6.28); P = [(W / 2 + W * .5 * (.34 + .13 * j) * math.cos(q + r.normal(0, .10)), H / 2 + H * .5 * (.34 + .13 * j) * math.sin(q + r.normal(0, .10))) for j in range(5)]; e.line(P, fill=(40, 28, 24, 230), width=2)
        return I.filter(ImageFilter.GaussianBlur(.6))
    return fixed(f"hole{seed}", mk)


def forsale(size=(900, 620)):
    def mk():
        im = paper(*size, (232, 224, 196), 31, .5, 0).copy(); d = ImageDraw.Draw(im); put(d, (size[0] / 2, 70), "سيارة", font("title", 170), (156, 34, 26), "ma"); put(d, (size[0] / 2, 300), "للبيع", font("title", 190), (156, 34, 26), "ma"); return im
    return fixed("forsale", mk)


# ------------------------------------------------------------------ overlays
_I = {}


def _get(k, fn):
    if k not in _I:
        _I[k] = fn()
    return _I[k]


def glasses(hour="04:02", sway=1.0):
    """Two round fields, a dark mask, a fine scale and the hour: he looks through field glasses."""
    def mk():
        y, x = np.mgrid[0:1080:2, 0:1920:2]; d = np.minimum(np.hypot((x - 700) / 600, (y - 540) / 520), np.hypot((x - 1220) / 600, (y - 540) / 520)); a = np.clip((d - .90) / .12, 0, 1); a = a * a * (3 - 2 * a); im = np.zeros((540, 960, 4), "u1"); im[..., 3] = (a * 253).astype("u1"); im[..., 2] = 4; I = Image.fromarray(im).resize((2080, 1170), Image.BICUBIC); d = ImageDraw.Draw(I); [d.line((1040 + i * 44, 1030 - (16 if i % 5 else 30), 1040 + i * 44, 1030), fill=(255, 90, 64, 120), width=2) for i in range(-9, 10)]; return I
    def f(E, t, d):                                                # noqa: E306
        E.text("k07glass", _get("glass", mk), -80 + sway * 11 * math.sin(t * .9) + 4 * math.sin(t * 2.3), -45 + sway * 8 * math.sin(t * 1.2 + 1), 1.0)
        if hour:
            from texts import img
            E.text("k07gh" + hour, _get("gh" + hour, lambda: img(hour, "latin", 40, (255, 120, 90))), 900, 940, .85)
    return f


_FILMS = {}


def split(other, side="left", line=True, tilt=70):
    """Two pictures side by side: this shot and `other` (a Shot; its t is ignored). `side` = the side on which this shot stays. The dark line between them leans by `tilt` pixels."""
    def f(E, t, d):
        if not hasattr(E, "picture"):                              # the check with a pen: only notes that something moves here
            E.text(f"split{same((other.set, other.plate, side))}{int(t * 12)}", Image.new("RGBA", (8, 8)), 0, 0); return
        import script
        k = id(other); own = E.read(); own = own if isinstance(own, np.ndarray) else np.frombuffer(own, "u1"); W, H = E.w, E.h; own = own.reshape(H, W, -1)[..., :3]
        if k not in _FILMS:
            other.t = 0.0; _FILMS[k] = script.Film(E, types.SimpleNamespace(FILM=dict(shots=[other], duration=d, look=getattr(E, "_look7", {}))))
        F = _FILMS[k]; E.picture(F.moment(other, t)); y, x = np.mgrid[0:H, 0:W]; m = W / 2 + tilt * W / 1920 * (y / H - .5) * -2; a = np.clip((m - x) * (1 if side == "left" else -1) + .5, 0, 1); im = np.dstack([own, (a * 255).astype("u1")]); q = ("k07split", k); old = E.texts.pop(q, None)
        if old:
            old[0].release()
        I = Image.fromarray(im.astype("u1"), "RGBA").resize((1920, 1080)) if (W, H) != (1920, 1080) else Image.fromarray(im.astype("u1"), "RGBA"); E.text(q, I, 0, 0)
        if line:
            E.text("k07line", _get("line", lambda: _line(tilt)), 0, 0)
        o = E.texts.pop(q, None)
        if o:
            o[0].release()
    f.other = other; return f


def _line(tilt):
    I = Image.new("RGBA", (1920, 1080), (0, 0, 0, 0)); ImageDraw.Draw(I).line((960 + tilt, 0, 960 - tilt, 1080), fill=(6, 6, 9, 255), width=12); return I


if __name__ == "__main__":
    make(sys.argv[1:])
