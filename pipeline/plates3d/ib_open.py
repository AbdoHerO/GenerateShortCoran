"""The same evening before there is any wood (Part 6, before 21:68): the open ground of ib_wood.py without the heap and without its shadow. The place: ib_pyre.py."""
import ib_wood
from ib_pyre import CAMS, GRID, MARKS, SEA, ground    # noqa: F401

SHOTS = {"m": CAMS["m"]}


def build(s):
    ib_wood.build(s, wood=False)
