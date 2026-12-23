"""The finished hull on the plain with the way up to it, a grey day without wind (Part 4, 11:40-41): the same place as nuh_yard.py, the same hull and trees.

The sources say only "carry in it"; how they went up is not told: a plain slope of boards on trestles, nothing more. Its upper end lies at the rail and is
never the subject of a picture. Nobody and no animal is rendered here: the pairs are sprites (herd.py), the men people.py, the water is live (ocean3d.js).
The ramp in plan: from FOOT on the ground to TOP on the rail; top(s) = height of its boards s metres from the foot (nh_p4.js has the same numbers).
"""
import math

import numpy as np

import nuh_hull as nh
import nuh_yard as y
import ship3d as sh
import village3d as v
from nuh_yard import GRID, SEA, ground, view    # noqa: F401

FOOT, TOP, Z0, Z1, WIDE = (-20.0, -2.0), (-1.0, 14.2), .16, 8.74, 2.5
LEN = math.hypot(TOP[0] - FOOT[0], TOP[1] - FOOT[1]); D = ((TOP[0] - FOOT[0]) / LEN, (TOP[1] - FOOT[1]) / LEN); R = (D[1], -D[0])


def on(s, r=0.0, up=0.0):
    """A place on the boards: s metres from the foot, r metres to the right of the middle."""
    return (FOOT[0] + D[0] * s + R[0] * r, FOOT[1] + D[1] * s + R[1] * r, Z0 + (Z1 - Z0) * s / LEN + up)


_b = on(4.6, 3.5)
SHOTS = {
    "b1": view((-15.2, -9.6, 1.90), (-10.6, 10.0), .43, 56, (1.40, 1.20)),        # the pairs go up, seen from behind and the side; the hull fills the picture
    "b2": ((_b[0], _b[1], on(4.6)[2] + .38), on(4.6, 0, .30), 56, (1.42, 1.18)),            # beside the ramp, low: legs and backs pass
}
MARKS = {}


def ramp(s, layer="ramp"):
    rg = np.random.default_rng(8); sh.rng = np.random.default_rng(18); a, b = (1.46, 1.30, 1.03), (1.24, 1.08, .88); bo, un, po = sh.wood("r_board", a, .60, 1.16), sh.wood("r_under", b, .62, 1.04), sh.wood("r_post", (1.24, 1.10, .92), .65, 1.0)
    al = math.atan2(Z1 - Z0, LEN); U = (-D[0] * math.sin(al), -D[1] * math.sin(al), math.cos(al)); m = sh.Mesh()
    for r in (-.95, 0, .95):                                                                  # three long timbers carry it
        for p, q in ((-.1, 8.2), (8.25, 16.6), (16.65, LEN + .35)):
            sh.beam(m, [on(t, r, -.24) for t in np.linspace(p, q, 6)], (*R, 0), U, .22, .26, span=9)
    s.add(m.object("r_under", un, nh._matrix(0, 0, 0, 0)), layer); m = sh.Mesh(); t, k = -.05, 0
    while t < LEN + .3:                                                                        # boards across, a cleat on every third
        w = rg.uniform(.25, .34); o, l, h = rg.normal(0, .03), WIDE * rg.uniform(.97, 1.04), rg.normal(0, .005); sh.beam(m, [on(t + w / 2, o - l / 2, -.05 + h), on(t + w / 2, o + l / 2, -.05 + h)], (*D, (Z1 - Z0) / LEN), U, w - .014, .075, span=3)
        if k % 3 == 1:
            sh.beam(m, [on(t + w / 2, -.98, .005), on(t + w / 2, .98, .005)], (*D, (Z1 - Z0) / LEN), U, .07, .05, span=2)
        t += w; k += 1
    s.add(m.object("r_boards", bo, nh._matrix(0, 0, 0, 0)), layer); m = sh.Mesh()
    for t in (3.6, 7.2, 10.8, 14.4, 18.0, 21.4):                                               # trestles
        c = [on(t, r, -.50) for r in (-1.25, 1.25)]; sh.spar(m, *c, .12, .11); f = []
        for e in (-1, 1):
            p = on(t, .98 * e, -.42); q = on(t, .98 * e + .20 * e * min(1.6, p[2] * .32), 0); q = (q[0], q[1], float(ground(np.array([q[0]]), np.array([q[1]]))[0]) - .25); sh.spar(m, q, p, .125, .10); f.append((np.array(q), np.array(p)))
        if c[0][2] > 2.0:
            sh.spar(m, f[0][0] * .80 + f[0][1] * .20, f[1][0] * .16 + f[1][1] * .84, .075, .065); sh.spar(m, f[1][0] * .80 + f[1][1] * .20, f[0][0] * .16 + f[0][1] * .84, .075, .065)
    s.add(m.object("r_trestles", po, nh._matrix(0, 0, 0, 0)), layer)


def grey(s, seen=.62, exposure=.30):
    """Daylight under a closed, still sky."""
    s.light(hdr="overcast_soil_puresky", turn=150, sun=1.5, sun_col=(.92, .95, .96), sun_dir=(.55, .60, -.70), sky_tint=(.88, .95, 1.0), seen=seen, fill=1.0, exposure=exposure); sh.bpy.data.objects["sun"].data.angle = math.radians(40); v.haze((.46, .50, .52), 330, .62, 14)


def build(s):
    y.CAMS.update(SHOTS); y.yard(s, "whole", (1.22, 1.03, .80), (.40, .45, .49), .5, ((-13.6, -4.6), (-17.6, -4.4), (-18.9, 3.2))); ramp(s); grey(s); v.finer(1.25, 14, ("b2",))
