"""The small reception of an old hotel (film k07: he leaves an envelope with the man at the desk; a second hotel is the same place seen from the other side in another light): counter with a bell, key rack, a lamp, a glass door with neon outside.
The clerk stands or sits at CLERK behind the counter and looks towards -y; the guest stands at GUEST. Light groups: ceil, lamp (on the counter), rack (over the keys), neon (outside), day (outside, by day), moon."""
from kit_k07 import *

EXPOSURE, FLOOR = 2.5, 0.0
CLERK, GUEST, TOP = (.35, 1.75), (.30, -.05), 1.08                  # the counter: x -1.4 .. 2.0, y .55 .. 1.15, its top 1.08 m high; the bell at (-.35, .80)
SHOTS = {
    "counter": ((-1.45, -1.55, 1.58), (.75, 1.75, 1.22), 40, 1.25), # over the guest: the clerk, the keys
    "guest": ((1.75, 2.35, 1.60), (-.10, -.75, 1.22), 40, 1.25),    # from behind the counter: the guest, the glass door
    "hand": ((-.85, -.30, 1.62), (.35, .92, 1.08), 34, 1.25),       # the counter top: envelope, money, bell
    "wide": ((-2.7, -3.1, 1.70), (.9, 1.6, 1.10), 48, 1.25),        # the whole small hall
}
PROBES = [(x, y) for x in (-2, -.6, .5, 1.7) for y in (-2.4, -.9, 0, 1.75)]


