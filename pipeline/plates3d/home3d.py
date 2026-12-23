"""The quiet house with the young tree (18:80-81): blue hour, dawn, morning. Toolkit: village3d.py. Nobody is ever here.

home3d = the blue hour (bare tree, a lamp in the window); home_dawn = first light (buds); home_morn = morning (blossom, flowers).
The three have the same camera "h1", so the film can let the night pass into the morning.
"""
import math

import numpy as np

import lib3d
import village3d as v
from lib3d import attr, bpy, fbm, mixc, nodes, ramp
from village3d import blocks, ground, mesh, quads  # noqa: F401  (ground: used by the toolkit)

HX, HY, HW, HD, HH = 2.0, 4.0, 5.8, 5.2, 3.45                 # the house: middle, width, depth, height
FRONT = HY - HD / 2                                            # y of its face
WIN = (HX - 1.55, 1.30, 0.86, 0.98)                            # window: x, sill, width, height
DOOR = (HX + 1.35, 1.14, 2.06)                                 # door: x, width, height
TREE = (-2.55, -0.45)
SHOTS = {
    "h1": ((-0.9, -15.4, 2.1), (0.95, 0.0, 0.05), 54, (1.22, 1.14)),
    "h2": ((-0.1, -4.7, 1.78), (0.62, 1.4, 1.62), 52, (1.34, 1.14)),
    "h3": ((-4.4, -7.6, 1.75), (0.6, 1.4, 0.85), 54, (1.62, 1.14)),
}


# ------------------------------------------------------------------ a young tree, the same branches in every hour
def branches(seed=4, h=3.9):
    rg = np.random.default_rng(1200 + seed); B, tips = [], []

    def grow(p, d, ln, r, lv):
        n = (9, 9, 8, 7, 6, 5)[lv]; pts, dirs = [np.array(p, float)], [np.array(d, float)]
        for _ in range(n - 1):
            e = dirs[-1] + rg.normal(0, (0.05, 0.10, 0.14, 0.17, 0.20, 0.22)[lv], 3) + np.array([0, 0, (0.02, 0.06, 0.05, 0.03, 0.02, 0.0)[lv]]); e /= np.linalg.norm(e); dirs.append(e); pts.append(pts[-1] + e * ln / (n - 1))
        end = (0.72, 0.52, 0.48, 0.42, 0.40, 0.3)[lv]; rad = r * (1 - (1 - end) * np.linspace(0, 1, n)); B.append((np.array(pts), np.array(dirs), rad, lv))
        if lv >= 3:
            for k in range(1, n):
                tips.append((pts[k], dirs[k], lv, k / (n - 1)))
        if lv == 5:
            return
        for k in range((4, 5, 5, 4, 3)[lv]):
            u = 1.0 if k == 0 else rg.uniform((0.62, 0.30, 0.25, 0.25, 0.25)[lv], 0.97); i = min(n - 2, int(u * (n - 1))); f = u * (n - 1) - i; q = pts[i] * (1 - f) + pts[i + 1] * f; dd = dirs[i]
            a = np.cross(dd, [0.3, 0.2, 1.0]); a /= np.linalg.norm(a); b = np.cross(dd, a); t = k * 2.4 + rg.uniform(-0.5, 0.5); sp = math.radians((15 if k == 0 else rg.uniform(34, 58)) if lv else rg.uniform(30, 48)); e = dd * math.cos(sp) + (a * math.cos(t) + b * math.sin(t)) * math.sin(sp)
            grow(q, e, ln * rg.uniform(0.62, 0.84) * (1.05 if lv == 0 else 1), max(0.0035, np.interp(u, np.linspace(0, 1, n), rad) * (0.86 if k == 0 else rg.uniform(0.52, 0.70))), lv + 1)
    grow((0, 0, -0.1), (0.05, 0.02, 1), 0.36 * h, 0.105, 0)
    return B, tips


