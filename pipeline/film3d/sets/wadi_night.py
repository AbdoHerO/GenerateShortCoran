"""A dry valley outside the town at night: boulders, a thin stream that carries the moon, reeds, a flat stone to sit on, the lights of the town far away (film k03).
Light groups: moon, night (the sky), town (warm windows and lamps far away)."""
from kit import *
from kit import _rot
from kit_k03 import *

EXPOSURE, FLOOR = 4.0, 0.0
SEAT = (.35, .55)                                                   # the flat stone, .42 m high
SHOTS = {
    "wide": ((-3.6, -5.2, 1.55), (1.2, 6.5, 1.25), 44, 1.25),
    "stone": ((2.35, -1.55, 1.15), (.15, .85, .78), 38, 1.28),
}
PROBES = [(x, y) for x in (-2.5, -1, .4, 1.8) for y in (-3.5, -1.5, .5, 2.5)] + [(.35, 5), (-1.5, 7)]
CENTRE, RADIUS = [0, 1, .8], 9.0


def ground(X, Y):
    c = 2.2 + .9 * np.sin(Y * .28 + .6) + .35 * np.sin(Y * .8); d = X - c; z = -.42 * np.exp(-(d / 1.0) ** 2) + .10 * np.sin(X * 1.1 + Y * .5) * np.sin(Y * .9) * np.exp(-((X - .3) ** 2 + (Y - .4) ** 2) / 8 * 0) * .55 + np.clip((np.abs(d) - 4.5), 0, 99) ** 1.25 * .15 + .03 * np.sin(X * 5.1 + Y * 3) * np.sin(Y * 4.3 - X)
    near = np.exp(-((X + .6) ** 2 / 5 + (Y + .8) ** 2 / 9)); return z * (1 - .8 * near)


def rock(s, x, y, z, size, rz, m, seed):
    """A worn stone with a flat top, good to sit on; its top at z + size[2]."""
    r = np.random.default_rng(seed); n, k = 40, 22; u, v = np.meshgrid(np.linspace(0, 2 * math.pi, n, endpoint=False), np.linspace(-math.pi / 2, math.pi / 2, k), indexing="ij"); e = lambda q, p: np.sign(q) * np.abs(q) ** p   # noqa: E731
    X, Y, Z = e(np.cos(v), .55) * e(np.cos(u), .62), e(np.cos(v), .55) * e(np.sin(u), .62), e(np.sin(v), .42); d = 1 + .05 * np.sin(X * 4 + seed) * np.cos(Y * 5) + .035 * np.sin(Y * 9 + X * 6 + Z * 5) + .02 * np.sin(X * 17 + Z * 11) + r.normal(0, .004, X.shape)
    P = np.stack([X * d * size[0] / 2, Y * d * size[1] / 2, (Z * np.where(Z > .8, 1, d) + 1) * size[2] / 2], -1).reshape(-1, 3); P[:, 0] += .07 * (1 - P[:, 2] / size[2]) * np.sign(P[:, 0]); i, j = np.meshgrid(np.arange(n), np.arange(k - 1), indexing="ij"); i, j = i.ravel(), j.ravel(); q = (i + 1) % n
    o = s.mesh("seat stone", P, np.stack([i * k + j, q * k + j, q * k + j + 1, i * k + j + 1], -1), m, smooth=True); o.location = (x, y, z); o.rotation_euler = (0, 0, rad(rz)); return o


