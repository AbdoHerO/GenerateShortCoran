"""The open land where Ibrahim (peace be upon him) debates with his people (6:76-79): a gathering place on bare ground, low rocky hills, a camp.

Base set for render3d.py; the films use its hours: ib_night.py (Part 1), ib_dawn.py, ib_day.py and ib_dusk.py (Part 2). Another place
than Nuh's plain (stone houses, reed roofs) and the town of Yunus: dark woven tents, open land, a few low hills. The tafsirs do not name
the place, so nothing here points to a known one. Only places and objects: no person, no idol or shrine, nothing of a later time. No star,
moon or sun is in the pictures: the film draws them as one quiet point or a small plain disc, and lets them go down behind these hills
(they come up over the saddle in the east and go down on the right shoulder of the hill A).

Plan (metres; x right, y away = the west): men sit round a small lamp at (0, 0). West: the hill A, the hill B further off, then open land.
East: the hills C and D with a low saddle between them. The camp lies on the left side (-x), the open plain on the right.
"""
import math
import sys

import numpy as np

import lib3d
import nuh_town as n
import village3d as v
from lib3d import attr, bpy, fbm, mixc, nodes, ramp

SEA = False
GRID = (-40, -40)
ss = lambda q: np.clip(q, 0, 1) ** 2 * (3 - 2 * np.clip(q, 0, 1))             # noqa: E731
#         x, y, half width, half depth, height, turn, seed, how rocky
HILLS = [(-19.0, 142.0, 50.0, 30.0, 17.5, 0.10, 3, 1.0),                      # A, west: the star and the moon go down behind it
         (58.0, 262.0, 74.0, 44.0, 17.0, -0.15, 8, 0.8),                      # B, west, further off
         (-24.0, -131.0, 42.0, 28.0, 14.5, -0.12, 14, 1.0),                   # C, east
         (39.0, -196.0, 60.0, 36.0, 18.0, 0.14, 21, 0.9),                     # D, east; the saddle to its left is where moon and sun come up
         (-226.0, 26.0, 46.0, 84.0, 17.0, 0.0, 30, 0.8)]                      # behind the camp


def _hill(x, y, h):
    cx, cy, a, b, top, rot, sd, rock = h; c, sn = math.cos(rot), math.sin(rot); u, w = ((x - cx) * c + (y - cy) * sn) / a, (-(x - cx) * sn + (y - cy) * c) / b
    r = np.hypot(u, w) + 0.34 * (fbm(x * 0.030 + sd, y * 0.030 + 2 * sd, 3) - 0.5); m = ss(1.06 - r)
    return top * m * (0.80 + 0.42 * (fbm(x * 0.045 + 3 * sd, y * 0.045 + 5, 3) - 0.5) * 2) + rock * ss(m * 3) * (1.7 * (fbm(x * 0.17 + sd, y * 0.17, 4) - 0.5) + 0.9 * (fbm(x * 0.55, y * 0.55 + sd, 3) - 0.5)), m


def ground(x, y):
    """Almost flat where people are, soft swells further out, the hills."""
    x, y = np.asarray(x, float), np.asarray(y, float); r = np.hypot(x, y)
    z = 0.09 * (fbm(x * 0.14 + 4, y * 0.14 + 8, 3) - 0.5) + 0.03 * (fbm(x * 0.9, y * 0.9 + 3, 3) - 0.5) + 1.7 * (fbm(x * 0.028 + 9, y * 0.028 + 1, 3) - 0.5) * ss((r - 16) / 60)
    for h in HILLS:
        if ((np.abs(x - h[0]) < 1.5 * h[2]) & (np.abs(y - h[1]) < 1.5 * h[3])).any():
            z = z + _hill(x, y, h)[0]
    return z


v.ground = ground
_g = lambda x, y: float(ground(np.array([float(x)]), np.array([float(y)]))[0])  # noqa: E731


def view(c, to, hz, fov, over):
    """A camera at (x, y, metres above the ground), turned to the point `to`, with the horizon at the height hz of the picture (0 top)."""
    z = _g(c[0], c[1]) + c[2]; k = math.hypot(to[0] - c[0], to[1] - c[1]); return ((c[0], c[1], z), (to[0], to[1], z - k * (1 - 2 * hz) * math.tan(math.radians(fov / 2))), fov, over)


