"""The car park between two cheap hotels at night, wet, with a neon sign of arrows and a star (film k07): seen from the window on the first floor, from the ground beside the black pickup, at the entrance.
The teller's hotel stands at y < 0, the other one at y = 22. The pickup (Thing k07_truck) parks at TRUCK, its front towards the entrance. Light groups: neon, neon2, sodium, lobby (entrance), win, room (his own room, behind the window), moon, city."""
from kit_k07 import *

EXPOSURE, FLOOR = 4.2, 0.0
TRUCK = (3.6, 13.4, 180)                                            # x, y, rz
DOOR = (-5.2, 21.9)
SHOTS = {
    "window": ((.45, -1.75, 5.05), (-1.4, 14.0, 2.15), 48, 1.25),     # from his room: frame and curtain, the whole car park below
    "tele": ((.8, .35, 4.9), (2.2, 15.2, .6), 20, 1.25),            # the same place, near: the camera he set up
    "truck": ((-.2, 8.2, .62), (3.6, 13.6, .85), 44, 1.25),         # low, beside the pickup
    "door": ((-1.4, 14.6, 1.50), (-5.4, 22.0, 1.55), 40, 1.25),     # the entrance under its canopy
    "yard": ((8.6, 3.0, 1.55), (-2.2, 15.5, 1.75), 42, 1.25),       # the ground: neon, entrance, wet asphalt
}
PROBES = [(x, y) for x in (-7, -3, 1, 5.6, 9) for y in (3, 8, 12.5, 17)] + [(-5.2, 20.5), (-5.2, 22.8)]
CENTRE, RADIUS = [0, 11, 2], 17.0


