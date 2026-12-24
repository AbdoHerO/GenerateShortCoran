"""Where the fire of 21:68-70 burned (Ibrahim, Part 6): the same open land as in Parts 1 and 2 (ib_hills.py), further out on the plain.

Base set for render3d.py; the film uses its hours: ib_wood.py (evening: the wood in a heap), ib_fire.py (the great fire at nightfall) and ib_ember.py (night:
embers). The tafsirs tell only that they lit a great fire: no building, no pit, no machine, no rope and no person is in the pictures. The flames are not here:
the film draws them (fire3d.py, renderer/js/fire3d.js) at the places of FLAMES. The middle of the fire is bare ground: his light stands there, in the fire and in the
embers at the same place P0.
"""
import math
import sys

import numpy as np

import ib_hills as h
import lib3d
import nuh_town as n
import village3d as v
from ib_hills import ground
from lib3d import attr, bpy, fbm, mixc, nodes, ramp

SEA = False
GRID = (-2, -14)
P0 = (30.0, 24.0)                                                                 # his place, the middle of the fire
HEAP = (30.0, 24.0)
CAMS = {
    "m": h.view((43.2, 15.6, 1.75), (30.4, 23.4), 0.385, 50, (1.56, 1.18)),       # evening: his light and the men on the open ground, the heap behind them, the settlement far off
    "w": h.view((34.4, 14.0, 1.15), (30.2, 24.0), 0.405, 50, (1.40, 1.18)),       # evening, low: the wood in a heap
    "f": h.view((24.6, -2.0, 1.85), (30.0, 24.0), 0.400, 35, (1.44, 1.24)),       # from far through a long lens: the fire, the dark land round it
    "n": h.view((37.0, 14.6, 1.30), (30.0, 24.0), 0.390, 46, (1.46, 1.20)),       # near, low, from the side: the embers and his light
}
MARKS = {"m": [(6.6, -0.4)], "w": [(5.0, -1.2)], "f": [(26.6, 0.0)], "n": [(11.7, 0.0)]}
FOLD = {k: {"front": "back", "far": "back"} for k in CAMS}
WANT = [k for k in CAMS if k in sys.argv] or list(CAMS)
ROUGH = h.ROUGH


def tubes(s, name, B, mat, layer, seed, m=7):
    """Crooked branches in one mesh. B: (foot xyz, top xyz, radius at the foot, at the top, bend, tone, burnt 0..1)."""
    rg = np.random.default_rng(seed); V, F, T, D, nv, q = [], [], [], [], 0, np.linspace(0, 1, 9)
    for a, b, r0, r1, bend, tone, dark in B:
        a, b = np.array(a, float), np.array(b, float); d = b - a; e = np.cross(d, [0.3, 0.2, 1.0]); e /= np.linalg.norm(e) + 1e-9; g = np.cross(d, e); g /= np.linalg.norm(g) + 1e-9; w = rg.uniform(0, 6.28, 3)
        p = a + q[:, None] * d + bend * (np.sin(np.pi * q + 0.6 * np.sin(w[0])) * np.cos(w[1]))[:, None] * e + 0.6 * bend * np.sin(2 * np.pi * q + w[2])[:, None] * g; k = (r0 + (r1 - r0) * q)[:, None] * (1 + 0.13 * np.sin(3 * np.linspace(0, 6.28, m, endpoint=False)[None] + 9 * q[:, None] + w[0]))
        J = [0, 0, *range(9), 8, 8]; p, k = p[J], k[J]; k[[0, -1]] = 0.0; c = np.full((13, m), float(tone)); c[[0, 1, -2, -1]] += 0.35                               # the two cut ends are closed and paler
        t = np.linspace(0, 2 * np.pi, m, endpoint=False); V.append((p[:, None] + (k * np.cos(t))[..., None] * e + (k * np.sin(t))[..., None] * g).reshape(-1, 3)); F.append(v.quads(13, m, True) + nv); T.append(c.ravel()); D.append(np.full(13 * m, float(dark))); nv += 13 * m
    return s.add(v.mesh(name, np.concatenate(V), np.concatenate(F), {"tone": np.clip(np.concatenate(T), 0, 1), "dark": np.concatenate(D)}, mat), layer)


