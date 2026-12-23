"""The same shore early in the morning for Part 1 (18:60, 62, 64): the long beaches on both sides of the spit.
Way out along the first sea = to the right; the beach past the junction lies on the second sea. See coast_more.py."""
import math
import sys

import coast_more
import fish3d
from coast_eve import SHOTS as EVE
from coast_more import ground  # noqa: F401

SEA = True
BASKET = (23.6, -19.3, 0.9)
SHOTS = {
    "m1": ((-16.6, -16.4, 2.4), (-28.0, -14.6, 0.05), 54, (1.70, 1.16)),   # beside them on the first beach
    "m2": ((-13.2, 4.0, 2.0), (-19.6, -12.0, 0.75), 54, (1.30, 1.16)),     # ahead of them, low: they come fast
    "m3": ((16.6, -20.4, 2.3), (28.0, -18.4, 0.0), 54, (1.60, 1.16)),     # beside them on the far beach (second sea)
    "c2": ((21.75, -20.25, 2.15), (24.1, -18.8, 0.10), 48, (1.26, 1.34)),  # over the basket: it is empty
    "t1": ((25.6, -27.0, 3.3), (14.6, 8.0, 0.6), 54, (1.26, 1.18)),       # looking back: the rock far off, their prints
    "f1": ((21.9, -18.2, 1.7), (20.6, -7.0, 0.45), 54, (1.30, 1.18)),     # low behind their prints on the way back
    "e1": EVE["e1"],                                                      # the same lens as at sunset and at night
}
MARKS = {"m1": [(7, 1), (7.2, -1)], "m2": [(6.6, -0.7), (7.4, 0.9)], "m3": [(7, 0.9), (7.2, -1)], "t1": [(9, 0.7), (9.4, -0.9)], "f1": [(5.6, -0.7), (6.6, 0.8)]}
A = math.radians(238); EL = 0.40


def build(s):
    coast_more.build(s, SHOTS, clear=3.2, hill=((0.62, 0.56, 0.62, 1), 0.62), turn=150, seen=1.0, fill=0.50, sun=6.8, sun_col=(1.0, 0.70, 0.42),
                     sun_dir=(-math.cos(A), -math.sin(A), -EL), exposure=0.28)
    coast_more.sky_colours(s, [(0.0, (1.34, 1.02, 0.78)), (0.10, (1.20, 1.00, 0.86)), (0.32, (1.02, 0.99, 0.98)), (0.8, (0.92, 0.97, 1.06))])
    coast_more.slim(s, {k: () for k in SHOTS})
    x, y, rz = BASKET
    if not "c2" in sys.argv:                      # it stands there only in the close shot (elsewhere: prop3d.py)
        return
    for o in s.add(fish3d.make_basket(), "basket"):
        o.location, o.rotation_euler = (x, y, s.gz(x, y) - 0.012), (0, 0, rz)