CAMS = {
    "w": view((0.6, -9.8, 2.05), (1.0, 6.0), 0.385, 56, (1.74, 1.20)),          # to the west: the gathering, the hill where they go down, open land on the right
    "e": view((-0.5, 9.6, 1.95), (-0.9, -6.0), 0.385, 56, (1.62, 1.20)),        # the other way, to the east: the saddle where moon and sun come up, the camp on the right
    "c": view((6.6, -1.7, 1.45), (-6.0, 1.3), 0.35, 52, (1.46, 1.18)),          # from the side, low: the lamp, the men, the tents behind them
}
FOLD = {"w": {"front": "back", "far": "back", "tents": "back"}, "e": {"front": "back", "gear": "back", "tents": "far"}, "c": {"front": "back", "far": "tents"}}      # few layers: 2, 2 and 3
MARKS = {"w": [(10.4, 0.3)], "e": [(9.0, -0.9)], "c": [(6.6, 1.2)]}
WANT = [k for k in CAMS if k in sys.argv] or list(CAMS)
ROUGH = 1.0 if "plate" in sys.argv else 2.0                                    # looks and drafts: coarser meshes, fewer things, smaller photos (memory)


def seen(x, y, size=5.0):
    """How near the closest camera of WANT is that sees the place (or its shadow); 1e9: no one does."""
    best = 1e9
    for k in WANT:
        (cx, cy, _), (tx, ty, _), fov, over = CAMS[k]; a = math.atan2(ty - cy, tx - cx); f = (x - cx) * math.cos(a) + (y - cy) * math.sin(a); r = abs((x - cx) * math.sin(a) - (y - cy) * math.cos(a)); q = math.hypot(x - cx, y - cy)
        if q < 9 + size or (f > 0 and r < f * math.tan(math.radians(fov / 2)) * 0.5625 * over[0] + size + 4):
            best = min(best, q)
    return best


# ------------------------------------------------------------------ materials
def hill_mat(tint):
    """Dry earth with broken rock, darker where shrubs stand."""
    mat = bpy.data.materials.new("ridge"); N, L = nodes(mat); b = N["Principled BSDF"]; b.inputs["Roughness"].default_value = 0.98; b.inputs["Specular IOR Level"].default_value = 0.08
    bw = N.new("ShaderNodeRGBToBW"); L.new(v._box(N, L, "rocky_terrain_02_diff.jpg", 0.060), bw.inputs[0]); g = ramp(N, L, bw.outputs[0], [(0.05, (0.42, 0.42, 0.42)), (0.32, (1.0, 1.0, 1.0)), (0.65, (1.55, 1.55, 1.55))])
    base = ramp(N, L, attr(N, "tone"), [(0.0, (0.150, 0.118, 0.088)), (0.45, (0.300, 0.235, 0.165)), (1.0, (0.430, 0.350, 0.255))]); col = mixc(N, L, 1.0, mixc(N, L, 1.0, g, base, "MULTIPLY"), (*tint, 1), "MULTIPLY")
    col = mixc(N, L, v._rng(N, L, v._noise(N, L, 0.42, 6), 0.55, 0.66, 0.0, 0.62), col, (0.105, 0.100, 0.055, 1)); L.new(col, b.inputs["Base Color"])
    L.new(v._bump(N, L, v._noise(N, L, 0.9, 8), 0.8, 0.5, v._bump(N, L, v._box(N, L, "rocky_terrain_02_disp.jpg", 0.060, True), 0.7, 0.25)), b.inputs["Normal"]); v._M["hillside"] = mat
    return mat


