"""The village of 18:77-82: mud-brick houses with flat roofs and wooden doors, date palms, a road, a street, THE WALL.

A set module for render3d.py and the toolkit of its variants (village_*.py, home3d.py): house(), wall(), palm(),
jar(), rubble(), tufts(), land(), night_sky(), HOURS. Only places and objects: no person, and nothing of a later time (no dome,
no tower, no crescent, no glass, no iron work).

Plan (metres, x to the right = east, y away = north). The wall stands at the origin, its face to the south, with an alley on its
left and an empty lot on its right. The houses stand in a row along the street, west of it: doors 3, 2, 1 going west. The road
comes from the south-west. The wall's lean goes to the right, over the empty lot, away from the street.
"""
import math

import numpy as np

import lib3d
from lib3d import attr, bpy, fbm, mixc, nodes, ramp, recolor, srgb, tex

WALL = dict(L=4.1, H=5.3, T=0.74)              # the wall: length, height, thickness
DOORS = {3: (-7.2, 0.62), 2: (-13.4, 1.55), 1: (-20.6, 0.35)}      # middle of each door on the ground (x, y of the house face)

SHOTS = {                                      # quick looks of the model; the films use the variants
    "road": ((-17.0, -36.0, 3.0), (-5.0, 0.0, 1.0), 52, (1.2, 1.12)),
    "street": ((-27.0, -7.0, 2.1), (-9.0, 0.6, 1.0), 56, (1.2, 1.12)),
    "wall": ((-5.6, -10.0, 1.9), (0.4, 1.0, 1.2), 56, (1.3, 1.12)),
    "front": ((0.0, -12.5, 2.0), (0.0, 0.0, 1.1), 54, (1.2, 1.12)),
}
MARKS = {"wall": [(6.8, -1.0), (7.4, 0.9)], "street": [(8, -0.6), (9.5, 0.8)]}


def ground(x, y):
    h = 0.10 * (fbm(x * 0.13 + 7, y * 0.13 + 3, 3) - 0.5) + 0.035 * (fbm(x * 0.8, y * 0.8 + 9, 3) - 0.5)
    r = np.hypot(x, y)
    return h * np.clip(1.3 - r / 160, 0.2, 1)


# ------------------------------------------------------------------ meshes
def mesh(name, V, F, attrs=None, mat=None, smooth=True):
    """Fast mesh from numpy: V (n, 3), F (m, 3 or 4)."""
    V, F = np.asarray(V, np.float32), np.asarray(F, np.int32); m, k = F.shape
    me = bpy.data.meshes.new(name); me.vertices.add(len(V)); me.vertices.foreach_set("co", V.ravel())
    me.loops.add(m * k); me.loops.foreach_set("vertex_index", F.ravel())
    me.polygons.add(m); me.polygons.foreach_set("loop_start", np.arange(0, m * k, k, dtype=np.int32)); me.polygons.foreach_set("use_smooth", np.full(m, smooth))
    for q, a in (attrs or {}).items():
        me.attributes.new(q, "FLOAT", "POINT").data.foreach_set("value", np.broadcast_to(np.asarray(a, np.float32), (len(V),)).ravel())
    me.update(calc_edges=True); me.validate()
    if mat:
        me.materials.append(mat)
    return bpy.data.objects.new(name, me)


def quads(n, m, wrap=False):
    """Faces of an n x m vertex grid (row-major); wrap: the second axis is a closed loop."""
    i = np.arange(n * m).reshape(n, m)
    if wrap:
        i = np.concatenate([i, i[:, :1]], 1)
    return np.stack([i[:-1, :-1], i[:-1, 1:], i[1:, 1:], i[1:, :-1]], -1).reshape(-1, 4)


def _brick(n=5):
    """A unit cube surface: parameters in [-1, 1]^3 with vertices near the edges, for rounding()."""
    g = np.array([-1, -0.86, 0, 0.86, 1]) if n == 5 else np.linspace(-1, 1, n); a, b = np.meshgrid(g, g, indexing="ij"); V, F = [], []
    for ax in range(3):
        for sg in (-1, 1):
            p = np.zeros((n, n, 3)); p[..., ax] = sg; p[..., (ax + 1) % 3] = a * sg; p[..., (ax + 2) % 3] = b
            F.append(quads(n, n) + n * n * len(V)); V.append(p.reshape(-1, 3))
    return np.concatenate(V), np.concatenate(F)


def blocks(name, C, S, R, mat, r=0.018, rough=0.010, tone=None, seed=0, dark=None, rz=None, n=5):
    """Many rounded blocks in one mesh: C centres, S half sizes, R small tilts (rad), rz turns; `rough`: worn surfaces."""
    P, F = _brick(n); C, S, R = np.asarray(C, float), np.asarray(S, float), np.asarray(R, float); k = len(C); nv = len(P)
    p = P[None] * S[:, None]; q = np.clip(p, -(S - r)[:, None], (S - r)[:, None]); d = p - q; ln = np.linalg.norm(d, axis=-1, keepdims=True)
    v = q + r * d / np.maximum(ln, 1e-9)
    a, b, c = R[:, None, 0], R[:, None, 1], R[:, None, 2] + (0 if rz is None else np.asarray(rz)[:, None])
    x, y, z = v[..., 0], v[..., 1], v[..., 2]
    y, z = y * np.cos(a) - z * np.sin(a), y * np.sin(a) + z * np.cos(a); x, z = x * np.cos(b) + z * np.sin(b), -x * np.sin(b) + z * np.cos(b)
    x, y = x * np.cos(c) - y * np.sin(c), x * np.sin(c) + y * np.cos(c)
    v = np.stack([x, y, z], -1) + C[:, None]
    f = lambda o: fbm(v[..., 0] * 7 + v[..., 1] * 5 + o + seed, v[..., 2] * 7 + v[..., 1] * 3 + 2 * o, 3) - 0.5      # noqa: E731
    v = v + rough * 2 * np.stack([f(3), f(31), f(57)], -1)
    F = (F[None] + (np.arange(k) * nv)[:, None, None]).reshape(-1, 4)
    at = {"tone": np.repeat(np.zeros(k) if tone is None else tone, nv), "dark": np.repeat(np.zeros(k) if dark is None else dark, nv)}
    return mesh(name, v.reshape(-1, 3), F, at, mat)


def lathe(name, prof, mat, n=40, wob=0.012, seed=0):
    prof = np.asarray(prof, float); a = np.linspace(0, 2 * np.pi, n, endpoint=False); m = len(prof)
    r = prof[:, :1] * (1 + wob * (fbm(np.cos(a)[None] * 1.4 + 5 + seed, prof[:, 1:] * 3 + np.sin(a)[None] * 1.4 + 5, 2) - 0.5) * 2)
    V = np.stack([r * np.cos(a), r * np.sin(a), np.broadcast_to(prof[:, 1:], (m, n))], -1).reshape(-1, 3)
    return mesh(name, V, quads(m, n, True), mat=mat)


# ------------------------------------------------------------------ materials
def _co(N, L, scale=1.0, rot=(0, 0, 0)):
    mp = N.new("ShaderNodeMapping"); L.new(N.new("ShaderNodeTexCoord").outputs["Object"], mp.inputs[0])
    mp.inputs["Scale"].default_value = (scale,) * 3; mp.inputs["Rotation"].default_value = rot
    return mp.outputs[0]


def _box(N, L, name, scale, data=False, rot=(0, 0, 0)):
    """A photo texture projected from the three axes (no UVs needed)."""
    t = tex(N, lib3d.ASSETS / name, data); t.projection = "BOX"; t.projection_blend = 0.28; L.new(_co(N, L, scale, rot), t.inputs[0])
    return t.outputs[0]


def _noise(N, L, scale, detail=4, src=None, stretch=None):
    n = N.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = scale; n.inputs["Detail"].default_value = detail
    if stretch:
        mp = N.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = stretch; L.new(N.new("ShaderNodeTexCoord").outputs["Object"], mp.inputs[0]); L.new(mp.outputs[0], n.inputs[0])
    else:
        L.new(src or N.new("ShaderNodeTexCoord").outputs["Object"], n.inputs[0])
    return n.outputs[0]


def _rng(N, L, src, a, b, c=0.0, d=1.0):
    m = N.new("ShaderNodeMapRange"); L.new(src, m.inputs[0])
    for i, v in enumerate((a, b, c, d)):
        m.inputs[i + 1].default_value = v
    return m.outputs[0]


def _bump(N, L, h, strength, dist, prev=None):
    b = N.new("ShaderNodeBump"); b.inputs["Strength"].default_value, b.inputs["Distance"].default_value = strength, dist; L.new(h, b.inputs["Height"])
    if prev:
        L.new(prev, b.inputs["Normal"])
    return b.outputs[0]


_M = {}


def stain(u, z, seed=0, old=0.0):
    """Weather of a mud wall as a brightness 0..1.4 (vertex attribute `st`): big stains, runs from the top, a damp foot."""
    a = 1 - 0.34 * np.clip((fbm(u * 0.45 + 3 * seed, z * 0.55 + 7, 5) - 0.42) / 0.26, 0, 1); b = 1 - (0.26 + 0.2 * old) * np.clip((fbm(u * 2.3 + seed, z * 0.16 + 3, 4) - 0.50) / 0.22, 0, 1)
    c = 1 - 0.46 * np.clip(1 - (z + 0.5 * (fbm(u * 1.1, z * 1.1 + seed, 3) - 0.5)) / 0.62, 0, 1); d = 1 + 0.30 * (fbm(u * 1.7 + 9, z * 1.7 + 5 * seed, 4) - 0.5)
    return a * b * c * d


