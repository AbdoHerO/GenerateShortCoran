"""The same settlement in the late afternoon (Part 2): the steps of the chiefs' house, the low wall in the shade. The place: nuh_town.py."""
import nuh_town as n
import village3d as v
from nuh_town import CAMS, GRID, MARKS, SEA, ground    # noqa: F401

SHOTS = {k: CAMS[k] for k in ("t1", "w1", "u1")}


def build(s):
    n.town(s, hills=(0.62, 0.52, 0.52))
    s.light(hdr="rosendal_park_sunset_puresky", turn=140, seen=1.0, fill=0.55, sun=7.0, sun_col=(1.0, 0.74, 0.48), sun_dir=(0.78, 0.46, -0.40), sky_tint=(1.05, 1.0, 0.90), exposure=0.08)
    v.haze((0.88, 0.74, 0.60), 300, 0.45); v.fold(s, {"t1": {"front": "back"}, "w1": {"front": "back"}, "u1": {"front": "back"}})
