"""The settlement of Nuh's people by day (Part 1): from the plain, the square, the lane with one door. The place: nuh_town.py."""
import nuh_town as n
import village3d as v
from nuh_town import CAMS, GRID, MARKS, SEA, ground    # noqa: F401

SHOTS = {k: CAMS[k] for k in ("c1", "q1", "l1")}


def build(s):
    n.town(s, hills=(0.58, 0.60, 0.66))
    s.light(hdr="kloofendal_38d_partly_cloudy_puresky", turn=60, seen=1.8, fill=0.62, sun=7.0, sun_col=(1.0, 0.90, 0.74), sun_dir=(0.62, 0.44, -0.62), sky_tint=(0.84, 0.97, 1.13), exposure=0.15)
    v.haze((0.78, 0.80, 0.80), 420, 0.45); v.fold(s, {"c1": {"gear": "far", "houses": "far", "front": "back"}, "q1": {"front": "back"}, "l1": {"front": "back", "gear": "far"}})