def clay_mat(key="clay", tint=(1.62, 1.44, 1.22), worn=0.0, old=0.0):
    """Mud plaster: photo clay with the baked stains (`st`); `worn` 0..1: patches of bare mud brick; `old`: hairline cracks."""
    k = (key, tint, worn, old)
    if k in _M:
        return _M[k]
    mat = bpy.data.materials.new(key); N, L = nodes(mat); b = N["Principled BSDF"]; b.inputs["Roughness"].default_value = 0.96; b.inputs["Specular IOR Level"].default_value = 0.15
    col = mixc(N, L, 1.0, _box(N, L, "clay_plaster_diff.jpg", 0.42), (*tint, 1), "MULTIPLY"); st = N.new("ShaderNodeVectorMath"); st.operation = "SCALE"; L.new(col, st.inputs[0]); L.new(attr(N, "st"), st.inputs["Scale"]); col = st.outputs[0]
    h = _box(N, L, "clay_plaster_disp.jpg", 0.42, True)
    if worn or old:
        cb = N.new("ShaderNodeCombineXYZ"); L.new(attr(N, "uu"), cb.inputs[0]); L.new(attr(N, "vv"), cb.inputs[1])
    if old:
        v = N.new("ShaderNodeTexVoronoi"); v.feature = "DISTANCE_TO_EDGE"; v.inputs["Scale"].default_value = 1.9; w = N.new("ShaderNodeMixRGB"); w.inputs[0].default_value = 0.16; L.new(cb.outputs[0], w.inputs[1]); L.new(_noise(N, L, 2.6, 4, cb.outputs[0]), w.inputs[2]); L.new(w.outputs[0], v.inputs["Vector"])
        cr = _rng(N, L, v.outputs["Distance"], 0.0, 0.0075, old, 0.0); mk = N.new("ShaderNodeMath"); mk.operation = "MULTIPLY"; L.new(cr, mk.inputs[0]); L.new(_rng(N, L, _noise(N, L, 0.9, 2, cb.outputs[0]), 0.44, 0.56), mk.inputs[1]); col = mixc(N, L, mk.outputs[0], col, (0.09, 0.055, 0.032, 1))
    if worn:
        w = N.new("ShaderNodeMixRGB"); w.inputs[0].default_value = 0.03; L.new(cb.outputs[0], w.inputs[1]); L.new(_noise(N, L, 6, 2), w.inputs[2])
        bt = N.new("ShaderNodeTexBrick"); L.new(w.outputs[0], bt.inputs["Vector"]); bt.inputs["Scale"].default_value = 1.0
        for q, v in (("Brick Width", 0.40), ("Row Height", 0.145), ("Mortar Size", 0.013), ("Mortar Smooth", 0.6), ("Bias", 0.0)):
            bt.inputs[q].default_value = v
        bt.inputs["Color1"].default_value, bt.inputs["Color2"].default_value, bt.inputs["Mortar"].default_value = (0.30, 0.185, 0.105, 1), (0.20, 0.120, 0.068, 1), (0.085, 0.052, 0.030, 1)
        m = _rng(N, L, attr(N, "wr"), 0.0, 0.03); col = mixc(N, L, m, col, mixc(N, L, 0.42, bt.outputs["Color"], mixc(N, L, 1.0, col, (0.60, 0.52, 0.46, 1), "MULTIPLY")))
        k1 = N.new("ShaderNodeMath"); k1.operation = "MULTIPLY_ADD"; L.new(m, k1.inputs[0]); k1.inputs[1].default_value = -1.1; L.new(h, k1.inputs[2]); k2 = N.new("ShaderNodeMath"); k2.operation = "MULTIPLY"; L.new(bt.outputs["Fac"], k2.inputs[0]); L.new(m, k2.inputs[1])
        k3 = N.new("ShaderNodeMath"); k3.operation = "MULTIPLY_ADD"; L.new(k2.outputs[0], k3.inputs[0]); k3.inputs[1].default_value = -0.8; L.new(k1.outputs[0], k3.inputs[2]); h = k3.outputs[0]
    col = mixc(N, L, attr(N, "hole"), col, (0.022, 0.014, 0.009, 1)); col = mixc(N, L, attr(N, "dark"), col, (0.028, 0.017, 0.010, 1))
    L.new(col, b.inputs["Base Color"]); L.new(_bump(N, L, h, 0.75, 0.032), b.inputs["Normal"]); _M[k] = mat
    return mat


def brick_mat():
    if "brick" in _M:
        return _M["brick"]
    mat = bpy.data.materials.new("mudbrick"); N, L = nodes(mat); b = N["Principled BSDF"]; b.inputs["Roughness"].default_value = 0.98; b.inputs["Specular IOR Level"].default_value = 0.1
    t = _box(N, L, "clay_plaster_diff.jpg", 0.9)
    col = mixc(N, L, 1.0, t, ramp(N, L, attr(N, "tone"), [(0.0, (0.62, 0.50, 0.40)), (0.5, (1.12, 0.92, 0.72)), (1.0, (1.66, 1.42, 1.14))]), "MULTIPLY")
    col = mixc(N, L, attr(N, "dark"), col, (0.030, 0.018, 0.010, 1)); L.new(col, b.inputs["Base Color"])
    L.new(_bump(N, L, _box(N, L, "dirt_floor_disp.jpg", 1.1, True), 0.65, 0.020), b.inputs["Normal"]); _M["brick"] = mat
    return mat


def stone_mat():
    if "stone" in _M:
        return _M["stone"]
    mat = bpy.data.materials.new("footing"); N, L = nodes(mat); b = N["Principled BSDF"]; b.inputs["Roughness"].default_value = 0.9
    col = mixc(N, L, 1.0, _box(N, L, "dirt_floor_diff.jpg", 0.8), ramp(N, L, attr(N, "tone"), [(0.0, (0.55, 0.56, 0.60)), (0.5, (0.90, 0.86, 0.82)), (1.0, (1.25, 1.05, 0.86))]), "MULTIPLY")
    col = mixc(N, L, 0.45, col, ramp(N, L, _noise(N, L, 3.5, 6), [(0.3, (0.10, 0.085, 0.07)), (0.7, (0.36, 0.30, 0.24))])); col = mixc(N, L, attr(N, "dark"), col, (0.025, 0.018, 0.012, 1))
    L.new(col, b.inputs["Base Color"]); L.new(_bump(N, L, _noise(N, L, 14, 6), 0.6, 0.02), b.inputs["Normal"]); _M["stone"] = mat
    return mat


def wood_mat(key="wood", tint=(1.0, 0.74, 0.52), scale=0.9, rot=(0, 0, 0)):
    """Old grey-brown wood. The grain of the photo runs along its v axis: `rot` turns it for beams."""
    k = (key, tint, scale)
    if k in _M:
        return _M[k]
    mat = bpy.data.materials.new(key); N, L = nodes(mat); b = N["Principled BSDF"]; b.inputs["Roughness"].default_value = 0.82; b.inputs["Specular IOR Level"].default_value = 0.25
    col = mixc(N, L, 1.0, _box(N, L, "rough_wood_diff.jpg", scale, rot=rot), (*tint, 1), "MULTIPLY"); col = mixc(N, L, 0.5, col, mixc(N, L, 1.0, col, ramp(N, L, attr(N, "tone"), [(0, (0.5, 0.5, 0.5)), (1, (1.5, 1.4, 1.3))]), "MULTIPLY"))
    col = mixc(N, L, attr(N, "dark"), col, (0.02, 0.012, 0.007, 1))
    L.new(col, b.inputs["Base Color"]); L.new(_bump(N, L, _box(N, L, "rough_wood_disp.jpg", scale, True, rot), 0.6, 0.012), b.inputs["Normal"]); _M[k] = mat
    return mat


def glow_mat(power=6.0, col=(1.0, 0.42, 0.10)):
    """The lamp-lit inside of a window: brighter at the bottom, no lamp and nobody seen."""
    mat = bpy.data.materials.new("lamplight"); N, L = nodes(mat); e = N.new("ShaderNodeEmission"); e.inputs[1].default_value = power * 0.17
    g = N.new("ShaderNodeSeparateXYZ"); L.new(N.new("ShaderNodeTexCoord").outputs["Generated"], g.inputs[0])
    L.new(ramp(N, L, g.outputs[2], [(0.0, (col[0], col[1] * 1.15, col[2] * 1.2)), (0.45, col), (1.0, (col[0] * 0.40, col[1] * 0.26, col[2] * 0.18))]), e.inputs[0]); L.new(e.outputs[0], N["Material Output"].inputs[0])
    return mat


def dirt_mat(road=True, grass=0.0, tint=(1.30, 1.18, 1.00)):
    mat = bpy.data.materials.new("dirt"); N, L = nodes(mat); b = N["Principled BSDF"]; b.inputs["Roughness"].default_value = 0.97; b.inputs["Specular IOR Level"].default_value = 0.12
    a, c = _box(N, L, "dirt_floor_diff.jpg", 0.30), _box(N, L, "dirt_floor_diff.jpg", 0.083, rot=(0, 0, 0.8)); s2 = _box(N, L, "coast_sand_01_diff.jpg", 0.16, rot=(0, 0, 0.4))
    col = mixc(N, L, 0.48, mixc(N, L, 0.4, a, c), s2); col = mixc(N, L, 1.0, col, (*tint, 1), "MULTIPLY")
    st = N.new("ShaderNodeVectorMath"); st.operation = "SCALE"; L.new(col, st.inputs[0]); L.new(attr(N, "st"), st.inputs["Scale"]); col = st.outputs[0]
    if road:
        rd = attr(N, "road"); col = mixc(N, L, _rng(N, L, rd, 0, 1, 0, 0.55), col, mixc(N, L, 1.0, mixc(N, L, 0.6, col, (0.56, 0.45, 0.32, 1)), (1.24, 1.20, 1.15, 1), "MULTIPLY"))
        col = mixc(N, L, attr(N, "rut"), col, mixc(N, L, 1.0, col, (0.66, 0.58, 0.50, 1), "MULTIPLY"))
    if grass:
        q = _rng(N, L, _noise(N, L, 0.35, 6), 0.50 - 0.25 * grass, 0.62 - 0.12 * grass); col = mixc(N, L, q, col, mixc(N, L, 1.0, col, (0.44, 0.56, 0.26, 1), "MULTIPLY"))
    L.new(col, b.inputs["Base Color"])
    L.new(_bump(N, L, _box(N, L, "dirt_floor_disp.jpg", 0.30, True), 0.9, 0.06), b.inputs["Normal"])
    return mat


