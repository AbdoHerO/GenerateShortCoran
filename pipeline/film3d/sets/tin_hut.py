"""The big room inside a hut of corrugated iron: cloths on the walls, old rugs, many candles on the floor, on tins and boards, incense, an old man's mat in the middle; daylight only through holes and round the door cloth (film k08).
Light groups: first (the candles that burn from the beginning, round the mat), own (the rows that begin to burn by themselves), day (the door and the holes), glow (soft light of the candle smoke)."""
from kit import *
from kit_k08 import *

EXPOSURE, FLOOR = 4.6, 0.0
SHOTS = {
    "wide": ((1.75, -2.15, 1.52), (-.45, 1.35, .72), 50, 1.25),
    "sheikh": ((.62, -.98, 1.12), (-.06, 1.25, .84), 40, 1.25),
    "hero": ((.86, 1.62, 1.28), (-.34, -1.35, .92), 46, 1.25),
    "candles": ((-1.05, -.55, .42), (-1.95, 1.75, .30), 40, 1.25),
}
PROBES = [(x, y) for x in (-1.3, 0, 1.3) for y in (-2.0, -.75, .5, 1.3)]
CENTRE, RADIUS = [0, 0, .9], 2.6
X, Y0, Y1, H = 2.7, -2.7, 2.6, 2.45
MAT, GUEST = (0.0, 1.05), (0.0, -.62)                               # where the old man and the visitor sit


