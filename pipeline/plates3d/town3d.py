"""The town of the people of Yunus (21:87, 37:147-148, 10:98): a wide clay town on a rise above the sea, one place for Parts 1 and 6.

Base set for render3d.py; the films use its hours: town_aft.py (Part 1), town_morn.py, town_lane.py and town_shore.py (Part 6). The toolkit of
village3d.py (clay, wood, jars, grass) with other house shapes: tall houses with pilasters, rooms on the roofs, outside stairs, roofs of
reed, a town wall with one arched gate, olive trees. The tafsirs do not name the town, so nothing here points to a known one. Only
places and objects: no person, nothing of a later time (no dome, tower, crescent, glass, iron), nothing broken or threatening.

Plan (metres; x right, y up on the map): the gate stands at the origin and looks to -y; the street goes from it to +y, up to the
square around (0, 38). Behind the square the ground rises, and the houses with it. The sea lies to the west and south-west, 20 m lower: seen
from the road on the left of the town, from inside through the gate, from above behind the roofs. The road leaves the gate, bends at
(2, -23) and goes down past the west wall to the shore. Afternoon sun from the sea side, morning sun from the land side.
"""
import math
import sys

import numpy as np

import coast
import lib3d
import village3d as v
from lib3d import attr, bpy, fbm, mixc, nodes, ramp, tex

SEA = True
GRID = (-46, -40)
_u = lambda a: (math.cos(math.radians(a)), math.sin(math.radians(a)))        # noqa: E731
N1, D1, N2, D2 = _u(235), 225.0, _u(140), 130.0                               # the two straight shores that meet west of the town
ss = lambda q: np.clip(q, 0, 1) ** 2 * (3 - 2 * np.clip(q, 0, 1))             # noqa: E731


def inland(x, y):
    """Metres from the water's edge (minus: out in the sea)."""
    return np.minimum(D1 - x * N1[0] - y * N1[1], D2 - x * N2[0] - y * N2[1]) + 16 * (fbm(x * 0.016 + 3, y * 0.016 + 8, 3) - 0.5)


def ground(x, y):
    """The town on a flat top 21 m above the sea; the land falls evenly from its edge to the water; behind the square a hill rises."""
    x, y = np.asarray(x, float), np.asarray(y, float); d = inland(x, y); e = np.hypot(np.maximum(np.maximum(2.5 * (-7 - x), x - 70), 0), np.maximum(np.maximum(-3 - y, y - 120), 0)); e = np.sqrt(e * e + 81) - 9
    h = np.where(d > 0, 21 * np.clip(d, 0, None) / (np.clip(d, 1e-3, None) + 1.7 * e), d * 0.06)
    h = h + 25 * ss((np.hypot(x * 0.8, y) - 42) / 72) * ss((x + 14) / 22) * (y > 0) * ss((178 - y) / 70)
    return h + ss(d / 25) * (0.10 * (fbm(x * 0.13 + 7, y * 0.13 + 3, 3) - 0.5) + 0.03 * (fbm(x * 0.8, y * 0.8 + 9, 3) - 0.5) + 1.6 * (fbm(x * 0.03 + 1, y * 0.03, 3) - 0.5) * ss((np.hypot(x, y - 25) - 60) / 50))


v.ground = ground                                                             # low_wall() stands on it too
_g = lambda x, y: float(ground(np.array([float(x)]), np.array([float(y)]))[0])  # noqa: E731


def view(c, to, hz, fov, over):
    """A camera at (x, y, metres above the ground), turned to the point `to`, with the horizon at the height hz of the picture (0 top)."""
    z = _g(c[0], c[1]) + c[2]; k = math.hypot(to[0] - c[0], to[1] - c[1]); return ((c[0], c[1], z), (to[0], to[1], z - k * (1 - 2 * hz) * math.tan(math.radians(fov / 2))), fov, over)


CAMS = {
    "r1": view((-14.0, -46.0, 4.6), (-10.4, -6.0), 0.40, 56, (1.70, 1.16)),     # the road: the gate on the right, the sea on the left
    "g1": view((0.5, 16.5, 2.0), (0.0, 1.0), 0.37, 56, (1.30, 1.14)),          # down the street to the gate, the road and the sea beyond
    "s1": view((2.4, 24.4, 2.1), (-0.4, 38.5), 0.36, 56, (1.46, 1.16)),        # the square
    "st": view((30.4, 14.4, 2.0), (30.2, 32.0), 0.36, 56, (1.40, 1.14)),       # a lane with doors
    "v1": view((47.0, 108.0, 19.0), (6.0, 30.0), 0.14, 54, (1.36, 1.16)),       # over the roofs to the sea
    "v2": view((56.0, 34.0, 14.0), (-10.0, 50.0), 0.26, 62, (1.36, 1.16)),      # over the roofs to the sea: the town on its ridge, no land between the houses and the water
    "b1": view((-221.3, -76.0, 2.5), (-166.8, 7.9), 0.385, 56, (1.70, 1.18)),   # the shore: the town on its hill at the right, the open sea at the left
}
MARKS = {"r1": [(19.4, -1.75), (29, -9.6)], "g1": [(8.5, 0), (13, 0.2), (26, 0.6)], "s1": [(9.4, 0.1), (11.0, -2.2), (12.2, 2.3), (14, -1.0)], "st": [(14, -1.4), (15.5, 1.6)], "b1": [(13, -0.4), (22, 1.0)]}
WANT = [k for k in CAMS if k in sys.argv] or list(CAMS)                       # only what these shots need is built, and in the detail they need


