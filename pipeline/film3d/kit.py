"""Building blocks for the places of the story films (used by pipeline/film3d/sets/*.py): windows, curtains, doors, books, screens, racks, trees, graves, streets.

Every function takes the Set `s` first and adds its things to a layer. Metres; walls run along x (n, s) or y (e, w). Angles in degrees.
"""
import math

import numpy as np

import bpy

rad = math.radians


def _rot(p, rz, at):
    c, s = math.cos(rad(rz)), math.sin(rad(rz)); p = np.asarray(p, float); return np.stack([p[:, 0] * c - p[:, 1] * s + at[0], p[:, 0] * s + p[:, 1] * c + at[1], p[:, 2] + at[2]], -1)


def slab(s, size, at, rz=0.0, mat=None, layer="back", bevel=0.0, name="box", tilt=(0, 0)):
    """A box of size (x, y, z) standing at `at` (middle of its foot), turned by rz."""
    w, d, h = size; o = s.box(-w / 2, -d / 2, 0, w / 2, d / 2, h, mat, layer, bevel, name); o.location = at; o.rotation_euler = (rad(tilt[0]), rad(tilt[1]), rad(rz)); return o


def window(s, x0, x1, z0, z1, y, frame="#cfc9bd", bars=1, depth=.12, layer="back", glass=False, axis="x", sill=True):
    """Frame, bars, glass and sill in a hole of a wall whose inner face is at y (axis "x": wall along x; "y": wall along y and `y` is its x).
    glass=True only for a dark night outside: before a lit street its reflections make the depth noisy and the view behind it tears."""
    m = s.plain("wframe" + frame, frame, .5); f = .045
    def b(a0, d0, c0, a1, d1, c1, mat=m, bv=.004):
        (s.box(a0, d0, c0, a1, d1, c1, mat, layer, bv) if axis == "x" else s.box(min(d0, d1), a0, c0, max(d0, d1), a1, c1, mat, layer, bv))
    y0, y1 = y + depth * .3, y + depth * .75
    b(x0, y0, z0, x0 + f, y1, z1); b(x1 - f, y0, z0, x1, y1, z1); b(x0, y0, z0, x1, y1, z0 + f); b(x0, y0, z1 - f, x1, y1, z1)
    for i in range(bars):
        x = x0 + (x1 - x0) * (i + 1) / (bars + 1); b(x - f * .4, y0, z0, x + f * .4, y1, z1)
    if glass:
        b(x0, (y0 + y1) / 2, z0, x1, (y0 + y1) / 2 + .003, z1, s.glass(), 0)
    if sill:
        b(x0 - .08, y - .14 * np.sign(depth), z0 - .035, x1 + .08, y + depth * .3, z0, m, .008)


def curtain(s, x0, x1, z0, z1, y, mat, layer="back", folds=9, depth=.05, seed=1, axis="x", gather=1.0):
    """A hanging cloth with folds, x0..x1 along the wall."""
    n, k = 160, 24; r = np.random.default_rng(seed); u = np.linspace(0, 1, n); v = np.linspace(0, 1, k); ph = np.cumsum(r.uniform(.6, 1.4, n)); ph = ph / ph[-1] * folds * 2 * np.pi; P = []
    for j, b in enumerate(v):
        a = depth * (.55 + .45 * b) * (np.sin(ph) + .25 * np.sin(ph * 2.3 + 1)); P.append(np.stack([x0 + (x1 - x0) * u + .01 * np.sin(b * 5 + u * 9), y + a, np.full(n, z1 + (z0 - z1) * b)], -1))
    P = np.concatenate(P); P = P if axis == "x" else P[:, [1, 0, 2]]; i = np.arange(k - 1)[:, None] * n + np.arange(n - 1); f = np.stack([i, i + 1, i + n + 1, i + n], -1).reshape(-1, 4); o = s.mesh("curtain", P, f, mat, layer, smooth=True); m = o.modifiers.new("s", "SOLIDIFY"); m.thickness = .004; return o