def tree(s, x, y, state="bare", seed=4, h=3.9, layer="front"):
    B, tips = branches(seed, h); V, F, T, nv = [], [], [], 0; z0 = s.gz(x, y); rg = np.random.default_rng(1300 + seed)
    for p, d, r, lv in B:
        m = (11, 9, 7, 6, 5, 4)[lv]; a = np.linspace(0, 2 * np.pi, m, endpoint=False); s1 = np.cross(d, [0.31, 0.17, 0.93]); s1 /= np.linalg.norm(s1, axis=1, keepdims=True); s2 = np.cross(d, s1); rr = r[:, None] * (1 + (0.16 * (fbm(a[None] * 2.2 + lv, p[:, 2:] * 7, 3) - 0.5) if lv < 3 else 0))
        q = p[:, None] + rr[..., None] * (np.cos(a)[None, :, None] * s1[:, None] + np.sin(a)[None, :, None] * s2[:, None]); V.append(q.reshape(-1, 3)); F.append(quads(len(p), m, True)[:, ::-1] + nv); T.append(np.full(len(p) * m, rg.uniform(0.1, 0.7))); nv += len(p) * m
    off = np.array([x, y, z0]); mat = v.wood_mat("bark", (0.80, 0.66, 0.56), 1.7)
    s.add(mesh("tree", np.concatenate(V) + off, np.concatenate(F), {"tone": np.concatenate(T), "dark": 0}, mat), layer)
    if state == "bare":
        return tips
    P = np.array([t[0] for t in tips]); D = np.array([t[1] for t in tips]); lv = np.array([t[2] for t in tips])

    def petals(name, idx, n, size, cup, mat_, jit, wide=0.55, tone=None):
        """n petals round each point of idx, as small bent quads."""
        k = len(idx); c = P[idx] + rg.normal(0, jit, (k, 3)); ax = D[idx] * 0.2 + rg.normal(0, 0.6, (k, 3)) + [0, 0, 0.35]; ax /= np.linalg.norm(ax, axis=1, keepdims=True); a1 = np.cross(ax, [0.3, 0.9, 0.1]); a1 /= np.linalg.norm(a1, axis=1, keepdims=True); a2 = np.cross(ax, a1); sz = size * rg.uniform(0.75, 1.2, k)
        VV, FF, TT = [], [], []; j0 = 0; sp = rg.uniform(0, 6.3, k)
        for j in range(n):
            t = sp + j * 2 * np.pi / n; dr = np.cos(t)[:, None] * a1 + np.sin(t)[:, None] * a2; sd = np.cross(ax, dr); u = lambda f, w, z: c + sz[:, None] * (dr * f + sd * w + ax * z)      # noqa: E731
            VV.append(np.stack([u(0.06, 0, 0), u(0.62, -wide / 1.6, cup * 0.6), u(1.0, 0, cup), u(0.62, wide / 1.6, cup * 0.6)], 1).reshape(-1, 3)); FF.append(np.arange(4 * k).reshape(-1, 4) + j0); TT.append(np.tile([0.0, 0.7, 1.0, 0.7], k) if tone is None else np.repeat(rg.random(k), 4)); j0 += 4 * k
        s.add(mesh(name, np.concatenate(VV) + off, np.concatenate(FF), {"tone": np.concatenate(TT)}, mat_, False), layer)
    twig = np.where(lv >= 4)[0]
    if state == "buds":
        petals("buds", rg.choice(twig, 2600), 3, 0.020, 0.9, v.leaf_mat("bud", (0.50, 0.20, 0.20), (0.86, 0.62, 0.62), 0.25), 0.010, 0.8); petals("sprouts", rg.choice(twig, 1300), 2, 0.026, 0.8, v.leaf_mat("sprout", (0.20, 0.30, 0.07), (0.38, 0.48, 0.14)), 0.010, 0.35)
    else:
        petals("blossom", rg.choice(twig, 5200), 5, 0.030, 0.28, v.leaf_mat("blossom", (0.80, 0.36, 0.42), (0.95, 0.88, 0.88), 0.40), 0.018, 0.72); petals("leaves", rg.choice(np.where(lv >= 3)[0], 3600), 2, 0.055, 0.35, v.leaf_mat("newleaf", (0.13, 0.25, 0.04), (0.36, 0.50, 0.11), 0.45), 0.018, 0.34, 1)
    return tips


