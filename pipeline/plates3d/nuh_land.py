"""The mountain on which the ship of Nuh, peace be upon him, came to rest (Part 6: 11:44-47; Part 7: 29:15, 11:48, 37:75-79). Base set; the films use its hours:
nuh_land_still.py (grey, the water high and still), nuh_land_dawn.py (first light, on deck), nuh_land_morn.py (the clear morning, Part 7).

What the sources tell is only "it came to rest on al-Judi", a mountain. So: a mountain of bare rock like others, no name, no country, no landmark, and
nothing that says the ship is still there. Nobody is on it, nothing lies in the water or on the ground that the water left.
The hull is nuh_hull.py, the same as in Parts 3-5; every picture cuts it by the frame or by the rock. The water is LIVE (ocean3d.js), W0 metres high.

Plan (metres; x right, y away): the hull lies along x on a flat shoulder of the mountain, its middle in (0, 0), the shoulder's edge just before it (y < -13).
The mountain rises behind it (y > 34) and falls before it to the water. SPUR hides one end of the hull from the water; EAST is the ridge one sees from the deck.
"""
import math

import numpy as np

import lib3d
import nuh_hull as nh
import village3d as v
from lib3d import attr, bpy, fbm, mixc, nodes, ramp, recolor, srgb, tex

SEA = False
W0, HULL_Z = -26.0, -.35                                                         # the height of the still water; the underside of the keel
GRID = (-40, -40)
SPUR = [(20, -9, 1.5), (6, -20, 3.6), (-3, -27, 2.8), (-8, -44, -10), (-12, -62, -24)]
EAST = [(56, 24, 34), (76, -30, 34), (77, -76, 29), (66, -112, 21), (52, -140, 11), (36, -164, -5), (20, -184, -27), (12, -198, -42)]
ss = lambda q: np.clip(q, 0, 1) ** 2 * (3 - 2 * np.clip(q, 0, 1))             # noqa: E731


