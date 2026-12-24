"""The open land where Ibrahim (peace be upon him) debates with his people (6:76-79): a gathering place on bare ground at the edge of a small
settlement, low rocky hills.

Base set for render3d.py; the films use its hours: ib_night.py (Part 1), ib_dawn.py, ib_day.py and ib_dusk.py (Part 2). Another place
than Nuh's plain (field stone, reed roofs) and the clay town of Yunus: a few low plain houses of pale stone with flat roofs, far off, and a low
old wall of the same stone beside the open ground. The tafsirs do not name the place, so nothing here points to a known one. Only places and
objects: no person, no idol or shrine, nothing of a later time. No star, moon or sun is in the pictures: the film draws them as one quiet point
or a small plain disc, and lets them go down behind these hills (they come up over the saddle in the east and go down on the right shoulder of
the hill A).

THE STONE (Parts 3 to 5: the hall is built from the same, `pale_stone()` and `COURSE`): pale dry limestone, sRGB about #9b8e7b (shade) - #baac98 -
#cec2ae - #ded4c1 (light), linear colours in PALE; blocks laid in level rows 0.24-0.34 m high, 0.42-0.90 m long, joints narrow and dry, edges worn round (5 cm).

Plan (metres; x right, y away = the west): men sit round a small lamp at (0, 0). West: the hill A, the hill B further off, then open land.
East: the hills C and D with a low saddle between them. The old wall and the houses are on the left side (-x), the open plain on the right.
"""
import math
import os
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
         (-226.0, 26.0, 46.0, 84.0, 17.0, 0.0, 30, 0.8)]                      # seen from the side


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
    "w": view((0.6, -9.8, 2.05), (1.0, 6.0), 0.385, 56, (1.74, 1.20)),          # to the west: the gathering, the hill where they go down, the houses on the left, open land on the right
    "e": view((-0.5, 9.6, 1.95), (-0.9, -6.0), 0.385, 56, (1.62, 1.20)),        # the other way, to the east: the saddle where moon and sun come up, the houses on the right
    "c": view((6.6, -1.7, 1.45), (-6.0, 2.5), 0.35, 52, (1.50, 1.18)),          # from the side, low: the lamp, the men, the old wall behind them
}
FOLD = {"w": {"front": "back", "far": "back"}, "e": {"front": "back", "far": "back"}, "c": {"front": "back", "far": "back"}}      # two layers each: the land with the far houses, the wall with the lamp
MARKS = {"w": [(10.4, 0.3)], "e": [(9.0, -0.9)], "c": [(5.7, 0.5)]}
WANT = [k for k in CAMS if k in sys.argv] or list(CAMS)
ROUGH = 1.0 if "plate" in sys.argv and not os.environ.get("ROUGH3D") else 2.0                                    # looks and drafts: coarser meshes, fewer things, smaller photos (memory)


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


PALE = [(0.0, (0.330, 0.272, 0.198)), (0.4, (0.490, 0.415, 0.315)), (0.75, (0.620, 0.540, 0.425)), (1.0, (0.730, 0.655, 0.535))]      # the stone of the houses, the wall and the hall (linear)
COURSE = dict(row=(0.24, 0.34), lo=0.42, hi=0.90)                              # height of the rows, length of the blocks (metres)


def pale_stone():
    """Old pale limestone, weathered: grey-brown stains, dust in the hollows."""
    if "pale" in v._M:
        return v._M["pale"]
    mat = bpy.data.materials.new("palestone"); N, L = nodes(mat); b = N["Principled BSDF"]; b.inputs["Roughness"].default_value = 0.94; b.inputs["Specular IOR Level"].default_value = 0.12
    bw = N.new("ShaderNodeRGBToBW"); L.new(v._box(N, L, "rocky_terrain_02_diff.jpg", 0.75), bw.inputs[0]); g = ramp(N, L, bw.outputs[0], [(0.05, (0.62, 0.62, 0.62)), (0.32, (1.0, 1.0, 1.0)), (0.65, (1.28, 1.28, 1.28))])
    col = mixc(N, L, 1.0, g, ramp(N, L, attr(N, "tone"), PALE), "MULTIPLY"); col = mixc(N, L, v._rng(N, L, v._noise(N, L, 1.3, 6), 0.50, 0.72, 0.0, 0.42), col, (0.25, 0.195, 0.135, 1)); col = mixc(N, L, attr(N, "dark"), col, (0.03, 0.02, 0.012, 1)); L.new(col, b.inputs["Base Color"])
    L.new(v._bump(N, L, v._noise(N, L, 10, 7), 0.6, 0.02, v._bump(N, L, v._box(N, L, "rocky_terrain_02_disp.jpg", 0.75, True), 0.5, 0.025)), b.inputs["Normal"]); v._M["pale"] = mat
    return mat


