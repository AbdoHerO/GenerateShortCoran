"""The same town in the morning (Part 6): a lane whose doors open (layer "doors"; DOOR in yn_p6.js), and the roofs down to the sea."""
import town3d as t
import village3d as v
from town3d import CAMS, MARKS, SEA, ground    # noqa: F401

SHOTS = {k: CAMS[k] for k in ("st", "v1", "v2")}
GRID = (0, 10)


def build(s):
    t.town(s, morning=True, doors="st" in t.WANT, hills=(0.56, 0.58, 0.68))
    s.light(hdr="kloofendal_48d_partly_cloudy_puresky", turn=-14, seen=1.0, fill=0.50, sun=6.4, sun_col=(1.0, 0.86, 0.66), sun_dir=(-0.80, 0.30, -0.52), exposure=0.10)
    v.haze((0.76, 0.80, 0.84), 520, 0.42); v.fold(s, {"st": {"gate": "far", "front": "back"}, "v1": {"gate": "far", "gear": "far", "front": "back", "houses": "far"}, "v2": {"gate": "far", "gear": "far", "front": "back", "houses": "far"}})