def seen(x, y, size=5.0):
    """How near the closest camera of WANT is that sees the place (or its shadow); 1e9: no one does."""
    best = 1e9
    for k in WANT:
        (cx, cy, _), (tx, ty, _), fov, over = CAMS[k]; a = math.atan2(ty - cy, tx - cx); f = (x - cx) * math.cos(a) + (y - cy) * math.sin(a); r = abs((x - cx) * math.sin(a) - (y - cy) * math.cos(a)); q = math.hypot(x - cx, y - cy)
        if q < 24 + size or (f > 0 and r < f * math.tan(math.radians(fov / 2)) * 0.5625 * over[0] + size + 11):
            best = min(best, q)
    return best


STREET = [(0, 40), (0, 26), (0, 12), (0, 0), (-0.4, -8), (-2.8, -16.5), (-8, -24), (-14, -26.5), (-20, -21.5), (-24.5, -9), (-32, 9), (-46, 29), (-62, 44), (-90, 75)]


# ------------------------------------------------------------------ materials and small builders
def paint(ob, seed=0):
    """Give a block mesh the attributes of clay_mat()."""
    me = ob.data; n = len(me.vertices); c = np.zeros(n * 3, np.float32); me.vertices.foreach_get("co", c); c = c.reshape(-1, 3); u = c[:, 0] + c[:, 1]
    for k, a in (("st", 0.94 * v.stain(u, np.full(n, 3.0), seed)), ("wr", np.full(n, -1.0)), ("uu", u), ("vv", c[:, 2])):
        me.attributes.new(k, "FLOAT", "POINT").data.foreach_set("value", np.asarray(a, np.float32))
    return ob


def boxes(s, name, C, H, tint, layer, rz=None, seed=0, r=0.05, rough=0.022, n=9):
    k = len(C); return s.add(paint(v.blocks(name, C, H, np.zeros((k, 3)), v.clay_mat("clayb", tint), r=r, rough=rough, rz=rz, seed=seed, n=n), seed), layer)


def sticks(s, name, C, H, layer, rz=None, tint=(0.80, 0.58, 0.38), seed=0, r=0.02, tilt=None):
    rg = np.random.default_rng(seed); k = len(C); return s.add(v.blocks(name, C, H, rg.normal(0, 0.012, (k, 3)) if tilt is None else tilt, v.wood_mat("stick", tint, 0.8), r=r, rough=0.006, tone=rg.random(k), rz=rz, seed=seed), layer)


def low(x, y, w, d, rz):
    """The lowest ground under a house."""
    a, b = np.meshgrid(np.linspace(-w / 2 - 0.2, w / 2 + 0.2, 24), np.linspace(-d / 2 - 0.2, d / 2 + 0.2, 8)); c, sn = math.cos(rz), math.sin(rz); return float(ground(x + a * c - b * sn, y + a * sn + b * c).min())


def rampart(s, x, y, w, d, h, rz, seed, step, tint, worn, windows=()):
    """A piece of the town wall: its top is level, its foot goes down as far as the ground does."""
    if min(seen(x + o * w * math.cos(rz), y + o * w * math.sin(rz), 7) for o in np.linspace(-0.5, 0.5, 9)) < 1e8:
        z = low(x, y, w, d, rz) - 0.1; up = _g(x, y) - z; v.house(s, x, y, w, d, h + up, rz, [], [(q[0], q[1], q[2] + up, *q[3:]) for q in windows], "gate", seed, step, tint, worn, 0, z=z, bars=False)


def big(s, x, y, w, d, h, rz, layer, seed, tint, doors=(), windows=(), pil=0, room=None, beams=0.0, worn=0.25, door_layer=None, skip=(), shutters=False):
    """A tall house: pilasters on its front (pil: metres between them), a band under the roof, a smaller room on top."""
    q = seen(x, y, w * 0.7)
    if q > 1e8:
        return lambda sd, o, out, zz: ((lambda f, lx, ly: (x + lx * math.cos(rz) - ly * math.sin(rz), y + lx * math.sin(rz) + ly * math.cos(rz), s.gz(x, y) + zz))(0, o, -d / 2 - out), rz)
    z0 = low(x, y, w, d, rz) - 0.35; g = s.gz(x, y)
    if g - z0 > 0.6:                                                                                            # on a slope: a foot of clay under the house
        boxes(s, f"foot{seed}", [(x, y, (z0 + g) / 2 + 0.1)], [(w / 2 + 0.03, d / 2 + 0.03, (g - z0) / 2 + 0.1)], tint, layer, [rz], seed, r=0.12, rough=0.05, n=17)
    step = float(np.clip(0.0030 * q, 0.06, 0.30)); roof(s, x, y, w, d, s.gz(x, y) + h - 0.40, rz, layer)
    at = v.house(s, x, y, w, d, h, rz, doors, windows, layer, seed, step, tint, worn, beams, door_layer=door_layer, bars=False, shutters=shutters); C, H, R = [], [], []
    if pil:
        n = max(2, int(round(w / pil)) + 1)
        for k in range(n):
            o = -w / 2 + 0.30 + k * (w - 0.60) / (n - 1)
            if k in skip or any(q[0] == 0 and abs(q[1] - o) < q[2] / 2 + 0.42 for q in doors) or any(q[0] == 0 and abs(q[1] - o) < q[3] / 2 + 0.34 for q in windows):
                continue
            p, a = at(0, o, 0.05, (h - 0.7) / 2); C.append(p); H.append((0.24, 0.17, (h - 0.7) / 2 + 0.2)); R.append(a)
        p, a = at(0, 0, 0.03, h - 0.52); C.append(p); H.append((w / 2 - 0.12, 0.17, 0.13)); R.append(a)
        boxes(s, f"pil{seed}", C, H, tint, layer, R, seed)
    if room:
        o, ww, hh = room; c, sn = math.cos(rz), math.sin(rz); lx, ly = o, d * 0.12; zz = s.gz(x, y) + h - 0.45
        v.house(s, x + lx * c - ly * sn, y + lx * sn + ly * c, ww, d * 0.62, hh, rz, [(0, -ww * 0.12, 0.9, 1.85, "open")] if ww > 2.8 else [], [(0, ww * 0.27, 1.2, 0.45, 0.5, 0)], layer, seed + 60, step * 1.3, tint, worn, 0, z=zz, bars=False); roof(s, x + lx * c - ly * sn, y + lx * sn + ly * c, ww, d * 0.62, zz + hh - 0.40, rz, layer)
    return at