def build(s):
    m = s.pbr("rocky_terrain_02", 3.2, "#c0a88c", key="wadi", bump=.7); field(s, ground, -26, 26, -10, 34, m, .22); field(s, lambda X, Y: -.30 + 0 * X, -4, 8, -10, 34, s.plain("stream", "#0a1216", .06), 1.0, name="water")
    r = np.random.default_rng(6); g = lambda x, y: float(ground(np.array(x), np.array(y)))   # noqa: E731
    rock(s, SEAT[0], SEAT[1], -.10, (1.05, .74, .53), 14, s.pbr("dry_ground_rocks", 1.6, "#b8a78e", key="seat", bump=.8), 3)
    pts = []
    while len(pts) < 60:
        x, y = float(r.uniform(-7, 8)), float(r.uniform(-7, 18)); c = 2.2 + .9 * math.sin(y * .28 + .6) + .35 * math.sin(y * .8)
        if abs(x - c) < 1.7 or r.random() < .16:
            if math.hypot(x - SEAT[0], y - SEAT[1]) > 1.1 and math.hypot(x + 3.6, y + 5.2) > 2.0 and math.hypot(x - 2.35, y + 1.55) > 1.0 and not (-1.6 < x < .9 and -4.5 < y < .2):
                pts.append((x, y))
    [lighter(s, "namaqualand_boulder_0%d" % k, .35) for k in (2, 4, 5)]
    for i, (x, y) in enumerate(pts):
        s.put(("namaqualand_boulder_02", "namaqualand_boulder_04", "namaqualand_boulder_05")[i % 3], x, y, g(x, y) - .10, rz=float(r.uniform(0, 360)), h=float(r.uniform(.18, .62)), tilt=(float(r.uniform(-14, 14)), float(r.uniform(-14, 14))))
    for x, y in ((-1.7, 1.6), (-2.3, -.9), (.9, 3.2)):
        s.put("namaqualand_stones_01", x, y, g(x, y) - .03, rz=float(r.uniform(0, 360)), h=.12)
    # reeds along the water: bundles of thin leaves
    V, F = [], []
    for _ in range(1500):
        y = float(r.uniform(-1.5, 24)); c = 2.2 + .9 * math.sin(y * .28 + .6) + .35 * math.sin(y * .8); x = c + float(r.choice((-1, 1))) * float(r.normal(1.25, .24)); k = math.sin(y * 1.7) + math.sin(y * .6 + 1)
        if k < .15 or math.hypot(x - SEAT[0], y - SEAT[1]) < 1.0 or math.hypot(x - 2.35, y + 1.55) < 2.3:
            continue
        h = float(r.uniform(.9, 2.1)); a = float(r.uniform(0, 6.28)); b = float(r.uniform(.05, .38)) * h; w = .011; zz = g(x, y) - .05; e, f = math.cos(a), math.sin(a); n = len(V); V += [(x - f * w, y + e * w, zz), (x + f * w, y - e * w, zz), (x + e * b * .35 + f * w * .8, y + f * b * .35 - e * w * .8, zz + h * .62), (x + e * b * .35 - f * w * .8, y + f * b * .35 + e * w * .8, zz + h * .62), (x + e * b, y + f * b, zz + h)]; F += [(n, n + 1, n + 2, n + 3), (n + 3, n + 2, n + 4)]
    s.mesh("reeds", V, F, s.plain("reed", "#4c5232", .7)); scatter(s, "grass_medium_01", [(float(r.uniform(-6, 7)), float(r.uniform(-4, 14))) for _ in range(46)], (.7, 1.3), seed=5, gz=g, sink=.02)
    lighter(s, "island_tree_02", .16); s.box(-130, 30, -2, 130, 150, -.36, s.plain("plain", "#2c2a25", .95), name="plain"); s.box(-130, -60, -2, 130, 30, -.62, s.plain("plain", "#2c2a25", .95), name="plain"); s.put("island_tree_02", -7.5, 11.0, g(-7.5, 11) - .1, rz=30, h=5.2)
    # hills and the town: low houses with a few warm windows, a minaret's plain tower far away, lamps
    foot = lambda Y: np.clip((Y - 34) / 10, 0, 1) ** 2 * (3 - 2 * np.clip((Y - 34) / 10, 0, 1)); hill = lambda X, Y: -.7 + (1.7 + 3.2 * np.exp(-((X + 14) / 16) ** 2) + 2.3 * np.exp(-((X - 22) / 14) ** 2) + .5 * np.sin(X * .21 + Y * .1) + (Y - 60) * .05) * foot(Y);          # the foot goes down into the plain: no light of the horizon under the hills
    field(s, hill, -90, 90, 34, 130, s.plain("hill", "#33302a", .95), 2.4, name="hills"); hm = [s.plain("house" + c, c, .9) for c in ("#6d5c4a", "#5c5348", "#7a6854")]; wn = s.plain("none", "#000000"); k = 0
    for i in range(150):
        x = float(r.normal(8, 17)); y = float(r.uniform(66, 104)); z = float(hill(np.array(x), np.array(y))); w, d, h = float(r.uniform(3, 6)), float(r.uniform(3, 6)), float(r.uniform(3, 8)); s.box(x - w / 2, y - d / 2, z - 1, x + w / 2, y + d / 2, z + h, hm[i % 3], name="house")
        if r.random() < .75:
            for _ in range(int(r.integers(1, 4))):
                u, v = float(r.uniform(-w * .4, w * .4)), float(r.uniform(.8, h - .6)); o = s.box(x + u - .28, y - d / 2 - .05, z + v - .32, x + u + .28, y - d / 2 - .02, z + v + .32, wn, name="light"); s.glow(o, "town", ("#ffb35c", "#ffcf8a", "#ff9a48")[k % 3], 11); k += 1
    for i in range(26):
        x = -34 + i * 3.1 + float(r.uniform(-1, 1)); y = 62 + float(r.uniform(-1.5, 1.5)); z = float(hill(np.array(x), np.array(y))); s.box(x - .04, y - .04, z, x + .04, y + .04, z + 4.4, hm[1], name="post"); o = lathe(s, [(0, -.16), (.16, 0), (0, .16)], (x, y, z + 4.4), wn, n=8); s.glow(o, "town", "#ffc27a", 60)
    s.world("qwantani_night_puresky", .55, "night", turn=60, tint=(.62, .78, 1.15)); s.lamp("moon", (0, 0, 0), .42, "#a9c4ff", size=.6, kind="SUN", to=(-.42, -.62, -.50))
