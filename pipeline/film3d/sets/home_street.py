"""A quiet street of small wooden houses at night after rain (film k07: the teller watches his own flat): sodium lamps, parked cars, his house with one lit window, a porch, a bin at the kerb.
The street runs along x; his house looks towards -y. The black pickup, the bin's note and the cars that drive are Things. Light groups: sodium, window (his window), win (neighbours), porch, moon, city, day (a grey morning: moon and lamps off)."""
from kit_k07 import *

EXPOSURE, FLOOR = 4.4, 0.0
DOOR = (5.6, 8.92)                                                  # the middle of his door; the wall stands at y = 9, the porch floor is .18 m high
BIN = (8.9, 5.35)                                                   # open bin, 1.02 m high
SHOTS = {
    "watch": ((-15.5, -15.8, 1.70), (4.4, 8.6, 1.75), 27, 1.25),     # from the empty corner over the street: his house, small
    "house": ((-1.6, -5.6, 1.55), (5.0, 8.4, 1.75), 36, 1.25),      # from across the street: door, lit window, kerb
    "door": ((3.95, 3.5, 1.52), (5.75, 9.0, 1.38), 38, 1.25),        # his door, close
    "bin": ((11.1, 7.1, 1.88), (7.8, 4.2, .82), 42, 1.25),         # the bin in front, the wet street behind
    "low": ((-7.2, -.9, .40), (7.0, 2.6, 1.25), 44, 1.25),          # over the wet asphalt: headlights come
}
PROBES = [(x, y) for x in (-14, -7, 0, 5, 9.5) for y in (-4.6, -1.2, 2.6)] + [(-13.6, -13.4), (-10, -9)] + [(5.6, 5), (5.6, 8.0), (8, 6.4), (3, 6.4), (10.4, 6.2)]
CENTRE, RADIUS = [-4, 2, 2], 26.0


def cottage(s, x0, x1, y, h, col, seed, door=None, lit=(), group="win", porch=True):
    """A small wooden house with a gable roof along x, windows, a porch."""
    r = np.random.default_rng(seed); w = s.pbr("weathered_planks", 2.0, col, key="sid" + col, rough=.7); tr = s.plain("trimw", "#b9b4a8", .6); rf = s.pbr("rusty_metal_sheet", 3.0, "#4a4c50", key="roofk7", rough=.7); d = 8.0; s.box(x0, y, -.2, x1, y + d, h, w, name="house")
    V = [(x0 - .4, y - .55, h - .05), (x1 + .4, y - .55, h - .05), (x1 + .4, y + d / 2, h + 1.9), (x0 - .4, y + d / 2, h + 1.9), (x1 + .4, y + d + .5, h - .05), (x0 - .4, y + d + .5, h - .05)]; V = V + [(a, b, c + .12) for a, b, c in V]
    s.mesh("roof", V, [(0, 3, 2, 1), (3, 5, 4, 2), (6, 7, 8, 9), (9, 8, 10, 11), (0, 1, 7, 6), (1, 2, 8, 7), (2, 4, 10, 8), (3, 0, 6, 9), (5, 3, 9, 11), (4, 5, 11, 10)], rf); [s.mesh("gable", [(x, y, h), (x, y + d / 2, h + 1.85), (x, y + d, h)], [(0, 1, 2) if x == x0 else (2, 1, 0)], w) for x in (x0, x1)]; [s.box(x - .06, y - .03, 0, x + .06, y + .02, h, tr) for x in (x0, x1)]; s.box(x0 - .4, y - .60, h - .12, x1 + .4, y - .54, h + .10, tr)
    L = x1 - x0; dx = door if door is not None else x0 + L * .56
    for i, (a, b) in enumerate(((x0 + .9, x0 + 2.4), (dx + 1.3, min(dx + 2.8, x1 - .6)))):
        if b - a > .6:
            on = i in lit; pane(s, a, b, .95, 2.25, y, group if on else None, "#ffbe78", 2.2, 1, frame="#8f8a7e", sash=True)
            if on:
                s.lamp(group, ((a + b) / 2, y - .25, 1.6), 26, "#ffb66e", size=(b - a, 1.2), kind="AREA", to=((a + b) / 2, y - 4, .2))
    s.box(dx - .47, y - .035, .18, dx + .47, y - .01, 2.25, s.plain("doorw" + col, ("#3a4a55", "#5a2f2a", "#41503f", "#4d4538")[seed % 4], .45), bevel=.01); [s.box(dx - .47 - .09 + q * 1.03, y - .06, .18, dx - .47 + q * 1.03, y, 2.34, tr) for q in (0, 1)]; s.box(dx - .56, y - .06, 2.25, dx + .56, y, 2.36, tr); [s.box(dx - .30, y - .05, z, dx + .30, y - .03, z + .62, s.plain("doorp", "#20262a", .5), bevel=.02) for z in (.42, 1.30)]; s.box(dx + .33, y - .10, 1.14, dx + .40, y - .03, 1.20, s.plain("knobm", "#b8a066", .3, .9), bevel=.02)
    if porch:
        s.box(dx - 2.0, y - 1.7, 0, dx + 2.0, y, .18, s.pbr("dark_wooden_planks", 1.6, "#8a7f72", key="pfloor")); s.box(dx - .7, y - 2.0, 0, dx + .7, y - 1.7, .09, s._mats["pfloor"]); s.box(dx - 2.2, y - 1.95, 2.62, dx + 2.2, y, 2.74, rf); [s.box(dx + q - .05, y - 1.62, .18, dx + q + .05, y - 1.52, 2.62, tr) for q in (-1.9, 1.9)]; [s.box(dx + a, y - 1.60, 1.02, dx + b, y - 1.54, 1.08, tr) for a, b in ((-1.9, -.75), (.75, 1.9))]; [s.box(dx + q - .015, y - 1.585, .18, dx + q + .015, y - 1.555, 1.04, tr) for q in (-1.7, -1.5, -1.3, -1.1, -.9, .9, 1.1, 1.3, 1.5, 1.7)]