def cloth_mat():
    """Woven goat hair: dark brown strips with a few pale ones (`tone`), the weave across them."""
    if "tent" in v._M:
        return v._M["tent"]
    mat = bpy.data.materials.new("tentcloth"); N, L = nodes(mat); b = N["Principled BSDF"]; b.inputs["Roughness"].default_value = 0.95; b.inputs["Specular IOR Level"].default_value = 0.10
    bw = N.new("ShaderNodeRGBToBW"); L.new(v._box(N, L, "hessian_230_diff.jpg", 1.1), bw.inputs[0]); g = ramp(N, L, bw.outputs[0], [(0.05, (0.55, 0.55, 0.55)), (0.35, (1.0, 1.0, 1.0)), (0.7, (1.45, 1.45, 1.45))])
    col = mixc(N, L, 1.0, g, ramp(N, L, attr(N, "tone"), [(0.0, (0.050, 0.034, 0.024)), (0.45, (0.120, 0.080, 0.052)), (0.70, (0.215, 0.150, 0.098)), (1.0, (0.50, 0.41, 0.30))]), "MULTIPLY")
    col = mixc(N, L, v._rng(N, L, v._noise(N, L, 1.6, 5), 0.48, 0.72, 0.0, 0.38), col, (0.23, 0.175, 0.12, 1)); L.new(col, b.inputs["Base Color"])
    L.new(v._bump(N, L, v._box(N, L, "hessian_230_disp.jpg", 1.1, True), 0.5, 0.010, v._bump(N, L, v._noise(N, L, 3.2, 4), 0.35, 0.05)), b.inputs["Normal"]); v._M["tent"] = mat
    return mat


# ------------------------------------------------------------------ builders
def tube(p, r, m=6):
    p = np.asarray(p, float); k = len(p); a = np.linspace(0, 2 * np.pi, m, endpoint=False); t = np.gradient(p, axis=0); t /= np.linalg.norm(t, axis=1, keepdims=True) + 1e-9
    e = np.cross(t, [0.31, 0.92, 0.17]); e /= np.linalg.norm(e, axis=1, keepdims=True); f = np.cross(t, e); return (p[:, None] + r * (np.cos(a)[None, :, None] * e[:, None] + np.sin(a)[None, :, None] * f[:, None])).reshape(-1, 3), v.quads(k, m, True)


def tubes(s, name, P, layer, mat, tone=0.3):
    V, F, k = [], [], 0
    for p, r in P:
        a, f = tube(p, r); V.append(a); F.append(f + k); k += len(a)
    s.add(v.mesh(name, np.concatenate(V), np.concatenate(F), {"tone": tone, "dark": 0}, mat), layer)


