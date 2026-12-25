"""A small restaurant at the edge of the town at night (film k07: the trap): a low house with coloured bulbs, lit windows, a covered walk on concrete pillars, a dark car park in front, a dark lane at its side.
The house looks towards -y (its wall at y = 10). Envelope, bullet holes and people are Things. Light groups: bulbs (the string of bulbs), inside (windows, door), neon (a cactus, a sun), sodium, moon, city."""
from kit_k07 import *

EXPOSURE, FLOOR = 4.4, 0.0
DOOR, PILLAR, HOLE = (1.6, 9.95), (-1.65, 7.25), (-.25, 9.985, 1.52)     # the door; the pillar he hides behind (.42 m square); the hole in the wall
SHOTS = {
    "lot": ((-6.4, -4.6, 1.55), (1.2, 9.5, 1.75), 42, 1.25),        # the empty car park, the restaurant
    "door": ((-1.05, 6.5, 1.50), (1.35, 10.0, 1.10), 40, 1.25),     # the door, the wall beside it
    "pillar": ((-4.3, 8.95, 1.45), (.6, 6.6, 1.25), 42, 1.25),      # along the covered walk: pillars, the dark lot on the right
    "dark": ((-.55, 9.35, 1.62), (-2.4, -8.0, 1.05), 44, 1.25),     # what he sees: the pillar near, the dark car park
}
PROBES = [(x, y) for x in (-7, -3.4, -.4, 3) for y in (-6, -2, 2.5, 6.1, 8.7)] + [(1.6, 9.3), (-1.65, 8.1)]
CENTRE, RADIUS = [-1, 3, 2], 15.0


