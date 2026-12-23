"""The town of Yunus's people in the afternoon (Part 1): the road, the street with the gate, the square. Low sun from the sea side."""
import town3d as t
import village3d as v
from town3d import CAMS, GRID, MARKS, SEA, ground    # noqa: F401

SHOTS = {k: CAMS[k] for k in ("r1", "g1", "s1")}


def build(s):
    t.town(s, hills=(0.60, 0.52, 0.54))
    s.light(hdr="qwantani_late_afternoon_puresky", turn=110, seen=0.95, fill=0.85, sun=8.0, sun_col=(1.0, 0.74, 0.48), sun_dir=(0.80, 0.53, -0.40), exposure=0.05)
    v.haze((0.80, 0.72, 0.64), 520, 0.42); v.fold(s, {"r1": {"gear": "far", "front": "back", "houses": "far"}, "g1": {"gear": "far", "front": "back", "houses": "gate"}, "s1": {"gate": "far", "front": "back"}})
