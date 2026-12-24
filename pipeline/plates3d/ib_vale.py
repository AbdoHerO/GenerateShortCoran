"""The dry valley of 2:127-129 (Ibrahim, Part 7): the low walls of the House at the stage of its foundations, clear morning.

Base set for render3d.py; the walls stand higher after each cut: ib_vale1.py (the first row), ib_vale2.py, ib_vale3.py. Only plain field stones, the bare valley floor
and dry mountains: no cloth, no door, no roof, no mosque, no path, no water, no tree, no tool and no person; no stone is set apart or marked. The two blue lights are drawn by the film.
"""
import math
import sys

import numpy as np

import ib_hills as h
import lib3d
import nuh_town as n
import village3d as v
from lib3d import attr, bpy, fbm, mixc, nodes, ramp    # noqa: F401

SEA = False
GRID = (-40, -48)
AX, AY, TH = 5.4, 4.7, 0.46                                                       # half length, half width of the walls (middle of the stones), half thickness
ss = h.ss


def ground(x, y):
    """A flat gravel floor, 110 m wide, that winds a little; mountains on both sides and at its ends."""
    x, y = np.asarray(x, float), np.asarray(y, float); r = np.hypot(x, y); z = 0.10 * (fbm(x * 0.13 + 4, y * 0.13 + 8, 3) - 0.5) * ss((r - 6) / 8) + 0.03 * (fbm(x * 0.9, y * 0.9 + 3, 3) - 0.5) + 1.5 * (fbm(x * 0.022 + 9, y * 0.022 + 1, 3) - 0.5) * ss((r - 20) / 50)
    side = np.abs(x - 16 * np.sin(y * 0.0062 + 0.4)) - 52 - 26 * (fbm(x * 0.011 + 3, y * 0.011, 3) - 0.5); m = np.maximum(np.maximum(ss(side / 210), ss((y - 210 - 0.35 * x) / 300)), ss((-y - 230) / 260))
    if not (m > 0).any():
        return z
    rid = lambda k, a, b, o: 1 - np.abs(2 * fbm(x * k + a, y * k + b, o) - 1)                                     # noqa: E731 (sharp crests)
    crag = ss((fbm(x * 0.021 + 5, y * 0.021 + 1, 4) - 0.44) / 0.10); return z + m * (6 + 56 * np.clip(rid(0.0052, 3, 8, 5), 0, 1) ** 1.6) + ss(m * 4) * (11.0 * (rid(0.024, 7, 2, 5) - 0.6) + crag * (5.0 * (rid(0.085, 1, 5, 4) - 0.55) + 2.4 * (rid(0.27, 4, 2, 4) - 0.55)) + 1.6 * (fbm(x * 0.16, y * 0.16 + 5, 4) - 0.5) + 0.8 * (fbm(x * 0.6, y * 0.6 + 2, 3) - 0.5))


_g = lambda x, y: float(ground(np.array([float(x)]), np.array([float(y)]))[0])  # noqa: E731


def view(c, to, hz, fov, over):
    z = _g(c[0], c[1]) + c[2]; k = math.hypot(to[0] - c[0], to[1] - c[1]); return ((c[0], c[1], z), (to[0], to[1], z - k * (1 - 2 * hz) * math.tan(math.radians(fov / 2))), fov, over)


CAMS = {
    "a": view((5.8, -13.2, 1.75), (0.4, -4.6), 0.375, 50, (1.46, 1.18)),          # from the right: the corner of the first row, the valley
    "b": view((-6.6, -12.6, 1.55), (0.8, -4.9), 0.370, 50, (1.46, 1.18)),         # from the left
    "c": view((1.0, -15.0, 1.20), (0.7, -5.0), 0.375, 46, (1.46, 1.18)),          # low, before the wall: the two lights side by side
    "d": view((2.6, -20.4, 2.30), (0.5, -2.0), 0.380, 46, (1.42, 1.22)),          # the four walls in their valley: the long quiet shot
    "e": view((-13.5, -31.0, 6.20), (1.5, 2.0), 0.345, 46, (1.46, 1.22)),         # higher, from further off: the valley in the morning
}
MARKS = {"a": [(8.0, -0.6), (7.4, 1.4)], "b": [(8.6, -0.7), (7.6, 1.2)], "c": [(8.6, -1.1), (8.4, 0.7)], "d": [(14.2, -1.0), (13.8, 1.4)], "e": [(28.0, 0.0)]}
FOLD = {k: {"front": "back", "far": "back"} for k in CAMS}
WANT = [k for k in CAMS if k in sys.argv] or list(CAMS)