def build(s):
    s.box(-60, -4.3, -.3, 60, 4.3, 0, wet(s)); pv = s.pbr("concrete_floor_painted", 2.6, "#7d7b77", key="pavem", rough=.45); kerb(s, -60, 4.3, 60, 6.1, .12, pv); kerb(s, -60, -6.1, 60, -4.3, .12, pv); s.box(-60, 6.1, -.3, 60, 60, .10, s.pbr("brown_mud_leaves_01", 2.4, "#6a7058", key="lawn")); s.box(-60, -60, -.3, 60, -6.1, .10, s._mats["lawn"]); s.box(4.8, 6.1, 0, 6.4, 7.1, .125, pv)
    lines(s, [(x, 0, x + 2.4, 0) for x in range(-57, 58, 7)], col="#a89a5a")
    cottage(s, 0, 10.6, 9, 3.1, "#a9b2b0", 0, 5.6, (0,), "window"); cottage(s, -13.5, -3.2, 9.6, 3.0, "#b7a68c", 1, None, (1,)); cottage(s, 14.5, 25, 9.4, 3.1, "#8f9a88", 2, None, ()); cottage(s, -28, -17, 9.2, 3.0, "#a2968c", 3, None, (0,)); cottage(s, 29, 40, 9.8, 3.1, "#9fa4ac", 5, None, (1,)); cottage(s, -44, -32, 9.5, 3.1, "#a9a294", 6, None, ())
    for i, (x0, x1) in enumerate(((-44, -30), (-2, 9), (12, 24), (28, 40))):                                                     # the south side, seen only from the porch: dark boxes with a lit window
        block(s, x0, x1, -19.5, 5.6, ("#6a6d70", "#75695c", "#5f6a68", "#6d6272")[i], rows=0); s.box(x0 + 2, -10.52, 1.1, x0 + 3.6, -10.50, 2.3, s.plain("panedark", "#0a0e14", .12)); s.glow(s.box(x1 - 4, -10.52, 1.1, x1 - 2.6, -10.50, 2.3, None), "win", "#ffc27c", 1.3)
    for x, y, rz in ((-6.8, 5.0, 270), (12.8, 5.0, 270), (-24.5, 5.0, 270), (30.5, 5.0, 270)):
        street_lamp(s, x, y, rz, 6.0, "sodium", 520, angle=128)
    for x, c, rz in ((-20.5, "#5b6a74", 90), (16.5, "#4a5a4e", 90)):
        car(s, x, -3.1, 0, rz, c, "cars")
    for x, c, rz in ((-10.6, "#6e5a4a", 270), (19.5, "#9aa0a4", 270), (-32.5, "#3c4450", 270)):
        car(s, x, 3.1, 0, rz, c, "cars2")
    bin_(s, *BIN, .12, layer="bin", rz=8); bin_(s, BIN[0] + .85, BIN[1] + .12, .12, layer="bin", rz=-6, lid=True, col="#33404a"); s.put("trashbag", BIN[0] + .5, BIN[1] + .75, .12, rz=40, h=.5, layer="bin")
    from kit_k03 import lighter
    lighter(s, "island_tree_02", .2); lighter(s, "shrub_01", .25)
    for x, y, h in ((-2.3, 8.1, 6.4), (12.4, 11.5, 8.0), (-15.2, 7.6, 7.2), (27, 7.8, 7.4), (-30.2, 8.0, 7.0), (-24.5, -9.4, 7.6), (10.4, -9.0, 8.0)):
        s.put("island_tree_02", x, y, 0, rz=(x * 37) % 360, h=h)
    scatter(s, "shrub_01", [(.8, 8.2), (2.4, 8.35), (9.6, 8.3), (-5, 8.8), (-11, 8.9), (15.5, 8.6), (22, 8.6), (-20, 8.4)], (.55, .85), seed=4, sink=.02); slab(s, (.10, .10, 1.05), (-.7, 6.35, .1), 0, s.plain("postm", "#d0ccc0", .6)); slab(s, (.20, .46, .24), (-.7, 6.35, 1.12), 0, s.plain("mailb", "#6e7a82", .4, .6), bevel=.05)
    [pipes(s, [(np.stack([np.linspace(-60, 60, 90), np.full(90, 6.6 + q), 8.2 - .55 * np.abs(np.sin(np.linspace(-60, 60, 90) * math.pi / 24)) + q], -1), np.full(90, .012))], s.plain("wire", "#0c0d0f", .6), "back", 5, "wire") for q in (0, .35)]; [slab(s, (.22, .22, 9), (x, 6.75, 0), 0, s.pbr("weathered_planks", 1.0, "#6a5c4e", key="polew")) for x in (-48, -24, 0.0 + .2, 24, 48) if abs(x) > 1]
    skyline(s, 150, -190, 190, 40, 5)
    s.lamp("porch", (DOOR[0], 7.9, 2.5), 34, "#ffd2a0", size=.10); o = slab(s, (.20, .20, .06), (DOOR[0], 7.9, 2.55), 0, None, bevel=.03); s.glow(o, "porch", "#ffd9a8", 18)
    s.lamp("moon", (-40, -50, 46), 60000, "#86a6f0", size=2.5, kind="SPOT", to=(0, 2, 0), angle=60); s.world("#101a33", .75, "moon", seen=.42); s.lamp("day", (0, 0, 30), 1.1, "#cfd8e6", size=30, kind="SUN", to=(.35, .55, 0))
