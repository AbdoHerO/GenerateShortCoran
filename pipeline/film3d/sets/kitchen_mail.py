"""A small kitchen at night, one lamp over the table: the evening post (film k02)."""
from kit import *

EXPOSURE, FLOOR = 5.0, 0.0
SHOTS = {"table": ((-1.35, -1.55, 1.42), (.10, .30, .84), 40, 1.25), "wide": ((-2.0, -2.05, 1.6), (.7, 1.0, 1.0), 54, 1.2), "top": ((-.10, -.52, 1.42), (.02, .16, .76), 40, 1.25)}
PROBES = [(x, y) for x in (-1.4, -.4, .7, 1.4) for y in (-1.3, -.4, .9)]


def build(s):
    s.room(-2.3, -2.5, 2.3, 2.2, 2.6, wall="painted_plaster_wall", floor="floor_tiles_06", wall_tint="#8f9a8c", floor_tint="#c0b8a6", holes={"n": [(1.2, 2.5, 1.05, 2.05)], "e": [(1.0, 1.9, 0, 2.05)]})
    window(s, -1.1, .2, 1.05, 2.05, 2.2, bars=1, glass=True); blinds(s, -1.05, .15, 1.1, 2.03, 2.16, down=.45); doorway(s, 2.36, .75, .9, 2.05, axis="y")
    w = s.pbr("rough_wood", 1.2, "#c29668", key="kt"); slab(s, (1.25, .8, .035), (.05, .25, .715), 0, w, "table", .008); [slab(s, (.05, .05, .715), (.05 + x, .25 + y, 0), 0, w, "table", .004) for x in (-.55, .55) for y in (-.33, .33)]
    c = s.plain("cab", "#5d6b64", .5); k = s.plain("knob", "#b79a5a", .3, .8); s.box(-2.2, 1.6, .08, 1.7, 2.18, .88, c); s.box(-2.25, 1.56, .88, 1.75, 2.18, .915, s.pbr("concrete_floor_painted", 1.5, "#8b857a", rough=.3, key="ctop"), bevel=.006)
    for i in range(7):
        x = -2.15 + i * .55; s.box(x, 1.585, .14, x + .52, 1.6, .84, s.plain("cabd", "#68776f", .5), bevel=.008); slab(s, (.02, .02, .02), (x + .47, 1.575, .72), 0, k, bevel=.006)
    for x in (.45, 1.0):
        s.box(x, 1.85, 1.55, x + .52, 2.18, 2.25, s.plain("cabd", "#68776f", .5), bevel=.008)
    s.put("vintage_electric_kettle", .9, 1.85, .915, rz=30); s.put("wooden_bowl_01", -1.6, 1.8, .915, h=.09); s.put("jug_01", -1.9, 1.95, .915, h=.24); s.put("potted_plant_04", -.75, 2.02, 1.06, h=.26); s.put("wall_clock", 1.95, 2.17, 1.75, h=.30) if True else None
    s.box(1.75, 1.5, 0, 2.28, 2.18, 1.75, s.plain("fridge", "#c9c6bb", .3), bevel=.02); [slab(s, (.06, .004, .08), (1.9 + .13 * i, 1.495, 1.2 + .1 * (i % 2)), 6 * i, s.plain("mag" + c2, c2, .7)) for i, c2 in enumerate(("#b5463a", "#d9c27a", "#4a6f96"))]
    s.put("hanging_industrial_lamp", .05, .25, 1.72, h=.88); s.lamp("lamp", (.05, .25, 1.78), 52, "#ffbd78", size=.07, kind="SPOT", to=(.05, .25, 0), angle=128, blend=.5); s.lamp("lamp", (.05, .25, 1.70), 7.0, "#ffbd78", size=.12)
    s.box(2.45, -.6, -.05, 5.2, 3.6, 0, s.pbr("floor_tiles_06", 1.6, "#c0b8a6", key="hf2")); s.box(5.2, -.6, 0, 5.3, 3.6, 2.6, s.pbr("painted_plaster_wall", 2.4, "#a59b80", key="hw2")); s.box(2.45, 3.6, 0, 5.2, 3.7, 2.6, s.pbr("painted_plaster_wall", 2.4, "#a59b80", key="hw2")); s.box(2.45, -.6, 2.6, 5.2, 3.6, 2.65, s.plain("hc2", "#a59b80", .9))
    s.box(-2.9, 2.16, 2.0, 2.3, 2.19, 2.6, s.pbr("painted_plaster_wall", 2.4, "#8f9a8c", key="over")) if False else None
    s.lamp("fill", (-.9, -1.2, 2.4), 26, "#ffcf9a", size=.8, kind="AREA", to=(0, .6, .5))
    s.world("#1a2740", .9, "moon", seen=.22); s.lamp("moon", (-2.4, 6.2, 4.2), 420, "#86a6e8", size=.4, kind="SPOT", to=(.2, 0, .6), angle=26); s.lamp("hall", (4.0, 1.5, 2.3), 40, "#ffcf98", size=.2)
