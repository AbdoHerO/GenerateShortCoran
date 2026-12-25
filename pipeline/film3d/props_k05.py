"""Things of film k05 that move or change (the iron chest with its lid, chain, lock and cloth, the big key, old books, the hanging lamp of the cellar, a rocking chair, a tray) and its pictures: pages nobody can read, the book card, the turned page, the house cut open, papers.
`python props_k05.py` (with bpy) writes the meshes to data/actors3d/lib; things() does it when they are missing. The picture functions need no bpy. No sign, star, circle or readable spell anywhere."""
import math
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

sys.path.insert(0, str(Path(__file__).parent))
LIB = Path(__file__).resolve().parents[2] / "data/actors3d/lib"
W, D, H = 1.12, .62, .52                                             # the chest: its body; the lid is .16 m high and turns round (0, D / 2, H)


# ------------------------------------------------------------------ meshes (run once)
def _iron(s):
    return s.plain("k5iron", "#4a3f38", .55, .35), s.plain("k5band", "#2a2523", .45, .5), s.plain("k5rivet", "#6a5648", .4, .6)


def box(s, inside=True):
    """The body of the chest, open above; its front looks towards -y."""
    a, b, c = _iron(s); w, d, t = W / 2, D / 2, .03
    for q in ((-w, -d, 0, w, -d + t, H), (-w, d - t, 0, w, d, H), (-w, -d + t, 0, -w + t, d - t, H), (w - t, -d + t, 0, w, d - t, H), (-w, -d, .0, w, d, .05)):
        s.box(*q, a, bevel=.004)
    for z0, z1 in ((.0, .06), (H - .07, H)):
        s.box(-w - .012, -d - .012, z0, w + .012, -d, z1, b, bevel=.003); s.box(-w - .012, -d, z0, -w, d, z1, b, bevel=.003); s.box(w, -d, z0, w + .012, d, z1, b, bevel=.003); s.box(-w - .012, d, z0, w + .012, d + .012, z1, b, bevel=.003)
    for x in (-w + .06, -.19, .19, w - .06):
        s.box(x - .035, -d - .020, 0, x + .035, -d - .010, H, b, bevel=.003); [s.box(x - .011, -d - .032, z - .011, x + .011, -d - .018, z + .011, c, bevel=.006) for z in (.10, .19, .28, .37, .45)]
    s.box(-.085, -d - .030, H - .20, .085, -d - .014, H - .03, c, bevel=.012); s.box(-.012, -d - .034, H - .14, .012, -d - .028, H - .08, s.plain("k5hole", "#050404", .9))
    for sg in (-1, 1):                                                  # the handles
        s.box(sg * (w + .05) - .012, -.10, .30, sg * (w + .05) + .012, .10, .325, b, bevel=.008); [s.box(min(sg * w, sg * (w + .06)), y - .012, .30, max(sg * w, sg * (w + .06)), y + .012, .325, b, bevel=.005) for y in (-.10, .10)]


def lid(s):
    """The lid; its hinge is the origin (it closes towards -y; tilt (-100, 0) = open)."""
    from kit_k04 import fast
    a, b, c = _iron(s); w, n = W / 2 + .008, 14; P = [(-D * (i / n) - .0, .015 + .145 * math.sin(math.pi * (i / n)) ** .62) for i in range(n + 1)]
    V = [(x, y, z) for x in (-w, w) for y, z in P]; F = [(i, i + 1, n + 2 + i, n + 1 + i) for i in range(n)] + [tuple(range(n, -1, -1)), tuple(range(n + 1, 2 * n + 2))]; s.mesh("k5lid", V, F, a, "back"); s.box(-w - .012, -D - .014, .0, w + .012, .012, .05, b, bevel=.004)
    for x in (-W / 2 + .06, -.19, .19, W / 2 - .06):
        R = [(x + q, y * 1.0 - .0, z + .008) for q in (-.035, .035) for y, z in P]; s.add(fast("k5strap", np.array(R, float), [(i, i + 1, n + 2 + i, n + 1 + i) for i in range(n)], b, True), "back"); [s.box(x - .011, y - .011, z + .004, x + .011, y + .011, z + .02, c, bevel=.005) for y, z in P[2:-2:3]]
    s.box(-.045, -D - .034, -.085, .045, -D - .014, .05, c, bevel=.008)