def blinds(s, x0, x1, z0, z1, y, layer="back", down=1.0, tilt=25, col="#b9b2a4", axis="x"):
    n = int((z1 - z0) * down / .055)
    for i in range(n):
        o = slab(s, (x1 - x0, .05, .002), ((x0 + x1) / 2, y, z1 - i * .055) if axis == "x" else (y, (x0 + x1) / 2, z1 - i * .055), 0 if axis == "x" else 90, s.plain("slat" + col, col, .6), layer, name="slat", tilt=(tilt, 0))
    return n


def doorway(s, x, y, w=.94, h=2.08, axis="x", col="#6b5644", layer="back", t=.12):
    """The wooden frame round a door hole in a wall (its middle at x, y)."""
    m = s.plain("dframe" + col, col, .55)
    for dx in (-w / 2 - .04, w / 2 + .04):
        slab(s, (.09, t + .06, h + .08) if axis == "x" else (t + .06, .09, h + .08), (x + dx, y, 0) if axis == "x" else (x, y + dx, 0), 0, m, layer, .006)
    slab(s, (w + .19, t + .076, .10) if axis == "x" else (t + .076, w + .19, .10), (x, y, h), 0, m, layer, .006)      # a little bigger than the posts: two faces in one plane turn black


def books(s, x0, x1, y, z, rz=0, layer="back", seed=1, h=(.17, .27), d=.17, palette=("#5a2a22", "#23384a", "#3f4a2c", "#7a6238", "#2b2422", "#8a7f6a", "#432a44"), at=(0, 0)):
    """A row of books from x0 to x1 in the axes of the shelf at `at`, turned by rz."""
    r = np.random.default_rng(seed); x = x0
    while x < x1 - .02:
        w = r.uniform(.018, .05); hh = r.uniform(*h); lean = r.uniform(-3, 3) if r.random() < .8 else r.uniform(-14, 14); c = palette[r.integers(len(palette))]; dd = d * r.uniform(.8, 1.0); p = _rot([[x + w / 2, y, 0]], rz, (*at, z))[0]
        slab(s, (w * .96, dd, hh), p, rz, s.plain("bk" + c, c, .75), layer, .003, "book", (0, lean)); x += w + .0015


def shelf(s, x, y, w=.9, h=1.9, d=.3, n=5, rz=0, col="#4a3524", layer="back", fill=.8, seed=1, z=0.0):
    """An open book shelf, its back at y (before turning), `fill` = how full."""
    m = s.pbr("dark_wooden_planks", 1.2, "#ffffff", key="shelf" + col, gain=1.0) if False else s.plain("shelf" + col, col, .6); r = np.random.default_rng(seed)
    def put(size, p):
        slab(s, size, _rot([p], rz, (x, y, z))[0], rz, m, layer, .003, "shelf")
    for dx in (-w / 2, w / 2):
        put((.025, d, h), (dx, 0, 0))
    put((w, .012, h), (0, d / 2, 0))
    for i in range(n + 1):
        zz = i * (h - .025) / n; put((w, d, .025), (0, 0, zz))
        if i < n and r.random() < fill + .15:
            a = -w / 2 + .02; b = a + (w - .04) * (r.uniform(.45, 1.0) if fill < 1 else 1); gap = (h - .025) / n - .06; books(s, a, b, .02, z + zz + .026, rz, layer, seed * 10 + i, (gap * .62, gap * .95), d * .62, at=(x, y))


def screen(s, name, x, y, z, w, h, rz, group, col="#9cc4ff", power=5.0, layer="desk", stand=True, thick=.03, tilt=0):
    """A flat screen, its foot on the table at z; its face is a named picture place (Pic(on=name)) and shines on the room."""
    bl = s.plain("bezel", "#0c0d10", .35); c = z + .13 + h / 2 if stand else z; T = lambda q: _rot(q, rz, (x, y, 0))   # noqa: E731
    fr = lambda a, b, o: T([(-a, o, c - b), (a, o, c - b), (a, o, c + b), (-a, o, c + b)])   # noqa: E731
    s.mesh("monitor", np.concatenate([fr(w / 2 + .012, h / 2 + .012, 0), fr(w / 2 + .012, h / 2 + .012, thick)]), [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)], bl, layer)
    o = s.mesh("face", fr(w / 2, h / 2, -.002), [(0, 1, 2, 3)], s.plain("off", "#000000"), layer); s.glow(o, group, col, power); o.visible_camera = False; s.screens[name] = [list(map(float, q)) for q in fr(w / 2, h / 2, -.004)]
    if stand:
        slab(s, (.06, .05, .15), _rot([(0, thick + .02, 0)], rz, (x, y, z))[0], rz, bl, layer); slab(s, (.22, .17, .012), _rot([(0, .02, 0)], rz, (x, y, z))[0], rz, bl, layer, .004)
    n = _rot([(0, -1, 0)], rz, (0, 0, 0))[0]; return s.lamp(group, tuple(np.array([x, y, c]) + n * .02), power * w * h * 5, col, size=(w, h), kind="AREA", to=tuple(np.array([x, y, c]) + n), actors=True)


