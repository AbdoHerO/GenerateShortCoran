"""The plain before the work, in the evening (Part 3, 11:36-37): timber, nails, one adze, lying. The place: nuh_yard.py."""
import nuh_yard as y
from nuh_yard import CAMS, GRID, MARKS, SEA, ground    # noqa: F401

SHOTS = {k: CAMS[k] for k in ("e1", "e2")}


def build(s):
    y.make(s, None, "eve", front=((-4.6, -3.6), (3.6, -3.4), (-1.2, 6.2), (-5.4, 6.0)))
