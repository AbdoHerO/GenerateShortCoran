"""A path through old oaks where the fog comes in (the film adds the fog: Shot haze / fog), an old tree one can sit under, an empty meadow at its end. Afternoon, dusk, night (film k04)."""
from kit_k04 import *
from kit_k04 import _rot

EXPOSURE, FLOOR, CENTRE, RADIUS = 1.6, 0.0, (0.0, 3.0, 1.0), 12.0
way = lambda y: 1.0 * np.sin(np.asarray(y, float) * .26) + .25 * np.sin(np.asarray(y, float) * .7 + 1)   # noqa: E731
SHOTS = {
    "path": ((float(way(-7.4)) + .15, -7.4, 1.6), (float(way(3)) + .2, 5.0, 1.3), 40, 1.2),
    "tree": ((-1.1, -2.7, 1.05), (2.35, 1.0, .92), 36, 1.22),
    "among": ((-6.6, 3.2, 1.5), (1.0, 6.6, 1.3), 37, 1.22),
    "facing": ((float(way(7.2)) - .1, 7.2, 1.45), (float(way(-2)), -2.5, 1.25), 38, 1.22),
    "meadow": ((float(way(11)) - .3, 11.0, 1.65), (1.2, 25, 1.5), 40, 1.2),
}
PROBES = [(float(way(y)) + d, y) for y in (-5, -2.5, 0, 2.5, 5, 8, 11.5, 15, 19) for d in (-.5, .7)] + [(1.75, .55), (1.4, -.5), (-3.5, 5), (4, 7), (-2, 17), (4, 17)]
BIG = (2.75, 1.35)
H0 = hills(11, .45, 8.0)


def ground(x, y):
    x, y = np.asarray(x, float), np.asarray(y, float); d = np.abs(x - way(y)); flat = np.clip((d - .7) / 2.2, 0, 1); q = np.hypot(x - BIG[0], y - BIG[1]); flat = flat * np.clip((q - 1.6) / 2, 0, 1); m = np.clip((np.hypot((x - 1) / 1.1, y - 18) - 5.5) / 5, 0, 1); far = np.clip((np.hypot(x, y - 6) - 20) / 26, 0, 1); return (H0(x, y) + .10 * np.clip(d - .5, 0, 1)) * flat * m + 3.5 * far


