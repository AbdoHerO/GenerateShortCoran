"""The House in its valley (Part 7, 2:127): the first row of stones, the second begun. The place: ib_vale.py."""
import ib_vale as p
from ib_vale import CAMS, GRID, MARKS, SEA, ground    # noqa: F401

SHOTS = {k: CAMS[k] for k in ("a",)}


def build(s):
    p.place(s, 1.55, 74); p.morning(s)
