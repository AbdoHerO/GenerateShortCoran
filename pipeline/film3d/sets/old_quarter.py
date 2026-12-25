"""A poor quarter of an old Moroccan port town: worn white and ochre walls, blue doors, wires, a lane with one weak lamp that ends at a wall; round the corner the wider street with the family's house. Day, dusk, night (film k04)."""
from kit_k04 import *
from kit_k04 import _rot

EXPOSURE, FLOOR, CENTRE, RADIUS = 2.6, 0.0, (0.0, 2.0, 1.4), 10.5
SHOTS = {
    "lane": ((.45, -6.6, 1.5), (-.25, 5.0, 1.45), 42, 1.22),
    "wall": ((-1.05, 1.2, 1.35), (.95, 7.2, 1.15), 44, 1.22),
    "home": ((-7.4, -10.9, 1.6), (-1.6, -7.35, 1.55), 46, 1.2),
}
PROBES = [(x, y) for x in (-.9, .8) for y in (-5.2, -3, -.8, 1.4, 3.6, 5.8)] + [(-6, -10), (-4.2, -9), (-2.4, -9.4), (0, -9), (-3, -8.4), (2.5, -10)]


def house_door(s, x, y, axis, col, w=.95, h=2.1, layer="back", seed=1, frame="#b9a27c", side=-1):
    """A closed old wooden door with nails in a stone frame on the face of a wall (side = which way it looks along the other axis)."""
    m = s.pbr("rough_wood", 1.0, col, key="od" + col, gain=1.3, rough=.6); f = s.pbr("rough_plaster_brick" if False else "white_rough_plaster", 1.2, frame, key="odf" + frame); k = s.plain("nail", "#3a3128", .5, .6)
    def b(a, d, z, wa, wd, hz, mat, bv=.006):                       # a along the wall, d out of it
        slab(s, (wa, wd, hz) if axis == "x" else (wd, wa, hz), (x + a, y + side * d, z) if axis == "x" else (x + side * d, y + a, z), 0, mat, layer, bv)
    b(-w / 2 - .09, .03, 0, .18, .12, h + .16, f, .015); b(w / 2 + .09, .03, 0, .18, .12, h + .16, f, .015); b(0, .03, h, w + .36, .12, .18, f, .015); b(0, .12, 0, w + .3, .30, .09, f, .02)
    for sg in (-1, 1):
        b(sg * w / 4, .015, .09, w / 2 - .012, .05, h - .09, m); [b(sg * w / 4, .045, z, w / 2 - .06, .012, .05, m, .002) for z in (.2, .75, 1.3, 1.85)]; [b(sg * w / 4 + d, .055, z + .015, .022, .016, .022, k, .005) for z in (.2, .75, 1.3, 1.85) for d in (-.13, 0, .13)]
    b(.06, .07, 1.02, .03, .05, .12, k, .01)


