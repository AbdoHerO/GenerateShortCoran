"""The garden behind the house (film k05): a two-floor villa with lit windows (sitting room, kitchen, his room, bath, and a cellar window at the ground), a terrace, a lawn with orange trees and cypresses, a long table with five chairs and a lantern, a high wall with a closed iron gate, bins, a place of bare earth for the fire, the street outside. South = -y; the house stands at y >= 0.
Light groups: sky (one soft sky: dark blue at night, rose at dawn, white by day, set by the levels), moon, sun (low, from the east), salon, kitchen (orange when it burns), room (his window), hall (the garden door), cellar (the window at the ground), lantern (on the table), street (the lamps of the street and the small one at the gate), fire."""
from kit import *
from kit import _rot
from kit_k03 import lighter
from kit_k04 import lathe, pipes
from kit_k08 import cypress, hedge, orange

EXPOSURE, FLOOR = 1.7, 0.0
TABLE, TZ = (1.15, -6.70), 9                                           # the table (2.1 x .92, .75 m high), a little askew
FIRE = (-4.70, -8.10)                                                  # the place of bare earth
GATE = (-2.6, -13.0)                                                   # the middle of the gate in the wall y = -13
LANT = (.378, -6.944, .752)                                            # the lantern on the west end of the table
TWO = ((-.75, -7.05), (-1.35, -7.65))                                 # the boy on the grass (face -45), the master beside him (face 135)
BIN = (-.62, -12.45)                                                   # an open bin (1.02 m high) inside, beside the gate
PANE = (0, .16, 4.62)                                                  # the upstairs window one looks through
SHOTS = {
    "above": ((.16, 1.02, 5.02), (-1.20, -7.9, .10), 50, 1.25),          # from the upstairs window down on the table
    "table": ((-2.15, -10.35, 1.42), (1.70, -2.6, 1.55), 56, 1.22),      # over the lawn to the table and the house
    "near": ((1.35, -9.15, 1.02), (-.95, -7.0, .80), 44, 1.28),         # close: two people on the grass beside the table, the windows behind
    "rev": ((-3.65, -5.15, 1.12), (-.80, -7.30, .85), 42, 1.28),        # the same two from the other side: the lantern, the table, the dark wall
    "gate": ((2.35, -8.30, 1.58), (-2.05, -13.2, 1.05), 46, 1.25),       # to the gate and the bins
    "wall": ((.75, -17.1, 1.52), (-3.15, -12.6, 1.72), 44, 1.25),        # outside: the wall, the closed gate
    "front": ((-8.05, -4.75, 1.32), (.60, -.35, 1.72), 52, 1.25),       # along the house: the cellar window, the doors, the kitchen window
    "fire": ((-7.35, -10.65, 1.10), (-3.05, -5.2, 1.52), 48, 1.25),      # the fire place, the house, the sky
}
PROBES = [(x, y) for x in (-6, -2.6, 1.2, 5) for y in (-11.4, -8.4, -5.2, -1.7)] + [(-3.4, -7.4), (-5.2, -9.4), (-.75, -7.05), (-1.4, -7.7), (.2, -7.6), (2.6, -7.8), (-2.6, -14.2), (-1.0, -15.4), (0, -.9), (0, 1.2, 4.5)]
CENTRE, RADIUS = [0, -6, 2], 16.0


