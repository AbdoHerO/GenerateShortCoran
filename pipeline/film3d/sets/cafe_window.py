"""A quiet café with large windows on the street, a grey morning after rain (film k02: San Francisco; also the café a year later, in warm light)."""
from kit import *

EXPOSURE, FLOOR = 3.0, 0.0
SHOTS = {
    "table": ((-2.1, -1.35, 1.30), (.75, 1.35, .92), 40, 1.25),
    "wide": ((-3.1, -2.6, 1.65), (.8, 1.6, .95), 56, 1.2),
    "window": ((.15, -.55, 1.22), (1.15, 2.6, 1.05), 38, 1.25),
}
PROBES = [(x, y) for x in (-2, -.6, .5, 1.6) for y in (-1.8, -.4, .7, 1.7)]


def table(s, x, y, layer="back", col="#6a4a30"):
    r = [(math.cos(a), math.sin(a)) for a in np.linspace(0, 2 * np.pi, 33)[:-1]]; P = np.array([(x + .38 * c, y + .38 * q, z) for z in (.72, .75) for c, q in r]); n = 32; f = [tuple(range(n - 1, -1, -1)), tuple(range(n, 2 * n))] + [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]; s.mesh("ttop", P, f, s.pbr("rough_wood", 1.0, "#6a4a32", key="cafe_t", rough=.6), layer); m = s.plain("iron", "#17181b", .45, .6); slab(s, (.05, .05, .72), (x, y, 0), 0, m, layer, .01); slab(s, (.42, .42, .02), (x, y, 0), 45, m, layer, .008)


