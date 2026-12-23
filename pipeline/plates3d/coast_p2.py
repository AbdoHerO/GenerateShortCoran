"""The junction in the late morning, more cameras for Part 2 (18:68-70): see coast_more.py and coast.py."""
import coast_more
from coast_more import ground  # noqa: F401

SEA = True
SHOTS = {
    "w1": ((-7.4, -3.4, 6.6), (0.7, 20.0, 0.9), 56, (1.26, 1.16)),       # wide: the three at the rock before the two seas
    "r1": ((5.0, 15.4, 2.9), (-2.6, 2.0, 0.6), 54, (1.30, 1.16)),        # reverse over al-Khidr's shoulder: Musa, the dunes inland
    "r2": ((8.2, 4.6, 2.5), (-1.5, 15.0, 0.6), 54, (1.30, 1.16)),        # the two from the side, the first sea behind
    "b1": ((10.6, -4.6, 2.5), (6.4, 16.0, 1.0), 54, (1.30, 1.16)),       # the beach, looking back to the rock: they come to the lens
}
MARKS = {"w1": [(14.5, 1.0), (14.7, -0.6), (18.5, -3.2)], "r1": [(6.6, -0.9), (4.4, 1.0), (11.0, -2.6)],
         "r2": [(6.6, 0.9), (6.4, -0.9)], "b1": [(7.5, -0.8), (7.6, 0.8)]}
build = lambda s: (coast_more.build(s, SHOTS), coast_more.slim(s, {"r2": ()}))
