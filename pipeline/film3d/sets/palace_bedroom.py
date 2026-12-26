"""The bedroom of the palace: a wide golden bed set with stones under a canopy of silk, a cover sewn with gold thread, lattice windows full of moon, low lamps, cushions, a small pool of light on polished stone (film k08).
Light groups: lamps, bed (soft light under the canopy), moon."""
from kit import *
from kit_k08 import *

EXPOSURE, FLOOR = 2.6, 0.0
SHOTS = {
    "wide": ((3.15, -3.55, 1.70), (-.75, 1.7, 1.12), 50, 1.25),
    "bed": ((.80, -.98, 1.46), (-.34, 1.95, .80), 44, 1.25),
    "pillow": ((-.95, .62, 1.28), (.10, 2.62, .74), 34, 1.25),
}
PROBES = [(x, y) for x in (-2.4, 2.4) for y in (-2.6, -.6, 1.4)] + [(0, -2.6), (0, -.8), (0, 1.2, .95), (0, 2.3, .95)]
CENTRE, RADIUS = [0, .5, 1.2], 4.5
X, Y0, Y1, H = 4.2, -4.2, 3.6, 5.0
BX, BY0, BY1, BZ = 1.15, .42, 3.05, .66                               # the bed: half width, foot, head, height of its cover


def silk(s, name, col, rough=.28):
    m = s.plain(name, col, rough); b = m.node_tree.nodes["Principled BSDF"]; b.inputs["Sheen Weight"].default_value = .5; b.inputs["Specular IOR Level"].default_value = .7; return m