def tent(s, x, y, w=8.0, d=4.4, rz=0.0, seed=0, layer="tents", lit=0.0, bays=3, shut=0.36, h=1.0):
    """A long low woven tent on poles, open at its front (local -y). shut: the share of the front that hangs closed; lit: a small lamp inside."""
    q = seen(x, y, w * 0.6)
    if q > 1e8:
        return
    rg = np.random.default_rng(700 + seed); step = float(np.clip(0.005 * q, 0.06, 0.22)) * ROUGH ** 0.6; c, sn = math.cos(rz), math.sin(rz); W2, D2 = w / 2, d / 2; du = (w - 2.4) / bays; ex = W2 - 1.2; g0 = s.gz(x, y)
    G = lambda a, b: ground(x + a * c - b * sn, y + a * sn + b * c)                                             # noqa: E731
    out = lambda a, b, z: np.stack([x + a * c - b * sn, y + a * sn + b * c, z], -1)                             # noqa: E731

    def roof(a, b):
        t = b / D2; p = np.interp(t, [-1, -0.55, -0.05, 0.45, 1], [1.72, 2.02, 2.30, 1.98, 1.18]) * h; a0 = np.abs(a); bay = np.sin(np.pi * (a + ex) / du) ** 2 * (a0 < ex) + ss((a0 - ex) / 1.2) * 0; row = np.sin(np.pi * np.clip((t + 1) / 0.95, 0, 1)) ** 2 * (t < -0.05) + np.sin(np.pi * np.clip((t + 0.05) / 1.05, 0, 1)) ** 2 * (t >= -0.05)
        return p - 0.17 * bay * (0.75 + 0.25 * row) - 0.07 * row - 0.42 * p * ss((a0 - ex) / 1.25) + 0.035 * (fbm(a * 0.9 + seed, b * 0.9, 3) - 0.5) * 2
    nu, nv = int(w / step), int(d / step * 1.15); A, B = np.meshgrid(np.linspace(-W2, W2, nu), np.linspace(-D2, D2, nv), indexing="ij"); B1 = B + 0.05 * np.sin(A * 1.7 + seed) * (np.abs(B) / D2) ** 4
    strip = (B + D2) / 0.62; e = np.abs(strip % 1 - 0.5); idx = np.floor(strip).astype(int); pale = np.array([0.40, 0.98, 0.30, 0.46, 0.36, 0.92, 0.34, 0.44, 0.38])[(idx + seed) % 9]; narrow = np.where(pale > 0.9, np.where(e < 0.20, pale, 0.36), pale)
    s.add(v.mesh(f"tent{seed}", out(A, B1, g0 + roof(A, B)).reshape(-1, 3), v.quads(nu, nv), {"tone": np.clip(narrow - 0.22 * (e > 0.465) + 0.05 * rg.normal(size=A.shape) * 0, 0, 1).ravel()}, cloth_mat()), layer)
    # the curtains: back, both ends, a part of the front
    U = []
    lo, hi = -W2 + 0.05, W2 - 0.05; U.append((np.linspace(lo, hi, nu), None, D2 - 0.06)); U.append((None, np.linspace(-D2 + 0.05, D2 - 0.05, nv), lo)); U.append((None, np.linspace(-D2 + 0.05, D2 - 0.05, nv), hi))
    if shut:
        U.append((np.linspace(hi - shut * w, hi, max(6, int(nu * shut))), None, -D2 + 0.08))
    for k, (ua, ub, at) in enumerate(U):
        line = ua if ub is None else ub; r = np.linspace(0, 1, max(8, int(1.6 / step))); A, R = np.meshgrid(line, r, indexing="ij"); fold = (0.045 * np.sin(A * 7.3 + seed + k) + 0.030 * np.sin(A * 15.1 + 2 * k)) * (0.3 + 0.7 * R) + 0.10 * R ** 2
        a, b = (A, at + (fold if at > 0 else -fold)) if ub is None else (at + (fold if at > 0 else -fold), A); tp = g0 + roof(np.clip(a, -W2, W2), np.clip(b, -D2, D2)); bt = G(a, b) - 0.04 + 0.05 * np.abs(np.sin(A * 2.1 + k)) * 0; z = tp * (1 - R) + bt * R
        s.add(v.mesh(f"curtain{seed}{k}", out(a, b, z).reshape(-1, 3), v.quads(*A.shape), {"tone": np.where(np.abs(R - 0.30) < 0.05, 0.86, 0.40 - 0.10 * R).ravel()}, cloth_mat()), layer)
    # poles, ropes and pegs
    wood = v.wood_mat("tentpole", (0.80, 0.60, 0.42), 1.4) if "tentpole" not in v._M else v._M["tentpole"]; v._M["tentpole"] = wood; P, R = [], []; ax = [-ex + du * i for i in range(bays + 1)]
    for a in ax:
        for b in (-D2 + 0.04, -0.05 * D2, D2 - 0.10):
            f = 0.05 * rg.normal(); top = float(roof(np.array([a]), np.array([b]))[0]); P.append((out(np.array([a + f, a]), np.array([b - f, b]), np.array([float(G(np.array([a + f]), np.array([b - f]))[0]) - 0.1, g0 + top + 0.03])), 0.042))
    rr = max(0.010, 0.0009 * q); wool = cloth_mat()

    def rope(a0, b0, a1, b1):
        t = np.linspace(0, 1, 9); z0 = g0 + float(roof(np.array([a0]), np.array([b0]))[0]); z1 = float(G(np.array([a1]), np.array([b1]))[0]) + 0.10; R.append((out(a0 + (a1 - a0) * t, b0 + (b1 - b0) * t, z0 + (z1 - z0) * t - 0.10 * np.sin(np.pi * t)), rr))
        P.append((out(np.array([a1 - 0.03 * (a1 - a0), a1 + 0.05 * (a1 - a0)]), np.array([b1 - 0.03 * (b1 - b0), b1 + 0.05 * (b1 - b0)]), np.array([z1 + 0.16, z1 - 0.2])), 0.028))
    for a in ax:
        rope(a, -D2, a * 1.05, -D2 - 2.1 - 0.2 * rg.random()); rope(a, D2, a * 1.05, D2 + 1.7 + 0.2 * rg.random())
    for b in (-0.6 * D2, 0.55 * D2):
        rope(-W2, b, -W2 - 1.5, b * 1.25); rope(W2, b, W2 + 1.5, b * 1.25)
    tubes(s, f"tpoles{seed}", P, layer, wood); tubes(s, f"ropes{seed}", R, layer, wool, 0.92)
    if lit:
        a, b = -0.20 * w, 0.15 * d; o = s.lamp((x + a * c - b * sn, y + a * sn + b * c, g0 + 0.75), 11 * lit, (1.0, 0.64, 0.32), 0.10); o.data.use_custom_distance = False


