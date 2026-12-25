"""The upper floor of a Moroccan family house: landing with the stairs, a bathroom whose mirror is a hole into a mirrored room (so an actor may have a reflection or none), a young man's bedroom. Day and night (film k04).
The mirror: wall x = 1.5; an actor at (x, y) turned by f has his reflection at (3 - x, y) turned by -f."""
from kit_k04 import *
from kit_k04 import _rot

EXPOSURE, FLOOR, CENTRE, RADIUS = 3.2, 0.0, (-1.5, 0.0, 1.0), 7.5
SHOTS = {
    "landing": ((.62, -3.7, 1.55), (-.08, 3.0, 1.08), 40, 1.22),
    "stairs": ((.45, 1.0, 1.62), (-.05, -5.6, .25), 42, 1.22),
    "mirror": ((-.80, 3.72, 1.58), (1.5, 4.92, 1.40), 36, 1.22),
    "sink": ((.45, 3.72, 1.45), (1.27, 4.70, .93), 36, 1.22),
    "bath": ((-.02, 3.42, 1.55), (.02, 6.0, 1.05), 50, 1.2),
    "bed": ((-1.75, -.45, 1.5), (-5.2, -2.55, .62), 40, 1.22),
    "desk": ((-4.75, -3.55, 1.38), (-2.75, .1, .98), 40, 1.22),
}
PROBES = [(0, y) for y in (-3.6, -2.2, -.8, .6, 2.0)] + [(x, y) for x in (-.7, .1, .75) for y in (3.8, 4.7, 5.0)] + [(2.25, 4.7), (2.9, 4.2)] + [(x, y) for x in (-4.9, -3.6, -2.2) for y in (-3.5, -2.2, -.7)] + [(0, -5.4, .2), (0, -6.8, -.9)]
PLANE = 1.5


