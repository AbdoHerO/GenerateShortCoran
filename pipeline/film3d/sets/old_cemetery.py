"""An old cemetery in a clearing of the forest: low graves edged with stones (unmarked, no writing), a dry stone wall, a gate, bare trees. Fog comes from the film. Night, dawn, sunset (film k04)."""
from kit_k04 import *
from kit_k04 import _rot

EXPOSURE, FLOOR, CENTRE, RADIUS = 1.6, 0.0, (0.0, 0.0, .6), 11.0
SHOTS = {
    "wide": ((4.7, -5.9, 2.35), (-1.6, 3.2, .45), 42, 1.2),
    "grave": ((1.45, -2.15, .68), (-1.0, .75, .40), 36, 1.22),
    "gate": ((-1.3, 3.5, 1.6), (.95, -7.5, 1.2), 38, 1.22),
    "outside": ((-.75, -13.4, 1.6), (1.15, -5.5, 1.35), 40, 1.2),
    "dig": ((1.6, 2.2, 1.35), (4.9, 5.4, .42), 40, 1.22),
}
PROBES = [(x, y) for x in (-3.8, -1.4, .9, 3.2, 5.0) for y in (-4.6, -2.4, -.1, 2.0, 4.6)] + [(1, -7.4), (.6, -9.4), (.2, -11.2), (4.4, 5.2)]
GATE, G0, DIG = 1.0, (-1.05, 1.0), (4.95, 5.35)
way = lambda y: GATE + .35 * np.sin((np.asarray(y, float) + 7) * .35)   # noqa: E731
H0 = hills(21, .30, 6.0)


def ground(x, y):
    x, y = np.asarray(x, float), np.asarray(y, float); d = np.abs(x - way(y)); inside = np.clip((np.hypot(x / 1.2, y - .5) - 7.5) / 4, 0, 1); far = np.clip((np.hypot(x, y) - 17) / 24, 0, 1); q = ((np.abs(x - DIG[0]) / .82) ** 5 + (np.abs(y - DIG[1]) / .52) ** 5) ** .2 + .05 * np.sin(x * 9) * np.sin(y * 11); return H0(x, y) * (.16 + .84 * inside) * np.clip((d - .5) / 1.5, 0, 1) + 3.2 * far - .52 * (1 - np.clip((q - .80) / .36, 0, 1) ** .7) + .05 * np.exp(-((q - 1.3) / .2) ** 2)


def dry_wall(s, p, q, h=1.0, t=.42, seed=1, layer="back"):
    """A wall of rough stones along p -> q: a core and stones on its faces and top."""
    r = np.random.default_rng(seed); p, q = np.array(p, float), np.array(q, float); L = np.hypot(*(q - p)); a = math.degrees(math.atan2(*(q - p)[::-1])); m = [s.pbr("rock_face_03", .9, c, key="drystone" + c, bump=.8) for c in ("#a39a8a", "#8b8374", "#b3aa99")]; slab(s, (L, t * .62, h * .86), (*((p + q) / 2), float(ground(*((p + q) / 2))) - .12), a, s.plain("wallcore", "#2c2925", .95), layer); z = -.05
    for row in range(int(h / .17)):
        x = r.uniform(0, .15)
        while x < L:
            w = r.uniform(.20, .46); hh = r.uniform(.15, .21); keep = z < h * (.80 + .20 * math.sin(x * 1.9 + seed) * math.sin(x * .7))
            if keep:
                for sd in (-1, 1):
                    c = p + (q - p) * min((x + w / 2) / L, 1); n = np.array([-(q - p)[1], (q - p)[0]]) / L; c = c + n * sd * t * .30; slab(s, (w * .97, r.uniform(.15, .22), hh), (*c, float(ground(*c)) + z), a + r.uniform(-5, 5), m[r.integers(3)], layer, .022, "stone", (r.uniform(-4, 4), r.uniform(-4, 4)))
            x += w
        z += .165


