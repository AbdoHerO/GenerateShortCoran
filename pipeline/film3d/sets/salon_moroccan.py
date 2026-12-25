"""The sitting room of a Moroccan family: low sofas on three sides, tea table, carved plaster, cedar ceiling, brass lantern, curtains at the door to the courtyard (film k03).
Light groups: sun (low, through the window), sky (soft window light), lamp (lantern, table lamp)."""
from kit import *
from kit import _rot
from kit_k03 import *

EXPOSURE, FLOOR = 3.2, 0.0
SHOTS = {
    "wide": ((2.25, -1.70, 1.58), (-1.15, .95, .92), 52, 1.25),
    "sofa": ((.42, -1.35, 1.18), (-.95, 1.40, .80), 40, 1.28),
    "west": ((1.75, 1.00, 1.34), (-2.30, -.25, .92), 42, 1.25),
    "tea": ((-.30, -1.40, .82), (-.62, 1.70, .86), 46, 1.25),
    "door": ((-1.75, 1.15, 1.36), (1.95, -1.65, 1.02), 48, 1.25),
}
PROBES = [(x, y) for x in (-1.7, -.6, .5, 1.6) for y in (-1.4, -.4, .5, 1.2)]
X0, X1, Y0, Y1, H = -2.5, 2.5, -2.0, 2.0, 3.0


def build(s):
    wall = s.pbr("painted_plaster_wall", 2.4, "#f4e4c4", key="swall"); s.room(X0, Y0, X1, Y1, H, wall=wall, floor=s.pbr(textures("k03_floor"), .72, "#d8c6b0", bump=.22, key="lfloor"), ceil=s.plain("cl", "#3a261a", .9), skirting=None, holes={"w": [(1.35, 2.65, 1.05, 2.35)], "e": [(2.35, 3.55, 0, 2.3)]})
    beams(s, X0, Y0, X1, Y1, H - .14, 12, "y"); frieze(s, X0, Y0, X1, Y1, H - .52, .34); dado(s, X0, Y0, X1, Y1, 1.0, "nswe", "k03_zellige", holes={"e": [(-1.60, -.32)]})
    # window in the west with a curtain, the sun falls through a lattice
    wd = s.pbr("dark_wooden_planks", 1.0, "#8a6040", key="lat"); lattice(s, -.65, .65, 1.05, 2.35, -2.56, wd, axis="y", pitch=.13, w=.016); window(s, -.65, .65, 1.05, 2.35, X0, frame="#6b4a30", bars=1, axis="y", depth=-.12, sill=True)
    lin = s.pbr("rough_linen", .7, "#d9b26a", key="scur"); curtain(s, -1.12, -.62, .95, 2.55, X0 + .12, lin, axis="y", folds=5, seed=2); curtain(s, .62, 1.12, .95, 2.55, X0 + .12, lin, axis="y", folds=5, seed=5); o = s.box(X0 + .08, -1.25, 2.56, X0 + .11, 1.25, 2.59, s.plain("brass", "#a8792e", .32, 1.0), bevel=.01)
    # sofas on three sides
    sofa(s, -.05, Y1 - .02, 4.8, 0, seed=2, tex="k03_brocade_blue", cushions=[(-1.55, "#a5402c"), (-.45, "#c9962e"), (.75, "#a5402c"), (1.75, "#c9962e")]); sofa(s, X0 + .02, -.35, 3.1, 90, seed=6, tex="k03_brocade_blue", cushions=[(-.7, "#c9962e"), (.6, "#a5402c")]); sofa(s, -.35, Y0 + .02, 3.3, 180, seed=8, tex="k03_brocade_blue", cushions=[(.4, "#c9962e")])
    rug(s, -.35, .0, 2.0, 2.9, 90, seed=6, ground=(96, 30, 32)); tray_table(s, -.45, .12, "table", r=.46, rz=-20)
    s.put("small_wooden_table_01", 2.18, 1.35, 0, rz=90, h=.55); s.put("vintage_radio_transceiver", 2.2, 1.35, .55, rz=-90, h=.24) if False else s.put("brass_vase_03", 2.2, 1.35, .55, h=.34)
    # the door to the courtyard: arch, curtains drawn aside, light behind
    arch(s, X1 + .02, -.96, 1.10, 2.26, 1.34, 2.42, .16, "y", wall, s.pbr(textures("k03_gebs"), .4, "#f0e4cc", bump=.9, key="trim"), over=1.05); vel = s.pbr("cotton_jersey", .8, "#7a2420", key="velvet"); curtain(s, -1.62, -1.32, .02, 2.45, X1 - .10, vel, axis="y", folds=4, depth=.05, seed=3); curtain(s, -.60, -.28, .02, 2.45, X1 - .10, vel, axis="y", folds=4, depth=.05, seed=7); s.box(X1 - .12, -1.75, 2.46, X1 - .08, -.15, 2.49, s.plain("brass", "#a8792e", .32, 1.0), bevel=.01)
    s.box(X1 + .1, -3.2, -.1, 5.6, 1.6, 0, s.pbr(textures("k03_floor"), .8, "#e2d2bc", bump=.22, key="cfloor")); s.box(5.2, -3.4, 0, 5.4, 1.8, 3.2, s.pbr("painted_plaster_wall", 2.6, "#ecd9b8", key="cwall")); s.box(5.16, -3.4, 0, 5.2, 1.8, 1.1, s.pbr(textures("k03_zellige"), .5, "#ffffff", bump=.25, key="czel")); s.put("potted_plant_01", 4.75, -1.15, 0, h=1.15); s.lamp("sky", (4.0, -.9, 3.1), 90, "#dbe6f6", size=1.8, kind="AREA", to=(4.0, -.9, 0))
    # walls: pictures without people or words, a clock, a mirror; a television of the family
    s.put("wall_clock", .55, 1.96, 1.78, rz=0, h=.34); s.put("fancy_picture_frame_02", -1.35, 1.965, 1.55, rz=0, h=.5); s.put("ornate_mirror_01", .9, -1.965, 1.45, rz=180, h=.78); s.put("brass_candleholders", 1.62, 1.55, .40, h=.3) if False else None
    s.put("modern_wooden_cabinet", 2.2, .45, 0, rz=-90, h=.62) if False else None; s.put("Television_01", 2.12, .55, .5, rz=-62, h=.42); slab(s, (.5, .8, .5), (2.2, .52, 0), 0, s.pbr(textures("k03_cedar"), .5, "#c08a5c", bump=.8, key="cc"), bevel=.01)
    lantern(s, -.45, .12, 2.02, "lamp", 42, chain=H - .14, r=.19, h=.52); s.put("vintage_oil_lamp", 2.2, 1.62, .55, h=.34) if False else None
    s.world("#b9cce8", 1.2, "sky", seen=1.2); s.lamp("sky", (X0 + .30, 0, 1.7), 70, "#cfdcf0", size=(1.2, 1.2), kind="AREA", to=(1, 0, .6)); s.lamp("sun", (0, 0, 0), 26, "#ffcb8c", size=.6, kind="SUN", to=(.86, .28, -.42))
