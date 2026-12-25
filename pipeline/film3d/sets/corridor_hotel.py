"""The corridor of the hotel: doors, a worn carpet, lamps on the walls, one of them dying; at the end the stairs' window (film k02)."""
from kit import *

EXPOSURE, FLOOR = 3.4, 0.0
SHOTS = {"long": ((.15, -5.6, 1.35), (0, 6, 1.15), 42, 1.25), "door": ((-.75, -1.7, 1.4), (.95, .8, 1.15), 46, 1.25)}
PROBES = [(x, y) for x in (-.4, .4) for y in (-4.5, -2.5, -.5, 1.5, 4, 7)]


def build(s):
    s.room(-1.05, -7, 1.05, 11, 2.5, wall="painted_plaster_wall", floor="dirty_carpet", wall_tint="#b09a72", floor_tint="#8a3f34", holes={"n": [(.65, 1.45, 1.0, 2.1)], "e": [(7.35, 8.25, 0, 2.05)]}); window(s, -.4, .4, 1.0, 2.1, 11, bars=1, glass=True)
    d = s.pbr("dark_wooden_planks", 1.4, "#8a5f40", key="cd"); m = s.plain("brass", "#b08a4a", .3, .9); wn = s.pbr("dark_wooden_planks", 1.0, "#6e4c36", key="wains")
    for sx in (-1, 1):
        s.box(sx * 1.05, -7, 0, sx * 1.03, 11, .95, wn) if sx < 0 else [s.box(1.03, a, 0, 1.05, b, .95, wn) for a, b in ((-7, .3), (1.3, 11))]; [slab(s, (.03, 18, .04), (sx * 1.03, 2, .95), 0, wn)] if sx < 0 else [slab(s, (.03, b - a, .04), (1.03, (a + b) / 2, .95), 0, wn) for a, b in ((-7, .3), (1.3, 11))]
        for i in range(6):
            y = -5.6 + i * 3.2
            if sx > 0 and abs(y - .8) < .1:
                doorway(s, 1.11, .8, .9, 2.05, axis="y"); continue
            slab(s, (.05, .9, 2.05), (sx * 1.03, y, 0), 0, d, bevel=.006); [slab(s, (.012, .58, h), (sx * 1.0, y, z), 0, wn, bevel=.01) for h, z in ((.68, .22), (.75, 1.1))]; slab(s, (.05, .03, .03), (sx * .99, y - sx * .36, 1.0), 0, m, bevel=.008); slab(s, (.01, .12, .08), (sx * 1.0, y, 1.62), 0, m)
        for i in range(5):
            y = -4 + i * 3.2; o = slab(s, (.07, .12, .20), (sx * .98, y, 1.72), 0, None, bevel=.02); g = "bad" if (i == 2 and sx > 0) else "lamps"; s.glow(o, g, "#ffc27a", 5); s.lamp(g, (sx * .86, y, 1.86), 7, "#ffbe78", size=.08)
    s.box(-.55, -7, .001, .55, 11, .008, s.pbr("quatrefoil_jacquard_fabric", .7, "#9a4434", key="runner")); slab(s, (.4, .36, .74), (-.80, 5.2, 0), 0, d, bevel=.01); s.put("potted_plant_01", -.8, 5.2, .74, h=.6)
    s.world("#22304c", .5, "moon", seen=.9); s.lamp("moon", (.5, 14, 4.5), 330, "#8fb0f0", size=.3, kind="SPOT", to=(0, 6, 0), angle=22); s.box(1.17, .2, -.05, 4, 1.6, 0, s.pbr("dirty_carpet", 2, "#5b4038", key="cc")); s.lamp("room", (2.6, .7, 1.7), 24, "#ff8a5a", size=.2)