def leaf_mat(name, col, col2, trans=0.35):
    mat = bpy.data.materials.new(name); N, L = nodes(mat); b = N["Principled BSDF"]; b.inputs["Roughness"].default_value = 0.55; b.inputs["Specular IOR Level"].default_value = 0.35
    c = ramp(N, L, attr(N, "tone"), [(0, col), (1, col2)]); L.new(c, b.inputs["Base Color"]); t = N.new("ShaderNodeBsdfTranslucent"); L.new(c, t.inputs[0])
    m = N.new("ShaderNodeMixShader"); m.inputs[0].default_value = trans; L.new(b.outputs[0], m.inputs[1]); L.new(t.outputs[0], m.inputs[2]); L.new(m.outputs[0], N["Material Output"].inputs[0])
    return mat


# ------------------------------------------------------------------ houses
def _loop(w, d, r, step):
    """A rounded rectangle, counter-clockwise from the middle of the back: points, outward normals, side id, distance from the side's middle."""
    P, Q, S, U = [], [], [], []
    for sd, (cx, cy, ax, ln) in enumerate(((0, -d / 2, (1, 0), w), (w / 2, 0, (0, 1), d), (0, d / 2, (-1, 0), w), (-w / 2, 0, (0, -1), d))):
        a = np.array(ax, float); nrm = np.array([a[1], -a[0]]); n = max(4, int(round((ln - 2 * r) / step))); u = np.linspace(-(ln / 2 - r), ln / 2 - r, n)
        for v in u:
            P.append([cx + a[0] * v, cy + a[1] * v]); Q.append(nrm); S.append(sd); U.append(v)
        c = np.array([cx, cy]) + a * (ln / 2 - r) - nrm * r; m = max(3, int(math.ceil(r * 1.57 / step)))
        for k in range(1, m):
            t = k / m * math.pi / 2; nn = nrm * math.cos(t) + a * math.sin(t); P.append(c + nn * r); Q.append(nn); S.append(-1); U.append(9e9)
    P = np.roll(np.array(P, float), 0, 0); return P, np.array(Q), np.array(S), np.array(U)


def house(s, x, y, w, d, h, rz=0.0, doors=(), windows=(), layer="houses", seed=0, step=0.05, tint=(1.62, 1.44, 1.22), worn=0.35, beams=2.9, lit=0.0, door_layer=None, z=None, bars=True, shutters=False):
    """A mud-brick house with a flat roof. Sides: 0 front (faces -y before `rz`), 1 right, 2 back, 3 left.
    doors: (side, offset from the side's middle, width, height, 'shut' | 'open' | 'both': dark inside, and the shut leaf in `door_layer`)   windows: (side, offset, sill, width, height, lit 0..1)
    beams: height of the row of roof beams that stick out of the front (0: none). The door leaf goes to `door_layer`."""
    g = s.gz(x, y) if z is None else z; r = 0.16; P, Q, S, U = _loop(w, d, r, step); n = len(P); arc = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]
    zs = np.arange(-0.4, h, step); nz = len(zs); A, Z = np.meshgrid(arc, zs, indexing="xy")
    off = 0.10 * (fbm(A * 0.5 + 13 * seed, Z * 0.5 + 5, 3) - 0.5) + 0.030 * (fbm(A * 2.6 + seed, Z * 2.6 + 9 * seed, 3) - 0.5) - 0.028 * np.clip(Z, 0, 9)
    off += 0.07 * np.exp(-np.clip(Z, 0, 9) / 0.22)                                                        # the foot spreads a little
    hole = np.zeros_like(Z)
    ops = [(q[0], q[1], -0.5, q[2], q[3] + 0.5, 0.34 if q[4] == "shut" else 1.5, 0.35 if q[4] == "shut" else 1.0) for q in doors] + [(q[0], q[1], q[2], q[3], q[4], 0.30, 0.55) for q in windows]
    for sd, o, z0, ww, hh, dep, dk in ops:
        m = (S[None] == sd) & (np.abs(U - o)[None] < ww / 2) & (Z > z0) & (Z < z0 + hh); off = np.where(m, -dep - 0.028 * np.clip(Z, 0, 9), off); hole = np.maximum(hole, m * dk)
    top = h + 0.16 * (fbm(arc * 0.7 + 3 * seed, arc * 0 + 2.2, 3) - 0.5) + 0.05 * (fbm(arc * 3 + seed, arc * 0 + 8, 2) - 0.5)
    rows = [np.c_[P + Q * off[i][:, None], np.where(zs[i] > top - 0.10, np.minimum(zs[i], top - 0.10), zs[i])] for i in range(nz)]; last = off[-1]
    for ins, dz in ((0.015, -0.03), (0.06, 0.02), (0.14, 0.04), (0.23, 0.02), (0.28, -0.04), (0.31, -0.14), (0.33, -0.5)):
        rows.append(np.c_[P + Q * (last - ins)[:, None], top + dz])
    m = len(rows); rows.append(np.c_[P * 0.02, np.full(n, h - 0.52)]); V = np.concatenate(rows); zz = V[:, 2].copy(); hol = np.r_[hole.ravel(), np.zeros(n * (m + 1 - nz))]
    V = np.c_[V[:, 0] * math.cos(rz) - V[:, 1] * math.sin(rz) + x, V[:, 0] * math.sin(rz) + V[:, 1] * math.cos(rz) + y, zz + g]
    ob = mesh(f"house{seed}", V, quads(m + 1, n, True), {"st": stain(np.tile(arc, m + 1), np.clip(zz, 0, 9), seed), "wr": fbm(np.tile(arc, m + 1) * 0.55 + 7 * seed, zz * 0.62 + 3, 5) - 0.70 + 0.13 * worn, "hole": hol, "uu": np.tile(arc, m + 1), "vv": zz + 0.4, "dark": 0}, clay_mat(f"clay{seed % 3}", tint, worn)); s.add(ob, layer)

    def at(sd, o, out, zz):
        """World point: side, offset along it, metres out of the face, height."""
        a, c = ((1, 0), (0, -d / 2)) if sd == 0 else ((0, 1), (w / 2, 0)) if sd == 1 else ((-1, 0), (0, d / 2)) if sd == 2 else ((0, -1), (-w / 2, 0)); nn = (a[1], -a[0])
        lx, ly = c[0] + a[0] * o + nn[0] * (out - 0.028 * max(zz, 0)), c[1] + a[1] * o + nn[1] * (out - 0.028 * max(zz, 0))
        return (lx * math.cos(rz) - ly * math.sin(rz) + x, lx * math.sin(rz) + ly * math.cos(rz) + y, zz + g), rz + (0, math.pi / 2, math.pi, -math.pi / 2)[sd]
    rg = np.random.default_rng(900 + seed); C, H, T = [], [], []

    def beam(sd, o, out, zz, hx, hy, hz):
        p, a = at(sd, o, out, zz); C.append((*p, a)); H.append((hx, hy, hz)); T.append(rg.random())
    for q in doors:
        beam(q[0], q[1], -0.07, q[3] + 0.09, q[2] / 2 + 0.24, 0.14, 0.095)
        for sg in (-1, 1):
            beam(q[0], q[1] + sg * (q[2] / 2 - 0.035), -0.13, q[3] / 2 - 0.05, 0.05, 0.07, q[3] / 2 + 0.05)
        if q[4] != "open":
            leaf(s, at, q, door_layer or layer, seed)
    for q in windows:
        beam(q[0], q[1], -0.09, q[2] + q[4] + 0.05, q[3] / 2 + 0.16, 0.12, 0.055); beam(q[0], q[1], -0.10, q[2] - 0.02, q[3] / 2 + 0.03, 0.13, 0.03)
        for sg in (-1, 1) if shutters else ():                                                          # open shutters flat on the wall
            for k in range(3):
                beam(q[0], q[1] + sg * (q[3] / 2 + 0.07 + (k + 0.5) * q[3] / 6.4), 0.035, q[2] + q[4] / 2, q[3] / 13.4, 0.014, q[4] / 2 + 0.01)
            for zz in (0.2, 0.8):
                beam(q[0], q[1] + sg * (q[3] / 2 + 0.07 + 1.5 * q[3] / 6.4), 0.055, q[2] + q[4] * zz, q[3] / 4.6, 0.012, 0.028)
        for k in range(1, 4) if bars else ():
            beam(q[0], q[1] - q[3] / 2 + k * q[3] / 4, -0.13, q[2] + q[4] / 2, 0.017, 0.017, q[4] / 2)
        if q[5]:
            p, a = at(q[0], q[1], -0.27, q[2] + q[4] / 2); ww, hh = q[3] / 2 - 0.01, q[4] / 2 - 0.01
            v = [[-ww, 0, -hh], [ww, 0, -hh], [ww, 0, hh], [-ww, 0, hh]]; pl = mesh("pane", [[p[0] + e[0] * math.cos(a), p[1] + e[0] * math.sin(a), p[2] + e[2]] for e in v], [[0, 1, 2, 3]], mat=glow_mat(q[5])); s.add(pl, layer)
    if beams and w > 2:
        for k in np.arange(-w / 2 + 0.55, w / 2 - 0.4, 0.78):
            k += rg.normal(0, 0.05); p, a = at(0, k, 0.10, beams + rg.normal(0, 0.02)); C.append((*p, a)); H.append((0.058 + 0.01 * rg.random(), 0.24 + 0.05 * rg.random(), 0.056)); T.append(rg.random())
    if C:
        C = np.array(C); s.add(blocks(f"beams{seed}", C[:, :3], H, rg.normal(0, 0.012, (len(C), 3)), wood_mat("beam", (0.86, 0.60, 0.40), 0.8, (math.pi / 2, 0, 0)), r=0.018, rough=0.006, tone=T, rz=C[:, 3], seed=seed), layer)
    return at


