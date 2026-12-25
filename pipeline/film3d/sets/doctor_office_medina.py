"""A doctor's room on a rainy day: desk, two chairs, a couch behind a curtain, a light box, a cabinet, blinds (film k03; good for any doctor's or official's room).
Light groups: day (cold, through the blinds), sky, lamp (desk lamp), box (the light box on the wall)."""
from kit import *
from kit import _rot
from kit_k03 import *

EXPOSURE, FLOOR = 3.0, 0.0
SHOTS = {
    "desk": ((-1.65, -1.35, 1.40), (.85, .95, .92), 42, 1.25),
    "wide": ((1.95, -1.75, 1.62), (-.75, 1.10, .95), 52, 1.25),
    "chair": ((1.35, 1.35, 1.34), (-.55, -.75, .95), 42, 1.25),
}
PROBES = [(x, y) for x in (-1.5, -.5, .5, 1.5) for y in (-1.3, -.4, .5, 1.3)]
X0, X1, Y0, Y1, H = -2.2, 2.2, -2.0, 2.0, 2.8


def build(s):
    s.room(X0, Y0, X1, Y1, H, wall=s.pbr("painted_plaster_wall", 2.4, "#c6d2cc", key="dwall"), floor=s.pbr("floor_tiles_06", 1.4, "#b8b4aa", key="dfloor", rough=.3), skirting="#7c8a86", holes={"e": [(1.05, 2.75, .95, 2.2)], "s": [(2.75, 3.65, 0, 2.05)]})
    s.box(X0, Y0, 0, X0 + .012, Y1, 1.1, s.plain("half", "#7f9a96", .35)); s.box(X0, Y1 - .012, 0, X1, Y1, 1.1, s.plain("half", "#7f9a96", .35)); window(s, -.75, .95, .95, 2.2, X1, axis="y", bars=1, frame="#d8d6cc"); blinds(s, -.72, .92, .98, 2.2, X1 - .03, down=.9, tilt=38, axis="y", col="#d2d0c4")
    # the desk, slantwise before the window
    w = s.pbr("rough_wood", 1.2, "#7a5236", key="ddesk"); slab(s, (.78, 1.62, .04), (.80, .55, .72), 0, w, bevel=.008); [slab(s, (.70, .42, .72), (.80, .55 + d, 0), 0, w, bevel=.006) for d in (-.56, .56)]; slab(s, (.02, 1.5, .5), (.46, .55, .2), 0, w); z = .76
    s.put("desk_lamp_arm_01", 1.02, 1.18, z, rz=-130, h=.46); s.lamp("lamp", (.88, 1.02, 1.12), 11, "#ffcf98", size=.05, kind="SPOT", to=(.74, .70, z), angle=115, blend=.8); s.put("clipboard", .62, .60, z, rz=82); [slab(s, (.17, .235, .010), (.98, .10, z + .010 * i), 12 - 15 * i, s.plain("nb" + c1, c1, .7), bevel=.002) for i, c1 in enumerate(("#e4e0d4", "#4a6a62"))]; s.put("stationery_supplies", 1.05, .72, z, rz=30) if False else None; s.put("vintage_telephone_wall_clock", 0, 0, 0) if False else None; lathe(s, [(0, 0), (.036, 0), (.040, .10), (.037, .10), (.034, .008), (0, .008)], (1.05, .40, z), s.plain("mug", "#2f5a6a", .35), n=18); [slab(s, (.007, .007, .17), (1.05 + .012 * i, .40 + .01 * i, z + .01), 0, s.plain("pen" + c1, c1, .5), tilt=(7 * i - 6, 5 - 6 * i)) for i, c1 in enumerate(("#a83a2c", "#1d3a7a", "#2c2c2c"))]; pile(s, .62, 1.12, z, 3, 80, seed=9, w=.20, d=.28)
    s.put("round_spectacles", .60, .34, z, rz=100)
    # stethoscope on the desk: a dark cord and a bright disc
    t = np.linspace(0, 1, 26); P = np.stack([.88 + .10 * np.sin(t * 7), .62 + .22 * (t - .5) + .05 * np.cos(t * 9), np.full(26, z + .008)], -1); rb = s.plain("rubber", "#15171c", .5)
    for a, b in zip(P[:-1], P[1:]):
        d = b - a; slab(s, (np.hypot(*d[:2]) + .006, .009, .009), (*((a + b) / 2)[:2], z), math.degrees(math.atan2(d[1], d[0])), rb, bevel=.003, name="cord")
    lathe(s, [(0, 0), (.024, 0), (.024, .008), (.014, .014), (0, .014)], tuple(P[0] * [1, 1, 0] + [0, 0, z]), s.plain("chrome", "#c8c8c8", .15, 1.0), n=20)
    # the couch and its curtain, a steel cabinet, a cupboard with bottles, the light box, frames, a coat stand, a plant, a basin
    s.box(-2.12, .35, .0, -1.42, .40, .62, s.plain("steel", "#b9bcbd", .3, .8)); s.box(-2.12, 1.75, .0, -1.42, 1.80, .62, s.plain("steel", "#b9bcbd", .3, .8)); s.box(-2.14, .10, .58, -1.40, 1.92, .70, s.plain("couch", "#23464e", .4), bevel=.03); s.box(-2.10, 1.42, .70, -1.44, 1.90, .80, s.plain("couch", "#23464e", .4), bevel=.03); s.cloth(-2.12, .15, -1.40, 1.35, .705, s.pbr("cotton_jersey", .8, "#dfe4e2", key="paper"), drop=.10, wave=.02, seed=2); cu = s.pbr("rough_linen", .8, "#a8c0ba", key="cub"); curtain(s, -.10, .52, .25, 2.12, -1.22, cu, axis="y", folds=5, depth=.05, seed=4); s.box(-1.235, -.2, 2.12, -1.205, 1.98, 2.15, s.plain("steel", "#b9bcbd", .3, .8))
    s.put("drawer_cabinet", -.55, 1.72, 0, rz=0, h=1.05); s.put("medical_box", -.72, 1.70, 1.05, rz=8, h=.2); s.put("industrial_microscope", -.32, 1.70, 1.05, rz=-20, h=.34); shelf(s, .55, 1.84, w=1.05, h=1.9, d=.28, n=5, col="#8a8f8c", seed=6, fill=.75); s.box(-1.05, 1.965, 1.45, -.20, 1.995, 1.95, s.plain("boxf", "#c8ccc8", .4), bevel=.006) ; g = s.box(-1.01, 1.955, 1.49, -.24, 1.966, 1.91, None); s.glow(g, "box", "#dfeeff", 2.6); s.lamp("box", (-.62, 1.86, 1.70), 9, "#dfeeff", size=(.75, .4), kind="AREA", to=(-.62, 0, 1.5))
    for x, dark in ((-.82, "#202a32"), (-.44, "#26323a")):          # two pictures of bones on the light box (soft shapes)
        s.box(x - .14, 1.948, 1.52, x + .14, 1.954, 1.88, s.glass("film" + dark, (.18, .24, .30))); [slab(s, (.09 - .012 * abs(i - 2), .004, .012), (x, 1.945, 1.58 + i * .05), 0, s.plain("bone", "#b8ccd8", .8)) for i in range(5)]
    s.put("fancy_picture_frame_01", -2.17, -.85, 1.55, rz=90, h=.45); s.put("wall_clock", 1.35, 1.97, 2.12, h=.3); s.put("potted_plant_04", 1.82, 1.62, 0, h=.75); s.put("metal_trash_can", 1.30, -.55, 0, h=.34); s.put("metal_stool_02", -1.02, .75, 0, h=.5)
    doorway(s, -.98, Y0 - .06, .90, 2.05, col="#d2cfc4"); slab(s, (.88, .045, 2.03), (-.98, Y0 - .06, 0), 0, s.plain("dleaf", "#aeb8b2", .5), bevel=.004); s.put("vintage_crutches_01", -1.98, -1.75, 0, rz=60, h=1.2, tilt=(0, -7)) if False else None
    s.box(X1 + 4, -9, -3, X1 + 4.2, 9, 5, s.plain("oppo", "#8a8478", .9)); s.world("#a8b8c8", 1.2, "sky", seen=1.4); s.lamp("sky", (X1 - .12, .1, 1.62), 60, "#c4d6ea", size=(1.5, 1.1), kind="AREA", to=(0, .1, 1.0)); s.lamp("day", (5.6, -1.6, 4.2), 900, "#cfe0f4", size=.5, kind="SPOT", to=(-.2, .5, .7), angle=36)
