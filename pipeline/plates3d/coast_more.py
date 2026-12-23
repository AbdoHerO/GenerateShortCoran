"""More of the shore of the junction for Parts 1 and 2 of Musa and al-Khidr: the same coast.py (same rock, sand, grass and
stones, untouched), plus the land behind the spit: dunes inland, a long beach on both sides. Used by the variant modules
coast_p2.py (late morning), coast_eve.py (sunset) and Part 1's ones. Only places: no person, no figure.
"""
import math
import sys

import numpy as np

import coast
import lib3d
from lib3d import fbm, mesh_grid, mixc, nodes, ramp

lib3d.SAMPLES = 14                                                      # open air in the sun: enough for the denoiser, half the time

_inside, _ground = coast.inside, coast.ground


def ridge(p):
    """One wind-blown dune per unit: a long windward slope, a sharp crest, a short slip face."""
    p = p - np.floor(p); a = 0.74
    up = np.sin(np.clip(p / a, 0, 1) * math.pi / 2) ** 1.7
    dn = 0.5 + 0.5 * np.cos(np.clip((p - a) / (1 - a), 0, 1) * math.pi)
    return np.where(p < a, up, dn)


def dunes(x, y):
    """Height of the dune field behind the shore (0 on the spit, up to about 14 m far inland)."""
    q = x + 9 * (fbm(x * 0.022 + 3, y * 0.022, 2) - 0.5)
    v = -y * 0.034 + 0.021 * q + 1.5 * (fbm(q * 0.018 + 20, y * 0.014 + 5, 3) - 0.5)
    lo = 0.35 + 1.1 * fbm(x * 0.020 + 60, y * 0.020 + 8, 2)
    far = np.clip((-y - 14) / 60, 0, 1); far = far * far * (3 - 2 * far)
    far2 = np.clip((-y - 60) / 160, 0, 1)
    return (4.4 * far + 9.0 * far2) * lo * ridge(v) + 1.2 * far * fbm(x * 0.06, y * 0.05 + 30, 3)


def inside(x, y):
    d = _inside(x, y)
    return d + np.clip(-40 - y, 0, 1e4) * 0.62                     # behind the spit the land keeps widening


def ground(x, y):
    d = inside(x, y)
    h = _ground(x, y)
    return h + dunes(x, y) * np.clip((d - 7) / 12, 0, 1) ** 1.2


def build(s, shots, clear=3.6, hill=None, gloss=None, **light):
    coast.inside, coast.ground = inside, ground
    coast.build(s, None, **light)
    if gloss is not None:                                                 # a low sun: less sky on the water, so that the two seas keep their two colours
        next(o for o in s.layers["back"] if o.name.startswith("sea")).data.materials[0].node_tree.nodes["Principled BSDF"].inputs["Specular IOR Level"].default_value = gloss
    # the same grass as in the first plates, except what would stand against a lens of this module
    for o in list(s.layers.get("front", [])):
        if min(math.hypot(o.location.x - c[0][0], o.location.y - c[0][1]) for c in shots.values()) < clear:
            s.layers["front"].remove(o); coast.lib3d.bpy.data.objects.remove(o)
    # the far hills: let them sink into the sea at their two ends (they stop at about 86 degrees)
    for o in s.layers["back"]:
        if o.name.startswith("hill"):
            v = np.zeros(len(o.data.vertices) * 3, np.float32); o.data.vertices.foreach_get("co", v); v = v.reshape(-1, 3)
            k = np.clip((1.48 - np.abs(np.arctan2(v[:, 0], v[:, 1]))) / 0.55, 0, 1); v[:, 2] = (v[:, 2] + 3) * k * k * (3 - 2 * k) - 3
            o.data.vertices.foreach_set("co", v.ravel()); o.data.update()
            if hill:                                                      # their haze has the colour of the hour
                e = next(n for n in o.data.materials[0].node_tree.nodes if n.type == "EMISSION"); e.inputs[0].default_value, e.inputs[1].default_value = hill
    s.layers = {"back": s.layers.pop("back"), **s.layers}                 # the floor is drawn first: no holes round the rock
    # the dune field beyond the first ground mesh (it ends at y = -70), and beside it
    sand = next(o for o in s.layers["back"] if o.name.startswith("ground")).data.materials[0]
    for x0, x1, nx, y0, y1, ny in ((-330, 330, 560, -430, -69.5, 420), (-160, -61.7, 150, -70, -20, 90), (61.7, 160, 150, -70, -20, 90)):
        X, Y = np.meshgrid(np.linspace(x0, x1, nx), np.linspace(y0, y1, ny), indexing="ij"); Z = ground(X, Y) - 0.02
        g = mesh_grid("far_ground", X, Y, Z, {"wet": np.clip((0.30 - Z) / 0.24, 0, 1)}); g.data.materials.append(sand); s.add(g, "back")


