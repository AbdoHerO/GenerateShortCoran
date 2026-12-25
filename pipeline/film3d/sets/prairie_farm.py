"""A lonely wooden farmhouse in the flat country of Indiana, about 1900: two floors, a veranda, a kitchen wing with a lit window one can look into, a barn, a pump, a fenced piece of ploughed ground, bare trees, the way to the road. Night, storm, dusk, day, fire (film k06).
Light groups: sky (grey clouds: colour it blue for the night), moon, sun (low and warm), flash (lightning), window (the kitchen lamp), upper (one lit window upstairs), rest (all other windows), porch (lantern at the door), fire (light of a fire on the ground and the trees).
The kitchen behind the window: floor at .40, people stand at (5.0 .. 6.6, 2.4 .. 3.6) with lift=.40."""
from kit_k06 import *

EXPOSURE, FLOOR, CENTRE, RADIUS = 1.7, 0.0, (0.0, -2.0, 1.5), 17.0
SHOTS = {
    "road": ((-6.4, -21.5, 1.75), (.3, 1.0, 3.3), 37, 1.22),
    "porch": ((3.3, -7.2, 1.62), (-.95, -.2, 1.75), 39, 1.22),
    "window": ((4.35, -1.75, 1.62), (5.75, 1.9, 1.78), 40, 1.22),
    "yard": ((4.9, -7.4, 1.7), (-10.5, 5.6, 2.3), 38, 1.22),
    "pen": ((9.6, -11.6, 2.0), (18.6, 6.0, 1.0), 38, 1.22),
}
PROBES = [(float(ROAD(y)) + d, y) for y in (-17, -13, -9, -5.5) for d in (-.5, .6)] + [(-.5, -1.2, 1.7), (1.6, -1.2, 1.7), (-3.2, -1.2, 1.7), (3.6, -4.2), (5.6, .2), (5.7, 2.9, 1.7), (-5.5, -2.5), (-8.0, 6.0), (-8.6, 10.5), (12.0, -7.5), (16, -2), (17, 4), (22, 2), (11, 12)]