def build(s):
    so = s.pbr("dry_ground_rocks", 2.6, "#aea692", key="soil", bump=.9); field(s, lambda x, y: ground(x, y) - .7 * (np.abs(x - DIG[0]) < 1.5) * (np.abs(y - DIG[1]) < 1.25), -40, 40, -34, 44, so, .28); field(s, lambda x, y: ground(x, y) + .006 - .05 * np.clip((np.maximum(np.abs(x - DIG[0]) / 2.0, np.abs(y - DIG[1]) / 1.75) + .025 * np.sin(x * 7) * np.sin(y * 6) - .84) / .14, 0, 1), DIG[0] - 2.0, DIG[0] + 2.0, DIG[1] - 1.75, DIG[1] + 1.75, so, .035); r = np.random.default_rng(6)
    for a, b, h, k in (((-7.2, -6.5), (GATE - 1.75, -6.5), 1.15, 1), ((GATE + 1.75, -6.5), (7.4, -6.5), 1.15, 2), ((-7.2, -6.5), (-7.6, 8.0), 1.05, 3), ((7.4, -6.5), (7.2, 8.2), 1.1, 4), ((-7.6, 8.0), (7.2, 8.2), 1.05, 5)):
        dry_wall(s, a, b, h, seed=k)
    lime = s.pbr("white_rough_plaster", 1.6, "#cfc7b6", key="lime", bump=.6)
    for x in (GATE - 1.62, GATE + 1.62):
        slab(s, (.46, .46, 2.15), (x, -6.5, -.1), 0, lime, "mid", .03); slab(s, (.58, .58, .10), (x, -6.5, 2.05), 0, lime, "mid", .02); s.mesh("cap", [(x - .23, -6.73, 2.15), (x + .23, -6.73, 2.15), (x + .23, -6.27, 2.15), (x - .23, -6.27, 2.15), (x, -6.5, 2.42)], [(0, 1, 4), (1, 2, 4), (2, 3, 4), (3, 0, 4)], lime, "mid")
    iron = s.pbr("rock_face_03", .5, "#3a2b20", key="rust", rough=.75, bump=.2, metal=.3)      # an old gate of iron bars, one wing stands open
    for hx, sg, a in ((GATE - 1.36, 1, 74), (GATE + 1.36, -1, 9)):
        ways = []; w = 1.3
        for i in range(9):
            u = i / 8 * w; ways.append((np.array([(sg * u, 0, .08), (sg * u, 0, 1.0), (sg * u, 0, 1.62 + .22 * math.sin(i / 8 * np.pi / 2))]), np.full(3, .010)))
        ways += [(np.stack([sg * np.linspace(0, w, 9), np.zeros(9), z0 + dz * np.sin(np.linspace(0, np.pi / 2, 9))], -1), np.full(9, .014)) for z0, dz in ((.12, 0), (.85, 0), (1.55, .22))]; pipes(s, [(_rot(p, sg * a, (hx, -6.5, 0)), q) for p, q in ways], iron, "mid", 6, "gate")
    s.pbr("dry_ground_rocks", 1.2, "#cfc0a4", key="mound", bump=1.0); s.pbr("rock_face_03", .8, "#cbc4b4", key="gravestone", bump=.7); G = [(G0[0], G0[1], 12)]
    for i, x in enumerate(np.arange(-6.0, 7, 2.55)):
        for j, y in enumerate(np.arange(-4.7, 7.4, 1.62)):
            gx, gy = x + r.normal(0, .16) + (j % 2) * .4, y + r.normal(0, .14)
            if abs(gx - float(way(gy))) < 1.75 and gy < 2.6 or math.hypot(gx - G0[0], (gy - G0[1]) * 1.15) < 1.75 or math.hypot(gx - DIG[0], gy - DIG[1]) < 1.9 or gx > 6.0 or gx < -6.3 or (abs(gx - 1.3) < 1.3 and 1.4 < gy < 3.4):
                continue
            G.append((gx, gy, 12 + r.normal(0, 4)))
    for i, (x, y, a) in enumerate(G):
        grave(s, x, y, a, layer="mid" if math.hypot(x - 1, y + 1) < 4.4 else "back", seed=30 + i, gz=float(ground(x, y)) - .02)
    # the place where they dig: loose earth beside a hole
    soil = s.pbr("dry_ground_rocks", 1.1, "#a08b6c", key="loose", bump=1.0); heap(s, DIG[0] - .15, DIG[1] + .95, float(ground(DIG[0], DIG[1] + 1.0)), 2.0, 1.0, .42, soil, "mid", 3); heap(s, DIG[0] + 1.15, DIG[1] + .1, 0, .7, 1.1, .25, soil, "mid", 4);
    T = [oak(s, 31, 8.4, 3.2, .22), oak(s, 32, 9.8, 3.4, .25, first=.42), oak(s, 33, 7.2, 3.0, .19)]; D = [oak(s, 34, 6.4, 2.9, .24, first=.24, bare=True), oak(s, 35, 5.2, 2.2, .16, first=.3, bare=True)]
    clear = lambda x, y: abs(x) > 8.8 or y < -8.2 or y > 9.6   # noqa: E731
    wood(s, spots(37, 150, (-34, -26, 34, 38), 2.6, lambda x, y: clear(x, y) and (abs(x - float(way(y))) > 1.9 or y > 0) and math.hypot(x + .75, y + 13.4) > 3.0 and not (y < -6 and abs(x - .2) < 3.2 and y > -13.4)), T, ground, "back", 33); s.put(D[0], -5.3, 6.6, -.05, rz=60, layer="back"); s.put(D[1], 6.35, .7, -.05, rz=10, layer="back"); s.put(D[1], -4.4, -8.6, -.05, rz=200, layer="mid", s=1.2)
    B = [bush(s, 31, .8, .7), bush(s, 32, 1.1, .9)]; wood(s, spots(38, 60, (-18, -16, 18, 18), 1.5, lambda x, y: (clear(x, y) or min(abs(abs(x) - 7.0), abs(y - 7.6)) < .7) and abs(x - float(way(y))) > 1.6 and math.hypot(x + .75, y + 13.4) > 2), B, ground, "back", 39, (.6, 1.2), 8)
    far = lambda x, y: all(math.hypot((x - a), (y - b) * 1.6) > 1.05 for a, b, _ in G) and math.hypot(x - DIG[0], y - DIG[1]) > 1.8 and not (abs(x - .1) < 1.5 and -.9 < y < .6) and all(math.hypot(x - q[0][0], y - q[0][1]) > 1.2 for q in SHOTS.values())   # noqa: E731
    tufts(s, spots(39, 330, (-7.3, -6.3, 7.1, 7.9), .30, far), ground, "back", 34); tufts(s, spots(40, 200, (-16, -15, 14, 13), .55, lambda x, y: clear(x, y) and abs(x - float(way(y))) > .7 and math.hypot(x + .75, y + 13.4) > .9), ground, "back", 35, (.18, .5)); scatter(s, "grass_medium_02", spots(41, 50, (-12, -14, 12, 14), 1.1, lambda x, y: clear(x, y) and abs(x - float(way(y))) > 1.0 and math.hypot(x + .75, y + 13.4) > 1.3), (.3, .6), "back", 36, gz=ground, sink=.03); scatter(s, "dry_branches_medium_01", [(2.6, -3.0), (-4.6, 4.9), (.2, -9.4), (3.2, 3.2)], (.7, 1.1), "back", 37, gz=ground)
    s.world("kloofendal_misty_morning_puresky", .8, "sky"); s.lamp("sun", (0, 0, 0), 3.4, "#ffc48c", size=.8, kind="SUN", to=(-.74, .52, -.33)); s.lamp("moon", (0, 0, 0), 1.0, "#9dbcff", size=1.2, kind="SUN", to=(.55, -.55, -.60)); s.lamp("lamp", (4.05, 4.45, .42), 90, "#ffab5c", size=.05)
