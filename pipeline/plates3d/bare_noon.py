"""The empty land of bare3d.py in the forenoon, without the plant: the ground under gourd3d.py (the same cameras). shade_yn.py takes the difference of the two
grounds: the shade of the leaves becomes a layer of its own that moves on the sand (37:146; As-Sa'di: its shade)."""
import bpy
import math

import bare3d
import coast_more
from bare3d import GRID, HIM, SEA, ground  # noqa: F401

# the way the lens looks at him: inland, a little against the light
SHOTS = {
    "p1": ((10.6, 6.6, 1.75), (-.87, 13.71, 2.30), 46, (1.25, 1.10)),          # his place on the right, free land on the left; wide: one plant in the empty land (cover)
    "g1": ((5.6, 9.6, 1.62), (-0.35, 15.25, 1.62), 50, (1.22, 1.12)),          # the plant stands over him
    "g2": ((3.9, 10.2, 2.55), (0.15, 14.9, 1.10), 48, (1.22, 1.14)),           # nearer and higher: the shade on the sand
}
MARKS = {"p1": [(13.5, 0.0)], "g1": [(7.8, 0.0)], "g2": [(6.2, 0.0)]}
NOON = [(0, (1.42, 1.10, .84)), (.12, (1.32, 1.08, .86)), (.35, (1.14, 1.04, .92)), (1, (.98, 1.0, .98))]


def light(s):
    s.light(hdr="kloppenheim_06_puresky", turn=-17, seen=.52, fill=.60, sun=5.8, sun_col=(1.0, .82, .60), sun_dir=(.78, -.12, -.60), exposure=-.12, look="AgX - Medium High Contrast")
    bpy.data.objects["sun"].data.angle = math.radians(1.2); coast_more.sky_colours(s, NOON)


def build(s):
    bare3d.land(s, mist=((.80, .74, .66), .72)); bare3d.hills(s, col=(.66, .62, .60), k=.66); light(s)
