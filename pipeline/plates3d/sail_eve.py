"""Yunus, Part 1: the laden ship under sail in the evening (37:139-140): she leaves the shore; then close to her side, the rim low over the water.
The ship, the goods and the light are those of port_eve.py; full sail. The sea is LIVE. Behind her a low bare coast, already far; no town, no person.
Layers: back (the far coast), ship, near (starboard side and rail, to be drawn again in over()).
"""
import sys

import numpy as np

import bare3d
import lib3d
import port_eve
import ship3d
import storm3d
from lib3d import fbm, mesh_grid
from storm3d import GRID, S, Z0, ground    # noqa: F401

lib3d.SAMPLES = 24
SEA = False
SHOTS = {
    "s1": ((21.0, -33.0, 3.0), (.6, 0.0, 5.2), 52, (1.24, 1.12)),              # she comes away from the coast
    "m1": ((3.2, -13.8, 3.95), (-2.0, -1.6, 2.25), 50, (1.24, 1.14)),          # close: the rim, the water under it, the goods, the hatch where he stands
}
MARKS = {"s1": [(38.0, 0.0)], "m1": [(13.0, 0.0)]}


def build(s):
    storm3d.v._M.clear(); a = np.linspace(-2.2, 2.2, 700); r = np.linspace(0, 1, 60); AA, RR = np.meshgrid(a, r, indexing="ij"); R = 260 + 900 * RR ** 1.6; X, Y = np.sin(AA) * R, np.cos(AA) * R
    up = np.clip(RR / .05, 0, 1); Z = -1.2 + up * (2.0 + 9 * RR + 16 * RR * (fbm(X * .010 + 5, Y * .010, 4) - .3) + 2.2 * (fbm(X * .05, Y * .05 + 9, 3) - .5)); g = mesh_grid("coast", X, Y, Z, {"wet": 0 * X}); sand = bare3d.sand_mat((2.0, 1.55, 1.12), ((.52, .36, .22), (.80, .60, .40))); bare3d.air(sand, (.86, .52, .34), .42, 120, 1100, .86); g.data.materials.append(sand); s.add(g, "back")
    bare3d.hills(s, col=(.62, .40, .34), k=.36, high=170)
    ship3d.ship(s, 0, 0, 0, sail="full", layer="ship", near="near", scale=S, z=Z0, brace=58, band="#a8622c", cloth=(.80, .73, .66), rope=.014); storm3d.cargo(s, "ship")
    if "look" in sys.argv[:3]:
        bare3d.water(s); s.layers["back"][-1].location.y = 400
    port_eve.light(s, 80)