def heap(s, burnt=0.0, R=3.7, H=2.55, count=230, layer="gear"):
    """Firewood thrown in a heap: thick boughs below, thin branches and brushwood on top."""
    rg = np.random.default_rng(77); B = []; cx, cy = HEAP; g = s.gz(cx, cy)
    for i in range(count):
        q = i / count; r = R * (1.02 - q) ** 0.62 * rg.uniform(0.25, 1.0); a = rg.uniform(0, 6.283); z = H * (1 - (r / R) ** 1.5) * rg.uniform(0.35, 0.98) + 0.06; L = rg.uniform(0.9, 2.0) if q < 0.5 else rg.uniform(0.6, 1.5); t = a + rg.normal(0.9, 0.9); up = rg.normal(0.0, 0.22) - 0.10 * math.cos(t - a)
        c = np.array([cx + r * math.cos(a), cy + r * math.sin(a), g + z]); d = np.array([math.cos(t), math.sin(t), up]); d *= L / np.linalg.norm(d) / 1.15; p, e = c - d, c + d
        for u in (p, e):
            u[2] = max(u[2], s.gz(u[0], u[1]) + 0.05)
        r0 = rg.uniform(0.055, 0.115) if q < 0.55 else rg.uniform(0.022, 0.060); B.append((p, e, r0, r0 * rg.uniform(0.45, 0.8), rg.uniform(0.03, 0.16), rg.uniform(0.15, 0.9), burnt * rg.uniform(0.75, 1.0)))
    for i in range(150):                                                                                            # thick boughs flat on the ground, all round, and a second storey on them
        a = i * 2.39996; r = R * (rg.uniform(0.62, 1.02) if i < 84 else rg.uniform(0.35, 0.92)); c = np.array([cx + r * math.cos(a), cy + r * math.sin(a)]); t = a + math.pi / 2 + rg.normal(0, 0.55); d = 0.5 * rg.uniform(0.9, 2.0) * np.array([math.cos(t), math.sin(t)]); p, e = c - d, c + d; r0 = rg.uniform(0.055, 0.105); lift = rg.uniform(0.22, 0.85) * (1.25 - r / R) + 0.10 if i >= 84 else rg.uniform(0.0, 0.22) if i % 2 else 0.0
        B.append(((*p, s.gz(*p) + r0 * 0.7 + lift), (*e, s.gz(*e) + r0 * 0.6 + lift * rg.uniform(0.0, 1.0)), r0, r0 * rg.uniform(0.55, 0.85), rg.uniform(0.02, 0.10), rg.uniform(0.15, 0.9), burnt))
    for i in range(150):                                                                                            # brushwood: thin twigs that stick out
        a, q = rg.uniform(0, 6.283), rg.uniform(0.0, 0.95); r = R * q; z = H * (1 - q ** 1.5) * rg.uniform(0.6, 1.0) + 0.05; c = np.array([cx + r * math.cos(a), cy + r * math.sin(a), g + z]); t = a + rg.normal(0, 0.8); L = rg.uniform(0.5, 1.2); B.append((c, c + L * np.array([math.cos(t) * 0.85, math.sin(t) * 0.85, rg.uniform(-0.1, 0.55)]), 0.016, 0.006, 0.08, rg.uniform(0.2, 0.7), burnt))
    if "fire_wood" not in v._M:
        v._M["fire_wood"] = v.wood_mat("firewood", (1.75, 1.42, 1.10), 1.2)
    tubes(s, "heap", B, v._M["fire_wood"], layer, 78); D = [(cx + r * math.cos(a), cy + r * math.sin(a), 0) for r, a in zip(rg.uniform(3.6, 5.4, 22), rg.uniform(0, 6.283, 22))]
    tubes(s, "strewn", [((x, y, s.gz(x, y) + 0.04), (x + L * math.cos(t), y + L * math.sin(t), s.gz(x + L * math.cos(t), y + L * math.sin(t)) + 0.05), 0.035, 0.018, 0.06, 0.5, burnt) for (x, y, _), L, t in zip(D, rg.uniform(0.4, 1.3, 22), rg.uniform(0, 6.283, 22))], v._M["fire_wood"], layer, 79)


