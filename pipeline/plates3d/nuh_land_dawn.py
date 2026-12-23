"""On the deck of the resting ship, first light, everything still (Part 6, 11:45-47: his call, the answer, his plea; the picture never changes). The place: nuh_land.py."""
import math
import sys

import nuh_land as ld
import village3d as v
from nuh_land import GRID, SEA, deck, ground    # noqa: F401
from lib3d import bpy

SHOTS = {"d2": (deck(-1.6, 4.4, 2.05), (1.9, -9.0, deck(0, 0)[2] + .10), 56, (1.60, 1.26))}       # the camera of nuh_flood.py d1, a hand higher: the same place on the same deck
MARKS = {"d2": [(7.4, -1.15)]}


def build(s):
    ld.mountain(s, tint=(1.04, .98, .96)); ld.ship(s); ld.boulders(s, [(58, -60, 3), (63, -40, 4), (55, -92, 3.4), (49, -100, 2.4)])
    if "look" in sys.argv:
        ld.stand_in(s)
    s.light(hdr="belfast_sunset_puresky", turn=86, sun=2.0, sun_col=(1.0, .84, .70), sun_dir=(-.62, .70, -.34), sky_tint=(.97, .97, 1.0), seen=.42, fill=.62, exposure=.25); bpy.data.objects["sun"].data.angle = math.radians(24); v.haze((.50, .47, .50), 520, .70, 30); v.finer(1.15, 14, ("d2",))
