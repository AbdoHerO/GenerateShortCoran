"""The shore below the town of Yunus's people in the morning (Part 6, the end): the beach, the open sea, the town on its hill far behind."""
import town3d as t
import village3d as v
from town3d import CAMS, MARKS, SEA, ground    # noqa: F401

SHOTS = {"b1": CAMS["b1"]}
GRID = (-250, -110)


def build(s):
    t.town(s, morning=True, beach=(-205.0, -60.0), hills=(0.56, 0.58, 0.68))
    s.light(hdr="kloofendal_48d_partly_cloudy_puresky", turn=-14, seen=1.0, fill=0.50, sun=6.4, sun_col=(1.0, 0.86, 0.66), sun_dir=(-0.80, 0.30, -0.52), exposure=0.10)
    v.haze((0.76, 0.80, 0.84), 520, 0.42); v.fold(s, {"b1": {"gate": "far", "gear": "far", "front": "back", "houses": "far"}})