def lamp(s, x, y, lit, layer="gear"):
    """The small clay lamp of the gathering on a flat stone; its flame (night only) is a finger high."""
    g = s.gz(x, y); n.stones(s, "lampstone", [(x, y, g + 0.06, 0.24, 0.17, 0.085, 0.4)], layer, 90, rough=0.02)
    o = v.lathe("lampbowl", [(0.0, 0), (0.045, 0), (0.075, 0.020), (0.095, 0.045), (0.090, 0.062), (0.070, 0.060), (0.055, 0.040), (0.0, 0.032)], None, 28); v.jar(s, 1e4, 1e4, 0.3, 1, "gear") if "jar" not in v._M else None
    o.data.materials.append(v._M["jar"]); o.location = (x, y, g + 0.142); o.scale = (1.25, 1.0, 1.1); s.add(o, layer)
    if lit:
        f = v.lathe("flame", [(0.0, 0), (0.010, 0.006), (0.015, 0.022), (0.010, 0.045), (0.0, 0.070)], v.glow_mat(150.0, (1.0, 0.62, 0.25)), 14); f.location = (x + 0.085, y, g + 0.198); s.add(f, layer)
        s.lamp((x + 0.06, y - 0.02, g + 0.46), 26 * lit, (1.0, 0.60, 0.28), 0.10)


def rock(s, x, y, size, seed, layer="back", mat=None, sink=0.28):
    """A rough broken stone of the hills: uneven, flat, half in the ground."""
    k = seed % 5
    if ("rock", k) not in v._M:
        a, b = np.meshgrid(np.linspace(0, math.pi, 22), np.linspace(0, 2 * math.pi, 34, endpoint=False), indexing="ij"); D = np.stack([np.sin(a) * np.cos(b), np.sin(a) * np.sin(b), np.cos(a)], -1)
        f = 1 + 0.75 * (fbm(D[..., 0] * 1.5 + 7 * k + 4, D[..., 1] * 1.5 + D[..., 2] * 1.3 + 5, 4) - 0.5) * 2; f = np.minimum(f, 0.98 + 0.12 * np.cos(3 * b + k)); P = D * f[..., None] * [0.62, 0.44, 0.36]
        v._M["rock", k] = v.mesh(f"rock{k}", P.reshape(-1, 3), v.quads(22, 34, True), {"tone": np.clip(0.42 + 0.5 * (fbm(D[..., 0] * 3 + k, D[..., 2] * 3, 3) - 0.5), 0, 1).ravel()}, mat or v._M["hillside"], smooth=False)
    o = v._M["rock", k].copy(); o.location = (x, y, s.gz(x, y) + (0.36 - 2 * sink * 0.5) * size * 0.5); o.scale = (size * 0.8, size * 0.8, size * (0.55 + 0.09 * (seed % 7))); o.rotation_euler = (0.25 * math.sin(seed), 0.2 * math.cos(3 * seed), seed * 1.7); s.add(o, layer)


def bush(s, x, y, h, seed, layer="back"):
    """A low dry shrub: the crown of the plain thorn tree of the plains, on the ground."""
    k = seed % 2
    if ("thorn", k) not in v._M:
        v._M["thorn", k] = n._thorn(k)
    o = v._M["thorn", k][1].copy(); q = h / 2.6; o.location = (x, y, s.gz(x, y) - 1.05 * q); o.scale = (q * 1.15, q * 1.15, q); o.rotation_euler = (0, 0, seed * 2.3); s.add(o, layer)


