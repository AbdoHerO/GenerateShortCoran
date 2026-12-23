"""The gathering place at first light (Part 2): the sky is bright behind the eastern hills, the sun is not up. The place: ib_hills.py."""
import math

import ib_hills as h
import village3d as v
from ib_hills import CAMS, GRID, MARKS, SEA, ground    # noqa: F401

SHOTS = {"e": CAMS["e"]}


def build(s):
    h.place(s, far=(0.50, 0.44, 0.50)); s.light(hdr="qwantani_dawn_puresky", turn=54, seen=0.17, fill=0.32, sun=0.9, sun_col=(1.0, 0.70, 0.46), sun_dir=(0.10, 0.86, -0.20), sky_tint=(1.04, 0.96, 1.00), exposure=0.10); v.bpy.data.objects["sun"].data.angle = math.radians(24); h.tip(-1.5)      # the bright place of the sky stands over the saddle; no clear shadow yet
    v.haze((0.34, 0.27, 0.27), 200, 0.60); v.fold(s, h.FOLD)
