"""The stone hall from outside, bright day (Parts 3 and 5). The place: ib_hall.py; the land: ib_hills.py. Nobody is in the pictures.

o1: the hall on its open land, from the side (its door is only dark from there). o2: from its door, the wide land and the sky (21:56).
d1: before the open door; far inside, the big stone (Part 5: its small ones lie in pieces). d2: from beside the door, out to the open ground where the men stand.
"""
import sys

import ib_hall as h
import ib_hills as ib
import lib3d
import village3d as v
from ib_hall import GRID, SEA, ground, view    # noqa: F401

SKY = True
SHOTS = {
    "o1": view((10.5, -15.5, 1.85), (-0.6, 1.0), 0.47, 54, (1.50, 1.16)),
    "o2": view((0.9, -2.6, 1.75), (-5.0, -42.0), 0.60, 56, (1.50, 1.20)),
    "d1": view((-1.2, -11.6, 1.85), (-0.35, 0.0), 0.40, 56, (1.56, 1.16)),
    "d2": view((2.4, -1.1, 1.90), (-6.0, -9.0), 0.36, 56, (1.56, 1.18)),
}
MARKS = {"o1": [(13.5, -0.4)], "d1": [(7.2, -1.1), (8.6, 2.3)], "d2": [(5.4, 0.4), (8.5, -1.2)]}
h.SHOTS = SHOTS


def build(s):
    if ib.ROUGH > 1:
        s.sc.render.use_simplify = True; s.sc.cycles.texture_limit_render = "1024"
    one = [k for k in SHOTS if k in sys.argv] or list(SHOTS); h.outside(s, {k: SHOTS[k] for k in one}); h.room(s, "hall")
    if "d1" in one:
        h.row(s, True, "hall"); h.area(s, "in", (0, 6.0, h.H - 0.35), (7.5, 9.0), 420, (1.0, 0.93, 0.84), (0, 0.25, -1))                          # the room is darker than the day, not black
    v.pebbles(s, int(220 / ib.ROUGH), (-13, 14, -18, 1), 4, (0.03, 0.15), keep=lambda x, y: y < -h.T - 0.2 or abs(x) > h.W / 2 + h.T + 0.2)
    v.tufts(s, [(-6.2, -1.2), (6.4, -1.5), (7.2, 2.0), (-4.6, -7.8), (5.4, -8.8), (3.9, -13.0), (-7.5, -4.4), (8.6, -11.8), (-3.4, -14.0), (2.6, -17.5), (-6.8, -16.0), (-9.4, -10.5)], 3, (6, 13), 0.55, (0.20, 0.44))
    s.light(hdr="kloofendal_48d_partly_cloudy_puresky", turn=300, seen=1.20, fill=0.55, sun=6.4, sun_col=(1.0, 0.90, 0.74), sun_dir=(0.48, 0.52, -0.70), sky_tint=(0.92, 1.0, 1.05), exposure=0.10)
    v.haze((0.80, 0.81, 0.82), 260, 0.55); v.finer(1.12, 14, ("o1", "d1", "d2")); lib3d.SAMPLES = 24
