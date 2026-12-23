"""The wall in the cut-away ground (18:82 «وكان تحته كنز لهما»): the street in front of the wall is cut, so that the footing, the
earth and the closed chest under the wall are seen. Morning; village_cut_pm / _night: the same camera at other hours, for the days
and nights that pass over the wall. Only places and objects. No person."""
import math

import numpy as np

import lib3d
import village3d as v
from lib3d import attr, bpy, fbm, mixc, nodes, ramp, recolor
from village3d import ground  # noqa: F401

CUT = -0.60                                     # the ground in front of this y is taken away
CHEST = (0.0, -0.26, -2.53)                     # middle of the chest's foot
GRID = (-40, -40)
SHOTS = {
    "u1": ((0.0, -17.6, 0.95), (0.0, 0.0, -1.20), 46, (1.16, 1.34)),
    "c1": ((-0.85, -3.90, -1.60), (0.05, -0.2, -2.22), 46, (1.34, 1.24)),
}


def soil_mat():
    mat = bpy.data.materials.new("soil"); N, L = nodes(mat); b = N["Principled BSDF"]; b.inputs["Roughness"].default_value = 0.98; b.inputs["Specular IOR Level"].default_value = 0.1
    a = v._box(N, L, "dirt_floor_diff.jpg", 0.42); c = v._box(N, L, "excavated_soil_wall_diff.jpg", 0.30); col = mixc(N, L, 0.45, a, c)
    col = mixc(N, L, 1.0, col, ramp(N, L, attr(N, "deep"), [(0.0, (0.62, 0.56, 0.48)), (0.06, (0.86, 0.78, 0.66)), (0.20, (1.42, 1.26, 1.04)), (0.40, (1.10, 0.96, 0.80)), (0.62, (1.18, 0.98, 0.78)), (1.0, (0.55, 0.46, 0.40))]), "MULTIPLY")
    st = N.new("ShaderNodeVectorMath"); st.operation = "SCALE"; L.new(col, st.inputs[0]); L.new(attr(N, "st"), st.inputs["Scale"]); L.new(st.outputs[0], b.inputs["Base Color"])
    L.new(v._bump(N, L, v._box(N, L, "dirt_floor_disp.jpg", 0.42, True), 1.0, 0.06), b.inputs["Normal"])
    return mat


def niche(x, z):
    """0..1: the hollow in the earth where the chest lies."""
    r = np.sqrt((x / 0.92) ** 2 + ((z + 2.10) / np.where(z < -2.10, 0.43, 0.56)) ** 2) + 0.22 * (fbm(x * 2.2 + 4, z * 2.2 + 9, 3) - 0.5)
    return np.clip((1.04 - r) / 0.20, 0, 1)


def soil(s):
    x, z = np.linspace(-11, 11, 760), np.r_[np.linspace(-14.0, -4.2, 90)[:-1], np.linspace(-4.2, 0, 230)]; X, Z = np.meshgrid(x, z, indexing="ij"); top = ground(x, np.full_like(x, CUT)); Zw = np.where(Z > -1, Z + (top[:, None]) * (1 + Z), Z)
    n = niche(X, Z); n = n * n * (3 - 2 * n); d = 0.16 * (fbm(X * 0.7, Z * 1.1 + 5, 5) - 0.5) + 0.05 * (fbm(X * 4, Z * 5 + 3, 3) - 0.5); Y = CUT + 0.02 + d * np.clip(-Z / 0.25, 0.1, 1) - 0.14 * np.clip(-Z / 3.0, 0, 1.4) + 1.02 * n
    deep = np.clip(-Z / 5.0 + 0.10 * (fbm(X * 0.35 + 2, Z * 0.9, 4) - 0.5), 0, 1); st = (1 + 0.5 * (fbm(X * 1.3, Z * 5.5, 4) - 0.5)) * (1 - 0.35 * n)
    s.add(v.mesh("cut", np.stack([X, Y, Zw], -1).reshape(-1, 3), v.quads(*X.shape)[:, ::-1], {"deep": deep.ravel(), "st": st.ravel()}, soil_mat()), "back")
    # stones in the earth, thin roots under the edge
    rg = np.random.default_rng(91); C, S, R, T = [], [], [], []
    while len(C) < 120:
        px, pz = rg.uniform(-6, 6), -0.3 - 5.2 * rg.random() ** 1.2; k = 0.02 + 0.11 * rg.random() ** 2.6
        if niche(np.array([px]), np.array([pz]))[0] > 0 or (abs(px) < 2.7 and pz > -1.35) or math.hypot(px / 1.4, (pz + 2.1) / 0.95) < 1:
            continue
        C.append((px, CUT - 0.14 * min(1.4, -pz / 3) + 0.03, pz)); S.append(np.array([k * rg.uniform(0.9, 1.6), k, k * rg.uniform(0.6, 1.0)])); R.append(rg.normal(0, 0.4, 3)); T.append(rg.random())
    S = np.array(S)
    for lo, hi in ((0, 0.04), (0.04, 0.08), (0.08, 1)):
        q = (S.min(1) >= lo) & (S.min(1) < hi)
        if q.any():
            s.add(v.blocks("instone", np.array(C)[q], S[q], np.array(R)[q], v.stone_mat(), r=float(S[q].min()) * 0.85, rough=0.010 + lo * 0.2, tone=np.array(T)[q]), "back")
    V, F, nv = [], [], 0
    for _ in range(46):
        px = rg.uniform(-6, 6); ln = rg.uniform(0.25, 0.95) * (0.6 if abs(px) < 2.4 else 1); m = 14; t = np.linspace(0, 1, m); qx = px + np.cumsum(rg.normal(0, 0.022, m)) + rg.normal(0, 0.15) * t; qz = -0.02 - ln * t + ground(np.array([px]), np.array([CUT]))[0]; qy = CUT - 0.045 - 0.05 * np.sin(t * 5 + px); r = 0.010 * (1 - 0.8 * t) * rg.uniform(0.5, 1.3); a = np.linspace(0, 2 * np.pi, 5, endpoint=False)
        V.append(np.stack([qx[:, None] + r[:, None] * np.cos(a), qy[:, None] + r[:, None] * np.sin(a), np.broadcast_to(qz[:, None], (m, 5))], -1).reshape(-1, 3)); F.append(v.quads(m, 5, True) + nv); nv += 5 * m
    s.add(v.mesh("roots", np.concatenate(V), np.concatenate(F), {"tone": 0.35, "dark": 0}, v.wood_mat("root", (0.80, 0.58, 0.42), 2.0)), "back")


