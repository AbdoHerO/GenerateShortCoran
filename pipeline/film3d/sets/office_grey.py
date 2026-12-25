"""An open office in grey light (film k07: the bored teller counts the dots of his screen), and beside it the small room of a clerk at the registry of vehicles (views clerk, visitor; its own place far to the east).
His desk stands at the origin: he sits at SEAT and looks towards +y at the screen "main". Light groups: panels (ceiling), day (windows in the east), screen; for the registry: tube, blind (day through the blinds), rlamp (the clerk's desk lamp)."""
from kit_k07 import *

EXPOSURE, FLOOR = 2.0, 0.0
SEAT, RX = (0.0, -.52), 30.0                                        # RX: the registry's middle; the clerk sits at (RX, 1.45) and looks towards -y, the visitor at (RX - .1, -.55) looks towards +y
SHOTS = {
    "desk": ((.76, .50, 1.27), (-.12, -.55, 1.08), 42, 1.25),       # his face over the desk, inside the fabric walls; the row behind him
    "aisle": ((3.75, -1.50, 1.48), (-1.2, -1.72, 1.20), 42, 1.25),  # along the passage: people who stand, walk and quarrel
    "over": ((-.62, -1.95, 1.42), (.10, .55, 1.02), 40, 1.25),      # over his shoulder: screen, partition, clock
    "wide": ((-4.9, -4.6, 2.25), (1.2, 1.2, .75), 46, 1.25),        # the whole grey hall
    "dots": ((.06, -.62, 1.16), (.02, .55, 1.09), 30, 1.25),        # the screen fills the picture
    "clerk": ((RX - 1.75, -1.35, 1.50), (RX + .45, 1.40, 1.00), 40, 1.25),     # the clerk behind his desk, filing cabinets
    "visitor": ((RX + 1.45, 1.95, 1.45), (RX - .35, -.75, 1.00), 40, 1.25),    # the visitor, the door behind him
}
PROBES = [(x, y) for x in (-3, -1, 0, 1.5, 3.4) for y in (-3.4, -1.7, -.4, 2.1)] + [(RX + x, y) for x in (-1.4, 0, 1.3) for y in (-1.5, -.5, 1.5)]
CENTRE, RADIUS = [0, 0, 1], 8.0


def desk(s, x, y, rz, layer, seed, scr=None):
    """A grey desk between fabric walls; one sits on its -y side before turning."""
    q = lambda *p: tuple(T([p], rz, (x, y, 0))[0]); top, leg, fb = s.plain("dtop", "#a9aaa6", .45), s.plain("dleg", "#6b6e70", .5, .4), s.pbr("rough_linen", .6, "#7d8488", key="fabric"); cap = s.plain("dcap", "#8f9294", .4, .5)   # noqa: E731
    slab(s, (1.70, .78, .03), q(0, .46, .72), rz, top, layer, .006); [slab(s, (.04, .70, .72), q(a, .46, 0), rz, leg, layer) for a in (-.82, .82)]; slab(s, (.40, .58, .56), q(.56, .50, .06), rz, leg, layer, .008); [slab(s, (.36, .012, .15), q(.56, .204, .10 + i * .175), rz, cap, layer, .004) for i in range(3)]
    slab(s, (1.84, .05, 1.22), q(0, .90, .05), rz, fb, layer, .01); slab(s, (1.86, .06, .03), q(0, .90, 1.27), rz, cap, layer); [slab(s, (.05, 1.15, 1.22), q(a, .33, .05), rz, fb, layer, .01) for a in (-.92, .92)]; [slab(s, (.06, 1.16, .03), q(a, .33, 1.27), rz, cap, layer) for a in (-.92, .92)]
    r = np.random.default_rng(seed)
    if scr:
        screen(s, scr, *q(0, .62, 0)[:2], .75, .54, .32, rz, "screen", "#b9cbe0", 3.0, layer)
    else:
        p = q(0, .62, 0); slab(s, (.52, .03, .32), q(0, .62, .90), rz, s.plain("bezel", "#0c0d10", .35), layer, .004); o = slab(s, (.49, .004, .29), q(0, .603, .915), rz, None, layer); s.glow(o, "screen", "#a9bfd6", 1.0); slab(s, (.06, .05, .16), q(0, .65, .75), rz, s._mats["bezel"], layer); slab(s, (.22, .16, .012), q(0, .64, .75), rz, s._mats["bezel"], layer)   # noqa: F841
    keyboard(s, *q(0, .30, .75), rz, "#2a2c30", layer); slab(s, (.06, .10, .025), q(.30, .30, .75), rz, s.plain("mouse", "#1b1c1f", .4), layer, .012)
    for i in range(int(r.integers(2, 5))):
        slab(s, (.21, .30, float(r.uniform(.01, .07))), q(-.58 + r.uniform(-.06, .06), .55 + r.uniform(-.12, .15), .75 + i * .0), rz + float(r.uniform(-14, 14)), s.plain("sheaf%d" % (i % 3), ("#d9d7cf", "#c9c6ba", "#b9c0c4")[i % 3], .9), layer, .002)
    for i in range(int(r.integers(2, 6))):
        slab(s, (.075, .004, .075), q(r.uniform(-.7, .7), .872, r.uniform(1.0, 1.2)), rz, s.plain("note%d" % (i % 3), ("#d8c25a", "#c98aa0", "#8fb8c8")[i % 3], .9), layer, tilt=(-3, 0))
    if seed % 2:
        s.put("potted_plant_02" if seed % 3 else "office_notepads", *q(.62, .72, .75), rz=20, h=.22 if seed % 3 else None, layer=layer)


