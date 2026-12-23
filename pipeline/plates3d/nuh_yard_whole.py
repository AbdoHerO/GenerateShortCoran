"""The finished hull on the plain (Part 3, 11:38-39; Part 4). The place: nuh_yard.py."""
import nuh_yard as y
from nuh_yard import CAMS, GRID, MARKS, SEA, ground    # noqa: F401

SHOTS = {k: CAMS[k] for k in ("w1", "w2")}


def build(s):
    y.make(s, "whole", "late", front=((-9.0, 2.4), (-4.4, 1.0), (7.0, 7.0)))
