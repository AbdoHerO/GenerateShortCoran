"""The village in the morning: over the roofs down to the wall, then along it (Part 6, 18:82)."""
import village3d as v
from village3d import ground  # noqa: F401

SHOTS = {
    "w1": ((-13.6, -12.6, 7.6), (-1.2, 1.6, 2.05), 50, (1.30, 1.22)),
    "w2": ((-3.9, -8.9, 1.75), (0.55, 0.6, 1.05), 54, (1.62, 1.18)),
}


def build(s):
    v.village(s, 0.0, hills=v.HOURS["morning"]["hills"]); v.hour(s, "morning")
