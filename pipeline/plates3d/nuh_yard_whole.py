"""The finished hull on the plain (Part 3, 11:38-39; Part 4). The place: nuh_yard.py."""
import nuh_yard as y
from nuh_yard import CAMS, GRID, MARKS, SEA, ground    # noqa: F401

SHOTS = {k: CAMS[k] for k in ("w1",)}


def build(s):
    y.make(s, "whole", "late", front=((-27.6, 3.4), (-22.6, 1.6)))
