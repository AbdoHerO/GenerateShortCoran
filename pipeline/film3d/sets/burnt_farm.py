"""What a fire left of the farmhouse of prairie_farm: the stone base, two chimneys, black posts and beams, ash, the veranda steps; the same ground, barn, fences and trees. Dawn, grey day, night (film k06). Nobody and nothing human lies here.
Light groups: sky, moon, sun (low and warm), ember (small red places in the ash), lamp (lanterns of the searchers near (15, -1))."""
from kit_k06 import *

EXPOSURE, FLOOR, CENTRE, RADIUS = 1.7, 0.0, (2.0, 0.0, 1.5), 19.0
SHOTS = {
    "road": ((-6.4, -21.5, 1.75), (.3, 1.0, 3.3), 37, 1.22),
    "ruin": ((-7.6, -5.4, 1.62), (1.6, 3.4, 1.75), 40, 1.22),
    "pen": ((24.2, -10.6, 1.85), (6.0, 5.2, 1.55), 40, 1.22),
}
PROBES = [(float(ROAD(y)) + d, y) for y in (-17, -13, -9, -5.5) for d in (-.5, .6)] + [(-3.5, -3.6), (-1.0, -3.4), (2.0, -3.6), (5.5, -1.0), (0, 2, 1.7), (9.5, 0), (14.5, -2), (17, 3), (20, -4), (22, 2), (12, -7.5), (21, -8)]