def build(s):
    farm_land(s, clear=[(q[0][0], q[0][1], 2.2) for q in SHOTS.values()] + [(11.0, -9.0, 2.5)]); x0, y0, x1, y1 = HOUSE; Z = .45
    mat, tr = s.pbr("weathered_planks", 1.5, "#d6d0c0", key="board", bump=.25, gain=2.1), s.pbr("weathered_planks", 1.2, "#8e8a80", key="trimw", bump=.3); st = s.pbr("medieval_wall_01", 1.4, "#8d877c", key="base"); s.box(x0 + .02, y0 + .02, -.4, x1 - .02, y1 - .02, Z + .02, st, "house"); s.box(WING[0], WING[1] + .02, -.4, WING[2] - .02, WING[3] - .02, .42, st, "house")
    gable_house(s, x0, y0, x1, y1, Z, 5.55, 3.3, mat, tr, "y", layer="house", seed=3); wx0, wy0, wx1, wy1 = WING; H = [(1.45, 2.75, 1.32, 2.62)]; gable_house(s, wx0, wy0, wx1, wy1, .40, 2.75, 1.7, mat, tr, "x", .3, holes={"s": H}, layer="house", seed=8); chimney(s, 1.55, 2.7, 6.8, 11.0, "house", .7); chimney(s, 6.6, 5.2, 3.4, 5.9, "house", .5)
    F, B = ((x1, y0), (x0, y0)), ((x0, y0), (x0, y1)); at = lambda xc, w=.95: x1 - xc - w / 2   # noqa: E731
    E = ((x1, y1), (x1, y0)) if False else None  # noqa: F841
    for xc, zz, h, g in ((-3.0, 1.15, 1.6, None), (1.95, 1.15, 1.6, "rest"), (-2.75, 4.05, 1.5, "upper"), (-.40, 4.05, 1.5, None), (1.95, 4.05, 1.5, "rest"), (-.40, 6.75, 1.0, None)):
        sash(s, *F, at(xc, .95 if zz < 6 else .7), zz, .95 if zz < 6 else .7, h, g, "#ffbf78", 1.7 if g != "upper" else 2.2, trim="#d6d1c4", layer="house", seed=int(xc * 9 + zz * 7) % 97)
    for a, zz, g in ((1.2, 1.15, None), (4.9, 1.15, None), (1.2, 4.05, None), (4.9, 4.05, "rest")):          # west side (seen from the yard)
        sash(s, (x0, y0), (x0, y1), a, zz, .95, 1.55, g, "#ffbf78", 1.7, trim="#d6d1c4", layer="house", seed=int(a * 9 + zz * 3))
    panel_door(s, -.92, -.03, Z, 1.0, 2.1, 0, "#4b3a2c", "house", ("rest", "#ffbf78", 1.2)); [slab(s, (.13, .07, 2.22), (x, -.02, Z), 0, tr, "house", .006) for x in (-1.0, .16)]; slab(s, (1.36, .08, .16), (-.42, -.02, Z + 2.16), 0, tr, "house", .006)
    # veranda
    pm = s.pbr("weathered_planks", 1.1, "#d6d1c4", key="porchw", bump=.25); vy = -2.35; plank_floor(s, x0 - .1, vy, x1 + .1, y0 - .02, Z, s.pbr("weathered_planks", 1.2, "#8d8374", key="porchf", bump=.5), "house"); s.box(x0 - .08, vy + .02, -.3, x1 + .08, vy + .06, Z - .04, tr, "house"); zt = 3.05
    for x in (x0 + .05, -1.62, .82, x1 - .05):
        post(s, x, vy + .14, Z, zt, pm, "house")
    s.box(x0 - .1, vy + .05, zt - .02, x1 + .1, vy + .23, zt + .20, pm, "house", .01); shingles(s, (x0 - .3, vy - .22, zt + .16), (x1 - x0 + .6, 0, 0), (0, -vy + .22, .72), layer="house", seed=12); s.box(x0 - .1, vy + .1, zt + .14, x1 + .1, y0, zt + .17, tr, "house")
    for a, b in ((x0 + .12, -1.68), (.88, x1 - .12)):
        rail(s, (a, vy + .14), (b, vy + .14), Z, pm, "house")
    for x in (x0 + .05, x1 - .05):
        rail(s, (x, vy + .2), (x, y0 - .05), Z, pm, "house")
    for i in range(3):
        s.box(-1.5, vy - .30 * (i + 1), -.3, .7, vy - .30 * i, Z - .15 * (i + 1) + .02, pm, "house", .008)
    s.put("Rockingchair_01", 2.3, -1.0, Z, rz=-28, h=1.02, layer="house")
    # the lantern at the door
    lx, ly, lz = .55, -1.25, 2.38; L = s.put("wooden_lantern_01", lx, ly, lz - .16, h=.34, layer="house"); [setattr(q, "visible_shadow", False) for q in L]; pipes(s, [(np.array([(lx, ly, lz + .17), (lx, ly, zt + .2)]), np.full(2, .006))], s.plain("ironh", "#1d1d1f", .45, .6), "house"); o = lathe(s, [(.001, 0), (.022, .02), (.02, .06), (.001, .10)], (lx, ly, lz - .07), None, "house", 12); s.glow(o, "porch", "#ffcf92", 30); s.lamp("porch", (lx, ly - .02, lz + .02), 60, "#ffb469", size=.07)
    # the kitchen behind its window (a layer of its own: the window frame and the curtains keep clean edges when the camera moves)
    n0 = len(s.layers["house"])
    wp = wallpaper(s, "sprig", size=1.1); s.box(wx0 + .05, wy0 + .16, .30, wx1 - .05, wy1 - .15, .40, s.pbr("wood_planks", 1.3, "#7a5c40", key="wfl"), "house"); s.wall((wx0 + .1, 4.6), (wx1 - .1, 4.6), 3.2, wp, layer="house", z0=.4); s.wall((wx1 - .15, 4.6), (wx1 - .15, wy0 + .15), 3.2, wp, layer="house", z0=.4); s.wall((wx0 + .16, wy0 + .15), (wx0 + .16, 4.6), 3.2, wp, layer="house", z0=.4); s.box(wx0, wy0 + .1, 2.95, wx1, 4.7, 3.0, s.plain("ceil", "#cfcac0", .9), "house"); s.layers["inside"] = s.layers["house"][n0:]; del s.layers["house"][n0:]
    fr = s.plain("trim#d6d1c4", "#d6d1c4", .55); xa, xb = wx0 + 1.45, wx0 + 2.75
    for a, b, c, d in ((xa - .11, xa, 1.27, 2.64), (xb, xb + .11, 1.27, 2.64), (xa - .13, xb + .13, 2.62, 2.75), (xa - .16, xb + .16, 1.22, 1.30)):
        s.box(a, wy0 - .055, c, b, wy0 + .13, d, fr, "house", .006)
    for a, b, c, d in ((xa, xa + .045, 1.3, 2.62), (xb - .045, xb, 1.3, 2.62), (xa, xb, 1.3, 1.35), (xa, xb, 2.57, 2.62), (xa, xb, 1.94, 1.98), ((xa + xb) / 2 - .012, (xa + xb) / 2 + .012, 1.3, 2.62)):
        s.box(a, wy0 + .03, c, b, wy0 + .07, d, fr, "house", .004)
    cl = s.pbr("rough_linen", .7, "#c7b999", key="kcurt"); curtain(s, xa - .06, xa + .36, 1.34, 2.66, wy0 + .20, cl, "house", 5, .035, 3); curtain(s, xb - .27, xb + .06, 1.34, 2.66, wy0 + .20, cl, "house", 4, .035, 6); s.put("vintage_oil_lamp", 6.75, 4.05, 1.75, h=.36, layer="inside"); s.box(6.3, 3.85, 1.68, 7.5, 4.6, 1.72, s.pbr("rough_wood", 1, "#6b4a30", key="kshelf"), "inside"); s.box(4.1, 4.3, .4, 5.3, 4.6, 2.35, s.pbr("rough_wood", 1, "#5a3d28", key="kcup"), "inside", .01); [lathe(s, [(.001, 0), (.05, 0), (.08, .012), (.082, .016)], (4.25 + .2 * i, 4.28, 1.5), s.plain("china", "#d9d4c8", .25), "inside", 20) for i in range(5)]
    s.lamp("window", (6.2, 3.3, 2.35), 85, "#ffb469", size=.10); s.lamp("window", (5.6, 1.25, 2.05), 24, "#ffb469", size=.5, kind="SPOT", to=(5.0, -3.2, 0), angle=88, blend=.8)
    pump(s, -6.6, -1.2, float(farm_ground(-6.6, -1.2))); s.put("wooden_barrels_01", 8.6, .9, 0, h=.95, layer="mid"); s.put("rusted_spade_01", 8.05, 3.0, .02, rz=90, h=1.15, layer="mid", tilt=(0, -9)); s.put("wooden_ladder", -10.8, 5.7, .0, rz=88, h=3.2, layer="mid", tilt=(0, 12))
    s.put("dry_branches_medium_01", 8.6, -8.3, float(farm_ground(8.6, -8.3)), s=1.0, layer="mid")
    # light
    s.world("kloofendal_overcast_puresky", .55, "sky"); s.lamp("moon", (0, 0, 0), 2.0, "#9dbcff", size=1.0, kind="SUN", to=(.74, .42, -.52)); s.lamp("sun", (0, 0, 0), 3.2, "#ffb873", size=.9, kind="SUN", to=(-.80, .42, -.30)); s.lamp("flash", (0, 0, 0), 4.0, "#cfe0ff", size=.5, kind="SUN", to=(-.35, .72, -.62))
    s.lamp("upper", (-2.75, -.9, 4.9), 26, "#ffb469", size=.6); s.lamp("rest", (1.95, -.8, 2.2), 20, "#ffb469", size=.6)
    for x, y, z, e in ((-.4, -3.4, 3.4, 420), (6.0, -.6, 3.2, 300), (-5.6, 3.4, 4.2, 300), (0, 3.5, 11.5, 700)):
        s.lamp("fire", (x, y, z), e, "#ff7a2a", size=.8)
