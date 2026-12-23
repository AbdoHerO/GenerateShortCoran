"""The ship begun, in the cool morning (Part 3, 11:38): the keel and the first ribs. The place: nuh_yard.py."""
import nuh_yard as y
from nuh_yard import CAMS, GRID, MARKS, SEA, ground    # noqa: F401

SHOTS = {k: CAMS[k] for k in ("k1",)}


def build(s):
    y.make(s, "keel", "morn", front=((20.0, 9.0), (24.0, 13.4)))