# ------------------------------------------------------------------ builders
def stones(s, name, Q, layer, seed, rough=0.022, r=0.05):
    """Q: (x, y, z, half x, half y, half z, turn)."""
    rg = np.random.default_rng(seed); Q = np.array(Q, float); k = len(Q)
    return s.add(v.blocks(name, Q[:, :3], Q[:, 3:6], rg.normal(0, 0.014, (k, 3)), pale_stone(), r=r, rough=rough, tone=np.clip(rg.normal(0.55, 0.22, k), 0, 1), rz=Q[:, 6], seed=seed), layer)


def house(s, x, y, w=8.0, d=5.0, h=2.75, rz=0.0, seed=0, door=0.0, window=None, lit=0.0, layer="far"):
    """A low plain house of pale stone blocks with a flat roof; its door is on the local -y side (door: where; window: where, a small square one)."""
    if seen(x, y, w * 0.7) > 1e8:
        return
    rg = np.random.default_rng(1500 + seed); g = float(min(s.gz(x + a, y + b) for a in (-w / 2, w / 2) for b in (-d / 2, d / 2))) - 0.05; c, sn = math.cos(rz), math.sin(rz); Q = []

    def at(side, o, out, z):
        a, b = {0: (o, -d / 2 - out), 1: (w / 2 + out, o), 2: (-o, d / 2 + out), 3: (-w / 2 - out, -o)}[side]; return x + a * c - b * sn, y + a * sn + b * c, g + z
    face = lambda side: rz + (0 if side in (0, 2) else math.pi / 2)                                             # noqa: E731
    holes = [(door - 0.55, door + 0.55, -1, 1.92)] + ([(window - 0.24, window + 0.24, 1.35, 1.85)] if window is not None else [])
    for side in range(4):
        ln = w if side in (0, 2) else d
        for o, zz, hu, hz in n.laid(rg, -ln / 2 - 0.10, ln / 2 + 0.10, -0.10, h, COURSE["lo"], COURSE["hi"], COURSE["row"]):
            parts = [(o - hu, o + hu)]
            for a, b, z0, z1 in holes if side == 0 else ():                                                     # a block that meets the door or the window is cut
                if zz + hz > z0 + 0.05 and zz - hz < z1 - 0.05:
                    parts = [e for p, q in parts for e in ((p, min(q, a)), (max(p, b), q)) if e[1] - e[0] > 0.10]
            Q += [(*at(side, (p + q) / 2, -0.13 + rg.normal(0, 0.010), zz), (q - p) / 2 - 0.004, 0.15, hz, face(side)) for p, q in parts]
    u = -w / 2 - 0.12                                                                                           # one row round the edge of the roof
    for side in range(4):
        ln = w if side in (0, 2) else d; u = -ln / 2 - 0.12
        while u < ln / 2 + 0.05:
            q = min(rg.uniform(0.5, 0.95), ln / 2 + 0.12 - u); Q.append((*at(side, u + q / 2, -0.11, h + 0.11), q / 2 - 0.008, 0.17, 0.12, face(side))); u += q
    stones(s, f"house{seed}", Q, layer, seed); core = lambda nm, C, H, mat, r=0.03, tone=0.3: s.add(v.blocks(nm, [C], [H], [(0, 0, 0)], mat, r=r, rough=0.01, tone=[tone], rz=[rz], seed=seed), layer)      # noqa: E731
    core(f"core{seed}", (x, y, g + h / 2 - 0.1), (w / 2 - 0.36, d / 2 - 0.36, h / 2 + 0.05), pale_stone(), tone=0.1); core(f"roof{seed}", (x, y, g + h - 0.02), (w / 2 - 0.20, d / 2 - 0.20, 0.07), pale_stone(), tone=0.5)
    wood = v.wood_mat("housewood", (0.62, 0.46, 0.33), 1.1) if "housewood" not in v._M else v._M["housewood"]; v._M["housewood"] = wood
    core(f"door{seed}", at(0, door, -0.27, 0.93), (0.56, 0.05, 1.02), wood); core(f"lintel{seed}", at(0, door, -0.10, 2.02), (0.86, 0.17, 0.11), wood)
    if window is not None:
        core(f"window{seed}", at(0, window, -0.28, 1.60), (0.26, 0.03, 0.27), v.glow_mat(2.4 * lit, (1.0, 0.50, 0.17)) if lit else wood, r=0.005, tone=0.0)