def land(s, tint, far, glow):
    q = np.linspace(-1, 1, int(560 / h.ROUGH ** 0.7)); q = np.sign(q) * (46 * np.abs(q) + 60 * np.abs(q) ** 5); X, Y = np.meshgrid(q, q - 8, indexing="ij"); r = np.hypot(X, Y + 2)
    st = 0.94 - 0.24 * np.clip((fbm(X * 0.10 + 5, Y * 0.12, 5) - 0.42) / 0.25, 0, 1) + 0.24 * (fbm(X * 0.9, Y * 0.9 + 11, 4) - 0.5); g = lib3d.mesh_grid("floor", X, Y, ground(X, Y) - 7.0 * ss((r - 63) / 10), {"st": st, "road": 0.6 * np.clip((11 - r - 3 * (fbm(X * .3, Y * .3, 3) - .5)) / 4, 0, 1), "rut": 0 * X}); g.data.materials.append(v.dirt_mat(True, 0.0, tint)); s.add(g, "back")
    a, k = np.linspace(-math.pi, math.pi, int(1700 / h.ROUGH ** 0.8)), np.linspace(0, 1, int(420 / h.ROUGH ** 0.8)); A, R = np.meshgrid(a, 62 * (1100 / 62) ** k, indexing="ij"); X, Y = R * np.sin(A), R * np.cos(A); Z = ground(X, Y); m = ss((R - 63) / 9)
    o = lib3d.mesh_grid("mountains", X, Y, Z - 0.5 * (1 - m), {"tone": np.clip(0.50 + 0.9 * (fbm(X * 0.05 + 3, Y * 0.05, 5) - 0.5) + 0.5 * (fbm(X * 0.012, Z * 0.11, 4) - 0.5), 0, 1)}); o.data.materials.append(h.hill_mat(tuple(c / 1.30 for c in tint))); s.add(o, "back")
    mat = bpy.data.materials.new("hills"); N, L = nodes(mat); b = N["Principled BSDF"]; b.inputs["Base Color"].default_value = (*[c * 0.8 for c in far], 1); b.inputs["Roughness"].default_value = 1; em = N.new("ShaderNodeEmission"); em.inputs[0].default_value = (*far, 1); em.inputs[1].default_value = glow; mx = N.new("ShaderNodeMixShader"); mx.inputs[0].default_value = 0.84; L.new(b.outputs[0], mx.inputs[1]); L.new(em.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], N["Material Output"].inputs[0])
    a, r = np.linspace(-math.pi, math.pi, 1500), np.linspace(0, 1, 60); A, RR = np.meshgrid(a, r, indexing="ij"); tp = 330 * (0.25 + 1.0 * fbm(np.cos(A) * 4.5 + 40, np.sin(A) * 4.5 + 13, 5)); R = 1900 * (1 + 0.42 * RR); X, Y = np.sin(A) * R, np.cos(A) * R
    e = 1 - np.abs(2 * fbm(X * 0.0052 + 3, Y * 0.0052 + 8, 5) - 1); f = np.sin(np.pi * RR); o = lib3d.mesh_grid("farhill", X, Y, 0.80 * tp * f + 80 * f * (e - 0.70) + 26 * f * (fbm(X * 0.021, Y * 0.021 + 4, 4) - 0.5) - 2); o.data.materials.append(mat); s.add(o, "back")


def walls(s, rows, seed=5, layer="gear"):
    """Four low walls of plain field stones, two stones thick. rows: how many level rows lie so far (a broken number: the last row is laid only on a part of it)."""
    rg = np.random.default_rng(400 + seed); Q = []; H = np.cumsum([0.0] + list(np.random.default_rng(17).uniform(0.27, 0.35, 9))); base = min(_g(x, y) for x in (-AX, 0, AX) for y in (-AY, 0, AY)) - 0.10
    for row in range(int(math.ceil(rows))):
        part = min(1.0, rows - row); hz = (H[row + 1] - H[row]) / 2; z = base + H[row] + hz
        for side, (ax, ay, bx, by) in enumerate(((-AX, -AY, AX, -AY), (AX, -AY, AX, AY), (AX, AY, -AX, AY), (-AX, AY, -AX, -AY))):
            ln = math.hypot(bx - ax, by - ay); a = math.atan2(by - ay, bx - ax); nx, ny = math.sin(a), -math.cos(a); odd = (row + side) % 2
            for ring, out in ((0, 0.24), (1, -0.24)):
                u = -TH if odd else TH; end = ln + TH if not odd else ln - TH
                if ring:
                    u, end = u + (0.48 if odd else 0.0), end - (0.48 if not odd else 0.0)
                while u < end - 0.05:
                    q = rg.uniform(0.48, 1.05); q = end - u if end - u - q < 0.34 else q; mid = u + q / 2
                    if part < 1 and fbm(np.array([(mid + side * 11.0) * 0.28 + 3 * row]), np.array([2.0]), 2)[0] > 0.22 + 0.62 * part:
                        u += q; continue
                    x, y = ax + (bx - ax) * mid / ln + nx * out, ay + (by - ay) * mid / ln + ny * out; Q.append((x + rg.normal(0, 0.020), y + rg.normal(0, 0.020), z + rg.normal(0, 0.010), q / 2 - 0.006, 0.225 * rg.uniform(0.86, 1.10), hz * rg.uniform(0.86, 1.03), a + rg.normal(0, 0.035))); u += q
    Q = np.array(Q); k = len(Q); s.add(v.blocks("walls", Q[:, :3], Q[:, 3:6], rg.normal(0, 0.030, (k, 3)), h.pale_stone(), r=0.055, rough=0.058, tone=np.clip(rg.normal(0.72, 0.24, k), 0, 1), rz=Q[:, 6], seed=410 + seed, n=6), layer); full = int(rows); top = base + H[full] - 0.05
    if full:                                                                                                         # small stones and earth between the two faces
        C, S = [], []
        for ax, ay, hx, hy in ((0, -AY, AX + 0.30, 0.30), (0, AY, AX + 0.30, 0.30), (AX, 0, 0.30, AY - 0.25), (-AX, 0, 0.30, AY - 0.25)):
            C.append((ax, ay, (base + top) / 2)); S.append((hx, hy, (top - base) / 2))
        s.add(v.blocks("core", C, S, np.zeros((4, 3)), h.pale_stone(), r=0.02, rough=0.02, tone=np.full(4, 0.15), seed=seed, n=9), layer)