def build(s):
    farm_land(s, clear=[(q[0][0], q[0][1], 2.2) for q in SHOTS.values()]); x0, y0, x1, y1 = HOUSE; Z = .45; r = np.random.default_rng(17); st = s.pbr("medieval_wall_01", 1.4, "#5f5a54", key="baseb"); ch = s.pbr("bark_brown_02", .7, "#2a2623", key="char", bump=1.0, rough=.75); ash = s.pbr("excavated_soil_wall", 1.7, "#4a4744", key="ash", bump=.9)
    for a, b, c, d in ((x0, y0, x1, y0 + .35), (x0, y1 - .35, x1, y1), (x0, y0, x0 + .35, y1), (x1 - .35, y0, x1, y1), (x1, WING[1], WING[2], WING[1] + .3), (x1, WING[3] - .3, WING[2], WING[3]), (WING[2] - .3, WING[1], WING[2], WING[3])):
        s.box(a, b, -.4, c, d, Z + r.uniform(-.12, .06), st, "house", .02)
    # heaps of ash and burnt boards inside the walls
    f = lambda x, y: .22 + .30 * np.exp(-((x + 1.6) / 1.8) ** 2 - ((y - 3.0) / 1.9) ** 2) + .42 * np.exp(-((x - 1.9) / 1.3) ** 2 - ((y - 4.6) / 1.5) ** 2) + .30 * np.exp(-((x - 5.6) / 1.2) ** 2 - ((y - 4.2) / 1.2) ** 2) + .05 * np.sin(x * 5 + 2 * np.sin(y * 3)) * np.sin(y * 4.3) + .02 * np.sin(x * 17) * np.sin(y * 19)   # noqa: E731
    field(s, f, x0 + .2, x1 - .2, y0 + .2, y1 - .2, ash, .10, "house", "ash"); field(s, f, x1 - .1, WING[2] - .2, WING[1] + .2, WING[3] - .2, ash, .10, "house", "ash"); g = lambda x, y: float(f(np.float64(x), np.float64(y)))   # noqa: E731
    burnt = s.pbr("brown_mud_leaves_01", 2.0, "#3d3833", key="scorch", bump=.7); field(s, lambda x, y: farm_ground(x, y) + .035 - .10 * np.clip((np.hypot((x - 1.6) / 1.35, y - 3.6) - 5.6 - .5 * np.sin(np.arctan2(y - 3.6, x - 1.6) * 7)) / 1.2, 0, 1), -8.5, 12, -5.5, 12, burnt, .25, name="scorch")
    for i in range(230):                                           # charred laths and beams lying about
        wing = r.random() < .3; x, y = (r.uniform(x1 + .3, WING[2] - .4), r.uniform(WING[1] + .4, WING[3] - .4)) if wing else (r.uniform(x0 + .4, x1 - .4), r.uniform(y0 + .4, y1 - .4)); L = r.uniform(.5, 2.4); w = r.uniform(.05, .13); slab(s, (w, r.uniform(.025, .10), L), (x, y, g(x, y) - .05), r.uniform(0, 360), ch, "house", .004, "lath", (r.uniform(62, 98), r.uniform(-14, 14)))
    for x, y, h, tx, ty in ((x0 + .1, y0 + .1, 2.9, 2, 1), (x0 + .1, y1 - .1, 4.6, -3, 2), (x1 - .1, y0 + .1, 1.5, 4, -5), (x1 - .1, y1 - .1, 3.6, 2, -4), (-1.6, y1 - .1, 3.0, 3, 4), (x0 + .1, 3.4, 2.2, 0, 7), (1.0, y1 - .1, 2.1, -4, -3), (WING[2] - .1, WING[1] + .1, 1.7, -5, 3), (WING[2] - .1, WING[3] - .1, 2.6, 3, 5), (-1.0, y0 + .1, 2.3, 6, 2), (.15, y0 + .1, 2.4, 5, -2)):
        slab(s, (.15, .14, h), (x, y, .3), r.uniform(-6, 6), ch, "house", .012, "stud", (tx, ty))
    slab(s, (1.4, .12, .14), (-.42, y0 + .12, 2.60), 0, ch, "house", .01, "lintel", (0, 4)); W = [((x0 + .1, y1 - .1, 4.4), (-.6, y1 - .2, .5)), ((x1 - .1, y1 - .2, 3.7), (1.0, 3.4, .5)), ((-3.6, 2.4, .5), (.9, 3.0, 3.2)), ((x0 + .2, 1.2, 2.2), (-1.9, 5.6, .4)), ((WING[2] - .2, WING[3] - .2, 2.6), (4.9, 3.2, .4))]
    for a, b in W:                                                  # fallen beams
        a, b = np.array(a), np.array(b); pipes(s, [(np.linspace(a, b, 7) + r.normal(0, .015, (7, 3)), np.full(7, .075))], ch, "house", 6, "beam")
    for x, y, z1, w in ((1.55, 2.7, 6.9, .85), (6.6, 5.2, 4.1, .62)):
        m = s.pbr("brick_wall_10", 1.5, "#7a5548", key="chimb"); s.box(x - w / 2, y - w / 2, -.1, x + w / 2, y + w / 2, z1, m, "house", .01); [s.box(x + r.uniform(-w / 2, w / 2 - .22), y + r.uniform(-w / 2, w / 2 - .1), z1, x + r.uniform(0, w / 2), y + w / 2, z1 + r.uniform(.06, .22), m, "house") for _ in range(3)]; s.box(x - w / 2 - .20, y - w / 2 - .35, -.1, x + w / 2 + .20, y + w / 2, 1.35, m, "house", .015); s.box(x - .30, y - w / 2 - .36, .35, x + .30, y - w / 2 - .30, 1.0, s.plain("soot", "#0c0b0b", .95), "house")
    stove(s, 5.6, 5.0, 24, "house", "ember", 1.5, power=3); s.put("old_bed_frame", -2.6, 4.9, g(-2.6, 4.9) - .1, rz=35, h=.85, layer="house", tilt=(8, 14)); pm = s.pbr("weathered_planks", 1.1, "#6b655c", key="porchb")
    for i in range(3):
        s.box(-1.5, -2.35 - .30 * (i + 1), -.3, .7, -2.35 - .30 * i, Z - .15 * (i + 1) + .02, pm, "house", .008)
    plank_floor(s, -2.4, -2.35, 1.5, -.9, Z, s.pbr("weathered_planks", 1.2, "#4d4840", key="porchg", bump=.5), "house", seed=4); [slab(s, (.11, .11, h), (x, -2.2, .1), 9, ch, "house", .01, "stud", (a, b)) for x, h, a, b in ((-2.35, 1.6, 5, 3), (1.4, .9, -7, 6))]
    em = []
    for _ in range(70):
        x, y = r.uniform(x0 + .6, x1 - .5), r.uniform(y0 + .5, y1 - .6); c = r.uniform(.015, .05); em.append(slab(s, (c * 1.8, c, c), (x, y, g(x, y) + .005), r.uniform(0, 180), None, "house", 0, "ember", (r.uniform(-30, 30), r.uniform(-30, 30))))
    s.glow(em, "ember", "#ff5a1c", 7); s.lamp("ember", (-1.4, 2.6, 1.0), 40, "#ff6a28", size=.6); s.lamp("ember", (2.4, 4.4, 1.2), 40, "#ff6a28", size=.6)
    pump(s, -6.6, -1.2, float(farm_ground(-6.6, -1.2))); s.put("wooden_barrels_01", 8.9, .4, 0, h=.95, layer="mid"); s.put("wooden_bucket_01", -3.4, -3.3, 0, rz=20, h=.30, layer="mid"); s.put("wooden_bucket_01", -3.0, -3.55, .13, rz=120, h=.30, layer="mid", tilt=(88, 0))
    for x, y, a in ((14.6, -3.4, 12), (18.9, 1.2, -9)):            # spades left standing in the pen
        s.put("rusted_spade_01", x, y, float(pen_ground(x, y)) - .16, rz=a * 7, h=1.15, layer="mid", tilt=(a * .5, a))
    s.world("kloofendal_overcast_puresky", .55, "sky"); s.lamp("moon", (0, 0, 0), 2.0, "#9dbcff", size=1.0, kind="SUN", to=(.74, .42, -.52)); s.lamp("sun", (0, 0, 0), 3.0, "#ffb98a", size=.9, kind="SUN", to=(-.86, .28, -.22)); s.lamp("lamp", (15.4, -1.6, 1.2), 90, "#ffb469", size=.08); s.lamp("lamp", (19.6, 2.6, 1.1), 90, "#ffb469", size=.08)
