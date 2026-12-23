"""The shore where the two seas meet: sand spit, the rock of the junction, grass, stones, far hills (18:60-65, 82).

A set module for render3d.py (toolkit: lib3d.py). Only places and objects: no person, no figure.
"""
import math

import numpy as np

from lib3d import attr, fbm, mesh_grid, mixc, nodes, ramp, recolor, tex
import lib3d

rng = np.random.default_rng(65); rng.random((256, 256))      # the same stones and grass as the first plates
SEA = True
TIP = 31.0                                     # the spit ends here (metres, +y = out to sea)

# camera position, target, vertical field of view of the FINAL frame, how much wider the plate is (x, y)
SHOTS = {
    "s1": ((-5.0, -20.0, 12.5), (2.2, 23.0, 5.6), 58, (1.22, 1.16)),
    "s2": ((-8.5, 3.0, 3.2), (0.6, 18.0, 0.9), 58, (1.70, 1.14)),
    "s3": ((-2.4, 6.2, 3.1), (1.0, 17.0, 0.5), 56, (1.26, 1.16)),
    "s4": ((-0.6, 8.8, 3.1), (4.4, 18.0, 0.9), 52, (1.26, 1.16)),
}
# where the light figures stand, per shot: (metres from the camera, metres to its right)  [renderer: mk_p2_3d.js]
MARKS = {"s1": [(27, 0.3), (25.5, -1.6), (37, 3.0)], "s2": [(9.0, -1.5), (9.0, -3.6), (15.0, 1.4)],
         "s3": [(6.4, -0.80), (9.6, -2.1), (6.4, 0.90)], "s4": [(3.4, -1.0), (6.6, 0.35)]}
def inside(x, y):
    """Signed distance-like value: metres inside the spit (+) or out in the water (-)."""
    k = np.clip((y + 60) / (TIP + 60), 0, 1.6)
    w = 40 * (1 - k ** 1.35)
    d = w - np.abs(x - 1.0 * np.sin(y / 11.0))
    d = np.where(y > TIP, -np.hypot(np.abs(x), y - TIP) - 0.0, d)
    return d + 2.4 * (fbm(x * 0.16 + 5, y * 0.16) - 0.5) + 0.7 * (fbm(x * 0.7, y * 0.7 + 3) - 0.5)


def ground(x, y):
    d = inside(x, y)
    h = np.where(d > 0, 1.55 * np.tanh(d / 13.0), d * 0.10)
    dune = np.clip((d - 3) / 9, 0, 1)
    h = h + dune * (0.85 * (fbm(x * 0.11 + 40, y * 0.09 + 11, 3) - 0.45) + 0.10 * (fbm(x * 0.9, y * 0.9) - 0.5))
    return h


# ------------------------------------------------------------------ materials
def sand_mat():
    mat = lib3d.bpy.data.materials.new("sand"); N, L = nodes(mat); b = N["Principled BSDF"]
    co = N.new("ShaderNodeTexCoord").outputs["Object"]

    def layer(scale, rot):
        mp = N.new("ShaderNodeMapping"); L.new(co, mp.inputs[0]); mp.inputs["Scale"].default_value = (scale,) * 3
        mp.inputs["Rotation"].default_value = (0, 0, rot)
        d, n = tex(N, lib3d.ASSETS / "coast_sand_01_diff.jpg"), tex(N, lib3d.ASSETS / "coast_sand_01_nor.jpg", True)
        L.new(mp.outputs[0], d.inputs[0]); L.new(mp.outputs[0], n.inputs[0])
        return d.outputs[0], n.outputs[0]
    (d1, n1), (d2, n2) = layer(0.22, 0.3), layer(0.071, 1.4)
    big = N.new("ShaderNodeTexNoise"); big.inputs["Scale"].default_value = 0.12; L.new(co, big.inputs[0])
    col = mixc(N, L, 0.5, d1, d2)
    col = mixc(N, L, 1.0, col, (2.05, 1.62, 1.12, 1), "MULTIPLY")             # warm golden sand
    col = mixc(N, L, 0.42, col, ramp(N, L, big.outputs[0], [(0.35, (0.62, 0.40, 0.20)), (0.65, (0.92, 0.70, 0.42))]))
    wet = attr(N, "wet")
    col = mixc(N, L, wet, col, mixc(N, L, 1.0, col, (0.46, 0.42, 0.40, 1), "MULTIPLY"))
    L.new(col, b.inputs["Base Color"])
    ro = N.new("ShaderNodeMapRange"); L.new(wet, ro.inputs[0]); ro.inputs[3].default_value, ro.inputs[4].default_value = 0.95, 0.28
    L.new(ro.outputs[0], b.inputs["Roughness"])
    nm = N.new("ShaderNodeNormalMap"); nm.inputs[0].default_value = 0.9; L.new(mixc(N, L, 0.5, n1, n2), nm.inputs[1])
    rip = N.new("ShaderNodeTexWave"); rip.inputs["Scale"].default_value = 0.9; rip.inputs["Distortion"].default_value = 5.0
    rip.inputs["Detail"].default_value = 2; L.new(co, rip.inputs[0])
    bp = N.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = 0.16; bp.inputs["Distance"].default_value = 0.12
    L.new(rip.outputs[1], bp.inputs["Height"]); L.new(nm.outputs[0], bp.inputs["Normal"]); L.new(bp.outputs[0], b.inputs["Normal"])
    return mat