def slim(s, keep):
    """Heavy plates only: what stands far off (or not in the shot) joins the "back" layer, so it is not rendered on its own.
    keep = {shot: (layers that stay separate, ...)}; render3d.py must then be run for one shot at a time."""
    shot = sys.argv[-1]
    if sys.argv[1:2] == ["plate"] and len(sys.argv) == 4 and shot in keep:
        for k in [k for k in s.layers if k != "back" and k not in keep[shot]]:
            s.layers["back"] += s.layers.pop(k)


def sky_colours(s, stops):
    """Tint the sky by its height above the horizon: [(0..1 = sine of the elevation, (r, g, b)), ...]."""
    N, L = nodes(s.sc.world); bg = N["Background"]; src = bg.inputs[0].links[0].from_socket
    sep = N.new("ShaderNodeSeparateXYZ"); L.new(N.new("ShaderNodeTexCoord").outputs["Generated"], sep.inputs[0])
    half = N.new("ShaderNodeMath"); half.operation = "MULTIPLY"; half.inputs[1].default_value = 1.0; L.new(sep.outputs[2], half.inputs[0])
    k = 1.6                                                              # a ramp holds colours up to 1: scale after it
    r = ramp(N, L, half.outputs[0], [(p, tuple(v / k for v in c)) for p, c in stops])
    g = N.new("ShaderNodeVectorMath"); g.operation = "SCALE"; g.inputs["Scale"].default_value = k; L.new(r, g.inputs[0])
    L.new(mixc(N, L, 1.0, src, g.outputs[0], "MULTIPLY"), bg.inputs[0])


# ------------------------------------------------------------------ the fish's way in the sea (18:61, 63): a narrow open way
WAY = [(-4.30, 24.20), (-5.3, 25.3), (-6.6, 27.4), (-8.0, 30.8), (-10.2, 36.0), (-14.0, 44.0), (-19.0, 54.0), (-24.0, 66.0)]   # from where the fish enters (leap3d.LAND)


def way_curve(n=900):
    """The middle line of the way, evenly spaced: (n, 2) points from the fish's entry out to sea."""
    P = np.array(WAY, float); t = np.arange(len(P)); u = np.linspace(0, len(P) - 1, 4000); out = []
    for k in range(2):                                                                                  # Catmull-Rom
        p = np.concatenate([[2 * P[0, k] - P[1, k]], P[:, k], [2 * P[-1, k] - P[-2, k]]]); i = np.clip(np.floor(u).astype(int), 0, len(t) - 2); f = u - i
        a, b, c, d = p[i], p[i + 1], p[i + 2], p[i + 3]
        out.append(0.5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f ** 2 + (3 * b - a - 3 * c + d) * f ** 3))
    C = np.stack(out, -1); s = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(C, axis=0).T))]); q = np.linspace(0, s[-1], n)
    return np.stack([np.interp(q, s, C[:, k]) for k in range(2)], -1), q


