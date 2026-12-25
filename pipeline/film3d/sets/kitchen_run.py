"""The narrow kitchen of the small restaurant at night (film k07: he runs through it to the back door): steel range with pots, a hood with lamps, a pass with plates, shelves, wet tiles.
The aisle runs along y from the dining room (y = 0) to the back door (y = 11). Light groups: tubes (ceiling), hood (warm, over the range), red (the lamp over the back door), night (behind the open back door), pass (warm lamps over the plates)."""
from kit_k07 import *

EXPOSURE, FLOOR = 2.6, 0.0
SHOTS = {
    "run": ((.10, .5, 1.50), (.05, 11.0, 1.25), 46, 1.25),          # he runs away from us to the back door
    "back": ((.12, 10.3, 1.35), (-.05, .4, 1.20), 46, 1.25),        # he comes at us
    "range": ((.62, 2.6, 1.55), (-1.25, 6.2, 1.12), 42, 1.25),      # pots and steam, the aisle behind
}
PROBES = [(.05, y) for y in (.6, 2, 3.5, 5, 6.5, 8, 9.6, 11.4)] + [(.55, 4), (.55, 7), (-.35, 9.5)]
CENTRE, RADIUS = [0, 5.5, 1], 7.0


def build(s):
    st = s.plain("steelk", "#a6abae", .28, .92); sd = s.plain("steeld", "#4a4e52", .35, .8); bk = s.plain("blackk", "#141517", .45); tl = s.pbr("long_white_tiles", 1.6, "#cfd4d0", key="ktile", rough=.25); fl = s.pbr("square_tiles", 1.8, "#8a7468", key="kfloor", rough=.14); X = 2.0
    s.box(-X - .2, -.2, -.1, X + .2, 13.5, 0, fl); s.box(-X - .2, -.2, 2.85, X + .2, 11.2, 2.95, s.plain("kceil", "#b9b8b0", .9)); s.box(-X - .15, -.2, 0, -X, 11.1, 2.85, tl); s.box(X, -.2, 0, X + .15, 11.1, 2.85, tl); s.wall((X, 11), (-X, 11), 2.85, tl, holes=[(1.45, 2.45, 0, 2.15)], t=.16); s.wall((-X, 0), (X, 0), 2.85, tl, holes=[(1.4, 2.6, 0, 2.2)], t=.14)
    doorway(s, .05, 11.08, 1.0, 2.15, "x", "#5a6266", t=.16); slab(s, (.05, .94, 2.1), (-.50, 11.62, 0), 8, s.plain("bdoor", "#50666a", .5), bevel=.01); s.box(-3, 11.2, -.05, 3, 20, -.01, s.pbr("asphalt_02", 3.0, "#6d6d72", rough=.3, key="wetb")); s.box(-3, 15.6, 0, 3, 15.8, 6, s.pbr("brick_wall_10", 2.4, "#8b8690", key="bw2")); s.lamp("night", (1.6, 13.6, 3.6), 130, "#7fa4ff", size=.4); s.box(-1.0, -1.7, 0, 1.0, -1.6, 2.4, s.plain("warmw", "#a8703f", .8)); s.lamp("pass", (0, -.9, 2.1), 26, "#ffb466", size=.2)
    # left: the range under its hood
    s.box(-X, 3.2, .10, -X + .82, 8.2, .90, st, bevel=.01); s.box(-X, 3.2, .90, -X + .84, 8.2, .93, bk); [s.box(-X + .825, 3.3 + i * .82, .22, -X + .845, 4.02 + i * .82, .70, sd, bevel=.01) for i in range(6)]; [s.box(-X + .86, 3.36 + i * .82, .66, -X + .88, 3.96 + i * .82, .685, st) for i in range(6)]
    for i in range(12):
        o = lathe(s, [(0, 0), (.022, 0), (.022, .03), (0, .03)], (-X + .85, 3.42 + i * .41, .80), bk, n=12); o.rotation_euler = (0, rad(90), 0)   # knobs
    s.box(-X, 3.0, 2.02, -X + .95, 8.4, 2.60, st, bevel=.02); s.box(-X, 3.0, 1.94, -X + .98, 8.4, 2.03, sd, bevel=.01)
    for y in (3.9, 5.2, 6.5, 7.7):
        o = s.box(-X + .32, y - .22, 1.925, -X + .62, y + .22, 1.94, None); s.glow(o, "hood", "#ffd29a", 14); s.lamp("hood", (-X + .47, y, 1.9), 22, "#ffc88a", size=(.3, .4), kind="AREA", to=(-X + .5, y, 0))
    for x, y, r, h in ((-X + .28, 3.6, .15, .24), (-X + .60, 4.15, .13, .12), (-X + .30, 4.75, .19, .30), (-X + .58, 5.6, .14, .11), (-X + .27, 6.1, .16, .20), (-X + .58, 6.9, .17, .16), (-X + .30, 7.6, .20, .34)):
        lathe(s, [(0, 0), (r, 0), (r * 1.02, h), (r * .96, h), (r * .94, .02), (0, .02)], (x, y, .93), st if h > .13 else sd, n=36); [s.box(x - .012 + q, y - r - .05, .93 + h * .7, x + .012 + q, y - r, .93 + h * .7 + .02, bk) for q in (0,)]
        if h < .13:
            slab(s, (.035, .24, .02), (x + .05, y + r + .10, .93 + h * .8), 10, bk, bevel=.008)
        if h > .15:
            lathe(s, [(0, .0), (r * .93, 0), (0, .001)], (x, y, .93 + h * .8), s.plain("soup%d" % int(r * 100 % 3), ("#a8481f", "#6d3b1e", "#c98a34")[int(r * 100 % 3)], .25), n=30)
    s.box(-X + .02, 3.0, 1.25, -X + .22, 8.2, 1.28, st); [lathe(s, [(0, 0), (.05, 0), (.05, .13), (0, .13)], (-X + .12, 3.2 + i * .19, 1.28), s.plain("jar%d" % (i % 5), ("#a43a24", "#c99a2e", "#6d7a34", "#e2dccb", "#7a3f1e")[i % 5], .4), n=16) for i in range(25)]
    # left near the door: fridge doors; far: sink
    s.box(-X, .15, .08, -X + .80, 2.8, 2.1, st, bevel=.02); [s.box(-X + .802, .20 + i * 1.32, .14, -X + .82, 1.44 + i * 1.32, 2.04, sd, bevel=.01) for i in range(2)]; [s.box(-X + .83, 1.32 + i * .20, .9, -X + .86, 1.35 + i * .20, 1.4, st) for i in range(2)]; s.box(-X, 8.7, .2, -X + .72, 10.6, .88, st, bevel=.01); s.box(-X + .10, 8.9, .881, -X + .62, 9.7, .885, bk); pipes(s, [(np.array([(-X + .06, 9.3, .88), (-X + .06, 9.3, 1.28), (-X + .16, 9.3, 1.38), (-X + .30, 9.3, 1.34), (-X + .32, 9.3, 1.22)]), np.full(5, .014))], st, "back", 10, "tap")
    # right: a long table with plates, the pass, shelves above
    s.box(X - .78, .9, .86, X, 9.6, .90, st, bevel=.008); s.box(X - .74, .95, .22, X - .04, 9.55, .25, sd); [s.box(X - .76, y, 0, X - .71, y + .05, .86, st) for y in (.95, 3.1, 5.3, 7.5, 9.5)]; r = np.random.default_rng(4)
    for z in (1.42, 1.86):
        s.box(X - .42, 1.2, z, X, 9.0, z + .025, st); [slab(s, (.03, .36, .16), (X - .2, y, z - .16), 90, sd) for y in (1.3, 5.0, 8.9)]
    for i in range(11):
        y = 1.5 + i * .68; k = int(r.integers(4, 10)); [lathe(s, [(0, .0), (.10, .0), (.125, .012), (.12, .016), (0, .008)], (X - .22, y, 1.446 + j * .013), s.plain("dish", "#dcd8cc", .3), n=26) for j in range(k)]
        if i % 3 == 0:
            s.box(X - .36, y + .22, 1.886, X - .10, y + .50, 2.08, s.plain("tub%d" % (i % 2), ("#c7c2b4", "#8fa0a6")[i % 2], .5), bevel=.02)
    for i, y in enumerate((1.6, 2.35, 3.1, 4.6, 6.2, 7.6)):
        lathe(s, [(0, .0), (.11, .0), (.145, .018), (.14, .022), (0, .010)], (X - .46, y, .90), s.plain("dish", "#dcd8cc", .3), n=30); [s.pillow(X - .46 + a, y + b, .915, .10, .08, .05, rz=i * 40 + a * 900, mat=s.plain("food%d" % j, ("#b5622a", "#5f7a34", "#d8c08a")[j], .7)) for j, (a, b) in enumerate(((-.04, .02), (.05, .03), (0, -.05)))]
    s.box(X - .60, 5.2, .90, X - .18, 5.8, .925, s.pbr("oak_veneer_01", .9, "#c49a6c", key="board"), bevel=.008); s.box(X - .40, 8.5, .90, X - .10, 9.2, 1.22, sd, bevel=.02); [slab(s, (.34, .02, .24), (X - .015, y, 1.05), 90, s.plain("ticket", "#e8e4d6", .8)) for y in (3.7, 4.1)]
    for y in (2.2, 3.6, 5.0):
        lathe(s, [(.02, .16), (.10, 0), (.09, 0), (0, .15)], (X - .46, y, 1.98 - .28), bk, n=24); o = lathe(s, [(0, .01), (.07, .01), (0, .02)], (X - .46, y, 1.70), None, n=20); s.glow(o, "pass", "#ffb466", 16); s.lamp("pass", (X - .46, y, 1.66), 9, "#ffb060", size=.05)
    for y in (1.9, 5.3, 8.8):
        s.box(-.11, y - .65, 2.79, .11, y + .65, 2.85, s.plain("tubeb", "#c8c8c2", .5)); o = s.box(-.045, y - .60, 2.755, .045, y + .60, 2.79, None); s.glow(o, "tubes", "#eaf4ff", 11); s.lamp("tubes", (0, y, 2.74), 34, "#e6f1ff", size=(.12, 1.2), kind="AREA", to=(0, y, 0))
    s.box(.05 - .22, 10.88, 2.32, .05 + .22, 10.94, 2.50, sd, bevel=.01); o = s.box(.05 - .19, 10.872, 2.35, .05 + .19, 10.882, 2.47, None); s.glow(o, "red", "#ff3a24", 10); s.lamp("red", (.05, 10.6, 2.4), 14, "#ff3a24", size=.12); s.put("plastic_crate_01", 1.45, 10.2, 0, rz=12, h=.30); s.put("plastic_crate_01", 1.47, 10.22, .30, rz=4, h=.30); s.put("metal_trash_can", -.95, 10.55, 0, rz=20, h=.62); s.box(-.5, 4.0, .002, .6, 5.3, .006, s.plain("matk", "#1a1c1e", .8))
    s.world("#0a1428", .25, "night")
