"""Red rock country outside the town (film k07: the last meeting): a sandy track between boulders, red walls, the edge of a deep valley with the far town in it.
The plain lies at z = 0; the valley begins at y = edge(x) (about 8); his hiding place is the heap of rocks at HIDE. The cars are Things (the rented car at CAR). Light groups: sky (first light), sun (low, from the east), moon, city (the far town), lamps (a car's headlamps on the track)."""
from kit import *
from kit_k04 import *
from kit_k03 import lighter
from kit_k07 import skyline

EXPOSURE, FLOOR = 2.6, 0.0
HIDE, CAR = (-8.3, -11.2, 2.36), (3.4, .2, 250)                     # where he lies on the rocks (x, y, height); the car on the track (x, y, rz)
SHOTS = {
    "hide": ((-11.0, -14.6, 4.35), (2.6, .8, .0), 38, 1.25),        # over his shoulder: the track, the car, the valley
    "track": ((-1.7, -4.7, 1.45), (4.2, 1.6, .95), 42, 1.25),       # beside the car
    "edge": ((-6.6, 1.2, 1.55), (4.6, 9.4, .55), 42, 1.25),         # along the brink
    "far": ((-1.0, -9.5, 2.7), (1.4, 24.0, -.9), 42, 1.25),         # small people, a big valley
}
PROBES = [(x, y) for x in (-5, -1, 2.5, 6) for y in (-6, -2, 1.5, 5)] + [(-8.3, -11.2, 3.2), (-9.6, -13, 3.6)]
CENTRE, RADIUS = [0, 0, 1], 20.0


def edge(X):
    return 8.2 + 1.3 * np.sin(X * .23 + 1) + .7 * np.sin(X * .61) + .25 * np.sin(X * 1.9)


def steps(z, h=2.2, k=.78):
    """Layers of the rock: flat benches and steep walls."""
    q = z / h; i = np.floor(q); f = q - i; return (i + np.clip((f - k) / (1 - k), 0, 1) ** .8 * .9 + f * .10) * h


def ground(X, Y):
    n = .10 * np.sin(X * .5 + Y * .3) * np.sin(Y * .42 + 1) + .035 * np.sin(X * 2.3 + Y) * np.sin(Y * 1.9 - X * .6) + .012 * np.sin(X * 7 + Y * 3) * np.sin(Y * 6); m = 2.5 * np.exp(-((X + 8.9) ** 2 / 9.0 + (Y + 12.2) ** 2 / 8.0) ** 2); d = Y - edge(X); c = np.clip(d / 3.4, 0, 1); w = .30 * np.sin(X * 1.3 + 2) + .18 * np.sin(X * 3.1); drop = 52 * np.maximum(c + .02 * np.sin(c * 40 + w * 4), 0) ** 1.2; lip = .16 * np.exp(-((d + .7) / .6) ** 2) * (np.sin(X * 1.7) > -.2); road = np.exp(-((Y + .4 - .9 * np.sin(X * .13)) / 1.9) ** 4); return n * (1 - .8 * road) + m + lip - drop * (d > 0)


def far_land(X, Y):
    u = np.sin(X * .021 + 1.3) * 26 + np.sin(X * .053) * 9 + np.sin(X * .17 + Y * .02) * 3; q = Y - 175 - u; h = np.clip(q / 60, 0, 1) * (66 + 14 * np.sin(X * .016 + 2) + 6 * np.sin(X * .05)); floor_ = -54 + 2.0 * np.sin(X * .07) * np.sin(Y * .05) + np.clip(40 - Y, 0, 40) * .5; return floor_ + steps(h, 9.0, .62)


def wall(X, Y):
    q = np.clip((np.hypot((X - 44) / 1.1, (Y + 22) / 1.3) - 17 - 2.2 * np.sin(np.arctan2(Y + 22, X - 44) * 7) - 1.0 * np.sin(np.arctan2(Y + 22, X - 44) * 17)) / -8.5, 0, 1); return steps(q * (19 + 2 * np.sin(X * .3)), 2.6, .70) + .25 * np.sin(X * 1.3) * np.sin(Y * 1.7) * (q > .02) - .4


