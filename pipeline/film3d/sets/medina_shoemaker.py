"""A narrow lane of a Moroccan medina with the tiny shop of a shoemaker: red clay walls, reed roof with stripes of sun, arches, studded doors, baskets and rugs; at night one lantern (film k03).
Light groups: sun, sky (a dark blue level = night), bulb (the shop), lantern (the lane at night)."""
from kit import *
from kit import _rot
from kit_k03 import *

EXPOSURE, FLOOR = 2.6, 0.0
SHOTS = {
    "lane": ((-.35, -6.2, 1.62), (.25, 1.5, 1.42), 46, 1.25),
    "shop": ((-1.12, -1.55, 1.56), (1.75, 1.05, 1.02), 46, 1.28),
    "inside": ((3.25, 1.78, 1.64), (.05, .50, 1.20), 52, 1.25),
    "bench": ((.92, .30, 1.42), (1.72, 1.15, .80), 36, 1.28),
    "corner": ((.15, 5.6, .66), (-.28, -3.5, 1.32), 46, 1.25),
}
PROBES = [(x, y) for x in (-.7, .6) for y in (-4.6, -3, -1.6, -.2, 1.2, 2.8, 4.4, 6)] + [(1.75, 1.0), (2.5, 1.0), (2.5, 1.7)]
L, R, N, S_ = -1.35, 1.35, 9.0, -8.0


