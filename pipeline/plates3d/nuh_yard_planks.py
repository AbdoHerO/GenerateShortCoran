"""Planks and nails go on, at noon (Part 3, 11:38). The place: nuh_yard.py."""
import nuh_yard as y
from nuh_yard import CAMS, GRID, MARKS, SEA, ground    # noqa: F401

SHOTS = {k: CAMS[k] for k in ("p1",)}


def build(s):
    y.make(s, "planks", "noon", front=((5.4, 7.0),))
