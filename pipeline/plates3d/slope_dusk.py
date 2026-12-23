"""The path of slope.py winding into the hills at dusk (Part 4, under the end card)."""
import slope
from slope import GRID, MARKS, SEA, ground    # noqa: F401

SHOTS = {"p1": slope.SHOTS["p1"]}


def build(s):
    slope.build(s, SHOTS, dull=.6, air=((.40, .33, .52), .42), hdr="qwantani_dusk_2_puresky", turn=45, seen=.62, fill=.50, sun=.7, sun_col=(1.0, .66, .52), sun_dir=(.7, -.5, -.30), sky_tint=(.92, .84, 1.06), exposure=.05, look="AgX - Medium High Contrast")
