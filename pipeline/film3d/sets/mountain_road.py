"""An asphalt road through wooded hills at night, a guard rail, its verge; two headlights may come round the bend (the lamps are the film's). Also at dawn (film k04)."""
from kit_k04 import *
from kit_k04 import _rot

EXPOSURE, FLOOR, CENTRE, RADIUS = 1.6, 0.0, (0.0, 3.0, 1.0), 12.0
way = lambda y: 5.5 * np.clip((np.asarray(y, float) - 14) / 34, 0, 2) ** 1.8 * -1.0 + .0   # noqa: E731
SHOTS = {
    "road": ((.75, -7.2, 1.35), (-.55, 12, 1.12), 38, 1.22),
    "verge": ((4.75, -3.6, .62), (1.7, 3.2, .55), 40, 1.22),
    "wood": ((7.6, 7.4, 1.7), (-3.5, -1.2, .9), 40, 1.22),
}
PROBES = [(x, y) for x in (-2.2, 0, 2.2, 3.9) for y in (-4, -1, 2, 5.5, 10)] + [(6.5, 4.5), (8.5, 8)]
H0, H1 = hills(51, .5, 9.0), hills(52, 4.0, 40.0)


def ground(x, y):
    x, y = np.asarray(x, float), np.asarray(y, float); d = x - way(y); r = np.clip((d - 3.5) / 3.0, 0, 1); q = np.clip((d - 6) / 26, 0, 1); l = np.clip((-d - 4.4) / 4, 0, 1); return -.05 * (np.abs(d) < 3.3) + (H0(x, y) * r + .10 * np.clip(d - 3.3, 0, 1)) + (11 * q ** 1.3 + H1(x, y) * q) + (-3.5 * l + H1(x, y) * .3 * l) + 20 * np.clip((np.hypot(x, y) - 55) / 70, 0, 1) ** 1.3


def build(s):
    field(s, ground, -90, 80, -26, 130, s.pbr("dry_ground_rocks", 3.0, "#a48f6f", key="soil", bump=.9), .55); ys = np.arange(-26, 110, .8); off = np.linspace(-3.15, 3.15, 9); X = way(ys)[:, None] + off; Y = np.repeat(ys[:, None], 9, 1); Z = .035 * (1 - (off / 3.15) ** 2) + .02 + 0 * X; i = np.arange(len(ys) - 1)[:, None] * 9 + np.arange(8); s.add(fast("asphalt", np.stack([X, Y, Z], -1).reshape(-1, 3), np.stack([i, i + 1, i + 10, i + 9], -1).reshape(-1, 4), s.pbr("asphalt_02", 3.2, "#6a6c70", rough=.42, key="road", bump=.7), True), "back")
    flat = lambda x, y: .056 + 0 * y   # noqa: E731
    road_line(s, flat, way, -24, 80, .12); [road_line(s, lambda x, y: .028, lambda v, e=e: way(v) + e, -24, 100, .10, 6, .0) for e in (-2.95, 2.95)]
    st = s.plain("rail_", "#8d9296", .35, .8); g = lambda y, z, d=0: (float(way(y)) - 3.75 + d, y, z)   # noqa: E731
    yy = np.arange(-24, 90, 2.0); [slab(s, (.09, .06, .78), g(y, -.05), 0, st, "back", .004) for y in yy]; Q = [np.array([g(y, z, d) for y in np.arange(-24, 90, 1.0)]) for z, d in ((.42, .06), (.50, .085), (.56, .055), (.62, .085), (.70, .06))]; V = np.concatenate(Q); n = len(Q[0]); s.add(fast("guard", V, np.concatenate([np.stack([np.arange(n - 1) + k * n, np.arange(1, n) + k * n, np.arange(1, n) + (k + 1) * n, np.arange(n - 1) + (k + 1) * n], -1) for k in range(4)]), st, False), "back")
    T = [oak(s, 61, 7.6, 3.1, .20), oak(s, 62, 8.8, 3.4, .23, first=.4), oak(s, 63, 6.4, 3.0, .18, first=.26)]; cl = lambda x, y, k: all(math.hypot(x - q[0][0], y - q[0][1]) > k for q in SHOTS.values())   # noqa: E731
    wood(s, spots(63, 230, (-50, -20, 52, 92), 2.9, lambda x, y: ((x - float(way(y))) > 5.2 or (x - float(way(y))) < -5.6) and cl(x, y, 2.6) and not (3 < x < 8.5 and abs(y - 7.4 - (x - 7.6) * .75) < 1.3)), T, ground, "back", 63); s.put(oak(s, 64, 7.0, 3.0, .22, first=.3, bare=True), 5.6, 6.2, float(ground(5.6, 6.2)) - .1, rz=30, layer="mid")
    B = [bush(s, 61, .8, .8), bush(s, 62, .5, .7)]; wood(s, spots(64, 120, (-14, -14, 20, 40), 1.4, lambda x, y: ((x - float(way(y))) > 4.4 or (x - float(way(y))) < -4.5) and cl(x, y, 1.4)), B, ground, "back", 64, (.6, 1.3), 8); scatter(s, "grass_medium_02", spots(65, 80, (3.6, -12, 9, 26), .8, lambda x, y: cl(x, y, .9) and not (abs(x - 3.6) < .9 and abs(y - .8) < 1.6)), (.3, .6), "back", 65, gz=ground, sink=.03); scatter(s, "namaqualand_boulder_02", [(5.0, 2.6), (6.7, -1.9), (4.9, 9.5), (4.6, -9)], (.35, .7), "back", 66, 10, .08, ground); scatter(s, "dry_branches_medium_01", [(4.3, 1.7), (5.4, -1.0)], (.7, 1.0), "back", 67, gz=ground)
    for y in (4.0, 24.0, 44.0):                                    # reflector posts
        slab(s, (.10, .04, .95), (float(way(y)) + 3.55, y, 0), 0, s.plain("post", "#d5d3cb", .5), "back", .01); o = slab(s, (.06, .006, .10), (float(way(y)) + 3.55, y - .024, .74), 0, s.plain("refl", "#b8422c", .2), "back")
    s.world("kloofendal_misty_morning_puresky", .7, "sky"); s.lamp("sun", (0, 0, 0), 3.2, "#ffc48c", size=.8, kind="SUN", to=(-.70, .50, -.38)); s.lamp("moon", (0, 0, 0), 1.0, "#9dbcff", size=1.0, kind="SUN", to=(-.42, -.62, -.58))
