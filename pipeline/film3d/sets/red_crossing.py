"""A big crossing in the town at night, wet asphalt, a red light on a steel arm (film k07: he waits in his car, one car between him and the man who looks for him).
Three lanes go towards +y and stop at the line y = 0: LANES. The cars are Things (k04_car tinted, k07_truck; front towards +y = rz 180). Light groups: red, amber, green, sodium, shop (lit fronts), win, cars (the cross traffic's lamps), moon, city."""
from kit_k07 import *

EXPOSURE, FLOOR = 4.2, 0.0
LANES = (-3.5, 0.0, 3.5)                                            # his car waits at (-3.5, -2.9), the car between at (0, -3.1), the pickup at (3.5, -3.6)
SHOTS = {
    "row": ((-7.4, -1.5, 1.32), (3.0, -3.9, .95), 40, 1.25),        # through his car: the car between, the black pickup
    "front": ((-1.2, 6.4, 1.05), (.3, -5.0, 1.05), 44, 1.25),       # three pairs of lamps under the red light
    "over": ((-5.4, 5.8, 5.6), (.6, -4.4, .1), 46, 1.25),           # from the arm of the light: the row on the wet road
    "signal": ((-.6, -8.2, 1.25), (1.3, 9.4, 5.0), 34, 1.25),       # the red light over the crossing, from the road
    "wheel": ((-5.9, -5.9, .42), (-1.6, 4.0, .85), 46, 1.25),       # low behind his car: it drives off into the green
}
PROBES = [(x, y) for x in (-6.6, -3.5, 0, 3.5, 6.6) for y in (-9, -3, 3)] + [(-3.5, 12), (-3.5, 20)]
CENTRE, RADIUS = [0, 0, 2], 18.0