def build(s):
    r = np.random.default_rng(4); w = plaster(s, "#e4cfa6"); g = gold(s, .26); geb = s.pbr(textures("k03_gebs"), .8, "#f0dcb4", bump=1.0, key="bigebs"); ced = s.pbr(textures("k03_cedar"), 1.1, "#d29a62", bump=.8, key="bigcedar"); zb = s.pbr(textures("k03_zellige"), .5, "#ffffff", bump=.25, rough=.2, key="walz")
    s.box(-X - .5, Y0, -.1, X + .5, Y1 + .6, 0, polished(s, "bedfloor", tint="#8f7352")); rug(s, 0, -.6, 3.4, 4.6, 90, z=.012, seed=61, ground=(104, 26, 40)); rug(s, -2.9, 1.3, 1.4, 2.6, 0, z=.014, seed=62, ground=(28, 46, 78))
    # walls: a great arch behind the bed, lattices left, a silk hung door right
    s.box(-X, Y1 + .55, 0, X, Y1 + .65, H, w); arch(s, 0, Y1 + .2, 3.7, 4.3, 2 * X, H, .5, "x", w, geb); s.box(-1.9, Y1 + .50, 0, 1.9, Y1 + .54, 2.2, zb); s.box(-1.9, Y1 + .48, 2.2, 1.9, Y1 + .54, 2.6, geb); s.box(-X, Y0 - .1, 0, X, Y0, H, w)
    for sg in (-1, 1):
        s.box(*sorted((sg * X, sg * (X + .3)))[:1], Y0, 0, sorted((sg * X, sg * (X + .3)))[1], Y1 + .6, H, w) if sg > 0 else None
        a, b = sorted((sg * X, sg * (X - .03))); s.box(a, Y0, 0, b, Y1, 1.15, zb); s.box(a, Y0, 1.15, b, Y1, 1.38, geb); s.box(a, Y0, H - .85, b, Y1, H - .25, geb)
    for y0, y1 in ((Y0, -3.1), (-1.5, -.2), (1.4, Y1 + .6)):
        s.box(-X - .3, y0, 0, -X, y1, H, w)
    for y0, y1 in ((-3.1, -1.5), (-.2, 1.4)):
        s.box(-X - .3, y0, 0, -X, y1, 1.2, w); s.box(-X - .3, y0, 3.6, -X, y1, H, w); lattice(s, y0, y1, 1.2, 3.6, -X - .16, ced, axis="y", pitch=.17, w=.024); q = s.box(-X - .36, y0, 1.2, -X - .34, y1, 3.6, s.plain("none", "#000000")); s.glow(q, "moon", "#8fb6ff", 1.5); curtain(s, y0 - .34, y0 + .06, .03, 3.95, -X + .12, silk(s, "silkred", "#7c1f2b"), axis="y", folds=5, depth=.05, seed=2); curtain(s, y1 - .06, y1 + .34, .03, 3.95, -X + .12, silk(s, "silkred", "#7c1f2b"), axis="y", folds=5, depth=.05, seed=5); s.box(-X + .09, y0 - .5, 3.95, -X + .15, y1 + .5, 4.01, g)
    s.box(-X, Y0, H, X, Y1 + .6, H + .1, ced); beams(s, -X, Y0, X, Y1 + .6, H - .02, 10, "x", .12, .17, col="#6e4322")
    # the bed: gilded body with coloured stones, silk cover with golden embroidery, cushions
    s.box(-BX - .10, BY0 - .10, 0, BX + .10, BY1 + .12, .10, g, bevel=.02); s.box(-BX - .04, BY0 - .04, .10, BX + .04, BY1 + .06, .42, s.pbr(textures("k03_cedar"), .42, "#f2b765", bump=1.0, key="bedcedar", rough=.3, metal=.7), bevel=.02); s.box(-BX - .09, BY0 - .09, .40, BX + .09, BY1 + .10, .47, g, bevel=.015); s.box(-BX + .02, BY0, .46, BX - .02, BY1, BZ - .03, silk(s, "sheet", "#e9dcc0", .4), bevel=.06)
    J = ("#1f6f8f", "#a3182a", "#1c7a4e", "#cfd8e6")
    for i, x in enumerate(np.linspace(-BX + .06, BX - .06, 13)):
        jewel(s, (x, BY0 - .055, .27), .030 if i % 2 else .045, J[i % 4], (0, -1, 0))
    for i, y in enumerate(np.linspace(BY0 + .1, BY1 - .1, 15)):
        for sg in (-1, 1):
            jewel(s, (sg * (BX + .055), y, .27), .030 if i % 2 else .045, J[i % 4], (sg, 0, 0))
    cv = s.pbr(textures("k03_brocade"), .62, "#ffffff", bump=.25, rough=.32, key="goldsilk"); s.cloth(-BX - .03, BY0 - .03, BX + .03, BY1 - .78, BZ + .02, cv, "back", drop=.20, wave=.045, seed=8, n=110); s.cloth(-BX - .01, BY1 - .98, BX + .01, BY1 - .62, BZ + .09, silk(s, "turned", "#efe3c8", .35), "back", drop=.10, wave=.03, seed=9)
    for x, z, c, a in ((-.58, .0, "#f1e8d4", 4), (.58, 0, "#f1e8d4", -5)):
        s.pillow(x, BY1 - .32, BZ + .07, .86, .52, .20, a, silk(s, "pw" + c, c, .4), tilt=10)
    for x, c, a in ((-.98, "#8d2430", 16), (.98, "#8d2430", -14)):
        s.pillow(x, BY1 - .18, BZ + .24, .52, .42, .18, a, silk(s, "pr" + c, c), tilt=58)
    # head board: a gilded arch with stones; four twisted posts, canopy, silk drawn aside
    n0 = len(s.layers["back"]); s.box(-BX - .05, BY1 + .06, .4, BX + .05, BY1 + .14, 1.35, s.pbr(textures("k03_cedar"), .42, "#f2b765", bump=1.0, key="bedcedar", rough=.3, metal=.7), bevel=.01); arch(s, 0, BY1 + .10, 1.5, .75, 2 * BX + .1, .95, .09, "x", s._mats["bedcedar"] if "bedcedar" in s._mats else g, g); [setattr(o.location, "z", o.location.z + 1.33) for o in s.layers["back"][n0 + 1:]]; s.box(-.74, BY1 + .08, 1.35, .74, BY1 + .12, 2.0, silk(s, "headsilk", "#7c1f2b")); [jewel(s, (.85 * math.cos(a), BY1 + .035, 1.42 + .75 * math.sin(a)), .035, J[i % 4], (0, -1, 0)) for i, a in enumerate(np.linspace(.25, math.pi - .25, 9))]
    for sx in (-1, 1):
        for y in (BY0 - .02, BY1 + .04):
            z = np.linspace(.4, 3.05, 90); R = .045 + .010 * np.sin(z * 26); lathe(s, [(q, zz) for q, zz in zip(R, z)] + [(.07, 3.06), (.08, 3.10), (.04, 3.14)], (sx * (BX + .05), y, 0), g, n=18, name="post"); lathe(s, [(.02, 0), (.055, .05), (.06, .10), (.02, .17), (.004, .26)], (sx * (BX + .05), y, 3.28), g, n=18)
    s.box(-BX - .14, BY0 - .12, 3.10, BX + .14, BY1 + .14, 3.17, g, bevel=.01); s.cloth(-BX - .12, BY0 - .10, BX + .12, BY1 + .12, 3.20, silk(s, "canopy", "#8a2230"), "back", drop=.36, wave=.03, seed=12, n=110); sh = silk(s, "sheer", "#c98d4a", .4)
    for sx in (-1, 1):                                              # hangings at the posts, gathered with a golden band
        for y, dy in ((BY0 + .02, .20), (BY1 - .06, -.20)):
            k = 44; P = []
            for zz in np.linspace(3.08, .12, 26):
                t = abs(zz - 1.25); q = (.075 + .15 * min(t / 1.7, 1) ** 1.3); u = np.linspace(-1, 1, k); P.append(np.stack([sx * (BX + .02) + .035 * np.sin(u * 15) * (.5 + min(t, 1)), y + dy * .5 + u * q, np.full(k, zz)], -1))
            s.mesh("hanging", np.concatenate(P), [(j * k + i, j * k + i + 1, (j + 1) * k + i + 1, (j + 1) * k + i) for j in range(25) for i in range(k - 1)], sh, smooth=True); s.box(sx * (BX + .02) - .05, y + dy * .5 - .085, 1.22, sx * (BX + .02) + .05, y + dy * .5 + .085, 1.29, g, bevel=.01)
    # beside the bed: low tables with lamps; a mirror, an ottoman, a chest, vases, a tray with fruit
    for sg in (-1, 1):
        lathe(s, [(.001, 0), (.22, 0), (.20, .04), (.07, .10), (.06, .40), (.24, .48), (.25, .51), (.001, .51)], (sg * 1.82, 2.55, 0), s._mats["bedcedar"], n=8, name="table"); lathe(s, [(.001, 0), (.10, 0), (.11, .02), (.04, .06), (.10, .16), (.09, .24), (.03, .30)], (sg * 1.82, 2.55, .51), g, n=24, name="lamp"); o = lathe(s, [(.15, .28), (.11, .52), (.05, .58)], (sg * 1.82, 2.55, .51), s.plain("none", "#000000"), n=24, name="shade"); s.glow(o, "lamps", "#ffb768", 3.2); s.lamp("lamps", (sg * 1.82, 2.40, 1.22), 20, "#ffc68a", size=.10)
    ottoman(s, 0, -.55, 0, w=1.7, d=.6); s.put("ornate_mirror_01", 4.14, .6, 1.5, rz=-90, h=1.5); s.put("treasure_chest", 3.55, .55, 0, rz=-90, h=.62); s.put("brass_vase_01", 3.6, 2.6, 0, h=.95); s.put("potted_plant_01", -3.6, 2.9, 0, h=1.6); small_lamp(s, -2.95, -3.4, 2.3, "lamps", 24, r=.18, h=.5); small_lamp(s, 3.0, -1.2, 2.6, "lamps", 24, r=.18, h=.5); hall_lamp(s, 0, -1.6, 3.0, "lamps", 60, r=.28, h=.66, chain=H, col="#ffcf98")
    [s.box(x - .006, y - .006, 2.85, x + .006, y + .006, H, g) for x, y in ((-2.95, -3.4), (3.0, -1.2))]
    s.world("#7f9fe0", .08, "moon"); s.lamp("moon", (-X + .15, -.8, 2.4), 95, "#8fb2ff", size=(2.0, 4.2), kind="AREA", to=(0, .4, .5)); s.lamp("bed", (0, 1.7, 2.9), 26, "#ffcf98", size=(1.6, 2.0), kind="AREA", to=(0, 1.7, 0))
