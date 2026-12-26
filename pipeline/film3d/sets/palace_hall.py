"""The great hall of a golden palace: two rows of horseshoe arches on pairs of columns, brass lamps in long lines over polished stone and a narrow water, zellij walls, a throne under a tall arch, a carved door with two lamps (film k08).
Light groups: near, mid, far (the lamps, one after another into the depth), moon (blue light from the lattices high up and the garden side).
"match" = the same camera place as dune_hut "match"."""
from kit import *
from kit_k03 import *
from kit_k08 import *

EXPOSURE, FLOOR = 2.6, 0.0
SHOTS = {
    "match": ((0, -3.0, 1.42), (0, 6.0, 2.15), 58, 1.22),
    "arcade": ((-5.75, -.4, 1.50), (-1.6, 14.0, 2.1), 52, 1.25),
    "gate": ((-3.95, 6.0, 1.30), (-6.85, 11.3, 1.42), 46, 1.25),
    "throne": ((-1.55, 17.4, 1.42), (.45, 23.6, 1.75), 46, 1.25),
    "guest": ((-1.25, 22.9, 1.62), (.95, 14.0, 1.25), 48, 1.25),
}
PROBES = [(x, y) for x in (-1.6, 0, 1.6) for y in (-1.5, .4, 2.2, 5.5, 10, 15, 18.5, 21)] + [(-5.4, y) for y in (.5, 3.5, 7, 10, 13)] + [(5.4, 4), (0, 22.6)]
CENTRE, RADIUS = [0, 9, 2], 16.0
X, Y0, Y1, H, AX = 7.2, -4.2, 25.0, 8.8, 3.5