def roof(s, x, y, w, d, z, rz, layer):
    """The flat roof of beaten earth inside the parapet."""
    if "roof" not in v._M:
        v._M["roof"] = v.dirt_mat(False, 0.0, (1.20, 1.02, 0.80))
    c, sn = math.cos(rz), math.sin(rz); w, d = w / 2 - 0.24, d / 2 - 0.24; s.add(v.mesh("roof", [(x + a * c - b * sn, y + a * sn + b * c, z) for a, b in ((-w, -d), (w, -d), (w, d), (-w, d))], [[0, 1, 2, 3]], {"st": 0.92}, v._M["roof"]), layer)


def stairs(s, at, side, o0, h, layer, tint, seed, n=13, run=0.30, wide=0.95, way=1):
    """Outside stairs along a wall, up to height h."""
    C, H, R = [], [], []
    for k in range(n):
        z = h * (k + 1) / n; p, a = at(side, o0 + way * run * (k + 0.5), wide / 2 - 0.1, z / 2); C.append(p); H.append((run / 2 + 0.01, wide / 2, z / 2 + 0.05)); R.append(a)
    boxes(s, f"stair{seed}", C, H, tint, layer, R, seed, r=0.035, rough=0.014)


def canopy(s, x, y, z, w, d, h, rz, layer, seed):
    """A roof of reed on four posts (shade on a roof or before a house)."""
    rg = np.random.default_rng(seed); c, sn = math.cos(rz), math.sin(rz); f = lambda a, b: (x + a * c - b * sn, y + a * sn + b * c); C, H, R = [], [], []      # noqa: E731
    for a, b in ((-w / 2, -d / 2), (w / 2, -d / 2), (-w / 2, d / 2), (w / 2, d / 2)):
        C.append((*f(a, b), z + h / 2)); H.append((0.045, 0.045, h / 2)); R.append(rz)
    for b in (-d / 2, d / 2):
        C.append((*f(0, b), z + h)); H.append((w / 2 + 0.2, 0.04, 0.04)); R.append(rz)
    sticks(s, f"posts{seed}", C, H, layer, R, seed=seed)
    n = int(w / 0.055); C = [(*f(-w / 2 - 0.15 + (w + 0.3) * k / n, rg.normal(0, 0.05)), z + h + 0.06 + rg.normal(0, 0.012)) for k in range(n)]
    s.add(v.blocks(f"reed{seed}", C, [(0.026, d / 2 + 0.22 + 0.10 * rg.random(), 0.018) for _ in range(n)], rg.normal(0, 0.02, (n, 3)), v.wood_mat("reed", (1.75, 1.32, 0.74), 1.3), r=0.012, rough=0.006, tone=rg.random(n), rz=np.full(n, rz), seed=seed), layer)


def awning(s, a, b, c, d, layer, seed, col=(0.62, 0.40, 0.22), col2=(0.80, 0.70, 0.52), sag=0.45, stripes=9):
    """A sheet of cloth between four points (world xyz), sagging; plain stripes."""
    u, w = np.meshgrid(np.linspace(0, 1, 60), np.linspace(0, 1, 60), indexing="ij"); a, b, c, d = (np.array(q, float) for q in (a, b, c, d))
    P = ((1 - u) * (1 - w))[..., None] * a + (u * (1 - w))[..., None] * b + (u * w)[..., None] * c + ((1 - u) * w)[..., None] * d
    P[..., 2] -= sag * np.sin(np.pi * u) * (0.35 + 0.65 * np.sin(np.pi * w)) - 0.07 * (fbm(u * 5 + seed, w * 5, 3) - 0.5)
    if ("cloth", col) not in v._M:
        m = bpy.data.materials.new("awning"); N, L = nodes(m); p = N["Principled BSDF"]; p.inputs["Roughness"].default_value = 0.95; p.inputs["Specular IOR Level"].default_value = 0.1
        k = mixc(N, L, 1.0, ramp(N, L, attr(N, "tone"), [(0.45, (*col, 1)), (0.55, (*col2, 1))]), mixc(N, L, 0.6, (1, 1, 1, 1), v._box(N, L, "hessian_230_diff.jpg", 1.6)), "MULTIPLY"); L.new(k, p.inputs["Base Color"])
        t = N.new("ShaderNodeBsdfTranslucent"); L.new(k, t.inputs[0]); x = N.new("ShaderNodeMixShader"); x.inputs[0].default_value = 0.35; L.new(p.outputs[0], x.inputs[1]); L.new(t.outputs[0], x.inputs[2]); L.new(x.outputs[0], N["Material Output"].inputs[0]); v._M["cloth", col] = m
    g = lib3d.mesh_grid(f"awning{seed}", P[..., 0], P[..., 1], P[..., 2], {"tone": (np.floor(u * stripes) % 2)}); g.data.materials.append(v._M["cloth", col]); return s.add(g, layer)