def _links(s, pts, mat, r=.022, w=.0062):
    """A chain along points: flat links, every second one turned."""
    from kit_k04 import fast
    pts = np.asarray(pts, float); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(pts, axis=0), axis=1))]; n = int(L[-1] / (r * 1.55)); V, F = [], []
    for k in range(n):
        u = (k + .5) / n * L[-1]; p = np.array([np.interp(u, L, pts[:, i]) for i in range(3)]); q = np.array([np.interp(min(u + .01, L[-1]), L, pts[:, i]) - np.interp(max(u - .01, 0), L, pts[:, i]) for i in range(3)]); q /= np.linalg.norm(q) + 1e-9
        up = np.array([0, 0, 1.0]) if abs(q[2]) < .9 else np.array([0, 1.0, 0]); a = np.cross(q, up); a /= np.linalg.norm(a); b = np.cross(a, q); a, b = (a, b) if k % 2 else ((a + b) * .7071, (b - a) * .7071); i0 = len(V)
        for i in range(12):
            t = 2 * math.pi * i / 12; o = q * math.cos(t) * r * 1.25 + a * math.sin(t) * r * .72; e = o / np.linalg.norm(o)
            V += [p + o + (e * math.cos(m) + b * math.sin(m)) * w for m in np.arange(5) * 2 * math.pi / 5]
        F += [(i0 + i * 5 + j, i0 + i * 5 + (j + 1) % 5, i0 + (i + 1) % 12 * 5 + (j + 1) % 5, i0 + (i + 1) % 12 * 5 + j) for i in range(12) for j in range(5)]
    s.add(fast("k5chain", np.array(V), F, mat, True), "back")


def chain(s):
    """The chain round the closed chest, its ends hanging in front with a padlock."""
    m = s.plain("k5link", "#6d6058", .38, .7); d, z = D / 2, H + .18; [_links(s, [(x, d + .03, .10), (x, d + .03, H), (x * .96, d * .5, z - .012), (x * .93, 0, z + .004), (x * .9, -d * .55, z - .02), (x * .80, -d - .05, H - .02), (x * .45, -d - .055, H - .13), (.02 * np.sign(x), -d - .058, H - .20)], m) for x in (-.40, .40)]
    b = s.plain("k5lock", "#5a4a30", .4, .7); s.box(-.045, -d - .088, H - .33, .045, -d - .045, H - .235, b, bevel=.012); _links(s, [(-.026, -d - .066, H - .24), (-.026, -d - .066, H - .19), (0, -d - .066, H - .165), (.026, -d - .066, H - .19), (.026, -d - .066, H - .24)], s.plain("k5bow", "#8a8078", .3, .8), .012, .006); s.box(-.008, -d - .092, H - .30, .008, -d - .086, H - .265, s.plain("k5hole", "#050404", .9))


def cloth(s, down=.46, seed=5):
    """An old cloth over the closed chest: flat above, folds at the sides."""
    from kit_k04 import fast
    r = np.random.default_rng(seed); n = 74; u = np.linspace(-1, 1, n); U, V = np.meshgrid(u, u, indexing="ij"); a, b, z0 = W / 2 + .035, D / 2 + .035, H + .185; X, Y = U * (a + down), V * (b + down); ox, oy = np.maximum(abs(X) - a, 0), np.maximum(abs(Y) - b, 0); o = np.hypot(ox, oy) if True else 0; drop = np.minimum(np.maximum(ox, oy) + .35 * np.minimum(ox, oy), down + .1); ang = np.arctan2(Y, X)
    fold = .030 * np.sin(ang * 13 + 1.7 * np.sin(ang * 3 + 1)) + .016 * np.sin(ang * 29 + 2); k = np.clip(drop / .22, 0, 1); px = np.clip(X, -a, a) + np.sign(X) * (ox > 0) * (.02 + (fold + .05 * drop) * k); py = np.clip(Y, -b, b) + np.sign(Y) * (oy > 0) * (.02 + (fold + .05 * drop) * k)
    top = z0 - .17 * (np.abs(np.clip(Y, -b, b)) / b) ** 2.6 + .006 * np.sin(X * 11 + 1) * np.sin(Y * 13) + .005 * r.normal(0, 1, (n, n)) * 0; pz = np.maximum(top - drop, .012 + .012 * np.abs(np.sin(ang * 21))); i = np.arange(n - 1)[:, None] * n + np.arange(n - 1); s.add(fast("k5cloth", np.stack([px, py, pz], -1).reshape(-1, 3), np.stack([i, i + n, i + n + 1, i + 1], -1).reshape(-1, 4), s.plain("k5linen", "#7a6b56", .95), True), "back")


def heap(s, seed=3):
    """The same cloth thrown on the floor."""
    from kit_k04 import fast
    n = 60; u = np.linspace(-1, 1, n); U, V = np.meshgrid(u, u, indexing="ij"); R = np.hypot(U, V * 1.1); A = np.arctan2(V, U); z = .13 * np.clip(1 - R, 0, 1) ** .7 * (1 + .55 * np.sin(U * 9 + 2 * np.sin(V * 5)) * np.cos(V * 8 + 1)) + .03 * np.clip(1 - R, 0, 1) * np.sin(A * 9); e = 1 + .12 * np.sin(A * 5 + 1) + .06 * np.sin(A * 11); i = np.arange(n - 1)[:, None] * n + np.arange(n - 1); F = np.stack([i, i + n, i + n + 1, i + 1], -1).reshape(-1, 4); k = (R.reshape(-1)[F] < 1.02).all(1)
    s.add(fast("k5heap", np.stack([U * .52 * e, V * .38 * e, np.maximum(z, 0) + .008], -1).reshape(-1, 3), F[k], s.plain("k5linen", "#7a6b56", .95), True), "back")


