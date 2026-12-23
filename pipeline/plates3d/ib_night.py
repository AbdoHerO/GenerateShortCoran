"""The gathering place by night (Part 1): deep blue sky without stars or moon (the film draws the one star and the moon), small lamps. The place: ib_hills.py."""
import math

import ib_hills as h
import village3d as v
from ib_hills import CAMS, GRID, MARKS, SEA, ground    # noqa: F401

SHOTS = {k: CAMS[k] for k in ("w", "e", "c")}


def build(s):
    h.place(s, lit=1.0, tint=(0.98, 1.00, 1.02), far=(0.050, 0.070, 0.125)); s.light(sun=1.15, sun_col=(0.40, 0.60, 1.0), sun_dir=(0.30, 0.10, -0.90), exposure=0.85); v.bpy.data.objects["sun"].data.angle = math.radians(40)      # no clear shadow: the moon moves
    v.night_sky(moon=(0.0, 0.0, -1.0), moon_r=0.05, top="#0a1636", low="#2b3a63", stars=0.0, fill=1.7, seen=0.80); v.haze((0.016, 0.026, 0.060), 150, 0.72); v.fold(s, h.FOLD)