def _tree(seed):
    """An olive tree: a short twisted trunk, boughs, a wide loose crown of small grey-green leaves (about 4.4 m high)."""
    rg = np.random.default_rng(4100 + seed); V, F, T, nv = [], [], [], 0; tips = []

    def tube(p, r):
        nonlocal nv
        p = np.array(p); n, m = len(p), 9; a = np.linspace(0, 2 * np.pi, m, endpoint=False); t = np.gradient(p, axis=0); t /= np.linalg.norm(t, axis=1, keepdims=True); e = np.cross(t, [0.3, 0.9, 0.1]); e /= np.linalg.norm(e, axis=1, keepdims=True); f = np.cross(t, e)
        k = r[:, None] * (1 + 0.22 * np.sin(3 * a[None] + 5 * np.linspace(0, 1, n)[:, None])); V.append((p[:, None] + (k * np.cos(a))[..., None] * e[:, None] + (k * np.sin(a))[..., None] * f[:, None]).reshape(-1, 3)); F.append(v.quads(n, m, True) + nv); T.append(np.full(n * m, rg.uniform(0.2, 0.6))); nv += n * m

    q = np.linspace(0, 1, 12); base = np.stack([0.22 * np.sin(q * 3 + seed), 0.16 * np.sin(q * 4), -0.1 + 1.5 * q], -1); tube(base, 0.26 - 0.11 * q)
    for k in range(7):
        az = k * 0.9 + rg.normal(0, 0.2); L = rg.uniform(1.3, 2.1); up = rg.uniform(0.5, 1.5); p = base[-1] + np.stack([np.cos(az) * L * q, np.sin(az) * L * q, up * q ** 0.8 + 0.10 * np.sin(q * 6 + k)], -1); tube(p, 0.10 * (1 - 0.75 * q)); tips += [p[-1], p[7], p[9]]
    tips += [base[-1] + [0.2, 0, 1.7], base[-1] + [-0.4, 0.3, 1.5]]; LV, LF, LT, m = [], [], [], 0
    for c in tips:
        n = 420; d = rg.normal(0, 1, (n, 3)); d /= np.linalg.norm(d, axis=1, keepdims=True); p = np.array(c) + d * (rg.random((n, 1)) ** 0.45) * [0.78, 0.78, 0.52] * rg.uniform(0.8, 1.2)
        a = rg.normal(0, 1, (n, 3)); a /= np.linalg.norm(a, axis=1, keepdims=True); b = np.cross(a, d); b /= np.linalg.norm(b, axis=1, keepdims=True) + 1e-6; ln, wd = rg.uniform(0.06, 0.10, (n, 1)), 0.020
        LV.append(np.stack([p - a * ln, p + b * wd, p + a * ln, p - b * wd], 1).reshape(-1, 3)); LF.append(np.arange(4 * n).reshape(-1, 4) + m); LT.append(np.repeat(np.clip(0.5 + 0.5 * d[:, 2] + rg.normal(0, 0.15, n), 0, 1), 4)); m += 4 * n
    if "olive" not in v._M:
        v._M["olive"] = v.leaf_mat("olive", (0.085, 0.105, 0.052), (0.26, 0.29, 0.16), 0.25); v._M["bark"] = v.wood_mat("bark", (0.80, 0.70, 0.60), 1.1)
    return [v.mesh(f"bole{seed}", np.concatenate(V), np.concatenate(F), {"tone": np.concatenate(T), "dark": 0}, v._M["bark"]), v.mesh(f"leaves{seed}", np.concatenate(LV), np.concatenate(LF), {"tone": np.concatenate(LT)}, v._M["olive"])]


def tree(s, x, y, h=4.4, seed=0, layer="far", z=None):
    k = seed % 2
    if seen(x, y, 3) > 1e8:
        return
    if ("tree", k) not in v._M:
        v._M["tree", k] = _tree(k)
    for o in v._M["tree", k]:
        c = o.copy(); q = h / 4.4; c.location = (x, y, s.gz(x, y) if z is None else z); c.scale = (q,) * 3; c.rotation_euler = (0, 0, seed * 2.1); s.add(c, layer)