def coal_mat(power):
    """Ash and charred wood with red heat in the cracks (power 0: cold)."""
    mat = bpy.data.materials.new("coals"); N, L = nodes(mat); b = N["Principled BSDF"]; b.inputs["Roughness"].default_value = 0.96; b.inputs["Specular IOR Level"].default_value = 0.08
    ash = v._rng(N, L, v._noise(N, L, 2.6, 7), 0.42, 0.66); L.new(mixc(N, L, ash, (0.020, 0.017, 0.016, 1), (0.150, 0.140, 0.135, 1)), b.inputs["Base Color"]); L.new(v._bump(N, L, v._noise(N, L, 9, 8), 1.0, 0.06), b.inputs["Normal"])
    vo = N.new("ShaderNodeTexVoronoi"); vo.feature = "DISTANCE_TO_EDGE"; vo.inputs["Scale"].default_value = 9.0
    bend = N.new("ShaderNodeVectorMath"); bend.operation = "MULTIPLY_ADD"; nz = N.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 5.0; nz.inputs["Detail"].default_value = 6.0; co = N.new("ShaderNodeTexCoord").outputs["Object"]; L.new(co, nz.inputs["Vector"]); L.new(nz.outputs["Color"], bend.inputs[0]); bend.inputs[1].default_value = (0.42, 0.42, 0.42); L.new(co, bend.inputs[2]); L.new(bend.outputs[0], vo.inputs["Vector"])      # the cracks run crooked
    m = lambda a, c: (lambda q: (L.new(a, q.inputs[0]), L.new(c, q.inputs[1]), setattr(q, "operation", "MULTIPLY"), q.outputs[0])[-1])(N.new("ShaderNodeMath"))                    # noqa: E731
    k = m(m(v._rng(N, L, vo.outputs[0], 0.0, 0.085, 1.0, 0.0), v._rng(N, L, v._noise(N, L, 1.1, 6), 0.47, 0.72)), attr(N, "hot")); e = N.new("ShaderNodeMath"); e.operation = "MULTIPLY"; L.new(k, e.inputs[0]); e.inputs[1].default_value = power
    L.new(ramp(N, L, k, [(0.0, (0.60, 0.030, 0.002)), (0.45, (1.0, 0.115, 0.008)), (1.0, (1.0, 0.36, 0.06))]), b.inputs["Emission Color"]); L.new(e.outputs[0], b.inputs["Emission Strength"]); return mat


