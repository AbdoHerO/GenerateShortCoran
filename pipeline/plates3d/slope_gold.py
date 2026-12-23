"""The path of slope.py in the golden light of late afternoon (Part 4, the end of 18:76): the camera of h2."""
import slope
from slope import GRID, MARKS, SEA, ground    # noqa: F401

SHOTS = {"h2": (*slope.SHOTS["h2"][:3], (1.54, 1.28))}          # wider: the camera turns and rises under the end card


def build(s):
    slope.build(s, SHOTS, dull=.7, air=((.74, .56, .50), .60), hdr="evening_road_01_puresky", turn=-147, seen=.95, fill=.42, sun=8.5, sun_col=(1.0, .60, .30), sun_dir=(.62, -.62, -.33), sky_tint=(1.18, .98, .80), exposure=.15, look="AgX - Punchy")