def gate(s, layer="gate", W=3.3, spring=2.55, H=6.1, T=2.4, L=7.4, tint=(1.80, 1.48, 1.08), seed=5):
    """The gate at the origin: a thick wall with a round arch (jambs and soffit), an arch of bricks, two wooden leaves folded back inside."""
    g = s.gz(0, 0); r = W / 2; mat = v.clay_mat("clay0", tint, 0.2); arch = lambda u: spring + np.sqrt(np.clip(r * r - u * u, 0, None))      # noqa: E731
    bump = lambda u, z: 0.10 * (fbm(u * 0.5 + 40, z * 0.5 + 5, 3) - 0.5) + 0.030 * (fbm(u * 2.6 + seed, z * 2.6, 3) - 0.5) - 0.03 * z + 0.08 * np.exp(-np.clip(z, 0, 9) / 0.25)      # noqa: E731
    cap = lambda u: H + 0.14 * (fbm(u * 0.7 + 9, u * 0 + 2.2, 3) - 0.5)                                          # noqa: E731

    def put(name, X, Y, Z, dark=0.0):
        n, m = X.shape; V = np.stack([X, Y, Z + g], -1).reshape(-1, 3); u = (X + Y).ravel(); z = Z.ravel()
        s.add(v.mesh(name, V, v.quads(n, m), {"st": v.stain(u, np.clip(z, 0, 9), seed), "wr": fbm(u * 0.55 + 7, z * 0.62 + 3, 5) - 0.66, "hole": 0, "uu": u, "vv": z + 0.4, "dark": dark}, mat), layer)
    us = {"l": np.linspace(-L / 2, -r, 40), "r": np.linspace(r, L / 2, 40), "m": -r * np.cos(np.linspace(0, np.pi, 70))}
    for k, u in us.items():
        q = np.linspace(0, 1, 120); lo = arch(u) if k == "m" else np.full(len(u), -0.4); U, Q = np.meshgrid(u, q, indexing="ij"); Z = lo[:, None] + (cap(U) - lo[:, None]) * Q
        for sg in (-1, 1):
            put(f"gate{k}{sg}", U, sg * (T / 2 + bump(U, Z)), Z)
        a = np.linspace(-1, 1, 24); U, A = np.meshgrid(u, a, indexing="ij"); put(f"gatetop{k}", U, A * (T / 2 + bump(U, cap(U)) * 1.0), cap(U) + 0.10 * (1 - A ** 4))
    pr = [(-r, z) for z in np.linspace(-0.4, spring, 40)] + [(-r * math.cos(a), spring + r * math.sin(a)) for a in np.linspace(0, math.pi, 60)[1:-1]] + [(r, z) for z in np.linspace(spring, -0.4, 40)]; pr = np.array(pr); y = np.linspace(-T / 2 - 0.05, T / 2 + 0.05, 40)
    X, Y = np.meshgrid(pr[:, 0], y, indexing="ij"); Z = np.broadcast_to(pr[:, 1:], X.shape); e = 0.04 * (fbm(Y * 1.4 + 3, Z * 1.2 + X, 3) - 0.5); put("soffit", X * (1 + e / r), Y, Z.copy(), 0.12)
    C, S, R, TN = [], [], [], []; rg = np.random.default_rng(77)                                                # the bricks of the arch, on both faces
    for sg in (-1, 1):
        for a in np.linspace(0.03, math.pi - 0.03, 27):
            C.append((-(r + 0.20) * math.cos(a), sg * (T / 2 - 0.08), g + spring + (r + 0.20) * math.sin(a))); S.append((0.21, 0.10, 0.082)); R.append((0, a if a < 9 else 0, 0)); TN.append(rg.random())
    s.add(v.blocks("archbricks", C, S, R, v.brick_mat(), r=0.015, rough=0.010, tone=TN, seed=3), layer)
    for sg in (-1, 1):                                                                                          # the leaves, open against the street walls
        C, S, TN = [], [], []
        for k in range(6):
            C.append((sg * (r + 0.06), T / 2 + 0.16 + 0.27 * k, g + 1.5)); S.append((0.035, 0.128, 1.48)); TN.append(rg.random())
        for z in (0.45, 1.5, 2.55):
            C.append((sg * (r + 0.00), T / 2 + 0.84, g + z)); S.append((0.030, 0.80, 0.075)); TN.append(0.3)
        s.add(v.blocks(f"gateleaf{sg}", C, S, np.zeros((len(C), 3)), v.wood_mat("door", (0.92, 0.58, 0.36), 0.62), r=0.010, rough=0.004, tone=TN, seed=9), layer)


def sea_mat(near=(0.075, 0.185, 0.205), mid=(0.036, 0.105, 0.150), deep=(0.022, 0.066, 0.108)):
    mat = bpy.data.materials.new("hills_sea"); N, L = nodes(mat); b = N["Principled BSDF"]; co = N.new("ShaderNodeTexCoord").outputs["Object"]
    col = mixc(N, L, attr(N, "foam"), ramp(N, L, attr(N, "depth"), [(0.0, near), (0.25, mid), (1.0, deep)]), (0.86, 0.88, 0.86, 1)); L.new(col, b.inputs["Base Color"]); b.inputs["IOR"].default_value = 1.33; b.inputs["Roughness"].default_value = 0.16; prev = None
    for sc, st, di in ((0.10, 0.5, 1.0), (0.5, 0.45, 0.26), (2.4, 0.35, 0.05)):
        n = N.new("ShaderNodeTexNoise"); n.inputs["Detail"].default_value = 4; n.inputs["Scale"].default_value = sc; L.new(co, n.inputs[0]); p = N.new("ShaderNodeBump"); p.inputs["Strength"].default_value, p.inputs["Distance"].default_value = st, di; L.new(n.outputs[0], p.inputs["Height"])
        if prev:
            L.new(prev, p.inputs["Normal"])
        prev = p.outputs[0]
    L.new(prev, b.inputs["Normal"]); return mat


def _path(x, y, pts):
    d = np.full(np.shape(x), 1e9)
    for (ax, ay), (bx, by) in zip(pts[:-1], pts[1:]):
        k = np.clip(((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2), 0, 1); d = np.minimum(d, np.hypot(x - ax - k * (bx - ax), y - ay - k * (by - ay)))
    return d


def smooth(pts, n=12):
    """The road as a soft curve through its points (Catmull-Rom). yn_p1.js and yn_p6.js use the same formula."""
    P = [np.array(p, float) for p in pts]; P = [2 * P[0] - P[1]] + P + [2 * P[-1] - P[-2]]; out = []
    for i in range(1, len(P) - 2):
        a, b, c, d = P[i - 1:i + 3]
        for k in range(n):
            t = k / n; out.append(tuple(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3)))
    return out + [tuple(P[-2])]