def leaf(s, at, q, layer, seed=0):
    """A shut door: five planks and three cross pieces."""
    rg = np.random.default_rng(70 + seed); C, H, T = [], [], []; n = 5; w = (q[2] - 0.16) / n
    for k in range(n):
        p, a = at(q[0], q[1] + (k - (n - 1) / 2) * w, -0.20 + rg.normal(0, 0.004), (q[3] - 0.03) / 2); C.append((*p, a)); H.append((w / 2 - 0.004, 0.028, (q[3] - 0.05) / 2)); T.append(rg.random())
    for zz in (0.22, 0.52, 0.84):
        p, a = at(q[0], q[1], -0.155, q[3] * zz); C.append((*p, a)); H.append((q[2] / 2 - 0.10, 0.024, 0.062)); T.append(rg.random() * 0.6)
    for zz in (0.22, 0.52, 0.84):                                                                        # wooden pegs
        for k in range(n):
            p, a = at(q[0], q[1] + (k - (n - 1) / 2) * w, -0.128, q[3] * zz); C.append((*p, a)); H.append((0.017, 0.012, 0.017)); T.append(0.1)
    C = np.array(C); return s.add(blocks(f"door{seed}", C[:, :3], H, rg.normal(0, 0.003, (len(C), 3)), wood_mat("door", (0.92, 0.58, 0.36), 0.62), r=0.010, rough=0.004, tone=T, rz=C[:, 3], seed=seed), layer)


# ------------------------------------------------------------------ THE WALL
def _steps(rg, a, b, n):
    """A stepped crack from a to b along the brick joints: horizontal and vertical pieces."""
    p = [np.array(a, float)]; b = np.array(b, float)
    for k in range(n):
        q = p[-1] + (b - p[-1]) / (n - k); p.append(np.array([q[0] + rg.normal(0, 0.05), p[-1][1] + rg.normal(0, 0.012)])); p.append(np.array([p[-1][0] + rg.normal(0, 0.02), q[1]]))
    return np.array(p)


def _dist(px, pz, path):
    """Distance to a polyline and the position 0..1 along it."""
    best, pos = np.full(px.shape, 9.0), np.zeros(px.shape); n = len(path) - 1
    for k in range(n):
        a, d = path[k], path[k + 1] - path[k]; u = np.clip(((px - a[0]) * d[0] + (pz - a[1]) * d[1]) / max(d @ d, 1e-9), 0, 1); q = np.hypot(px - a[0] - u * d[0], pz - a[1] - u * d[1])
        pos = np.where(q < best, (k + u) / n, pos); best = np.minimum(best, q)
    return best, pos


def wall(s, x=0.0, y=0.0, lean_deg=0.0, layer="wall", rz=0.0, lean_to=(1.0, 0.0), foot_layer="back", buried=False, seed=3, z=None, grass=True):
    """THE WALL: a tall old mud-brick wall on a stone footing, patchy plaster, stepped cracks, a broken top with grass.
    `lean_deg`: how far it leans towards `lean_to` (world x, y) round the middle of its base; `layer` holds only what leans, so the
    film can also roll the layer (set3d `move`: roll in radians, pivot = PIVOT). The footing stays in `foot_layer`.
    `buried`: also build the footing under the ground (for the cut-away). Returns the pivot."""
    g = s.gz(x, y) if z is None else z; L, H, T = WALL["L"], WALL["H"], WALL["T"]; rg = np.random.default_rng(40 + seed); ch, bl = 0.150, 0.43; new = []
    xs = np.array([-0.5, -0.40, -0.36, -0.24, -0.22, -0.10, -0.08, 0.05, 0.07, 0.20, 0.22, 0.31, 0.33, 0.42, 0.44, 0.5]) * L; hs = H - np.array([0.75, 0.75, 0.30, 0.30, 0.0, 0.0, 0.16, 0.16, 0.46, 0.46, 0.14, 0.14, 0.62, 0.62, 1.22, 1.22])
    top = lambda u: np.interp(u, xs, hs)                                                                    # noqa: E731
    main = _steps(rg, (0.40 * L, H - 0.75), (-0.33 * L, 0.46 * H), 11); low = _steps(rg, (0.26 * L, 0.36 * H), (-0.05 * L, 0.12 * H), 6); side = _steps(rg, (-0.14 * L, H - 0.15), (0.16 * L, 0.63 * H), 6)
    mx = lambda zz: np.interp(zz, main[::-1, 1], main[::-1, 0])                                             # noqa: E731
    # bricks
    C, S, R, TN, DK, core = [], [], [], [], [], []
    for c in range(int(H / ch) + 1):
        zc = 0.30 + ch * (c + 0.5)
        if zc > H:
            break
        e0, e1 = -L / 2 + rg.normal(0, 0.018), L / 2 + rg.normal(0, 0.018); u = e0 - (0.5 * bl if c % 2 else 0); span = []
        while u < e1 - 0.02:
            a, b = max(u, e0), min(u + bl, e1); u += bl; m = (a + b) / 2
            if b - a < 0.09 or zc + ch * 0.4 > top(m) + rg.normal(0, 0.03) or (zc > 1.2 and rg.random() < 0.030):
                continue
            span += [a, b]
            for sg in (-1, 1):
                d, _ = _dist(np.array([m]), np.array([zc]), main); near = d[0] < 0.30 and main[-1][1] < zc < main[0][1]; sh = 0.014 * math.copysign(1, m - mx(zc)) if near else 0
                C.append((m + sh, sg * T / 4 + rg.normal(0, 0.005), zc - (0.006 if sh > 0 else 0))); S.append(((b - a) / 2 - 0.008, T / 4 - 0.002, ch / 2 - 0.008)); R.append(rg.normal(0, 0.016, 3)); TN.append(np.clip(rg.normal(0.45, 0.24), 0, 1)); DK.append(0)
        if span:
            core.append((min(span) + 0.03, max(span) - 0.03, zc))
    new.append(blocks("bricks", C, S, R, brick_mat(), r=0.026, rough=0.019, tone=TN, dark=DK, seed=seed))
    q = np.array(core); new.append(blocks("core", np.c_[(q[:, 0] + q[:, 1]) / 2, 0 * q[:, 0], q[:, 2]], np.c_[(q[:, 1] - q[:, 0]) / 2, 0 * q[:, 0] + T / 2 - 0.030, 0 * q[:, 0] + ch / 2 + 0.003], np.zeros((len(q), 3)), brick_mat(), r=0.004, rough=0.006, tone=np.full(len(q), 0.0), dark=np.full(len(q), 0.35)))
    # plaster, with holes, thick edges and the cracks cut into it
    st = 0.0135
    for sg in (-1, 1):
        gx, gz_ = np.arange(-L / 2 - 0.02, L / 2 + 0.02, st), np.arange(0.18, H + 0.05, st); X, Z = np.meshgrid(gx, gz_, indexing="ij"); o = 50 * (sg > 0)
        f = fbm(X * 0.62 + 11 + o, Z * 0.62 + 4 + o, 5) + 0.16 * (fbm(X * 3.1 + o, Z * 3.1 + 8, 3) - 0.5)
        f -= 0.42 * np.clip((Z - top(X) + 0.95) / 0.7, 0, 1.5) + 0.30 * np.clip((np.abs(X) - L / 2 + 0.24) / 0.24, 0, 1) + 0.34 * np.exp(-(((X * -sg + 1.45) / 0.60) ** 2 + ((Z - 1.05) / 0.95) ** 2)) + 0.27 * np.exp(-(((X - 1.25) / 0.55) ** 2 + ((Z - 2.75) / 0.42) ** 2)) + 0.20 * np.exp(-(((X - 0.2) / 0.8) ** 2 + ((Z - 0.55) / 0.28) ** 2))
        keep = np.clip((f - 0.300) / 0.012, 0, 1); dep = -0.05 + 0.078 * keep + 0.012 * (fbm(X * 1.3 + o, Z * 1.3, 3) - 0.5) + 0.006 * (fbm(X * 9, Z * 9 + o, 2) - 0.5); dark = np.zeros_like(X)
        for path, wd in ((main, 0.026), (low, 0.015), (side, 0.017)):
            d, u = _dist(X, Z, path); ww = wd * (0.45 + 0.75 * fbm(u * 9, u * 0 + 3, 2)) * np.clip(6 * np.minimum(u + 0.05, 1.03 - u), 0.15, 1); c = np.clip((ww - d) / 0.008 + 0.5, 0, 1); dep -= 0.055 * c; dark = np.maximum(dark, 0.92 * c)
            dep -= 0.006 * np.exp(-(d / 0.05) ** 2)
        dep = np.maximum(dep, -0.045); F = quads(*X.shape); ok = (dep.ravel()[F] > -0.036).any(1); F = F[ok] if sg > 0 else F[ok][:, ::-1]
        used = np.unique(F); mp = np.full(X.size, -1); mp[used] = np.arange(len(used)); V = np.stack([X, sg * (T / 2 + dep), Z], -1).reshape(-1, 3)[used]
        new.append(mesh("plaster", V, mp[F], {"st": stain(X, Z - 0.40, 31 + o, 0.9).ravel()[used] * (1 - 0.30 * np.clip((0.345 - f.ravel()[used]) / 0.045, 0, 1)), "uu": X.ravel()[used], "vv": Z.ravel()[used], "hole": 0, "dark": dark.ravel()[used]}, clay_mat("plaster", (1.98, 1.76, 1.50), 0.0, 0.8)))
    # grass on the broken top
    if grass:
        tpl = tuft_models(s); 
        for u in (-0.40, -0.33, -0.20, -0.02, 0.02, 0.06, 0.20, 0.27, 0.36, 0.42):
            for _ in range(3):
                uu = u * L + rg.normal(0, 0.09); o = tpl[rg.integers(len(tpl))].copy(); k = rg.uniform(0.22, 0.52) / o["size"][2]; o.location = (uu, rg.normal(0, 0.14), top(uu) - 0.10); o.scale = (k,) * 3; o.rotation_euler = (rg.normal(0, 0.2), rg.normal(0, 0.2), rg.uniform(0, 6.3)); new.append(o)
    # place it: turn, then lean round the base
    M = lib3d.Vector; from mathutils import Matrix
    pv = M((x, y, g + 0.42)); t = M((lean_to[0], lean_to[1], 0)).normalized(); ax = M((0, 0, 1)).cross(t)
    W = Matrix.Translation(pv) @ Matrix.Rotation(math.radians(lean_deg), 4, ax) @ Matrix.Translation(-pv) @ Matrix.Translation(M((x, y, g))) @ Matrix.Rotation(rz, 4, "Z")
    for o in new:
        s.add(o, layer); o.matrix_world = W @ o.matrix_basis
    # footing of rough stones: it stays
    C, S, R, TN = [], [], [], []
    for c, zc in enumerate(np.arange(-1.02, 0.47, 0.185) if buried else np.arange(-0.09, 0.47, 0.185)):
        ex = 0.10 + (0.09 * max(0, -zc) / 0.4 if zc < 0 else 0); hl, ht = L / 2 + ex + 0.05, T / 2 + ex
        for sg in (-1, 1):
            u = -hl + rg.uniform(-0.15, 0)
            while u < hl:
                w = rg.uniform(0.20, 0.62); a, b = max(u, -hl), min(u + w, hl); u += w
                if b - a > 0.12:
                    C.append(((a + b) / 2, sg * (ht - 0.13), zc)); S.append(((b - a) / 2 - 0.008, 0.15 + rg.uniform(0, 0.03), 0.093 + rg.uniform(-0.022, 0.010))); R.append(rg.normal(0, 0.055, 3)); TN.append(rg.random())
        for sg in (-1, 1):
            for v in np.arange(-ht + 0.35, ht - 0.2, 0.36):
                C.append((sg * (hl - 0.16), v, zc)); S.append((0.17, 0.165, 0.09)); R.append(rg.normal(0, 0.03, 3)); TN.append(rg.random())
    ob = [blocks("footing", C, S, R, stone_mat(), r=0.078, rough=0.040, tone=TN, seed=seed), blocks("footcore", [(0, 0, -0.35 if buried else 0.12)], [(L / 2 + 0.06, T / 2 + 0.03, 0.82 if buried else 0.36)], [(0, 0, 0)], brick_mat(), r=0.02, tone=[0.1], dark=[0.3])]
    W = Matrix.Translation(M((x, y, g))) @ Matrix.Rotation(rz, 4, "Z")
    for o in ob:
        s.add(o, foot_layer); o.matrix_world = W
    return tuple(pv)


