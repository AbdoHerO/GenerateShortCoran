"""The gathering place at the end of the day (Part 2): the sun goes down behind the western hill (the film draws it). The place: ib_hills.py."""
import math

import ib_hills as h
import village3d as v
from ib_hills import CAMS, GRID, MARKS, SEA, ground    # noqa: F401

SHOTS = {"w": CAMS["w"]}


def build(s):
    h.place(s, far=(0.44, 0.34, 0.42)); s.light(hdr="qwantani_dusk_2_puresky", turn=230, seen=0.16, fill=0.18, sun=1.5, sun_col=(1.0, 0.60, 0.36), sun_dir=(0.06, -0.92, -0.17), sky_tint=(0.94, 1.04, 1.04), exposure=0.10); v.bpy.data.objects["sun"].data.angle = math.radians(24); h.tip(5)
    v.haze((0.30, 0.19, 0.17), 200, 0.60); v.fold(s, h.FOLD)