def land(s, tint, hills, glow, centre=(-2, 4), fine=62, beach=False):
    u = np.linspace(-1, 1, 640); q = np.sign(u) * (fine * np.abs(u) + 2600 * np.abs(u) ** 9); X, Y = np.meshgrid(q + centre[0], q + centre[1], indexing="ij"); d = inland(X, Y)
    at = {"st": 1.0 - 0.26 * np.clip((fbm(X * 0.11 + 5, Y * 0.13, 5) - 0.40) / 0.25, 0, 1) + 0.30 * (fbm(X * 0.9, Y * 0.9 + 11, 4) - 0.5)}
    e = _path(X, Y, smooth(STREET)); town = np.maximum(np.maximum(-11 - X, X - 64), np.maximum(0.5 - Y, Y - 104)); w = np.minimum(e, np.maximum(town, 0)) + 0.9 * (fbm(X * 0.5, Y * 0.5 + 40, 3) - 0.5); at["road"] = np.clip((2.1 - w) / 1.0, 0, 1); at["st"] = at["st"] * (0.74 + 0.30 * at["road"])
    at["rut"] = 0.75 * np.exp(-((e - 0.68) / 0.13) ** 2) * np.clip(fbm(X * 0.8, Y * 0.5, 3) * 2 - 0.5, 0, 1) * (Y < -1.5)
    g = lib3d.mesh_grid("land", X, Y, ground(X, Y) - 0.035 * at["rut"], at); 
    if beach:
        g.data.attributes.new("wet", "FLOAT", "POINT").data.foreach_set("value", np.clip((3.2 + 1.5 * fbm(X * 0.2, Y * 0.2, 3) - d) / 1.6, 0, 1).astype(np.float32).ravel())
    g.data.materials.append(coast.sand_mat() if beach else v.dirt_mat(True, 0.0, tint)); s.add(g, "back")
    u = np.linspace(-1, 1, 420); q = np.sign(u) * ((60 if beach else 300) * np.abs(u) + 9000 * np.abs(u) ** 7); X, Y = np.meshgrid(q + (centre[0] if beach else -150), q + (centre[1] if beach else 0), indexing="ij"); d = -inland(np.clip(X, -900, 900), np.clip(Y, -900, 900)); n1, n2 = fbm(X * 0.12, Y * 0.12, 4), fbm(X * 0.05 + 9, Y * 0.05, 3)
    foam = 0.75 * np.clip(1 - np.abs(d - 1.0 - 2.4 * n2) / 1.3, 0, 1) * np.clip((n1 - 0.30) / 0.2, 0, 1) 
    if beach:                                                                                                    # thin lines of foam that the small waves leave
        foam = 0.9 * np.clip(1 - np.abs(d - 0.5 - 1.5 * n2) / 0.35, 0, 1) + 0.7 * np.clip(1 - np.abs(d - 4.2 - 3 * n2) / 0.45, 0, 1) * (n1 > 0.42) + 0.4 * np.clip(1 - np.abs(d - 9 - 5 * n2) / 0.5, 0, 1) * (n1 > 0.52)
    w = lib3d.mesh_grid("sea", X, Y, np.zeros_like(X), {"depth": np.clip(d / (30 if beach else 90), 0, 1) ** 0.7, "foam": np.clip(foam, 0, 1)}); w.data.materials.append(sea_mat()); s.add(w, "back")
    mat = bpy.data.materials.new("hills"); N, L = nodes(mat); b = N["Principled BSDF"]; b.inputs["Base Color"].default_value = (*[c * 0.8 for c in hills], 1); b.inputs["Roughness"].default_value = 1; em = N.new("ShaderNodeEmission"); em.inputs[0].default_value = (*hills, 1); em.inputs[1].default_value = glow; m = N.new("ShaderNodeMixShader"); m.inputs[0].default_value = 0.66; L.new(b.outputs[0], m.inputs[1]); L.new(em.outputs[0], m.inputs[2]); L.new(m.outputs[0], N["Material Output"].inputs[0])
    for k, (dist, hgt) in enumerate(((1000, 60), (1700, 130))):                                                 # far hills, only over the land
        a, r = np.linspace(-1.35, 0.95, 500), np.linspace(0, 1, 22); A, RR = np.meshgrid(a, r, indexing="ij"); tp = hgt * (0.25 + fbm(A * 4.5 + 31 * k + 6, A * 0 + 2.2 * k + 1, 5)) * ss((0.95 - A) / 0.5); R = dist * (1 + 0.16 * RR)
        h = lib3d.mesh_grid(f"thill{k}", np.cos(A) * R, np.sin(A) * R, 18 + tp * np.sin(np.pi * RR) * (0.86 + 0.28 * fbm(A * 60, RR * 5 + k, 3))); h.data.materials.append(mat); s.add(h, "back")


# ------------------------------------------------------------------ the town
TINT = ((1.86, 1.52, 1.10), (2.05, 1.78, 1.40), (1.70, 1.32, 0.98), (1.95, 1.60, 1.20))


