"""The quiet house in the morning: the tree in blossom, flowers, warm sun from the right (home3d.py)."""
import home3d as h
import village3d as v
from home3d import ground, SHOTS as _S  # noqa: F401

SHOTS = {"h1": _S["h1"], "h4": ((-3.9, -3.9, 1.85), (-1.7, 1.2, 2.25), 50, (1.30, 1.14))}


def build(s):
    h.yard(s, "blossom", 0.0, 1.1, (1.18, 1.20, 0.90), (0.52, 0.58, 0.72)); h.greener(0.75, (0.20, 0.38, 0.07, 1))
    s.light(hdr="kloofendal_48d_partly_cloudy_puresky", turn=200, seen=1.0, fill=0.45, sun=6.6, sun_col=(1.0, 0.84, 0.62), sun_dir=(-0.66, 0.62, -0.46), exposure=0.1); v.haze((0.82, 0.82, 0.84), 170, 0.5)