def loose(s, count, layer="gear"):
    """Stones that wait on the ground beside the walls: in loose heaps, not in rows; fewer of them as the walls grow."""
    rg = np.random.default_rng(431); Q = []
    for (cx, cy, k, sp) in ((-7.9, -3.4, 0.36, 0.95), (7.7, 1.6, 0.34, 0.9), (-3.4, -8.6, 0.12, 0.6), (3.0, 1.0, 0.18, 0.8)):
        for i in range(int(count * k)):
            r, a = sp * math.sqrt(rg.random()) * (1 if i % 4 else 1.7), rg.uniform(0, 6.283); up = 0.26 * (1 - r / sp) * (i % 3) if r < sp else 0; x, y = cx + r * math.cos(a), cy + r * math.sin(a); hz = rg.uniform(0.11, 0.16); Q.append((x, y, _g(x, y) + hz * 0.8 + max(0, up), rg.uniform(0.20, 0.42), rg.uniform(0.15, 0.23), hz, rg.uniform(0, 3.14)))
    Q = np.array(Q); rx = rg.normal(0, 0.10, (len(Q), 3)); s.add(v.blocks("loose", Q[:, :3], Q[:, 3:6], rx, h.pale_stone(), r=0.055, rough=0.055, tone=np.clip(rg.normal(0.66, 0.24, len(Q)), 0, 1), rz=Q[:, 6], seed=12), layer)


def place(s, rows, stones, tint=(1.42, 1.26, 1.02), far=(0.50, 0.56, 0.64), glow=0.7):
    h.CAMS, h.WANT = CAMS, WANT; v.ground = ground
    if h.ROUGH > 1:
        s.sc.render.use_simplify = True; s.sc.cycles.texture_limit_render = "1024"
    land(s, tint, far, glow); walls(s, rows); loose(s, stones); rg = np.random.default_rng(71); seen = lambda x, y, q=1.0: h.seen(x, y, q)           # noqa: E731
    for i in range(int(330 / h.ROUGH)):                                                                                # stones that came down from the slopes
        x, y = rg.uniform(-95, 95), rg.uniform(-30, 190); q = rg.uniform(0.3, 1.0) ** 2 * (0.7 + 2.6 * min(1.0, abs(x) / 70))
        if math.hypot(x, y) > 15 + 5 * q and min(math.hypot(x - CAMS[k][0][0], y - CAMS[k][0][1]) for k in WANT) > 4 + 2 * q and seen(x, y, 2) < 1e8:
            h.rock(s, x, y, q, i)
    for i in range(int(120 / h.ROUGH)):                                                                                # a few low dry shrubs, far apart
        x, y = rg.uniform(-80, 80), rg.uniform(-20, 150)
        if math.hypot(x, y) > 22 and seen(x, y) < 1e8:
            h.bush(s, x, y, rg.uniform(0.3, 0.8), int(rg.integers(1000)))
    v.pebbles(s, int(900 / h.ROUGH), (-20, 20, -30, 16), 9, (0.03, 0.17), keep=lambda x, y: seen(x, y, 0.5) < 34 and not (abs(x) < AX + 0.6 and abs(y) < AY + 0.6))


def morning(s):
    s.light(hdr="kloofendal_48d_partly_cloudy_puresky", turn=300, seen=1.20, fill=0.55, sun=5.8, sun_col=(1.0, 0.88, 0.70), sun_dir=(-0.74, 0.42, -0.46), sky_tint=(0.94, 1.0, 1.04), exposure=0.10); v.bpy.data.objects["sun"].data.angle = math.radians(1.6)
    v.haze((0.66, 0.72, 0.78), 640, 0.62); v.fold(s, FOLD)
