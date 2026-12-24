"""The House in its valley (Part 7, 2:127-129): the walls stand higher, still low and open. The place: ib_vale.py."""
import ib_vale as p
from ib_vale import CAMS, GRID, MARKS, SEA, ground    # noqa: F401

SHOTS = {k: CAMS[k] for k in ("c", "d", "e")}


def build(s):
    p.place(s, 4.0, 34); p.morning(s)