def build(s):
    r = np.random.default_rng(5); A, B, C, D = (s.pbr(t, sz, c, key="wq" + c, bump=.8) for t, sz, c in (("white_rough_plaster", 2.6, "#c3b79e"), ("medieval_wall_01", 3.0, "#c4b08c"), ("white_rough_plaster", 2.6, "#b98f62"), ("concrete_wall_006", 3.0, "#b0a690"))); st = s.pbr("cobblestone_floor_04", 2.4, "#8f887c", rough=.5, key="cobble", bump=.9)
    s.box(-16, -16, -.2, 16, -7.2, -.02, s.pbr("asphalt_02", 3.2, "#75767a", rough=.5, key="street", bump=.8)); s.box(-1.7, -7.4, -.2, 1.7, 12, 0, st); s.box(-16, -7.9, -.1, 16, -7.2, .07, s.pbr("rough_concrete", 1.4, "#a29c90", key="kerb"), bevel=.02); s.box(-16, -14.5, -.1, 16, -13.6, .08, s._mats["kerb"], bevel=.02); s.box(-1.3, -7.95, -.1, 1.3, -7.15, .02, st)
    # the lane x -1.5 .. 1.5, y -7.2 .. 8; at its end a wall and a turn to the left
    for x, y0, y1, h, m, t in ((-1.5, -7.2, -3.2, 5.6, A, .5), (-1.5, -3.2, 1.0, 6.6, C, .55), (-1.5, 1.0, 5.6, 5.2, A, .5), (1.5, -7.2, -1.6, 6.2, B, .5), (1.5, -1.6, 3.4, 5.0, A, .55), (1.5, 3.4, 8.4, 6.6, D, .5)):
        g = 1 if x > 0 else -1; s.box(*sorted((x - .02 * (t > .5) * g, x + 3 * g))[:1], y0, -.1, sorted((x - .02 * (t > .5) * g, x + 3 * g))[1], y1, h, m); s.box(*sorted((x - .015 * g, x + .1 * g))[:1], y0, 0, sorted((x - .015 * g, x + .1 * g))[1], y1, .75, s.plain("skirt" + str(len(s._mats) % 3), ("#4f7f9a", "#6d5a48", "#5b7f8f")[int(y0 * 3) % 3], .7))
    s.box(-6, 8.0, -.1, 4.6, 8.6, 4.6, D); s.box(-6, 5.6, -.1, -1.5, 5.7, .0, st); s.box(-7, 5.6, -.15, 1.6, 8.1, 0, st); s.box(-6, 4.9, -.1, -4.4, 5.6, 5.0, A) if False else None
    house_door(s, -1.5, -4.9, "y", "#2f6f96", side=1, seed=2); house_door(s, 1.5, .8, "y", "#3d7a5a", side=-1, seed=3); house_door(s, -1.52, 2.9, "y", "#7a4a2c", side=1, seed=4); house_door(s, 1.5, -5.6, "y", "#5a3a28", side=-1, seed=5, w=1.3, h=2.3)
    ir = s.plain("iron", "#201d1b", .6, .4)
    for x, y, z, w, h in ((-1.5, -1.6, 2.5, .8, 1.1), (1.5, -3.4, 2.6, .75, 1.0), (1.5, 2.3, 2.4, .7, .9), (-1.5, 4.4, 2.5, .7, 1.0), (1.5, 5.9, 2.7, .8, 1.1), (-1.5, -6.2, 3.0, .7, 1.0)):
        g = 1 if x > 0 else -1; q = x - .02 * g; s.box(*sorted((q, q - .03 * g))[:1], y - w / 2 - .07, z - .07, sorted((q, q - .03 * g))[1], y + w / 2 + .07, z + h + .07, s.plain("wf", "#b9b2a0", .7)); s.box(*sorted((q - .03 * g, q - .036 * g))[:1], y - w / 2, z, sorted((q - .03 * g, q - .036 * g))[1], y + w / 2, z + h, s.plain("wdark", "#0b0e12", .25)); pipes(s, [(np.array([(q - .09 * g, y - w / 2 + w * i / 5, z), (q - .13 * g, y - w / 2 + w * i / 5, z + h * .4), (q - .06 * g, y - w / 2 + w * i / 5, z + h)]), np.full(3, .008)) for i in range(6)] + [(np.array([(q - .10 * g, y - w / 2, z + k), (q - .10 * g, y + w / 2, z + k)]), np.full(2, .007)) for k in (.05, h * .5, h - .05)], ir, "back", 6, "grille")
    W = []
    for y0, y1, z0, z1, x0, x1 in ((-6.8, 7.8, 4.4, 4.2, -1.42, -1.42), (-6.8, 7.8, 4.52, 4.3, -1.42, -1.42), (-4.0, -1.0, 4.4, 4.7, -1.42, 1.42), (1.6, 3.2, 4.3, 4.6, -1.42, 1.42), (-7.0, 7.9, 4.1, 4.4, 1.42, 1.42)):
        q = np.linspace(0, 1, 14); W.append((np.stack([x0 + (x1 - x0) * q, y0 + (y1 - y0) * q, z0 + (z1 - z0) * q - .28 * np.sin(q * np.pi) - .03 * np.sin(q * 25) * (abs(x1 - x0) < .1)], -1), np.full(14, .010)))
    pipes(s, W, s.plain("wire", "#17171a", .7), "back", 6, "wire"); pipes(s, [(np.array([(1.43, 3.2, 0), (1.43, 3.2, 4.9)]), np.full(2, .045)), (np.array([(-1.43, -3.05, 0), (-1.43, -3.05, 5.4)]), np.full(2, .04))], s.plain("drain", "#6d6a62", .6, .3), "back", 10)
    [slab(s, (.02, .9, .6), (-1.40, 3.95 + .02, 3.3), 0, s.pbr("cotton_jersey", .5, "#a63d30", key="wash1"), "back")] if False else None
    for i, (y, c) in enumerate(((-.2, "#b5b0a0"), (.45, "#6f8a96"), (1.0, "#a86a4a"))):   # washing on a line high up
        curtain(s, -.95 + i * .62, -.45 + i * .62, 3.25, 3.9 + .02 * i, -.6, s.pbr("cotton_jersey", .5, c, key="wash" + c), folds=3, depth=.02, seed=i)
    pipes(s, [(np.array([(-1.45, -.6, 3.98), (0, -.6, 3.90), (1.45, -.6, 3.98)]), np.full(3, .005))], s._mats["wire"], "back", 5)
    s.put("trashbag", 1.12, 1.75, 0, rz=30, h=.5); s.put("trashbag", 1.2, 2.25, 0, rz=140, h=.38); s.put("plastic_crate_01", -1.18, 3.75, 0, rz=8, h=.30); s.put("plastic_crate_01", -1.16, 3.78, .30, rz=-6, h=.30); s.put("wooden_crate_02", 1.12, 6.6, 0, rz=12, h=.5); s.put("wooden_barrels_01", -5.0, 7.3, 0, rz=30, h=.9); s.put("cardboard_box_01", 1.1, -2.6, 0, rz=24); s.put("potted_plant_04", -1.2, -3.9, 0, h=.62); s.put("street_lamp_01", -1.32, .95, 0, h=4.0) if False else None
    pipes(s, [(np.array([(-1.5, .95, 3.35), (-1.2, .95, 3.55), (-.72, .95, 3.52)]), np.full(3, .022))], ir, "back", 8); lathe(s, [(.03, .16), (.10, .12), (.15, 0), (.13, 0), (.02, .10)], (-.72, .95, 3.36), ir, "back", 24); o = lathe(s, [(.001, 0), (.05, .02), (.06, .06), (.03, .11)], (-.72, .95, 3.33), None, "back", 20); s.glow(o, "lamp", "#ffb45e", 40); s.lamp("lamp", (-.72, .95, 3.28), 300, "#ffa850", size=.07, kind="SPOT", to=(-.55, .95, 0), angle=140, blend=.5); s.lamp("lamp", (-.72, .95, 3.2), 26, "#ffa850", size=.07)
    # the street with the family's house (its face at y = -7.2, x -5.6 .. -1.6)
    s.box(-9.6, -7.2, 0, -5.2, -1, 6.4, C); s.box(-5.2, -7.22, 0, -1.48, -1, 6.9, s.pbr("white_rough_plaster", 2.6, "#d3c9b4", key="homewall")); s.box(-5.22, -7.25, 0, -1.46, -7.2, .72, s.pbr("old_mosaic_floor", 1.0, "#7fa39b", key="homez", rough=.3)); s.box(1.5, -7.2, 0, 16, -1, 5.8, D); s.box(-16, -7.2, 0, -9.6, -1, 5.0, A); house_door(s, -2.55, -7.22, "x", "#6d4327", w=1.15, h=2.25, side=-1); s.box(-3.45, -7.75, 2.85, -1.65, -7.2, 2.95, s.pbr("roof_tiles" if False else "terracotta" if False else "patterned_terracotta_tiling", .5, "#4f7a56", key="awn"), bevel=.02)
    for x, z in ((-4.3, 1.25), (-4.3, 4.2), (-2.5, 4.2), (-7.6, 1.4), (3.4, 1.4), (6.4, 1.4), (-7.4, 4.1), (3.4, 4.2), (6.4, 4.2)):
        o = s.box(x - .5, -7.235, z, x + .5, -7.23, z + 1.2, None if -5 < x < -2 else s._mats["wdark"]); m = s._mats["wf"]; [s.box(*q, m) for q in ((x - .57, -7.28, z - .07, x + .57, -7.2, z), (x - .57, -7.28, z + 1.2, x + .57, -7.2, z + 1.27), (x - .57, -7.28, z, x - .5, -7.2, z + 1.2), (x + .5, -7.28, z, x + .57, -7.2, z + 1.2))]; pipes(s, [(np.array([(x - .5 + i / 7, -7.30, z), (x - .5 + i / 7, -7.34, z + .5), (x - .5 + i / 7, -7.28, z + 1.2)]), np.full(3, .008)) for i in range(8)], ir, "back", 6)
        if -5 < x < -2:
            s.glow(o, "window", "#ffb868", 2.2)
    s.lamp("window", (-4.3, -7.5, 1.9), 22, "#ffb868", size=(1, 1), kind="AREA", to=(-4.3, -9.5, .4)); s.lamp("window", (-2.55, -7.6, 2.7), 24, "#ffc27a", size=.06); [s.box(-16, -20, 0, 16, -14.5, 6.0, B)]; car(s, -.1, -8.75, 0, 90, "#8f979b"); car(s, 6.5, -13.0, 0, -88, "#5a2f2a")
    T = oak(s, 71, 4.6, 1.7, .11, 9000, .09, ("#38502a", "#6d8040"), "#9a9080", .40, "citrus"); [s.put(T, x, -13.95, .05, rz=x * 40, layer="back") for x in (-9.5, 3.0, 8.5)]; pipes(s, [(np.array([(-6.4, -14.1, 0), (-6.4, -14.1, 5.4), (-6.0, -13.6, 5.9), (-5.2, -12.9, 5.95)]), np.array([.07, .05, .04, .035]))], ir, "back", 10); o = s.box(-5.35, -13.05, 5.86, -4.95, -12.75, 5.92, None); s.glow(o, "street", "#ffb45e", 30); s.lamp("street", (-5.15, -12.9, 5.8), 700, "#ffa850", size=.12, kind="SPOT", to=(-4.4, -10.2, 0), angle=130, blend=.6)
    s.world("kloofendal_48d_partly_cloudy_puresky", 1.0, "sky", turn=90); s.lamp("sun", (0, 0, 0), 5.0, "#ffdcae", size=.5, kind="SUN", to=(.38, .52, -.76)); s.lamp("moon", (0, 0, 0), 1.0, "#9dbcff", size=1.0, kind="SUN", to=(.30, .55, -.78))