def build(s):
    r = np.random.default_rng(6); s.box(-X, Y0, -.1, X, Y1, 0, s.pbr("dirt_floor", 1.6, "#8f7a64", key="hfl", bump=.6))
    d = (X - .48, X + .48)                                             # the door in the wall y = Y0
    tin(s, (X, Y0), (-X, Y0), H, 5, [(X - .48, X + .48, 0, 2.02)]); tin(s, (-X, Y0), (-X, Y1), H, 6, [(3.9, 4.0, 1.5, 1.62), (1.2, 1.28, 1.7, 1.8)]); tin(s, (-X, Y1), (X, Y1), H, 7); tin(s, (X, Y1), (X, Y0), H, 8, [(2.2, 2.32, 1.55, 1.66), (4.3, 4.38, 1.8, 1.9)]); w = s.pbr("weathered_planks", 1.2, "#7d654e", key="lw", bump=.6)
    for k in range(7):
        y = Y0 + .3 + k * .82; s.box(-X, y, H - .02, X, y + .07, H + .08, w)
    tin_roof(s, -X, Y0, X, Y1, H + .1, H + .16, "x", 9, over=.1); [s.box(a, b, 0, a + .08, b + .08, H, w) for a in (-X, X - .08) for b in (Y0, -.1, Y1 - .08)]
    # cloths on the walls
    C = [("k03_brocade", "#b98a78"), ("rough_linen", "#6d3428"), ("k03_brocade_blue", "#a99a90"), ("rough_linen", "#7d6238"), ("rough_linen", "#394a4a")]
    def hang(p, q, z0, z1, i, seed):                                # noqa: E306
        p, q = np.array(p), np.array(q); L = np.hypot(*(q - p)); e = (q - p) / L; n = np.array([e[1], -e[0]]); k = 60; a = np.linspace(0, L, k); g = np.random.default_rng(seed); f = g.uniform(0, 6); P = []
        for z in np.linspace(z1, z0, 10):
            u = (z1 - z) / (z1 - z0); o = .10 + (.012 + .05 * u) * np.sin(a * 9 + f + u) + .02 * np.sin(a * 21 + f); sg = -.05 * (1 - u) ** 2 * np.abs(np.sin(a / .62 * math.pi)); P.append(np.stack([p[0] + e[0] * a + n[0] * o, p[1] + e[1] * a + n[1] * o, np.full(k, z) + sg - .05], -1))
        t = C[i]; s.mesh("hang", np.concatenate(P), [(j * k + m, j * k + m + 1, (j + 1) * k + m + 1, (j + 1) * k + m) for j in range(9) for m in range(k - 1)], s.pbr(textures(t[0]) if t[0].startswith("k03") else t[0], .8, t[1], key=f"hc{i}", bump=.4), smooth=True)
    hang((-2.55, Y1), (-.75, Y1), .35, 2.3, 1, 1); hang((-.85, Y1), (.95, Y1), .25, 2.38, 0, 2); hang((.9, Y1), (2.55, Y1), .4, 2.3, 4, 3); hang((-X, -.4), (-X, 1.2), .45, 2.2, 3, 4); hang((X, 1.3), (X, -.4), .4, 2.25, 2, 5); hang((X, -1.0), (X, -2.4), .5, 2.2, 1, 6)
    red = s.pbr("rough_linen", .7, "#8c2f26", key="hutcloth"); curtain(s, -.48, -.06, .03, 2.04, Y0 + .05, red, folds=5, depth=.05, seed=4); curtain(s, .14, .48, .03, 2.04, Y0 + .05, red, folds=3, depth=.04, seed=6); s.box(-1.6, Y0 - 2.2, -.1, 1.6, Y0 - .02, -.01, s.pbr("dirt_floor", 3.0, "#a8a39a", key="laneg", bump=.7)); q = s.box(-1.5, Y0 - 2.2, 0, 1.5, Y0 - 2.15, 2.6, s.plain("none", "#000000")); s.glow(q, "day", "#f3dcb4", 1.0)
    # rugs, the old man's mat with a sheepskin, the visitor's mat
    rug(s, -.1, .35, 2.5, 3.6, 4, z=.010, seed=33, ground=(92, 40, 34)); mt = s.pbr("hessian_230", .30, "#c99a58", key="mat8", bump=1.0); s.cloth(MAT[0] - .62, MAT[1] - .55, MAT[0] + .62, MAT[1] + .62, .03, s.pbr("rough_linen", .3, "#d8cbb2", key="fleece", bump=1.0), drop=.0, wave=.02, seed=4); s.cloth(GUEST[0] - .50, GUEST[1] - .46, GUEST[0] + .50, GUEST[1] + .46, .022, mt, drop=0, wave=.006, seed=7)
    s.pillow(.62, 1.72, .17, .62, .42, .26, 14, s.pbr(textures("k03_brocade"), .6, "#b08878", key="pl1"), tilt=24); s.pillow(-.72, 1.74, .16, .56, .42, .24, -10, s.pbr("rough_linen", .6, "#6d4a2c", key="pl2"), tilt=20)
    # a low board before the old man with a brass bowl of incense; no books, no signs
    s.box(-.95, .72, .0, -.62, 1.28, .20, w, bevel=.008); lathe(s, [(.001, 0), (.07, 0), (.03, .03), (.03, .07), (.10, .12), (.115, .17), (.105, .17), (.02, .13)], (-.78, 1.0, .20), gold(s, .4), n=28, name="burner"); q = [lathe(s, [(.001, 0), (.012, .008), (.001, .016)], (-.78 + float(r.normal(0, .028)), 1.0 + float(r.normal(0, .028)), .345), s.plain("none", "#000000"), n=6, name="ember") for _ in range(12)]; s.glow(q, "first", "#ff5a1e", 14)
    # candles
    tn = s.pbr("rusty_metal_sheet", .5, "#c0b090", key="can")
    def can(x, y, h, R=.05):                                        # noqa: E306
        lathe(s, [(.001, 0), (R, 0), (R, h), (R * .94, h), (R * .94, h - .01), (.001, h - .01)], (x, y, 0), tn, n=20, name="can"); return h - .008
    for i, (x, y, h) in enumerate(((.62, .62, .14), (.78, .86, .20), (.90, 1.18, .11), (-1.12, .80, .16), (-1.18, 1.14, .22), (1.06, 1.52, .17), (-.98, 1.52, .13), (-1.32, 1.42, .09))):
        candle(s, x, y, can(x, y, .10 + .06 * (i % 3)) if i % 2 else 0, h, "first", light=1.5 if i % 2 == 0 else .9, r=.02 + .004 * (i % 3))
    s.box(-2.55, -.35, .28, -2.25, 2.35, .32, w, bevel=.006); s.box(-2.55, -.35, .72, -2.32, 2.35, .76, w, bevel=.006); [s.box(-2.55, y, 0, -2.28, y + .05, .74, w) for y in (-.3, 1.0, 2.25)]; s.box(-2.2, 2.25, .24, 2.45, 2.5, .28, w, bevel=.006); [s.box(x, 2.28, 0, x + .06, 2.46, .25, w) for x in (-1.9, 0, 2.0)]
    for i in range(13):                                            # the rows that begin to burn by themselves
        y = -.22 + i * .195; candle(s, -2.41 + float(r.uniform(-.04, .04)), y, .32, float(r.uniform(.08, .24)), "own", light=.8 if i % 3 == 1 else 0, r=.019)
        if i % 2:
            candle(s, -2.44 + float(r.uniform(-.03, .03)), y + .05, .76, float(r.uniform(.07, .18)), "own", light=.8 if i % 4 == 1 else 0, r=.018)
    for i in range(17):
        x = -1.95 + i * .262; candle(s, x, 2.38 + float(r.uniform(-.04, .04)), .28, float(r.uniform(.07, .26)), "own", light=.9 if i % 3 == 0 else 0, r=.018 + .003 * (i % 2))
    for i in range(9):
        a = rad(-62 + i * 16); x, y = 2.0 - .35 * math.cos(a) + float(r.uniform(-.1, .1)), .2 + 1.0 * math.sin(a); candle(s, x, y, can(x, y, .07 + .05 * (i % 3), .045) if i % 2 else 0, float(r.uniform(.08, .2)), "own", light=.9 if i % 3 == 0 else 0)
    # tins, jars, bundles of dry plants under the roof
    for x, y, m, h in ((2.3, 1.9, "brass_pot_01", .26), (-2.35, -1.1, "wooden_bucket_01", .32), (2.3, -1.7, "wicker_basket_01", .34), (-2.3, -1.75, "ceramic_pot", .3)):
        s.put(m, x, y, 0, h=h, rz=x * 50)
    lf = s.plain("dryleaf", "#6f5b36", .9)
    for i in range(7):
        x, y = float(r.uniform(-2.2, 2.2)), float(r.uniform(.2, 2.3)); V, F = [], []
        for _ in range(60):
            a, l = float(r.uniform(0, 6.28)), float(r.uniform(.2, .42)); q = float(r.uniform(.02, .10)); n = len(V); V += [(x - .006, y, H - .1), (x + .006, y, H - .1), (x + q * math.cos(a), y + q * math.sin(a), H - .1 - l)]; F.append((n, n + 1, n + 2))
        s.mesh("herbs", V, F, lf)
    # light: the door, thin beams through the holes, the candle haze
    s.world("#0b0e14", .4, "day"); s.lamp("day", (0, Y0 - 1.4, 1.5), 30, "#ffe3b8", size=(1.2, 1.8), kind="AREA", to=(.1, 0, .7)); s.lamp("glow", (0, .9, 1.5), 9, "#ff9d52", size=(1.6, 1.2), kind="AREA", to=(0, .9, 0), actors=False); s.lamp("glow", (.35, -.35, 1.55), 3, "#ff9d52", size=(1.6, 1.2), kind="AREA", to=(0, 1.05, .87));      # the second one for the faces (straight above the old man it would burn a spot on his forehead)
    s.lamp("glow", (-1.9, 1.6, 1.2), 3, "#ff9d52", size=.4)