def key(s):
    """A big old key, lying flat, rust all over."""
    from kit_k04 import pipes
    m = s.plain("k5rust", "#7a4526", .75, .4); t = np.linspace(0, 2 * np.pi, 22); pipes(s, [(np.stack([-.070 + .026 * np.cos(t), .020 * np.sin(t), np.full(22, .006)], -1), np.full(22, .0052)), (np.array([(-.045, 0, .006), (.085, 0, .006)]), np.full(2, .0058)), (np.array([(-.036, 0, .006), (-.030, 0, .006)]), np.full(2, .009))], m, "back", 10); s.box(.052, -.034, .002, .064, -.002, .010, m, bevel=.001); s.box(.070, -.040, .002, .084, -.002, .010, m, bevel=.001)


def tomes(s, seed=2, n=9, wild=True, span=(.38, .17)):
    """Old books thrown into the chest (wild) or a tidy pile."""
    from kit import slab
    r = np.random.default_rng(seed); pal = ("#5a2c18", "#7a4a26", "#3d2212", "#86602f", "#5a211c", "#46452a", "#2c3d49"); pg = s.plain("pageedge", "#b9a27a", .9); z = np.zeros(3); g = s.plain("gilt", "#a67c34", .38, .8)
    for i in range(n):
        t = float(r.uniform(.035, .066)); k = i % 3 if wild else 0; x = ((-1, 0, 1)[k] * span[0] * .78 + r.uniform(-.04, .04)) if wild else r.uniform(-.02, .02); y = r.uniform(-1, 1) * span[1] * .35 if wild else r.uniform(-.02, .02); a = float(r.uniform(-24, 24)) + (90 if r.random() < .3 and wild else 0); c = pal[r.integers(len(pal))]; m = s.plain("tome" + c, c, .6); w, d = float(r.uniform(.19, .23)), float(r.uniform(.26, .31)); ti = (float(r.uniform(-5, 5)), float(r.uniform(-7, 7))) if wild and i > 2 else (0, 0)
        slab(s, (w, d, t), (x, y, z[k]), a, m, bevel=.006, tilt=ti); slab(s, (w * .965, d * 1.008, t * .66), (x, y, z[k] + t * .17), a, pg, bevel=.002, tilt=ti); [slab(s, (w * .8, .008, .002), (x + q * d * math.sin(math.radians(-a)), y + q * d * math.cos(math.radians(a)), z[k] + t), a, g, tilt=ti) for q in (-.30, .30)]; z[k] += t + (.008 if wild else .001)


def lamp(s):
    """The lamp that hangs in the cellar; the origin is its hook in the ceiling (swing = tilt)."""
    from kit_k04 import lathe, pipes
    pipes(s, [(np.array([(0, 0, 0), (0, 0, -.52)]), np.full(2, .0045))], s.plain("k5cable", "#151413", .7), "back", 6); m = s.plain("k5shade", "#3d4a40", .42, .5); lathe(s, [(.022, -.50), (.030, -.53), (.030, -.58), (.060, -.60), (.150, -.665), (.176, -.70), (.172, -.70), (.144, -.660), (.052, -.606)], (0, 0, 0), m, "back", 28); lathe(s, [(.001, -.735), (.020, -.728), (.031, -.704), (.028, -.675), (.015, -.635), (.014, -.60)], (0, 0, 0), s.plain("bulbglass", "#fff0d0", .2), "back", 16)


def shards(s, seed=7):
    """Thin bits of a broken bulb."""
    from kit import slab
    r = np.random.default_rng(seed); g = s.plain("k5glass", "#cfd8d2", .08)
    for _ in range(26):
        a, d = r.uniform(0, 6.283), abs(r.normal(0, .17)); slab(s, (float(r.uniform(.008, .032)), float(r.uniform(.006, .020)), .0016), (d * math.cos(a), d * math.sin(a), .001), float(r.uniform(0, 180)), g, tilt=(float(r.uniform(-14, 14)), float(r.uniform(-14, 14))))


def tray(s):
    """A brass tray with a plate, bread, a bowl and a glass of tea."""
    from kit_k04 import lathe
    b = s.plain("k5brass", "#a8792e", .32, .8); lathe(s, [(.001, 0), (.19, 0), (.205, .016), (.21, .016), (.195, -.006), (.001, -.006)], (0, 0, 0), b, "back", 36); c = s.plain("k5plate", "#cfc6b2", .35); lathe(s, [(.001, .004), (.055, .004), (.085, .020), (.088, .020), (.058, .001)], (-.06, .02, 0), c, "back", 28); lathe(s, [(.001, .012), (.064, .012), (.070, .026), (.058, .044), (.001, .052)], (-.06, .02, 0), s.plain("k5bread", "#b07c42", .85), "back", 22)
    lathe(s, [(.001, .002), (.030, .002), (.052, .042), (.055, .042), (.034, .0), (.001, .0)], (.085, -.05, 0), c, "back", 24); lathe(s, [(.001, .033), (.046, .033)], (.085, -.05, 0), s.plain("k5soup", "#8a4a22", .25), "back", 24); lathe(s, [(.017, 0), (.020, .004), (.0265, .082), (.0245, .082), (.019, .008)], (.075, .075, 0), s.plain("k5tea", "#8a4a12", .1), "back", 16)


