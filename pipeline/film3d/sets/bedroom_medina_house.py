"""The room of a student in an old Moroccan house at night: a bed, a desk with a laptop, a night table with a red clock, a cupboard, the window on the court (film k03).
Light groups: moon (through the window), lamp (night table), desk (desk lamp), bulb (ceiling lamp), clock (red figures), screen (laptop), dawn (soft window light)."""
from kit import *
from kit import _rot
from kit_k03 import *

EXPOSURE, FLOOR = 4.0, 0.0
SHOTS = {
    "wide": ((1.72, -1.72, 1.62), (-.95, 1.05, .78), 52, 1.25),
    "bed": ((.72, -.25, 1.28), (-1.35, 1.05, .62), 40, 1.28),
    "clock": ((-.45, .55, .92), (-1.02, 1.62, .66), 30, 1.25),
    "desk": ((-.55, -.35, 1.34), (1.45, 1.05, .92), 42, 1.25),
    "front": ((1.84, .26, 1.24), (.72, 1.00, 1.04), 44, 1.25),
    "window": ((-.75, -1.72, .66), (.80, 1.95, 1.30), 48, 1.25),
    "cupboard": ((.62, 1.66, 1.44), (-.80, -1.75, 1.00), 50, 1.25),
    "pillow": ((-1.02, -.55, 1.62), (-1.42, 1.45, .55), 40, 1.28),
    "door": ((-1.05, 1.35, 1.30), (.95, -1.95, 1.08), 48, 1.25),
}
PROBES = [(x, y) for x in (-1.4, -.6, .4, 1.3) for y in (-1.5, -.6, .4, 1.2)]
X0, X1, Y0, Y1, H = -1.95, 1.95, -2.0, 2.0, 2.85


