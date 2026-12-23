"""The same town in the morning (Part 6): the road, the square, a lane whose doors open (layer "doors"), the roofs down to the sea."""
import town3d as t
import village3d as v
from town3d import CAMS, GRID, MARKS, SEA, ground    # noqa: F401

SHOTS = {k: CAMS[k] for k in ("r1", "s1", "st", "v1")}


def build(s):
    t.town(s, morning=True, doors=True, hills=(0.56, 0.58, 0.68))
    s.light(hdr="kloofendal_48d_partly_cloudy_puresky", turn=-14, seen=1.0, fill=0.50, sun=6.4, sun_col=(1.0, 0.86, 0.66), sun_dir=(-0.80, 0.30, -0.52), exposure=0.10)
    v.haze((0.76, 0.80, 0.84), 520, 0.42); v.fold(s, {"r1": {"gear": "far", "front": "back", "houses": "far", "doors": "far"}, "s1": {"gate": "far", "front": "back", "doors": "far"}, "st": {"gate": "far", "front": "back"}, "v1": {"gate": "far", "gear": "far", "front": "back", "houses": "far", "doors": "far"}})