def sea_mat():
    mat = lib3d.bpy.data.materials.new("sea"); N, L = nodes(mat); b = N["Principled BSDF"]
    co = N.new("ShaderNodeTexCoord").outputs["Object"]
    side, depth, foam = attr(N, "side"), attr(N, "depth"), attr(N, "foam")
    left = ramp(N, L, depth, [(0.0, (0.20, 0.42, 0.50)), (0.22, (0.030, 0.16, 0.34)), (1.0, (0.010, 0.055, 0.19))])
    right = ramp(N, L, depth, [(0.0, (0.30, 0.62, 0.55)), (0.25, (0.030, 0.42, 0.42)), (1.0, (0.010, 0.24, 0.28))])
    col = mixc(N, L, side, left, right)
    col = mixc(N, L, foam, col, (0.93, 0.96, 0.97, 1))
    L.new(col, b.inputs["Base Color"])
    b.inputs["IOR"].default_value = 1.33
    r = N.new("ShaderNodeMapRange"); L.new(foam, r.inputs[0]); r.inputs[3].default_value, r.inputs[4].default_value = 0.10, 0.8
    L.new(r.outputs[0], b.inputs["Roughness"])
    prev = None
    for sc, st, di in ((0.16, 0.55, 0.9), (0.65, 0.45, 0.22), (2.6, 0.35, 0.05)):
        n = N.new("ShaderNodeTexNoise"); n.inputs["Detail"].default_value = 4; n.inputs["Scale"].default_value = sc
        mp = N.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (0.45, 1.0, 1.0); L.new(co, mp.inputs[0]); L.new(mp.outputs[0], n.inputs[0])
        bp = N.new("ShaderNodeBump"); bp.inputs["Strength"].default_value, bp.inputs["Distance"].default_value = st, di
        L.new(n.outputs[0], bp.inputs["Height"])
        if prev:
            L.new(prev, bp.inputs["Normal"])
        prev = bp.outputs[0]
    L.new(prev, b.inputs["Normal"])
    return mat


def hill_mat():
    mat = lib3d.bpy.data.materials.new("hill"); N, L = nodes(mat); b = N["Principled BSDF"]
    b.inputs["Base Color"].default_value = (0.42, 0.36, 0.42, 1); b.inputs["Roughness"].default_value = 1
    e = N.new("ShaderNodeEmission"); e.inputs[0].default_value = (0.40, 0.50, 0.68, 1); e.inputs[1].default_value = 0.75
    m = N.new("ShaderNodeMixShader"); m.inputs[0].default_value = 0.62
    L.new(b.outputs[0], m.inputs[1]); L.new(e.outputs[0], m.inputs[2]); L.new(m.outputs[0], N["Material Output"].inputs[0])
    return mat


