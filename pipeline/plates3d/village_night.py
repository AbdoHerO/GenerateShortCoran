"""The village at night: lamps behind the windows, stars, a plain round moon; the wall upright (Part 6 cover, Part 5 end)."""
import village3d as v
from village3d import ground  # noqa: F401
from village_gold import SHOTS as GOLD

SHOTS = {
    "n1": ((-0.7, -14.2, 2.0), (-2.05, 0.0, -0.05), 56, (1.26, 1.30)),       # the street and the wall, room for the two lights
    "l1": GOLD["l1"], "g1": GOLD["g1"],                                      # Part 5: the shut doors with the lamps; the village from the road
    "n3": ((-2.9, -8.8, 1.85), (0.15, 0.6, 0.62), 54, (1.30, 1.16)),         # Part 5: the parting by the upright wall
    "n4": ((-6.2, -19.5, 6.4), (-3.0, 0.4, 0.6), 54, (1.26, 1.22)),          # Part 5: wide from above
}
MARKS = {"n1": [(7.2, -0.95), (7.4, 0.95)], "n3": [(6.3, -0.9), (6.5, 0.9)], "n4": [(17, 0.2), (17.2, 1.6)]}


def build(s):
    v.village(s, 6.5, field=True, hills=v.HOURS["night"]["hills"], glow=0.8); g = s.gz(-8, 3.4)
    for x, y, e in ((-9.75, 0.10, 22), (-5.55, 0.10, 22), (-15.5, 1.15, 14), (-22.9, -0.2, 16)):       # the lamplight falls on the street
        s.lamp((x, y, g + 1.95), e, (1.0, 0.52, 0.20), 0.25)
    v.hour(s, "night")