def rubble(s, x, y, w, d, n, seed=0, layer="back", rz=0.0, avoid=None):
    """Broken mud bricks and crumbs that lie at the foot of a wall."""
    rg = np.random.default_rng(300 + seed); C, S, R, T = [], [], [], []
    for _ in range(n):
        u, v = rg.uniform(-w / 2, w / 2), rg.normal(0, d / 2); px, py = x + u * math.cos(rz) - v * math.sin(rz), y + u * math.sin(rz) + v * math.cos(rz); k = rg.random() ** 2.2
        sz = (0.03 + 0.15 * k, 0.03 + 0.11 * k, 0.02 + 0.05 * k); C.append((px, py, s.gz(px, py) + sz[2] * 0.45)); S.append(np.array(sz) * rg.uniform(0.7, 1.15, 3)); R.append((rg.normal(0, 0.25), rg.normal(0, 0.25), rg.uniform(0, 6.3))); T.append(rg.random())
    return s.add(blocks(f"rubble{seed}", C, S, R, brick_mat(), r=0.012, rough=0.022, tone=T, seed=seed), layer)


# ------------------------------------------------------------------ plants, jars, land
def tuft_models(s):
    if "tufts" not in _M:
        a = s.load("grass_medium_01"); recolor(a, 0.66, (0.62, 0.52, 0.18, 1), 1.10); _M["tufts"] = a
    return _M["tufts"]


def tufts(s, spots, seed=0, n=(10, 18), spread=0.55, size=(0.28, 0.62), layer="front"):
    """Clumps of dry grass at (x, y) spots."""
    rg = np.random.default_rng(500 + seed); tpl = tuft_models(s)
    for cx, cy in spots:
        for _ in range(rg.integers(*n)):
            x, y = cx + rg.normal(0, spread), cy + rg.normal(0, spread * 0.6); o = tpl[rg.integers(len(tpl))]
            s.put(o, x, y, rg.uniform(*size) / o["size"][2], rg.uniform(0, 6.3), 0.03, (rg.normal(0, 0.1), rg.normal(0, 0.1)), layer)


def _palm(seed, h, fronds=44):
    """One date palm as a mesh (trunk, green crown, a few dry fronds that hang)."""
    rg = np.random.default_rng(700 + seed); lx, ly = rg.normal(0, 0.05, 2) * h
    nz, na = int(h / 0.05), 26; z = np.linspace(0, h, nz); a = np.linspace(0, 2 * np.pi, na, endpoint=False); Z, A = np.meshgrid(z, a, indexing="ij")
    ph = Z * 5.2 + A * 3 / (2 * np.pi); saw = ph - np.floor(ph); r = (0.17 + 0.07 * np.exp(-Z / 0.5) + 0.05 * np.clip((Z - h + 0.7) / 0.7, 0, 1)) * (1 + 0.20 * (saw - 0.5) * (0.7 + 0.6 * np.sin(A * 6 + np.floor(ph) * 2.4)))
    cx, cy = lx * (Z / h) ** 2, ly * (Z / h) ** 2
    trunk = (np.stack([cx + r * np.cos(A), cy + r * np.sin(A), Z - 0.15], -1).reshape(-1, 3), quads(nz, na, True), (0.35 + 0.5 * saw).ravel())
    V, F, T, D, nv = [], [], [], [], 0; dry = 13; o0 = np.array([lx, ly, h - 0.10])
    for k in range(fronds + dry):
        dead = k >= fronds; az = k * 2.39996 + rg.normal(0, 0.12); u = k / fronds; e0 = math.radians(-52 - 25 * rg.random()) if dead else math.radians(84 - 108 * u ** 0.95 + rg.normal(0, 5)); ln = rg.uniform(1.5, 2.2) if dead else rg.uniform(2.7, 3.3) * (0.78 + 0.22 * min(1, 2.2 * u + 0.35)); bend = math.radians(rg.uniform(18, 30) if dead else rg.uniform(62, 88) * (0.55 + 0.45 * u))
        m = 40; t = np.linspace(0, 1, m); el = e0 - bend * t ** 1.35; ds = ln / (m - 1); hr = np.r_[0, np.cumsum(np.cos(el[:-1]) * ds)]; vz = np.r_[0, np.cumsum(np.sin(el[:-1]) * ds)]
        hd, sd = np.array([math.cos(az), math.sin(az), 0]), np.array([-math.sin(az), math.cos(az), 0]); pts = o0 + 0.12 * hd + hr[:, None] * hd + vz[:, None] * [0, 0, 1]; tg = np.cos(el)[:, None] * hd + np.sin(el)[:, None] * [0, 0, 1]; up = np.cross(tg, sd); up = up * np.sign(up[:, 2:] + 1e-6)
        # rachis: a thin ridge
        w = (0.022 * (1 - 0.85 * t))[:, None]; V.append(np.stack([pts - sd * w, pts + up * w, pts + sd * w], 1).reshape(-1, 3)); F.append(quads(m, 3) + nv); T.append(np.full(3 * m, 0.95)); D.append(np.full(3 * m, float(dead))); nv += 3 * m
        # leaflets
        nl = 34 if dead else 62; tt = np.linspace(0.13, 0.995, nl)
        for sg in (-1, 1):
            q = tt + rg.normal(0, 0.004, nl); f = lambda c: np.stack([np.interp(q, t, c[:, j]) for j in range(3)], -1); p, g_, uu = f(pts), f(tg), f(up)      # noqa: E731
            lf = (0.50 * np.sin(np.pi * np.clip(0.16 + 0.80 * q, 0, 1)) ** 0.7 + 0.06) * rg.uniform(0.85, 1.1, nl); fw = np.radians(42 + 28 * q + rg.normal(0, 6, nl)); lift = np.radians(rg.normal(24, 9, nl)) * (0.3 if dead else 1)
            dr = np.sin(fw)[:, None] * g_ + np.cos(fw)[:, None] * (np.cos(lift)[:, None] * sg * sd + np.sin(lift)[:, None] * uu); wd = 0.017 * (g_ - (g_ * dr).sum(1, keepdims=True) * dr); wd /= np.linalg.norm(wd, axis=1, keepdims=True) / 0.017
            mid, tip = p + dr * lf[:, None] * 0.55, p + dr * lf[:, None] + np.array([0, 0, -1]) * (0.10 + 0.10 * dead) * lf[:, None]
            V.append(np.stack([p - wd * 0.6, p + wd * 0.6, mid - wd, mid + wd, tip - wd * 0.12, tip + wd * 0.12], 1).reshape(-1, 3)); i = np.arange(nl)[:, None] * 6 + nv; F.append(np.concatenate([i + [0, 1, 3, 2], i + [2, 3, 5, 4]])); T.append(np.repeat(rg.uniform(0.0, 0.75, nl) * (0.7 + 0.3 * u), 6)); D.append(np.full(6 * nl, float(dead))); nv += 6 * nl
    V, F, T, D = np.concatenate(V), np.concatenate(F), np.concatenate(T), np.concatenate(D); fd = D[F[:, 0]] > 0.5
    if "frond" not in _M:
        _M["frond"] = leaf_mat("frond", (0.055, 0.105, 0.030), (0.200, 0.235, 0.070)); _M["dryfrond"] = leaf_mat("dryfrond", (0.24, 0.150, 0.070), (0.42, 0.29, 0.15), 0.2); _M["trunk"] = wood_mat("trunk", (1.0, 0.76, 0.56), 0.7)
    return [mesh(f"trunk{seed}", trunk[0], trunk[1], {"tone": trunk[2], "dark": 0}, _M["trunk"]), mesh(f"crown{seed}", V, F[~fd], {"tone": T}, _M["frond"]), mesh(f"dry{seed}", V, F[fd], {"tone": T}, _M["dryfrond"])]