def open_way(s, half=0.18):
    """The way of one fish: a furrow about half a metre wide that stays open in the sea, dark water inside, hardly any foam."""
    sea = next(o for o in s.layers["back"] if o.name.startswith("sea")); me = sea.data; C, q = way_curve(); wide = 2.3
    n0 = 44; d0 = (C[0] - C[4]) / np.linalg.norm(C[0] - C[4]); back = np.linspace(wide, wide / n0, n0)   # still water behind its beginning closes the mesh
    C = np.concatenate([C[0] + d0 * back[:, None], C]); q = np.concatenate([-back, q])
    T = np.gradient(C, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; Nn = np.stack([T[:, 1], -T[:, 0]], -1)
    v = np.zeros(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", v); v = v.reshape(-1, 3)
    near = (v[:, 0] > -34) & (v[:, 0] < 4) & (v[:, 1] > 18) & (v[:, 1] < 72); idx = np.where(near)[0]; D = np.full(len(v), 99.0)
    for a in range(0, len(idx), 4000):
        k = idx[a:a + 4000]; D[k] = np.hypot(v[k, None, 0] - C[None, :, 0], v[k, None, 1] - C[None, :, 1]).min(1)
    import bmesh
    bm = bmesh.new(); bm.from_mesh(me); bm.verts.ensure_lookup_table()
    bmesh.ops.delete(bm, geom=[bm.verts[int(i)] for i in np.where(D < wide - 0.45)[0]], context="VERTS"); bm.to_mesh(me); bm.free()
    lat = np.concatenate([np.linspace(-wide, -0.8, 20)[:-1], np.linspace(-0.8, 0.8, 101), np.linspace(0.8, wide, 20)[1:]])
    S_, W_ = np.meshgrid(q, lat, indexing="ij"); L = q[-1]; k = np.clip(S_ / 0.7, 0, 1); on = k * k * (3 - 2 * k)      # 0 before its beginning
    hw = half * (0.92 + 0.20 * np.clip(S_ / 30, 0, 1)) * (1 + 0.14 * (fbm(S_ * 0.9, W_ * 0 + 3, 3) - 0.5) * 2) * np.sqrt(np.clip(S_ / 0.8, 0, 1)) * np.clip((L - S_) / 5, 0, 1) ** 0.5 + 0.012
    X = C[:, None, 0] + Nn[:, None, 0] * W_; Y = C[:, None, 1] + Nn[:, None, 1] * W_; g = ground(X, Y); a = np.abs(W_)
    e = np.clip((a - hw) / 0.15, 0, 1); wall = 1 - (1 - e) ** 2.0                                        # 0 in the way, 1 in the standing water
    deep = np.maximum(-0.30 + 0.07 * (fbm(X * 2.1 + 7, Y * 2.1, 3) - 0.5), g + 0.03)                     # water at a lower level, never the sand
    lip = 0.030 * np.exp(-((a - hw - 0.17) / 0.06) ** 2) * (0.5 + fbm(S_ * 1.7 + 9, W_ * 2.0, 3)) * np.clip(-g / 0.12, 0, 1)
    Z = (deep * (1 - wall) + lip * wall) * on - 0.003
    d = np.clip(-g / 2.6, 0, 1) ** 0.8; n1 = fbm(X * 2.6, Y * 2.6, 4)
    foam = np.exp(-((a - hw - 0.17) / 0.045) ** 2) * np.clip((n1 - 0.44) / 0.16, 0, 1) * 0.70 * on * np.clip((L - S_) / 9, 0, 1)
    depth = d + (np.where(e > 0.02, 0.45 + 0.60 * (1 - e) ** 1.2, 1.15) - d) * np.where(wall < 0.985, on, 0)                 # dark inside, its sides in their own shade
    m = mesh_grid("sea_way", X, Y, Z, {"side": 0 * X, "depth": depth, "foam": np.clip(foam, 0, 1)}); m.data.materials.append(me.materials[0]); s.add(m, "back")
