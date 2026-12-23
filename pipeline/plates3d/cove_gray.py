"""The beach of cove.py under gathered clouds (Part 4, 18:74): the same place, cameras c4 and g1-g3."""
import cove
from cove import GRID, MARKS, SEA, ground    # noqa: F401

SHOTS = {k: cove.SHOTS[k] for k in ("c4", "g1", "g2", "g3")}
LIGHT = dict(hdr="overcast_soil_puresky", turn=-165, seen=.55, fill=.50, sun=.9, sun_col=(1.0, .93, .84), sun_dir=(.42, .72, -.62), sky_tint=(.88, .98, 1.12), exposure=.1, look="AgX - Medium High Contrast")


def build(s):
    cove.build(s, SHOTS, dull=.25, air=((.36, .41, .50), .34), **LIGHT)