def build(s):
    sd = s.pbr("rocky_terrain_02", 3.0, "#c58358", key="redsand", bump=.7); rk = s.pbr("rock_face_03", 5.0, "#c97a52", key="redrock", bump=.9); rf = s.pbr("rock_face_03", 34.0, "#b9704e", key="redfar", bump=.6); field(s, ground, -30, 30, -26, 13, sd, .20); field(s, far_land, -330, 330, 12, 330, rf, 3.0, name="far land"); field(s, lambda X, Y: np.minimum(ground(np.clip(X, -29, 29), np.clip(Y, -25, 5)) * 0 - .12, 9), -160, 160, -120, 6, sd, 4.0, name="plain"); field(s, wall, 20, 70, -48, 6.5, rk, .5, name="wall"); field(s, lambda X, Y: wall(X * -1 + 1, Y * .8 - 12) * .85, -66, -20, -34, 8, rk, .5, name="wall")
    lighter(s, "shrub_01", .25); r = np.random.default_rng(5); g = lambda x, y: float(ground(np.array(float(x)), np.array(float(y))))   # noqa: E731
    for m in ("namaqualand_boulder_02", "namaqualand_boulder_04", "namaqualand_boulder_05"):
        lighter(s, m, .4)
    B = ("namaqualand_boulder_02", "namaqualand_boulder_04", "namaqualand_boulder_05")
    for i, (x, y, h, z) in enumerate(((-7.0, -10.2, 1.05, 1.5), (-9.6, -10.1, 1.25, 1.4), (-10.9, -12.0, 1.3, 1.5), (-6.3, -12.2, 1.2, 1.2), (-5.4, -9.9, 1.5, -.2), (-8.3, -8.6, 1.4, -.1), (-11.8, -9.6, 1.9, -.2), (-12.8, -13.2, 1.6, .2), (-4.6, -13.0, 1.6, -.2))):
        s.put(B[i % 3], x, y, z, rz=i * 57, h=h, layer="rocks")
    for i, (x, y, h) in enumerate(((7.6, 4.6, 1.5), (9.4, 3.0, 2.2), (-6.6, 6.9, .9), (-9.0, 5.6, 1.7), (7.9, -4.8, 1.9), (10.5, -6.4, 2.8), (12, -1.2, 1.3), (-13, 1.6, 2.2), (5.4, -7.6, .7), (-1.4, 6.2, .45), (-3.0, -6.7, .6), (14.5, 5.0, 2.4), (.9, 6.9, .35), (17, -9, 3.2), (-16, -4, 2.6))):
        s.put(B[(i + 1) % 3], x, y, g(x, y) - h * .16, rz=i * 83, h=h, layer="rocks" if h > .8 and y < 5 and abs(x) < 12 else "back")
    P = [(float(r.uniform(-26, 26)), float(r.uniform(-24, 7))) for _ in range(150)]; P = [p for p in P if abs(p[1] + .4) > 2.6 and all(math.hypot(p[0] - q[0][0], p[1] - q[0][1]) > 2.0 for q in SHOTS.values()) and math.hypot(p[0] + 8.6, p[1] + 11.8) > 3.6 and p[1] < float(edge(np.array(p[0]))) - .7]; scatter(s, "shrub_01", P[:46], (.45, 1.0), seed=4, gz=g, sink=.03); [s.put(B[i % 3], x, y, g(x, y) - .05, rz=i * 41, h=float(r.uniform(.10, .38))) for i, (x, y) in enumerate(P[46:100])]
    for i in range(int(3)):
        s.put("dry_branches_medium_01", (-2.4, 6.4, 1.0)[i], (-8.2, -3.4, 5.4)[i], g((-2.4, 6.4, 1.0)[i], (-8.2, -3.4, 5.4)[i]) - .02, rz=i * 70, s=.7)
    rt = s.pbr("sand_01", 2.0, "#7e4a31", key="rut")                 # two wheel tracks along the way
    x = np.linspace(-29, 29, 260)
    for o in (-.72, .72):
        yy = -.4 + .9 * np.sin(x * .13) + o; F = np.linspace(-.21, .21, 4); X_, Y_ = np.repeat(x[:, None], 4, 1), yy[:, None] + F[None] * (1 + .45 * np.sin(x * 2.3 + o * 9) * np.sin(x * .9 + o * 4))[:, None]; Z = ground(X_, Y_) + .012; j = np.arange(259)[:, None] * 4 + np.arange(3); s.mesh("rut", np.stack([X_, Y_, Z], -1).reshape(-1, 3), np.stack([j, j + 4, j + 5, j + 1], -1).reshape(-1, 4), rt, smooth=True)
    n0 = len(s.layers["back"]); skyline(s, 150, -70, 120, 60, 31, hi=16, k=7.0)                                                        # the far town lies on the valley floor
    for o in s.layers["back"][n0:]:
        o.location.z -= 50
    V = [(float(r.normal(20, 60)), float(r.uniform(60, 165))) for _ in range(420)]; Q = np.array([p for x, y in V for p in ((x - .35, y, -51.4), (x + .35, y, -51.4), (x + .35, y, -50.4), (x - .35, y, -50.4))]); o = fast("street lights", Q, np.arange(len(Q)).reshape(-1, 4)); s.add(o, "back"); s.glow(o, "city", "#ffb060", 9)
    s.world("qwantani_dawn_puresky", .9, "sky", turn=0, seen=.9); s.lamp("sun", (0, 0, 0), 2.6, "#ffae72", size=1.0, kind="SUN", to=(-.80, -.42, -.20)); s.lamp("moon", (0, 0, 0), .9, "#9dbcff", size=1.2, kind="SUN", to=(.62, .55, -.62)); s.lamp("lamps", (CAR[0] - 2.4, CAR[1] - .9, .75), 420, "#ffe6bc", size=.06, kind="SPOT", to=(CAR[0] - 12, CAR[1] - 4.2, .0), angle=54, blend=.7)
