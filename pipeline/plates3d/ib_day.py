"""The gathering place by day (Part 2), the same camera as at first light. The place: ib_hills.py."""
import ib_hills as h
import village3d as v
from ib_hills import CAMS, GRID, MARKS, SEA, ground    # noqa: F401

SHOTS = {"e": CAMS["e"]}


def build(s):
    h.place(s, far=(0.60, 0.62, 0.68)); s.light(hdr="kloofendal_48d_partly_cloudy_puresky", turn=300, seen=1.25, fill=0.55, sun=6.4, sun_col=(1.0, 0.90, 0.74), sun_dir=(0.34, 0.62, -0.72), sky_tint=(0.92, 1.0, 1.05), exposure=0.10)
    v.haze((0.80, 0.81, 0.82), 260, 0.55); v.fold(s, h.FOLD)