def palm(s, x, y, h=6.5, seed=0, layer="far", rz=0.0):
    """A date palm about `h` metres to the crown (three models, reused)."""
    k = seed % 3; hh = (5.6, 7.0, 8.2)[k]
    if ("palm", k) not in _M:
        _M["palm", k] = _palm(k, hh)
    for o in _M["palm", k]:
        c = o.copy(); q = h / hh; c.location = (x, y, s.gz(x, y)); c.scale = (q,) * 3; c.rotation_euler = (0, 0, rz + seed * 1.3); s.add(c, layer)


def jar(s, x, y, h=0.62, seed=0, layer="houses", tilt=(0, 0), z=None):
    """A plain clay water jar."""
    if "jar" not in _M:
        mat = bpy.data.materials.new("jar"); N, L = nodes(mat); b = N["Principled BSDF"]; b.inputs["Roughness"].default_value = 0.85
        L.new(mixc(N, L, 1.0, _box(N, L, "clay_plaster_diff.jpg", 1.3), ramp(N, L, _noise(N, L, 2.2, 5), [(0.3, (1.25, 0.62, 0.36)), (0.7, (1.95, 1.05, 0.64))]), "MULTIPLY"), b.inputs["Base Color"]); L.new(_bump(N, L, _noise(N, L, 12, 3, stretch=(1, 1, 8)), 0.25, 0.006), b.inputs["Normal"]); _M["jar"] = mat
    pr = [(0.0, 0), (0.10, 0), (0.13, 0.02), (0.19, 0.14), (0.235, 0.30), (0.23, 0.44), (0.17, 0.56), (0.105, 0.63), (0.088, 0.70), (0.098, 0.77), (0.125, 0.80), (0.118, 0.815), (0.085, 0.79), (0.075, 0.70), (0.07, 0.6)]
    fine = np.stack([np.interp(np.linspace(0, len(pr) - 1, 60), np.arange(len(pr)), [q[i] for q in pr]) for i in (0, 1)], -1); o = lathe(f"jar{seed}", fine, _M["jar"], seed=seed)
    o.scale = (h / 0.815,) * 3; o.location = (x, y, s.gz(x, y) if z is None else z); o.rotation_euler = (*tilt, seed * 1.9); return s.add(o, layer)


def low_wall(s, pts, h=0.95, t=0.36, layer="houses", seed=0, step=0.07):
    """A low mud wall round a field or a yard, through the points (x, y): rounded top, worn, uneven."""
    pts = np.array(pts, float); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(pts, axis=0), axis=1))]; n = int(d[-1] / step); u = np.linspace(0, d[-1], n); cx, cy = np.interp(u, d, pts[:, 0]), np.interp(u, d, pts[:, 1])
    dx, dy = np.gradient(cx), np.gradient(cy); k = np.hypot(dx, dy); nx, ny = -dy / k, dx / k; hh = h * (1 + 0.34 * (fbm(u * 0.5 + 3 * seed, u * 0 + 1.7, 4) - 0.5)) * np.clip(np.minimum(u, d[-1] - u) / 0.35, 0.25, 1)
    pr = np.array([(-0.62, -0.25), (-0.58, 0.0), (-0.54, 0.25), (-0.51, 0.5), (-0.48, 0.72), (-0.42, 0.88), (-0.28, 0.97), (0, 1.0), (0.28, 0.97), (0.42, 0.88), (0.48, 0.72), (0.51, 0.5), (0.54, 0.25), (0.58, 0.0), (0.62, -0.25)])
    V = np.zeros((len(pr), n, 3)); g = ground(cx, cy)
    for i, (o, zz) in enumerate(pr):
        w = t * (o + 0.13 * (fbm(u * 1.6 + 7 * i * 0.13, u * 0 + zz * 3, 3) - 0.5)); V[i] = np.c_[cx + nx * w, cy + ny * w, g + hh * zz + 0.02 * (fbm(u * 5, u * 0 + i, 2) - 0.5)]
    V = V.reshape(-1, 3); hz = np.repeat(pr[:, 1], n) * h
    return s.add(mesh(f"low{seed}", V, quads(len(pr), n), {"st": stain(np.tile(u, len(pr)), hz, seed), "hole": 0, "dark": 0}, clay_mat("clay1", (1.46, 1.26, 1.04))), layer)


def road_x(y):
    """The middle of the road that comes from the south-west and enters the street."""
    return -19.0 + 0.34 * (y + 30) + 1.6 * np.sin((y + 30) / 9.0)


def land(s, tint=(1.30, 1.18, 1.00), hills=(0.46, 0.44, 0.56), glow=0.6, grass=0.0, floor=None, road=True, haze=0.66, cut=None):
    """The ground to the horizon, the road, far hills."""
    f = floor or ground; u = np.linspace(-1, 1, 700); q = np.sign(u) * (52 * np.abs(u) + 2600 * np.abs(u) ** 9); X, Y = np.meshgrid(q - 6, q - 4, indexing="ij"); Y = Y if cut is None else np.maximum(Y, cut); at = {"st": 1.0 - 0.30 * np.clip((fbm(X * 0.11 + 5, Y * 0.13, 5) - 0.40) / 0.25, 0, 1) + 0.34 * (fbm(X * 0.9, Y * 0.9 + 11, 4) - 0.5)}
    if road:
        d = np.where(Y < -4.5, np.abs(X - road_x(Y)), 99); st = np.maximum(0, np.maximum(-24 - X, X - 3)) + np.maximum(0, np.abs(Y + 3.2) - 1.0); d = np.minimum(d, st) + 0.9 * (fbm(X * 0.5, Y * 0.5 + 40, 3) - 0.5); at["road"] = np.clip((1.9 - d) / 0.9, 0, 1)
        e = np.where(Y < -5.5, X - road_x(Y), 9.0); at["rut"] = 0.8 * (np.exp(-((np.abs(e) - 0.62) / 0.13) ** 2)) * np.clip(fbm(X * 0.8, Y * 0.5, 3) * 2 - 0.5, 0, 1)
    Z = f(X, Y) - (0.035 * at["rut"] if road else 0); g = lib3d.mesh_grid("land", X, Y, Z, at); g.data.materials.append(dirt_mat(road, grass, tint)); s.add(g, "back")
    mat = bpy.data.materials.new("hills"); N, L = nodes(mat); b = N["Principled BSDF"]; b.inputs["Base Color"].default_value = (*[c * 0.8 for c in hills], 1); b.inputs["Roughness"].default_value = 1
    e = N.new("ShaderNodeEmission"); e.inputs[0].default_value = (*hills, 1); e.inputs[1].default_value = glow; m = N.new("ShaderNodeMixShader"); m.inputs[0].default_value = haze; L.new(b.outputs[0], m.inputs[1]); L.new(e.outputs[0], m.inputs[2]); L.new(m.outputs[0], N["Material Output"].inputs[0])
    for k, (dist, hgt) in enumerate(((900, 42), (1500, 90))):
        a, r = np.linspace(-3.2, 3.2, 700), np.linspace(0, 1, 22); AA, RR = np.meshgrid(a, r, indexing="ij"); tp = hgt * (0.25 + 1.0 * fbm(AA * 4.5 + 31 * k + 6, AA * 0 + 2.2 * k + 1, 5)); R = dist * (1 + 0.16 * RR); H = tp * np.sin(np.pi * RR) * (0.86 + 0.28 * fbm(AA * 60, RR * 5 + k, 3)) - 2
        h = lib3d.mesh_grid(f"vhill{k}", np.sin(AA) * R, np.cos(AA) * R, H); h.data.materials.append(mat); s.add(h, "back")