def build(s):
    wall = s.pbr("painted_plaster_wall", 2.4, "#c4cfc4", key="bwall"); s.room(X0, Y0, X1, Y1, H, wall=wall, floor=s.pbr("floor_tiles_06", 1.1, "#a87c62", key="bfloor", rough=.5), ceil=s.plain("cl", "#cfc6b4", .9), skirting=None, holes={"n": [(2.05, 3.15, .95, 2.25)], "s": [(.45, 1.35, 0, 2.05)]})
    dado(s, X0, Y0, X1, Y1, .52, "nsew", "k03_zellige_green", .42, holes={"s": [(.55, 1.55)]}, band=False); beams(s, X0, Y0, X1, Y1, H - .13, 7, "y", col="#7c5638"); cedar = s.pbr(textures("k03_cedar"), .5, "#c08a5c", bump=.8, key="cc"); wd = s.pbr("rough_wood", 1.1, "#8a6240", key="dwood"); b = s.plain("brass", "#a8792e", .32, 1.0)
    # the window on the court: iron rods, a curtain that hangs open
    window(s, .10, 1.20, .95, 2.25, Y1, frame="#5a4632", bars=1); [s.box(.10 + q, Y1 + .10, .95, .112 + q, Y1 + .112, 2.25, s.plain("iron", "#17181b", .45, .6)) for q in np.arange(.12, 1.1, .14)]; lin = s.pbr("rough_linen", .7, "#c7b48c", key="lcur"); curtain(s, -.12, .30, .55, 2.45, Y1 - .09, lin, folds=5, seed=2); curtain(s, 1.10, 1.42, .55, 2.45, Y1 - .09, lin, folds=4, seed=6); s.box(-.22, Y1 - .11, 2.46, 1.52, Y1 - .08, 2.49, b, bevel=.01)
    doorway(s, 1.05, Y0 - .06, .90, 2.05, col="#5a4030"); s.box(-.3, -3.4, -.1, 2.4, Y0 - .12, 0, s.pbr(textures("k03_floor"), .8, "#e2d2bc", bump=.22, key="cfloor")); s.box(-.3, -3.5, 0, 2.4, -3.4, H, s.pbr("painted_plaster_wall", 2.4, "#c9b490", key="hall")); s.box(-.3, -3.5, 2.55, 2.4, Y0 - .12, 2.6, s.plain("cl", "#cfc6b4", .9)); s.lamp("bulb", (1.6, -2.9, 2.3), 5, "#ffcf98", size=.1)
    # bed along the west wall, its head in the north
    s.box(X0 + .04, -.22, .0, X0 + 1.08, 1.92, .30, s.pbr("dark_wooden_planks", 1.0, "#7a5236", key="bedw"), bevel=.012); s.box(X0 + .02, 1.90, 0, X0 + 1.10, 1.97, 1.02, cedar, bevel=.012); s.box(X0 + .05, -.20, .30, X0 + 1.07, 1.90, .50, s.pbr("cotton_jersey", .8, "#cfc8b8", key="sheet"), bevel=.06); s.pillow(X0 + .56, 1.60, .50, .68, .44, .15, rz=2, mat=s.pbr("cotton_jersey", .8, "#ddd6c6", key="pw")); s.cloth(X0 + .10, -.24, X0 + 1.12, .55, .535, s.pbr("k03_brocade_blue" if False else "wool_boucle", .7, "#7c2f28", key="blk"), drop=.24, wave=.08, seed=5)
    # night table: clock with red figures, a lamp, a glass
    slab(s, (.40, .36, .50), (X0 + 1.36, 1.74, 0), 0, cedar, bevel=.01); slab(s, (.44, .40, .025), (X0 + 1.36, 1.74, .50), 0, wd, bevel=.006); z = .525; x, y = X0 + 1.28, 1.64
    slab(s, (.17, .06, .075), (x, y, z), 8, s.plain("clk", "#0b0b0d", .35), bevel=.008); q = [_rot([(u, -.0315, v)], 8, (x, y, z))[0] for u, v in ((-.075, .010), (.075, .010), (.075, .066), (-.075, .066))]; o = s.mesh("face", q, [(0, 1, 2, 3)], s.plain("off", "#000000")); s.glow(o, "clock", "#ff2a18", 1.2); o.visible_camera = False; s.screens["clock"] = [list(map(float, _rot([(u, -.0335, v)], 8, (x, y, z))[0])) for u, v in ((-.075, .010), (.075, .010), (.075, .066), (-.075, .066))]; s.lamp("clock", (x + .02, y - .09, z + .04), .35, "#ff3420", size=.05)
    lathe(s, [(0, 0), (.06, 0), (.062, .012), (.02, .03), (.028, .09), (.016, .15), (.012, .21)], (X0 + 1.46, 1.80, z), b, n=20); o = lathe(s, [(.075, .20), (.055, .33)], (X0 + 1.46, 1.80, z), None, n=22); s.glow(o, "lamp", "#ffb668", 7); s.lamp("lamp", (X0 + 1.46, 1.78, z + .26), 19, "#ffae60", size=.06)
    # desk in the east under a shelf
    slab(s, (.62, 1.30, .035), (X1 - .34, .95, .735), 0, wd, bevel=.006); [slab(s, (.58, .035, .735), (X1 - .34, .95 + d, 0), 0, wd, bevel=.004) for d in (-.61, .61)]; slab(s, (.02, 1.2, .4), (X1 - .06, .95, .33), 0, wd); shelf(s, X1 - .16, .95, w=1.15, h=.62, d=.22, n=2, rz=-90, col="#7a5638", seed=9, fill=.75, z=1.42)
    slab(s, (.24, .34, .016), (X1 - .42, .86, .77), 0, s.plain("lap", "#3a3d42", .35, .6), bevel=.004); c = [(X1 - .30, .86 + u, .79 + v * .215) for u, v in ((.165, 0), (-.165, 0), (-.165, 1), (.165, 1))]; c = [(a + .05 * i, p, e) for (a, p, e), i in zip(c, (0, 0, 1, 1))]; dk = s.plain("lapb", "#24262a", .4, .5); s.mesh("lid", [(a + .004, p * 1.0 + (.012 if p > .86 else -.012), e + (.012 if e > .9 else -.006)) for a, p, e in c] + [(a + .012, p + (.012 if p > .86 else -.012), e + (.012 if e > .9 else -.006)) for a, p, e in c], [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)], dk); o = s.mesh("face", c, [(0, 1, 2, 3)], s.plain("off", "#000000")); s.glow(o, "screen", "#a8ccff", 4); o.visible_camera = False; s.screens["laptop"] = [[a - .003, p, e] for a, p, e in c]; s.lamp("screen", (X1 - .34, .86, .92), 1.6, "#a8ccff", size=(.33, .2), kind="AREA", to=(X1 - 1.4, .86, 1.05))
    [slab(s, (.028, .030, .003), (X1 - .50 + .034 * j, .72 + .034 * i, .786), 0, s.plain("key", "#16181c", .5), bevel=.002, name="key") for i in range(9) for j in range(4)]
    s.put("desk_lamp_arm_01", X1 - .22, 1.45, .77, rz=-120, h=.48); s.lamp("desk", (X1 - .40, 1.30, 1.10), 9, "#ffc27c", size=.05, kind="SPOT", to=(X1 - .48, 1.02, .77), angle=120, blend=.8); pile(s, X1 - .24, .42, .77, 4, 96, seed=5, w=.17, d=.24); [slab(s, (.17, .235, .012), (X1 - .50, .50, .77 + .012 * i), 84 + 13 * i, s.plain("nb" + c1, c1, .7), bevel=.002) for i, c1 in enumerate(("#2f4a5a", "#d8d0bc"))]; lathe(s, [(0, 0), (.036, 0), (.040, .09), (.037, .09), (.034, .008), (0, .008)], (X1 - .20, 1.18, .77), s.plain("mug", "#2f5a6a", .35), n=18); [slab(s, (.007, .007, .16), (X1 - .20 + .012 * i, 1.18 + .01 * i, .78), 0, s.plain("pen" + c1, c1, .5), tilt=(7 * i - 6, 5 - 6 * i)) for i, c1 in enumerate(("#a83a2c", "#1d3a7a", "#2c2c2c"))]
    # cupboard, hooks with clothes, a bag, a rug, a picture without people
    s.put("painted_wooden_cabinet", -1.55, -1.62, 0, rz=180 - 90, h=1.85) if False else (s.box(X0 + .02, -1.95, 0, X0 + .58, -.95, 1.95, wd, bevel=.01), [s.box(X0 + .575, -1.93 + .49 * k, .08, X0 + .60, -1.46 + .49 * k, 1.88, cedar, bevel=.008) for k in range(2)], [lathe(s, [(0, 0), (.012, 0), (.014, .02), (0, .026)], (X0 + .60, -1.50 + .09 * k, 1.0), b, n=10) for k in range(2)], s.put("vintage_suitcase", X0 + .30, -1.45, 1.95, rz=92, h=.22))
    for i, (c, w) in enumerate((("#23262e", .34), ("#6a5a44", .30))):
        curtain(s, .02 - i * .40, .02 - i * .40 + w, .95, 1.62, Y0 + .07, s.pbr("cotton_jersey", .6, c, key="coat" + c), folds=3, depth=.035, seed=i + 3); slab(s, (.02, .05, .02), (.02 - i * .40 + w / 2, Y0 + .02, 1.64), 0, b)
    rug(s, .15, -.35, 1.25, 1.9, 8, seed=9, ground=(30, 50, 78)); s.put("fancy_picture_frame_02", X0 + .02, .75, 1.55, rz=90, h=.42); s.put("wall_clock", 1.93, -.55, 1.75, rz=-90, h=.28); s.put("wicker_basket_01", -.72, -1.70, 0, h=.24); s.pillow(-.72, -1.70, .15, .36, .28, .15, rz=20, mat=s.pbr("cotton_jersey", .5, "#5a6a78", key="wash"))
    # a bare ceiling lamp
    s.box(-.005, -.005, 2.30, .005, .005, H - .1, s.plain("wire", "#101010", .6)); o = lathe(s, [(0, 0), (.030, .012), (.036, .04), (.024, .075), (.015, .10), (0, .10)], (0, 0, 2.20), None, n=14); s.glow(o, "bulb", "#ffdba8", 70); s.lamp("bulb", (0, 0, 2.17), 46, "#ffcf98", size=.05)
    s.world("#13233f", 1.6, "moon", seen=1.0); s.lamp("moon", (.65, Y1 - .13, 1.6), 5, "#6f95e0", size=(1.0, 1.2), kind="AREA", to=(-.2, -1, .7)); s.lamp("moon", (4.6, 4.6, 4.0), 1700, "#8fb2ff", size=.25, kind="SPOT", to=(-1.3, .7, .5), angle=30); s.lamp("dawn", (.65, Y1 - .12, 1.6), 40, "#b9cdf0", size=(1.0, 1.2), kind="AREA", to=(0, -1, .7))
