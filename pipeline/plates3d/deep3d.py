"""Yunus, Parts 2-4: under the surface of the sea of storm3d.py (37:142; 21:87). CAMERAS ONLY: the dark water, the faint light from above that
dies with the depth, and the great fish (one immense dark shape, no open mouth, no teeth, no eye) are LIVE, drawn by renderer/js/deep3d.js:
nothing here stands still, so nothing is worth baking. The plates (a plain sky.jpg and meta.json) take seconds; they carry the cameras.
The surface is z = 0. `ground` lies far below the picture: no light throws a glow on a floor here (light(..., { float: true })).
"""
import numpy as np

SEA = False
GRID = (-40, -40)
SHOTS = {
    "d1": ((0.0, -9.0, -7.0), (0.0, 0.0, -6.8), 54, (1.0, 1.0)),               # beside the light: the shape passes far behind it
    "d2": ((0.0, -7.0, -13.0), (0.0, 0.0, -13.0), 50, (1.0, 1.0)),             # near the light: the flank passes close behind it, then darkness
}
MARKS = {}


def ground(x, y):
    return 0 * np.asarray(x, float) + 0 * np.asarray(y)


def build(s):
    s.light(hdr="overcast_soil_puresky", sun=0, seen=.004, fill=.004, exposure=0)
