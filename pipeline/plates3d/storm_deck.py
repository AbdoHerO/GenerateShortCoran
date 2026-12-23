"""On the deck of the laden ship at night (Yunus, Part 2, 37:141): the ship of storm3d.py, its lamp lower for a camera that stands on board.
The camera moves with the ship; the sea and the sky swing beyond the rail (`world` in the shot, set3d.js). Layers: ship, lamp.
"""
import storm3d
from storm3d import GRID, SEA, deck, ground    # noqa: F401

SHOTS = {
    "k1": (deck(-4.50, .20, 1.74), deck(1.2, -.02, .02), 58, (1.30, 1.26)),      # from the stern to the mast, the lamp and the bow
    "k2": (deck(-1.45, -.30, 1.36), deck(.72, 1.22, .50), 54, (1.24, 1.18)),     # the goods at the rail, the sea behind them
}
MARKS = {"k1": [(4.9, 0.1), (6.0, -1.15), (5.7, 1.25)]}


def build(s):
    storm3d.build(s, power=250, cool=.7, fill=.05, stern=False)
