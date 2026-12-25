"""The end of the asphalt at the border of the desert: a broken black road that dies in the sand, tracks that part in every direction, an old post without a word on it, far dunes (film k08).
Light groups: sun (high, day), sky, dawn (low cold light from the east for the grey morning)."""
from kit import *
from kit_k04 import pipes
from kit_k08 import *

EXPOSURE, FLOOR = .95, 0.0
SHOTS = {
    "tracks": ((-2.7, -8.6, 2.05), (1.5, 14.0, .95), 46, 1.25),
    "side": ((4.7, -3.9, 1.35), (-1.1, -1.7, .92), 42, 1.25),
    "road": ((-2.1, 3.9, 1.30), (.55, -9.0, 1.15), 46, 1.25),
    "high": ((-8.5, -18.0, 8.4), (2.6, 12.0, -1.0), 44, 1.25),
    "window": ((-4.35, -3.75, 1.52), (-.75, -1.75, 1.22), 36, 1.25),
}
PROBES = [(x, y) for x in (-2.4, 0, 2.4) for y in (-7, -3.6, -1.5, 1.2, 4)] + [(0, 12), (6, -2), (-6, 2)]
CENTRE, RADIUS = [0, -1, 1], 14.0
CAR = (0.0, -2.0)                                                    # where the car stands (its front to +y: face 180)
TR = ((-.25, -9.0), (.02, 0.6), (.31, 9.5), (.72, 30.0), (-.62, -28.0))   # the tracks: angle to the right of +y, where they bend


def way(X, Y):
    """Distance to the nearest track (metres from its middle), and to the nearest wheel rut."""
    d = np.full(np.shape(X), 99.0)
    for i, (a, b) in enumerate(TR):
        y = np.clip(Y - 1.2, 0, None); c = math.tan(a) * y * (1 - np.exp(-y / 14)) + 1.1 * np.sin(y * .09 + i) * np.clip(y / 20, 0, 1); d = np.minimum(d, np.abs(X - c) / np.sqrt(1 + (math.tan(a)) ** 2) + np.where(Y < 1.2, 50, 0))
    return d


def ground(X, Y):
    q = np.hypot(X, np.clip(Y - 4, 0, None)); k = np.clip((Y - 34) / 70, 0, 1); k = k * k * (3 - 2 * k); side = np.clip((np.abs(X) - 40) / 80, 0, 1); z = dunes(X, Y, 13, 58, 8, 12) * np.maximum(k, side * .5 * np.clip((Y + 60) / 80, 0, 1)) + .10 * np.sin(X * .22 + 1) * np.sin(Y * .17) + .04 * np.sin(X * .9) * np.sin(Y * .7 + X * .3)
    d = way(X, Y); z = z - .07 * np.exp(-((d - .72) / .20) ** 2) + .035 * np.exp(-((d - 1.05) / .18) ** 2); u = np.clip((np.hypot(X, Y) - 185) / 130, 0, 1); z = z + 9.0 * u * u * (3 - 2 * u); rd = np.clip((3.6 - np.abs(X)) / .8, 0, 1) * np.clip((1.0 - Y) / 1.6, 0, 1); return z * (1 - rd) - .06 * rd