def build(s):
    r = np.random.default_rng(4); w = s.pbr("painted_plaster_wall", 2.6, "#d9c6a0", key="villa"); gw = s.pbr("medieval_wall_01", 2.8, "#b8a685", key="gwall", bump=.8); st = s.pbr("cobblestone_floor_04", 2.2, "#a39580", key="terr"); wood = s.plain("shut", "#33524a", .55); tr = s.plain("stonetrim", "#c9b890", .7); dark = s.plain("inside", "#14100c", .9); X, HH = 8.4, 6.7
    # the wall of the house with its holes (along x from -X)
    W = dict(salon=(-5.3, -3.2, .85, 2.45), hall=(-.62, .62, .16, 2.45), kitchen=(3.2, 4.9, 1.05, 2.35), room=(-5.0, -3.5, 3.95, 5.35), land=(-.66, .66, 3.92, 5.40), bath=(3.6, 4.4, 4.2, 5.2)); holes = [(a + X, b + X, z0, z1) for a, b, z0, z1 in W.values()]
    s.wall((-X, .32), (X, .32), HH, w, holes=holes, t=.32)
    s.box(-X, .32, 0, -X + .3, 9, HH, w); s.box(X - .3, .32, 0, X, 9, HH, w); s.box(-X, 8.8, 0, X, 9, HH, w); s.box(-X, .3, HH - .1, X, 9, HH, w); s.box(-X, .33, 3.25, X, 9, 3.4, dark)
    s.box(-X - .12, -.14, HH, X + .12, 9.1, HH + .16, tr, bevel=.02); s.box(-X - .02, -.04, 3.22, X + .02, .02, 3.40, tr, bevel=.01); s.box(-X, .0, HH + .16, X, .22, HH + .75, w); s.box(-X - .06, -.05, HH + .75, X + .06, .27, HH + .84, tr, bevel=.01)
    tile = s.pbr("red_sandstone_wall", .5, "#4d7f62", rough=.3, key="greentile2", bump=.3)
    for x0, x1, z in ((-X, X, HH - .06), (-1.25, 1.25, 2.72)):                 # a line of green tiles under the roof, a little roof over the garden door
        s.mesh("eave", [(x0, -.02, z + .30), (x1, -.02, z + .30), (x1, -.62, z), (x0, -.62, z)], [(3, 2, 1, 0)], tile)
        for x in np.arange(x0 + .08, x1, .17):
            o = lathe(s, [(.058, 0), (.066, .66)], (x, -.03, z + .30), tile, "back", 8, name="tile"); o.rotation_euler = (rad(90 + 27), 0, 0)
    for k, (a, b, z0, z1) in W.items():
        y = .14; f = .055; fr = s.plain("wframeg", "#6b4a32", .5); s.box(a, y, z0, a + f, y + .06, z1, fr); s.box(b - f, y, z0, b, y + .06, z1, fr); s.box(a, y, z1 - f, b, y + .06, z1, fr); s.box(a, y, z0, b, y + .06, z0 + f, fr); [s.box(x - .02, y, z0, x + .02, y + .05, z1, fr) for x in ([(a + b) / 2] if k != "land" else [])]
        s.box(a - .10, -.07, z0 - .07, b + .10, .06, z0, tr, bevel=.01) if k != "hall" else None
        if k not in ("hall", "land"):                                     # shutters and an iron grille on the ground floor
            for sg, q in ((-1, a), (1, b)):
                L = (b - a) / 2; x0, x1 = sorted((q, q + sg * L * .94)); s.box(x0, -.05, z0, x1, -.015, z1, wood, bevel=.004); [s.box(x0 + .05, -.062, zz, x1 - .05, -.05, zz + .035, wood) for zz in np.arange(z0 + .07, z1 - .08, .062)]
        if k in ("salon", "kitchen"):
            [s.box(x - .007, .02, z0, x + .007, .034, z1, s.plain("grille", "#1c1a18", .5, .6)) for x in np.arange(a + .14, b, .15)]; [s.box(a, .018, zz, b, .036, zz + .012, s.plain("grille", "#1c1a18", .5, .6)) for zz in (z0 + .35, z1 - .35)]
    # what shines behind the windows: a room wall lit by its lamp, a curtain
    for k, (a, b, z0, z1) in W.items():
        if k == "land":
            continue
        g = {"bath": "hall"}.get(k, k); yy = 1.7 if k != "hall" else 2.6; m = s.pbr("painted_plaster_wall", 2.0, "#c9a87a", key="inroom"); z = 3.4 if z0 > 3 else 0.0
        s.box(a - .7, yy, z, b + .7, yy + .05, z + 3.0, m); s.box(a - .75, .33, z, a - .7, yy, z + 3.0, m); s.box(b + .7, .33, z, b + .75, yy, z + 3.0, m); s.box(a - .75, .33, z + 2.9, b + .75, yy, z + 2.95, m) if z < 1 else None; s.box(a - .75, .33, z - .02, b + .75, yy, z + .02, s.plain("infloor", "#5a3a28", .6)); s.lamp(g, ((a + b) / 2 + .2, 1.05, z + 2.3), {"salon": 26, "hall": 34, "kitchen": 26, "room": 22, "bath": 8}[k], "#ffbe7a", size=.10)
        if k in ("salon", "room"):
            c = s.pbr("rough_linen", .9, "#a4684a" if k == "room" else "#a8925c", key="cur" + k); L = b - a; curtain(s, a - .08, a + L * .34, z0 - .1, z1 + .1, .42, c, folds=6, depth=.035, seed=3); curtain(s, b - L * .30, b + .08, z0 - .1, z1 + .1, .42, c, folds=6, depth=.035, seed=5)
        s.lamp(g, ((a + b) / 2, -.10, (z0 + z1) / 2), {"salon": 34, "hall": 40, "kitchen": 30, "room": 20, "bath": 4}[k], "#ffb871", size=(b - a, z1 - z0), kind="AREA", to=((a + b) / 2, -5, .2 if z < 1 else 1.5))
    s.box(.70, .36, .16, .78, 1.55, 2.40, s.plain("gdoor", "#5a3b26", .5), bevel=.006); s.box(3.35, 1.45, 0, 5.2, 1.7, .95, s.plain("kcab", "#5d6b56", .6)); s.box(3.25, 1.50, 1.7, 4.5, 1.7, 2.3, s.plain("kcab", "#5d6b56", .6))
    # the upstairs landing one looks out from: dark walls beside the window, its curtain
    [s.box(*q, dark) for q in ((-1.7, .32, 3.4, -1.6, 2.6, 6.5), (1.6, .32, 3.4, 1.7, 2.6, 6.5), (-1.7, 2.55, 3.4, 1.7, 2.6, 6.5))]; cl = s.pbr("rough_linen", .9, "#8f8468", key="landcur"); curtain(s, -.98, -.50, 3.55, 5.62, .43, cl, folds=5, depth=.03, seed=8); curtain(s, .52, .98, 3.55, 5.62, .43, cl, folds=5, depth=.03, seed=9); pipes(s, [(np.array([(-1.1, .43, 5.64), (1.1, .43, 5.64)]), np.full(2, .016))], s.plain("rodw", "#4a3020", .5), n=8)
    # the cellar window at the ground
    s.box(-2.85, -.03, .10, -1.85, .01, .56, tr, bevel=.008); o = s.box(-2.74, -.036, .18, -1.96, -.032, .48, None); s.glow(o, "cellar", "#ffa850", 2.2); [s.box(x - .01, -.052, .16, x + .01, -.036, .50, s.plain("grille", "#1c1a18", .5, .6)) for x in np.arange(-2.63, -1.95, .13)]; s.lamp("cellar", (-2.35, -.10, .33), 9, "#ffa850", size=(.76, .3), kind="AREA", to=(-2.45, -3, .0))
    # terrace, path, lawn, bare earth
    s.box(-X, -2.7, -.1, X, 0, .02, st); s.box(-.75, -.75, 0, .75, 0, .16, tr, bevel=.02); f = lambda X_, Y_: .02 * np.sin(X_ * 1.3) * np.sin(Y_ * 1.1 + 1) - .012; field(s, f, -9.2, 9.2, -13.0, -2.62, s.pbr("brown_mud_leaves_01", 2.0, "#7f8a55", key="lawn5", bump=.8), .22)   # noqa: E731
    for i in range(9):                                                   # stepping stones from the door to the table and on to the gate
        t = i / 8; x = .1 + 1.0 * t * (1 - t) * 1.2 - 2.4 * t ** 3 - .5 * math.sin(t * 5) * .6; y = -3.1 - 9.0 * t
        if math.hypot(x - TABLE[0], y - TABLE[1]) > 1.0:
            slab(s, (.62 + .1 * math.sin(i), .46, .05), (x, y, -.01), 14 * math.sin(i * 2.1), st, bevel=.03, name="step")
    lathe(s, [(0, .022), (1.15, .020), (1.32, .0)], (*FIRE, 0), s.pbr("dirt_floor", 1.4, "#6d5743", key="earth", bump=.8), "back", 40); [slab(s, (float(r.uniform(.16, .26)), float(r.uniform(.12, .2)), float(r.uniform(.08, .15))), (FIRE[0] + 1.22 * math.cos(a), FIRE[1] + 1.22 * math.sin(a), .0), math.degrees(a) + float(r.uniform(-20, 20)), s.pbr("rough_concrete", 1.0, "#a59a88", key="ringstone"), bevel=.035) for a in np.linspace(0, 2 * np.pi, 25)[:-1] if not (3.7 < a < 4.9)]
    lighter(s, "grass_medium_01", .35, 6000); lighter(s, "grass_medium_02", .35, 6000); P = [(float(x), float(y)) for x, y in zip(r.uniform(-8.6, 8.6, 260), r.uniform(-12.7, -2.9, 260)) if math.hypot(x - FIRE[0], y - FIRE[1]) > 1.5 and (abs(x - TABLE[0]) > 1.5 or abs(y - TABLE[1]) > .9) and abs(x) + .0 > .4 * (y > -5)]; scatter(s, "grass_medium_01", P[::2], (.45, .85), seed=2, sink=.02); scatter(s, "grass_medium_02", P[1::2], (.45, .8), seed=3, sink=.02)
    # trees, hedges, pots
    for x, y, h, k in ((-7.3, -6.1, 3.3, 1), (6.4, -5.0, 3.2, 2), (5.6, -10.4, 3.5, 3), (-6.7, -11.6, 3.1, 4)):
        orange(s, x, y, 0, h, k, fruit=16)
    [cypress(s, x, y, 0, h, .60, k) for x, y, h, k in ((7.9, -8.0, 5.6, 5), (7.8, -11.9, 6.0, 6), (-8.2, -9.2, 5.8, 7), (3.4, -12.3, 5.2, 8), (7.7, -2.2, 5.4, 9))]; hedge(s, [(x, -12.55) for x in np.arange(1.0, 7.4, .42)] + [(8.7, y) for y in np.arange(-10.6, -3.4, .42)], seed=4)
    for m, x, y, h in (("potted_plant_01", -1.35, -.55, .75), ("potted_plant_04", 1.35, -.52, .62), ("planter_pot_clay", 2.45, -.55, .45), ("potted_plant_02", 5.6, -.6, .8), ("ceramic_pot", -5.75, -.6, .5)):
        s.put(m, x, y, .02, rz=x * 40, h=h)
    # the table of the family: five chairs, a cloth, plates, glasses, a lantern
    T = lambda q: _rot([q], TZ, (*TABLE, 0))[0]; wd = s.pbr("rough_wood", 1.2, "#8a6242", key="gtable")   # noqa: E731
    slab(s, (2.1, .92, .045), T((0, 0, .705)), TZ, wd, bevel=.008); [slab(s, (.08, .08, .705), T((a, q, 0)), TZ, wd, bevel=.008) for a in (-.92, .92) for q in (-.36, .36)]; slab(s, (1.84, .72, .08), T((0, 0, .625)), TZ, wd, bevel=.004); slab(s, (.62, .94, .006), T((0, 0, .750)), TZ, s.pbr("rough_linen", .7, "#a2543c", key="runner"), bevel=.002)
    for a, q, rz in ((-.62, .74, 180), (.10, .78, 176), (.72, .72, 188), (1.42, .06, 96), (.42, -.92, -24)):                      # they look to the table: a sitter at y > 0 looks to -y
        p = T((a, q, 0)); s.put("painted_wooden_chair_02", p[0], p[1], 0, rz=rz + TZ + 180, h=.88)
    pl = s.plain("plateg", "#d6cdb8", .3); [lathe(s, [(0, .0), (.07, .0), (.105, .016), (.108, .016), (.074, -.004)], T((a, q, .756)), pl, "back", 24) for a, q in ((-.62, .30), (.08, .31), (.70, .30), (.84, -.12))]; from kit_k03 import glasses, teapot
    glasses(s, [tuple(T((a, q, 0))[:2]) for a, q in ((-.42, .24), (.28, .26), (.92, .26), (.80, -.30))], .752); teapot(s, *T((-.18, -.02, .756)), 30); s.put("wooden_bowl_01", *T((.52, -.06, .752)), h=.08)
    L = T((-.80, -.12, .752)); s.lamp("lantern", (L[0], L[1], L[2] + .20), 44, "#ffb058", size=.05)      # the lantern itself is a live thing (it can fall)
    # the wall round the garden, the gate, the bins
    gx0, gx1 = GATE[0] - .95, GATE[0] + .95; [s.box(*q, gw) for q in ((-9.3, -13.24, 0, gx0, -13.0, 2.35), (gx1, -13.24, 0, 9.3, -13.0, 2.35), (-9.44, -13.24, 0, -9.2, .4, 2.35), (9.2, -13.24, 0, 9.44, .4, 2.35))]; [s.box(*q, tr, bevel=.015) for q in ((-9.36, -13.32, 2.35, gx0 - .02, -12.92, 2.45), (gx1 + .02, -13.32, 2.35, 9.36, -12.92, 2.45))]
    for x in (gx0 - .16, gx1 + .16):
        s.box(x - .20, -13.34, 0, x + .20, -12.90, 2.66, gw, bevel=.01); s.box(x - .27, -13.41, 2.66, x + .27, -12.83, 2.78, tr, bevel=.02)
    x = gx1 + .16; s.box(x - .03, -12.90, 1.98, x + .03, -12.72, 2.02, s.plain("glamp", "#1d1f1e", .45, .6)); o = lathe(s, [(.001, 0), (.05, .01), (.065, .10), (.05, .17), (.001, .18)], (x, -12.70, 1.80), None, "back", 14); s.glow(o, "street", "#ffc27a", 9); s.lamp("street", (x, -12.58, 1.86), 34, "#ffb566", size=.10)      # a small lamp at the gate
    iron = s.plain("giron", "#1d1f1e", .45, .6); [s.box(x - .011, -13.13, .06, x + .011, -13.108, 2.28 + .10 * math.cos((x - GATE[0]) * 1.6), iron) for x in np.arange(gx0 + .05, gx1, .125)]; [s.box(gx0, -13.14, z, gx1, -13.10, z + .045, iron) for z in (.12, .95, 2.06)]; s.box(gx0, -13.125, .12, gx1, -13.115, .95, iron); s.box(GATE[0] - .09, -13.17, 1.02, GATE[0] + .09, -13.07, 1.18, s.plain("glock", "#4d463c", .4, .7), bevel=.01)
    for i, (x, y, c) in enumerate(((*BIN, "#34473c"), (BIN[0] + .78, BIN[1] + .02, "#3a3f46"))):                                        # two bins, the first one open
        m = s.plain("binm" + c, c, .5); lathe(s, [(.001, .05), (.22, .05), (.255, .98), (.285, 1.0), (.285, 1.02), (.245, 1.02), (.21, .10), (.001, .10)], (x, y, 0), m, "back", 28); lathe(s, [(.29, 1.03), (.29, 1.06), (.12, 1.11), (.001, 1.115)], (x, y, 0), m, "back", 28) if i else None; [s.box(x + a - .03, y - .04, 0, x + a + .03, y + .04, .10, s.plain("bwheel", "#111111", .8), bevel=.02) for a in (-.17, .17)]
    s.put("trashbag", BIN[0] + 1.5, BIN[1] + .05, 0, rz=40, h=.5)
    # outside: a pavement, a street, a lamp, dark houses
    s.box(-40, -15.2, -.12, 40, -13.2, .0, s.pbr("concrete_floor_painted", 2.4, "#8a857a", key="pave5")); s.box(-40, -34, -.2, 40, -15.2, -.12, s.pbr("asphalt_02", 3.0, "#8d8c8a", key="road5")); iron2 = s.plain("lpost", "#20262a", .5, .4)
    for x in (-8.2, 6.8):
        pipes(s, [(np.array([(x, -14.9, 0), (x, -14.9, 4.6), (x, -14.6, 5.0), (x, -14.0, 5.1)]), np.array([.07, .05, .04, .035]))], iron2, n=12); o = s.box(x - .12, -14.2, 5.02, x + .12, -13.8, 5.06, None); s.glow(o, "street", "#ffc27a", 12); s.lamp("street", (x, -14.0, 4.95), 240, "#ffb566", size=.12, kind="SPOT", to=(x * .7, -14.0, 0), angle=140, blend=.8)
    for x0, x1, h, y in ((-30, -14, 8, -36), (-12, 3, 6.5, -37), (6, 20, 9, -36), (-26, -11.5, 7, 4), (11.5, 26, 6.0, 5), (-22, -11, 5.5, -8), (12, 24, 6.8, -9)):
        c = ("#8f7f6a", "#a08c72", "#84796c", "#9a8168")[int(abs(x0)) % 4]; s.box(x0, y - 6, 0, x1, y, h, s.pbr("painted_plaster_wall", 3.4, c, key="far" + c)); s.box(x0 - .14, y - 6.14, h - .05, x1 + .14, y + .14, h + .16, s.plain("farcorn", "#6d6050", .85)); fr, gl = s.plain("farframe", "#4b4338", .7), s.plain("farglass", "#10151c", .15); xs = x1 if x0 < 0 else x0; d = .02 if x0 < 0 else -.02
        W = [("y", x0 + 1.2 + 2.6 * i, y, .03) for i in range(int((x1 - x0 - 2) / 2.6))] + [("y", x0 + 1.2 + 2.6 * i, y - 6, -.03) for i in range(int((x1 - x0 - 2) / 2.6))] + [("x", y - 5.3 + 2.3 * i, xs, d * 1.5) for i in range(2)]
        for ax, u, at, e in W:
            for j in range(int((h - .9) / 2.9)):
                z = 1.2 + 2.9 * j; q = lambda k, dd: (u - k, min(at, at + dd), z - k, u + 1 + k, max(at, at + dd), z + 1.4 + k) if ax == "y" else (min(at, at + dd), u - k, z - k, max(at, at + dd), u + 1 + k, z + 1.4 + k)   # noqa: B023, E731
                s.box(*q(.09, e), fr); g = s.box(*q(0, e * 1.5), None if (lit := r.random() < .22) else gl)
                if lit:
                    s.glow(g, "street", "#ffc58a", .7)
    s.box(-60, -60, -.4, 60, 60, -.2, s.plain("farground", "#2b2c26", .95))
    # light
    s.world("qwantani_dawn_puresky", 1.0, "sky", turn=70); s.lamp("moon", (0, 0, 0), .42, "#9fbcff", size=.7, kind="SUN", to=(.42, .60, -.62)); s.lamp("sun", (0, 0, 0), 2.6, "#ffc08a", size=1.2, kind="SUN", to=(-.80, .42, -.34)); s.lamp("fire", (FIRE[0], FIRE[1], .95), 90, "#ff9240", size=.25)
