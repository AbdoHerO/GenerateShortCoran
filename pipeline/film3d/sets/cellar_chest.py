"""The wide old cellar under the house (film k05): brick piers, beams, a stair that comes down in the south-east, a small table with one hanging lamp in the middle, shelves, barrels, forgotten furniture, the place of the iron chest in the far north-west corner, a dark corner in the north-east, a small high window.
The lamp's shade and bulb, the chest, its cloth, the books, the rocking chair and all that trembles are Things (props_k05). Light groups: bulb (the hanging lamp), stair (the open door above), cold (the small window at night), day (the same window by day), hand (a lamp somebody holds near the chest)."""
from kit import *
from kit_k04 import lathe, pipes

EXPOSURE, FLOOR = 1.55, 0.0
X0, X1, Y0, Y1, H = -4.4, 4.4, -3.4, 3.6, 2.62
HOOK = (-.35, 1.02, 2.46)                                           # where the lamp hangs; its bulb is .70 m lower
TABLE, TOP, SEAT = (-.35, 1.10), .74, (-.35, .42)                       # the table (1.15 x .62) and the sitter's place (he looks to +y)
CHEST, CHEST_RZ = (-3.18, 2.62), 38                                     # the middle of the chest, turned towards the room
ROCK, ROCK_RZ = (3.05, 2.55), -48                                      # the rocking chair in the dark corner
SHOTS = {
    "foot": ((3.62, -2.42, 1.62), (-1.75, 2.10, .72), 54, 1.25),       # from the foot of the stair over the whole cellar
    "chest": ((-1.28, .98, 1.56), (-3.30, 2.86, .42), 46, 1.25),       # over a shoulder on the chest
    "side": ((-3.92, .72, 1.02), (-2.30, 2.95, .74), 50, 1.25),        # beside the chest: who opens it, against the lamp
    "read": ((1.02, -.38, 1.30), (-.62, 1.30, .88), 42, 1.28),          # close at the reading place
    "corner": ((-1.62, -.60, 1.52), (3.10, 2.72, .92), 50, 1.28),        # past the table into the dark corner
    "back": ((-2.72, 2.72, 1.42), (2.30, -1.75, 1.10), 54, 1.25),       # from the chest back to the table and the stair
}
PROBES = [(x, y) for x in (-3.3, -1.9, -.35, 1.3, 2.9) for y in (-2.0, -.4, .9, 2.4)] + [(-2.7, 1.9), (-2.35, 2.3), (3.4, -2.6), (-.35, .45)]


def pier(s, x, y, m, w=.52):
    s.box(x - w / 2, y - w / 2, 0, x + w / 2, y + w / 2, H, m, bevel=.012); s.box(x - w / 2 - .05, y - w / 2 - .05, 0, x + w / 2 + .05, y + w / 2 + .05, .14, m, bevel=.02); s.box(x - w / 2 - .06, y - w / 2 - .06, H - .30, x + w / 2 + .06, y + w / 2 + .06, H - .16, m, bevel=.02)