def build(s):
    s.box(-45, -.5, -.3, 45, 22, 0, wet(s, water=.52)); s.box(-45, 22, -.3, 45, 50, 0, s.pbr("asphalt_02", 3.4, "#5a5c60", key="far")); lines(s, [(x, 10.8, x, 16.2) for x in (-10.4, -7.6, -.8, 2.2, 5.1, 8.0, 10.9, 13.8)], z=.004); kerb(s, -14, 19.6, 18, 22, .12); wl = s.pbr("painted_plaster_wall", 3.0, "#b59a86", key="motel"); tr = s.plain("trimd", "#3c3f44", .6)
    # the other hotel: two floors of doors on a gallery, an entrance with a canopy
    s.box(-16, 22.05, 0, 20, 30, 6.4, wl); s.box(-16.3, 21.2, 6.35, 20.3, 30, 6.7, tr); s.box(-2.6, 20.6, 3.02, 20, 22.05, 3.20, s.pbr("concrete_wall_006", 2.4, "#a8a29a", key="slabc")); [s.box(x - .06, 20.62, 0, x + .06, 20.74, 6.4, tr) for x in (-2.5, 2.0, 6.5, 11.0, 15.5, 19.9)]; s.box(-2.6, 20.62, 4.16, 20, 20.68, 4.21, tr); [s.box(x - .012, 20.64, 3.2, x + .012, 20.665, 4.18, tr) for x in np.arange(-2.4, 20, .16)]
    for j, z in enumerate((0.12, 3.2)):
        for i in range(5):
            x = -1.0 + i * 4.4; s.box(x - .46, 22.0, z, x + .46, 22.045, z + 2.1, s.plain("mdoor", "#5b7a80", .5), bevel=.01); lit = (i, j) in ((1, 1), (3, 0), (4, 1)); pane(s, x + .95, x + 2.5, z + .85, z + 2.05, 22.04, "win" if lit else None, "#ffc88a", 1.5, 1); o = slab(s, (.12, .10, .18), (x + .72, 21.98, z + 2.0), 0, None, bevel=.02); s.glow(o, "sodium", "#ffb872", 9); s.lamp("sodium", (x + .72, 21.8, z + 1.95), 12, "#ffb06a", size=.06)
    # entrance hall behind glass
    x, y = DOOR; s.box(x - 3.0, 21.95, .12, x + 2.2, 22.04, 3.0, s.plain("panedark", "#0a0e14", .12)); g = s.box(x - 2.9, 21.93, .16, x + 2.1, 21.945, 2.75, None); s.glow(g, "lobby", "#ffd9a6", 1.7); [s.box(q - .035, 21.86, .12, q + .035, 21.94, 2.8, tr) for q in (x - 2.95, x - 1.7, x - .62, x, x + .62, x + 2.15)]; s.box(x - 3, 21.86, 2.72, x + 2.2, 21.94, 2.86, tr); [s.box(q, 21.80, 1.0, q + .03, 21.86, 1.35, s.plain("chr", "#b8bcc0", .2, .9)) for q in (x - .14, x + .11)]; s.box(x - 3.3, 18.7, 3.0, x + 2.5, 22.05, 3.30, tr); [s.box(q - .08, 18.85, 0, q + .08, 19.01, 3.0, tr) for q in (x - 3.1, x + 2.3)]
    o = s.box(x - 3.0, 18.9, 2.985, x + 2.2, 21.6, 2.998, None); s.glow(o, "lobby", "#ffe2b8", 2.2); s.lamp("lobby", (x - .4, 20.2, 2.9), 120, "#ffdcae", size=(4.6, 2.2), kind="AREA", to=(x - .4, 20.2, 0)); s.lamp("lobby", (x - .4, 21.7, 1.5), 70, "#ffd9a6", size=(4.4, 2.2), kind="AREA", to=(x + .3, 15, .3)); s.put("potted_plant_04", x + 1.75, 21.3, .12, rz=30, h=1.0); s.put("metal_trash_can", x - 2.4, 21.4, .12, rz=12, h=.7)
    # the sign: a tall pylon, an arrow that bends down, a star, bars (no letters)
    px, py = -10.6, 17.2; s.box(px - .16, py - .16, 0, px + .16, py + .16, 9.4, tr); s.box(px + 2.9, py - .16, 0, px + 3.2, py + .16, 6.4, tr); s.box(px - .5, py - .14, 6.0, px + 3.6, py + .14, 8.7, s.plain("signb", "#14161c", .5), bevel=.05); f = py - .17
    neon(s, [(px - .35, f, 6.15), (px + 3.45, f, 6.15), (px + 3.45, f, 8.55), (px - .35, f, 8.55)], "neon", "#ff2f56", 11, .026, closed=True); st = [(px + 1.0 + (.80 if i % 2 == 0 else .33) * math.sin(i * math.pi / 5), f, 7.35 + (.80 if i % 2 == 0 else .33) * math.cos(i * math.pi / 5)) for i in range(10)]; neon(s, st, "neon2", "#48d6ff", 11, .024, closed=True); [neon(s, [(px + 2.1, f, z), (px + 3.1, f, z)], "neon2", "#48d6ff", 9, .022) for z in (6.75, 7.35, 7.95)]
    A = [(px - .1, f, 9.0), (px + 4.6, f, 9.0), (px + 5.3, f, 8.5), (px + 5.3, f, 5.0)]; neon(s, A, "neon", "#ffb02e", 12, .034); neon(s, [(px + 4.75, f, 5.6), (px + 5.3, f, 4.9), (px + 5.85, f, 5.6)], "neon", "#ffb02e", 12, .034); s.box(px + 5.24, py - .06, 4.9, px + 5.36, py + .06, 9.05, tr); s.box(px, py - .05, 8.92, px + 5.3, py + .05, 9.08, tr)
    s.lamp("neon", (px + 1.6, py - .8, 7.4), 420, "#ff3a58", size=(3.8, 2.2), kind="AREA", to=(px + 5, py - 9, 0)); s.lamp("neon", (px + 5.3, py - .6, 6.8), 200, "#ffae3a", size=(.6, 3.4), kind="AREA", to=(px + 9, py - 7, 0)); s.lamp("neon2", (px + 1.4, py - .8, 7.2), 240, "#48c8ff", size=(2.0, 1.4), kind="AREA", to=(px + 3, py - 10, 0))
    street_lamp(s, 12.8, 9.6, 180, 6.4, "sodium", 420, angle=128); street_lamp(s, -14.2, 6.5, 0, 6.4, "sodium", 320, angle=128)
    car(s, -9.0, 13.6, 0, 180, "#8a8f94", "cars"); car(s, 9.4, 13.4, 0, 180, "#6a3a34", "cars"); car(s, 12.4, 13.7, 0, 0, "#c0bfb8", "cars"); car(s, -11.8, 5.2, 0, 90, "#4a5560", "cars2")
    palms(s, [(17.2, 18.2), (-17.5, 19.0), (14.5, 4.2)], (7.0, 9.0), 5); s.box(20, 2, 0, 20.3, 22, 1.1, s.pbr("concrete_wall_006", 2.4, "#8a8680", key="lowc")); s.box(-22, 2, 0, -21.7, 40, 1.1, s._mats["lowc"]); block(s, -44, -24, 34, 9, "#5d5a60", rows=2, seed=4, lit=.3); block(s, 24, 44, 32, 8, "#625a54", rows=2, seed=6, lit=.3); skyline(s, 130, -160, 160, 44, 9, hi=58)
    # his own window: frame, sill, curtains (layer of its own)
    d = s.plain("wframe#5a5650", "#5a5650", .5); wm = s.pbr("painted_plaster_wall", 2.0, "#8d8478", key="inw"); X0, X1, Z0, Z1 = -1.45, 1.75, 4.12, 6.05
    for a in ((-5, -.02, 2.9, X0, .20, 7.4), (X1, -.02, 2.9, 5, .20, 7.4), (X0, -.02, 2.9, X1, .20, Z0), (X0, -.02, Z1, X1, .20, 7.4)):
        s.box(*a[:3], *a[3:], wm, "frame")
    for a in ((X0, .06, Z0, X0 + .06, .13, Z1), (X1 - .06, .06, Z0, X1, .13, Z1), (X0, .06, Z0, X1, .13, Z0 + .06), (X0, .06, Z1 - .06, X1, .13, Z1), (.12, .06, Z0, .18, .13, Z1), (X0 - .1, -.16, Z0 - .04, X1 + .1, .06, Z0)):
        s.box(*a[:3], *a[3:], d, "frame")
    c = s.pbr("rough_linen", .8, "#6d5648", key="curt"); curtain(s, X0 - .35, X0 + .42, 3.4, 6.25, -.14, c, "frame", 5, .05, 2); curtain(s, X1 - .34, X1 + .35, 3.4, 6.25, -.14, c, "frame", 5, .05, 3); s.lamp("room", (.8, -2.6, 5.6), 16, "#ffb36a", size=.2)
    s.lamp("moon", (30, -40, 44), 42000, "#86a6f0", size=2.0, kind="SPOT", to=(0, 12, 0), angle=50); s.world("#0f1830", .7, "moon", seen=.40)
