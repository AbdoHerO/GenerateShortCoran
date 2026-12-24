"""The stone hall after the cut (21:58): small pieces where the stones stood, the big one whole (Parts 4 and 5). The place: ib_hall.py."""
import ib_hall as h
from ib_hall import GRID, INSIDE, MARKS, SEA, SKY, ground    # noqa: F401

SHOTS = {k: INSIDE[k] for k in ("i1", "i2")}
h.SHOTS = SHOTS


def build(s):
    h.inside(s, True)