def build(s):
    s.room(-7.5, -5.6, 5.6, 4.6, 2.85, wall="painted_plaster_wall", floor="dirty_carpet", wall_tint="#a9aeb0", floor_tint="#7f858a", ceil=s.plain("ocl", "#b9bab6", .9), holes={"e": [(1.0, 4.4, .95, 2.35), (5.2, 8.6, .95, 2.35)]}, skirting="#5d6164"); [window(s, a, b, .95, 2.35, 5.6, "#9a9c9c", 2, .12, axis="y") for a, b in ((.2, 3.6), (-4.0, -.6))]
    [blinds(s, a, b, .95, 2.35, 5.50, down=.55, tilt=30, col="#b4b6b4", axis="y") for a, b in ((.2, 3.6), (-4.0, -.6))]; o = s.box(7.0, -6, 0, 7.02, 6, 4, None); s.glow(o, "day", "#c3ccd6", 1.6)
    desk(s, 0, 0, 0, "desk", 1, "main")
    for i, (x, y, rz) in enumerate(((-1.9, 0, 0), (-3.8, 0, 0), (1.9, 0, 0), (0, 1.82, 180), (-1.9, 1.82, 180), (1.9, 1.82, 180), (0, -3.6, 0), (-1.9, -3.6, 0), (1.9, -3.6, 0), (-3.8, -3.6, 0), (-3.8, 1.82, 180))):
        desk(s, x, y, rz, "row1" if y == 0 else "row2" if y > 0 else "row3", i + 2)
    for i, (x, y, rz) in enumerate(((-1.85, -.62, 14), (1.95, -.55, -10), (-3.7, -.7, 30), (0, 2.42, 170), (1.9, 2.45, 195), (-1.9, -4.2, 8), (1.9, -4.15, -16))):
        chair(s, x, y, rz + 180, layer="row1" if -1 < y < 0 else "row2" if y > 0 else "row3")
    for x in (-5.4, -2.6, .2, 3.0):
        for y in (-3.6, -.6, 2.6):
            o = s.box(x - .58, y - .29, 2.835, x + .58, y + .29, 2.848, None); s.glow(o, "panels", "#e4ecf4", 5.0); s.lamp("panels", (x, y, 2.82), 26, "#dfe9f4", size=(1.15, .56), kind="AREA", to=(x, y, 0))
    s.put("wall_clock", .55, 4.57, 2.15, rz=0, h=.36); s.box(-4.4, 4.52, 0, -2.6, 4.6, 0, None) if False else [s.put("drawer_cabinet", x, 4.3, 0, rz=0, h=1.25) for x in (-3.4, -2.8, 2.8)]; s.put("potted_plant_04", 4.9, 4.0, 0, rz=30, h=1.35); s.put("cardboard_box_01", -6.6, 4.1, 0, rz=12, h=.34); doorway(s, -7.44, -3.0, 1.0, 2.1, "y", "#5b6064"); s.box(-7.49, -3.5, 0, -7.45, -2.5, 2.1, s.plain("odoor", "#6d5a48", .5)); s.put("korean_fire_extinguisher_01", -7.2, -1.9, 0, rz=90, h=.5)
    s.lamp("day", (5.4, 1.9, 1.7), 90, "#cdd8e4", size=(3.2, 1.3), kind="AREA", to=(0, 1.9, .7)); s.lamp("day", (5.4, -2.3, 1.7), 90, "#cdd8e4", size=(3.2, 1.3), kind="AREA", to=(0, -2.3, .7))
    # ------------------------------------------------ the registry: a narrow room, filing cabinets, a desk with a counter window
    X = RX; W = s.pbr("painted_plaster_wall", 2.0, "#9a9c84", key="regw"); lam = s.pbr("laminate_floor_02", 2.0, "#8a7a68", key="regf"); s.box(X - 2.6, -2.7, -.1, X + 2.6, 2.9, 0, lam); s.box(X - 2.6, -2.7, 2.6, X + 2.6, 2.9, 2.7, s.plain("rcl", "#b0aea2", .9)); s.wall((X + 2.4, 2.7), (X - 2.4, 2.7), 2.6, W); s.wall((X - 2.4, 2.7), (X - 2.4, -2.5), 2.6, W); s.wall((X - 2.4, -2.5), (X + 2.4, -2.5), 2.6, W, holes=[(1.0, 1.95, 0, 2.08)]); s.wall((X + 2.4, -2.5), (X + 2.4, 2.7), 2.6, W, holes=[(2.0, 4.2, .95, 2.15)])
    doorway(s, X - .925, -2.56, .95, 2.08, "x", "#5d4a38"); s.box(X - 1.40, -2.63, 0, X - .45, -2.58, 2.08, s.pbr("oak_veneer_01", 1.2, "#8a6242", key="rdoor")); gl = s.box(X - 1.20, -2.575, 1.15, X - .65, -2.565, 1.95, None); s.glow(gl, "tube", "#c9d2cc", .6); s.box(X - 1.40 + .82, -2.56, .98, X - .52, -2.50, 1.04, s.plain("knobm", "#b8a066", .3, .9), bevel=.015)
    window(s, -.5, 1.7, .95, 2.15, X + 2.4, "#8b8878", 1, .12, axis="y"); blinds(s, -.5, 1.7, .95, 2.15, X + 2.34, down=.95, tilt=38, col="#c0bba8", axis="y"); o = s.box(X + 3.2, -2, 0, X + 3.22, 3, 3.4, None); s.glow(o, "blind", "#e2dcc4", 2.0); s.lamp("blind", (X + 4.6, .9, 3.3), 520, "#ffe6bc", size=.10, kind="SPOT", to=(X - .4, .3, .7), angle=44)
    wd = s.pbr("oak_veneer_01", 1.4, "#9a7048", key="rdesk"); s.box(X - .95, .42, .72, X + 1.05, 1.12, .76, wd, "rdesk", .008); s.box(X - .93, .46, 0, X + 1.03, .50, .72, wd, "rdesk"); [s.box(X + a, .46, 0, X + b, 1.08, .72, wd, "rdesk") for a, b in ((-.93, -.50), (.62, 1.03))]
    screen(s, "reg", X + .62, .84, .76, .46, .29, 196, "rlamp", "#bcd0c4", .8, "rdesk"); keyboard(s, X + .10, .92, .76, 180, "#c9c2ae", "rdesk"); table_lamp(s, X - .70, .84, .76, "rlamp", 8, "#ffd08a", "rdesk", .38, "#3b6a4e", .12); [slab(s, (.24, .32, .035), (X - .32, .70, .76 + i * .036), 4 - i * 5, s.plain("fold%d" % (i % 3), ("#b99a62", "#a8895a", "#c4ab78")[i % 3], .85), "rdesk", .003) for i in range(4)]
    for i in range(5):
        for j in range(4):
            x = X - 2.05 + i * .52; s.box(x - .24, 2.12, .04 + j * .40, x + .24, 2.66, .42 + j * .40, s.plain("cabg", "#6f776c", .4, .35), bevel=.006); s.box(x - .08, 2.095, .26 + j * .40, x + .08, 2.12, .285 + j * .40, s.plain("chr", "#b8bcc0", .2, .9)); s.box(x - .06, 2.112, .32 + j * .40, x + .06, 2.119, .37 + j * .40, s.plain("lab", "#e2dcc8", .9))
    for i in range(7):
        slab(s, (.36, .30, .12), (X - 2.0 + i * .33, 2.42, 1.63), 90, s.plain("fold%d" % (i % 3), ("#b99a62", "#a8895a", "#c4ab78")[i % 3], .85), bevel=.004)
    [s.put("cardboard_box_01", X + 1.5, 2.3, z, rz=a, h=.34) for z, a in ((0, 8), (.34, -6), (.68, 12))]; s.put("wall_clock", X + 1.2, 2.66, 1.95, rz=0, h=.32); s.put("potted_plant_02", X + 1.9, 2.3, 0, rz=0, h=.5); o = s.box(X - .7, .2, 2.56, X + .7, .32, 2.60, None); s.glow(o, "tube", "#e8f2e4", 8); s.lamp("tube", (X, .26, 2.55), 62, "#e6f0e0", size=(1.4, .12), kind="AREA", to=(X, .26, 0))
    s.world("#8a94a0", .15, "day")