def build(s):
    s.room(-3.2, -3.4, 2.8, 2.6, 2.75, wall="k06_stripe2" if False else "painted_plaster_wall", floor="terrazzo_tiles", wall_tint="#8f9a80", floor_tint="#b8a890", ceil=s.plain("lceil", "#b8b0a0", .9), holes={"s": [(1.2, 3.2, 0, 2.25)], "e": [(3.7, 4.7, 0, 2.1)]}, skirting="#4a3524"); wd = s.pbr("dark_wooden_planks", 1.2, "#9a6f4c", key="cwood"); wp = s.pbr("oak_veneer_01", 1.2, "#7a4f34", key="cpan"); br = s.plain("brass", "#c69a4a", .28, .9); ir = s.plain("k7blk", "#131416", .5)
    s.box(-3.2, 2.58, 0, 2.8, 2.6, 1.15, wp); s.box(-3.2, 2.54, 1.15, 2.8, 2.6, 1.21, wd)
    # the counter
    s.box(-1.35, .62, 0, 1.95, 1.10, 1.02, wp, "counter"); s.box(-1.45, .52, 1.02, 2.05, 1.18, TOP, wd, "counter", .012); [s.box(-1.25 + i * .80, .595, .16, -.55 + i * .80, .625, .90, wd, "counter", .01) for i in range(4)]; s.box(-1.40, .58, 0, 2.0, .62, .10, ir, "counter")
    lathe(s, [(0, 0), (.055, 0), (.055, .010), (.012, .012), (.012, .02), (.05, .022), (.045, .045), (.02, .058), (0, .06)], (-.35, .80, TOP), br, "counter"); s.box(.85, .72, TOP, 1.25, 1.02, TOP + .022, s.plain("regi", "#5a2a22", .7), "counter", .004); s.box(.87, .735, TOP + .022, 1.23, 1.005, TOP + .028, s.plain("regp", "#e8e0cc", .9), "counter")
    table_lamp(s, 1.62, .84, TOP, "lamp", 22, "#ffbe7a", "counter", .46, "#2f6a4c", .14, 1.3); s.put("potted_plant_02", -1.12, .84, TOP, rz=20, h=.36, layer="counter"); s.put("CashRegister_01", -.88 + .0 - .0, 2.05 + .0, 0.0, rz=0, h=.0001) if False else None
    # the key rack
    s.box(-.85, 2.53, 1.38, 1.55, 2.60, 2.36, wd, "back", .01); r = np.random.default_rng(3)
    for j in range(4):
        for i in range(10):
            x, z = -.73 + i * .24, 2.12 - j * .22; s.box(x - .095, 2.505, z - .10, x + .095, 2.535, z + .10, s.plain("pig", "#20160f", .9)); s.box(x - .10, 2.49, z - .105, x + .10, 2.535, z - .095, wd)
            if r.random() < .72:
                slab(s, (.02, .012, .02), (x, 2.485, z + .05), 0, br); slab(s, (.035, .008, .085), (x, 2.48, z - .04), 0, br if r.random() < .5 else s.plain("tag", "#8a2f2a", .5), bevel=.003)
            elif r.random() < .5:
                slab(s, (.13, .01, .09), (x, 2.495, z - .09), 0, s.plain("mailp", "#e6dfce", .9), tilt=(-8, 0))
    s.lamp("rack", (.35, 2.15, 2.62), 30, "#ffd09a", size=(2.0, .1), kind="AREA", to=(.35, 2.6, 1.6)); s.box(-.7, 2.05, 2.60, 1.4, 2.15, 2.66, wd); s.put("wall_clock", 2.15, 2.56, 1.95, rz=0); s.put("vintage_wooden_drawer_01", -2.2, 2.28, 0, rz=0, h=.85); s.put("boombox", -2.2, 2.3, .85, rz=12, h=.26); s.put("fancy_picture_frame_01", -2.3, 2.57, 1.55, rz=0, h=.55)
    # the hall: a sofa chair, a plant, a floor mat, the glass door
    s.put("modern_arm_chair_01", -2.55, -.55, 0, rz=80, h=.80); s.put("potted_plant_04", -2.75, .55, 0, rz=30, h=1.05); s.put("small_wooden_table_01", -2.6, -1.75, 0, rz=0, h=.48); s.box(-.95, -3.2, .0, 1.15, -1.9, .008, s.pbr("dirty_carpet", 1.2, "#6a4038", key="mat")); s.put("vintage_suitcase", 2.35, 1.9, 0, rz=70, h=.44)
    fr = s.plain("wframe#8a7a62", "#8a7a62", .45, .3); x0, x1 = -.4, 1.6       # the door: x = 2.8 - 3.2 .. 2.8 - 1.2
    for a, b in ((x0, x0 + .06), (x1 - .06, x1), (.56, .60), (.60, .64)):
        s.box(a, -3.50, 0, b, -3.42, 2.25, fr)
    for z in (0, 1.0, 2.19):
        s.box(x0, -3.50, z, x1, -3.42, z + (.06 if z != 1.0 else .04), fr)
    s.box(x0, -3.465, 0, x1, -3.46, 2.25, s.glass()); n0 = len(s.layers["back"])
    s.box(-14, -40, -.12, 14, -3.6, -.02, wet(s)); block(s, -13, 14, -22, 8, "#5d5a60", rows=0); [s.glow(s.box(x, -12.98, 1.0, x + 1.3, -12.96, 2.5, None), "win", c, 1.2) if g else s.box(x, -12.98, 1.0, x + 1.3, -12.96, 2.5, s.plain("panedark", "#0a0e14", .12)) for x, c, g in ((-6, "#ffc27c", 1), (-3.2, "#ffc27c", 0), (-.4, "#cfe0ff", 1), (2.4, "#ffc27c", 1), (5.2, "#ffc27c", 0))]
    neon(s, [(-1.6, -12.8, 3.4), (3.0, -12.8, 3.4), (2.5, -12.8, 3.9)], "neon", "#ff3a5a", 10, .04); neon(s, [(3.0, -12.8, 3.4), (2.5, -12.8, 2.9)], "neon", "#ff3a5a", 10, .04); neon(s, arc(-3.4, 3.4, .7, 0, 360, -12.8), "neon", "#48d6ff", 10, .04); car(s, 2.6, -8.6, -.02, 80, "#7a4a30", "back"); street_lamp(s, -3.4, -9.8, 20, 6.0, "win", 260)
    s.layers["street"] = s.layers["back"][n0:]; del s.layers["back"][n0:]
    s.lamp("neon", (.6, -5.6, 2.4), 130, "#ff4a66", size=(2.6, 1.8), kind="AREA", to=(.4, 0, .6)); s.lamp("day", (.6, -4.2, 1.7), 230, "#cfe0f4", size=(2.0, 2.2), kind="AREA", to=(.4, 0, .8))
    lathe(s, [(0, 0), (.16, 0), (.20, .05), (.12, .10), (0, .11)], (.2, -.9, 2.62), s.plain("bowl", "#d8cdb4", .5)); o = lathe(s, [(0, 0), (.15, 0), (0, .01)], (.2, -.9, 2.61), None); s.glow(o, "ceil", "#ffe0b0", 8); s.lamp("ceil", (.2, -.9, 2.52), 60, "#ffd6a2", size=.18); s.lamp("ceil", (.4, 1.6, 2.6), 24, "#ffd6a2", size=.2)
    # east door hole: a dark corridor
    s.box(2.95, -.2, 0, 5.0, 1.6, 2.7, s.plain("corr", "#3a3630", .9)) if False else [s.box(3.0, -2.3, 0, 5.2, -2.25, 2.4, s.pbr("painted_plaster_wall", 2.0, "#7d8470", key="cor")), s.box(3.0, -.95, 0, 5.2, -.90, 2.4, s.pbr("painted_plaster_wall", 2.0, "#7d8470", key="cor")), s.box(5.2, -2.3, 0, 5.25, -.9, 2.4, s.pbr("painted_plaster_wall", 2.0, "#7d8470", key="cor")), s.box(2.9, -2.3, -.05, 5.2, -.9, 0, wd), s.box(2.9, -2.3, 2.4, 5.2, -.9, 2.45, wd)]
    s.world("#0f1830", .35, "moon", seen=.4)
