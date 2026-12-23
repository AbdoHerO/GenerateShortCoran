"""The same settlement by night (Part 1): the square and the lane, a plain moon, small lamps behind a few windows. The place: nuh_town.py."""
import nuh_town as n
import village3d as v
from nuh_town import CAMS, GRID, MARKS, SEA, ground    # noqa: F401

SHOTS = {k: CAMS[k] for k in ("q1", "l1")}


def build(s):
    n.town(s, lamp=7.0, hills=(0.055, 0.075, 0.13)); v.hour(s, "night")
    v.fold(s, {"q1": {"front": "back"}, "l1": {"front": "back", "gear": "far"}})