def pebbles(s, n, box, seed=0, size=(0.05, 0.22), layer="back", keep=None):
    rg = np.random.default_rng(800 + seed)
    if "stones" not in _M:
        _M["stones"] = s.load("namaqualand_stones_01")
    for _ in range(n):
        x, y = rg.uniform(box[0], box[1]), rg.uniform(box[2], box[3])
        if keep and not keep(x, y):
            continue
        o = _M["stones"][rg.integers(len(_M["stones"]))]; s.put(o, x, y, rg.uniform(*size) / max(o["size"]), rg.uniform(0, 6.3), 0.02, layer=layer)


# ------------------------------------------------------------------ hours
def _moon(N, L, d, sky, moon, moon_r):
    mv = lib3d.Vector(moon).normalized(); dt = N.new("ShaderNodeVectorMath"); dt.operation = "DOT_PRODUCT"; L.new(d, dt.inputs[0]); dt.inputs[1].default_value = mv; ac = N.new("ShaderNodeMath"); ac.operation = "ARCCOSINE"; L.new(dt.outputs["Value"], ac.inputs[0]); r = math.radians(moon_r)
    hal = N.new("ShaderNodeMath"); hal.operation = "POWER"; L.new(_rng(N, L, ac.outputs[0], r, r * 9, 1.0, 0.0), hal.inputs[0]); hal.inputs[1].default_value = 2.6; sky = mixc(N, L, _rng(N, L, hal.outputs[0], 0, 1, 0, 0.55), sky, (0.34, 0.42, 0.62, 1), "ADD")
    sp = N.new("ShaderNodeTexNoise"); sp.inputs["Scale"].default_value = 62; sp.inputs["Detail"].default_value = 3; L.new(d, sp.inputs[0]); face = ramp(N, L, sp.outputs[0], [(0.40, (0.62, 0.62, 0.60)), (0.60, (1.0, 0.98, 0.90))]); sky = mixc(N, L, _rng(N, L, ac.outputs[0], r * 0.96, r, 1.0, 0.0), sky, face)
    return sky


def add_moon(moon, moon_r=1.0):
    """A plain round moon in the photo sky of an evening."""
    N, L = nodes(bpy.context.scene.world); bg = N["Background"]; src = bg.inputs[0].links[0].from_socket; nm = N.new("ShaderNodeVectorMath"); nm.operation = "NORMALIZE"
    L.new(N.new("ShaderNodeTexCoord").outputs["Generated"], nm.inputs[0]); L.new(_moon(N, L, nm.outputs[0], src, moon, moon_r), bg.inputs[0])


def night_sky(moon=(-0.26, 0.86, 0.44), moon_r=1.15, top="#0b1a44", low="#33406e", stars=1.0, seen=1.0, fill=1.0):
    """After s.light(): a plain night sky instead of the photo: deep blue, stars, and a plain round moon (never a crescent)."""
    N, L = nodes(bpy.context.scene.world); bg = N["Background"]; co = N.new("ShaderNodeTexCoord").outputs["Generated"]; nm = N.new("ShaderNodeVectorMath"); nm.operation = "NORMALIZE"; L.new(co, nm.inputs[0]); d = nm.outputs[0]
    z = N.new("ShaderNodeSeparateXYZ"); L.new(d, z.inputs[0]); sky = ramp(N, L, z.outputs[2], [(0.0, srgb(low)), (0.16, tuple(0.55 * a + 0.45 * b for a, b in zip(srgb(low), srgb(top)))), (0.62, srgb(top))])
    cl = N.new("ShaderNodeTexNoise"); mp = N.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (1.1, 1.1, 5.5); L.new(d, mp.inputs[0]); L.new(mp.outputs[0], cl.inputs[0]); cl.inputs["Scale"].default_value = 2.0; cl.inputs["Detail"].default_value = 7
    veil = _rng(N, L, cl.outputs[0], 0.50, 0.78, 0.0, 0.40); sky = mixc(N, L, veil, sky, tuple(1.55 * c for c in srgb(low)[:3]) + (1,))
    for sc, th, pw in ((150, 0.050, 0.9), (75, 0.040, 2.2), (34, 0.026, 5.0)):
        v = N.new("ShaderNodeTexVoronoi"); v.inputs["Scale"].default_value = sc; L.new(d, v.inputs["Vector"]); c = N.new("ShaderNodeSeparateColor"); L.new(v.outputs["Color"], c.inputs[0])
        a = _rng(N, L, v.outputs["Distance"], 0.0, th * 1.6, 1.0, 0.0); p = N.new("ShaderNodeMath"); p.operation = "POWER"; L.new(a, p.inputs[0]); p.inputs[1].default_value = 1.6
        k = _rng(N, L, c.outputs[0], 0.55, 1.0, 0.0, pw * stars); m = N.new("ShaderNodeMath"); m.operation = "MULTIPLY"; L.new(p.outputs[0], m.inputs[0]); L.new(k, m.inputs[1]); up = N.new("ShaderNodeMath"); up.operation = "MULTIPLY"; L.new(m.outputs[0], up.inputs[0]); L.new(_rng(N, L, z.outputs[2], 0.03, 0.30), up.inputs[1])
        sky = mixc(N, L, up.outputs[0], sky, (0.80, 0.88, 1.0, 1), "ADD")
    sky = _moon(N, L, d, sky, moon, moon_r)
    for l in list(bg.inputs[0].links):
        L.remove(l)
    L.new(sky, bg.inputs[0]); m = next(n for n in N if n.type == "MAP_RANGE" and n.inputs[0].links and n.inputs[0].links[0].from_node.type == "LIGHT_PATH"); m.inputs[3].default_value, m.inputs[4].default_value = fill, seen


def finer(density, samples, shots=()):
    """More pixels (with fewer samples each) for a plate into which the film zooms; `shots`: only when one of them is rendered by
    this call (render3d.py plate <set> <shot>). Call it after haze()."""
    import sys
    if not shots or any(q in sys.argv for q in shots):
        lib3d.DENSITY, lib3d.SAMPLES = density, samples


def fold(s, plan):
    """Fewer layers for a shot that does not need them all (each layer is one more render): {shot: {layer: into}}. Only when the
    call renders that single shot (render3d.py plate <set> <shot>)."""
    import sys
    now = [q for q in sys.argv if q in s.m.SHOTS]
    if len(now) == 1 and "plate" in sys.argv:
        for a, b in plan.get(now[0], {}).items():
            if a in s.layers:
                s.layers.setdefault(b, []).extend(s.layers.pop(a))


def haze(col, dist, most=0.8, start=6.0):
    """Air between the camera and things: every material fades to `col` with distance (camera rays only). Call it last."""
    c = bpy.context.scene.cycles; c.diffuse_bounces, c.glossy_bounces, c.transmission_bounces = 2, 2, 2; c.adaptive_threshold = 0.03; lib3d.SAMPLES = 18      # enough for these open places
    for mat in bpy.data.materials:
        if not mat.use_nodes or mat.name.startswith(("lamplight", "hills")):
            continue
        N, L = nodes(mat); out = next((n for n in N if n.type == "OUTPUT_MATERIAL"), None)
        if not out or not out.inputs[0].links:
            continue
        src = out.inputs[0].links[0].from_socket; cd = N.new("ShaderNodeCameraData"); e = N.new("ShaderNodeMath"); e.operation = "POWER"; e.inputs[0].default_value = math.exp(-1 / dist); sub = N.new("ShaderNodeMath"); sub.operation = "SUBTRACT"; L.new(cd.outputs["View Distance"], sub.inputs[0]); sub.inputs[1].default_value = start; mx = N.new("ShaderNodeMath"); mx.operation = "MAXIMUM"; L.new(sub.outputs[0], mx.inputs[0]); mx.inputs[1].default_value = 0; L.new(mx.outputs[0], e.inputs[1])
        f = _rng(N, L, e.outputs[0], 1.0, 0.0, 0.0, most); lp = N.new("ShaderNodeLightPath"); k = N.new("ShaderNodeMath"); k.operation = "MULTIPLY"; L.new(f, k.inputs[0]); L.new(lp.outputs["Is Camera Ray"], k.inputs[1])
        em = N.new("ShaderNodeEmission"); em.inputs[0].default_value = (*col, 1); m = N.new("ShaderNodeMixShader"); L.new(k.outputs[0], m.inputs[0]); L.new(src, m.inputs[1]); L.new(em.outputs[0], m.inputs[2]); L.new(m.outputs[0], out.inputs[0])


