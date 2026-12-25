"""Open land beside a highway at first light, near a university outside the town: a low wall with a bench, eucalyptus trees, a lamp post, the road on its bank, the campus far off (film k03).
The lorry, its sand and the cars are Things (k03_lorry, k03_sand). Light groups: sky (dawn), sun (the first low light), lamp (street lamps, windows of the campus)."""
from kit import *
from kit import _rot
from kit_k03 import *

EXPOSURE, FLOOR = 2.2, 0.0
BENCH = (0.0, .25)                                                  # the middle of the bench, seat .45 m high, one looks towards +y (the road)
ROAD_Y, ROAD_Z = 34.0, 1.6                                          # the near lane; cars drive along x
SHOTS = {
    "bench": ((-2.6, -2.1, 1.25), (.55, 3.6, 1.12), 42, 1.25),
    "back": ((.85, -3.3, 1.52), (-.1, 14.0, 1.45), 40, 1.25),
    "face": ((1.95, 2.75, 1.10), (-.35, -.1, .98), 38, 1.28),
    "road": ((1.0, 14.0, 1.95), (-2.0, 36.0, 2.35), 34, 1.25),
    "wreck": ((7.5, 25.6, 3.15), (-1.8, 35.5, 2.2), 40, 1.25),
    "campus": ((-3.2, 1.2, 1.55), (14.0, -24.0, 2.6), 42, 1.25),
    "side": ((-1.95, .66, 1.16), (1.1, .14, .96), 38, 1.28),
    "close": ((-1.42, 2.05, 1.06), (-.22, .12, 1.02), 36, 1.28),
    "far": ((-7.5, 15.5, 2.0), (.6, .1, 1.05), 24, 1.25),
    "ridge": ((-2.2, -6.6, 3.4), (2.6, 20.0, -1.0), 36, 1.25),       # from high behind: the small bench, the open land, the road and the town in the first light
    "behind": ((1.15, -1.75, 1.42), (-.90, 3.89, .25), 42, 1.28),   # behind the free half of the bench: he on the left, the empty place in the middle
}
PROBES = [(x, y) for x in (-2, 0, 1.8) for y in (-3, -.6, .8, 3, 8)] + [(-.4, .3)] + [(x, y) for x in (-10, -4, 2, 8) for y in (14, 24, 29.5)] + [(x, y, 2.7) for x in (-20, -10, -3, 3, 10, 20) for y in (33, 36)] + [(3, -6), (6, -10), (9, -16)]
CENTRE, RADIUS = [0, 14, 2], 26.0


def land(X, Y):
    b = np.clip((Y - 28.5) / 3.2, 0, 1); b = b * b * (3 - 2 * b); e = np.clip((Y - 43.5) / 4, 0, 1); z = ROAD_Z * b * (1 - e * .6) + (1 - b) * (.10 * np.sin(X * .7 + Y * .3) * np.sin(Y * .5) + .03 * np.sin(X * 3.1) * np.sin(Y * 2.7)); near = np.exp(-(X ** 2 / 10 + (Y + .4) ** 2 / 10)); return z * (1 - near) - .02 - np.where((Y > 31.8) & (Y < 42.8), .10, 0)


def post(s, x, y, rz, h):
    """A plain street lamp: a tapered steel pole on a foot, an arm to one side, a flat head that glows warm underneath."""
    st = s.plain("post", "#4a4e4c", .55, .6); lathe(s, [(0, 0), (.16, 0), (.16, .03), (.09, .05), (.075, .5), (.06, .52), (.042, h - .05), (.03, h), (0, h)], (x, y, 0), st, n=16); T = lambda *p: tuple(_rot([p], rz, (x, y, 0))[0])   # noqa: E731
    slab(s, (.95, .05, .05), T(.45, 0, h - .10), rz, st, bevel=.01); slab(s, (.46, .20, .08), T(.95, 0, h - .13), rz, st, bevel=.02); o = slab(s, (.34, .15, .015), T(.95, 0, h - .147), rz, st); s.glow(o, "lamp", "#ffc27a", 60)


def house(s, x, y, w, d, h, m, r, wn, dk):
    """A house of the town, seen from far: a flat roof with a parapet, rows of small windows (some lit), a water tank or an aerial."""
    s.box(x - w / 2, y - d / 2, -1, x + w / 2, y + d / 2, h, m, name="house"); s.box(x - w / 2 - .12, y - d / 2 - .12, h, x + w / 2 + .12, y - d / 2 + .10, h + .55, m, name="house"); f = y - d / 2 - .03
    if r.random() < .6:
        a = float(r.uniform(-w * .3, w * .3)); s.box(x + a - 1.5, y - 1.2, h, x + a + 1.5, y + 1.8, h + 2.2, m, name="house")
    if r.random() < .5:
        a = float(r.uniform(-w * .4, w * .4)); s.box(x + a - .5, y - .5, h, x + a + .5, y + .5, h + 1.2, dk, name="tank")
    if r.random() < .5:
        a = float(r.uniform(-w * .4, w * .4)); s.box(x + a - .03, y, h, x + a + .03, y + .06, h + 2.6, dk, name="aerial"); s.box(x + a - .5, y, h + 2.2, x + a + .5, y + .05, h + 2.27, dk, name="aerial")
    for j in range(max(1, int((h - .6) / 2.9))):
        for i in range(int(w / 2.6)):
            q = r.random()
            if q < .72:
                u, v = x - w / 2 + 1.3 + i * 2.6, 1.3 + j * 2.9; o = s.box(u - .45, f - .03, v - .6, u + .45, f, v + .6, dk, name="win")
                if q < .13:
                    s.glow(o, "lamp", "#ffc27a", 7)


