"""The garden of the palace by night: a long water between orange trees, palms and cypresses, arcades with rows of lamps on both sides, a pavilion at its end; a wall of tiles with a lion's head that pours water; a terrace over a park that never ends (film k08).
Light groups: moon, night (the sky), lamps (arcades and pavilion), low (small lights along the water and at the fountain)."""
from kit import *
from kit_k04 import pipes
from kit_k08 import *

EXPOSURE, FLOOR = 2.6, 0.0
SHOTS = {
    "water": ((-.55, -9.6, 1.50), (.35, 9.0, 1.85), 50, 1.25),
    "walk": ((-3.55, -6.8, 1.42), (-1.15, 5.0, 1.55), 46, 1.25),
    "lion": ((2.45, 1.15, 1.42), (6.2, 3.5, 1.28), 46, 1.25),
    "park": ((-.35, 13.55, 1.72), (.55, 34.0, 1.35), 48, 1.25),
}
PROBES = [(x, y) for x in (-2.4, 2.4) for y in (-7.5, -4, -.5, 3, 6.5)] + [(4.4, 2.2), (4.9, 3.8), (0, 13), (-1.6, 14.5), (1.6, 14.5), (0, 30, .6), (-8, 34, .6), (8, 36, .6)]
CENTRE, RADIUS = [0, 4, 1.5], 18.0
YA, YB, AX = -13.0, 10.5, 6.6                                       # the court: from YA to YB, the arcades at x = +-AX


def land(X, Y):
    """The park behind the pavilion: soft lawns that fall away."""
    k = np.clip((Y - 15) / 10, 0, 1); return -.05 - .55 * k * k * (3 - 2 * k) + .35 * np.sin(X * .10 + 1) * np.sin(Y * .09) * k + np.clip((Y - 60) / 90, 0, 1) ** 2 * 9


def tent_roof(s, cx, cy, z, a, b, h):
    """The four-sided roof of a Moroccan pavilion: rows of round clay tiles that run up to one point."""
    m = s.pbr("red_sandstone_wall", .5, "#b06a42", key="roofclay", bump=.5, rough=.7); s.mesh("tent", [(cx - a, cy - b, z), (cx + a, cy - b, z), (cx + a, cy + b, z), (cx - a, cy + b, z), (cx, cy, z + h)], [(0, 1, 4), (1, 2, 4), (2, 3, 4), (3, 0, 4), (3, 2, 1, 0)], m); W = []
    for sg in (-1, 1):
        for n, q, o in ((int(a / .13), a, b), (int(b / .13), b, a)):
            for e in np.linspace(-q + .06, q - .06, n):
                t = np.linspace(1.03, min(abs(e) / q, .985), 9); P = [np.full(9, e), sg * o * t, z + h * (1 - t) + .02]
                W.append((np.stack([cx + (P[0] if q == a else P[1]), cy + (P[1] if q == a else P[0]), P[2]], -1), np.full(9, .062)))
    pipes(s, W, m, n=8, name="tiles"); pipes(s, [(np.linspace((cx + i * a * 1.03, cy + j * b * 1.03, z + .05), (cx, cy, z + h + .06), 8), np.full(8, .10)) for i in (-1, 1) for j in (-1, 1)], m, n=10, name="hips")


