"""The beach of cove.py in a bright morning with the ship under full sail passing by (Part 3, 18:71). The ship is free to move:
layers ship + near, middle of the hull at SAIL, bow to +x (the starboard side to the beach), its plank still whole.
The plate "back" is rendered without it: no shadow, reflection or hole stays on the water where it was (the scene draws them).
"""
import cove
from cove import GRID, SEA, terrain as ground    # noqa: F401

SAIL = (2.0, 18.0, 0.0)
SHOTS = {"b1": ((-5.0, -11.8, 2.70), (-2.6, 12.8, -0.85), 56, (1.46, 1.15))}
MARKS = {"b1": [(10.0, -1.5), (10.2, .3)]}


def build(s):
    cove.build(s, SHOTS, sail=(*SAIL, "full", "whole"), sun=8.5, exposure=.45)
    show, boat = s.show, s.layers["ship"] + s.layers["near"]

    def without(names, sky):
        for o in boat:
            o.hide_render = tuple(names) == ("back",)
        show(names, sky)
    s.show = without