def old_wall(s, pts, h=0.95, seed=0, layer="gear", t=0.24):
    """A low old wall of the same blocks, worn: its top is uneven, some blocks are gone, a few lie at its foot."""
    rg = np.random.default_rng(2600 + seed); Q = []; u0 = 0.0
    for (ax, ay), (bx, by) in zip(pts[:-1], pts[1:]):
        ln = math.hypot(bx - ax, by - ay); a = math.atan2(by - ay, bx - ax)
        for u, z, hu, hz in n.laid(rg, 0, ln, -0.10, h + 0.25, COURSE["lo"], COURSE["hi"], COURSE["row"]):
            if z + hz > h * (0.74 + 0.55 * float(fbm(np.array([(u0 + u) * 0.42 + seed]), np.array([3.0]), 2)[0])):
                continue
            x, y = ax + (bx - ax) * u / ln, ay + (by - ay) * u / ln; Q.append((x + rg.normal(0, 0.014), y + rg.normal(0, 0.014), s.gz(x, y) + z, hu, t * rg.uniform(0.90, 1.06), hz, a + rg.normal(0, 0.02)))
        u0 += ln
    for (x, y, q, a) in ((pts[0][0] + 0.75, pts[0][1] + 0.7, 0.30, 0.6), (pts[-1][0] + 0.62, pts[-1][1] - 1.3, 0.26, 2.2), (pts[-1][0] + 0.2, pts[-1][1] + 0.65, 0.33, 1.1)):
        Q.append((x, y, s.gz(x, y) + 0.09, q, 0.20, 0.13, a))
    stones(s, f"oldwall{seed}", Q, layer, 300 + seed, rough=0.030, r=0.06)
    I = np.array(Q[:-3], float); k = len(I); s.add(v.blocks(f"wallcore{seed}", I[:, :3], np.c_[I[:, 3] + 0.03, I[:, 4] * 0.62, I[:, 5] * 0.98 + 0.012], np.zeros((k, 3)), pale_stone(), r=0.02, rough=0.01, tone=np.full(k, 0.1), rz=I[:, 6], seed=seed), layer)      # earth and small stones in the joints: no light comes through


def lamp(s, x, y, lit, layer="gear"):
    """The small clay lamp of the gathering, on the bare ground: on a block of stone, with the men round it, it looked like an altar (review, 24 Dec). Its flame (night only) is a finger high."""
    g = s.gz(x, y) - 0.139                                                          # (measured from the top of the old block)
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


#         x, y, length, depth, height, turn (0: its door looks to -y), door, window, lit (night)
HOUSES = [(-11.6, 35.0, 8.6, 5.2, 2.75, 0.16, -1.7, 1.5, 1.0), (-22.5, 49.0, 7.6, 5.0, 2.60, -0.10, -1.2, 1.5, 0.0),        # seen in `w`
          (-11.4, -28.5, 8.2, 5.2, 2.75, math.pi - 0.22, 1.7, -1.5, 1.0), (-22.0, -42.0, 9.0, 5.4, 2.70, math.pi + 0.12, 1.4, -1.8, 0.0)]      # seen in `e`


def place(s, lit=0.0, tint=(1.36, 1.20, 0.96), far=(0.55, 0.52, 0.56), glow=0.6):
    """Everything. lit: the small lamps (night)."""
    if ROUGH > 1:
        s.sc.render.use_simplify = True; s.sc.cycles.texture_limit_render = "1024"
    land(s, tint, far, glow); lamp(s, 0.0, 0.0, lit)
    for k, (x, y, w, d, hh, rz, door, window, on) in enumerate(HOUSES):
        house(s, x, y, w, d, hh, rz, k, door, window, lit * on)
    old_wall(s, [(-4.7, -5.4), (-5.05, -2.0), (-5.1, 1.6), (-4.8, 6.3)])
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
        if math.hypot(x, y) > 12 and not (-7.0 < x < -3.0 and -8.0 < y < 9.0) and not any(math.hypot(x - t[0], y - t[1]) < 7 for t in HOUSES) and seen(x, y, 1) < 1e8:
            bush(s, x, y, rg.uniform(0.35, 0.95), int(rg.integers(1000)))
    v.pebbles(s, int(260 / ROUGH), (-14, 16, -20, 22), 1, (0.03, 0.17), keep=lambda x, y: seen(x, y, 0.5) < 32 and math.hypot(x, y) > 1.2)
    v.tufts(s, [p for p in ((3.4, 3.6), (4.6, 5.8), (-3.8, 4.4), (-4.4, -4.6), (3.7, -5.0), (5.6, -2.6), (-6.4, 7.6), (1.9, 7.2), (-1.6, -7.4), (6.9, 10.9), (-5.2, 13.4), (2.6, 12.6), (-2.8, -13.0), (5.1, -14.2), (-7.2, -4.0), (8.8, 5.0)) if seen(*p, 1) < 1e8], 3, (6, 13), 0.55, (0.20, 0.46))
