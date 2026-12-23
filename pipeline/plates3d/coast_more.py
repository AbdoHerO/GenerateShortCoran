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
LAND, TO = (-4.30, 24.20), -0.15                                         # where the fish enters (leap3d.LAND); x of its heading out to sea


def open_way(s, half=0.13, length=120.0):
    """The way of one fish: a furrow about half a metre wide that stays open in the water, straight out to sea, dark water inside,
    uneven sides, only a few streaks of foam."""
    sea = next(o for o in s.layers["back"] if o.name.startswith("sea")); me = sea.data; wide = 2.3; h = np.array([TO, math.sqrt(1 - TO * TO)]); nn = np.array([h[1], -h[0]])
    u = np.linspace(0, 1, 1500); q = np.concatenate([np.linspace(-wide, 0, 47)[:-1], length * (0.22 * u + 0.78 * u ** 2.6)])                    # fine near the lens
    v = np.zeros(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", v); v = v.reshape(-1, 3); rel = v[:, :2] - np.array(LAND)
    al, ac = rel @ h, np.abs(rel @ nn); gone = np.where((al > -wide + 0.45) & (al < length - 0.45) & (ac < wide - 0.45))[0]
    import bmesh
    bm = bmesh.new(); bm.from_mesh(me); bm.verts.ensure_lookup_table()
    bmesh.ops.delete(bm, geom=[bm.verts[int(i)] for i in gone], context="VERTS"); bm.to_mesh(me); bm.free()
    lat = np.concatenate([np.linspace(-wide, -0.9, 20)[:-1], np.linspace(-0.9, 0.9, 121), np.linspace(0.9, wide, 20)[1:]])
    S_, W_ = np.meshgrid(q, lat, indexing="ij"); k = np.clip(S_ / 0.6, 0, 1); on = k * k * (3 - 2 * k); sg = (W_ > 0) * 40.0                 # on: 0 before its beginning
    hw = half * (0.50 + 0.95 * fbm(S_ * 0.7 + sg, S_ * 0 + 3, 2)) * np.sqrt(np.clip(S_ / 0.7, 0, 1)) * np.clip((length - S_) / 60, 0, 1) ** 0.5 + 0.008
    X = LAND[0] + h[0] * S_ + nn[0] * W_; Y = LAND[1] + h[1] * S_ + nn[1] * W_; g = ground(X, Y); a = np.abs(W_); d = np.clip(-g / 2.6, 0, 1) ** 0.8
    e = np.clip((a - hw) / 0.19, 0, 1); wall = e * e * (3 - 2 * e)                                      # 0 in the way, 1 in the standing water: a soft shoulder
    deep = np.maximum(-0.34 + 0.05 * (fbm(X * 2.1 + 7, Y * 2.1, 3) - 0.5), g + 0.02)                    # water at a lower level, never the sand
    lip = 0.035 * np.exp(-((a - hw - 0.22) / 0.08) ** 2) * fbm(S_ * 0.9 + sg, W_ * 1.5, 3) * np.clip(-g / 0.12, 0, 1)
    Z = (deep * (1 - wall) + lip * wall) * on - 0.003
    n1, n2 = fbm(X * 0.9, Y * 0.9, 4), fbm(X * 0.35 + 9, Y * 0.35, 3); dd = -g                          # the foam lines of the shore go on up to its edge (coast.build)
    shore = np.clip(1 - np.abs(dd - 0.045 - 0.05 * n2) / 0.05, 0, 1) + 0.75 * np.clip(1 - np.abs(dd - 0.24 - 0.14 * n2) / 0.05, 0, 1) * (n1 > 0.46)
    loose = np.exp(-((a - hw - 0.20) / 0.04) ** 2) * np.clip((fbm(S_ * 0.45 + sg, W_ * 0 + 21, 3) - 0.56) / 0.10, 0, 1) * np.clip((fbm(X * 5, Y * 5, 2) - 0.30) / 0.3, 0, 1) * np.clip(1.2 - S_ / 60, 0, 1)
    foam = np.clip(shore * (dd < 2) * np.where(e < 1, wall, 1) + 0.8 * loose * on, 0, 1)
    inner = np.minimum(d + 0.62, 1.15)
    depth = d + (inner - d) * (1 - wall) * on
    m = mesh_grid("sea_way", X, Y, Z, {"side": 0 * X, "depth": depth, "foam": foam, "calm": (1 - wall) * on})
    mat = me.materials[0].copy(); N, L = mat.node_tree.nodes, mat.node_tree.links; ro = N["Principled BSDF"].inputs["Roughness"]; src = ro.links[0].from_socket      # no mirror of the sky inside: plain dark water
    at = N.new("ShaderNodeAttribute"); at.attribute_name = "calm"; ma = N.new("ShaderNodeMath"); ma.operation = "MULTIPLY_ADD"; ma.inputs[1].default_value = 0.55
    L.new(at.outputs["Fac"], ma.inputs[0]); L.new(src, ma.inputs[2]); L.new(ma.outputs[0], ro); m.data.materials.append(mat); s.add(m, "back")