def tins(s):
    """Tins, a bottle of water, bread in a cloth: food for two weeks."""
    from kit_k04 import lathe
    P = ((-.20, .02, 0, "#8a3a2a"), (-.115, .05, 0, "#3a5f52"), (-.16, .03, .108, "#b08a3a"), (-.03, .02, 0, "#8a3a2a"), (.05, .06, 0, "#b08a3a"), (.01, .03, .108, "#3a5f52"))
    for x, y, z, c in P:
        lathe(s, [(.001, z), (.038, z), (.039, z + .003), (.037, z + .008), (.037, z + .098), (.039, z + .103), (.034, z + .106), (.033, z + .100), (.001, z + .100)], (x, y, 0), s.plain("k5tin", "#a9a8a2", .3, .8), "back", 24); lathe(s, [(.0378, z + .014), (.0378, z + .092)], (x, y, 0), s.plain("tin" + c, c, .55), "back", 24)
    for x, y in ((.17, .03), (.255, .07)):
        lathe(s, [(.001, 0), (.040, 0), (.043, .02), (.042, .19), (.030, .235), (.014, .26), (.014, .285)], (x, y, 0), s.plain("k5water", "#7fa3b8", .08), "back", 24); lathe(s, [(.0165, .28), (.0165, .305), (.001, .305)], (x, y, 0), s.plain("k5cap", "#2f5f96", .4), "back", 16)


MESH = {"k05_box": box, "k05_lid": lid, "k05_chain": chain, "k05_cloth": cloth, "k05_heap": heap, "k05_key": key, "k05_tomes": tomes, "k05_pile": lambda s: tomes(s, 6, 6, False), "k05_pile2": lambda s: tomes(s, 11, 4, False), "k05_lamp": lamp, "k05_shards": shards, "k05_tray": tray, "k05_tins": tins}


def make(*names):
    from props import haven
    from props_k04 import from_blender
    for k, f in MESH.items():
        if not names or k in names:
            from_blender(k, f, {"bulbglass": ("face", 1.0)} if k == "k05_lamp" else None)
    for k, m, a in (("k05_rock", "Rockingchair_01", dict(h=1.02, tris=9000)), ("k05_stool", "wooden_stool_01", dict(h=.46, tris=3000)), ("k05_drawer", "vintage_wooden_drawer_01", dict(longest=.62, tris=5000)), ("k05_pot", "ceramic_pot", dict(h=.30, tris=4000)), ("k05_frame", "standing_picture_frame_01", dict(h=.24, tris=3000))):
        if not names or k in names:
            haven(k, m, **a)


