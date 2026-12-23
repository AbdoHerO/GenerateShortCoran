"""On the deck of the resting ship, first light, everything still (Part 6, 11:45-47: his call, the answer, his plea; the picture never changes), and once from the slope above it: the hull at rest, the quiet water far below. The place: nuh_land.py."""
import math
import sys

import numpy as np

import nuh_land as ld
import village3d as v
from nuh_land import GRID, SEA, deck, ground    # noqa: F401
from lib3d import bpy

H = (-10.0, 48.0)                                                                 # on the slope above the hull
SHOTS = {
    "d2": (deck(-1.6, 4.4, 2.05), (1.9, -9.0, deck(0, 0)[2] + .10), 56, (1.88, 1.22)),       # the camera of nuh_flood.py d1, a hand higher: the same place on the same deck
    "h2": ((*H, ld._t(*H) + 2.3), (-2.0, -6.0, 5.6), 50, (1.56, 1.24)),                      # over the hull, cut by both sides of the picture, to the water and the light at the edge of the clouds
}
MARKS = {"d2": [(7.4, -1.15)]}


def build(s):
    one = [q for q in SHOTS if q in sys.argv] or list(SHOTS); ld.mountain(s, near=(H[0] + 1.5, H[1] - 9.0, 13.0) if "h2" in one else None, tint=(1.04, .98, .96)); ld.ship(s); ld.boulders(s, [(58, -60, 3), (63, -40, 4), (55, -92, 3.4), (49, -100, 2.4)])
    if "h2" in one:
        rg = np.random.default_rng(12); ld.boulders(s, [(x, y, h) for x, y, h in ((rg.uniform(-34, 26), rg.uniform(17, 45), rg.uniform(.35, 1.0) ** 2 * 2.4) for _ in range(110)) if math.hypot(x - H[0], y - H[1]) > 6])
    if "look" in sys.argv:
        ld.stand_in(s)
    up = one == ["h2"]                                                             # the side of the hull and of the slope that looks away from the light
    s.light(hdr="belfast_sunset_puresky", turn=86, sun=2.0, sun_col=(1.0, .84, .70), sun_dir=(-.62, .70, -.34), sky_tint=(.97, .97, 1.0), seen=.36 if up else .42, fill=1.25 if up else .62, exposure=.45 if up else .25); bpy.data.objects["sun"].data.angle = math.radians(24); v.haze((.50, .47, .50), 520, .70, 30); v.finer(1.15, 14, ("d2", "h2"))