def land(s, tint, far, glow):
    """The open ground, the hills (each its own finer mesh), very low far hills all round."""
    u = np.linspace(-1, 1, int(660 / ROUGH ** 0.7)); q = np.sign(u) * (56 * np.abs(u) + 2700 * np.abs(u) ** 9); X, Y = np.meshgrid(q, q, indexing="ij"); Z = ground(X, Y); m = np.zeros_like(X)
    for h in HILLS:
        m = np.maximum(m, ss(_hill(X, Y, h)[1] * 6))
    r = np.hypot(X / 1.1, Y) + 1.6 * (fbm(X * 0.4, Y * 0.4 + 40, 3) - 0.5); at = {"st": 1.0 - 0.30 * np.clip((fbm(X * 0.10 + 5, Y * 0.12, 5) - 0.42) / 0.25, 0, 1) + 0.28 * (fbm(X * 0.9, Y * 0.9 + 11, 4) - 0.5), "road": 0.75 * np.clip((5.2 - r) / 2.4, 0, 1), "rut": 0}
    g = lib3d.mesh_grid("land", X, Y, Z - 3.0 * m, {k: np.broadcast_to(np.asarray(a, float), X.shape) for k, a in at.items()}); g.data.materials.append(v.dirt_mat(True, 0.0, tint)); s.add(g, "back"); mat = hill_mat(tuple(c / 1.30 for c in tint))
    for k, h in enumerate(HILLS):
        if seen(h[0], h[1], h[2]) > 1e8:
            continue
        a = np.linspace(-1.42 * h[2], 1.42 * h[2], int(420 / ROUGH ** 0.7)); b = np.linspace(-1.42 * h[3], 1.42 * h[3], int(260 / ROUGH ** 0.7)); A, B = np.meshgrid(h[0] + a, h[1] + b, indexing="ij"); z = ground(A, B); mk = _hill(A, B, h)[1]
        o = lib3d.mesh_grid(f"hill{k}", A, B, z - 0.9 * ss(1 - mk * 9), {"tone": np.clip(0.52 + 0.9 * (fbm(A * 0.09 + k, B * 0.09, 4) - 0.5) + 0.5 * (fbm(A * 0.02, z * 0.55 + k, 3) - 0.5), 0, 1)}); o.data.materials.append(mat); s.add(o, "back")
    mat = bpy.data.materials.new("hills"); N, L = nodes(mat); b = N["Principled BSDF"]; b.inputs["Base Color"].default_value = (*[c * 0.8 for c in far], 1); b.inputs["Roughness"].default_value = 1; em = N.new("ShaderNodeEmission"); em.inputs[0].default_value = (*far, 1); em.inputs[1].default_value = glow
    mx = N.new("ShaderNodeMixShader"); mx.inputs[0].default_value = 0.66; L.new(b.outputs[0], mx.inputs[1]); L.new(em.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], N["Material Output"].inputs[0])
    for k, (dist, hgt) in enumerate(((1250, 15), (2000, 36))):
        a, r = np.linspace(-math.pi, math.pi, 1100), np.linspace(0, 1, 14); A, RR = np.meshgrid(a, r, indexing="ij"); tp = hgt * (0.15 + 1.15 * fbm(np.cos(A) * 4.5 + 31 * k + 9, np.sin(A) * 4.5 + 7 * k + 6, 5)); R = dist * (1 + 0.16 * RR)
        o = lib3d.mesh_grid(f"farhill{k}", np.sin(A) * R, np.cos(A) * R, tp * np.sin(np.pi * RR) - 2); o.data.materials.append(mat); s.add(o, "back")


def tip(deg):
    """After s.light(): tip the sky photo about the x axis, so that its bright band comes down to these hills (minus: in the east, plus: in the west)."""
    m = next(q for q in bpy.context.scene.world.node_tree.nodes if q.type == "MAPPING"); r = m.inputs["Rotation"].default_value; m.inputs["Rotation"].default_value = (math.radians(deg), r[1], r[2])