def crt(s, name, x, y, z, rz, group, col="#8fd0ff", power=4.0, layer="desk", s_=1.0, shell="#b9b09a"):
    """An old computer monitor (1990s): deep beige box, bulging glass; its face is a named picture place."""
    w, h, d = .36 * s_, .31 * s_, .36 * s_; m = s.plain("crt" + shell, shell, .55); T = lambda q: _rot(q, rz, (x, y, z))   # noqa: E731
    slab(s, (.24 * s_, .24 * s_, .05 * s_), T([(0, .12 * s_, 0)])[0], rz, m, layer, .01); z0 = .05 * s_
    f = [(-w / 2, 0, z0), (w / 2, 0, z0), (w / 2, 0, z0 + h), (-w / 2, 0, z0 + h)]; b = [(-w * .32, d, z0 + .05 * s_), (w * .32, d, z0 + .05 * s_), (w * .32, d, z0 + h * .8), (-w * .32, d, z0 + h * .8)]; mid = [(-w / 2, d * .35, z0), (w / 2, d * .35, z0), (w / 2, d * .35, z0 + h), (-w / 2, d * .35, z0 + h)]
    q = T(f + mid + b); F = [(0, 1, 2, 3)] + [(i, 4 + i, 4 + (i + 1) % 4, (i + 1) % 4) for i in range(4)] + [(4 + i, 8 + i, 8 + (i + 1) % 4, 4 + (i + 1) % 4) for i in range(4)] + [(11, 10, 9, 8)]; o = s.mesh("crt", q, F, m, layer); bv = o.modifiers.new("b", "BEVEL"); bv.width = .008; bv.segments = 2
    a, c0, c1 = w * .42, z0 + h * .14, z0 + h * .92; g = T([(-a, -.006, c0), (a, -.006, c0), (a, -.006, c1), (-a, -.006, c1)]); e = s.mesh("face", g, [(0, 1, 2, 3)], s.plain("off", "#000000"), layer); s.glow(e, group, col, power); e.visible_camera = False; s.mesh('dark', g + (T([(0, .003, 0)]) - T([(0, 0, 0)])), [(0, 1, 2, 3)], s.plain('glass_off', '#050607', .15), layer); s.screens[name] = [list(map(float, p)) for p in T([(-a, -.008, c0), (a, -.008, c0), (a, -.008, c1), (-a, -.008, c1)])]
    n = _rot([(0, -1, 0)], rz, (0, 0, 0))[0]; p = T([(0, -.03, (c0 + c1) / 2)])[0]; return s.lamp(group, tuple(p), power * w * h * 5, col, size=(2 * a, c1 - c0), kind="AREA", to=tuple(p + n))


def keyboard(s, x, y, z, rz=0, col="#16181c", layer="desk", w=.43):
    m, k = s.plain("kb" + col, col, .5), s.plain("key" + col, "#24272d" if col == "#16181c" else "#d6cfbb", .5); slab(s, (w, .14, .014), (x, y, z), rz, m, layer, .004)
    for j in range(5):
        for i in range(15):
            p = _rot([(-w / 2 + .02 + i * (w - .03) / 15 + (j % 3) * .004, -.05 + j * .0245, .014)], rz, (x, y, z))[0]; slab(s, ((w - .03) / 15 - .004, .019, .007), p, rz, k, layer, .002, "key")


