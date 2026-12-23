"""The cut-away under the wall (village_cut.py) at another hour: night."""
import village_cut as c
from village_cut import GRID, ground  # noqa: F401

SHOTS = {"u1": c.SHOTS["u1"]}


def build(s):
    c.cut(s, 6.5, "night")
