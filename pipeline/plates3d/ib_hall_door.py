"""The stone hall, from the row of stones to its open door and the bright land (Parts 3 and 4: the men who answer, who leave, who come back). No stone is in the
picture, so the same plate serves before and after the cut. The hall is a layer of its own before the land. The place: ib_hall.py."""
import ib_hall as h
from ib_hall import GRID, SEA, ground, view    # noqa: F401

SKY = True
SHOTS = {"i3": view((-1.25, 9.7, 1.70), (0.55, 0.0), 0.40, 56, (1.50, 1.16))}
MARKS = {"i3": [(6.2, 0.2), (5.0, -1.3)]}
h.SHOTS = SHOTS


def build(s):
    h.inside(s, False, SHOTS)
