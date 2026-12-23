"""The same shore early in the morning for Part 1 (18:60, 62, 64): the long beaches on both sides of the spit.
The way out runs along the first sea, to the right; c2 is the stop on the far beach, on the second sea. See coast_more.py."""
import math
import sys

import coast_more
import fish3d
from coast_more import ground  # noqa: F401

SEA = True
BASKET = (23.6, -19.3, 0.9)
SHOTS = {
    "m1": ((-16.6, -16.4, 2.4), (-28.0, -14.6, 0.05), 54, (1.70, 1.16)),   # beside them on the first beach
    "c2": ((21.75, -20.25, 2.15), (23.529, -19.336, 0.411), 48, (1.26, 1.34)),  # over the basket: it is empty
}
MARKS = {"m1": [(7, 1), (7.2, -1)]}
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