def chest(s, x, y, z, w=1.02, d=0.58, h=0.60, layer="back"):
    """A plain closed chest: planks, a flat lid, bronze bands and nails."""
    wood = v.wood_mat("chest", (1.05, 0.62, 0.36), 1.5, (0, math.pi / 2, 0)); C, S, R, T = [], [], [], []; rg = np.random.default_rng(23); hb = h - 0.13
    for k in range(3):
        for sy in (-1, 1):
            C.append((x, y + sy * (d / 2 - 0.02), z + hb * (k + 0.5) / 3)); S.append((w / 2, 0.02, hb / 6 - 0.003)); T.append(rg.random())
        for sx in (-1, 1):
            C.append((x + sx * (w / 2 - 0.02), y, z + hb * (k + 0.5) / 3)); S.append((0.021, d / 2 - 0.01, hb / 6 - 0.003)); T.append(rg.random())
    for k in range(3):
        C.append((x, y + (k - 1) * d / 3, z + h - 0.055)); S.append((w / 2 + 0.03, d / 6 + (0.012 if k != 1 else -0.002), 0.052)); T.append(rg.random())
    s.add(v.blocks("chest", C, S, np.zeros((len(C), 3)), wood, r=0.010, rough=0.004, tone=T), layer)
    s.add(v.blocks("inside", [(x, y, z + h / 2 - 0.03)], [(w / 2 - 0.03, d / 2 - 0.03, h / 2 - 0.05)], [(0, 0, 0)], wood, r=0.01, rough=0, tone=[0], dark=[1]), layer)
    if "bronze" not in v._M:
        mat = bpy.data.materials.new("bronze"); N, L = nodes(mat); b = N["Principled BSDF"]; b.inputs["Metallic"].default_value = 1.0; b.inputs["Roughness"].default_value = 0.38; L.new(ramp(N, L, v._noise(N, L, 9, 4), [(0.35, (0.34, 0.18, 0.055)), (0.65, (0.88, 0.56, 0.20))]), b.inputs["Base Color"]); L.new(v._bump(N, L, v._noise(N, L, 30, 3), 0.25, 0.004), b.inputs["Normal"]); v._M["bronze"] = mat
    B, H = [], []
    for u in (-0.36, 0.0, 0.36):
        B.append((x + u * w, y - d / 2 - 0.004, z + hb / 2)); H.append((0.030, 0.008, hb / 2 + 0.004)); B.append((x + u * w, y - d / 2 - 0.018, z + h - 0.055)); H.append((0.030, 0.010, 0.056)); B.append((x + u * w, y, z + h + 0.001)); H.append((0.030, d / 2 + 0.02, 0.007))
        for zz in (0.06, 0.16, 0.27, 0.38):
            B.append((x + u * w, y - d / 2 - 0.013, z + zz)); H.append((0.010, 0.007, 0.010))
    for sx in (-1, 1):
        for zz in (0.05, hb - 0.05):
            B.append((x + sx * (w / 2 - 0.035), y - d / 2 - 0.004, z + zz)); H.append((0.045, 0.008, 0.045))
    B.append((x, y - d / 2 - 0.020, z + hb - 0.045)); H.append((0.060, 0.012, 0.055))
    s.add(v.blocks("bands", B, H, np.zeros((len(B), 3)), v._M["bronze"], r=0.006, rough=0.002, n=5), layer)


def cut(s, lamp, name):
    s.m.GRID = GRID; v.village(s, lamp, hills=v.HOURS[name]["hills"], rubb=False, grass_front=False, cut=CUT, buried=True); soil(s); chest(s, *CHEST)
    v.tufts(s, [(-2.9, -0.40), (-2.45, -0.45), (1.0, -0.52), (2.6, -0.42), (3.5, -0.35), (-4.0, -0.40), (5.0, -0.3)], 7, (5, 9), 0.16, (0.14, 0.34))
    s.lamp((0.0, -1.35, -1.55), 30, (1.0, 0.70, 0.40), 0.30); s.lamp((0.55, -0.62, -1.72), 5, (1.0, 0.72, 0.40), 0.10)       # so that the chest can be read in the dark earth
    v.hour(s, name)


def build(s):
    cut(s, 0.0, "morning")