def build(s):
    ring_field(s, ground, sand(s, "esand", "#cb9c6a", "#ad8052", .15, .30), (0, 0), 0, 460, 560, 340)
    # the road: broken edge, patches of blown sand, a worn middle line
    r = np.random.default_rng(3); ys = np.linspace(-170, 1.6, 700); e = lambda sd, f: .10 * np.sin(ys * 1.3 + sd) + .07 * np.sin(ys * 3.7 + sd * 2) + .05 * np.sin(ys * 9.1 + sd) * f   # noqa: E731
    hw = 2.9 * np.clip((1.75 - ys) / .5, 0, 1) ** .4; L, R = -hw + e(1, 1), hw + e(5, 1); n = 24; P = []
    for i, y in enumerate(ys):
        x = np.linspace(L[i], R[i], n); z = .035 - .05 * (np.abs(np.linspace(-1, 1, n)) ** 8) + .008 * np.sin(x * 3 + y) * np.sin(y * 1.9); P.append(np.stack([x, np.full(n, y) + .22 * np.sin(x * 4.2) * (y > 1.2) + .10 * np.sin(x * 11) * (y > 1.2), z], -1))
    P = np.concatenate(P); i = np.arange(len(ys) - 1)[:, None] * n + np.arange(n - 1); from_ = np.stack([i, i + 1, i + n + 1, i + n], -1).reshape(-1, 4); s.mesh("road", P, from_, s.pbr("asphalt_02", 3.4, "#8d8a86", key="oldroad", bump=.7), smooth=True)
    # the wheel tracks: pressed, darker sand, two ruts for each way
    rt = sand(s, "rutsand", "#96744e", "#83643f", .09, .5)
    for i, (a, b) in enumerate(TR):
        y = 1.4 + (np.linspace(0, 1, 260) ** 1.6) * 120; q = y - 1.2; c = math.tan(a) * q * (1 - np.exp(-q / 14)) + 1.1 * np.sin(q * .09 + i) * np.clip(q / 20, 0, 1); nx = np.gradient(c, y); k = np.sqrt(1 + nx ** 2)
        for o in (-.72, .72) if i in (0, 1, 3) else (-.66, .66):
            w = .17 + .03 * np.sin(q * 1.7 + o); F = np.linspace(-1, 1, 5); X_ = c[:, None] + (o + F[None] * w[:, None]) / k[:, None]; Y_ = y[:, None] - (o + F[None] * w[:, None]) * nx[:, None] / k[:, None]; Z = ground(X_, Y_) + .024 - .016 * np.abs(F[None]) ** 3 + .0004 * y[:, None]; j = np.arange(259)[:, None] * 5 + np.arange(4); s.mesh("rut", np.stack([X_, Y_, Z], -1).reshape(-1, 3), np.stack([j, j + 1, j + 6, j + 5], -1).reshape(-1, 4), rt, smooth=True)
    ln = s.plain("oldline", "#a9a493", .9)
    for y in np.arange(-150, -3, 9.0):
        s.box(-.06, y, .030, .06, y + 3.2, .042, ln)
    # sand that has blown over the tar
    sm = sand(s, "esand", "#cb9c6a", "#ad8052", .15, .30)
    for x, y, a, b, h in ((-2.2, -4.5, 1.5, 2.4, .06), (2.5, -8.5, 1.3, 3.6, .08), (1.9, .4, 1.6, 1.3, .07), (-1.2, .9, 1.9, .9, .06), (-2.6, -13, 1.6, 4, .10), (2.2, -20, 2.2, 3, .10)):
        u = np.linspace(-1, 1, 30); U, V = np.meshgrid(u, u, indexing="ij"); rr = np.hypot(U, V) * (1 + .15 * np.sin(np.arctan2(V, U) * 3 + x)); Z = .034 + h * np.clip(1 - rr ** 2, -.4, 1); i = np.arange(29)[:, None] * 30 + np.arange(29); s.mesh("drift", np.stack([x + U * a, y + V * b, Z], -1).reshape(-1, 3), np.stack([i, i + 30, i + 31, i + 1], -1).reshape(-1, 4), sm, smooth=True)
    # stones, dry bushes, an old post, a tyre, a drum
    g = lambda x, y: float(ground(np.array(float(x)), np.array(float(y))))   # noqa: E731
    pts = [(float(r.uniform(-26, 26)), float(r.uniform(-34, 36))) for _ in range(120)]; pts = [p for p in pts if abs(p[0]) > 3.8 or p[1] > 3]; pts = [p for p in pts if float(way(np.array(p[0]), np.array(p[1]))) > 1.6 and math.hypot(p[0] + 2.7, p[1] + 8.6) > 2.4 and math.hypot(p[0] - 4.7, p[1] + 3.9) > 1.8 and math.hypot(p[0] + 2.1, p[1] - 3.9) > 1.8]
    for m in ("namaqualand_boulder_02", "namaqualand_boulder_04", "namaqualand_boulder_05"):
        lighter(s, m, .3)
    for i, (x, y) in enumerate(pts[:70]):
        s.put(("namaqualand_boulder_02", "namaqualand_boulder_04", "namaqualand_boulder_05")[i % 3], x, y, g(x, y) - .05, rz=float(r.uniform(0, 360)), h=float(r.uniform(.08, .34)))
    for x, y in ((-4.6, -1.2), (5.0, .9), (3.9, 5.5), (-5.2, 6.8)):
        s.put("namaqualand_stones_01", x, y, g(x, y) - .02, rz=x * 70, h=.10)
    scatter(s, "dry_branches_medium_01", [(-4.4, 2.7), (5.6, 3.2), (-6.4, -6.2), (6.4, -7.0), (3.4, 11.5), (-3.2, 12.6)], (.45, .85), seed=3, gz=g, sink=.03); bushes(s, [(-4.9, .4, .42), (4.3, 1.6, .5), (7.2, -1.6, .6), (-7.6, 4.2, .6), (5.2, 9.0, .5), (-4.4, 10.5, .45), (9.5, 6.5, .6), (-10, -3, .6), (3.6, -12, .5), (-4.2, -15, .6)], g)
    w = s.pbr("weathered_planks", 1.2, "#9a8268", key="lw", bump=.6); lathe(s, [(.055, 0), (.045, 2.3)], (3.55, 1.6, -.1), w, n=10, name="post", rz=0).rotation_euler = (rad(4), rad(-6), 0); o = slab(s, (.95, .03, .26), (3.30, 1.52, 1.78), -12, w, bevel=.004, tilt=(0, 5)); o = slab(s, (.80, .03, .22), (3.42, 1.50, 1.45), 16, w, bevel=.004, tilt=(0, -4)); lathe(s, [(.20, 0), (.30, .02), (.33, .10), (.30, .18), (.20, .20), (.20, 0)], (-3.9, -.6, -.04), s.plain("tyre", "#17171a", .9), n=24, name="tyre")
    # poles that follow the road and end with it
    ro = s.plain("cable", "#1a1a1a", .7); T = [(-6.2, y) for y in (-1.0, -34, -67, -100, -133)]
    for x, y in T:
        lathe(s, [(.11, 0), (.08, 6.2)], (x, y, -.2), w, n=8, name="pole"); s.box(x - .7, y - .05, 5.4, x + .7, y + .05, 5.5, w)
    for a, b in zip(T[:-1], T[1:]):
        for q in (-.62, .62):
            t = np.linspace(0, 1, 14); pipes(s, [(np.stack([np.full(14, a[0] + q), a[1] + (b[1] - a[1]) * t, 5.5 - 1.1 * 4 * t * (1 - t) * .6], -1), np.full(14, .012))], ro, n=4)
    s.world("kloofendal_48d_partly_cloudy_puresky", .80, "sky", turn=120, seen=.62); s.lamp("sun", (0, 0, 0), 3.6, "#ffe0b4", size=.6, kind="SUN", to=(-.62, .34, -.66)); s.lamp("dawn", (0, 0, 0), 1.0, "#ffc9a0", size=3.0, kind="SUN", to=(-.86, .30, -.16))
