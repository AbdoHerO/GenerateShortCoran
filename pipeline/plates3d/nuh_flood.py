"""The flood (Part 5: 54:11-14, 11:42-43; Part 6 begins on it): the ship of nuh_hull.py on the open water, a far bare mountain, heavy rain.

Only the ship, the mountain and the sky are rendered here. The sea is LIVE (renderer/js/ocean3d.js, hull kind "nuh"), the rain and the wave that hides the
mountain are drawn by renderer/js/parables/nh_ship.js. The sources name rain, springs and waves as high as mountains (11:42): no storm wind, no lightning, no
hole, gate or beam in the sky. NOBODY is ever on the mountain or in the water, nothing floats. The mountain is any mountain: no name, no landmark.
Layers: mount (the mountain), ship. The bow points to +x, starboard is -y; the deck is the ground.
"""
import math
import sys

import numpy as np

import lib3d
import nuh_hull as nh
import village3d as v
from lib3d import attr, bpy, fbm, mixc, nodes, ramp, srgb, tex

SEA = False
Z0 = -2.75                                                                      # how deep it lies
GRID = (-40, -40)
MOUNT = (150.0, -640.0)                                                         # far off, on the starboard side


def deck(lx, ly, up=0.0):
    return (lx, ly, Z0 + float(nh.deck_z(lx)) + up)


CAMS = {
    "f1": ((46.0, -66.0, 4.6), (10.0, 0.0, 1.8), 50, (1.40, 1.12)),             # small between the waves, its stern outside the picture (cover)
    "f2": ((-27.0, -23.0, 3.2), (-6.0, -2.0, 2.2), 54, (1.36, 1.20)),           # at the water, near its end
    "n1": ((7.5, -15.5, 2.3), (1.0, -4.6, 1.75), 52, (1.30, 1.18)),             # planks and nails, the water at the wood
    "d1": (deck(-1.6, 4.4, 1.85), (1.9, -9.0, deck(0, 0)[2] - .25), 56, (1.40, 1.24)),   # on deck: he stands at the rail, the far mountain
    "m1": (deck(2.0, -3.4, 2.05), (MOUNT[0] * .62, MOUNT[1] * .62, 16.0), 46, (1.30, 1.24)),   # over the rail to the mountain
}
SHOTS = CAMS
MARKS = {"d1": [(7.4, -1.15)]}


def ground(x, y):
    return Z0 + nh.deck_z(np.asarray(x, float)) + 0 * np.asarray(y)


def mountain(s, x=MOUNT[0], y=MOUNT[1], h=128.0, r=330.0, seed=3, layer="mount", tint=(.30, .33, .36), low=(.20, .23, .25)):
    """A bare mountain of rock: ridges that fall from one long top; its foot goes under the water."""
    u = np.linspace(-1, 1, 520); X, Y = np.meshgrid(u, u, indexing="ij"); a, d = np.arctan2(Y, X), np.hypot(X * .82, Y * 1.25)
    wx, wy = X + .10 * (fbm(X * 3 + 4, Y * 3 + 9, 4) - .5), Y + .10 * (fbm(X * 3 + 14, Y * 3 + 2, 4) - .5); rdg = lambda f, o: 1 - np.abs(2 * fbm(wx * f + seed * 7 + o, wy * f + seed * 3 + o, 5) - 1)      # noqa: E731
    e = np.clip(1 - d, 0, 1); z = e ** 1.25 * (.55 + .62 * rdg(2.6, 0) ** 2.2) + e ** .8 * (.16 * rdg(7, 5) ** 2 + .045 * rdg(19, 9)) * (1 - .3 * e); z = z * h * 1.22 - 9
    g = lib3d.mesh_grid("mountain", x + X * r, y + Y * r, z, {"cav": np.clip((rdg(7, 5) - .55) * 2.2, 0, 1), "low": np.clip(1 - (z + 9) / 46, 0, 1)})
    mat = bpy.data.materials.new("mountain"); N, L = nodes(mat); b = N["Principled BSDF"]; b.inputs["Roughness"].default_value = .82; co = N.new("ShaderNodeTexCoord").outputs["Object"]

    def box(f, k, data=False):
        t = tex(N, lib3d.ASSETS / f, data); t.projection = "BOX"; t.projection_blend = .3; mp = N.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (k,) * 3; L.new(co, mp.inputs[0]); L.new(mp.outputs[0], t.inputs[0]); return t.outputs[0]
    bw = N.new("ShaderNodeRGBToBW"); L.new(box("rocky_terrain_02_diff.jpg", .021), bw.inputs[0]); c = mixc(N, L, 1.0, ramp(N, L, bw.outputs[0], [(.05, (.35, .35, .35)), (.35, (1, 1, 1)), (.7, (1.7, 1.7, 1.7))]), (*tint, 1), "MULTIPLY"); c = mixc(N, L, attr(N, "low"), c, mixc(N, L, 1.0, c, (*[q / t_ for q, t_ in zip(low, tint)], 1), "MULTIPLY"))
    L.new(mixc(N, L, 1.0, c, ramp(N, L, attr(N, "cav"), [(0, (.62, .62, .64)), (1, (1.12, 1.12, 1.10))]), "MULTIPLY"), b.inputs["Base Color"]); bp = N.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = .9; bp.inputs["Distance"].default_value = 5.0; L.new(box("rocky_terrain_02_disp.jpg", .021, True), bp.inputs["Height"]); L.new(bp.outputs[0], b.inputs["Normal"])
    g.data.materials.append(mat); s.add(g, layer)


def stand_in(s):
    """Only for the quick looks: a still sea in the place of the live one."""
    u = np.linspace(-1, 1, 700); q = np.sign(u) * (90 * np.abs(u) + 1400 * np.abs(u) ** 7); X, Y = np.meshgrid(q, q - 20, indexing="ij"); z = 0
    for ln, h, a in ((70, 2.3, 74), (46, 1.2, 98), (27, .6, 40), (15, .30, 120), (8, .14, 60), (4, .07, 95)):
        k = 2 * math.pi / ln; t = k * (X * math.cos(math.radians(a)) + Y * math.sin(math.radians(a))); z = z + h * (1.3 * (1 - np.abs(np.sin(t / 2 + ln))) - .45)
    r = np.hypot(X, Y); z = z * np.clip(1.6 - r / 900, .1, 1); o = nh.outside(X, Y, 0, 0, 0, -Z0); z = np.where(o < -.2, -6, z * np.clip((o + .2) / 5, .15, 1))
    g = lib3d.mesh_grid("sea", X, Y, z); mat = bpy.data.materials.new("sea"); b = nodes(mat)[0]["Principled BSDF"]; b.inputs["Base Color"].default_value = srgb("#1d2f38"); b.inputs["Roughness"].default_value = .22; g.data.materials.append(mat); s.add(g, "sea")


def flood(s, ship=True, exposure=-.05):
    v._M.clear(); mountain(s)
    if ship:
        nh.hull(s, 0, 0, 0, "whole", z=Z0, near="ship", shores=False, wet=-Z0 + .5)
    if "look" in sys.argv:
        stand_in(s)
    s.light(hdr="overcast_soil_puresky", turn=150, sun=1.5, sun_col=(.80, .90, .96), sun_dir=(.30, .62, -.62), sky_tint=(.74, .88, .98), seen=.42, fill=.62, exposure=exposure, look="AgX - Medium High Contrast")
    bpy.data.objects["sun"].data.angle = math.radians(50); v.haze((.195, .240, .270), 420, .84, 40)


def build(s):
    flood(s)
