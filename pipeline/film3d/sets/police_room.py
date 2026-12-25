"""A bare interview room of a police station (film k05): a steel table under one hard lamp, two chairs, a dark glass in the wall, a door with a small lit pane, pipes. No sign, no flag, no name.
Light groups: lamp (the hanging lamp), corridor (behind the pane of the door), glass (a weak light behind the dark glass)."""
from kit import *
from kit_k04 import lathe, pipes

EXPOSURE, FLOOR = 1.5, 0.0
X0, X1, Y0, Y1, H = -2.3, 2.3, -1.9, 1.9, 2.8
TOP = .74                                                           # the table .70 x 1.30, its middle at 0, 0; the boy sits at x = -.72 (looks to +x), the officer at x = +.72
SHOTS = {
    "two": ((-.55, -1.78, 1.34), (.02, .60, 1.00), 58, 1.25),          # both from the side
    "boy": ((1.62, -1.30, 1.48), (-.95, .35, .98), 42, 1.28),          # over the officer's shoulder on the boy, the dark glass behind him
}
PROBES = [(x, y) for x in (-1.6, -.75, .75, 1.6) for y in (-1.1, 0, 1.1)]


def build(s):
    w = s.pbr("painted_plaster_wall", 2.4, "#8f958f", key="polwall"); s.room(X0, Y0, X1, Y1, H, wall=w, floor=s.pbr("concrete_floor_painted", 2.2, "#7c7f7e", key="polfloor", rough=.3), skirting="#3f4744", holes={"n": [(3.35, 4.25, 0, 2.05)]})
    b = s.plain("polband", "#4d5b58", .4)
    for q in ((X0, Y0, 0, X0 + .012, Y1, 1.15), (X1 - .012, Y0, 0, X1, Y1, 1.15), (X0, Y0, 0, X1, Y0 + .012, 1.15), (X0, Y1 - .012, 0, X0 + 3.28, Y1, 1.15)):
        s.box(*q, b)
    [s.box(*q, s.plain("polline", "#262c2b", .5)) for q in ((X0, Y0, 1.15, X0 + .016, Y1, 1.18), (X0, Y1 - .016, 1.15, X0 + 3.28, Y1, 1.18), (X1 - .016, Y0, 1.15, X1, Y1, 1.18))]
    # the dark glass behind the boy (west wall)
    f = s.plain("glf", "#1e2221", .4, .4); s.box(X0, -.95, 1.02, X0 + .05, 1.15, 2.02, f, bevel=.006); s.box(X0 + .05, -.88, 1.09, X0 + .056, 1.08, 1.95, s.plain("dglass", "#030506", .04))
    # the door with its pane, the frame; a bench, a bin, pipes, a clock without a name
    doorway(s, 1.50, Y1 + .06, .9, 2.05, col="#3c4542"); s.box(1.06, Y1 + .05, 0, 1.94, Y1 + .10, 2.04, s.plain("pdoor", "#55625e", .45), bevel=.004); o = s.box(1.34, Y1 + .036, 1.36, 1.68, Y1 + .048, 1.76, None); s.glow(o, "corridor", "#ffe2b4", 2.2); [s.box(1.34 + q, Y1 + .026, 1.36, 1.346 + q, Y1 + .034, 1.76, f) for q in np.arange(.03, .33, .055)]; s.box(1.14, Y1 - .0, .98, 1.18, Y1 + .05, 1.10, s.plain("phandle", "#a7a9a4", .25, .9), bevel=.006)
    pipes(s, [(np.array([(X0 + .07, Y0 + .07, 0), (X0 + .07, Y0 + .07, H)]), np.full(2, .035)), (np.array([(X0, Y1 - .10, 2.55), (X1, Y1 - .10, 2.55)]), np.full(2, .028))], s.plain("ppipe", "#6f7672", .5), n=12); s.put("metal_trash_can", 1.95, -1.55, 0, h=.36); s.put("wall_clock", -.6, Y1 - .03, 2.12, rz=0, h=.26); s.put("metal_office_desk", 1.95, .2, 0, rz=-90, h=.74) if False else None
    # table and chairs (the chairs stand where the two sit)
    m = s.plain("steel", "#8d9490", .32, .7); s.box(-.36, -.66, TOP - .03, .36, .66, TOP, m, bevel=.004); [s.box(x - .02, y - .02, 0, x + .02, y + .02, TOP - .03, s.plain("ptleg", "#2a2e2d", .5, .5)) for x in (-.32, .32) for y in (-.62, .62)]; [s.box(-.34, y - .012, TOP - .09, .34, y + .012, TOP - .03, s._mats["ptleg"]) for y in (-.62, .62)]
    s.put("SchoolChair_01", -.80, 0, 0, rz=90, h=.82); s.put("SchoolChair_01", .80, 0, 0, rz=-90, h=.82)
    lathe(s, [(.017, 0), (.024, .002), (.030, .09), (.028, .09), (.022, .006)], (.12, .38, TOP), s.plain("pcup", "#c9c4b6", .5), "back", 20); slab(s, (.21, .297, .004), (.13, -.05, TOP), 84, s.pbr("rough_linen", 2.0, "#ded8c8", key="psheet")); slab(s, (.22, .31, .012), (.20, .02, TOP - .0), 78, s.plain("pfile", "#8a7248", .7)) if False else None
    # the one lamp: a metal shade on a cable; its light falls on the table only
    c = (0, 0, 1.92); pipes(s, [(np.array([(0, 0, H), (0, 0, c[2] + .12)]), np.full(2, .006))], f, n=6); lathe(s, [(.03, .14), (.05, .10), (.08, .08), (.21, -.02), (.205, -.02), (.075, .07)], c, s.plain("pshade", "#2d3a36", .4, .4), "back", 32); o = lathe(s, [(.001, -.03), (.028, -.018), (.034, .01), (.02, .05)], c, None, "back", 18); s.glow(o, "lamp", "#fff2dc", 60); s.lamp("lamp", (0, 0, c[2] - .06), 95, "#fff0d8", size=.07, kind="SPOT", to=(0, 0, 0), angle=118, blend=.45); s.lamp("lamp", (0, 0, c[2] - .12), 9, "#fff0d8", size=.10)
    s.lamp("corridor", (1.5, Y1 - .05, 1.55), 6, "#ffd8a0", size=(.34, .4), kind="AREA", to=(.8, 0, .3)); s.world("#1a2226", .30, "glass"); s.lamp("glass", (X0 + .3, 1.5, 2.5), 5, "#9fb8c4", size=.8, kind="AREA", to=(0, 0, .8))