def build(s):
    r = np.random.default_rng(8); w = plaster(s, "#e6d2ac"); g = gold(s); fl = polished(s, "gardenfl", "marble_01", 1.8, "#8f8672", .16, .05); zb = s.pbr(textures("k03_zellige"), .5, "#ffffff", bump=.1, rough=.14, key="zblue"); zf = s.pbr(textures("k03_floor"), .8, "#d8d0c0", bump=.06, rough=.18, key="zfloorg"); wt = s.plain("gwater", "#071820", .02)
    # the long water, its tiled border, walks on both sides, beds with trees
    s.box(-.80, -8.2, -.35, .80, 8.4, -.07, wt); [s.box(*q, zb) for q in ((-1.12, -8.5, -.2, -.80, 8.7, .05), (.80, -8.5, -.2, 1.12, 8.7, .05), (-1.12, -8.5, -.2, 1.12, -8.2, .05), (-1.12, 8.4, -.2, 1.12, 8.7, .05))]
    for sg in (-1, 1):
        for a, b, m, z in ((1.12, 3.15, fl, 0), (3.15, 3.30, zb, .06), (4.85, 5.0, zb, .06), (5.0, 9.6, zf, 0)):
            u, v = sorted((sg * a, sg * b)); s.box(u, YA, -.2, v, YB + 1.2, z, m)
        u, v = sorted((sg * 3.30, sg * 4.85)); s.box(u, YA, -.2, v, YB, -.02, s.pbr("dirt_floor", 1.4, "#5d4a38", key="bed", bump=.8))
        for i, y in enumerate(np.arange(-11.2, 9.5, 3.4)):
            if sg > 0 and 1.0 < y < 5.4:
                continue
            (cypress(s, sg * 4.05, y, 0, 5.4 + .5 * (i % 2), .60, i + 5) if i % 2 else orange(s, sg * 4.05, y, 0, 2.9, i + 3))
        hedge(s, [(sg * 4.05, y) for y in np.arange(-12.4, 9.8, .42) if not (sg > 0 and 1.0 < y < 5.6)], seed=3 + sg)
    s.box(-1.12, YA, -.2, 1.12, -8.5, 0, fl); s.box(-9.6, YB, -.2, 9.6, 15.2, 0, fl); s.box(-9.6, 15.0, -.2, 9.6, 15.2, .04, zb)
    # arcades with rooms behind, lamps in every arch
    for sg in (-1, 1):
        arcade(s, YA, YB, sg * AX, 7, 5.6, w=.80, hc=2.55, mat=w); u, v = sorted((sg * 9.4, sg * 9.6)); s.box(u, YA, 0, v, YB, 5.6, w); u, v = sorted((sg * 9.36, sg * 9.4)); s.box(u, YA, 0, v, YB, 1.7, zb); s.box(min(sg * 9.6, sg * (AX - .5)), YA, 5.6, max(sg * 9.6, sg * (AX - .5)), YB, 5.75, s.pbr(textures("k03_cedar"), 1.1, "#c08a58", bump=.8, key="bigcedar")); eaves(s, sg * (AX - .62), YA, YB, 5.62, -sg)
        for i in range(7):
            hall_lamp(s, sg * 7.9, YA + (i + .5) * 3.357, 2.9, "lamps", 40, r=.21, h=.52, chain=5.6, col="#ffca92")
    # the wall of tiles with the lion's head (right side, instead of one tree)
    s.box(5.55, 1.55, 0, 5.95, 5.45, 3.1, w); s.box(5.51, 1.75, 0, 5.56, 5.25, 2.75, zb); arch(s, 5.50, 3.5, 1.9, 2.5, 3.0, 2.85, .10, "y", s.pbr(textures("k03_gebs"), .7, "#ecdcb8", bump=1.0, key="liongebs"), g); s.box(5.50, 2.6, 0, 5.53, 4.4, 2.3, s.pbr(textures("k03_zellige_green"), .42, "#ffffff", bump=.2, rough=.18, key="zgreen")); s.box(5.42, 1.45, 3.05, 6.05, 5.55, 3.2, w); [s.box(5.44, 1.5 + .28 * i, 3.2, 6.0, 1.62 + .28 * i, 3.36, s.pbr("red_sandstone_wall", .4, "#4d7a5a", key="gtile")) for i in range(15)]
    m = s.pbr("marble_01", 1.4, "#efe2c8", rough=.18, bump=.02, key="colmarble"); q = s.put("lion_head", 5.36, 3.5, 1.10, rz=-64, h=.78); q = q if isinstance(q, (list, tuple)) else [q]
    for o in q:                                                    # white marble on a plain dark disc, so that one reads it at night
        o.data = o.data.copy(); o.data.materials.clear(); o.data.materials.append(m)
    a = lathe(s, [(.001, 0), (.60, 0), (.60, .05), (.66, .06), (.66, .0)], (0, 0, 0), s.plain("lionback", "#0d3a33", .35), n=48, name="disc"); a.rotation_euler = (0, rad(-90), 0); a.location = (5.50, 3.5, 1.50); s.lamp("low", (4.55, 3.5, .85), 9, "#ffd6a0", size=.12)
    s.box(4.72, 2.55, 0, 5.52, 4.45, .46, zb); s.box(4.66, 2.49, .46, 5.55, 4.51, .54, m, bevel=.01); s.box(4.80, 2.63, .50, 5.44, 4.37, .545, wt); t = np.linspace(0, 1, 16); pipes(s, [(np.stack([5.215 - .20 * t, 3.385 - .16 * t, 1.435 - .90 * t ** 2], -1), .010 + .003 * np.sin(t * 14))], s.plain("jet", "#d4e8f2", .12), n=8, name="jet")   # from the lip of the lion; light, not glass: glass reads as a crack in the tiles
    for y in (1.95, 5.05):
        small_lamp(s, 5.30, y, 1.95, "low", 11); s.box(5.30, y - .012, 2.42, 5.56, y + .012, 2.45, g)
    ottoman(s, 3.75, 2.05, 62, tex="k03_brocade_blue"); ottoman(s, 3.62, 4.55, 118)
    # small lights along the water
    for y in np.arange(-7.6, 8.4, 2.0):
        for sg in (-1, 1):
            lathe(s, [(.001, 0), (.06, 0), (.075, .03), (.055, .045)], (sg * .97, y, .05), g, n=18, name="cup"); o = lathe(s, [(.001, 0), (.008, .010), (.004, .032), (.001, .042)], (sg * .97, y, .09), s.plain("none", "#000000"), n=8, name="flame"); s.glow(o, "low", "#ffc070", 40); s.lamp("low", (sg * .97, y, .22), 1.7, "#ffb468", size=.03, actors=False)
    # the pavilion at the end: open arches, one great lamp, a four-sided tiled roof (no green dome: that shape belongs to the Mosque of Madinah)
    for x in (-2.6, 2.6):
        arcade(s, 10.6, 14.4, x, 1, 5.0, w=.80, hc=2.75, mat=w)
    for y in (10.6, 14.4):
        arcade(s, -2.6, 2.6, y, 1, 5.0, w=.80, hc=2.75, axis="x", mat=w)
    s.box(-3.0, 10.2, 5.0, 3.0, 14.8, 5.22, w); s.box(-3.1, 10.1, 5.22, 3.1, 14.9, 5.32, g); tent_roof(s, 0, 12.5, 5.32, 3.35, 2.60, 2.15); lathe(s, [(.05, 0), (.13, .12), (.04, .24), (.09, .36), (.03, .46), (.05, .54), (.005, .8)], (0, 12.5, 7.42), g, n=20); hall_lamp(s, 0, 12.5, 3.3, "lamps", 95, r=.32, h=.74, chain=5.0)
    # the park behind it: lawns, lone trees, cypresses, pools that carry the moon, a line of small lights
    field(s, land, -90, 90, 15.0, 150, s.pbr("rocky_terrain_02", 4, "#5b6e4a", key="lawn", bump=.5), .75); L = lambda x, y: float(land(np.array(float(x)), np.array(float(y))))   # noqa: E731
    for x, y, h, q in ((-9.5, 24, 7.0, 1), (7.5, 27, 7.8, 2), (12.5, 39, 7.0, 3), (-15, 38, 8.2, 4), (3.6, 52, 7.5, 6), (-4.5, 58, 7.0, 7), (22, 50, 8.0, 8), (-3.4, 25, 5.6, 9), (4.4, 38, 6.6, 10), (-19, 27, 7.4, 11), (18, 30, 6.8, 12)):
        palm(s, x, y, L(x, y), h, q, fronds=22)
    for i, (x, y) in enumerate(((-5.4, 21), (5.6, 21), (-6.4, 27), (13.5, 26), (-12.5, 30), (9.4, 46), (-21, 47), (-10, 50), (17, 60), (-28, 58))):
        cypress(s, x, y, L(x, y), 6.2 + (i % 3) * .7, .72, i + 20)
    for i, (x, y) in enumerate(((-7.2, 30.5), (6.2, 32), (-1.0, 40), (11, 30), (-11, 36))):
        orange(s, x, y, L(x, y), 3.1, i + 40)
    for x, y, a, b in ((-2.8, 33, 4.2, 2.3), (9.5, 34, 2.6, 1.5), (1.5, 45, 6.5, 2.2)):
        q = np.linspace(0, 2 * np.pi, 60); z = L(x, y) + .16; s.mesh("pool", [(x + a * math.cos(t_) * (1 + .1 * math.sin(3 * t_)), y + b * math.sin(t_), z) for t_ in q[:-1]], [tuple(range(59))], wt); s.mesh("shore", [(x + k * a * math.cos(t_) * (1 + .1 * math.sin(3 * t_)), y + k * b * math.sin(t_), z - .02 - (k - 1) * 1.2) for k in (.98, 1.05, 1.16) for t_ in q[:-1]], [(j * 59 + i, j * 59 + (i + 1) % 59, (j + 1) * 59 + (i + 1) % 59, (j + 1) * 59 + i) for j in range(2) for i in range(59)], s.pbr("marble_01", 1.4, "#b9ae98", rough=.3, bump=.02, key="shore"), smooth=True)
    for i in range(34):
        x = -34 + i * 2.05; y = 40 + 9 * math.sin(i * .5) + float(r.uniform(-2, 2)); o = lathe(s, [(.001, -.10), (.10, 0), (.001, .10)], (x, y, L(x, y) + .45), s.plain("none", "#000000"), n=8); s.glow(o, "low", "#ffc070", 45)
    hx = lambda X, Y: 2 + 7 * np.exp(-((X + 60) / 40) ** 2) + 5 * np.exp(-((X - 70) / 46) ** 2) + 1.2 * np.sin(X * .06)   # noqa: E731
    field(s, hx, -260, 260, 150, 260, s.plain("farhill", "#26303c", .95), 6.0, name="hills"); moonball(s, 26, 150, 58, 3.6)
    s.box(-9.6, YA - .3, 0, 9.6, YA, 5.7, w)
    s.world("qwantani_night_puresky", .60, "night", turn=60, tint=(.36, .58, 1.15)); s.lamp("moon", (0, 0, 0), .55, "#a9c4ff", size=.6, kind="SUN", to=(-.34, -.62, -.60)); s.lamp("lamps", (0, 12.5, 2.2), 30, "#ffca92", size=.4)