# ------------------------------------------------------------------ garden and field
def fence(s, x0, x1, y0, y1, layer="yard"):
    """A low fence of sticks round the tree."""
    rg = np.random.default_rng(66); C, H, R, T, Z = [], [], [], [], []

    def run(ax, ay, bx, by):
        ln = math.hypot(bx - ax, by - ay); n = int(ln / 0.15); a = math.atan2(by - ay, bx - ax)
        for k in range(n + 1):
            u = k / n; x, y = ax + (bx - ax) * u, ay + (by - ay) * u; hh = 0.52 + 0.09 * rg.random(); C.append((x, y, s.gz(x, y) + hh / 2 - 0.06)); H.append((0.017 + 0.006 * rg.random(), 0.017, hh / 2 + 0.06)); R.append((rg.normal(0, 0.05), rg.normal(0, 0.05), 0)); T.append(rg.random()); Z.append(a)
        for zz in (0.18, 0.42):
            x, y = (ax + bx) / 2, (ay + by) / 2; C.append((x, y, s.gz(x, y) + zz)); H.append((ln / 2 + 0.05, 0.016, 0.018)); R.append((0, rg.normal(0, 0.01), 0)); T.append(rg.random()); Z.append(a)
    run(x0, y0, x1, y0); run(x1, y0, x1, y1); run(x0, y1, x1, y1); run(x0, y0, x0, y1)
    s.add(blocks("fence", C, H, R, v.wood_mat("beam", (0.86, 0.60, 0.40), 0.8, (math.pi / 2, 0, 0)), r=0.010, rough=0.006, tone=T, rz=Z), layer)


def flowers(s, n, box, seed=0, layer="front", keep=None):
    rg = np.random.default_rng(1500 + seed); V, F, T, S, G = [], [], [], [], []; nv = ns = 0
    for _ in range(n):
        x, y = rg.uniform(box[0], box[1]), rg.uniform(box[2], box[3])
        if keep and not keep(x, y):
            continue
        z = s.gz(x, y); h = rg.uniform(0.14, 0.30); lean = rg.normal(0, 0.05, 2); top = np.array([x + lean[0], y + lean[1], z + h]); w = 0.004; S += [[x - w, y, z], [x + w, y, z], top + [w, 0, 0], top - [w, 0, 0]]; G.append([ns, ns + 1, ns + 2, ns + 3]); ns += 4; sz = rg.uniform(0.028, 0.045); tn = rg.random() * 0.2
        for j in range(7):
            a = j * 2 * np.pi / 7; dr, sd = np.array([math.cos(a), math.sin(a), 0.25]), np.array([-math.sin(a), math.cos(a), 0]); V += [top, top + sz * (dr * 0.6 - sd * 0.28), top + sz * dr, top + sz * (dr * 0.6 + sd * 0.28)]; T += [0.0, 0.8 + tn, 1.0, 0.8 + tn]; F.append([nv, nv + 1, nv + 2, nv + 3]); nv += 4
    s.add(mesh("flowers", V, F, {"tone": T}, v.leaf_mat("flower", (0.90, 0.55, 0.06), (0.95, 0.92, 0.82), 0.3), False), layer); s.add(mesh("stems", S, G, {"tone": 0.3}, v.leaf_mat("newleaf", (0.13, 0.25, 0.04), (0.36, 0.50, 0.11), 0.45), False), layer)


def path_x(y):
    return DOOR[0] + 0.55 * np.sin((y - FRONT) / 5.2) * np.clip((FRONT - y) / 6, 0, 1)


def oil_lamp(s, x, y, z, layer="house"):
    """A small clay oil lamp on the window sill (its flame is drawn in the film, so that it can tremble)."""
    if "lampclay" not in v._M:
        mat = bpy.data.materials.new("lampclay"); N, L = nodes(mat); N["Principled BSDF"].inputs["Base Color"].default_value = (0.36, 0.17, 0.085, 1); v._M["lampclay"] = mat
    o = v.lathe("oil", [(0.0, 0.0), (0.055, 0.0), (0.05, 0.012), (0.085, 0.040), (0.092, 0.058), (0.080, 0.070), (0.030, 0.066), (0.0, 0.060)], v._M["lampclay"], 28); o.location = (x, y, z); s.add(o, layer)
    c = blocks("spout", [(x - 0.105, y, z + 0.052)], [(0.045, 0.020, 0.014)], [(0, 0.25, 0)], v._M["lampclay"], r=0.012, rough=0.0); s.add(c, layer)