# ------------------------------------------------------------------ pictures
def _paper(w, h, seed=3, base=(214, 194, 152), dark=.55):
    r = np.random.default_rng(seed); n = lambda k: np.asarray(Image.fromarray((r.random((k * h // w + 2, k + 2)) * 255).astype("u1")).resize((w, h), Image.BICUBIC)).astype("f4") / 255   # noqa: E731
    Y, X = np.mgrid[0:h, 0:w]; e = np.minimum(np.minimum(X, w - X), np.minimum(Y, h - Y)) / w; a = np.ones((h, w, 3), "f4") * np.array(base, "f4"); a *= (.80 + .20 * n(5) + .12 * n(26) + .06 * n(140))[..., None] * (1 - dark * np.exp(-e * 11) * (.45 + .9 * n(9)))[..., None]; return np.clip(a, 0, 255)


def _torn(w, h, seed=5, depth=.035, sides="lrtb"):
    """The shape of a torn sheet (alpha)."""
    r = np.random.default_rng(seed); X, Y = np.meshgrid(np.arange(w), np.arange(h)); f = lambda n, L: np.interp(np.arange(L), np.linspace(0, L, n), r.random(n))   # noqa: E731
    e = lambda L: (f(9, L) * .55 + f(37, L) * .30 + f(160, L) * .15) * depth * w   # noqa: E731
    a = np.ones((h, w), bool)
    a &= X > e(h)[:, None] if "l" in sides else a; a &= X < w - 1 - e(h)[:, None] if "r" in sides else a; a &= Y > e(w)[None] if "t" in sides else a; a &= Y < h - 1 - e(w)[None] if "b" in sides else a; return Image.fromarray((a * 255).astype("u1")).filter(ImageFilter.GaussianBlur(1.0))


def lines(size=(900, 1240), seed=3, blur=1.7, gap=52, ink=(66, 42, 30), last=None, side=70):
    """A page of an old book that nobody can read: brown strokes, never a letter. last = one darker line near the foot (the strange sentence), also unreadable."""
    w, h = size; r = np.random.default_rng(seed); im = Image.new("L", size, 0); d = ImageDraw.Draw(im); y = 120; k = w / 900
    while y < h - (260 if last else 130):
        x = w - side - r.integers(0, 40)
        while x > side + (r.integers(0, 260) if r.random() < .18 else 0):
            q = int(r.integers(18, 84) * k); v = int(r.integers(150, 235)); W = int(r.integers(5, 9) * k); n = max(int(q / (9 * k)), 3); Q = [(x - q * i / (n - 1), y + float(r.normal(0, 4.6)) * k) for i in range(n)]; d.line(Q, fill=v, width=W, joint="curve")
            for px, py in Q[::2]:                                  # small strokes up and down and a dot here and there: it looks written, it says nothing
                if r.random() < .42:
                    d.line([(px, py), (px + r.integers(-3, 4) * k, py - r.integers(-13, 20) * k)], fill=v, width=max(W - 1, 2))
                elif r.random() < .22:
                    d.ellipse((px - 3.4 * k, py - 15 * k, px + 3.4 * k, py - 8.4 * k), fill=v)
            x -= q + r.integers(11, 24)
        y += int(gap * k)
    im = im.filter(ImageFilter.GaussianBlur(blur * k)); a = _paper(w, h, seed); m = np.asarray(im).astype("f4")[..., None] / 255
    if last:
        q = Image.new("L", size, 0); d = ImageDraw.Draw(q); x = w * .80
        while x > w * .22:
            z = int(r.integers(44, 110) * k); n = max(int(z / (14 * k)), 3); Q = [(x - z * i / (n - 1), h - 170 * k + float(r.normal(0, 7)) * k) for i in range(n)]; d.line(Q, fill=255, width=int(9 * k), joint="curve"); [d.line([(px, py), (px + 3 * k, py - r.integers(-20, 34) * k)], fill=255, width=int(8 * k)) for px, py in Q[::2] if r.random() < .6]; x -= z + r.integers(16, 30)
        m = np.maximum(m, np.asarray(q.filter(ImageFilter.GaussianBlur(blur * k * .9))).astype("f4")[..., None] / 255 * 1.0)
    a = a * (1 - m * .82) + np.array(ink, "f4") * m * .82; return Image.fromarray(np.clip(a, 0, 255).astype("u1"))


def _cached(fn):
    d = {}
    def g(*a):                                                     # noqa: E306
        if a not in d:
            d[a] = fn(*a)
        return d[a]
    return g


def spread(seed=3, last=False, name="spread"):
    """The open book from above (two pages, the fold in the middle, a dark cover round it)."""
    def mk():
        a, b = lines(seed=seed), lines(seed=seed + 1, last=last or None); w, h = a.size; W2, H2 = w * 2 + 90, h + 90; im = np.zeros((H2, W2, 4), "f4"); im[8:-8, 8:-8] = (44, 24, 15, 255); P = np.concatenate([np.asarray(a), np.asarray(b)], 1).astype("f4"); x = np.arange(2 * w); f = np.abs(x - w) / w; sh = 1 - .62 * np.exp(-f * 16) + .05 * np.exp(-((f - .16) / .08) ** 2); im[45:45 + h, 45:45 + 2 * w, :3] = np.clip(P * sh[None, :, None], 0, 255); return Image.fromarray(im.astype("u1"), "RGBA")
    return lambda t: (f"k05{name}{seed}{last}", mk)


def chapter(big, small, seed=17):
    """The open book again: the right page is written, the left one carries only the title of the new part in ink."""
    def mk():
        from pictures import font as F
        a, b = Image.fromarray(_paper(900, 1240, seed + 5).astype("u1")), lines(seed=seed + 1); L = Image.new("L", a.size, 0); d = ImageDraw.Draw(L); _mid(d, 440, 540, big, F("title", 172), 255); _mid(d, 440, 760, small, F("key", 74), 225); d.line([(300, 655), (580, 655)], fill=170, width=5); m = np.asarray(L.filter(ImageFilter.GaussianBlur(.8))).astype("f4")[..., None] / 255; w, h = a.size
        P = np.concatenate([np.asarray(a).astype("f4") * (1 - m * .9) + np.array((58, 26, 16), "f4") * m * .9, np.asarray(b).astype("f4")], 1); im = np.zeros((h + 90, 2 * w + 90, 4), "f4"); im[8:-8, 8:-8] = (44, 24, 15, 255); f = np.abs(np.arange(2 * w) - w) / w; im[45:45 + h, 45:45 + 2 * w, :3] = np.clip(P * (1 - .62 * np.exp(-f * 16))[None, :, None], 0, 255); return Image.fromarray(im.astype("u1"), "RGBA")
    return lambda t: (f"k05chapter{seed}{big}", mk)


def leaf(seed=9, last=False, tear=True, side=False):
    """One loose page with torn edges (side = lying on its side, for a page that turns in the open book)."""
    def mk():
        im = lines(seed=seed, last=last or None).convert("RGBA"); im.putalpha(_torn(*im.size, seed, .045)) if tear else None; return im.rotate(90, expand=True) if side else im
    return lambda t: (f"k05leaf{seed}{last}{tear}{side}", mk)


def _mid(d, x, y, T, f, fill):
    """A line of text with its middle at x, y."""
    from pictures import ar
    k = dict(direction="rtl", language="ar") if ar(T) else {}; b = d.textbbox((0, 0), T, font=f, **k); d.text((x - (b[0] + b[2]) / 2, y - (b[1] + b[3]) / 2), T, font=f, fill=fill, **k)


def cover(line="عالم الجن", sub="", seed=7, font=None):
    """The front of the book with its name (the name is spoken in the story), a plain stamped frame, no sign."""
    def mk():
        from kit_k03 import _leather
        from pictures import font as F
        a = np.asarray(_leather(col=(74, 36, 22), n=(720, 1024), seed=seed, frame=False)).astype("f4"); im = Image.fromarray(a.astype("u1")); L = Image.new("L", im.size, 0); d = ImageDraw.Draw(L); [d.rectangle((m, m, 720 - m, 1024 - m), outline=255, width=q) for m, q in ((40, 6), (58, 2), (86, 2))]; [d.line([(180, y), (540, y)], fill=230, width=4) for y in (310, 640)]
        f = F("title", 128); _mid(d, 360, 470, line, f, 255)
        if sub:
            f = F("key", 62); _mid(d, 360, 740, sub, f, 235)
        r = np.random.default_rng(seed); wear = np.asarray(Image.fromarray((r.random((170, 120)) * 255).astype("u1")).resize((720, 1024), Image.BICUBIC).filter(ImageFilter.GaussianBlur(2))).astype("f4") / 255; m = (np.asarray(L.filter(ImageFilter.GaussianBlur(1.0))).astype("f4") / 255 * np.clip(.62 + .6 * wear, 0, 1))[..., None]; a = np.asarray(im).astype("f4") * (1 - m) + np.array((206, 158, 82), "f4") * m; return Image.fromarray(np.clip(a, 0, 255).astype("u1"))
    return lambda t: (f"k05cover{line}{sub}{seed}", mk)


def sheet(name, texts, size=(1000, 1360), seed=21, base=(222, 214, 196), stamp=False, tear="", hand=False):
    """A typed or written paper: texts = [(line, size, y 0..1, font, darkness)]; the rest = lines nobody can read."""
    def mk():
        from pictures import font as F
        w, h = size; im = Image.fromarray(_paper(w, h, seed, base, .25).astype("u1")); d = ImageDraw.Draw(im); r = np.random.default_rng(seed)
        for T, z, y, fo, v in texts:
            f = F(fo, z); _mid(d, w / 2, y * h, T, f, (v, v - 4, v - 8))
        L = Image.new("L", size, 0); q = ImageDraw.Draw(L); ys = [y * h for _, z, y, _, _ in texts]; hs = [z for _, z, _, _, _ in texts]
        for y in range(int(h * .12), int(h * .90), 46):
            if all(abs(y - a) > b * .75 + 30 for a, b in zip(ys, hs)):
                x = w - 110
                while x > 120 + r.integers(0, 200):
                    z = int(r.integers(20, 90)); q.line([(x, y), (x - z, y + r.integers(-2, 3))], fill=int(r.integers(90, 150)), width=9); x -= z + 16
        m = np.asarray(L.filter(ImageFilter.GaussianBlur(3))).astype("f4")[..., None] / 255; a = np.asarray(im).astype("f4") * (1 - m) + np.array((60, 58, 62), "f4") * m; im = Image.fromarray(np.clip(a, 0, 255).astype("u1"))
        if stamp:
            k = Image.new("RGBA", size, (0, 0, 0, 0)); q = ImageDraw.Draw(k); q.rounded_rectangle((w * .12, h * .80, w * .42, h * .885), 12, outline=(120, 32, 30, 190), width=7); f = F("key", 54); T = (stamp); _mid(q, w * .27, h * .8425, T, f, (120, 32, 30, 200)); k = k.rotate(6, Image.BICUBIC, center=(w * .27, h * .84)).filter(ImageFilter.GaussianBlur(.8)); im = im.convert("RGBA"); im.alpha_composite(k)
        if tear:
            im = im.convert("RGBA"); im.putalpha(_torn(w, h, seed, .04, tear))
        return im
    return lambda t: (f"k05sheet{name}", mk)


def house(lit=(), man=None, boy=None, size=(1600, 900), wall=(24, 32, 48), seed=4):
    """The house cut open like a doll's house, ink and wash on old paper: cellar, ground floor, upper floor, garden. lit = rooms with a lamp; man / boy = (room, x 0..1) or a function of the time -> (x, y) in the picture; small dark shapes seen from far."""
    w, h = size; gy = int(h * .66); R = {"cellar": (.20, .70, .56, .93), "kitchen": (.60, .40, .80, .645), "salon": (.40, .40, .59, .645), "hall": (.30, .40, .39, .645), "stair": (.20, .40, .29, .645), "room": (.20, .145, .42, .375), "landing": (.43, .145, .58, .375), "bath": (.59, .145, .80, .375)}
    def base(L):                                                     # noqa: E306
        a = _paper(w, h, seed, (206, 188, 150), .5); im = Image.fromarray(a.astype("u1")).convert("RGBA"); k = Image.new("RGBA", size, (0, 0, 0, 0)); d = ImageDraw.Draw(k); d.rectangle((0, 0, w, gy), fill=(24, 34, 58, 178)); d.rectangle((0, gy, w, h), fill=(44, 30, 22, 220)); B = lambda q: (q[0] * w, q[1] * h, q[2] * w, q[3] * h)   # noqa: E731
        d.polygon([(w * .165, h * .125), (w * .50, h * .022), (w * .835, h * .125)], fill=(58, 36, 28, 255)); d.rectangle((w * .185, h * .12, w * .815, gy), fill=(108, 88, 66, 255)); d.rectangle(B((.185, .66, .575, .945)), fill=(84, 72, 62, 255))
        for n, q in R.items():
            on = n in L; d.rectangle(B(q), fill=(236, 178, 96, 255) if on else (40, 44, 58, 255))
        im.alpha_composite(k); g = np.asarray(im).astype("f4"); Y, X = np.mgrid[0:h, 0:w]
        for n in L:
            q = B(R[n]); cx, cy = (q[0] + q[2]) / 2, q[1] + (q[3] - q[1]) * .22; m = (X > q[0]) & (X < q[2]) & (Y > q[1]) & (Y < q[3]); f = np.clip(1.28 - np.hypot((X - cx) / (q[2] - q[0]), (Y - cy) / (q[3] - q[1])) * .95, .28, 1.25); g[..., :3] = np.where(m[..., None], g[..., :3] * f[..., None], g[..., :3])
        im = Image.fromarray(np.clip(g, 0, 255).astype("u1"), "RGBA"); d = ImageDraw.Draw(im); I = (30, 22, 18, 255); P = lambda n, x, y: (w * (R[n][0] + (R[n][2] - R[n][0]) * x), h * (R[n][1] + (R[n][3] - R[n][1]) * y))   # noqa: E731
        def bx(n, x0, y0, x1, y1, f=I):                              # noqa: E306
            d.rectangle((*P(n, x0, y0), *P(n, x1, y1)), fill=f)
        bx("room", .06, .74, .52, .98, (92, 34, 30, 255)); bx("room", .06, .52, .10, .98); bx("room", .74, .62, .97, .67); bx("room", .77, .67, .79, .98); bx("room", .93, .67, .95, .98); bx("bath", .55, .70, .95, .98, (214, 206, 190, 255)); bx("bath", .12, .60, .28, .68, (214, 206, 190, 255)); bx("bath", .18, .68, .22, .98, (214, 206, 190, 255)); bx("salon", .08, .70, .92, .98, (44, 70, 106, 255)); bx("salon", .08, .50, .92, .72, (60, 90, 128, 255)); bx("kitchen", .05, .60, .50, .98, (84, 98, 74, 255)); bx("kitchen", .62, .66, .95, .70); bx("kitchen", .66, .70, .68, .98); bx("kitchen", .90, .70, .92, .98)
        bx("cellar", .82, .70, .97, .97, (62, 54, 50, 255)); bx("cellar", .81, .66, .98, .73, (38, 33, 31, 255)); bx("cellar", .40, .66, .62, .71); bx("cellar", .42, .71, .44, .97); bx("cellar", .58, .71, .60, .97); [bx("cellar", .72, .30 + .2 * i, .80, .33 + .2 * i) for i in range(3)]
        for i in range(9):                                             # the stairs: down to the cellar, up to the floor above
            a0 = P("stair", .1 + i * .095, .98); d.rectangle((a0[0], h * (.66 + .03 * i), a0[0] + 24, h * (.66 + .03 * i) + 6), fill=(196, 170, 128, 255) if "cellar" in L else (92, 80, 70, 255)); a1 = P("stair", .92 - i * .095, .97 - i * .105); d.rectangle((a1[0], a1[1], a1[0] + 16, a1[1] + 5), fill=I)
        for x, z, q in ((.90, 150, 1), (.955, 110, 2), (.07, 170, 3), (.125, 100, 4)):
            X0 = x * w; d.rectangle((X0 - 5, gy - z, X0 + 5, gy), fill=I); r = np.random.default_rng(q); [d.ellipse((X0 + a - 34, gy - z - 30 + b, X0 + a + 34, gy - z + 34 + b), fill=(22, 34, 28, 255)) for a, b in zip(r.uniform(-36, 36, 7), r.uniform(-46, 26, 7))]
        d.rectangle((w * .845, gy - 26, w * .885, gy - 21), fill=I); [d.rectangle((w * x, gy - 22, w * x + 4, gy), fill=I) for x in (.85, .88)]
        n = np.random.default_rng(seed).normal(0, 1, (h, w, 1)); g = np.asarray(im).astype("f4"); g[..., :3] = np.clip(g[..., :3] * (1 + .035 * n) + 4, 0, 255); return Image.fromarray(g.astype("u1"), "RGBA")
    base = _cached(base)
    def at(q, t):                                                    # noqa: E306
        q = q(t) if callable(q) else q
        if q is None:
            return None
        if isinstance(q[0], str):
            b = R[q[0]]; return ((b[0] + (b[2] - b[0]) * q[1]) * w, b[3] * h - 3)
        return (q[0] * w, q[1] * h)
    def mk(t, L):                                                    # noqa: E306
        im = base(L).copy(); d = ImageDraw.Draw(im)
        for q, H0, c in ((man, 128, (12, 10, 14, 255)), (boy, 104, (20, 34, 40, 255))):
            p = at(q, t) if q else None
            if p:
                x, y = p; d.ellipse((x - .068 * H0, y - H0, x + .068 * H0, y - .84 * H0), fill=c); d.rounded_rectangle((x - .13 * H0, y - .82 * H0, x + .13 * H0, y - .42 * H0), 9, fill=c); d.rectangle((x - .10 * H0, y - .45 * H0, x - .02 * H0, y), fill=c); d.rectangle((x + .02 * H0, y - .45 * H0, x + .10 * H0, y), fill=c)
        return im.convert("RGB")
    def f(t):                                                        # noqa: E306
        L = tuple(lit(t)) if callable(lit) else tuple(lit); q = round(t * 12) / 12 if callable(man) or callable(boy) else 0; return (f"k05house{L}{q}{id(man) if man else 0}{id(boy) if boy else 0}", lambda: mk(q, L))
    return f


def sky(top, low, name, size=(64, 256), stars=0, seed=2):
    """What stands behind a window: a soft sky."""
    def mk():
        w, h = size; k = np.linspace(0, 1, h)[:, None, None] ** 1.2; a = np.array(top, "f4") * (1 - k) + np.array(low, "f4") * k; a = np.repeat(a, w, 1); r = np.random.default_rng(seed); [a.__setitem__((int(y), int(x)), np.minimum(a[int(y), int(x)] + v, 255)) for x, y, v in zip(r.integers(0, w, stars), r.integers(0, int(h * .7), stars), r.integers(40, 150, stars))]; return Image.fromarray(np.clip(a, 0, 255).astype("u1"))
    return lambda t: (f"k05sky{name}", mk)


# ------------------------------------------------------------------ over the picture
def page_turn(a, dur=1.15, col=(204, 184, 142), seed=5):
    """A page of the book is turned over the whole picture, from left to right (as an Arabic book is read)."""
    def mk():
        im = lines((760, 620), seed, 5, 44); g = np.asarray(im).astype("f4") * (np.array(col) / 214)[None, None]; x = np.linspace(0, 1, 760); g = g * (1 - .55 * np.exp(-(1 - x) * 9) - .35 * np.exp(-x * 14))[None, :, None]; return Image.fromarray(np.clip(g, 0, 255).astype("u1")).convert("RGBA")
    def f(E, t, d):                                                  # noqa: E306
        from texts import _get
        k = (t - a) / dur
        if 0 < k < 1:
            x = (-.62 + 2.24 * k) * E.w; w = max(abs(math.cos(k * math.pi * .92)) * E.w * 1.15, E.w * .10); w = int(w / 24) * 24 + 24; im = _get(("k05turn", seed, w), lambda: _get(("k05turn", seed), mk).resize((w, int(E.h * 1.12)), Image.BICUBIC)); E.text(("k05turn", seed, w), im, int(x - im.width / 2), int(E.h / 2 - im.height / 2), 1.0)
    return f


def soot(n=46, seed=3, a=.55, up=.10):
    """Bits of burnt paper that rise."""
    from props_k08 import dust
    return dust(n, seed, (255, 150, 70), a, up)


NAMES = [*MESH, "k05_rock", "k05_stool", "k05_drawer", "k05_pot", "k05_frame"]


def things():
    if any(not (LIB / f"{n}.npz").exists() for n in NAMES):
        import subprocess
        subprocess.run([str(Path(__file__).resolve().parents[2] / "data/plates3d/_bvenv/bin/python"), "-X", "utf8", __file__], check=True)


if __name__ == "__main__":
    make(*sys.argv[1:])
else:
    things() if "stage" not in sys.modules else None
