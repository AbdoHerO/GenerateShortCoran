"""Night (Part 6, 21:70): the fire has burned down, embers and ash; his light stands where it was. The place: ib_pyre.py."""
import math

import ib_hills as h    # noqa: F401
import ib_pyre as p
import village3d as v
from ib_pyre import CAMS, GRID, MARKS, SEA, ground    # noqa: F401

SHOTS = {k: CAMS[k] for k in ("f", "n")}


def build(s):
    p.place(s, tint=(0.98, 1.00, 1.02), far=(0.050, 0.070, 0.125)); p.bed(s, 7.0, thick=0.20); p.fire_lamps(s, 90, (1.0, 0.30, 0.07), 0.45); s.light(sun=1.0, sun_col=(0.40, 0.60, 1.0), sun_dir=(0.30, 0.10, -0.90), exposure=0.85); v.bpy.data.objects["sun"].data.angle = math.radians(40)
    v.night_sky(moon=(0.0, 0.0, -1.0), moon_r=0.05, top="#0a1636", low="#2b3a63", stars=0.7, fill=1.5, seen=0.80); v.haze((0.016, 0.026, 0.060), 150, 0.72); v.fold(s, p.FOLD)
