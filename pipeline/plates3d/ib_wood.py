"""Evening, before the fire (Part 6, 21:68): the wood in a heap on the open ground, the sun is down. The place: ib_pyre.py."""
import math

import ib_hills as h
import ib_pyre as p
import village3d as v
from ib_pyre import CAMS, GRID, MARKS, SEA, ground    # noqa: F401

SHOTS = {k: CAMS[k] for k in ("m", "w")}


def build(s, wood=True):
    p.place(s, far=(0.30, 0.26, 0.37))
    if wood:
        p.heap(s)
    s.light(hdr="qwantani_dusk_2_puresky", turn=230, seen=0.090, fill=0.24, sun=1.1, sun_col=(1.0, 0.76, 0.62), sun_dir=(0.62, 0.55, -0.40), sky_tint=(0.88, 0.98, 1.14), exposure=0.40); v.bpy.data.objects["sun"].data.angle = math.radians(40); h.tip(5)
    v.haze((0.18, 0.15, 0.19), 190, 0.60); v.fold(s, p.FOLD)
