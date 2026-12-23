"""The ribs of the ship, in the morning (Part 3: cover, 11:38). The place: nuh_yard.py."""
import nuh_yard as y
from nuh_yard import CAMS, GRID, MARKS, SEA, ground    # noqa: F401

SHOTS = {k: CAMS[k] for k in ("r1", "r2")}


def build(s):
    y.make(s, "ribs", "morn", front=((-13.2, 6.4), (-16.6, 9.6), (-25.0, 17.8), (-24.8, 22.4)))