def build(s):
    s.box(-40, -40, -.3, 40, 6.6, 0, wet(s, water=.48)); s.box(-40, 6.6, -.3, 40, 40, 0, s.pbr("asphalt_02", 3.4, "#55575b", key="far")); kerb(s, -9, 6.6, 9, 10, .12, s.pbr("patterned_terracotta_tiling", 1.8, "#9a7a66", key="walk")); w = s.pbr("clay_plaster", 2.6, "#c98f62", key="taco"); w2 = s.pbr("clay_plaster", 2.6, "#7a3f34", key="taco2"); tr = s.plain("trimg", "#2f5a50", .5); con = s.pbr("concrete_wall_006", 1.6, "#a8a49c", key="conc")
    s.wall((9, 10), (-9, 10), 4.2, w, holes=[(6.93, 7.87, .12, 2.25), (2.0, 5.2, .95, 2.35), (12.6, 15.8, .95, 2.35)], t=.2); s.box(-9, 9.96, 0, .95, 9.995, .85, w2); s.box(2.25, 9.96, 0, 9, 9.995, .85, w2); s.box(-9.2, 9.7, 4.2, 9.2, 10.3, 4.5, tr); s.box(-9, 10.2, 0, -8.8, 18, 4.2, w); s.box(8.8, 10.2, 0, 9, 18, 4.2, w)
    s.box(-9.3, 6.75, 3.0, 9.3, 10.0, 3.12, s.pbr("dark_wooden_planks", 1.8, "#8a705a", key="beamr")); s.box(-9.3, 6.68, 2.92, 9.3, 6.84, 3.18, tr)
    for x in (-8.4, -5.0, PILLAR[0], 3.6, 8.4):
        s.box(x - .21, PILLAR[1] - .21, 0, x + .21, PILLAR[1] + .21, 3.0, con, "pillar", bevel=.015)
    # door and windows, a warm room behind them
    dx = DOOR[0]; s.box(dx - .47, 10.06, .12, dx + .47, 10.11, 1.0, s.plain("tdoor", "#2f5a50", .5), bevel=.01); g = s.box(dx - .47, 10.08, 1.0, dx + .47, 10.09, 2.25, None); s.glow(g, "inside", "#ffb566", 1.5); [s.box(dx + a, 10.03, .12, dx + b, 10.10, 2.25, tr) for a, b in ((-.47, -.39), (.39, .47), (-.03, .03))]; s.box(dx - .56, 9.93, 2.25, dx + .56, 10.05, 2.36, tr); [s.box(dx + q - .05, 9.93, .12, dx + q + .05, 10.05, 2.3, tr) for q in (-.52, .52)]
    for x0, x1 in ((-6.8, -3.6), (3.8, 7.0)):
        window(s, x0, x1, .95, 2.35, 10.0, axis="x", frame="#2f5a50", bars=3, depth=.2); g = s.box(x0, 10.9, .9, x1, 10.91, 2.4, None); s.glow(g, "inside", "#ffab58", 1.0); [slab(s, (.30, .02, .24), (q, 10.55, 1.98), 0, s.plain("flag%d" % (i % 4), ("#c23b3b", "#e0a82e", "#2f8f6a", "#e6dcc8")[i % 4], .8), tilt=(0, 0)) for i, q in enumerate(np.arange(x0 + .25, x1, .38))]; s.box(x0, 10.4, .95, x1, 10.6, 1.05, s.plain("tb", "#5a3a26", .5)); s.lamp("inside", ((x0 + x1) / 2, 10.15, 1.7), 34, "#ffb064", size=(3.0, 1.3), kind="AREA", to=((x0 + x1) / 2, 5, .1))
    s.lamp("inside", (dx, 9.9, 1.7), 14, "#ffb064", size=(.8, 1.1), kind="AREA", to=(dx, 5, .1))
    # the string of coloured bulbs under the roof
    q = np.linspace(-9, 9, 120); zz = 2.86 - .22 * np.abs(np.sin(q * math.pi / 3.4)); pipes(s, [(np.stack([q, np.full(120, 6.60), zz], -1), np.full(120, .007))], s.plain("wire", "#0c0d0f", .6), "back", 5, "wire")
    for i, x in enumerate(np.arange(-8.8, 9, .55)):
        o = slab(s, (.075, .075, .095), (x, 6.60, 2.76 - .22 * abs(math.sin(x * math.pi / 3.4))), 0, None, bevel=.035); s.glow(o, "bulbs", ("#ffb84a", "#ff5a3a", "#ffd98a", "#4ad0a0")[i % 4], 14)
    for x in np.arange(-8, 9, 4.0):
        s.lamp("bulbs", (x, 6.35, 2.55), 26, "#ffb060", size=.30)
    # neon on the roof: a cactus and a rising sun
    f = 9.62; s.box(-5.6, 9.7, 4.5, -5.5, 9.8, 6.6, tr); s.box(-2.6, 9.7, 4.5, -2.5, 9.8, 6.2, tr)
    neon(s, [(-5.85, f, 4.7), (-5.85, f, 5.5)] + arc(-5.55, 6.45, .30, 180, 0, f, 12) + [(-5.25, f, 4.7)], "neon2", "#3cff9a", 10, .024); neon(s, [(-5.85, f, 5.35), (-6.25, f, 5.35), (-6.35, f, 5.5), (-6.35, f, 6.0)], "neon2", "#3cff9a", 10, .024); neon(s, [(-5.25, f, 5.15), (-4.85, f, 5.15), (-4.75, f, 5.3), (-4.75, f, 5.8)], "neon2", "#3cff9a", 10, .024)
    neon(s, arc(-2.4, 4.72, .85, 180, 0, f), "neon", "#ff5a2a", 11, .026); [neon(s, [(-2.4 + 1.05 * math.cos(a), f, 4.72 + 1.05 * math.sin(a)), (-2.4 + 1.5 * math.cos(a), f, 4.72 + 1.5 * math.sin(a))], "neon", "#ffb02e", 11, .022) for a in np.radians((15, 45, 75, 105, 135, 165))]
    s.lamp("neon", (-2.4, 9.0, 5.4), 90, "#ff7a3a", size=(2.4, 1.2), kind="AREA", to=(-3, 0, 0)); s.lamp("neon2", (-5.5, 9.0, 5.6), 70, "#3cff9a", size=(1.2, 1.4), kind="AREA", to=(-7, 0, 0))
    lines(s, [(x, -3.4, x, 1.8) for x in np.arange(-11.6, 12, 2.9)], z=.004, col="#8f8d84"); car(s, 10.0, -.6, 0, 180, "#5b6068", "cars"); car(s, -13.0, -.8, 0, 0, "#7a4a30", "cars"); slab(s, (1.7, .16, .14), (-4.35, 2.2, 0), 0, con, bevel=.03); slab(s, (1.7, .16, .14), (1.45, 2.2, 0), 0, con, bevel=.03)
    street_lamp(s, -9.6, 3.6, 330, 6.0, "sodium", 300, angle=124); street_lamp(s, 13.5, -9, 180, 6.4, "sodium", 380, angle=128); street_lamp(s, -17, -17, 45, 6.4, "sodium", 380, angle=128)
    s.put("covered_car", 5.6, -14.5, 0, rz=70, h=1.45); s.put("Barrel_01", -7.2, 9.4, .12, rz=10, h=.9); s.put("cardboard_box_01", -6.5, 9.5, .12, rz=24, h=.36); s.put("potted_plant_04", 2.75, 9.45, .12, rz=40, h=1.0); s.put("planter_pot_clay", .15 + .0 - .75 * 6.6, 9.5, .12, h=.5)
    for i, (x0, x1) in enumerate(((-34, -20), (-17, -4), (0, 15), (19, 34))):                                                     # over the road, in the south: dark houses
        block(s, x0, x1, -38, (7.4, 5.8, 8.8, 6.4)[i], ("#4d4f55", "#54483f", "#474d52", "#50454d")[i], depth=6, rows=0); [s.box(x0 + 1.2 + k * 2.6, -31.98, z, x0 + 2.3 + k * 2.6, -31.96, z + 1.4, s.plain("panedark", "#0a0e14", .12)) if (k * 7 + i * 3 + int(z)) % 4 else s.glow(s.box(x0 + 1.2 + k * 2.6, -31.98, z, x0 + 2.3 + k * 2.6, -31.96, z + 1.4, None), "win", "#ffc27c", 1.4) for k in range(int((x1 - x0) / 2.8)) for z in (1.1, 4.0)]
    s.lamp("moon", (-34, -34, 40), 42000, "#86a6f0", size=2.0, kind="SPOT", to=(0, 4, 0), angle=52); s.world("#0f1830", .7, "moon", seen=.40); skyline(s, 120, -150, 150, 40, 12, hi=50)