def build(s):
    s.room(-4.2, -3.6, 3.2, 2.9, 3.2, wall="painted_plaster_wall", floor="wood_floor_worn", wall_tint="#8f8a78", floor_tint="#b08a66", holes={"n": [(.9, 3.6, .45, 2.75), (4.0, 6.9, .45, 2.75)]})
    fr = "#23282a"; window(s, -3.3, -.6, .45, 2.75, 2.9, frame=fr, bars=1); window(s, -.2, 2.7, .45, 2.75, 2.9, frame=fr, bars=1)
    s.box(-4.1, 2.45, 0, 3.1, 2.88, .44, s.pbr("rough_wood", 1.4, "#7a5a40", key="bench"), bevel=.01); [s.pillow(x, 2.66, .44, .5, .4, .10, mat=s.pbr("rough_linen", .7, c, key="cu" + c)) for x, c in ((-2.6, "#7c3b2c"), (-1.2, "#42564c"), (2.1, "#7c3b2c"))]
    table(s, .75, 1.55, "table"); table(s, -1.9, 1.6); table(s, 2.35, .2); table(s, -2.7, -.6, "near")
    for x, y, a in ((-1.9, .85, 5), (-2.7, -1.3, -12), (-3.35, -.5, 80), (2.35, -.55, 8), (1.75, .3, -84)):
        s.put("dining_chair_02", x, y, 0, rz=180 + a, h=.88, layer="near" if x < -2.5 else "back")
    for x, y in ((-1.9, 1.6), (2.35, .2), (-.9, 1.7)):
        s.put("hanging_industrial_lamp", x, y, 2.05, h=1.15)
    [s.lamp("bulbs", (x, y, 2.0), 16, "#ffb468", size=.05) for x, y in ((-1.9, 1.6), (2.35, .2))]
    s.box(-4.18, -3.4, 0, -3.5, .2, 1.05, s.pbr("dark_wooden_planks", 1.6, "#8a684c", key="bar"), bevel=.01); s.box(-4.18, -3.45, 1.05, -3.42, .25, 1.09, s.plain("bartop", "#1f1a17", .25), bevel=.008); s.put("vintage_electric_kettle", -3.85, -1.2, 1.09, rz=60); s.put("CashRegister_01", -3.8, -2.4, 1.09, rz=80, h=.36); shelf(s, -4.05, -1.2, w=1.6, h=2.0, rz=90, col="#3a2a20", fill=.5, seed=4, z=1.0) if False else None
    [s.picture(f"renderer/brand/none", "x") if False else slab(s, (.03, w, h), (3.18, y, z), 0, s.plain("fr" + c, c, .5), name="frame", bevel=.004) for y, z, w, h, c in ((1.6, 1.5, .5, .7, "#2a211b"), (.75, 1.6, .38, .5, "#1d1a18"), (-.1, 1.45, .55, .42, "#30261e"))]; [slab(s, (.034, w - .08, h - .08), (3.178, y, z + .04), 0, s.plain("pic" + c, c, .8), name="art") for y, z, w, h, c in ((1.6, 1.5, .5, .7, "#8c9a94"), (.75, 1.6, .38, .5, "#b59a70"), (-.1, 1.45, .55, .42, "#5b6f7c"))]
    s.lamp("bulbs", (-1.2, -1.0, 2.8), 40, "#ffb468", size=.5, kind="AREA", to=(-1.2, -1, 0))
    s.put("potted_plant_01", 2.85, 2.35, .44, h=.75); s.put("potted_plant_04", -3.8, 2.6, .44, h=.45)
    n0 = len(s.layers["back"])
    # the street outside: wet ground, a pavement, houses in the mist, a lamp, a covered car
    s.box(-14, 3.0, -.35, 14, 5.4, -.18, s.pbr("concrete_floor_painted", 3.0, "#7d8286", rough=.35, key="pave")); s.box(-24, 5.4, -.45, 24, 13, -.33, s.pbr("asphalt_02", 4.0, "#6d7378", rough=.22, key="road")); m = [s.plain("h" + c, c, .9) for c in ("#8d7f74", "#6f7a80", "#94897c", "#787068")]; w = s.plain("hw", "#20262c", .2)
    for i in range(9):
        x = -22 + i * 5; h = 7 + (i * 37 % 5); s.box(x, 14.5, -.4, x + 4.85, 22, h, m[i % 4]); tr = s.plain("trim%d" % (i % 3), ("#c9c2b4", "#b9bdb9", "#d2c6ae")[i % 3], .8); s.box(x - .02, 14.30, h - .35, x + 4.87, 14.5, h - .12, tr); s.box(x, 14.40, 2.95, x + 4.85, 14.5, 3.12, tr)
        for z in np.arange(3.55, h - 1.6, 2.6):
            for k in range(3):
                q = x + .6 + 1.35 * k; s.box(q - .10, 14.44, z - .10, q + 1.0, 14.5, z + 1.62, tr); s.box(q, 14.42, z, q + .9, 14.46, z + 1.5, w); s.box(q + .43, 14.40, z, q + .47, 14.44, z + 1.5, tr); s.box(q - .16, 14.30, z - .17, q + 1.06, 14.5, z - .10, tr)
        if i % 3 == 1:       # a shop: dark front, a cloth roof, a warm light behind the pane
            c = ("#7a2f28", "#2f4a40", "#35485e")[(i // 3) % 3]; s.box(x + .3, 14.40, -.3, x + 4.5, 14.5, 2.75, s.plain("front", "#1b1d1e", .5)); o = s.box(x + .5, 14.36, .35, x + 3.2, 14.40, 2.35, w); s.glow(o, "bulbs", "#ffc98a", .55); s.box(x + 3.45, 14.36, -.3, x + 4.3, 14.40, 2.35, s.plain("door" + c, c, .6)); s.mesh("awning", np.array([(x + .2, 14.42, 2.85), (x + 4.6, 14.42, 2.85), (x + 4.6, 13.2, 2.35), (x + .2, 13.2, 2.35)]), [(0, 1, 2, 3)], s.plain("aw" + c, c, .9))
        else:
            s.box(x + .55, 14.40, -.3, x + 1.5, 14.5, 2.0, s.plain("hdoor%d" % (i % 4), ("#3a4a44", "#5a3b2c", "#2f3a4a", "#4a4036")[i % 4], .6)); [(s.box(x + 2.0 + 1.35 * k - .08, 14.44, .72, x + 2.98 + 1.35 * k, 14.5, 2.5, tr), s.box(x + 2.0 + 1.35 * k, 14.42, .8, x + 2.9 + 1.35 * k, 14.46, 2.42, w)) for k in range(2)]
    s.put("street_lamp_01", -1.6, 5.0, -.18, h=4.6); s.put("covered_car", 3.6, 6.9, -.33, rz=92, h=1.45)
    s.layers["street"] = s.layers["back"][n0:]; del s.layers["back"][n0:]          # a layer of its own: the window frames keep clean edges when the camera moves
    s.world("#aebccb", 1.0, "sky", seen=.9); s.lamp("day", (2.5, 9.5, 5.5), 950, "#cfdcea", size=4, kind="AREA", to=(0, 0, 0))
    [s.lamp("win", (x, 2.72, 1.75), 36, "#c9d8e8", size=1.6, kind="AREA", to=(x - .3, -1.5, .7)) for x in (-1.95, 1.25)]      # the soft daylight that the windows let in
