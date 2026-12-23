"""The ship stopped in the shallows before the beach, its sail slack (Part 3, 18:71 «فطلبا من أهلها»): the bow to the right."""
import cove
from cove import GRID, SEA, terrain as ground    # noqa: F401

SAIL = (2.4, 11.0, -8.0)
SHOTS = {"b2": ((-3.6, -11.2, 2.65), (1.8, 6.0, -0.15), 58, (1.28, 1.15))}
MARKS = {"b2": [(9.6, -1.6), (10.2, .3)]}


def build(s):
    cove.build(s, SHOTS, sail=(*SAIL, "slack", "whole"), sun=8.5, exposure=.45)
