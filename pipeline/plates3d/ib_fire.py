"""The great fire at nightfall (Part 6, 21:68-69): the light of the fire on the land; the film draws the flames. The place: ib_pyre.py."""
import math

import ib_hills as h
import ib_pyre as p
import village3d as v
from ib_pyre import CAMS, GRID, MARKS, SEA, ground    # noqa: F401

SHOTS = {"f": CAMS["f"]}


def build(s):
    p.place(s, tint=(1.10, 1.04, 0.98), far=(0.105, 0.100, 0.170)); p.bed(s, 9.0, thick=0.42); p.fire_lamps(s, 2600); s.light(hdr="qwantani_dusk_2_puresky", turn=230, seen=0.030, fill=0.045, sun=0.10, sun_col=(0.60, 0.70, 1.0), sun_dir=(0.30, 0.10, -0.90), sky_tint=(0.60, 0.88, 1.34), exposure=0.25); v.bpy.data.objects["sun"].data.angle = math.radians(40); h.tip(5)
    v.haze((0.050, 0.046, 0.080), 170, 0.62); v.fold(s, p.FOLD)