def build(s):
    clay = s.pbr("clay_plaster", 2.4, "#d0845c", key="red"); clay2 = s.pbr("clay_plaster", 2.0, "#e0b184", key="ochre"); low = s.pbr("clay_plaster", 1.6, "#8a4a34", key="low"); wd = s.pbr("dark_wooden_planks", 1.2, "#8a6040", key="w1"); old = s.pbr("weathered_brown_planks", 1.2, "#a88260", key="w2"); G = s.pbr(textures("k03_gebs"), .4, "#e8d6b8", bump=.9, key="trim")
    s.box(-6, S_ - 2, -.12, 6, N + 4.4, 0, s.pbr("floor_tiles_06", 1.5, "#a08c78", key="pave", rough=.55), name="floor")
    # west side
    s.wall((L, N), (L, S_), 5.2, clay, [(9 - 4.4, 9 - 3.0, 0, 2.3), (9 + 1.9, 9 + 3.2, 0, 2.35), (9 - .2, 9 + .5, 2.9, 3.7)]); s.box(L, S_, 0, L + .02, -3.35, .85, low); s.box(L, -1.75, 0, L + .02, 2.85, .85, low); s.box(L, 4.55, 0, L + .02, N, .85, low)
    carved_door(s, L - .06, -2.55, 1.3, 2.35, axis="y"); carved_door(s, L - .06, 3.7, 1.4, 2.3, axis="y"); lattice(s, -.5, .2, 2.9, 3.7, L + .02, wd, axis="y", pitch=.12, w=.015); s.box(L - .3, -.6, 2.8, L - .2, .3, 3.8, s.plain("dk", "#0b0806", .9))
    for y in (-2.55, 3.7):
        arch(s, L + .02, y, 1.36, 2.5, 1.9, 2.85, .08, "y", clay2, G, over=1.04)
    # the south end: an arch and the wall of the next lane behind it (else the lane ends in a black hole)
    arch(s, 0, -7.75, 1.9, 2.9, 2.72, 4.2, .4, "x", clay, G, over=1.04); s.box(-4, S_ - 1.95, 0, 4, S_ - 1.85, 4.2, clay2); s.box(-4, S_ - 1.86, 0, 4, S_ - 1.84, .85, low); carved_door(s, .15, S_ - 1.80, 1.1, 2.1)
    # east side: the shop, further on another shop and a door
    s.wall((R, S_), (R, -.05), 5.2, clay2, [(8 - 5.2, 8 - 3.9, 0, 2.3)]); s.wall((R, 2.2), (R, N), 5.2, clay, [(.7, 2.6, .55, 2.35)]); s.box(R, -.05, 2.42, R + .2, 2.2, 5.2, clay2); s.box(R - .02, S_, 0, R, -5.25, .85, low); s.box(R - .02, -3.85, 0, R, -.05, .85, low); s.box(R - .02, 2.2, 0, R, N, .55, low)
    carved_door(s, R + .06, -4.55, 1.3, 2.3, axis="y"); arch(s, R - .02, -4.55, 1.36, 2.45, 1.9, 2.8, .08, "y", clay, G, over=1.04)
    # the shoemaker: a raised room of 2 x 2.2 m, boards, shelves full of shoes, a bench, a bulb
    f = s.pbr("weathered_brown_planks", 1.4, "#b08a64", key="sfloor"); w = s.pbr("painted_plaster_wall", 1.8, "#8fb0ae", key="shopw"); s.box(R, -.05, -.02, 3.6, 2.2, .30, f, name="floor"); s.wall((3.55, -.1), (3.55, 2.25), 2.7, w); s.wall((R, 0), (3.6, 0), 2.7, w, layer="back"); s.wall((3.6, 2.15), (R, 2.15), 2.7, w); s.box(R - .05, -.1, 2.42, 3.6, 2.25, 2.52, old)
    for q in (.0, 2.12):
        s.box(R - .03, q - .03, .0, R + .08, q + .07, 2.44, old, bevel=.008)
    s.box(R - .06, -.08, 2.40, R + .10, 2.24, 2.56, old, bevel=.008); s.box(R - .75, -.25, 2.62, R + .02, 2.4, 2.645, old)
    for q, a in ((-.05, 1), (2.2, -1)):                              # folding shutters
        for k in range(2):
            slab(s, (.035, .54, 2.0), (R - .045 - .03 * k, q - a * .30, .36), 0, s.pbr("weathered_planks", 1.0, "#5f8f92", key="shut"), "back", .006, "shutter")
    r = np.random.default_rng(4); cols = ("#5a3218", "#1c1a1a", "#7a4a22", "#2a2f3a", "#8c6a3c", "#c9a23c", "#c9a23c", "#8a2f24", "#d8cdb8")
    for z in (.85, 1.22, 1.59, 1.96):                                # shelves on the back wall and the north wall
        s.box(3.27, .02, z, 3.54, 2.13, z + .025, old); s.box(1.75, 1.90, z, 2.68, 2.14, z + .025, old)
        for y in np.arange(.14, 2.0, .118):
            if r.random() < .9:
                shoe(s, 3.40, y, z + .025, -90 + r.uniform(-8, 8), cols[r.integers(len(cols))], slipper=r.random() < .35)
        for x in np.arange(1.86, 2.62, .118):
            if r.random() < .88:
                shoe(s, x, 2.02, z + .025, r.uniform(-8, 8), cols[r.integers(len(cols))], slipper=r.random() < .4)
    # the bench at the opening
    s.box(1.48, .42, .30, 1.98, 1.78, .74, old, bevel=.01); s.box(1.44, .38, .74, 2.02, 1.82, .79, s.pbr("rough_wood", .8, "#8a6240", key="top"), bevel=.012); q = .79
    s.put("cross_pein_hammer", 1.62, .78, q + .022, rz=38, s=1.0, tilt=(90, 0)); shoe(s, 1.72, 1.02, q, -64, "#5a3218"); shoe(s, 1.84, .62, q, 20, "#1c1a1a", tilt=0); s.put("oil_tin", 1.56, 1.66, q, h=.13); s.put("wooden_bowl_01", 1.90, 1.30, q, h=.055); s.cloth(1.50, 1.22, 1.72, 1.50, q + .003, s.pbr("cotton_jersey", .5, "#7a4a22", key="hide"), drop=0, wave=.03, seed=4, n=24, thick=.004)
    for i in range(16):
        slab(s, (.004, .004, .018), (1.52 + r.uniform(0, .42), .5 + r.uniform(0, 1.2), q), r.uniform(0, 180), s.plain("nails", "#9a9a98", .3, .9), "back", 0, "nail", (90, 0))
    lathe(s, [(0, 0), (.05, 0), (.05, .09), (.047, .09), (.047, .01), (0, .01)], (1.60, .54, q), s.plain("can", "#7a3a2c", .5, .4), n=18); [slab(s, (.008, .008, .19), (1.60 + .02 * i, .54 + .012 * i, q + .01), 0, s.plain("tool", "#8a6a44", .6), tilt=(6 * i, 9 * i - 12)) for i in range(3)]
    s.put("wooden_stool_01", 2.42, 1.08, .30, h=.42); s.put("wicker_basket_02", 2.95, .42, .30, h=.34)
    for y, c, z in ((.32, "#7a4a22", 1.62), (.52, "#5a3218", 1.50), (1.98, "#c9a23c", 1.7)):   # hides and pairs that hang in the opening
        curtain(s, y - .10, y + .10, z, 2.38, R + .16, s.pbr("cotton_jersey", .5, c, key="hide" + c), axis="y", folds=2, depth=.02, seed=int(z * 10))
    s.box(2.44, 1.06, 2.05, 2.45, 1.07, 2.45, s.plain("wire", "#101010", .6)); o = lathe(s, [(0, 0), (.028, .01), (.034, .035), (.022, .07), (.014, .09), (0, .09)], (2.445, 1.065, 1.96), None, n=14); s.glow(o, "bulb", "#ffd29a", 60); s.lamp("bulb", (2.445, 1.065, 1.93), 62, "#ffc17c", size=.05)
    # the lane: reed roof, a beam arch, baskets, rugs on the wall, a cart, a chair, pots, wires
    for i in range(46):
        y = S_ + .4 + i * .36
        if not (19 < i < 23):
            slab(s, (2.9, .07 + .05 * ((i * 7) % 3), .02), (0, y, 4.35 + .04 * ((i * 5) % 4)), ((i * 37) % 9) - 4, old, name="reed")
    [slab(s, (.10, 17, .09), (x, .5, 4.24), 0, wd) for x in (-.8, .75)]; arch(s, 0, 6.2, 1.9, 3.0, 2.72, 4.2, .5, "x", clay, G, over=1.08)
    for y, gr, sd in ((-.95, (122, 34, 26), 4), (1.35, (30, 50, 78), 9)):
        p = flat(f"k03_rug{sd}", lambda gr=gr, sd=sd: _rug_(gr, sd)); m = s.picture(p, f"rug{sd}", rough=.95); uvquad(s, [(L + .05, y + .5, 1.02), (L + .05, y - .5, 1.02), (L + .03, y - .5, 2.55), (L + .03, y + .5, 2.55)], m, name="rug", nx=10, ny=20)
    for x, y, m, h in ((-1.02, -.40, "wicker_basket_01", .30), (-1.0, .22, "wicker_basket_02", .42), (1.02, -1.05, "planter_pot_clay", .38), (1.02, 3.1, "wicker_basket_01", .34), (-1.0, 5.2, "wooden_crate_01", .4), (1.05, -2.6, "ceramic_pot", .45), (1.0, -5.9, "potted_plant_02", 1.0)):
        s.put(m, x, y, 0, rz=(x * 50 + y * 71) % 360, h=h)
    s.put("painted_wooden_chair_01", -.98, 1.95, 0, rz=70, h=.86); s.put("plastic_broom", -1.18, 2.55, 0, rz=95, h=1.25, tilt=(0, 7))
    for q in range(5):                                               # copper and brass on the neighbour's boards
        s.box(R - .34, 2.95, .55 + q * .0, R + .1, 4.75, .60, old) if q == 0 else s.put(("brass_pot_01", "brass_vase_01", "brass_vase_03", "brass_pot_02")[q - 1], R - .14, 3.05 + q * .33, .60, rz=q * 50, h=(.28, .34, .40, .26)[q - 1])
    s.box(R + .10, 2.6, .3, R + .2, 5.1, 2.7, s.plain("dk", "#0b0806", .9))
    # lanterns
    b = s.plain("brass", "#a8792e", .32, 1.0); s.box(R - .55, -2.02, 2.92, R, -1.98, 2.96, s.plain("iron", "#17181b", .45, .6)); lantern(s, R - .50, -2.0, 2.36, "lantern", chain=2.92, r=.13, h=.40, light=False); s.lamp("lantern", (R - .50, -2.0, 2.24), 16, "#ffae5c", size=.08); lantern(s, 0, 6.2, 2.32, "lantern", chain=3.02, r=.13, h=.40, light=False); s.lamp("lantern", (0, 6.2, 2.20), 9, "#ffae5c", size=.08)
    s.box(-4, 13.0, 0, 4, 13.2, 6, clay2)
    s.world("#a9c6ee", 2.2, "sky", seen=1.4); s.lamp("sun", (0, 0, 0), 11, "#ffd49a", size=.55, kind="SUN", to=(.60, .30, -.95))


def _rug_(gr, sd):
    from kit_k03 import _rug
    return _rug(gr, seed=sd)
