"""The small courtyard of an old Moroccan house: zellige, horseshoe arches, a wall fountain with a brass tap, pots, the carved street door with a gap for its two leaves (Thing k03_gate) (film k03).
Light groups: sun, sky (the open roof; a dark blue level = night), lamp (lanterns)."""
from kit import *
from kit import _rot
from kit_k03 import *

EXPOSURE, FLOOR = 2.6, 0.0
SHOTS = {
    "court": ((2.35, -2.45, 1.70), (-1.0, 1.5, 1.35), 56, 1.25),
    "tap": ((-.85, -.75, 1.50), (-2.75, .62, .98), 38, 1.28),
    "gate": ((-.55, 2.1, 1.52), (.55, -3.0, 1.12), 46, 1.25),
}
PROBES = [(x, y) for x in (-1.9, -.6, .7, 1.9) for y in (-2.2, -1.0, .3, 1.7)] + [(.9, -3.4), (.9, -4.6)]
GATE = (.90, -2.98)                                                 # middle of the street door; leaves at x = GATE -+ .70


def pot(s, x, y, plant, h, c="#a85a34", r=.2):
    lathe(s, [(0, 0), (r * .62, 0), (r * .8, .12), (r, r * 1.5), (r * 1.12, r * 1.55), (r * 1.12, r * 1.75), (r * .95, r * 1.75), (r * .9, r * 1.6), (0, r * 1.6)], (x, y, 0), s.pbr("clay_plaster", .8, c, key="pot" + c), n=24, name="pot"); s.put(plant, x, y, r * 1.55, rz=(x * 97 + y * 31) % 360, h=h)


