"""The mountain under a still grey sky, the water high and quiet (Part 6, 11:44). The place: nuh_land.py."""
import math
import sys

import numpy as np

import nuh_land as ld
import village3d as v
from nuh_land import GRID, SEA, ground    # noqa: F401
from lib3d import bpy

A = (-46.0, -60.0)                                                                # where the lens stands on the slope at the edge of the water
SHOTS = {
    "m1": ((-70.0, -122.0, ld.W0 + 4.2), (-5.0, 0.0, 1.0), 50, (1.34, 1.24)),    # from the water, below and far: the hull on the shoulder, one end behind the rock (cover)
}
MARKS = {}


def _shore():
    """The lens stands 1.75 m above the rock where the water ends and looks along the edge."""
    y = np.linspace(-30, -110, 1600); z = ld.terrain(0 * y + A[0], y); i = int(np.argmax(z < ld.W0 + .75)); return (A[0], float(y[i]))


a = _shore(); SHOTS["s1"] = ((a[0], a[1], ld.W0 + .75 + 1.70), (a[0] - 9.0, a[1] + 3.0, ld.W0 + .10), 56, (1.40, 1.18))


def build(s):
    ld.mountain(s, line=ld.W0 + 1.2, near=(a[0] - 8.0, a[1] + 3.0, 15.0) if len(sys.argv) < 5 or "s1" in sys.argv else None); ld.ship(s)
    # stones only well above the water: nothing may look as if it floats
    rg = np.random.default_rng(3); sp = [(rg.uniform(-60, 30), rg.uniform(-85, -15), rg.uniform(.7, 3.2)) for _ in range(90)]; ld.boulders(s, [q for q in sp if math.hypot(q[0] - a[0], q[1] - a[1]) > 4 and ld._t(q[0], q[1]) > ld.W0 + 2.5])
    if "look" in sys.argv:
        ld.stand_in(s)
    s.light(hdr="overcast_soil_puresky", turn=150, sun=3.0, sun_col=(.90, .94, .96), sun_dir=(.75, .30, -.55), sky_tint=(.84, .92, 1.0), seen=.56, fill=.62, exposure=.30); bpy.data.objects["sun"].data.angle = math.radians(22); v.haze((.36, .41, .44), 420, .70, 30)