def build(s):
    w = plaster(s); g = gold(s); geb = s.pbr(textures("k03_gebs"), .8, "#f0dcb4", bump=1.0, key="bigebs"); fl = polished(s); ced = s.pbr(textures("k03_cedar"), 1.1, "#d29a62", bump=.8, key="bigcedar")
    # floor: honey stone, borders of small stars, a narrow water down the middle
    s.box(-X, Y0, -.1, -.62, Y1, 0, fl); s.box(.62, Y0, -.1, X, Y1, 0, fl); s.box(-.62, Y0, -.1, .62, 3.2, 0, fl); s.box(-.62, 17.0, -.1, .62, Y1, 0, fl); s.box(-.62, 3.2, -.3, .62, 17.0, -.05, s.plain("canal", "#0a2228", .02), name="canal")
    zf = s.pbr(textures("k03_floor"), .8, "#ffffff", bump=.05, rough=.10, key="zfloor"); zb = s.pbr(textures("k03_zellige"), .5, "#ffffff", bump=.1, rough=.12, key="zblue")
    for sg in (-1, 1):
        a, b = sorted((sg * .62, sg * .86)); s.box(a, 3.0, 0, b, 17.2, .035, zb); a, b = sorted((sg * 2.3, sg * 2.9)); s.box(a, Y0, 0, b, Y1, .004, zf, name="band")
        a, b = sorted((sg * 4.1, sg * 6.7)); s.box(a, Y0, 0, b, Y1, .003, zf, name="aisle")
    for y in (3.0, 16.96):
        s.box(-.86, y, 0, .86, y + .24, .035, zb)
    # the arcades and the wall above them
    for sg in (-1, 1):
        arcade(s, Y0 + .2, 22.2, sg * AX, 8, 6.1, w=.80, hc=2.75, mat=w, layer="cols"); s.box(*sorted((sg * (AX - .21), sg * (AX + .21)))[:1], Y0, 6.1, sorted((sg * (AX - .21), sg * (AX + .21)))[1], Y1, H, w); a = sg * (AX - .235)
        s.box(min(a, a + sg * .03), Y0, 6.25, max(a, a + sg * .03), Y1, 6.95, geb, name="frieze"); [s.box(min(a - sg * .02, a + sg * .03), Y0, z, max(a - sg * .02, a + sg * .03), Y1, z + .05, g) for z in (6.18, 6.97)]
        for i in range(8):                                             # small lattices high up, the moon behind them
            y = Y0 + .2 + (i + .5) * 3.3; q = s.box(*sorted((sg * (AX - .19), sg * (AX - .20)))[:1], y - .42, 7.25, sorted((sg * (AX - .19), sg * (AX - .20)))[1], y + .42, 8.25, s.plain("none", "#000000"), name="clere"); q.location.x = -sg * .03; s.glow(q, "moon", "#8fb6ff", 1.6); lattice(s, y - .42, y + .42, 7.25, 8.25, sg * (AX - .26), ced, axis="y", pitch=.14, w=.022)
        # side aisles: zellij, a carved band, niches with lamps, a flat cedar ceiling
        s.box(*sorted((sg * X, sg * (X + .2)))[:1], Y0, 0, sorted((sg * X, sg * (X + .2)))[1], Y1, 5.6, w); s.box(*sorted((sg * AX, sg * X))[:1], Y0, 5.5, sorted((sg * AX, sg * X))[1], Y1, 5.6, ced)
        for z0, z1, m, t in ((0, .16, s.pbr(textures("k03_zellige_green"), .3, "#53635c", bump=.2, key="foot"), .035), (.16, 2.0, s.pbr(textures("k03_zellige"), .56, "#ffffff", bump=.25, rough=.22, key="walz"), .03), (2.0, 2.3, geb, .04), (2.3, 2.34, g, .055)):
            a, b = sorted((sg * X, sg * (X - t)))
            for u, v in (((Y0, 8.9), (12.1, Y1)) if sg < 0 else ((Y0, Y1),)):
                s.box(a, u, z0, b, v, z1, m)
    # ceiling of the nave: cedar coffers with golden stars
    s.box(-AX, Y0, H, AX, Y1, H + .1, ced); beams(s, -AX, Y0, AX, Y1, H - .02, 20, "x", .14, .20, col="#6e4322"); [s.box(x - .09, Y0, H - .30, x + .09, Y1, H - .1, s.pbr("dark_wooden_planks", 1.0, "#9a6a42", key="lng")) for x in (-1.75, 1.75)]
    # end wall: a tall arch, the throne on three steps, a lattice full of moon behind it
    arch(s, 0, 24.3, 4.4, 7.0, 2 * AX, H, .5, "x", w, geb); s.box(-X, 24.2, 0, -AX, 24.5, 5.6, w); s.box(AX, 24.2, 0, X, 24.5, 5.6, w); s.box(-AX, 25.5, 0, AX, 25.6, H, w); s.box(-2.6, 25.40, 0, 2.6, 25.5, 2.6, zb); s.box(-2.6, 25.38, 2.6, 2.6, 25.5, 3.1, geb)
    q = s.box(-1.5, 25.44, 3.4, 1.5, 25.46, 6.6, s.plain("none", "#000000")); s.glow(q, "moon", "#8fb6ff", 1.8); lattice(s, -1.5, 1.5, 3.4, 6.6, 25.36, ced, pitch=.20, w=.03)
    for i, (dx, y, h) in enumerate(((2.7, 21.1, .12), (2.35, 21.5, .24), (2.0, 21.9, .36))):
        s.box(-dx, y, 0 if i == 0 else h - .12, dx, 25.4, h, s.pbr("marble_01", 1.6, "#e9d4ae", rough=.12, bump=.02, key="steps"), bevel=.012); s.box(-dx - .004, y - .006, h - .05, dx + .004, y, h - .02, g)
    rug(s, 0, 20.0, 1.5, 5.6, 0, z=.02, seed=21, ground=(116, 22, 28)); throne(s, 0, 23.25, .36)
    for sg in (-1, 1):
        lathe(s, [(.22, 0), (.20, .03), (.05, .08), (.035, .5), (.055, .55), (.03, .62), (.03, 1.25), (.10, 1.34), (.18, 1.40), (.17, 1.42)], (sg * 1.55, 22.6, .36), g, n=24, name="stand"); small_lamp(s, sg * 1.55, 22.6, 1.95, "far", 26, r=.15, h=.42)
    # the entrance behind the camera of "match": a tall carved door under an arch
    arch(s, 0, Y0 - .10, 3.4, 6.2, 2 * AX, H, .3, "x", w, geb); s.box(-X, Y0 - .25, 0, -AX, Y0, 5.6, w); s.box(AX, Y0 - .25, 0, X, Y0, 5.6, w); carved_door(s, 0, Y0 - .15, 3.5, 5.0, "x"); s.box(-2, Y0 - .3, 5.0, 2, Y0 - .2, 6.4, ced)
    # a low seat for the guest
    ottoman(s, 1.35, 19.9, 30)
    # the carved door in the left wall, a lamp on each side, a stand with lances and shields
    s.box(-X - .2, 8.9, 0, -X + .12, 9.35, 4.4, w); s.box(-X - .2, 11.65, 0, -X + .12, 12.1, 4.4, w); arch(s, -X + .02, 10.5, 1.86, 3.4, 3.12, 4.6, .22, "y", w, geb); carved_door(s, -X + .02, 10.5, 1.92, 3.1, "y")
    for y in (9.05, 11.95):
        small_lamp(s, -X + .42, y, 2.55, "mid", 22); s.box(-X, y - .015, 3.05, -X + .42, y + .015, 3.08, g)
    weapons(s, -X + .22, 12.95)
    # lamps in long lines
    for i in range(8):
        y = Y0 + .2 + (i + .5) * 3.3; gr = "near" if y < 5.5 else "mid" if y < 14 else "far"; hall_lamp(s, 0, y, 4.55 if i % 2 else 4.95, gr, 135, r=.34, h=.80, chain=H, col="#ffd2a0")
        for sg in (-1, 1):
            hall_lamp(s, sg * 5.35, y, 3.0, gr, 36, r=.22, h=.54, chain=5.5, col="#ffca92")
    # silk hangings on the aisle walls, between the lamps
    for sg in (-1, 1):
        for i, y in enumerate((-.7, 2.6, 5.9, 15.8, 19.1) if sg < 0 else (-.7, 2.6, 5.9, 9.2, 12.5, 15.8, 19.1)):
            tex = ("k03_brocade", "k03_brocade_blue")[i % 2]; m = s.pbr(textures(tex), .9, "#ffffff", bump=.3, key="hang" + tex); x = sg * (X - .06); k = 30; u = np.linspace(-.62, .62, k); P = [(x - sg * (.02 + .02 * math.sin(v * 21 + z)), y + v, z) for z in (2.55, 3.4, 4.3, 5.15) for v in u]; s.mesh("hanging", P, [(a * k + b, a * k + b + 1, (a + 1) * k + b + 1, (a + 1) * k + b) for a in range(3) for b in range(k - 1)], m, smooth=True); s.box(min(x, x - sg * .06), y - .70, 5.14, max(x, x - sg * .06), y + .70, 5.18, g)
    for sg, y, m, h in ((-1, 5.75, "brass_vase_01", .9), (1, 5.75, "brass_vase_03", .8), (1, 12.35, "brass_vase_01", .9), (-1, 15.65, "brass_vase_03", .8), (1, 18.95, "potted_plant_01", 1.5), (-1, 18.95, "potted_plant_01", 1.5)):
        s.put(m, sg * 4.35, y, 0, h=h, rz=y * 40)
    s.world("#7f9fe0", .16, "moon"); s.lamp("moon", (X - .6, 8, 5.2), 190, "#8fb2ff", size=(2, 24), kind="AREA", to=(0, 8, 0)); s.lamp("moon", (0, 25.2, 5.4), 420, "#9dbcff", size=(2.8, 3.0), kind="AREA", to=(0, 14, 0))
