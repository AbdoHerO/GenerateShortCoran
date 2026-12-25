"""The kitchen of a farmhouse about 1900: an iron range with its fire, a table with a lamp over it, a dresser, a row of hooks with coats beside the back door, a high shelf with heavy iron things, a window. Night, storm, grey day (film k06).
Light groups: lamp (oil lamp over the table), stove (fire in the range), day (window and a soft room light), moon (cold light through the window), door (warm light that falls in from the hall), flash (lightning through the window).
Table: middle (0, .35), top .75, chairs at (-.62, -.35) face 180, (.55, -.35) face 180, (-.62, 1.08) face 0, (.55, 1.08) face 0, (1.32, .35) face -90: people sit there (the chairs belong to the room)."""
from kit_k06 import *

EXPOSURE, FLOOR = 2.6, 0.0
SHOTS = {
    "wide": ((-2.35, -2.75, 1.62), (.85, 1.9, 1.02), 46, 1.22),
    "table": ((.10, -1.95, 1.42), (-.04, 1.1, .92), 40, 1.24),
    "hooks": ((1.75, 1.55, 1.45), (-2.6, -.75, 1.22), 38, 1.24),
    "range": ((-.95, -.55, 1.40), (2.35, 2.05, 1.35), 41, 1.24),
    "cups": ((-1.05, -.62, 1.18), (.32, .72, .74), 33, 1.24),
}
PROBES = [(x, y) for x in (-2.0, -.9, .2, 1.3, 2.2) for y in (-2.2, -1.1)] + [(x, y) for x in (-1.9, 0, 1.6) for y in (.4, 1.4)] + [(-.6, -.35, .9), (.55, 1.05, .9), (1.3, .35, .9), (0, .35, 1.3)]
X0, Y0, X1, Y1, H = -2.9, -3.1, 2.9, 2.6, 2.55
LAMP = (0.0, .35, 1.72)