def build(s):
    s.box(-7, -80, -.3, 7, 120, 0, wet(s, water=.55)); s.box(-90, 4.2, -.3, 90, 17.6, .0, s._mats["wetroad"]); pv = s.pbr("concrete_floor_painted", 2.6, "#7d7b77", key="pavem", rough=.45); lines(s, [(-5.2, 0, 5.2, 0)], w=.42); lines(s, [(x, -34, x, -.6) for x in (-1.75, 1.75)]); lines(s, [(x, 1.0, x, 3.4) for x in np.arange(-6.2, 6.5, .92)], w=.44); lines(s, [(x, 18.2, x, 20.6) for x in np.arange(-6.2, 6.5, .92)], w=.44); lines(s, [(x, 22 + i * 6, x, 24.6 + i * 6) for x in (-1.75, 1.75) for i in range(9)])
    for x0, x1 in ((-60, -7), (7, 60)):
        kerb(s, x0, -80, x1, 4.2, .13, pv); kerb(s, x0, 17.6, x1, 90, .13, pv)
    gantry(s, 7.7, 18.4, 180, 9.6, 5.8, (4.2, 7.7, 11.2)[:2], lit=(900, 300, 560)); gantry(s, 7.6, .9, 180, 1.2, 4.6, (), lit=(0, 0, 0)); signal_head(s, (7.45, .75, 3.4), 0)
    # corners: lit shop fronts, dark offices above
    def side(x0, x1, y0, y1, h, col, shop, seed, sg):                # a house that looks towards the road (sg = -1: west side, looks +x)
        r = np.random.default_rng(seed); m = s.pbr("painted_plaster_wall", 3.0, col, key="blk" + col); s.box(x0, y0, -.3, x1, y1, h, m, name="block"); f = x1 if sg < 0 else x0; e = -sg * .03; s.box(min(f, f + e * 5), y0 - .1, 3.35, max(f, f + e * 5), y1 + .1, 3.65, s.plain("trim" + col, "#5b564f", .8)); n = int((y1 - y0) / 2.7); dk = s.plain("panedark", "#0a0e14", .12); fr = s.plain("pf#2c2f33", "#2c2f33", .5)
        for i in range(n):
            a = y0 + .7 + i * 2.7
            for j in range(-1, int((h - 4) / 3)):
                z, zz, w = (.55, 2.9, 2.2) if j < 0 else (4.5 + j * 3, 6.1 + j * 3, 1.3); o = s.box(min(f, f + e), a, z, max(f, f + e), a + w, zz, dk, name="pane"); q = r.random()
                if j < 0 and shop:
                    s.glow(o, "shop", shop, float(r.uniform(.7, 1.3)))
                elif q < .24:
                    s.glow(o, "win", ("#ffc27c", "#ffdcaa", "#cfe0ff")[int(r.integers(3))], float(r.uniform(.6, 1.8)))
                for b in (a - .05, a + w):
                    s.box(min(f, f + e * 2), b, z - .05, max(f, f + e * 2), b + .05, zz + .05, fr)
        if shop:
            s.lamp("shop", (f + e * 8, (y0 + y1) / 2, 1.8), 26 * (y1 - y0), shop, size=(y1 - y0 - 1, 2.0), kind="AREA", to=(f - sg * 6, (y0 + y1) / 2, .2))
    side(-26, -11.2, -34, 2.2, 13, "#6d6a70", "#ffc27a", 1, -1); side(11.2, 26, -30, 2.4, 10, "#75685c", "#8fd0ff", 2, 1); side(-26, -11.2, 19.8, 44, 16, "#5f6670", "#ff9ab0", 3, -1); side(11.2, 26, 19.8, 40, 12, "#6e625c", "#ffd08a", 4, 1); side(-24, -11.2, 48, 80, 11, "#64625e", None, 5, -1); side(11.2, 24, 44, 78, 15, "#5c6068", "#7fe0c0", 6, 1); side(-26, -11.2, -72, -38, 11, "#6a645e", None, 7, -1); side(11.2, 26, -70, -34, 14, "#5f5d66", "#ffb870", 8, 1)
    # neon on the corners: squares, a wave, an arrow
    neon(s, [(-11.1, 21.2, 5.2), (-11.1, 23.6, 5.2), (-11.1, 23.6, 7.6), (-11.1, 21.2, 7.6)], "neon", "#ff3a7a", 11, .03, closed=True); neon(s, [(-11.1, 21.6 + i * .1, 6.4 + .5 * math.sin(i * .7)) for i in range(17)], "neon", "#48d6ff", 11, .03); neon(s, [(11.1, 21.0, 4.6), (11.1, 21.0, 9.6), (11.1, 20.4, 8.8)], "neon", "#ffb02e", 11, .035); s.lamp("neon", (-10.4, 22.4, 6.3), 200, "#ff4a88", size=(2.4, 2.4), kind="AREA", to=(0, 14, 0)); s.lamp("neon", (10.4, 21, 7), 150, "#ffae3a", size=(.6, 4), kind="AREA", to=(0, 14, 0))
    for x, y, rz in ((-7.9, -8, 0), (-7.9, -34, 0), (7.9, -20, 180), (-7.9, 26, 0), (7.9, 36, 180), (-7.9, 52, 0)):
        street_lamp(s, x, y, rz, 7.0, "sodium", 420 if abs(y) < 40 else 0, angle=128, arm=1.7)
    town_car(s, 1.7, 40, 180, "#8f979b", "cars2", tail="cars"); town_car(s, -5.4, 33, 0, "#5a3a34", "cars2", head="cars"); car(s, -9.0 + .2, -14.5, .13, 180, "#4a5560", "cars2"); s.put("metal_trash_can", 8.3, -3.2, .13, rz=10, h=.9); s.put("utility_box_01", -8.6, 2.6, .13, rz=90, h=1.3)
    palms(s, [(-8.9, -21), (8.9, -11), (8.9, 27), (-8.9, 40)], (7.5, 9.5), 3); s.lamp("moon", (30, -50, 50), 42000, "#86a6f0", size=2.0, kind="SPOT", to=(0, 0, 0), angle=50); s.world("#0f1830", .7, "moon", seen=.40); skyline(s, 170, -190, 190, 46, 21, hi=66)