def crest(x, y, P):
    """The nearest point of a crest line: its distance and its height there."""
    best, z = np.full(np.broadcast(x, y).shape, 1e9), np.zeros(np.broadcast(x, y).shape)
    for (ax, ay, az), (bx, by, bz) in zip(P, P[1:]):
        t = np.clip(((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2), 0, 1); d = np.hypot(x - ax - t * (bx - ax), y - ay - t * (by - ay)); z = np.where(d < best, az + t * (bz - az), z); best = np.minimum(best, d)
    return best, z


def terrain(x, y):
    x, y = np.asarray(x, float), np.asarray(y, float); r = lambda f, o, k=5: 1 - np.abs(2 * fbm(x * f + 7 + o, y * f + 3 + 2 * o, k) - 1)      # noqa: E731
    big, mid, fine = r(.012, 5), r(.045, 9), r(.17, 2); up = np.maximum(y - 34, 0); down = np.maximum(-13 - y, 0); hi = np.clip(up / 30, 0, 1)
    h = 128 * (1 - np.exp(-up / 105)) - .60 * down ** 1.0 - .0022 * np.maximum(np.abs(x) - 60, 0) ** 1.75 * (y > -400); amp = 1 - np.exp(-(up + down + np.maximum(np.abs(x) - 36, 0)) / 26)
    h = h + amp * ((26 + 4 * hi) * (big - .62) + (9.5 + 3.0 * hi) * (mid - .60) * (.5 + big) + (2.6 - 1.3 * hi) * (fine - .55))
    for P, s, w in ((SPUR, 1.15, 2.0), (EAST, .80, 4.0)):
        d, z = crest(x, y, P); q = z - s * np.maximum(d - w, 0) - .05 * d + (1 - np.exp(-d / 5)) * (5 * (mid - .6) + 2.0 * (fine - .5)) + 1.3 * (fine - .55); h = np.maximum(h, q)
    k = ss((36 - np.abs(x)) / 9) * ss((y + 16.5) / 5) * ss((37 - y) / 9); return h * (1 - k) + k * (.30 * (fbm(x * .16 + 2, y * .16 + 8, 4) - .5) + .10 * (fbm(x * .9, y * .9 + 5, 3) - .5))


def ground(x, y):
    """The floor for the lights: the rock, and the deck of the hull."""
    x, y = np.asarray(x, float), np.asarray(y, float); return np.where((np.abs(y) < nh.deck_half(x) - .1), HULL_Z + nh.deck_z(x), terrain(x, y))


_t = lambda x, y: float(terrain(np.array([float(x)]), np.array([float(y)]))[0])      # noqa: E731


def deck(lx, ly, up=0.0):
    return (lx, ly, HULL_Z + float(nh.deck_z(lx)) + up)


def rock(wet=None, tint=(1.0, 1.0, 1.0), k=1.0, shine=.56):
    """Bare grey-brown rock; what lay under the water a moment ago is dark and shines (attribute `wet`)."""
    mat = bpy.data.materials.new("rock"); N, L = nodes(mat); b = N["Principled BSDF"]; co = N.new("ShaderNodeTexCoord").outputs["Object"]

    def box(f, sc, data=False):
        t = tex(N, lib3d.ASSETS / f, data); t.projection = "BOX"; t.projection_blend = .3; mp = N.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (sc,) * 3; L.new(co, mp.inputs[0]); L.new(mp.outputs[0], t.inputs[0]); return t.outputs[0]
    def grey(q, a, c):
        bw = N.new("ShaderNodeRGBToBW"); L.new(q, bw.inputs[0]); return ramp(N, L, bw.outputs[0], [(.05, (a,) * 3), (.35, (1, 1, 1)), (.7, (c,) * 3)])
    far, near = grey(box("rocky_terrain_02_diff.jpg", .045 * k), .40, 1.6), box("rocky_terrain_02_diff.jpg", .30 * k); nb = N.new("ShaderNodeRGBToBW"); L.new(near, nb.inputs[0]); near = mixc(N, L, .84, near, mixc(N, L, 1.0, nb.outputs[0], (1.10, .98, .86, 1), "MULTIPLY"))
    col = mixc(N, L, 1.0, mixc(N, L, 1.0, near, far, "MULTIPLY"), (1.62 * tint[0], 1.40 * tint[1], 1.30 * tint[2], 1), "MULTIPLY"); col = mixc(N, L, 1.0, col, ramp(N, L, attr(N, "cav"), [(0, (.58, .58, .60)), (1, (1.14, 1.12, 1.08))]), "MULTIPLY"); w = attr(N, "wet")
    col = mixc(N, L, w, col, mixc(N, L, 1.0, col, (.50, .47, .45, 1), "MULTIPLY")); L.new(col, b.inputs["Base Color"]); L.new(ramp(N, L, w, [(0, (.92,) * 3), (1, (shine,) * 3)]), b.inputs["Roughness"]); b.inputs["Specular IOR Level"].default_value = .26
    b1, b2 = N.new("ShaderNodeBump"), N.new("ShaderNodeBump"); b1.inputs["Strength"].default_value, b1.inputs["Distance"].default_value = .9, 2.8; b2.inputs["Strength"].default_value, b2.inputs["Distance"].default_value = .38, .10; L.new(box("rocky_terrain_02_disp.jpg", .045 * k, True), b1.inputs["Height"]); L.new(box("rocky_terrain_02_disp.jpg", .30 * k, True), b2.inputs["Height"]); L.new(b1.outputs[0], b2.inputs["Normal"]); L.new(b2.outputs[0], b.inputs["Normal"]); return mat


def wetness(x, y, z, line):
    return np.clip((line - z + .5 * (fbm(x * .8, y * .8, 3) - .5)) / .35, 0, 1)


def mountain(s, line=W0 + .5, near=None, tint=(1, 1, 1), layer="land", shine=.56):
    """near: (x, y, half size) of a fine patch where the lens stands. line: how high the rock is still wet."""
    u, w = np.linspace(-1, 1, 860), np.linspace(-1, 1, 860); X, Y = np.meshgrid(np.sign(u) * (95 * np.abs(u) + 330 * np.abs(u) ** 4), -20 + np.sign(w) * (105 * np.abs(w) + 330 * np.abs(w) ** 4), indexing="ij"); Z = terrain(X, Y); m = rock(tint=tint, shine=shine)
    at = lambda x, y, z: {"cav": np.clip((1 - np.abs(2 * fbm(x * .17 + 9, y * .17 + 7, 4) - 1) - .45) * 2.2, 0, 1), "wet": wetness(x, y, z, line)}      # noqa: E731
    if near:
        q = np.maximum(np.abs(X - near[0]), np.abs(Y - near[1])); Z = np.where(q < near[2] - .7, Z - .6, Z)
    g = lib3d.mesh_grid("mountain", X, Y, np.maximum(Z, W0 - 14), at(X, Y, Z)); g.data.materials.append(m); s.add(g, layer)
    if near:
        q = np.linspace(-1, 1, 620); X, Y = np.meshgrid(near[0] + near[2] * q, near[1] + near[2] * q, indexing="ij"); Z = no_tips(terrain(X, Y) + patch(X, Y), 2 * near[2] / 619); g = lib3d.mesh_grid("near", X, Y, Z, at(X, Y, Z)); g.data.materials.append(m); s.add(g, layer)


def patch(x, y):
    """The small relief of the rock where one stands before it."""
    e = 1 - np.abs(2 * fbm(x * .75 + 3, y * .75 + 11, 5) - 1); return .46 * (e - .6) + .16 * (fbm(x * 2.6, y * 2.6 + 3, 4) - .5) + .05 * (fbm(x * 8, y * 8 + 7, 3) - .5)


def no_tips(Z, step, area=9.0):
    """While the water goes down no small tip of rock may stand alone in it (it would look like a thing that floats): tips smaller than area (m2) are cut off."""
    from scipy import ndimage
    Z = Z.copy()
    for lv in np.arange(1.6, -.5, -.03) + W0:
        lab, n = ndimage.label(Z > lv); big = np.bincount(lab.ravel()) * step * step >= area; big[0] = True; Z = np.where(big[lab], Z, np.minimum(Z, lv - .015))
    return Z


def boulders(s, spots, tint=(.225, .20, .175, 1), layer="land"):
    a, b = s.load("namaqualand_boulder_04")[0], s.load("namaqualand_boulder_05")[0]; recolor([a, b], .92, tint, .95); rg = np.random.default_rng(5)
    for x, y, h in spots:
        o = a if h > 1.2 else b; s.put(o, x, y, h / o["size"][2], rg.uniform(0, 6.3), h * .34, (rg.normal(0, .16), rg.normal(0, .16)), layer, z=_t(x, y))


def ship(s, layer="ship"):
    nh.hull(s, 0, 0, 0, "whole", z=HULL_Z, near=layer, shores=False, wet=2.4)


def stand_in(s, z=W0):
    u = np.linspace(-1, 1, 300); q = np.sign(u) * (200 * np.abs(u) + 6000 * np.abs(u) ** 5); X, Y = np.meshgrid(q, q - 60, indexing="ij"); g = lib3d.mesh_grid("sea", X, Y, 0 * X + z); mat = bpy.data.materials.new("sea"); b = nodes(mat)[0]["Principled BSDF"]; b.inputs["Base Color"].default_value = srgb("#3b4a50"); b.inputs["Roughness"].default_value = .12; g.data.materials.append(mat); s.add(g, "sea")


_ = v