def build(s):
    r = np.random.default_rng(8); g = lambda x, y: float(land(np.array(float(x)), np.array(float(y))))   # noqa: E731
    field(s, land, -30, 30, -10, 46, s.pbr("rocky_terrain_02", 3.4, "#b09a78", key="earth", bump=.5), .4); field(s, lambda X, Y: land(X, np.clip(Y, -10, 45)) - .06, -170, 170, -120, 220, s.pbr("dirt_floor", 6.0, "#8d8062", key="far"), 5.0, name="far land")
    # path, bench, wall
    s.box(-9, -1.45, -.1, 9, 1.05, .0, s.pbr("concrete_floor_painted", 2.4, "#a89f90", key="path", rough=.75)); s.box(-9, 1.02, -.1, 9, 1.18, .10, s.plain("kerb", "#a39c8e", .85)); wd = s.pbr("weathered_planks", 1.0, "#9a7a58", key="slatw"); ir = s.plain("iron", "#23272a", .5, .5)
    for i in range(4):
        slab(s, (1.75, .085, .035), (BENCH[0], BENCH[1] - .16 + i * .105, .415), 0, wd, "bench", bevel=.006)          # a layer of its own: clean edges when the camera moves
    [slab(s, (1.75, .03, .09), (BENCH[0], BENCH[1] - .25 - .035 * i, .56 + i * .13), 0, wd, "bench", bevel=.006, tilt=(-10, 0)) for i in range(3)]; [slab(s, (.06, .44, .41), (BENCH[0] + u, BENCH[1], 0), 0, ir, "bench", bevel=.01) for u in (-.72, .72)]; [slab(s, (.04, .04, .56), (BENCH[0] + u, BENCH[1] - .26, .40), 0, ir, "bench", tilt=(-12, 0)) for u in (-.72, .72)]
    s.box(-9, -2.35, 0, -1.6, -2.15, .85, s.pbr("clay_plaster", 2.0, "#c9a078", key="lowwall")); s.box(-9.02, -2.4, .85, -1.56, -2.1, .92, s.plain("cope", "#9a8a78", .8), bevel=.01); s.put("metal_trash_can", 3.0, 1.0, 0, rz=20, h=.62, layer="bench"); post(s, 3.3, 1.7, 200, 5.6); s.lamp("lamp", (2.45, 1.39, 5.35), 120, "#ffb46a", size=.2, kind="SPOT", to=(1.4, .6, 0), angle=120, blend=.8)
    lighter(s, "island_tree_02", .16); lighter(s, "shrub_01", .2); lighter(s, "namaqualand_boulder_04", .15)
    for x, y, h in ((-6.5, 5.2, 7.5), (6.8, 8.5, 8.2), (-12, 14, 9), (12.5, 3.0, 7.8), (16, 20, 9), (-19, 24, 8.5), (-7.5, -6.5, 7.5)):
        s.put("island_tree_02", x, y, g(x, y) - .1, rz=float(r.uniform(0, 360)), h=h)
    scatter(s, "grass_medium_01", [(float(r.uniform(-9, 9)), float(r.uniform(1.5, 12))) for _ in range(60)] + [(float(r.uniform(-8, 8)), float(r.uniform(19, 31))) for _ in range(36)], (.7, 1.4), seed=5, gz=g, sink=.02); scatter(s, "shrub_01", [(-3.9, 4.2), (4.4, 5.4), (-9, 9), (8.2, 13.5), (-4.5, 27.5), (5.8, 29.2)], (.7, 1.1), seed=3, gz=g, sink=.02); scatter(s, "namaqualand_boulder_04", [(3.4, 3.3), (-2.8, 6.5), (1.8, 9.7), (-6.6, 22.5), (4.2, 24)], (.18, .4), seed=9, gz=g, sink=.1)
    # the road: two lanes each way, white lines, guard rails, posts with wires
    s.box(-170, 32.0, ROAD_Z - .25, 170, 42.6, ROAD_Z, s.pbr("asphalt_02", 3.6, "#6f7276", rough=.6, key="road")); ln = s.plain("line", "#cfcabb", .8); s.box(-170, 32.4, ROAD_Z, 170, 32.52, ROAD_Z + .006, ln); s.box(-170, 42.1, ROAD_Z, 170, 42.22, ROAD_Z + .006, ln); st = s.plain("steel", "#9aa0a2", .45, .7)
    for i in range(-14, 15):
        [s.box(i * 6 - 1.3, y, ROAD_Z, i * 6 + 1.3, y + .11, ROAD_Z + .006, ln) for y in (34.9, 39.6)]
    s.box(-170, 37.05, ROAD_Z, 170, 37.45, ROAD_Z + .55, s.plain("barrier", "#a8a296", .85), bevel=.03)
    for a, b in ((-170, -14.5), (13, 170)):
        s.box(a, 31.60, ROAD_Z + .42, b, 31.65, ROAD_Z + .72, st, bevel=.01)
    for i in range(-22, 23):
        x = i * 3.0
        if not (-14.5 < x < 13):
            slab(s, (.10, .08, .75), (x, 31.70, ROAD_Z - .06), 0, st)
    for i in range(-4, 5):
        x = i * 24 + 9; slab(s, (.24, .24, 9.5), (x, 47.5, .3), 0, wd, name="pole"); slab(s, (2.2, .12, .12), (x, 47.5, 8.9), 90, wd)
    for q, z in ((-.9, 9.05), (0, 9.05), (.9, 9.05)):
        for i in range(-4, 4):
            x0 = i * 24 + 9; t = np.linspace(0, 1, 13); P = np.stack([x0 + 24 * t, np.full(13, 47.5 + q), z - 1.1 * 4 * t * (1 - t)], -1); [slab(s, (2.06, .025, .025), tuple((a + b) / 2), 0, s.plain("wire", "#101010", .6), tilt=(0, -math.degrees(math.atan2(b[2] - a[2], b[0] - a[0])))) for a, b in zip(P[:-1], P[1:])]
    # hills beyond, a few houses with a lamp
    hill = lambda X, Y: -4 + (2 + 15 * np.exp(-((X + 70) / 46) ** 2) + 10 * np.exp(-((X - 60) / 52) ** 2) + 2.0 * np.sin(X * .06) + 1.0 * np.sin(X * .17 + Y * .05)) * np.clip((Y - 150) / 30, 0, 1) ** .6; field(s, hill, -240, 240, 150, 260, s.plain("hill", "#9c948c", .95), 5.0, name="hills"); hm = [s.plain("house" + c, c, .9) for c in ("#a8957c", "#94866f", "#b8a68c")]; wn = s.plain("none", "#000000")
    dk = s.plain("housewin", "#14181c", .4)
    for i in range(38):
        house(s, float(r.uniform(-105, 105)), float(r.uniform(66, 128)), float(r.uniform(6, 14)), float(r.uniform(6, 10)), float(r.choice([3.6, 6.6, 6.8, 9.6])), hm[i % 3], r, wn, dk)
    # the campus in the south-east: long white blocks with rows of windows, a tower of stairs, trees, a gate wall
    wh = s.pbr("painted_plaster_wall", 5.0, "#e2dccc", key="campusw"); gl = s.plain("campusg", "#1c262e", .2); cx, cy = 20.0, -36.0; T = lambda u, v: _rot([(u, v, 0)], 34, (cx, cy, 0))[0]   # noqa: E731
    for u, v, w, d, h in ((-9, 0, 24, 8, 8.4), (13, 4, 17, 9, 11.6), (3, 1.5, 5, 9, 14.5)):
        slab(s, (w, d, h), tuple(T(u, v)), 34, wh, name="block"); slab(s, (w + .5, d + .5, .4), tuple(T(u, v) + [0, 0, h]), 34, wh)
        for j in range(int((h - 1.6) / 3.1)):
            for i in range(int(w / 2.1)):
                p = T(u - w / 2 + 1.3 + i * 2.1, v + d / 2 + .02) + [0, 0, 1.0 + j * 3.1]; o = slab(s, (1.35, .06, 1.6), tuple(p), 34, gl, name="win")
                if (i * 5 + j * 3 + int(u)) % 11 == 0:
                    s.glow(o, "lamp", "#ffd9a0", 3.0)
    for x, y, h in ((7, -14, 7.0), (12, -19, 8.0), (22, -17, 7.2), (3, -21, 6.8)):
        s.put("island_tree_02", x, y, -.1, rz=float(r.uniform(0, 360)), h=h)
    s.box(1.0, -9.0, -.08, 4.2, -1.4, .004, s.pbr("concrete_floor_painted", 2.4, "#a89f90", key="path", rough=.75)); post(s, 5.2, -7.5, 170, 5.6); s.lamp("lamp", (4.31, -7.34, 5.35), 100, "#ffb46a", size=.2, kind="SPOT", to=(4.6, -7.2, 0), angle=120, blend=.8)
    s.world("qwantani_dawn_puresky", 1.0, "sky", turn=35, seen=1.0, tint=(1.0, .98, 1.04)); s.lamp("sun", (0, 0, 0), 1.7, "#ffb27a", size=1.5, kind="SUN", to=(-.90, .30, -.17))