def build(s):
    r = np.random.default_rng(5); brick = s.pbr("brick_wall_10", 1.7, "#a3897a", key="cbrick", bump=.9); pl = s.pbr("medieval_wall_01", 2.4, "#a39a88", key="cplaster", bump=.9); fl = s.pbr("concrete_floor_painted", 2.6, "#7d7468", key="cfloor", rough=.34, bump=.5); wood = s.pbr("weathered_brown_planks", 1.4, "#6a4a32", key="beam5"); iron = s.plain("ciron", "#2a2622", .45, .6)
    s.box(X0 - .1, Y0 - .1, -.12, X1 + .1, Y1 + .1, 0, fl); T = .22
    s.box(X0 - T, Y0 - T, 0, X0, Y1 + T, H + .1, pl); s.box(X1, Y0 - T, 0, X1 + T, Y1 + T, H + .1, brick)
    # north wall with the small window high up; south wall with the opening of the stair
    wx0, wx1, wz0, wz1 = -1.75, -1.0, 1.92, 2.34; [s.box(*q, brick) for q in ((X0, Y1, 0, wx0, Y1 + .34, H + .1), (wx1, Y1, 0, X1, Y1 + .34, H + .1), (wx0, Y1, 0, wx1, Y1 + .34, wz0), (wx0, Y1, wz1, wx1, Y1 + .34, H + .1))]; o = s.box(wx0, Y1 + .30, wz0, wx1, Y1 + .315, wz1, None); s.glow(o, "cold", "#7fa4d8", 1.5); o2 = s.box(wx0, Y1 + .318, wz0, wx1, Y1 + .33, wz1, None); s.glow(o2, "day", "#e8e4d6", 1.0); [s.box(wx0 + q, Y1 + .20, wz0, wx0 + q + .018, Y1 + .218, wz1, iron) for q in (.14, .30, .46, .60)]
    s.lamp("cold", ((wx0 + wx1) / 2, Y1 + .10, 2.16), 38, "#8fb2ec", size=(.6, .34), kind="AREA", to=(-1.9, .4, .2)); s.lamp("day", ((wx0 + wx1) / 2, Y1 + .10, 2.16), 60, "#dfe4ea", size=(.6, .34), kind="AREA", to=(-1.6, .2, .2))
    sx0, sx1 = 2.62, 4.02; s.box(X0, Y0 - T, 0, sx0, Y0, H + .1, pl); s.box(sx1, Y0 - T, 0, X1, Y0, H + .1, pl); s.box(sx0, Y0 - T, 2.30, sx1, Y0, H + .1, pl); s.box(sx0 - .12, Y0 - .03, 2.18, sx1 + .12, Y0 + .05, 2.34, wood, bevel=.01); [s.box(x - .06, Y0 - .03, 0, x + .06, Y0 + .05, 2.18, wood, bevel=.01) for x in (sx0 - .06, sx1 + .06)]
    st = s.pbr("rough_concrete", 1.6, "#a29a8c", key="cstep", rough=.5)
    for i in range(13):
        y = Y0 - .02 - i * .27; s.box(sx0, y - .30, 0, sx1, y, .19 * (i + 1), st, bevel=.014)
    s.box(sx0 - .2, Y0 - 3.7, 0, sx0, Y0 - T, 5.0, pl); s.box(sx1, Y0 - 3.7, 0, sx1 + .2, Y0 - T, 5.0, brick); s.box(sx0, Y0 - 3.9, 2.4, sx1, Y0 - 3.7, 5.0, s.plain("above", "#8a7a5c", .9)); s.mesh("slope", [(sx0, Y0 - T, 2.34), (sx1, Y0 - T, 2.34), (sx1, Y0 - 3.8, 4.9), (sx0, Y0 - 3.8, 4.9)], [(3, 2, 1, 0)], pl); s.lamp("stair", (3.32, Y0 - 3.2, 4.4), 210, "#ffce92", size=.35); pipes(s, [(np.array([(sx1 - .07, Y0 + .02, .92), (sx1 - .07, Y0 - 3.4, 3.35)]), np.full(2, .02))], iron, n=10)
    # piers, beams, boards
    [pier(s, x, y, brick) for x, y in ((1.42, 2.02), (1.42, -3.14), (-2.35, -1.35))]; b = s.pbr("dark_wooden_planks", 1.8, "#4b3626", key="boards5"); s.box(X0 - .1, Y0 - .1, H + .02, X1 + .1, Y1 + .1, H + .10, b)
    for i, y in enumerate(np.linspace(Y0 + .35, Y1 - .35, 9)):
        o = s.box(X0, y - .055, H - .12, X1, y + .055, H + .03, wood, bevel=.01); o.rotation_euler = (0, rad(float(r.uniform(-.12, .12))), 0)
    s.box(1.42 - .14, Y0, H - .28, 1.42 + .14, Y1, H - .10, wood, bevel=.012); s.box(-2.35 - .13, Y0, H - .27, -2.35 + .13, -.9, H - .11, wood, bevel=.012)
    # the lamp's light (its shade is a Thing), the hook, the cable along the beam
    s.box(HOOK[0] - .02, HOOK[1] - .02, HOOK[2], HOOK[0] + .02, HOOK[1] + .02, H + .02, iron, bevel=.006); pipes(s, [(np.array([(HOOK[0], HOOK[1], HOOK[2] + .02), (HOOK[0] + .02, HOOK[1] + .06, H - .02), (1.40, HOOK[1] + .10, H - .02), (3.0, Y0 + .4, H - .02), (3.0, Y0 + .03, 2.44)]), np.full(5, .006))], iron, n=6); s.lamp("bulb", (HOOK[0], HOOK[1], HOOK[2] - .74), 62, "#ffb86a", size=.045)
    s.lamp("hand", (CHEST[0] + 1.05, CHEST[1] - .55, .95), 14, "#ffb060", size=.06)
    # the table where he reads, a rag rug below it
    w = s.pbr("rough_wood", 1.1, "#7c5638", key="ctable", bump=.7); x, y = TABLE; slab(s, (1.15, .62, .04), (x, y, TOP - .04), 0, w, bevel=.006); slab(s, (1.03, .50, .09), (x, y, TOP - .13), 0, w, bevel=.004); [slab(s, (.06, .06, TOP - .04), (x + a * .51, y + q * .25, 0), 0, w, bevel=.006) for a in (-1, 1) for q in (-1, 1)]
    from kit_k03 import rug
    rug(s, -.32, .62, 1.75, 2.2, 6, seed=33, ground=(92, 34, 30))
    # west wall: a shelf with jars, a heap of forgotten things
    s.put("steel_frame_shelves_01", X0 + .32, -.12, 0, rz=90, h=1.85); s.put("vintage_suitcase", X0 + .46, -1.38, 0, rz=82, h=.44); s.put("cardboard_box_01", X0 + .50, -2.05, 0, rz=12, h=.44); s.put("cardboard_box_01", X0 + .48, -2.02, .44, rz=-18, h=.34); s.put("wicker_basket_01", X0 + 1.10, -2.35, 0, h=.32); s.put("wooden_ladder", X0 + .30, -2.95, 0, rz=88, tilt=(0, 0), h=2.1); s.put("brass_pot_01", X0 + .34, -.42, 1.86, h=.26); s.put("jug_01", X0 + .34, .12, 1.86, h=.28)
    # north wall, right of the chest: old wardrobe, barrels, crates, a rolled carpet
    s.put("wine_barrel_01", -.95, 3.05, 0, h=.92); s.put("wine_barrel_01", -.12, 3.10, 0, rz=70, h=.92); s.put("wooden_barrels_01", .78, 3.02, 0, rz=30, h=.95) if False else None; s.put("wooden_crate_01", .72, 3.08, 0, rz=8, h=.46); s.put("wooden_crate_02", .74, 3.06, .46, rz=-12, h=.32); s.put("vintage_oil_lamp", -.12, 3.02, .92, h=.36); s.put("wooden_bucket_02", -1.62, 3.18, 0, h=.32)
    # the dark corner in the north-east
    s.put("vintage_grandfather_clock_01", 3.95, 1.10, 0, rz=-90, h=2.02); s.put("ornate_mirror_01", 2.30, 3.42, .02, rz=0, tilt=(-7, 0), h=1.25) if False else None; s.put("old_bed_frame", 2.55, 3.38, .02, rz=0, tilt=(-14, 0), h=.95) if False else None; s.put("drawer_cabinet", 4.05, 2.95, 0, rz=-90, h=.86); s.put("wooden_candlestick", 4.02, 2.72, .86, h=.26); s.put("ceramic_vase_02", 4.05, 3.14, .86, h=.30)
    # the east wall and the foot of the stair
    s.put("steel_frame_shelves_01", X1 - .34, -.35, 0, rz=-90, h=1.85); s.put("can_rusted", X1 - .34, -.75, 1.86, h=.13); s.put("oil_tin", X1 - .36, .05, 1.86, h=.26); s.put("wine_barrel_01", 3.88, .62, 0, rz=30, h=.92) if False else None; s.put("metal_jerrycan_green", 3.98, -1.55, 0, rz=70, h=.42); s.put("plastic_broom", 2.36, -3.22, 0, rz=8, tilt=(-7, 0), h=1.35); s.put("wooden_crate_02", .95, -3.0, 0, rz=22, h=.36); s.put("Television_01", -.9, -2.95, 0, rz=196, h=.52); s.put("folding_wooden_stool", .35, -2.95, 0, rz=30, h=.44); s.put("wooden_crate_01", -1.75, -3.0, 0, rz=-6, h=.44); s.put("vintage_wooden_drawer_01", -1.72, -2.98, .44, rz=186, h=.2) if False else None
    # pipes, cobweb-thin cables, damp, a puddle
    cu = s.plain("cpipe", "#6b4a34", .45, .5); pipes(s, [(np.array([(X0 + .10, Y0, 2.30), (X0 + .10, Y1 - .12, 2.30), (-2.2, Y1 - .12, 2.30)]), np.full(3, .036)), (np.array([(X1 - .12, Y0, 2.24), (X1 - .12, Y1, 2.24)]), np.full(2, .05))], cu, n=12); lathe(s, [(0, .004), (.52, .003), (.60, 0)], (2.55, -.35, 0), s.plain("puddle", "#1a1712", .03), "back", 30, sx=1.2, sy=.7, rz=24)
    for q in ((X0 + .004, 2.0, .9, .9, "x"), (X0 + .004, -.6, 1.5, 1.2, "x")):
        n = 24; a = np.linspace(0, 2 * np.pi, n + 1)[:-1]; R = 1 + .16 * np.sin(a * 3 + q[1]) + .10 * np.sin(a * 7); s.mesh("damp", [(q[0], q[1] + .5 * q[3] * k * math.cos(t), q[2] + .5 * q[3] * k * math.sin(t)) for t, k in zip(a, R)], [tuple(range(n))], s.plain("damp", "#544b3e", .5))
    # the weak blue of the night that lets one read the walls and the dark corner
    for q, to_, w, z in (((.2, -.9, 2.42), (-3.7, 1.3, .9), 9, 1.5), ((.6, .3, 2.42), (3.5, 2.7, .7), 9, 1.5), ((4.0, 1.25, 2.15), (3.0, 2.55, .35), 8, .30)):
        s.lamp("cold", q, w, "#6f93dd", size=z, kind="AREA", to=to_)
    s.world("#0a0d14", .10, "cold")
