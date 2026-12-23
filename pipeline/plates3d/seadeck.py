"""On the deck of the ship at sea (Part 3, 18:71-73): the world of opensea.py with the whole ship in one layer (no seam between
the deck and the starboard side when the camera stands on board). Layers: back, ship; the plank is out.
"""
import opensea
from opensea import GRID, SEA, ground    # noqa: F401

SHOTS = {
    "k1": ((5.6, 0.9, 2.85), (-2.2, -0.30, 1.40), 58, (1.26, 1.16)),         # the deck from the bow: mast, hatch, stern
    "k2": ((0.45, 2.05, 2.74), (4.8, -1.30, 1.42), 56, (1.36, 1.16)),         # across the fore deck to the starboard rail and the sea
}
MARKS = {"k1": [(6.0, -.9), (6.0, .9)], "k2": [(4.9, -.9), (4.6, .62)]}


def build(s):
    opensea.build(s, SHOTS, near=None, plank="out")