def rack(s, x, y, rz=0, group="led", layer="back", seed=1, h=2.1, leds=True):
    """A server cabinet with units, vents and small lights."""
    r = np.random.default_rng(seed); m, u = s.plain("rack", "#0b0c0f", .4, .3), s.plain("unit", "#15181d", .35, .5); slab(s, (.62, .9, h), (x, y, 0), rz, m, layer, .006, "rack"); z = .08; cols = ("#38ff8a", "#38ff8a", "#4aa8ff", "#ffb03a", "#ff3b2f")
    while z < h - .12:
        hh = r.choice([.044, .088, .088, .13]); slab(s, (.54, .03, hh - .008), _rot([(0, -.455, z)], rz, (x, y, 0))[0], rz, u, layer, .002, "unit")
        if leds:
            for i in range(r.integers(1, 7)):
                c = cols[r.integers(5)]; o = slab(s, (.008, .006, .004), _rot([(-.24 + .016 * i + (r.random() < .3) * .3, -.474, z + hh * .55)], rz, (x, y, 0))[0], rz, None, layer, 0, "led"); s.glow(o, f"{group}{r.integers(1, 3)}", c, 20)
        z += hh


def grave(s, x, y, rz=0, kind=0, layer="back", seed=1, gz=0.0):
    """A plain Muslim grave: a low mound edged with stones, an unmarked upright stone at the head (no writing, no picture)."""
    r = np.random.default_rng(seed); n, k = 26, 14; u, v = np.meshgrid(np.linspace(-1, 1, n), np.linspace(-1, 1, k), indexing="ij"); z = .24 * np.sqrt(np.clip(1 - u ** 4, 0, 1)) * np.sqrt(np.clip(1 - v * v, 0, 1)) + r.normal(0, .008, u.shape); P = _rot(np.stack([u.ravel() * 1.0, v.ravel() * .38, z.ravel() - .02], -1), rz, (x, y, gz))
    i = np.arange(n - 1)[:, None] * k + np.arange(k - 1); s.mesh("mound", P, np.stack([i, i + k, i + k + 1, i + 1], -1).reshape(-1, 4), s.pbr("excavated_soil_wall", 1.6, "#a08c74", key="mound"), layer, smooth=True); m = s.pbr("rock_face_03" if False else "rough_concrete", 1.0, "#b8b0a2", key="gravestone")
    for a in np.linspace(0, 2 * np.pi, 22)[:-1]:
        q = _rot([(math.cos(a) * 1.04, math.sin(a) * .42, 0)], rz, (x, y, gz))[0]; slab(s, (r.uniform(.12, .22), r.uniform(.09, .14), r.uniform(.07, .13)), q, rz + r.uniform(0, 180), m, layer, .02, "stone", (r.uniform(-8, 8), r.uniform(-8, 8)))
    q = _rot([(-.98, 0, 0)], rz, (x, y, gz))[0]; slab(s, (.07, .32, r.uniform(.42, .62)), q, rz, m, layer, .03, "headstone", (r.uniform(-4, 4), r.uniform(-9, 9)))


def scatter(s, model, pts, scale=(.8, 1.2), layer="back", seed=1, tilt=6, sink=0.0, gz=None, parts=None):
    """Copies of a model at points (x, y), at random size and turn."""
    r = np.random.default_rng(seed)
    for x, y in pts:
        s.put(model, x, y, (gz(x, y) if gz else 0) - sink, rz=r.uniform(0, 360), s=r.uniform(*scale), layer=layer, tilt=(r.uniform(-tilt, tilt), r.uniform(-tilt, tilt)), parts=parts)


def field(s, f, x0, x1, y0, y1, mat, step=.25, layer="back", name="ground"):
    """Ground as a surface z = f(x, y) (numpy arrays)."""
    X, Y = np.meshgrid(np.arange(x0, x1 + step, step), np.arange(y0, y1 + step, step), indexing="ij"); Z = f(X, Y); n, k = X.shape; i = np.arange(n - 1)[:, None] * k + np.arange(k - 1); return s.mesh(name, np.stack([X, Y, Z], -1).reshape(-1, 3), np.stack([i, i + k, i + k + 1, i + 1], -1).reshape(-1, 4), mat, layer, smooth=True)
