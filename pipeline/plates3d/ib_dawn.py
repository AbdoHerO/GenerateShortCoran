"""The gathering place at first light (Part 2): the sky is bright behind the eastern hills, the sun is not up. The place: ib_hills.py."""
import ib_hills as h
import village3d as v
from ib_hills import CAMS, GRID, MARKS, SEA, ground    # noqa: F401

SHOTS = {"e": CAMS["e"]}


def build(s):
    h.camp(s, far=(0.50, 0.44, 0.50)); s.light(hdr="qwantani_dawn_puresky", turn=0, seen=1.0, fill=0.85, sun=1.1, sun_col=(1.0, 0.72, 0.50), sun_dir=(0.10, 0.86, -0.18), exposure=0.35)
    v.haze((0.66, 0.56, 0.54), 190, 0.60)