#        x, y, length, depth, turn (0: its open side looks to -y), bays, lit
TENTS = [(-11.6, 0.8, 8.6, 4.4, math.pi / 2 - 0.10, 3, 1.0), (-13.8, 11.6, 8.0, 4.2, 2.10, 3, 0.8), (-12.6, -11.2, 8.4, 4.4, 0.95, 3, 1.0), (-22.5, -4.0, 9.4, 4.6, 1.42, 4, 0.9), (-24.5, 8.5, 8.0, 4.2, 1.72, 3, 0.0),
         (-9.6, -22.5, 8.2, 4.4, 2.9, 3, 0.9), (-20.5, -19.0, 9.0, 4.4, 2.55, 3, 0.0), (-17.5, 23.5, 8.6, 4.4, 0.45, 3, 0.8), (-35.0, 1.5, 9.0, 4.4, 1.5, 4, 0.8), (-33.5, -13.5, 8.4, 4.2, 1.9, 3, 0.0), (-36.5, 16.0, 8.6, 4.4, 1.3, 3, 0.7)]


def camp(s, lit=0.0, tint=(1.36, 1.20, 0.96), far=(0.55, 0.52, 0.56), glow=0.6):
    """Everything. lit: the small lamps (night)."""
    if ROUGH > 1:
        s.sc.render.use_simplify = True; s.sc.cycles.texture_limit_render = "1024"
    land(s, tint, far, glow); lamp(s, 0.0, 0.0, lit)
    for k, (x, y, w, d, rz, b, on) in enumerate(TENTS):
        tent(s, x, y, w, d, rz, k, "tents" if k < 4 else "far", lit * on, b, 0.30 + 0.10 * (k % 3))
    for x, y, h, sd in ((-8.4, 2.9, 0.62, 3), (-8.1, 3.6, 0.46, 5), (-9.4, -7.6, 0.6, 7)):
        if seen(x, y, 1) < 60:
            v.jar(s, x, y, h, sd, "tents")
    rg = np.random.default_rng(61)
    for x, y, q, sd in ((4.8, 6.4, 0.9, 0), (5.6, 6.9, 0.5, 3), (7.2, 11.5, 1.3, 1), (-5.6, 14.0, 1.1, 2), (3.9, -5.6, 0.7, 4), (8.6, -9.0, 1.4, 6), (5.4, -15.0, 1.0, 5), (-4.8, -16.5, 0.9, 8), (12.5, 2.0, 1.2, 9)):      # a few stones round the open ground
        rock(s, x, y, q, sd)
    for h in HILLS:                                                                                             # rocks and shrubs on the hills
        if seen(h[0], h[1], h[2]) > 1e8:
            continue
        k = int(150 / ROUGH); a, d = rg.uniform(-1, 1, (k, 2)), rg.random(k)
        for (p, r), e in zip(a, d):
            x, y = h[0] + p * h[2] * 1.05, h[1] + r * h[3] * 1.05
            if np.hypot(p, r) > 1.1:
                continue
            if e < 0.42:
                rock(s, x, y, rg.uniform(1.2, 4.2), int(e * 1000))
            else:
                bush(s, x, y, rg.uniform(0.7, 1.7), int(e * 1000))
    for _ in range(int(150 / ROUGH)):                                                                                        # low shrubs, far apart, over the land
        x, y = rg.uniform(-70, 70), rg.uniform(-80, 90)
        if math.hypot(x, y) > 12 and not any(math.hypot(x - t[0], y - t[1]) < 7 for t in TENTS) and seen(x, y, 1) < 1e8:
            bush(s, x, y, rg.uniform(0.35, 0.95), int(rg.integers(1000)))
    v.pebbles(s, int(260 / ROUGH), (-14, 16, -20, 22), 1, (0.03, 0.17), keep=lambda x, y: seen(x, y, 0.5) < 32 and math.hypot(x, y) > 1.2)
    v.tufts(s, [p for p in ((3.4, 3.6), (4.6, 5.8), (-3.8, 4.4), (-4.4, -4.6), (3.7, -5.0), (5.6, -2.6), (-6.4, 7.6), (1.9, 7.2), (-1.6, -7.4), (6.9, 10.9), (-5.2, 13.4), (2.6, 12.6), (-2.8, -13.0), (5.1, -14.2), (-7.2, -4.0), (8.8, 5.0)) if seen(*p, 1) < 1e8], 3, (6, 13), 0.55, (0.20, 0.46))
