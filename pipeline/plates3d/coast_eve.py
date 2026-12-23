"""The same shore at sunset (Parts 1, 2): the sun is low over the second sea, out of every frame; see coast_more.py."""
import math

import coast_more
from coast_more import ground  # noqa: F401
from coast_p2 import SHOTS as DAY

SEA = True
SHOTS = {
    "b1": DAY["b1"],                                                      # the same lens as in the morning: only the light changes
    "b2": ((13.0, -13.0, 2.4), (24.5, -10.6, 0.7), 54, (1.60, 1.16)),     # beside them, the second sea behind
    "g1": ((16.2, 1.6, 2.7), (3.0, 17.4, 0.7), 54, (1.36, 1.16)),         # Part 1: they have passed the rock, the first sea far behind
    "e1": ((14.6, -4.0, 3.4), (22.6, -22.0, 0.9), 56, (1.26, 1.20)),      # the beach along its length: they walk away
}
MARKS = {"b1": [(7.5, -0.8), (7.6, 0.8)], "b2": [(7.0, -1.0), (7.2, 0.8)], "e1": [(12, 0.8), (12.2, -0.8), (22, 0)]}
A = math.radians(-22)                                                     # where the sun stands, from +x




def build(s):
    # dusk sky turned so that its glow is where our sun stands; warm at the horizon, violet above
    coast_more.build(s, SHOTS, hill=((0.46, 0.36, 0.42, 1), 0.30), hdr="qwantani_dusk_2_puresky", turn=-32.3 + 22, seen=0.80, fill=0.60, sun=9.5,
                     sun_col=(1.0, 0.44, 0.17), sun_dir=(-math.cos(A), -math.sin(A), -0.17), exposure=0.30)
    coast_more.sky_colours(s, [(0.0, (1.50, 0.74, 0.36)), (0.10, (1.42, 0.78, 0.46)), (0.30, (1.08, 0.74, 0.74)), (0.75, (0.62, 0.60, 0.92))])
    coast_more.slim(s, {"g1": ("rock",), "b2": (), "e1": ()})
