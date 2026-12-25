"""A long corridor between server cabinets, cold light, a glossy floor: « the huge network »."""
from kit import *

EXPOSURE, FLOOR = 4.0, 0.0
SHOTS = {"aisle": ((0.12, -5.2, 1.05), (0, 4, 1.25), 44, 1.25), "low": ((-.55, -3.0, .28), (.35, 3, 1.35), 50, 1.25)}
PROBES = [(x, y) for x in (-.4, .4) for y in (-4, -2, 0, 2, 5, 9)]


def build(s):
    s.box(-8, -8, -.1, 8, 26, 0, s.pbr("concrete_floor_painted", 3.0, "#5b6470", rough=.16, key="gloss", bump=.05), name="floor"); s.box(-8, -8, 3.1, 8, 26, 3.2, s.plain("ceil", "#14171c", .9)); s.box(-8, 25, 0, 8, 25.2, 3.2, s.plain("end", "#0a0c10", .8))
    for i in range(30):
        y = -5.6 + i * .66
        for sx in (-1, 1):
            rack(s, sx * 1.32, y, rz=-90 * sx, seed=i * 2 + (sx > 0), leds=i < 26)
    for i in range(9):
        y = -4 + i * 2.6; o = slab(s, (.14, 1.5, .03), (0, y, 3.06), 0, None); s.glow(o, "tube" if i % 3 else "tubeb", "#cfe4ff", 9); s.lamp("tube" if i % 3 else "tubeb", (0, y, 3.02), 26, "#cfe4ff", size=(.14, 1.5), kind="AREA", to=(0, y, 0))
    s.world((0, 0, 0), 0, "sky")
