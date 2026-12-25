"""A narrow street behind the hotel, at night after rain: a lit window, bins, a steel stair, a street lamp at the end (film k02 and others that need a flight through a town)."""
from kit import *

EXPOSURE, FLOOR = 4.6, 0.0
SHOTS = {"long": ((.3, -8.5, 1.25), (-.2, 8, 1.5), 40, 1.25), "window": ((-1.4, -3.6, 1.15), (1.6, .9, 1.75), 48, 1.22), "low": ((-.9, -2.2, .30), (.1, 9, 1.5), 48, 1.25)}
PROBES = [(x, y) for x in (-1, .5) for y in (-6, -3, 0, 3, 7, 12)]


def build(s):
    s.box(-2.4, -14, -.2, 2.4, 40, 0, s.pbr("asphalt_02", 3.0, "#6d6d72", rough=.34, key="wet", bump=.9)); b1, b2 = s.pbr("brick_wall_10", 2.4, "#a08a80"), s.pbr("brick_wall_10", 2.4, "#8b8690", key="bw2")
    s.wall((2.2, -14), (2.2, 22), 9, b1, holes=[(14.2, 15.1, 1.55, 2.35)]); s.wall((-2.2, 22), (-2.2, -14), 9, b2); s.box(-9, 30, 0, 9, 30.4, 11, s.pbr("brick_wall_10", 2.4, "#6f6a6c", key="bw3"))
    window(s, .2, 1.1, 1.55, 2.35, 2.2, axis="y", frame="#d0c8b8", bars=1, glass=True); s.box(2.33, -.6, 1.0, 4.4, -.5, 3.0, s.plain("bath", "#d8d3c4", .6)); s.box(4.3, -.6, 1.0, 4.4, 2, 3.0, s.plain("bath", "#d8d3c4", .6)); s.lamp("inside", (3.3, .65, 2.6), 130, "#ffd9a6", size=.2)
    r = np.random.default_rng(4); m = s.plain("iron2", "#20242a", .5, .6)
    for z in (3.0, 5.6):
        s.box(-2.1, 2, z, -1.2, 5.2, z + .05, m); [slab(s, (.03, .03, 1.0), (-1.2, 2 + .4 * i, z), 0, m) for i in range(9)]; s.box(-1.215, 2, z + .98, -1.185, 5.2, z + 1.02, m)
    [slab(s, (.5, .22, .03), (-1.65, 2.4 + .24 * i, .3 + .24 * i), 0, m) for i in range(12)]
    for x, y, a in ((1.6, -3.4, 8), (1.65, -2.4, -6), (-1.65, 6.5, 90)):
        s.put("Barrel_01", x, y, 0, rz=a, h=.95)
    [s.put("cardboard_box_01", x, y, z, rz=a, h=.36) for x, y, z, a in ((1.5, 3.2, 0, 20), (1.55, 3.25, .36, 50), (-1.6, -4.6, 0, 10))]; s.put("wooden_crate_01", -1.7, -1.2, 0, rz=12, h=.5); s.put("street_lamp_01", -1.7, 13, 0, h=4.4); s.put("street_rat", .4, -3.2, 0, rz=40, h=.09)
    for y in (4.2, 9.5, 15):
        slab(s, (.10, 1.0, 1.35), (2.16, y, 4.0), 0, s.plain("dw", "#0d1016", .2)); slab(s, (.10, 1.0, 1.35), (-2.16, y + 1.4, 4.2), 0, s.plain("dw", "#0d1016", .2))
    o = slab(s, (.10, .16, .22), (2.12, -5.0, 2.7), 0, None, bevel=.02); s.glow(o, "wall", "#cfe2ff", 9); s.lamp("wall", (1.95, -5.0, 2.62), 60, "#c4dcff", size=.08); o = slab(s, (.10, .16, .22), (-2.12, 5.8, 2.6), 0, None, bevel=.02); s.glow(o, "wall", "#cfe2ff", 9); s.lamp("wall", (-1.95, 5.8, 2.5), 60, "#c4dcff", size=.08)
    o = s.box(2.5, .0, 1.3, 2.52, 1.4, 2.6, None); s.glow(o, "inside", "#ffd9a6", 1.6)
    s.lamp("lampend", (-1.55, 13, 4.1), 260, "#ffb266", size=.12); s.lamp("moon", (1.0, -26, 20), 15000, "#8caaf0", size=1.0, kind="SPOT", to=(0, 4, 0), angle=30); s.world("#141d30", .7, "moon", seen=.45); s.lamp("cars", (7, 27, 1.0), 900, "#fff0d2", size=.2, kind="SPOT", to=(-6, 26, 1), angle=40)
