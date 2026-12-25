"""The upper floor of a small café in an old Moroccan port town: round tables, a tiled wall, the stairs, a wide opening over white roofs to the sea. Day and evening (film k04)."""
from kit_k04 import *
from kit_k04 import _rot

EXPOSURE, FLOOR, CENTRE, RADIUS = 1.9, 0.0, (0.0, 0.3, 1.0), 6.0
SHOTS = {
    "table": ((-1.75, -1.25, 1.34), (.85, 1.42, .90), 40, 1.22),
    "stairs": ((1.9, 1.95, 1.55), (-2.15, -1.75, .72), 44, 1.22),
    "wide": ((2.75, -2.25, 1.75), (-.85, 2.0, .98), 50, 1.2),
}
PROBES = [(x, y) for x in (-2.4, -.9, .4, 1.6, 2.6) for y in (-1.9, -.6, .7, 1.9)] + [(-2.4, -2.9, .2)]


def build(s):
    for k in ("out", "back", "table", "near"):                      # the outside, the room and the chairs move apart when the camera moves
        s.layers.setdefault(k, [])
    wall = s.pbr("painted_plaster_wall", 2.4, "#cbbd9c", key="cafewall"); s.room(-3.3, -2.7, 3.3, 2.8, 3.0, wall=wall, floor=s.pbr("old_mosaic_floor", 1.6, "#a89a86", key="cafefloor", rough=.32), holes={"n": [(.75, 5.85, .0, 2.55)], "s": [(4.95, 6.35, 0, 2.3)]}, skirting=None)
    z = s.pbr("square_tiles", .8, "#3f7d74", key="cafetile", rough=.2); s.box(-3.3, -2.7, 0, -3.285, 2.8, 1.15, z); s.box(3.285, -2.7, 0, 3.3, 2.8, 1.15, z); s.box(-1.55, -2.7, 0, 3.3, -2.685, 1.15, z); w2 = s.plain("cafewood", "#5a3a24", .45); s.box(-1.55, -2.68, 1.15, 3.28, -2.64, 1.2, w2); [s.box(min(a, a + .04 * g), -2.68, 1.15, max(a, a + .04 * g), 2.78, 1.2, w2) for a, g in ((-3.29, 1), (3.29, -1))]
    for x in (-2.48, -.02, 2.48):                                   # posts and the rail of the opening
        slab(s, (.14, .14, 2.55), (x, 2.86, 0), 0, w2, "back", .01)
    pipes(s, [(np.array([(-2.5, 2.86, 1.0), (2.5, 2.86, 1.0)]), np.full(2, .03))] + [(np.array([(x, 2.86, .04), (x, 2.86, .5), (x + .05, 2.86, .62), (x, 2.86, .74), (x, 2.86, 1.0)]), np.full(5, .010)) for x in np.arange(-2.38, 2.45, .125)] + [(np.array([(-2.5, 2.86, .06), (2.5, 2.86, .06)]), np.full(2, .015))], s.plain("rail", "#1c1b1d", .4, .6), "back", 8, "rail")
    spots_ = [(.85, 1.42, .42), (-1.75, 1.55, .38), (2.35, -.55, .38), (-.55, -1.35, .38)]
    for i, (x, y, r) in enumerate(spots_):
        round_table(s, x, y, r, .73, "table" if i == 0 else "back", "#7a5232", legs=False); lathe(s, [(.20, 0), (.19, .02), (.035, .05), (.03, .60), (.12, .68)], (x, y, 0), s.plain("iron2", "#17181b", .4, .6), "table" if i == 0 else "back", 28); n = "table" if i == 0 else "back"; s.put("tea_set_01", x + .06, y + .10, .73, rz=60 * i, s=.5, layer=n); [glass_tea(s, x + .24 * math.cos(a), y + .24 * math.sin(a), .73, n) for a in ((-2.4, -.5, 2.7) if i == 0 else (.6, 3.3))]
    for x, y, a in ((.02, 1.36, 92), (1.68, 1.36, -88), (.84, 2.18, 2), (-1.75, .85, 185), (-2.45, 1.6, 84), (2.35, .15, 4), (1.65, -.6, 95), (-.55, -2.05, 184), (.15, -1.3, -86), (-1.25, -1.4, 100)):
        s.put("painted_wooden_chair_02", x, y, 0, rz=a, h=.88, layer="table" if x > 0 and y > 1 else "near")
    [slab(s, (w, .03, h), (x, -2.655, zz), 0, s.plain("fr" + k, k, .5), bevel=.004) for x, zz, w, h, k in ((-.6, 1.5, .5, .7, "#3a281c"), (.6, 1.55, .8, .55, "#6d4a24"), (1.9, 1.5, .5, .65, "#2a1f18"))]; [slab(s, (w - .1, .034, h - .1), (x, -2.653, zz + .05), 0, s.plain("pic" + k, k, .8)) for x, zz, w, h, k in ((-.6, 1.5, .5, .7, "#4a7486"), (.6, 1.55, .8, .55, "#b59a70"), (1.9, 1.5, .5, .65, "#8c4a35"))]; s.put("potted_plant_01", 2.95, 2.35, 0, h=1.3); s.put("potted_plant_04", -2.95, 2.3, 0, h=.8); s.put("ceiling_fan", 0, .2, 2.62, h=.36)
    for x, y in ((.85, 1.42), (-1.75, 1.55), (-.2, -1.0)):
        s.put("hanging_industrial_lamp", x, y, 1.98, h=1.02); s.lamp("bulbs", (x, y, 1.94), 34, "#ffb872", size=.05)
    # the stairs come up through the opening of the south wall (x -3.05 .. -1.65)
    m = s.pbr("marble_01", 1.3, "#a99d8b", key="cstep", rough=.35); [s.box(-3.1, -2.82 - (i + 1) * .27, -.19 * (i + 1) - .25, -1.6, -2.82 - i * .27, -.19 * (i + 1), m, bevel=.008) for i in range(9)]; hw = s.pbr("painted_plaster_wall", 2.4, "#b9a888", key="stairwall"); s.box(-3.25, -5.6, -2.5, -3.1, -2.82, 3.0, hw); s.box(-1.6, -5.6, -2.5, -1.45, -2.82, 3.0, hw); s.box(-3.25, -5.7, -2.5, -1.45, -5.6, 3.0, hw); s.box(-3.25, -5.7, 2.3, -1.45, -2.82, 2.4, s.plain("ceil", "#cfcac0", .9)); s.box(-3.3, -5.7, -2.1, -1.45, -5.0, -1.9, m); s.lamp("bulbs", (-2.35, -4.6, 1.6), 26, "#ffb872", size=.06)
    # roofs and the sea
    n0 = len(s.layers["back"])
    r = np.random.default_rng(12); R = [s.pbr("painted_plaster_wall", 5.0, c, key="roof" + c) for c in ("#d6cdb9", "#c2b59b", "#b9a88c", "#cfc3b4")]; dk = s.plain("hw", "#23282c", .3)
    for i in range(80):
        x, y = r.uniform(-34, 34), 7 + 48 * r.uniform(0, 1) ** .8; w, d, h = r.uniform(4, 8), r.uniform(4, 8), -3.6 + r.uniform(-1.0, 3.3) - y * .05; mm = R[r.integers(4)]; s.box(x - w / 2, y - d / 2, -14, x + w / 2, y + d / 2, h, mm); [s.box(*q, mm) for q in ((x - w / 2, y - d / 2, h, x + w / 2, y - d / 2 + .2, h + .5), (x - w / 2, y + d / 2 - .2, h, x + w / 2, y + d / 2, h + .5), (x - w / 2, y - d / 2, h, x - w / 2 + .2, y + d / 2, h + .5), (x + w / 2 - .2, y - d / 2, h, x + w / 2, y + d / 2, h + .5))]
        if r.random() < .6:
            [s.box(x - w / 2 + a, y - d / 2 - .03, h - 1.9, x - w / 2 + a + .8, y - d / 2, h - .8, dk) for a in np.arange(.8, w - 1, 2.0)]
        if r.random() < .5:
            a, b = x + r.uniform(-1, 1), y + r.uniform(-1, 1); s.box(a, b, h, a + 1.6, b + 1.6, h + 1.9, mm) if r.random() < .5 else lathe(s, [(.001, 0), (.45, .12), (.46, .13), (.001, .02)], (a, b, h + .9), s.plain("dish", "#b9b9b4", .5), "back", 20)
    s.box(-400, 62, -14, 400, 1200, -10.5, s.plain("farsea", "#1f3b47", .12)); s.box(-60, -2, -16, 60, 62, -13.9, s.plain("under", "#4a4238", .9))
    s.layers["out"] += s.layers["back"][n0:]; del s.layers["back"][n0:]
    s.world("qwantani_late_afternoon_puresky", .8, "sky", turn=200); s.lamp("sun", (-9.5, 12.5, 7.0), 5200, "#ffb978", size=.25, kind="SPOT", to=(.6, .2, .6), angle=26)