def build(s):
    W = s.pbr("painted_plaster_wall", 2.6, "#ecd9b8", key="cwall"); F = s.pbr(textures("k03_floor"), .8, "#e2d2bc", bump=.22, key="cfloor"); G = s.pbr(textures("k03_gebs"), .45, "#f0e4cc", bump=.9, key="trim"); cedar = s.pbr(textures("k03_cedar"), .5, "#c08a5c", bump=.8, key="cc"); Z = s.pbr(textures("k03_zellige"), .5, "#ffffff", bump=.25, key="czel"); wd = s.pbr("dark_wooden_planks", 1.2, "#8a6040", key="cw"); H = 3.25
    s.box(-4.6, -6.6, -.1, 4.6, 4.6, 0, F, name="floor")
    # four sides: north and west arches with a dark walk behind, south with the street door, east plain
    for k in range(3):
        arch(s, -2.0 + 2.0 * k, 2.95, 1.35, 2.62, 2.0, H, .30, "x", W, G)
    [column(s, x, 2.95, 1.30, s.plain("marble", "#d8d0c0", .3), G, .10) for x in (-1.0, 1.0)] if False else None
    s.box(-3.0, 4.45, 0, 3.0, 4.55, H, s.pbr("painted_plaster_wall", 2.0, "#c9a57c", key="cback")); s.box(-3.0, 2.95, H - .35, 3.0, 4.5, H - .25, wd); carved_door(s, -2.0, 4.42, 1.05, 2.1); carved_door(s, 2.0, 4.42, 1.05, 2.1); s.box(-.75, 4.40, 0, .75, 4.44, 1.0, Z); sofa(s, 0, 4.40, 1.5, 0, seed=5)
    s.wall((-2.95, 4.6), (-2.95, -3.1), H, W); s.wall((3.0, -3.1), (3.0, 4.6), H, W, [(3.55, 4.75, .95, 2.35)]); lattice(s, .45, 1.65, .95, 2.35, 3.04, wd, axis="y", pitch=.12, w=.016); s.box(3.02, .4, .9, 3.6, 1.7, 2.4, s.plain("dk", "#0c0806", .9)) if False else None
    s.wall((-3.1, -3.0), (3.1, -3.0), H, W, [(3.1 + GATE[0] - .70, 3.1 + GATE[0] + .70, 0, 2.36)]); arch(s, GATE[0], -2.96, 1.40, 2.36, 2.1, 2.95, .10, "x", W, G, over=1.02) if False else None
    for a, b, c, d, z0, z1 in ((GATE[0] - .86, GATE[0] - .70, -3.0, -2.86, 0, 2.50), (GATE[0] + .70, GATE[0] + .86, -3.0, -2.86, 0, 2.50), (GATE[0] - .86, GATE[0] + .86, -3.0, -2.86, 2.36, 2.52)):
        s.box(a, c, z0, b, d, z1, cedar, bevel=.01)
    s.box(GATE[0] - 1.05, -3.0, 2.52, GATE[0] + 1.05, -2.72, 2.60, wd, bevel=.01); [slab(s, (.10, .24, .22), (GATE[0] + u, -2.86, 2.30 + .0), 0, wd, bevel=.02) for u in (-.92, .92)]
    dado(s, -2.95, -3.0, 3.0, 2.8, 1.18, "wes", holes={"s": [(GATE[0] - .86, GATE[0] + .86)]}); frieze(s, -2.95, -3.0, 3.0, 2.8, 2.78, .30, "wes")
    for x in (-3.0, -1.0, 1.0, 3.0):                                # zellige on the posts between the arches
        s.box(max(x - .30, -2.95), 2.775, 0, min(x + .30, 3.0), 2.80, 1.18, Z)
    # upper floor: a wooden rail, wall, open sky
    s.box(-3.1, 2.62, H, 3.1, 3.2, H + .14, cedar); s.box(-3.12, -3.1, H, -2.62, 3.1, H + .14, cedar); s.box(2.70, -3.1, H, 3.12, 3.1, H + .14, cedar); s.box(-3.1, -3.12, H, 3.1, -2.7, H + .14, cedar)
    for i in range(38):
        slab(s, (.04, .04, .85), (-2.95 + i * .16, 2.70, H + .14), 0, wd)
    s.box(-3.0, 2.66, H + .98, 3.0, 2.76, H + 1.05, wd); s.box(-3.1, 4.4, H, 3.1, 4.6, H + 3.2, W); s.box(-3.4, -3.1, H, -3.1, 4.6, H + 3.2, W); s.box(3.1, -3.1, H, 3.4, 4.6, H + 3.2, W); s.box(-3.4, -3.4, H, 3.4, -3.1, H + 1.4, W); [s.box(-1.5 + 2.4 * k, 4.36, H + .5, -.5 + 2.4 * k, 4.41, H + 2.0, wd) for k in range(2)]
    # the wall fountain
    y = .62; s.box(-2.95, y - .72, 0, -2.90, y + .72, 2.05, s.pbr(textures("k03_zellige_green"), .42, "#ffffff", bump=.25, key="fz")); arch(s, -2.90, y, 1.10, 1.92, 1.62, 2.24, .10, "y", G, s.pbr(textures("k03_zellige"), .3, "#ffffff", bump=.25, key="fz2"), over=1.08)
    s.box(-2.92, y - .62, 0, -2.42, y + .62, .52, Z, bevel=.01); s.box(-2.92, y - .68, .52, -2.36, y + .68, .58, s.plain("marble", "#d8d0c0", .3), bevel=.012); s.box(-2.86, y - .52, .575, -2.46, y + .52, .585, s.plain("water", "#0e2a2c", .04))
    b = s.plain("brass", "#a8792e", .32, 1.0); o = lathe(s, [(0, 0), (.045, 0), (.045, .012), (.02, .02), (.017, .10), (.022, .12), (.022, .16), (0, .165)], (-2.86, y, 1.12), b, n=14, name="tap"); o.rotation_euler = (0, rad(90), 0); slab(s, (.026, .026, .07), (-2.72, y, 1.05), 0, b, bevel=.008); slab(s, (.012, .10, .012), (-2.75, y, 1.17), 0, b, bevel=.004)
    s.put("brass_pot_01", -2.62, y + .36, .58, h=.17); s.box(-2.50, y - .50, .58, -2.40, y - .40, .61, s.plain("soap", "#b9b27a", .5), bevel=.012); s.put("wooden_bucket_01", -2.12, y - .62, 0, h=.33); s.cloth(-2.94, y + .82, -2.90, y + 1.10, 1.5, s.pbr("rough_linen", .6, "#d9d2c2", key="towel"), drop=.02) if False else curtain(s, y + .86, y + 1.16, 1.02, 1.55, -2.86, s.pbr("rough_linen", .6, "#c9bfa6", key="towel"), axis="y", folds=3, depth=.02)
    # pots and plants, a bench, a bicycle pump of daily life: basket, jug, slippers, washing line above
    def green(m, x, y, h, base=0.0, a=0):
        s.put(m, x, y, base, rz=a, h=h)
    green("potted_plant_01", 2.45, 2.25, 1.25); green("potted_plant_02", -2.52, 2.15, 1.05); green("pachira_aquatica_01", 2.50, -2.42, 1.9, a=40); green("potted_plant_04", 2.62, -1.62, .55); green("calathea_orbifolia_01", -2.45, -2.42, .95); green("potted_plant_04", -2.62, -1.72, .5, a=70)
    lathe(s, [(0, 0), (.11, 0), (.12, .02), (.20, .18), (.215, .30), (.17, .44), (.085, .53), (.08, .58), (.11, .62), (.10, .62), (.07, .57), (0, .55)], (2.55, 1.62, 0), s.pbr("clay_plaster", .6, "#a85a34", key="jar"), name="jar"); s.put("wicker_basket_01", -2.55, 1.62, 0, h=.30); s.put("painted_wooden_bench", 2.66, -.35, 0, rz=-90, h=.45); s.box(2.5, -.7, .45, 2.9, .05, .50, s.pbr(textures("k03_brocade"), .8, "#ffffff", bump=.3, key="k03_brocades"), bevel=.02); [shoe(s, x, yy, 0, a, "#c9a23c", slipper=True) for x, yy, a in ((-.52, 2.35, 12), (-.40, 2.33, -4), (.35, 2.40, 170))]; rug(s, .1, .35, 1.5, 2.3, 4, z=.012)
    lantern(s, .1, 3.65, 2.0, "lamp", 28, chain=H - .35); lantern(s, 2.0, 3.70, 2.05, "lamp", 14, chain=H - .35, r=.12, h=.34); o = slab(s, (.10, .16, .24), (GATE[0] - 1.25, -2.92, 1.95), 0, b); s.glow(slab(s, (.09, .10, .18), (GATE[0] - 1.25, -2.80, 1.98), 0, None), "lamp", "#ffb45a", 9); s.lamp("lamp", (GATE[0] - 1.25, -2.66, 2.05), 16, "#ffae5c", size=.08)
    # the lane outside
    s.box(-4, -5.6, 0, 5, -5.4, 4.6, s.pbr("clay_plaster", 2.2, "#c98a62", key="lane")); s.box(-4, -5.55, 0, 5, -5.38, .9, s.pbr("clay_plaster", 2.2, "#8a4a34", key="laneb"))
    s.world("#bcd0ec", 1.5, "sky", seen=1.2); s.lamp("sun", (0, 0, 0), 9, "#ffd8a4", size=.6, kind="SUN", to=(-.50, .52, -.86))
