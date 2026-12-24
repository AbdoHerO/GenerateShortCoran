"""The House in its valley (Part 7, 2:127): the walls stand knee-high. The place: ib_vale.py."""
import ib_vale as p
from ib_vale import CAMS, GRID, MARKS, SEA, ground    # noqa: F401

SHOTS = {k: CAMS[k] for k in ("b",)}


def build(s):
    p.place(s, 2.6, 56); p.morning(s)
