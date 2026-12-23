"""The junction in the late morning for Part 1 (18:61-63): the rest at the rock, the basket (مكتل) with the fish by the water,
the open way of the fish in the sea. See coast_more.py, fish3d.py. Only places and objects: no person, no figure.
"way" plates hold the channel; the same camera without it is the plate of the same name without "w".
"""
import math
import sys

import coast_more
import fish3d
from coast_more import ground  # noqa: F401
from lib3d import np

SEA = True
BASKET = (-2.4, 22.8, 0.5)                                                # where Yusha' sets it down: x, y, turn
SHOTS = {
    "k1": ((-6.5, 8.0, 2.9), (0.2, 20.2, 0.5), 57, (1.30, 1.18)),        # the rock, the two beside it, the basket near the water
    "c1": ((-1.374, 19.98, 1.55), (-2.498, 22.762, 0.62), 50, (1.36, 1.18)),  # close: the basket and the fish, the first sea behind
    "v1": ((-1.6, 14.6, 3.4), (-3.6, 24.4, 0.55), 52, (1.30, 1.18)),       # from the beach over the basket: the sea before the way opens
    "v1w": ((-1.6, 14.6, 3.4), (-3.6, 24.4, 0.55), 52, (1.30, 1.18)),
}
MARKS = {"k1": [(15.4, -0.3), (15.1, -2.1)]}
NEAR = 0.6
SKY = sys.argv[-1] != "v1w"                                             # the open way is laid over "v1": it needs no sky of its own


def fish(s, layer="fish"):
    """The fish as it lies in the basket, its head on the rim."""
    x, y, rz = BASKET; f = fish3d.make_fish(0.47); fish3d.bend(f, 0.015, 0.4, 0.30); f.rotation_mode = "XYZ"
    f.location = (x + 0.0, y + 0.0, s.gz(x, y) + 0.305); f.rotation_euler = (math.radians(38), math.radians(-19), math.radians(205)); s.add(f, layer); return f


def basket(s, at=BASKET, layer="basket"):
    x, y, rz = at; obs = fish3d.make_basket()
    for o in obs:
        o.location, o.rotation_euler = (x, y, s.gz(x, y) - 0.012), (0, 0, rz)
    s.add(obs, layer); return obs


def build(s, way=None):
    plate = sys.argv[-1] if sys.argv[1:2] == ["plate"] else ""
    coast_more.build(s, SHOTS, clear=4.4)
    basket(s)
    if plate in ("", "k1"):                                               # in c1 the fish is leap3d.py's frames; later it is gone
        fish(s, "basket" if plate else "fish")
    if plate == "v1w" or "v1w" in sys.argv:                               # its own run: the sea is cut open
        coast_more.open_way(s)
    coast_more.slim(s, {"k1": ("rock", "basket", "front"), "c1": ("basket",), "v1": (), "v1w": ()})
