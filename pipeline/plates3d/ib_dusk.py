"""The gathering place at the end of the day (Part 2): the sun goes down behind the western hill (the film draws it). The place: ib_hills.py."""
import ib_hills as h
import village3d as v
from ib_hills import CAMS, GRID, MARKS, SEA, ground    # noqa: F401

SHOTS = {"w": CAMS["w"]}


def build(s):
    h.camp(s, far=(0.44, 0.34, 0.42)); s.light(hdr="qwantani_dusk_1_puresky", turn=100, seen=1.0, fill=0.80, sun=1.6, sun_col=(1.0, 0.62, 0.40), sun_dir=(-0.10, -0.90, -0.20), exposure=0.20)
    v.haze((0.62, 0.46, 0.44), 170, 0.60)