def yard(s, state="bare", lamp=5.0, green=0.75, tint=(1.18, 1.14, 0.92), hills=(0.30, 0.27, 0.45), glow=0.6):
    v.land(s, tint, hills, glow, green, road=False)
    at = v.house(s, HX, HY, HW, HD, HH, 0.0, [(0, DOOR[0] - HX, DOOR[1], DOOR[2], "shut")], [(0, WIN[0] - HX, WIN[1], WIN[2], WIN[3], lamp), (3, 0.6, 1.75, 0.55, 0.6, 0)], "house", 21, 0.045, (1.66, 1.50, 1.30), 0.22, 2.95, bars=False, shutters=True)
    if lamp:
        oil_lamp(s, WIN[0] + 0.10, FRONT + 0.02, s.gz(HX, HY) + WIN[1] + 0.012)
    v.house(s, -13.5, 26, 6, 5, 3.0, 0.2, [], [], "far", 31, 0.10, worn=0.3, beams=2.5); v.house(s, 13.0, 30, 7, 5, 3.2, -0.2, [], [], "far", 32, 0.10, worn=0.3, beams=2.7)
    for k, (x, y, h) in enumerate(((-9.5, 22.0, 7.2), (-7.2, 25.0, 6.0), (8.5, 21.0, 7.8), (11.0, 24.0, 6.2), (-17.0, 29.0, 7.0))):
        v.palm(s, x, y, h, k, "far")
    # the path to the door: bare earth stones along it, a jar by the door
    v.jar(s, DOOR[0] + 1.02, FRONT - 0.30, 0.68, 5, "house"); v.jar(s, DOOR[0] + 1.42, FRONT - 0.42, 0.48, 6, "house")
    fence(s, TREE[0] - 1.35, TREE[0] + 1.35, TREE[1] - 0.95, TREE[1] + 1.05); tree(s, *TREE, state)
    rg = np.random.default_rng(77); cams = [c[0] for c in SHOTS.values()] + [(-3.9, -3.3, 2.0)]; tpl = v.tuft_models(s); n = 0
    while n < 2100:
        x, y = rg.uniform(-7, 7.5), rg.uniform(-12.8, 6); q = abs(x - path_x(y)); near = min(math.hypot(x - c[0], y - c[1]) for c in cams)
        if (y < FRONT and q < 0.75) or near < 3.1 or (HX - HW / 2 - 0.1 < x < HX + HW / 2 + 0.1 and y > FRONT - 0.1) or fbm(np.array([x * 0.35]), np.array([y * 0.35 + 6]))[0] < 0.37:
            n += 0.2; continue
        o = tpl[rg.integers(len(tpl))]; s.put(o, x, y, rg.uniform(0.12, 0.36) / o["size"][2], rg.uniform(0, 6.3), 0.02, (rg.normal(0, 0.1), rg.normal(0, 0.1)), "front"); n += 1
    v.pebbles(s, 90, (1.5, 5.5, -13, FRONT), 5, (0.04, 0.14), "back", keep=lambda x, y: 0.55 < abs(x - path_x(y)) < 1.0)
    if state == "blossom":
        flowers(s, 420, (-8, 8, -9.5, 1.0), 1, keep=lambda x, y: abs(x - path_x(y)) > 0.85 and min(math.hypot(x - c[0], y - c[1]) for c in cams) > 2.6)
    return at


def greener(k=0.6, col=(0.22, 0.36, 0.08, 1)):
    lib3d.recolor(v._M["tufts"], k, col, 1.0)


def build(s):
    yard(s)
    s.lamp((WIN[0], FRONT + 0.06, 1.95), 12, (1.0, 0.56, 0.24), 0.12); s.lamp((WIN[0], FRONT - 0.9, 1.75), 10, (1.0, 0.56, 0.24), 0.45)
    s.light(hdr="qwantani_dusk_2_puresky", turn=100, seen=0.66, fill=0.62, sun=0, sky_tint=(0.66, 0.78, 1.16), exposure=0.30); v.add_moon((-0.10, 0.93, 0.262), 0.95); v.haze((0.22, 0.20, 0.36), 120, 0.6)
