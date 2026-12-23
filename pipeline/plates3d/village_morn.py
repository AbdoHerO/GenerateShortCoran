"""The village in the morning: over the roofs down to the wall, then along it (Part 6, 18:82)."""
import village3d as v
from village3d import ground  # noqa: F401

SHOTS = {"w1": ((-13.6, -12.6, 7.2), (-0.8, 1.6, 1.9), 50, (1.34, 1.24))}


def build(s):
    v.village(s, 0.0, hills=v.HOURS["morning"]["hills"]); v.hour(s, "morning"); v.finer(1.25, 11)      # the film goes close to the wall
    v.fold(s, {"w1": {"front": "back"}})
