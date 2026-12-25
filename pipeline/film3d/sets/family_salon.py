"""A Moroccan family's sitting room: long seats along three walls, a round table with tea and bread, a lantern, a television, a door arch. Morning, evening, night (film k04)."""
from kit_k04 import *
from kit_k04 import _rot

EXPOSURE, FLOOR, CENTRE, RADIUS = 3.2, 0.0, (0.0, 0.0, 1.0), 5.0
SHOTS = {
    "table": ((1.65, -1.55, 1.38), (-.55, 1.55, .72), 42, 1.22),
    "wide": ((-2.35, -1.95, 1.72), (1.15, 1.45, .78), 52, 1.2),
    "tv": ((.55, 2.05, 1.28), (-.75, -2.1, .80), 46, 1.22),
}
PROBES = [(x, y) for x in (-2.0, -.7, .7, 2.0) for y in (-1.7, -.5, .7, 1.9)] + [(1.2, -3.0)]


def build(s):
    wall = s.pbr("painted_plaster_wall", 2.4, "#d6ccb6", key="salonwall"); s.room(-2.75, -2.35, 2.75, 2.45, 2.8, wall=wall, floor=s.pbr("terrazzo_tiles", 1.6, "#b9ab95", key="salonfloor", rough=.3), holes={"w": [(1.55, 2.75, 1.05, 2.25)], "s": [(.95, 2.15, 0, 2.7)]}, skirting=None)
    z = s.pbr("old_mosaic_floor", .7, "#6f9a94", key="zellige", rough=.22); s.box(-2.745, 2.435, 0, 2.745, 2.45, .98, z); s.box(-2.75, -2.35, 0, -2.735, 2.44, .98, z); s.box(2.735, -2.35, 0, 2.75, 2.44, .98, z); [s.box(*q, s.plain("band", "#3a2a1e", .5)) for q in ((-2.74, 2.425, .98, 2.74, 2.45, 1.01), (-2.75, -2.35, .98, -2.725, 2.44, 1.01), (2.725, -2.35, .98, 2.75, 2.44, 1.01))]
    window(s, -.80, .40, 1.05, 2.25, -2.75, axis="y", depth=-.12, frame="#6d4a30"); cl = s.pbr("floral_jacquard", .9, "#a5753e", key="salcurt"); curtain(s, -1.22, -.68, .5, 2.55, -2.66, cl, axis="y", seed=2, folds=6); curtain(s, .28, .82, .5, 2.55, -2.66, cl, axis="y", seed=5, folds=6); pipes(s, [(np.array([(-2.66, -1.35, 2.57), (-2.66, .95, 2.57)]), np.full(2, .016))], s.plain("rod", "#8a6a34", .3, .8))
    c = ("#5a6262", "#b98d4c"); bench(s, -2.72, 1.72, 2.72, 2.42, "n", cols=c, n=8, seed=2, cloth="rough_linen"); bench(s, -2.72, -1.05, -2.02, 1.72, "w", cols=c, n=4, seed=3, cloth="rough_linen"); bench(s, 2.02, -.55, 2.72, 1.72, "e", cols=c, n=3, seed=4, cloth="rough_linen")
    s.cloth(-1.85, -1.35, 1.85, 1.62, .012, s.pbr("floral_jacquard", 1.0, "#b0594a", key="bigrug", gain=1.5), drop=0, wave=.004, thick=.01)
    round_table(s, -.45, .98, .56, .47); s.put("tea_set_01", -.40, 1.16, .47, rz=30, s=.62, layer="table"); [glass_tea(s, x, y, .47) for x, y in ((-.78, .82), (-.10, .72), (-.66, 1.30), (-.02, 1.12))]; plate(s, -.52, .76, .47, .13, food="bread"); plate(s, -.86, 1.07, .47, .075, food="#4a4a22", seed=2); plate(s, -.20, .92, .47, .075, food="#c98a3a", seed=3); plate(s, -.36, .60, .47, .07, col="#7a94a0", food="#d9cfa8", seed=4)
    wood_ = s.pbr("rough_wood", 1.1, "#5e3d26", key="cab", rough=.4); s.box(-1.55, -2.33, .06, -.15, -1.90, .52, wood_, "tv", .01); [s.box(a, -1.905, .10, a + .64, -1.89, .48, s.pbr("rough_wood", 1.0, "#6d482e", key="cab2", rough=.4), "tv", .006) for a in (-1.51, -.83)]; screen(s, "tv", -.85, -2.12, .52, .96, .55, 180, "tv", "#a9c6ff", 4.0, "tv"); s.put("ceramic_vase_03", -1.42, -2.12, .52, h=.30, layer="tv"); s.put("gaming_console", -.35, -2.08, .52, rz=170, layer="tv")
    arch(s, 1.20, -2.41, 1.02, 2.30, 1.55, .20, mat=wall, top=2.72, wide=1.24); s.box(.3, -4.6, -.1, 2.4, -2.30, .0, s._mats["salonfloor"]); s.box(-.2, -4.62, 0, 2.9, -4.55, 2.8, s.pbr("painted_plaster_wall", 2.4, "#c4b596", key="hallwall")); s.box(-.05, -4.6, 0, .05, -2.5, 2.8, s._mats["hallwall"]); s.box(2.45, -4.6, 0, 2.55, -2.5, 2.8, s._mats["hallwall"]); s.box(-.2, -4.6, 2.8, 2.9, -2.48, 2.9, s.plain("ceil", "#cfcac0", .9)); s.put("ceramic_vase_04", 1.95, -4.2, 0, h=.55); s.lamp("hall", (1.3, -3.6, 2.45), 42, "#ffc78a", size=.10)
    s.put("lantern_chandelier_01", -.45, .95, 2.0, h=.80); s.lamp("lamp", (-.45, .95, 1.92), 66, "#ffcb98", size=.10); [slab(s, (w, .03, h), (x, 2.425, zz), 0, s.plain("fr" + k, k, .5), bevel=.004) for x, zz, w, h, k in ((-1.35, 1.42, .62, .44, "#3a281c"), (.35, 1.45, .46, .60, "#6d4a24"), (1.55, 1.42, .50, .40, "#2a1f18"))]; [slab(s, (w - .1, .034, h - .1), (x, 2.423, zz + .05), 0, s.plain("pic" + k, k, .8)) for x, zz, w, h, k in ((-1.35, 1.42, .62, .44, "#7d8a78"), (.35, 1.45, .46, .60, "#b59a70"), (1.55, 1.42, .50, .40, "#5b6f7c"))]; s.put("potted_plant_04", 2.35, -1.75, 0, h=.75); s.put("Ottoman_01", 1.15, -.35, 0, rz=20, h=.36)
    s.world("#a9c4e6", 1.0, "day", seen=1.3); s.lamp("day", (-4.0, -.2, 2.4), 260, "#f6ead6", size=(1.3, 1.3), kind="AREA", to=(-.5, .6, .4)); s.lamp("day", (.2, .1, 2.72), 70, "#f2ead8", size=1.8, kind="AREA", to=(.2, .1, 0)); s.lamp("sun", (-7.2, -2.6, 4.6), 1700, "#ffd9a0", size=.12, kind="SPOT", to=(-.35, .55, .45), angle=22); s.lamp("moon", (-6.8, -2.4, 4.2), 700, "#8fb2ff", size=.2, kind="SPOT", to=(-.4, .5, .4), angle=24)