def build(s):
    field(s, ground, -40, 40, -40, 56, s.pbr("forest_leaves_03", 1.7, "#bda98c", key="floor", bump=.8), .3); r = np.random.default_rng(2)
    ys = np.arange(-14, 15.5, .25); W = .62 + r.normal(0, .06, (len(ys), 2)); n = 7; X = np.stack([way(ys) + (W[:, 0] + W[:, 1]) * (i / (n - 1)) - W[:, 0] for i in range(n)], 1); Y = np.repeat(ys[:, None], n, 1); Z = ground(X, Y) + .022 * np.sin(np.linspace(0, np.pi, n)) ** .5 - .004; i = np.arange(len(ys) - 1)[:, None] * n + np.arange(n - 1); s.add(fast("path", np.stack([X, Y, Z], -1).reshape(-1, 3), np.stack([i, i + 1, i + n + 1, i + n], -1).reshape(-1, 4), s.pbr("brown_mud_leaves_01", 1.9, "#a59274", key="path", bump=.8), True), "back")
    T = [oak(s, 11, 8.2, 3.2, .21), oak(s, 12, 9.6, 3.6, .26, first=.4), oak(s, 13, 7.2, 3.0, .18, first=.3), oak(s, 14, 10.0, 3.2, .22, first=.46)]; D = [oak(s, 15, 6.0, 2.7, .20, first=.22, bare=True), oak(s, 16, 7.5, 2.4, .17, first=.3, bare=True)]; B = [bush(s, 11), bush(s, 12, 1.4, 1.0), bush(s, 13, .6, .9)]
    cams = [q[0][:2] for q in SHOTS.values()]; mead = lambda x, y: math.hypot((x - 1) / 1.15, y - 18.5) < 7.5; clear = lambda x, y, g: all(math.hypot(x - a, y - b) > g for a, b in cams)   # noqa: E731
    sees = lambda x, y: abs(x - 0 - (y - 3.2) * 2.2) < 0   # noqa: E731,F841
    P = spots(17, 215, (-34, -33, 34, 48), 2.35, lambda x, y: abs(x - float(way(y))) > 1.55 and not mead(x, y) and clear(x, y, 2.3) and math.hypot(x - BIG[0], y - BIG[1]) > 2.2 and not (-6.5 < x < -1.2 and abs(y - 3.2 - (x + 6.6) * .45) < 1.0)); near = [p for p in P if -9 < p[1] < 13 and abs(p[0]) < 7.5]
    wood(s, [p for p in P if p not in near], T, ground, "back", 13); wood(s, near, T, ground, "mid", 15); s.put(oak(s, 21, 9.0, 4.2, .46, 22000, first=.27, key="big"), *BIG, float(ground(*BIG)) - .1, rz=40, layer="mid"); s.put(D[0], 3.4, 19.5, -.05, rz=30, layer="mid", s=1.05); s.put(D[1], -6.6, 22.5, -.05, rz=80, layer="back")
    ways = [(np.stack([BIG[0] + np.cos(a) * np.linspace(.25, L, 8) + .06 * np.sin(np.arange(8) + a), BIG[1] + np.sin(a) * np.linspace(.25, L, 8), np.linspace(.42, -.06, 8) * np.linspace(1, .3, 8)], -1), np.linspace(.17, .035, 8)) for a, L in ((-2.5, 1.5), (-1.6, 1.1), (-.7, 1.4), (.6, 1.3), (1.9, 1.2), (3.0, 1.25))]; pipes(s, ways, s._mats["bark#8d7c69"], "mid", 10, "roots")
    wood(s, spots(18, 90, (-20, -11, 20, 30), 1.4, lambda x, y: abs(x - float(way(y))) > 1.25 and not mead(x, y) and clear(x, y, 1.8) and math.hypot(x - 1.6, y - .3) > 1.7), B, ground, "back", 19, (.6, 1.3), 8)
    scatter(s, "fern_02", spots(19, 70, (-10, -9, 11, 15), .9, lambda x, y: abs(x - float(way(y))) > 1.0 and clear(x, y, 1.4) and math.hypot(x - 1.5, y - .2) > 1.5), (.5, 1.0), "back", 14, gz=ground); scatter(s, "grass_medium_02", spots(20, 90, (-14, -9, 16, 27), 1.0, lambda x, y: abs(x - float(way(y))) > .95 and clear(x, y, 1.4) and math.hypot(x - 1.5, y - .2) > 1.4), (.3, .6), "back", 15, gz=ground, sink=.03); scatter(s, "dry_branches_medium_01", [(1.3, -3.4), (-1.6, 1.5), (3.9, 6.4), (-2.6, 7.8), (2.4, 13.2), (-1.4, 16.2)], (.8, 1.2), "back", 16, gz=ground)
    s.put("tree_stump_01", -1.9, -1.0, float(ground(-1.9, -1.0)) - .05, rz=20, layer="mid"); s.put("namaqualand_boulder_02", -2.7, 4.6, float(ground(-2.7, 4.6)) - .12, rz=50, s=.55, layer="mid"); s.put("dead_tree_trunk_02", 4.4, 3.6, float(ground(4.4, 3.6)) - .1, rz=70, layer="mid")
    s.world("kloofendal_overcast_puresky", .7, "sky"); s.lamp("sun", (0, 0, 0), 4.0, "#ffbe7a", size=.7, kind="SUN", to=(-.52, -.72, -.36)); s.lamp("moon", (0, 0, 0), 1.0, "#9dbcff", size=1.2, kind="SUN", to=(.40, -.70, -.62))