# ------------------------------------------------------------------ the set
def build(s, shots=None, **light):
    """`shots`: the cameras of a variant module (grass keeps away from them); `light`: lib3d.Set.light options."""
    cams = list(SHOTS.values()) + list((shots or {}).values())
    # ground
    xs, ys = np.linspace(-62, 62, 560), np.linspace(-70, 46, 560)
    X, Y = np.meshgrid(xs, ys, indexing="ij"); Z = ground(X, Y)
    g = mesh_grid("ground", X, Y, Z, {"wet": np.clip((0.30 - Z) / 0.24, 0, 1)}); g.data.materials.append(sand_mat())
    # sea: dense near the shore, stretched to the horizon
    u = np.linspace(-1, 1, 620); q = np.sign(u) * (75 * np.abs(u) + 5000 * np.abs(u) ** 9)
    X, Y = np.meshgrid(q, q + 20, indexing="ij"); d = -ground(np.clip(X, -200, 200), np.clip(Y, -200, 200))
    seam = 2.6 * np.sin(Y / 13.0) + 5 * (fbm(X * 0.05, Y * 0.05 + 60, 3) - 0.5)
    side = 1 / (1 + np.exp(-(X - seam) / 0.9))
    n1, n2 = fbm(X * 0.9, Y * 0.9, 4), fbm(X * 0.35 + 9, Y * 0.35, 3)
    shore = np.clip(1 - np.abs(d - 0.045 - 0.05 * n2) / 0.05, 0, 1) + 0.75 * np.clip(1 - np.abs(d - 0.24 - 0.14 * n2) / 0.05, 0, 1) * (n1 > 0.46)
    line = np.exp(-((X - seam) / (0.32 + 0.010 * np.clip(Y - TIP, 0, 400))) ** 2) * (n1 > 0.40) * (Y > TIP - 2) * np.exp(-np.clip(Y - TIP, 0, 1e4) / 170)
    w = mesh_grid("sea", X, Y, np.zeros_like(X), {"side": side, "depth": np.clip(d / 2.6, 0, 1) ** 0.8, "foam": np.clip(shore * (d < 2) + 0.8 * line, 0, 1)})
    w.data.materials.append(sea_mat())
    # distant hills on both horizons
    hm = hill_mat(); hills = []
    for k, (dist, hgt) in enumerate(((1500, 95), (2300, 175))):
        a = np.linspace(-1.5, 1.5, 420); r = np.linspace(0, 1, 26); AA, RR = np.meshgrid(a, r, indexing="ij")
        top = hgt * (0.25 + 1.1 * fbm(AA * 5.5 + 31 * k, AA * 0 + 2.2 * k, 5)) * (0.22 + 0.78 * np.clip(np.abs(AA + 0.10) / 0.55, 0, 1))
        R = dist * (1 + 0.16 * RR); H = top * np.sin(np.pi * np.clip(RR, 0, 1)) * (0.86 + 0.28 * fbm(AA * 60, RR * 5 + k, 3)) - 2
        h = mesh_grid(f"hill{k}", np.sin(AA) * R, np.cos(AA) * R, H); h.data.materials.append(hm); hills.append(h)
    # the rock of the junction, stones, grass
    rock = s.load("namaqualand_boulder_04")[0]; k = 5.6 / rock["size"][2]
    s.put(rock, 4.6, 19.5, k, 2.2, 0.5, layer="rock")
    b5 = s.load("namaqualand_boulder_05")[0]
    for x, y, h, rz in ((7.6, 15.6, 1.35, 0.4), (1.7, 23.0, 0.95, 2.0), (8.6, 21.5, 1.7, 4.2)):
        s.put(b5, x, y, h / b5["size"][2], rz, h * 0.22, layer="rock")
    stones = s.load("namaqualand_stones_01"); grass = s.load("grass_medium_01")
    recolor(grass, 0.62, (0.60, 0.50, 0.16, 1), 1.15)      # a drier, golden-green beach grass
    recolor([rock], 0.45, (0.42, 0.31, 0.22, 1), 1.0)      # sandstone, less orange than the scan
    n = 0
    while n < 150:
        x, y = rng.uniform(-30, 30), rng.uniform(-28, 29)
        if inside(np.array([x]), np.array([y]))[0] < 1.0:
            continue
        o = stones[rng.integers(len(stones))]; k = rng.uniform(0.10, 0.34) / max(o["size"]); n += 1
        s.put(o, x, y, k, rng.uniform(0, 6.3), 0.03, layer="back")
    clumps = [(-5.2, 12.2), (6.2, 12.6), (-6.5, 12.5), (-9.5, 9), (-11, 15), (7.5, 11), (10, 7), (-12, 2), (12, 13), (-7, -6), (6.5, 2.5), (13, -3), (-15, -9), (9, -10), (-2, -15), (4, -19), (-9, -17), (17, 4)]
    for cx, cy in clumps:
        for _ in range(rng.integers(16, 30)):
            x, y = cx + rng.normal(0, 1.25), cy + rng.normal(0, 1.1)
            if inside(np.array([x]), np.array([y]))[0] < 3.0 or min(math.hypot(x - c[0][0], y - c[0][1]) for c in cams) < 3.6:
                continue
            o = grass[rng.integers(len(grass))]
            s.put(o, x, y, rng.uniform(0.45, 0.95) / o["size"][2], rng.uniform(0, 6.3), 0.04, (rng.normal(0, 0.10), rng.normal(0, 0.10)), "front")
    s.add([g, w] + hills, "back")
    s.light(**light)