HOURS = {   # light options, hills colour, haze (colour, distance, most), lamp power in the windows
    "gold": dict(light=dict(hdr="evening_road_01_puresky", turn=60, seen=1.0, fill=0.40, sun=9.0, sun_col=(1.0, 0.70, 0.44), sun_dir=(0.74, 0.60, -0.30), exposure=0.0), hills=(0.62, 0.46, 0.46), haze=((0.90, 0.64, 0.44), 150, 0.55), lamp=0.0),
    "dusk": dict(light=dict(hdr="qwantani_dusk_2_puresky", turn=100, seen=0.9, fill=0.75, sun=0.9, sun_col=(1.0, 0.50, 0.34), sun_dir=(0.80, 0.55, -0.22), exposure=0.1), hills=(0.36, 0.28, 0.46), haze=((0.48, 0.34, 0.46), 110, 0.6), lamp=5.0),
    "night": dict(light=dict(sun=1.5, sun_col=(0.34, 0.58, 1.0), sun_dir=(0.45, 0.62, -0.62), exposure=0.85), night=dict(fill=1.7, seen=0.80), hills=(0.055, 0.075, 0.16), haze=((0.050, 0.075, 0.17), 80, 0.7), lamp=7.0),
    "morning": dict(light=dict(hdr="kloofendal_48d_partly_cloudy_puresky", turn=200, seen=1.0, fill=0.45, sun=6.4, sun_col=(1.0, 0.84, 0.62), sun_dir=(-0.72, 0.52, -0.52), exposure=0.15), hills=(0.52, 0.56, 0.70), haze=((0.80, 0.80, 0.82), 150, 0.55), lamp=0.0),
    "afternoon": dict(light=dict(hdr="kloofendal_48d_partly_cloudy_puresky", turn=20, seen=1.0, fill=0.45, sun=6.2, sun_col=(1.0, 0.76, 0.50), sun_dir=(0.76, 0.50, -0.42), exposure=0.15), hills=(0.58, 0.54, 0.62), haze=((0.88, 0.76, 0.66), 150, 0.55), lamp=0.0),
}


def hour(s, name, **over):
    """Set the light of an hour (after the objects are built, before nothing else)."""
    h = HOURS[name]; s.light(**{**h["light"], **over})
    if "night" in h:
        night_sky(**h["night"])
    haze(h["haze"][0], h["haze"][1], h["haze"][2])


# ------------------------------------------------------------------ the village
def village(s, lamp=0.0, lean=0.0, shut=(1, 2, 3), wall_layer="wall", door_layers=False, grass_front=True, hills=(0.5, 0.45, 0.5), rubb=True, tint=(1.30, 1.18, 1.00), glow=0.6, cut=None, buried=False, field=False):
    """Everything: the three houses with doors, the wall, the houses behind, palms, the road. `shut`: the doors that are closed."""
    land(s, tint, hills, glow, cut=cut); dk = lambda n: "both" if door_layers else "shut" if n in shut else "open"; dl = lambda n: f"door{n}" if door_layers else None      # noqa: E731
    house(s, -8.0, 3.4, 7.2, 5.6, 3.45, 0.0, [(0, 0.8, 1.16, 2.06, dk(3))], [(0, -1.75, 1.75, 0.62, 0.66, lamp), (0, 2.45, 1.75, 0.62, 0.66, lamp), (1, -0.6, 1.9, 0.5, 0.55, 0.0)], seed=3, door_layer=dl(3), beams=2.95)
    house(s, -14.6, 4.6, 5.0, 6.0, 4.35, -0.03, [(0, 1.2, 1.10, 2.05, dk(2))], [(0, -0.9, 1.7, 0.6, 0.66, lamp * 0.9), (0, 0.9, 3.05, 0.44, 0.48, 0.0)], seed=2, door_layer=dl(2), beams=3.9, tint=(1.48, 1.28, 1.06), worn=0.6)
    house(s, -21.4, 3.2, 6.8, 5.8, 3.30, 0.04, [(0, 0.8, 1.20, 2.10, dk(1))], [(0, -1.5, 1.7, 0.64, 0.66, lamp), (3, 0.3, 1.7, 0.55, 0.6, 0.0)], seed=1, door_layer=dl(1), beams=2.8, tint=(1.74, 1.54, 1.30))
    pv = wall(s, 0, 0, lean, wall_layer, buried=buried)
    # behind them: the rest of the village, lower or further, never higher than the wall seen from the street
    far = [(-3.6, 13.5, 6.0, 5.0, 3.0, 0.08), (3.8, 16.5, 5.2, 5.0, 2.7, -0.10), (10.5, 15.0, 5.6, 5.0, 3.1, 0.05), (-11.0, 15.5, 6.0, 5.0, 3.8, 0.0), (-19.0, 16.0, 7.0, 5.0, 3.6, 0.1), (17.5, 12.0, 5.0, 5.0, 2.9, -0.35), (8.0, 25.0, 7.0, 5.0, 3.4, 0.0), (-6.0, 27.0, 7.0, 5.0, 3.6, 0.1), (24.0, 20.0, 6.0, 6.0, 3.2, -0.4), (-28.5, 9.0, 5.5, 6.0, 3.0, 0.35),
           (0.5, 27.0, 6.0, 5.0, 3.2, 0.0), (15.5, 27.0, 6.0, 5.5, 3.7, -0.15), (-14.0, 25.5, 6.0, 5.0, 3.3, 0.05), (-22.5, 25.0, 6.5, 5.0, 3.9, 0.15), (-3.0, 37.0, 7.0, 5.0, 3.5, 0.0), (6.5, 36.0, 6.0, 5.0, 4.0, 0.05), (16.0, 38.0, 7.0, 5.0, 3.4, -0.1), (-12.5, 36.0, 6.5, 5.0, 3.7, 0.1), (27.0, 31.0, 6.0, 5.0, 3.5, -0.3), (2.0, 47.0, 8.0, 5.0, 3.8, 0.0), (13.0, 49.0, 7.0, 5.0, 3.5, 0.0), (-9.0, 48.0, 7.0, 5.0, 4.0, 0.0), (24.0, 44.0, 7.0, 5.0, 3.8, -0.2), (-20.0, 44.0, 7.0, 5.0, 3.6, 0.1)]
    for k, (x, y, w, d, h, rz) in enumerate(far):
        house(s, x, y, w, d, h, rz, [(0, 0.9, 1.0, 1.95, "shut")] if k in (0, 1, 2, 5) else [], [(0, -1.2, 1.6, 0.5, 0.55, lamp * (0.8 if k in (0, 2, 3, 5, 7) else 0)), (0, 1.9 if k > 2 else -2.1, 1.6, 0.45, 0.5, 0)], "far", 10 + k, 0.09 if k < 10 else 0.15, ((1.60, 1.40, 1.18), (1.42, 1.24, 1.04), (1.74, 1.54, 1.32))[k % 3], 0.5, h - 0.5)
    for k, (x, y, h) in enumerate(((-1.8, 21.0, 7.6), (6.6, 20.5, 6.4), (13.6, 21.0, 8.4), (14.8, 9.0, 6.6), (-16.8, 11.8, 7.8), (-25.6, 8.0, 7.2), (-27.4, 5.2, 6.0), (20.5, 6.0, 7.6), (-8.2, 21.5, 8.6), (3.0, 31.0, 8.0), (27.0, 14.0, 7.0), (-33.0, 1.0, 7.4), (-35.0, -3.5, 6.2), (10.8, 31.5, 8.2), (-6.0, 32.0, 7.0), (20.0, 33.0, 7.6), (-16.5, 31.0, 8.0), (7.5, 42.0, 8.4), (-2.5, 42.5, 7.4))):
        palm(s, x, y, h, k)
    if field:                                                                                              # outside: a low field wall along the road, more palms
        low_wall(s, [(-24.5, -33.0), (-21.8, -25.0), (-19.6, -17.0), (-18.6, -10.0), (-20.4, -7.6), (-29.0, -7.2)], 0.92, seed=4)
        for k, (x, y, h) in enumerate(((-24.6, -17.0, 7.4), (-23.4, -12.2, 6.3), (-28.2, -13.5, 8.2), (-31.5, -20.5, 7.0), (-27.0, -23.5, 7.6), (-34.5, -11.0, 6.4), (-36.5, -27.0, 8.0), (-22.6, -29.5, 7.0))):
            palm(s, x, y, h, k + 1)
        tufts(s, [(-20.6, -22.6), (-18.8, -14.6), (-18.2, -11.2), (-22.4, -27.5), (-10.8, -17.2), (-9.4, -20.8)], 5, (10, 18), 0.5, (0.25, 0.6))
    # the empty lot: a low broken yard wall, stones, weeds
    low_wall(s, [(9.4, -1.2), (9.0, 2.6), (8.6, 6.4), (5.2, 7.2)], 0.9, seed=1); low_wall(s, [(4.0, 7.6), (0.8, 7.9)], 0.7, seed=2)
    jar(s, -8.55, 0.28, 0.66, 1); jar(s, -9.05, 0.36, 0.50, 2); jar(s, -21.9, -0.02, 0.70, 3); jar(s, -14.9, 1.22, 0.56, 4)
    if rubb:
        rubble(s, 0.6, -0.95, 4.6, 0.55, 60, 1); rubble(s, 3.3, 0.2, 1.3, 2.4, 55, 2); rubble(s, 5.6, 2.2, 5.0, 3.6, 40, 3)
    pebbles(s, 210, (-30, 14, -26, 4), 1, keep=lambda x, y: not (y > 0 and x < 3) and (cut is None or y > cut)); pebbles(s, 90, (-6, 10, -10, -0.6), 2, (0.03, 0.10), keep=lambda x, y: cut is None)
    if grass_front:
        tufts(s, [(-1.9, -0.75), (1.7, -0.80), (3.0, -0.2), (3.4, 1.6), (6.6, 0.6), (8.4, -0.6), (7.6, 3.4), (-4.1, 0.15), (-11.6, 0.35), (-17.4, 0.6), (-25.3, 0.0), (5.0, 4.4), (10.6, -2.8), (12.6, 1.4)], 1, (7, 14), 0.42, (0.22, 0.52))
        tufts(s, [(-24.6, -9.5), (-13.5, -10.0), (-9.0, -15.5), (-22.5, -19), (-12.0, -22), (-26.0, -27), (-17.0, -13.6), (4.5, -10.5), (9.0, -7.0)], 2, (10, 20), 0.8, (0.3, 0.7))
    return pv


def build(s):
    village(s, hills=HOURS["gold"]["hills"]); hour(s, "gold")
