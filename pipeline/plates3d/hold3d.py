"""Inside the hull (Part 3, 18:71): ribs, planks, the floor, the open hatch, and the place of the plank low on the starboard
side. The ship of ship3d.py at 1.45 x (a hold high enough for the lights), bow to +x. Layers: back, plank. No person.
"""
import numpy as np

import coast
import ship3d
from cove import lacy
from lib3d import mesh_grid

SEA = True
GRID = (-40, -40)
K = 1.45
W = lambda *p: ship3d.world(*p, 0, 0, 0, K)       # noqa: E731   ship coordinates -> world
SHOTS = {
    "i1": (W(1.05, 1.42, .74), W(1.86, -1.75, .13), 62, (1.24, 1.12)),
    "i2": (W(3.75, .95, .70), W(.75, -1.15, .02), 60, (1.26, 1.12)),
}
MARKS = {"i1": [(3.35, -.95), (3.35, .75)], "i2": [(4.3, -.55), (4.3, .85)]}
HOLE = [W(1.30, -2.05, .16), W(2.25, -1.98, .16), W(2.25, -2.0, .40), W(1.30, -2.07, .40)]


def ground(x, y):
    return np.full(np.shape(np.asarray(x) + np.asarray(y)), ship3d.FLOOR * K)


def build(s):
    ship3d.ship(s, 0, 0, 0, plank="layer", scale=K, inside=True, hatch="open", rig=False, layer="back")
    u = np.linspace(0, 1, 260); X, Y = np.meshgrid(np.linspace(-70, 70, 420), -2.17 * K - 420 * u ** 3, indexing="ij")
    w = mesh_grid("sea", X, Y, 0 * X, {"side": 0 * X + .05, "depth": 0 * X + .7, "foam": 0 * X}); w.data.materials.append(lacy(coast.sea_mat())); s.add(w, "back")
    s.light(turn=121, sun=8.0, sun_col=(1.0, .84, .64), sun_dir=(.30, .74, -.52), exposure=.55); ship3d.inside_light(s, 0, 0, 0, K)