def build(s):
    wp = wallpaper(s, "sprig", size=1.1); wood_ = s.pbr("rough_wood", 1.0, "#6a5238", key="wains", rough=.5); fl = s.pbr("wood_floor_worn", 1.9, "#a98a66", key="kfloor", rough=.5)
    s.room(X0, Y0, X1, Y1, H, wall=wp, floor=fl, ceil=s.pbr("wood_planks", 1.6, "#a89a80", key="kceil"), holes={"n": [(1.75, 2.95, .98, 2.05)], "w": [(1.25, 2.17, 0, 2.06)], "s": [(1.2, 2.1, 0, 2.06)]}, skirting=None)
    # boards up to the chairs' backs
    for k, (p, q, cut) in {"n": ((X1, Y1), (X0, Y1), [(X1 - (X0 + 2.95), X1 - (X0 + 1.75), .98, 2.05)]), "e": ((X1, Y0), (X1, Y1), []), "w": ((X0, Y1), (X0, Y0), [(5.7 - 2.17 - .07, 5.7 - 1.25 + .07, 0, 2.06)]), "s": ((X0, Y0), (X1, Y0), [(5.8 - 2.1 - .07, 5.8 - 1.2 + .07, 0, 2.06)])}.items():
        P, d, n, L = basis(p, q); ang = math.degrees(math.atan2(d[1], d[0]))
        for a, b in free(L, cut, 0, .94):
            m = max(1, int((b - a) / .125))
            for i in range(m):
                u0, u1 = a + (b - a) * i / m, a + (b - a) * (i + 1) / m; c = P + d * (u0 + u1) / 2 + n * .007; slab(s, (u1 - u0 - .005, .014, .94), (*c, 0), ang, wood_, "back", .003, "wains")
            c = P + d * (a + b) / 2 + n * .016; slab(s, (b - a, .032, .05), (*c, .94), ang, wood_, "back", .008, "wrail"); slab(s, (b - a, .024, .12), (*(P + d * (a + b) / 2 + n * .012), 0), ang, wood_, "back", .006, "wfoot")
    # the window to the north, its curtains
    wx0, wx1 = X0 + 1.75, X0 + 2.95; window(s, wx0, wx1, .98, 2.05, Y1, frame="#b9b09c", bars=1); s.box(wx0, Y1 + .05, 1.49, wx1, Y1 + .09, 1.53, s._mats["wframe#b9b09c"]); cl = s.pbr("rough_linen", .6, "#b8a47c", key="kcurt2"); curtain(s, wx0 - .16, wx0 + .24, .86, 2.18, Y1 - .07, cl, folds=5, depth=.03, seed=3); curtain(s, wx1 - .24, wx1 + .16, .86, 2.18, Y1 - .07, cl, folds=5, depth=.03, seed=6); curtain(s, wx0 - .16, wx1 + .16, 1.98, 2.22, Y1 - .09, cl, folds=17, depth=.03, seed=9)
    # back door (west) and hall door (south): frames; the back door is shut, the hall is a dark room with a light
    doorway(s, X0 - .06, Y0 + 1.71, .92, 2.06, axis="y", col="#5a4632", t=.16); panel_door(s, X0 - .05, Y0 + 1.71 - .45, 0, .90, 2.05, 90, "#6a5238"); doorway(s, X1 - 1.65, Y0 - .06, .90, 2.06, col="#5a4632", t=.16); s.room(X1 - 3.2, Y0 - 3.0, X1 + .2, Y0 - .13, 2.55, wall=wallpaper(s, "stripe", "#5f5a50", "#4d4840", "#6e685c", 1.2), floor=fl, open_side="n", skirting=None); s.lamp("door", (X1 - 2.6, Y0 - 1.4, 1.9), 26, "#ffb469", size=.15)
    # range, firewood, high shelf with heavy iron
    T = stove(s, 2.42, 1.25, -90, "back", power=11, top=H); s.box(X1 - .02, .55, 0, X1 - .005, 1.95, 1.55, s.pbr("brick_wall_10", 1.2, "#8d6c5e", key="kbrick"), "back"); lathe(s, [(.001, 0), (.10, 0), (.13, .03), (.14, .12), (.10, .17), (.06, .185), (.055, .20), (.012, .205), (.018, .23), (.001, .235)], T((.27, -.02, .80)), s.plain("kettle", "#2b2c2f", .3, .6), "back", 32); a = np.linspace(0, np.pi, 9); k = T((.27, -.02, .80)); pipes(s, [(np.stack([np.full(9, k[0]), k[1] + .10 * np.cos(a), k[2] + .17 + .12 * np.sin(a)], -1), np.full(9, .007)), (np.array([(k[0] - .06, k[1] - .11, k[2] + .07), (k[0] - .10, k[1] - .18, k[2] + .13), (k[0] - .11, k[1] - .21, k[2] + .18)]), np.array([.024, .016, .012]))], s._mats["kettle"], "back", 10); pot(s, *T((-.27, -.12, .80)), r=.13, h=.17); pot(s, *T((.1, .22, 1.33)), r=.09, h=.11, col="#5b6d78"); pot(s, *T((.33, .22, 1.33)), r=.075, h=.09, col="#8a3f2c")
    s.put("wooden_crate_01", 2.45, 2.25, 0, rz=4, h=.32); lg = s.pbr("bark_brown_02", .5, "#8d7355", key="logs"); r = np.random.default_rng(3); pipes(s, [(np.array([(2.25 + r.uniform(0, .4), 2.05, .16 + .07 * (i // 4)), (2.25 + r.uniform(0, .4), 2.48, .17 + .07 * (i // 4))]), np.full(2, r.uniform(.03, .045))) for i in range(10)], lg, "back", 8, "log")
    sh = s.pbr("rough_wood", .9, "#5a4229", key="kshelf", rough=.5); s.box(2.52, -.95, 1.86, X1, .42, 1.895, sh, "back", .005); [slab(s, (.30, .03, .20), (2.74, y, 1.66), 0, sh, "back", .004) for y in (-.72, .20)]
    iron = s.plain("castiron", "#17181a", .42, .55); y0 = -.30                                    # a heavy iron press with its wheel
    s.box(2.58, y0 - .22, 1.895, 2.86, y0 + .22, 1.935, iron, "back", .008); [s.box(2.68, y0 + u - .022, 1.93, 2.76, y0 + u + .022, 2.24, iron, "back", .008) for u in (-.17, .17)]; s.box(2.67, y0 - .20, 2.22, 2.77, y0 + .20, 2.27, iron, "back", .01); lathe(s, [(.001, 1.93), (.10, 1.93), (.105, 1.95), (.105, 2.06), (.09, 2.065)], (2.72, y0, 0), iron, "back", 32); a = np.linspace(0, 2 * np.pi, 25); pipes(s, [(np.stack([2.72 + .12 * np.cos(a), y0 + .12 * np.sin(a), np.full(25, 2.37)], -1), np.full(25, .012)), (np.array([(2.72, y0, 2.08), (2.72, y0, 2.39)]), np.full(2, .014)), (np.array([(2.60, y0, 2.37), (2.84, y0, 2.37)]), np.full(2, .008)), (np.array([(2.72, y0 - .12, 2.37), (2.72, y0 + .12, 2.37)]), np.full(2, .008))], iron, "back", 8, "press")
    pot(s, 2.72, .18, 1.895, r=.12, h=.17, col="#26282b"); lathe(s, [(.001, 0), (.075, 0), (.08, .02), (.05, .17), (.06, .19), (.001, .19)], (2.72, -.76, 1.895), s.plain("jar", "#7a5a44", .5), "back", 28)
    # dresser with plates on the north wall
    s.box(.55, 2.18, 0, 1.75, 2.58, .88, sh, "back", .008); s.box(.52, 2.14, .88, 1.78, 2.6, .915, sh, "back", .006); [s.box(.60 + i * .57, 2.165, .10, 1.13 + i * .57, 2.18, .80, s.pbr("rough_wood", 1.0, "#6e5233", key="kdoor", rough=.45), "back", .01) for i in range(2)]; [s.box(x, 2.38, .915, x + .025, 2.59, 2.06, sh, "back", .003) for x in (.55, 1.725)]; [s.box(.55, 2.38, z, 1.75, 2.59, z + .022, sh, "back", .003) for z in (1.28, 1.66, 2.04)]; ch = s.plain("china", "#cfc8b4", .25)
    for z in (1.302, 1.682):
        for i in range(5):
            lathe(s, [(.001, 0), (.055, 0), (.095, .014), (.097, .018), (.052, .006), (.001, .006)], (0, 0, 0), ch, "back", 28); o = s.layers["back"][-1]; o.location = (.70 + .225 * i, 2.555, z + .095); o.rotation_euler = (rad(82), 0, 0)
    for i, q in enumerate(((.70, 1.302), (.84, 1.302), (1.5, 1.302), (1.62, 1.302))):
        cup(s, q[0], 2.44, q[1], "back", saucer=False, rz=40 * i)
    lathe(s, [(.001, 0), (.05, 0), (.075, .05), (.07, .12), (.045, .17), (.052, .22), (.047, .22), (.04, .17), (.001, .17)], (.78, 2.36, .915), s.plain("jug", "#8fa0a4", .3), "back", 30); s.box(1.25, 2.24, .915, 1.60, 2.46, 1.06, s.plain("bbox", "#6e4a35", .5), "back", .02)
    # hooks with coats by the back door; boots, a basket, a broom
    HK = hooks(s, X0 + .002, -.35, 5, .27, 1.70, 90, col="#4a3626"); [coat(s, HK[i][0] + .02, HK[i][1], HK[i][2], 90, c, L, .42, seed=i + 2) for i, c, L in ((0, "#3a3530", 1.05), (2, "#26282d", 1.12), (4, "#5a4636", .92))]; hat(s, HK[1][0] + .06, HK[1][1], HK[1][2] - .01, 0, "#211e1c", "bowler", tilt=(0, 62))
    for x, y, rz in ((-2.68, -.05, 80), (-2.70, .10, 95)):
        b = s.plain("boot", "#1b1613", .45); q = _rotate([(0, 0, 0)], rz, x, y); lathe(s, [(.045, .0), (.05, .02), (.047, .10), (.052, .24), (.050, .245), (.04, .1)], (x, y, 0), b, "back", 18); slab(s, (.10, .26, .065), q, rz, b, "back", .03)
    s.put("wicker_basket_01", -2.55, .75, 0, h=.28); s.put("wooden_bucket_01", 1.95, 2.28, 0, h=.30)
    clock(s, .02, Y1 - .005, 1.86, .15, 0, h=9, mi=42)
    # table, chairs, lamp, a cloth folded, two cups
    table(s, 0, .35, 1.75, .95, .75, 0, "#7d5e40", "table"); [chair(s, x, y, rz, "#6d5036", "table", z=0) for x, y, rz in ((-.62, -.35, 180), (.55, -.35, 180), (-.62, 1.08, 0), (.55, 1.08, 0), (1.32, .35, -90))]
    s.cloth(-.88, .02, -.30, .66, .752, s.pbr("cotton_jersey", .5, "#8e3f33", key="tcloth"), "table", drop=.0, wave=.006, thick=.004); cup(s, .34, .05, .75, "table"); cup(s, .30, .68, .75, "table", rz=160); pot(s, -.02, .36, .752, r=.075, h=.15, col="#39424a", layer="table"); plate(s, -.55, .18, .757, .11, "table", food="bread"); slab(s, (.12, .10, .11), (.62, .42, .75), 12, s.plain("tin", "#7d8a72", .4, .3), "table", .01)
    hung_lamp(s, *LAMP, "lamp", 62, "table", H)
    # light
    s.lamp("day", (X0 + 2.35, Y1 + 1.0, 2.3), 190, "#dfe8f2", size=1.1, kind="AREA", to=(X0 + 2.7, 0, .6)); s.lamp("day", (0, -.4, H - .06), 26, "#dbe2ea", size=1.8, kind="AREA", to=(0, -.4, 0)); s.world("#a9bcd8", 1.0, "day", seen=.9); s.lamp("moon", (X0 + 1.4, Y1 + 5.0, 4.6), 900, "#8fb2ff", size=.25, kind="SPOT", to=(-.2, .3, .6), angle=26); s.lamp("moon", (-1.6, -1.6, 2.4), 3.2, "#6f8fd0", size=1.2, kind="AREA", to=(-.6, .4, 0)); s.lamp("flash", (X0 + 1.9, Y1 + 5.0, 4.0), 5200, "#cfe0ff", size=.2, kind="SPOT", to=(-.1, .0, .7), angle=28)


def _rotate(p, rz, x, y):
    from kit_k04 import _rot
    return tuple(_rot([(0, -.07, 0)], rz, (x, y, 0))[0])