def build(s):
    lime2 = s.pbr("painted_plaster_wall", 2.4, "#c4b596", key="hallwall")
    # landing
    s.room(-1.0, -4.2, 1.0, 3.0, 2.7, wall=lime2, floor=s.pbr("patterned_terracotta_tiling", 1.8, "#c9a184", key="hallfloor", rough=.35), holes={"n": [(.57, 1.43, 0, 2.06)], "w": [(2.15, 3.05, 0, 2.06)]}, open_side="s", skirting="#8a6b4c")
    doorway(s, 0, 3.13, .86, 2.06, t=.30, col="#6d4a30"); doorway(s, -1.13, -1.6, .90, 2.06, axis="y", t=.30, col="#6d4a30"); s.box(-.5, 2.96, 0, .5, 3.30, .012, s.pbr("marble_01", .8, "#cfc8ba", key="sill"), bevel=.004); s.box(-1.32, -2.06, 0, -.98, -1.14, .012, s._mats["sill"], bevel=.004)
    s.cloth(-.42, -3.7, .42, 1.9, .012, s.pbr("floral_jacquard", .8, "#8c3b2c", key="runner"), drop=0, wave=.004, thick=.008); s.put("ClassicNightstand_01", .76, .9, 0, rz=-90, h=.62); s.put("ceramic_vase_02", .78, .92, .62, h=.26); s.put("hanging_picture_frame_01", .985, -.6, 1.45, rz=-90, h=.5) if False else [slab(s, (.03, w, h), (.985, y, z), 0, s.plain("fr" + c, c, .5), bevel=.004) for y, z, w, h, c in ((-.7, 1.35, .42, .56, "#3a281c"), (-1.5, 1.42, .34, .44, "#2a1f18"))]; [slab(s, (.034, w - .09, h - .09), (.983, y, z + .045), 0, s.plain("pic" + c, c, .8)) for y, z, w, h, c in ((-.7, 1.35, .42, .56, "#7d8a78"), (-1.5, 1.42, .34, .44, "#a98f62"))]
    s.put("lantern_chandelier_01", 0, -.4, 2.02, h=.68); s.lamp("hall", (0, -.4, 2.12), 46, "#ffbf7e", size=.10)
    # the stairs: down towards -y, a window over them
    m = s.pbr("marble_01", 1.3, "#b8ac9a", key="step", rough=.3); [s.box(-1.0, -4.2 - (i + 1) * .27, -.19 * (i + 1) - .25, .12, -4.2 - i * .27, -.19 * (i + 1), m, bevel=.008) for i in range(14)]; s.box(-1.1, -4.2, -.12, 1.1, -4.14, 0, m); s.wall((-1.0, -4.2), (-1.0, -8.6), 2.7, lime2, z0=-3); s.wall((1.0, -8.6), (1.0, -4.2), 2.7, lime2, z0=-3); s.wall((-1.0, -8.6), (1.0, -8.6), 2.7, lime2, holes=[(.45, 1.55, .35, 1.75)], z0=-3); s.box(-1.2, -8.8, 2.7, 1.2, -4.2, 2.8, s.plain("ceil", "#cfcac0", .9)); window(s, -.55, .55, .35, 1.75, -8.6, frame="#7a5638", depth=-.12); s.box(-1.1, -8.8, -3.1, 1.1, -7.9, -2.66, m)
    iron = s.plain("rail", "#1c1b1d", .4, .6); W = [(np.array([(.14, -4.25 - i * .27 - .1, -.19 * i - .02), (.14, -4.25 - i * .27 - .1, .86 - .19 * i)]), np.full(2, .009)) for i in range(13)] + [(np.array([(.14, -4.2 - i * .27, .90 - .19 * i) for i in range(14)]), np.full(14, .022))] + [(np.array([(.14 + i * .143, -4.18, 0), (.14 + i * .143, -4.18, .92)]), np.full(2, .009)) for i in range(7)] + [(np.array([(.12, -4.18, .93), (1.0, -4.18, .93)]), np.full(2, .022))]; pipes(s, W, iron, "rail", 8, "rail")
    # bathroom
    tile = s.pbr("square_tiles", 1.15, "#c4d6cd", key="bathwall", rough=.22, gain=1.7); s.room(-1.3, 3.26, 1.5, 6.0, 2.55, wall=tile, floor=s.pbr("old_mosaic_floor", 1.2, "#b9b2a2", key="bathfloor", rough=.3), holes={"s": [(1.07, 1.93, 0, 2.06)], "e": [(.95, 1.70, 1.10, 1.98)], "w": [(1.5, 2.1, 1.65, 2.2)]}, skirting=None)
    window(s, 4.76, 5.36, 1.65, 2.2, -1.3, axis="y", depth=-.12, bars=0, frame="#cfc9bd"); basin(s, 1.255, 4.68); f = s.plain("mframe", "#8d6a3e", .35, .4)
    for a, b, c, d in ((4.26, 4.30, 1.06, 2.02), (5.05, 5.09, 1.06, 2.02), (4.26, 5.09, 1.06, 1.10), (4.26, 5.09, 1.98, 2.02)):
        s.box(1.475, a, c, 1.505, b, d, f, "back", .004)
    wall_lamp(s, (1.47, 4.68, 2.13), "bath", 15, "#ffe3bd", w=.42); s.box(1.38, 4.32, 1.005, 1.5, 5.03, 1.02, s.glass("shelfg", (.85, 1, .95)), "sink"); s.put("ceramic_vase_01", 1.43, 4.40, 1.02, h=.11, layer="sink"); pipes(s, [(np.array([(1.43, 4.40, 1.05), (1.44, 4.41 + d, 1.19)]), np.full(2, .004)) for d in (-.02, .015)], s.plain("brush", "#a33a30", .4), "sink", 6); s.box(1.39, 4.90, 1.02, 1.46, 4.99, 1.045, s.plain("soap", "#b9c79a", .4), "sink", .01)
    tub(s, -1.28, 5.22, .42, 5.98); pipes(s, [(np.array([(-1.3, 5.2, 2.05), (1.5, 5.2, 2.05)]), np.full(2, .012))], s._mats["chrome"], "back", 8); curtain(s, -1.28, -.72, .22, 2.02, 5.18, s.pbr("rough_linen", .8, "#c9d0c8", key="shower"), folds=9, depth=.05, seed=3); pipes(s, [(np.array([(-.45, 5.96, .72), (-.45, 5.96, 1.95), (-.45, 5.80, 2.0)]), np.full(3, .011)), (np.array([(-.45, 5.80, 2.0), (-.45, 5.78, 1.96)]), np.array([.012, .05]))], s._mats["chrome"], "back", 10); lathe(s, [(.001, 0), (.17, .02), (.19, .08), (.19, .62), (.16, .70), (.001, .72)], (1.22, 5.72, 1.45), s.plain("boiler", "#c8c6bf", .35), "back", 32)
    s.put("wicker_basket_01", .95, 5.72, 0, h=.22); s.cloth(.82, 5.62, 1.08, 5.82, .23, s.pbr("terry_cloth", .4, "#b98a5e", key="towel"), drop=.10, wave=.05); curtain(s, 3.62, 4.05, .82, 1.45, -1.24, s.pbr("terry_cloth", .4, "#8c4a3a", key="towel2"), axis="y", folds=3, depth=.02); pipes(s, [(np.array([(-1.25, 3.55, 1.47), (-1.25, 4.12, 1.47)]), np.full(2, .009))], s._mats["chrome"], "back", 8); s.cloth(-.05, 4.30, .95, 5.0, .012, s.pbr("terry_cloth", .5, "#6f7f8c", key="mat"), drop=0, wave=.008, thick=.012); s.lamp("bath", (.1, 4.5, 2.45), 14, "#ffe3bd", size=.12)
    # bedroom
    s.room(-6.0, -4.2, -1.26, .2, 2.7, wall=s.pbr("painted_plaster_wall", 2.4, "#93a5aa", key="bedwall"), floor=s.pbr("patterned_terracotta_tiling", 1.8, "#b08d74", key="bedfloor", rough=.4), holes={"e": [(1.35, 2.25, 0, 2.06)], "w": [(1.35, 2.65, .95, 2.2)]}, skirting="#8a6b4c"); window(s, -2.85, -1.55, .95, 2.2, -6.0, axis="y", depth=-.12, frame="#7a5638"); cl = s.pbr("rough_linen", .8, "#8a5a3c", key="curt"); curtain(s, -3.28, -2.72, .25, 2.4, -5.9, cl, axis="y", seed=2, folds=6); curtain(s, -1.68, -1.12, .25, 2.4, -5.9, cl, axis="y", seed=5, folds=6)
    bed(s, -5.92, -4.05, -4.9, -2.05 + .0, "s", ("#3d5266", "#d8d4ca")); s.put("ClassicNightstand_01", -4.6, -3.92, 0, rz=180, h=.55); table_lamp(s, -4.6, -3.92, .55, "lamp", 9); s.cloth(-4.7, -2.9, -2.6, -.9, .012, s.pbr("floral_jacquard", .9, "#7a4a38", key="rugb"), drop=0, wave=.004, thick=.008)
    wood_ = s.pbr("rough_wood", 1.2, "#a87c52", key="deskw", rough=.45); slab(s, (1.35, .62, .035), (-3.6, -.13, .725), 0, wood_, "desk", .006); [slab(s, (.035, .58, .725), (-3.6 + x, -.13, 0), 0, wood_, "desk", .004) for x in (-.65, .65)]; table_lamp(s, -4.12, .0, .76, "lamp", 7, layer="desk", h=.38); [slab(s, (.21, .29, .022), (-3.25 + .01 * i, -.1, .76 + .022 * i), 6 * i - 8, s.plain("bk" + c, c, .7), "desk", .002) for i, c in enumerate(("#5a2a22", "#23384a", "#7a6238", "#3f4a2c"))]; s.put("office_notepads", -3.62, -.24, .76, rz=12, layer="desk"); shelf(s, -2.35, .02, w=.9, h=1.85, d=.3, rz=0, col="#6b4a30", seed=8, fill=.6); s.put("football", -5.6, -.25, 0, rz=30, h=.22)
    m = s.pbr("cotton_jersey", .4, "#5e2b24", key="bagr"); s.pillow(-4.75, -.15, 0, .38, .28, .5, rz=20, mat=m); slab(s, (.95, .55, 2.0), (-1.62, -3.75, 0), -90, wood_, "back", .01); [slab(s, (.012, .44, 1.86), (-1.90, -3.75 + d, .07), 0, s.pbr("rough_wood", 1.0, "#96693f", key="wdoor", rough=.45), "back", .004) for d in (-.235, .235)]
    for y, z, w, h, c in ((-3.3, 1.45, .5, .7, "#3f5d73"), (-.55, 1.55, .42, .6, "#8c4a35")):                                  # posters (colours only)
        slab(s, (.008, w, h), (-5.99, y, z), 0, s.plain("post" + c, c, .7)); slab(s, (.010, w * .8, h * .35), (-5.988, y, z + h * .45), 0, s.plain("post2" + c, "#b9a67c", .7))
    # light from outside
    s.world("#a9c4e6", 1.6, "day", seen=.9); s.lamp("day", (0, -.4, 2.6), 40, "#ffe9cc", size=.8, kind="AREA", to=(0, -.4, 0)); s.lamp("day", (-3.7, -2.0, 2.62), 85, "#f4ead8", size=1.6, kind="AREA", to=(-3.7, -2.0, 0)); s.lamp("day", (.1, 4.5, 2.45), 22, "#eef2ee", size=.7, kind="AREA", to=(.1, 4.6, 0)); s.lamp("day", (0, -9.6, 2.4), 420, "#ffe2b8", size=1.0, kind="AREA", to=(0, -5, 0)); s.lamp("day", (-7.4, -2.2, 2.6), 520, "#ffe2b8", size=1.0, kind="AREA", to=(-3.5, -2.0, .2))
    s.lamp("moon", (-9.5, -.9, 4.6), 900, "#8fb2ff", size=.3, kind="SPOT", to=(-4.4, -2.55, .4), angle=24); s.lamp("moon", (.8, -12.5, 5.0), 700, "#8fb2ff", size=.3, kind="SPOT", to=(-.1, -5.0, .2), angle=24); s.lamp("moon", (-4.0, 5.6, 3.6), 160, "#8fb2ff", size=.2, kind="SPOT", to=(.3, 4.7, .9), angle=30)
    def keep(o):                                                   # what the mirror shows: the bathroom without the wall it hangs on
        import mathutils
        if o.type == "LIGHT":
            return o.location.y > 3.3 and o.location.x < 1.5
        b = np.array([o.matrix_world @ mathutils.Vector(c) for c in o.bound_box]); c = b.mean(0); return c[1] > 3.02 and b[:, 0].min() < 1.44 and b[:, 0].max() < 1.8 and not (o.name.startswith("wall") and b[:, 0].min() > 1.4)
    mirror_world(s, PLANE, keep)
