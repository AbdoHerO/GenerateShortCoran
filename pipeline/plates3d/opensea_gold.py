"""The ship on the open sea in the golden afternoon (Part 3, the end of 18:73): the outside view of opensea.py."""
import opensea
from opensea import GRID, MARKS, SEA, ground    # noqa: F401

SHOTS = {"o1": opensea.SHOTS["o1"]}


def build(s):
    opensea.build(s, SHOTS, dull=.8, air=((.80, .60, .50), .62), hdr="evening_road_01_puresky", turn=117, seen=.95, fill=.42, sun=8.5, sun_col=(1.0, .60, .30), sun_dir=(.52, .74, -.30), sky_tint=(1.18, .98, .80), exposure=.15, look="AgX - Punchy")
