"""On the deck of the laden ship at night (Yunus, Part 2, 37:141): the ship of storm3d.py, its lamp lower for a camera that stands beside it.
The camera is on board and moves with the ship; the sea and the sky swing beyond the rail (`world` in the shot, set3d.js). Layers: ship, lamp.
"""
import storm3d
from storm3d import GRID, SEA, deck, ground    # noqa: F401

SHOTS = {
    "k1": (deck(-4.50, .20, 1.74), deck(1.2, -.02, .02), 58, (1.30, 1.18)),      # from the stern to the mast, the lamp and the bow
}
MARKS = {"k1": [(4.9, 0.1), (6.0, -1.15), (5.7, 1.25)]}


def build(s):
    storm3d.build(s, power=250, cool=.7, fill=.05)
