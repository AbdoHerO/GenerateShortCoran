"""Inside the hull (Part 3, 18:71): ribs, planks, the floor, the open hatch, and the place of the plank low on the starboard
side. The ship of ship3d.py at 1.75 x (a hold high enough for the lights), bow to +x. Layers: back, plank. No person.
"""
import bpy
import numpy as np

import coast
import lib3d
import ship3d
from cove import lacy
from lib3d import mesh_grid

lib3d.SAMPLES = 16                             # enough after the denoiser; a third less time
SEA = True
GRID = (-40, -40)
K = 1.75
W = lambda *p: ship3d.world(*p, 0, 0, 0, K)       # noqa: E731   ship coordinates -> world
SHOTS = {"i1": (W(1.55, 2.05, .085), W(1.72, -1.75, -.52), 60, (1.42, 1.14))}
MARKS = {"i1": [(4.7, -1.35), (5.0, 1.3)]}
HOLE = [W(1.30, -2.05, .16), W(2.25, -1.98, .16), W(2.25, -2.0, .40), W(1.30, -2.07, .40)]


def ground(x, y):
    return np.full(np.shape(np.asarray(x) + np.asarray(y)), ship3d.FLOOR * K)


def build(s):
    ship3d.ship(s, 0, 0, 0, plank="layer", scale=K, inside="wide", hatch="open", rig=False, layer="back")
    for o in [o for o in s.layers["back"] if "_port" in o.name]:              # a wild wall: the camera stands behind the port side
        s.layers["back"].remove(o)
        if o.name.startswith(("hull_port", "frames_port", "nails_port")):
            bpy.data.objects.remove(o)
        else:
            o.visible_camera = False
    u = np.linspace(0, 1, 260); X, Y = np.meshgrid(np.linspace(-70, 70, 420), -2.17 * K - 420 * u ** 3, indexing="ij")
    w = mesh_grid("sea", X, Y, 0 * X, {"side": 0 * X + .05, "depth": 0 * X + .7, "foam": 0 * X}); w.data.materials.append(lacy(coast.sea_mat())); s.add(w, "back")
    s.light(turn=121, sun=8.0, sun_col=(1.0, .84, .64), sun_dir=(.30, .74, -.52), exposure=.55); ship3d.inside_light(s, 0, 0, 0, K, hatch=2600, hole=260, fill=420)
    d = bpy.data.lights.new("front", "AREA"); d.shape = "RECTANGLE"; d.size, d.size_y, d.energy, d.color = 6.0, 2.0, 60, (1.0, .82, .62)      # the floor in front of the wild wall
    o = bpy.data.objects.new("front", d); s.sc.collection.objects.link(o); o.location = W(1.5, 1.75, 1.05); o.visible_camera = False
