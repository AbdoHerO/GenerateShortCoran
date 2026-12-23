"""The quiet house at first light: buds on the tree, the lamp still lit (home3d.py)."""
import home3d as h
import village3d as v
from home3d import ground, SHOTS as _S  # noqa: F401

SHOTS = {"h1": _S["h1"]}


def build(s):
    h.yard(s, "buds", 1.6, 0.95, (1.18, 1.18, 0.92), (0.62, 0.46, 0.52)); h.greener(0.35)
    s.light(hdr="qwantani_sunrise_puresky", turn=120, seen=0.85, fill=0.60, sun=2.2, sun_col=(1.0, 0.62, 0.42), sun_dir=(-0.86, 0.46, -0.20), exposure=0.0); v.haze((0.80, 0.58, 0.54), 130, 0.6)