def bed(s, power, thick=0.16, R=4.3, layer="gear"):
    """What lies on the ground under the fire and after it: ash, coals, charred ends. Bare in the middle, where his light stands."""
    cx, cy = P0; k = int(300 / h.ROUGH ** 0.7); u = np.linspace(-1.25 * R, 1.25 * R, k); X, Y = np.meshgrid(cx + u, cy + u, indexing="ij"); r = np.hypot(X - cx, Y - cy) + 1.6 * (fbm(X * 0.55, Y * 0.55, 4) - 0.5) + 1.3 * (fbm(X * 2.6 + 9, Y * 2.6, 4) - 0.5); m = h.ss((R - r) / 1.5); mid = h.ss((np.hypot(X - cx, Y - cy) - 0.55) / 0.7)
    lump = thick * (0.25 + 1.5 * (fbm(X * 1.6 + 5, Y * 1.6, 5) - 0.25)) + 0.05 * (fbm(X * 7, Y * 7 + 3, 3) - 0.5); Z = ground(X, Y) - 0.05 + m * (0.055 + lump * (0.25 + 0.75 * mid)); o = lib3d.mesh_grid("bed", X, Y, Z, {"hot": m ** 2 * (0.12 + 0.88 * mid)}); o.data.materials.append(coal_mat(power)); s.add(o, layer)
    rg = np.random.default_rng(41); B = []
    for _ in range(int(120)):
        a, q = rg.uniform(0, 6.283), R * rg.uniform(0.32, 0.98); x, y = cx + q * math.cos(a), cy + q * math.sin(a); z = s.gz(x, y) + thick * 0.55; t, L = rg.uniform(0, 6.283), rg.uniform(0.18, 0.75); r0 = rg.uniform(0.03, 0.085); B.append(((x, y, z), (x + L * math.cos(t), y + L * math.sin(t), z + rg.uniform(-0.05, 0.16)), r0, r0 * 0.7, 0.03, 0.1, rg.uniform(0.80, 1.0)))
    if "fire_wood" not in v._M:
        v._M["fire_wood"] = v.wood_mat("firewood", (1.75, 1.42, 1.10), 1.2)
    tubes(s, "charred", B, v._M["fire_wood"], layer, 80)


def place(s, tint=(1.36, 1.20, 0.96), far=(0.55, 0.52, 0.56), glow=0.6):
    """The land of ib_hills.py as these cameras see it, with stones, dry shrubs and grass round the open ground."""
    h.CAMS, h.WANT = CAMS, WANT; free = lambda x, y: math.hypot(x - P0[0], y - P0[1]) > 9 and all(math.hypot(x - c[0][0], y - c[0][1]) > 9 for c in CAMS.values())                 # noqa: E731
    keep = h.bush; h.bush = lambda s, x, y, *a, **k: keep(s, x, y, *a, **k) if free(x, y) else None; h.place(s, 0.0, tint, far, glow); h.bush = keep; rg = np.random.default_rng(93); cams = [CAMS[k][0] for k in WANT]; near = lambda x, y: min(math.hypot(x - c[0], y - c[1]) for c in cams)         # noqa: E731
    for x, y, q, sd in ((38.6, 21.6, 0.8, 0), (39.4, 22.2, 0.45, 3), (24.0, 14.0, 0.9, 1), (36.4, 31.8, 1.2, 2), (22.0, 30.5, 1.1, 6), (28.6, 8.2, 0.55, 4), (41.5, 26.5, 0.7, 5), (34.6, 6.0, 0.6, 8), (25.3, 36.0, 1.3, 9)):
        h.rock(s, x, y, q, sd)
    v.pebbles(s, int(520 / h.ROUGH), (18, 46, 0, 38), 5, (0.03, 0.16), keep=lambda x, y: h.seen(x, y, 0.5) < 30 and math.hypot(x - P0[0], y - P0[1]) > 5.0)
    spots = [(x, y) for x, y in zip(rg.uniform(14, 48, 90), rg.uniform(-4, 46, 90)) if math.hypot(x - P0[0], y - P0[1]) > 8.4 and near(x, y) > 3.4 and h.seen(x, y, 1) < 1e8]; v.tufts(s, spots[:34], 7, (6, 13), 0.6, (0.18, 0.42))


def fire_lamps(s, power, col=(1.0, 0.42, 0.12), z=1.5):
    """The light of the fire on the ground: three soft lamps, so that no single hard shadow points at the camera."""
    g = s.gz(*P0)
    for dx, dy, k in ((0, 0.8, 1.0), (-2.1, 0.2, 0.55), (2.1, 0.4, 0.55)):
        s.lamp((P0[0] + dx, P0[1] + dy, g + z), power * k, col, 0.85)