def town(s, morning=False, doors=False, beach=None, tint=(1.36, 1.20, 0.98), hills=(0.55, 0.50, 0.56), glow=0.6):
    """Everything. morning: the shutters are open; doors: the leaves of the lane are a layer of their own ("doors"), dark openings behind them."""
    land(s, tint, hills, glow, **({"centre": beach, "beach": True} if beach else {})); T = TINT; sh = morning; H = "houses"
    # the wall and the gate
    gate(s); rampart(s, -4.55, 0.0, 2.7, 3.5, 7.1, 0, 31, 0.06, T[0], 0.3, [(0, 0, 4.7, 0.34, 0.8, 0)]); rampart(s, 4.55, 0.0, 2.7, 3.5, 7.1, 0, 32, 0.06, T[0], 0.3, [(0, 0, 4.7, 0.34, 0.8, 0)])
    rampart(s, -9.2, 0.1, 6.8, 1.5, 3.0, 0, 33, 0.09, T[3], 0.4); rampart(s, 35.0, 0.1, 58.5, 1.5, 3.0, 0, 34, 0.16, T[3], 0.4)
    rampart(s, -12.4, 0.2, 3.0, 3.0, 4.4, 0, 35, 0.07, T[0], 0.3); rampart(s, -12.4, 45.0, 87.0, 1.5, 3.0, -math.pi / 2, 36, 0.16, T[3], 0.4)
    # the street from the gate to the square: fronts to the street (west side faces +x, east side -x)
    for k, (sg, y, w, h, tn) in enumerate(((-1, 6.8, 7.4, 4.4, 1), (-1, 14.6, 7.2, 6.2, 2), (-1, 22.0, 6.6, 4.9, 0), (1, 6.4, 6.8, 5.8, 3), (1, 13.8, 7.0, 4.3, 0), (1, 21.4, 7.2, 5.6, 1))):
        a = big(s, sg * (3.35 + 2.9), y, w, 5.8, h, -sg * math.pi / 2, H, 40 + k, T[tn], [(0, (-1.0, 1.3, 0.2, 1.2, -1.6, 0.6)[k], 1.1, 2.05, "shut")], [(0, (1.7, -1.6, -2.1, -1.4, 1.5, -2.0)[k], 1.75, 0.5, 0.6, 0), (0, (0.2, 1.4, 1.8, 0.2, 0.2, 2.2)[k], h - 1.5, 0.44, 0.6, 0)], pil=1.55 if k in (1, 3, 5) else 0, room=((0.8, 3.4, 2.5) if k in (0, 4) else None), beams=(h - 0.75) if k in (0, 2, 4) else 0, shutters=sh and k % 2 == 0)
    # the square
    A = big(s, -2.6, 52.0, 9.6, 6.0, 6.6, 0.03, H, 50, T[1], [(0, 1.75, 1.25, 2.25, "open" if morning else "shut")], [(0, -2.6, 1.9, 0.55, 0.7, 0), (0, -2.6, 4.2, 0.5, 0.8, 0), (0, 0.0, 4.2, 0.5, 0.8, 0), (0, 2.9, 4.2, 0.5, 0.8, 0)], pil=1.45, room=(-2.2, 4.0, 2.6), shutters=sh)
    canopy(s, 0.6, 51.6, s.gz(-2.6, 52) + 6.1, 3.4, 3.2, 2.1, 0.03, H, 51)
    B = big(s, 7.6, 46.6, 6.6, 6.4, 4.7, -0.42, H, 52, T[2], [(0, -1.5, 1.15, 2.1, "shut")], [(0, 1.3, 1.7, 0.6, 0.65, 0), (0, 0.2, 3.35, 0.4, 0.45, 0)], beams=4.0, room=(1.0, 3.2, 2.4), shutters=sh)
    C = big(s, -9.3, 43.6, 7.0, 6.0, 5.4, 0.58, H, 53, T[3], [(0, -1.9, 1.15, 2.1, "shut")], [(0, -0.2, 3.4, 0.5, 0.7, 0), (0, 2.5, 3.7, 0.45, 0.6, 0)], beams=4.75, shutters=False); stairs(s, C, 0, 0.0, 3.3, H, T[3], 54, 11, 0.29)
    big(s, -9.6, 33.4, 7.6, 6.0, 5.9, 1.42, H, 55, T[0], [(0, 0.8, 1.1, 2.05, "shut")], [(0, -1.8, 1.8, 0.5, 0.6, 0), (0, 2.4, 4.1, 0.45, 0.7, 0)], pil=1.6)
    big(s, 9.8, 36.4, 7.4, 6.0, 5.2, -1.38, H, 56, T[1], [(0, -1.0, 1.1, 2.05, "shut")], [(0, 1.6, 1.8, 0.5, 0.6, 0), (0, 0.8, 3.7, 0.45, 0.6, 0)], beams=4.5, shutters=sh)
    p, q = B(0, -2.6, 0.02, 2.95)[0], B(0, 2.7, 0.02, 2.95)[0]; e, f = B(0, 2.7, 2.5, 2.35)[0], B(0, -2.6, 2.5, 2.35)[0]; awning(s, p, q, e, f, H, 3)
    sticks(s, "awnposts", [(e[0], e[1], s.gz(*e[:2]) + 1.18), (f[0], f[1], s.gz(*f[:2]) + 1.18)], [(0.04, 0.04, 1.2)] * 2, H, seed=6)
    for k, (o, out) in enumerate(((0.4, 0.7), (1.0, 0.55), (1.6, 0.75))):
        x, y, _ = B(0, o, out, 0)[0]; v.jar(s, x, y, (0.72, 0.52, 0.62)[k], k, H)
    x, y, z = A(0, -1.4, 0.45, 0.2)[0]; boxes(s, "bench", [(x, y, z)], [(1.5, 0.27, 0.24)], T[1], H, [0.03], 7)
    v.jar(s, *A(0, 3.6, 0.5, 0)[0][:2], 0.66, 5, H); tree(s, -4.8, 46.2, 4.6, 0, "gear"); boxes(s, "treering", [(-4.8 + 0.95 * math.cos(a), 46.2 + 0.95 * math.sin(a), s.gz(-4.8, 46.2) + 0.12) for a in np.arange(0, 6.2, 0.52)], [(0.24, 0.13, 0.16)] * 12, T[3], "gear", [a + math.pi / 2 for a in np.arange(0, 6.2, 0.52)], 8)
    # the lane with the doors, east of the square: the same three doors stand in DOOR of yn_p6.js
    kd = "both" if doors else "shut"; dl = "doors" if doors else None
    L1 = big(s, 25.0, 29.6, 6.6, 5.6, 4.6, 0.62, H, 60, T[3], [(0, 0.7, 1.15, 2.1, kd)], [(0, -1.5, 1.75, 0.55, 0.65, 0)], beams=3.9, door_layer=dl, shutters=sh, room=(-0.8, 3.2, 2.4))
    big(s, 35.4, 31.0, 6.8, 5.8, 5.6, -0.66, H, 61, T[0], [(0, -0.9, 1.15, 2.1, kd)], [(0, 1.6, 1.8, 0.5, 0.65, 0), (0, 0.9, 3.9, 0.45, 0.7, 0)], pil=1.6, door_layer=dl, shutters=sh)
    big(s, 30.2, 44.0, 7.8, 6.0, 6.0, 0.05, H, 62, T[1], [(0, -0.7, 1.2, 2.15, kd)], [(0, 1.9, 1.85, 0.55, 0.65, 0), (0, -2.6, 4.1, 0.45, 0.7, 0), (0, 1.0, 4.1, 0.45, 0.7, 0)], beams=5.3, door_layer=dl, shutters=sh, room=(1.6, 3.6, 2.5))
    big(s, 22.0, 39.0, 6.4, 6.0, 5.4, 0.50, H, 63, T[2], [(0, 1.6, 1.1, 2.05, "shut")], [(0, -0.6, 3.6, 0.45, 0.6, 0)], pil=1.5)
    big(s, 39.6, 39.6, 6.6, 6.0, 4.4, -0.45, H, 64, T[2], [(0, -1.4, 1.1, 2.05, "shut")], [(0, 1.0, 1.75, 0.5, 0.6, 0)], beams=3.7, shutters=sh)
    v.jar(s, *L1(0, -0.6, 0.45, 0)[0][:2], 0.66, 1, H); v.jar(s, *L1(0, -1.1, 0.6, 0)[0][:2], 0.48, 2, H); tree(s, 33.9, 38.2, 4.0, 1, "gear")
    # the rest of the town: rows that climb the rise
    rg = np.random.default_rng(17); done = [(-6.2, 6.8), (6.2, 6.8), (-6.2, 14.6), (6.2, 14), (-6.2, 22), (6.2, 21.4)]; k = 100
    keep = lambda x, y: not (abs(x) < 14.5 and y < 57) and not (17.5 < x < 44 and 9 < y < 49) and math.hypot(x - 47, y - 108) > 8      # noqa: E731
    for y in np.arange(6.5, 112, 8.2):
        for x in np.arange(-6.5, 62, 7.9):
            px, py = x + rg.normal(0, 0.7) + 3.0 * ((y // 8.2) % 2), y + rg.normal(0, 0.6); w, d, h = rg.uniform(5.4, 7.0), rg.uniform(5.0, 6.0), rg.uniform(3.3, 6.4); r1, r2, r3 = rg.random(3)
            if not keep(px, py):
                continue
            big(s, px, py, w, d, h, rg.normal(0, 0.07) + (0 if y < 62 else (0 if r3 < 0.6 else math.pi)), "far", k, T[k % 4], [(0, 1.2, 1.05, 2.0, "shut")] if r1 < 0.6 else [], [(0, -1.3, 1.7, 0.5, 0.6, 0), (0, 0.4, h - 1.35, 0.42, 0.55, 0), (2, 0.8, h - 1.4, 0.45, 0.6, 0), (2, -1.2, 1.7, 0.5, 0.6, 0), (3, 0.3, h - 1.4, 0.45, 0.55, 0)], pil=1.7 if r2 < 0.45 else 0, room=((rg.uniform(-1, 1), rg.uniform(2.9, 3.6), 2.4) if r3 < 0.42 else None), beams=(h - 0.7) if r2 > 0.55 else 0)
            if r2 > 0.62 and r3 > 0.42 and seen(px, py) < 1e8:
                canopy(s, px, py, s.gz(px, py) + h - 0.4, 2.6, 2.4, 2.0, 0.0, "far", k)
            k += 1
    for k, (x, y, h) in enumerate(((13.5, 29, 5.0), (15.6, 52, 4.6), (-10.2, 26.8, 4.8), (15.8, 40, 5.2), (46.5, 46, 4.8), (12.5, 60.5, 4.6), (29, 64, 4.8), (3.5, 70, 4.8), (22, 82, 4.6), (47, 30, 5.0))):
        tree(s, x, y, h, k, "far")
    # outside: olive trees, a low field wall, dry grass, stones
    for k, (x, y, h) in enumerate(((-18.4, 7.5, 4.6), (-31.5, -12.0, 4.4), (13.5, -7.5, 4.4), (19.5, -11.0, 4.9), (-31, 6, 4.8), (-35.5, 26, 4.6), (-20, 34, 5.0), (12.0, -14.5, 3.8), (-58, 40, 5.2), (-52, 74, 5.0), (-70, 52, 4.8))):
        tree(s, x, y, h, k, "far")
    for k in range(26):                                                                                         # an olive grove between the town and the sea
        x, y = -52 + 13.5 * (k % 6) + rg.normal(0, 3.0), -62 - 13 * (k // 6) + rg.normal(0, 3.0); tree(s, x, y, rg.uniform(4.0, 5.2), k, "far")
    v.low_wall(s, [(6.4, -4.2), (6.0, -10.5), (7.6, -17.0), (12.5, -20.5), (20.0, -21.0)], 0.85, seed=4, layer="far")
    v.tufts(s, [(6.0, -23.0), (-6.6, -16.5), (-7.6, -30.4), (-13.0, -22.5), (-18.6, -31.5), (-25.5, -21.5), (3.6, -9.2), (-3.2, -7.5), (-8.8, -4.0), (-13.8, -10.5), (-16, 3), (8.5, -28), (-9.5, -35.5)], 5, (9, 16), 0.5, (0.25, 0.55))
    v.pebbles(s, 260, (-34, 20, -42, -3), 4, (0.05, 0.24), keep=lambda x, y: float(_path(np.array(x), np.array(y), smooth(STREET))) > 1.5 and math.hypot(x + 14, y + 46) > 5.0)
