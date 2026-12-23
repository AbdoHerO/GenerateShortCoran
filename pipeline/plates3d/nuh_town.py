"""The settlement of the people of Nuh (71:2-9, 11:27-33): low houses of field stone and mud, their almost flat roofs of reed under a layer of mud, on an open plain.

Base set for render3d.py; the films use its hours: nuh_day.py and nuh_night.py (Part 1), nuh_late.py (Part 2). Another place than Musa's
village (mud brick, flat roofs, palms) and the town of Yunus (tall clay, a gate, the sea): here everything is low and wide, dry stone walls,
thorn trees, the plain to the horizon. The tafsirs do not name the place, so nothing here points to a known one. Only places and
objects: no person, no idol or shrine, no ship, no water in view, nothing of a later time.

Plan (metres; x right, y away): the open square lies around the origin. At its far side, on the right, the long house of the chiefs stands on a
stone terrace with five steps (front edge y = 9.2, middle x = 5.6). West: a house and a low wall in the shade of a tree, where simple men
can sit. East of the square, around x = 25.5: a quiet lane with one door at its end. A track comes from the plain in the south.
"""
import math
import sys

import numpy as np

import lib3d
import village3d as v
from lib3d import attr, bpy, fbm, mixc, nodes, ramp
from town3d import _path, boxes, paint, smooth, sticks

SEA = False
GRID = (-40, -58)
ss = lambda q: np.clip(q, 0, 1) ** 2 * (3 - 2 * np.clip(q, 0, 1))             # noqa: E731
STEPS = dict(x=5.6, y=9.2, w=5.4, n=5, run=0.36, rise=0.19)                    # the steps: middle, front edge of the terrace, width; they come towards -y
TOP = STEPS["n"] * STEPS["rise"]                                              # the terrace's height


def ground(x, y):
    """A plain: almost flat where people are, soft swells far out."""
    x, y = np.asarray(x, float), np.asarray(y, float); r = np.hypot(x - 6, y)
    return 0.10 * (fbm(x * 0.13 + 7, y * 0.13 + 3, 3) - 0.5) + 0.03 * (fbm(x * 0.8, y * 0.8 + 9, 3) - 0.5) + 2.2 * (fbm(x * 0.02 + 5, y * 0.02 + 2, 3) - 0.5) * ss((r - 45) / 90)


v.ground = ground
_g = lambda x, y: float(ground(np.array([float(x)]), np.array([float(y)]))[0])  # noqa: E731


def view(c, to, hz, fov, over):
    """A camera at (x, y, metres above the ground), turned to the point `to`, with the horizon at the height hz of the picture (0 top)."""
    z = _g(c[0], c[1]) + c[2]; k = math.hypot(to[0] - c[0], to[1] - c[1]); return ((c[0], c[1], z), (to[0], to[1], z - k * (1 - 2 * hz) * math.tan(math.radians(fov / 2))), fov, over)


CAMS = {
    "c1": view((-7.6, -35.0, 3.0), (-0.4, -2.0), 0.41, 56, (1.56, 1.16)),       # from the plain: the wide settlement, the track
    "q1": view((-0.8, -12.0, 2.05), (0.9, 9.0), 0.36, 56, (1.56, 1.16)),        # the open square
    "l1": view((25.9, -9.5, 1.95), (25.4, 6.7), 0.36, 56, (1.34, 1.14)),        # the lane with one door
    "t1": view((0.6, 0.8, 1.80), (4.2, 9.4), 0.38, 56, (1.52, 1.16)),          # the steps of the chiefs' house, bare ground on the left
    "w1": view((5.2, 7.4, 2.45), (-4.6, -11.5), 0.38, 56, (1.40, 1.15)),       # the other way, from the steps: the bare ground and the open plain
    "u1": view((3.6, -8.0, 1.95), (-6.6, 3.4), 0.36, 56, (1.40, 1.14)),         # the low wall in the shade
}
MARKS = {"c1": [(14, 0.4)], "q1": [(10.2, -0.5), (11.6, 2.1)], "l1": [(12.5, 0.2)], "t1": [(8.4, -1.35)], "w1": [(9.5, 0.2)], "u1": [(9.0, 0.9), (11.6, -1.3)]}
WANT = [k for k in CAMS if k in sys.argv] or list(CAMS)


def seen(x, y, size=5.0):
    """How near the closest camera of WANT is that sees the place (or its shadow); 1e9: no one does."""
    best = 1e9
    for k in WANT:
        (cx, cy, _), (tx, ty, _), fov, over = CAMS[k]; a = math.atan2(ty - cy, tx - cx); f = (x - cx) * math.cos(a) + (y - cy) * math.sin(a); r = abs((x - cx) * math.sin(a) - (y - cy) * math.cos(a)); q = math.hypot(x - cx, y - cy)
        if q < 16 + size or (f > 0 and r < f * math.tan(math.radians(fov / 2)) * 0.5625 * over[0] + size + 7):
            best = min(best, q)
    return best


# ------------------------------------------------------------------ materials
def field_stone():
    """Rough field stones, grey to ochre, with dust."""
    if "field" in v._M:
        return v._M["field"]
    mat = bpy.data.materials.new("fieldstone"); N, L = nodes(mat); b = N["Principled BSDF"]; b.inputs["Roughness"].default_value = 0.95; b.inputs["Specular IOR Level"].default_value = 0.12
    bw = N.new("ShaderNodeRGBToBW"); L.new(v._box(N, L, "rocky_terrain_02_diff.jpg", 0.55), bw.inputs[0]); g = ramp(N, L, bw.outputs[0], [(0.05, (0.45, 0.45, 0.45)), (0.30, (1.0, 1.0, 1.0)), (0.65, (1.5, 1.5, 1.5))])      # only its light and dark: the photo has green moss
    col = mixc(N, L, 1.0, g, ramp(N, L, attr(N, "tone"), [(0.0, (0.175, 0.135, 0.100)), (0.35, (0.270, 0.205, 0.145)), (0.7, (0.360, 0.285, 0.205)), (1.0, (0.440, 0.370, 0.290))]), "MULTIPLY")
    col = mixc(N, L, v._rng(N, L, v._noise(N, L, 2.2, 5), 0.48, 0.70, 0.0, 0.45), col, (0.40, 0.29, 0.185, 1)); col = mixc(N, L, attr(N, "dark"), col, (0.03, 0.02, 0.012, 1)); L.new(col, b.inputs["Base Color"])
    L.new(v._bump(N, L, v._noise(N, L, 9, 7), 0.7, 0.03, v._bump(N, L, v._box(N, L, "rocky_terrain_02_disp.jpg", 0.55, True), 0.6, 0.03)), b.inputs["Normal"]); v._M["field"] = mat
    return mat


def reed_mat():
    """Old reed: long fibres down the slope (`vv`), grey where the weather lies on it."""
    if "thatch" in v._M:
        return v._M["thatch"]
    mat = bpy.data.materials.new("thatch"); N, L = nodes(mat); b = N["Principled BSDF"]; b.inputs["Roughness"].default_value = 0.92; b.inputs["Specular IOR Level"].default_value = 0.18

    def vec(a, c):
        cb = N.new("ShaderNodeCombineXYZ")
        for i, (nm, k) in enumerate((("uu", a), ("vv", c))):
            m = N.new("ShaderNodeMath"); m.operation = "MULTIPLY"; m.inputs[1].default_value = k; L.new(attr(N, nm), m.inputs[0]); L.new(m.outputs[0], cb.inputs[i])
        return cb.outputs[0]
    f1, f2 = v._noise(N, L, 1.0, 5, vec(26, 1.5)), v._noise(N, L, 1.0, 3, vec(75, 3.0)); mx = N.new("ShaderNodeMath"); mx.operation = "MULTIPLY_ADD"; mx.inputs[1].default_value = 0.45; L.new(f2, mx.inputs[0]); L.new(f1, mx.inputs[2])
    col = ramp(N, L, mx.outputs[0], [(0.48, (0.115, 0.078, 0.042)), (0.66, (0.30, 0.215, 0.118)), (0.84, (0.52, 0.40, 0.235))]); col = mixc(N, L, v._rng(N, L, v._noise(N, L, 1.0, 4, vec(0.9, 0.7)), 0.46, 0.68, 0.0, 0.62), col, mixc(N, L, 1.0, col, (0.80, 0.86, 0.94, 1), "MULTIPLY"))
    st = N.new("ShaderNodeVectorMath"); st.operation = "SCALE"; L.new(col, st.inputs[0]); L.new(attr(N, "st"), st.inputs["Scale"]); L.new(st.outputs[0], b.inputs["Base Color"]); L.new(v._bump(N, L, mx.outputs[0], 0.9, 0.035), b.inputs["Normal"]); v._M["thatch"] = mat
    return mat


# ------------------------------------------------------------------ builders
def laid(rg, a, b, z0, z1, lo=0.22, hi=0.52, row=(0.13, 0.23)):
    """Stones laid in uneven rows on the strip a..b, z0..z1: (middle, height, half length, half height)."""
    out, z = [], z0
    while z < z1 - 0.05:
        h = rg.uniform(*row); u = a
        while u < b - 0.02:
            w = min(rg.uniform(lo, hi) * (0.75 + h * 1.6), b - u)
            if b - u - w < lo * 0.5:
                w = b - u
            hh = h * rg.uniform(0.86, 1.05); out.append((u + w / 2, z + hh / 2, w / 2 - 0.008, hh / 2 - 0.004)); u += w
        z += h
    return out


def stones(s, name, Q, layer, seed, rough=0.030, r=0.05):
    """Q: (x, y, z, half x, half y, half z, turn)."""
    rg = np.random.default_rng(seed); Q = np.array(Q, float); k = len(Q)
    return s.add(v.blocks(name, Q[:, :3], Q[:, 3:6], rg.normal(0, 0.030, (k, 3)), field_stone(), r=r, rough=rough, tone=rg.random(k), rz=Q[:, 6], seed=seed), layer)


def drystone(s, pts, h=0.95, layer="houses", seed=0, t=0.21):
    """A low wall of field stones without mortar, through the points (x, y)."""
    q = min(seen(x, y, 3) for x, y in pts)
    if q > 1e8:
        return
    rg = np.random.default_rng(2000 + seed); Q = []; big = 1.0 if q < 30 else 1.7
    for (ax, ay), (bx, by) in zip(pts[:-1], pts[1:]):
        ln = math.hypot(bx - ax, by - ay); a = math.atan2(by - ay, bx - ax); top = h * rg.uniform(0.90, 1.08)
        for u, z, hu, hz in laid(rg, 0, ln, -0.06, top, 0.24 * big, 0.55 * big, (0.13 * big, 0.23 * big)):
            if z > top - 0.22 and rg.random() < 0.22:
                continue                                                                                        # a stone missing on top
            x, y = ax + (bx - ax) * u / ln, ay + (by - ay) * u / ln; Q.append((x, y, s.gz(x, y) + z, hu, t * rg.uniform(0.86, 1.1) * (1.12 - 0.25 * z / h), hz, a))
    stones(s, f"dry{seed}", Q, layer, seed)


def mudcap(s, x, y, w, d, z, rz, rise, over, layer, seed, tint, th=0.15, step=0.10):
    """The mud on the reed: a smooth uneven layer over the whole roof, thin and rounded at its edge; only the ends of the reeds stay seen."""
    L2, D2 = w / 2 + over * 0.8 - 0.13, d / 2 + over - 0.13; u = np.linspace(-L2, L2, max(16, int(2 * L2 / step))); q = np.linspace(-1, 1, max(20, int(2 * D2 / step))); U, V = np.meshgrid(u, q * D2, indexing="ij")
    ed = np.minimum(L2 - np.abs(U), D2 - np.abs(V)) + 0.07 * (fbm(U * 1.3 + seed, V * 1.3 + 5, 3) - 0.5); rnd = np.sqrt(np.clip(1 - (1 - np.clip(ed / 0.13, 0, 1)) ** 2, 0, 1)); sag = -0.07 * (1 - (U / L2) ** 2)
    top = z + rise * (1 - np.abs(V / (d / 2 + over)) ** 1.22) + sag - 0.03 + (th + 0.03) * rnd + 0.07 * (fbm(U * 0.5 + 3 * seed, V * 0.7, 3) - 0.5) + 0.022 * (fbm(U * 2.6, V * 2.6 + seed, 3) - 0.5); c, sn = math.cos(rz), math.sin(rz)
    P = np.stack([x + U * c - V * sn, y + U * sn + V * c, top], -1).reshape(-1, 3); st = 0.86 + 0.34 * (fbm(U * 0.45 + 7 * seed, V * 0.6, 4) - 0.5) - 0.16 * (1 - rnd); s.add(v.mesh(f"mud{seed}", P, v.quads(*U.shape), {"st": st.ravel(), "wr": -1.0, "hole": 0, "uu": U.ravel(), "vv": V.ravel(), "dark": 0}, v.clay_mat(f"clay{seed % 3}", tint, 0.0)), layer)


def thatch(s, x, y, w, d, z, rz, rise, over, layer, seed, th=0.17, fringe=True, step=0.10):
    """The reeds of a low roof on poles: laid over the house, uneven edge. z: its underside at the eaves."""
    rg = np.random.default_rng(3000 + seed); L2, D2 = w / 2 + over * 0.8, d / 2 + over; nu = max(12, int(2 * L2 / step)); u = np.linspace(-L2, L2, nu); vv = np.linspace(-1, 1, max(26, int(2 * D2 / step / 0.7))); f = lambda q: rise * (1 - np.abs(q) ** 1.22)      # noqa: E731
    U, V = np.meshgrid(u, vv, indexing="ij"); slope = np.abs(V) * D2; sag = -0.07 * (1 - (U / L2) ** 2) * (1 - 0.5 * np.abs(V)) + 0.10 * (fbm(U * 0.5 + seed, V * 1.4 + 3, 3) - 0.5); course = 0.62; saw = (slope / course) % 1.0
    top = z + f(V) + th + sag + 0.045 * saw + 0.05 * (fbm(U * 2.2 + 9, V * 3 + seed, 3) - 0.5) - 0.13 * ss((np.abs(V) - 0.93) / 0.07) - 0.10 * ss((np.abs(U) - L2 + 0.16) / 0.16)
    edge = 1 + 0.030 * (fbm(U * 1.8 + 3 * seed, V * 0 + 4, 3) - 0.5) * (np.abs(V) > 0.8); Yt = V * D2 * edge; bot = z + f(V) + sag
    loop = np.concatenate([np.stack([U, Yt, top], -1), np.stack([U, Yt * 0.985, bot], -1)[:, ::-1]], 1); m = loop.shape[1]; ends = [loop[:1] * [1, 0.98, 1], loop, loop[-1:] * [1, 0.98, 1]]
    for e in (0, 2):
        c = ends[e]; mid = c.copy(); mid[..., 2] = (c[..., 2] + c[:, ::-1][..., 2]) / 2; ends[e] = mid
    P = np.concatenate(ends).reshape(-1, 3); c, sn = math.cos(rz), math.sin(rz); W = np.c_[x + P[:, 0] * c - P[:, 1] * sn, y + P[:, 0] * sn + P[:, 1] * c, P[:, 2]]
    half = len(vv); st = np.concatenate([0.80 + 0.32 * saw + 0.0 * U, np.full(U.shape, 0.42)[:, ::-1]], 1); st = np.concatenate([st[:1] * 0.8, st, st[-1:] * 0.8]).ravel(); sl = np.concatenate([slope, slope[:, ::-1]], 1); sl = np.concatenate([sl[:1], sl, sl[-1:]]).ravel()
    del half; s.add(v.mesh(f"roof{seed}", W, v.quads(nu + 2, m, True), {"uu": P[:, 0] + 3.1 * seed, "vv": sl, "st": st}, reed_mat()), layer)
    g = lambda a, b: (x + a * c - b * sn, y + a * sn + b * c)                                                    # noqa: E731
    if fringe:                                                                                                  # loose reeds along the two eaves
        C, S, R, T = [], [], [], []
        for sg in (-1, 1):
            for a in np.arange(-L2 + 0.05, L2 - 0.05, 0.030 if fringe == "near" else 0.06):
                ln = rg.uniform(0.07, 0.17); px, py = g(a, sg * (D2 - 0.05 + 0.4 * ln)); C.append((px, py, z + 0.02 + rg.uniform(0.0, th * 0.72))); S.append((0.011, ln, 0.011)); R.append((-sg * rg.uniform(0.25, 0.65), 0, rg.normal(0, 0.10))); T.append(rg.random())
        s.add(v.blocks(f"fringe{seed}", C, S, R, v.wood_mat("reed", (1.75, 1.32, 0.74), 1.3), r=0.006, rough=0.004, tone=T, rz=np.full(len(C), rz), seed=seed), layer)
        C, H = [], []                                                                                           # the poles under it, their ends seen
        for sg in (-1, 1):
            for a in np.arange(-w / 2 + 0.25, w / 2 - 0.1, 0.62):
                C.append((*g(a + rg.normal(0, 0.05), sg * (d / 2 + over * 0.30)), z + 0.02 + 0.02 * rg.normal())); H.append((0.052, over * 0.62 + 0.2, 0.050))
        for sg in (-1, 1):
            C.append((*g(sg * (w / 2 + over * 0.45), 0), z + rise - 0.02)); H.append((over * 0.62, 0.075, 0.075))
        sticks(s, f"poles{seed}", C, H, layer, [rz] * len(C), (0.74, 0.55, 0.38), seed)


def cot(s, x, y, w, d, h, rz, layer, seed, tint=(1.50, 1.24, 0.96), doors=(), windows=(), stone=0.9, rise=None, over=0.55, z=None, door_layer=None, sides=(0, 1, 3), reeds=None):
    """A low house: mud walls on a foot of field stones (stone: its height; 9: up to the roof), a wide reed roof. Returns at(side, offset, out, height)."""
    q = seen(x, y, w * 0.7); g = s.gz(x, y) if z is None else z; r = 0.24 if rise is None else rise
    if q > 1e8:
        return lambda sd, o, out, zz: ((x + o * math.cos(rz) + (d / 2 + out) * math.sin(rz), y + o * math.sin(rz) - (d / 2 + out) * math.cos(rz), g + zz), rz)
    step = float(np.clip(0.0038 * q, 0.06, 0.26)); at = v.house(s, x, y, w, d, h, rz, doors, windows, layer, seed, step, tint, 0.0, 0, door_layer=door_layer, z=g, bars=False)
    if q < 75 and stone:
        rg = np.random.default_rng(1000 + seed); Q = []; k = 1.0 if q < 34 else 1.7
        for sd in sides:
            ln = w if sd in (0, 2) else d; cut = [(a[1] - a[2] / 2 - 0.02, a[1] + a[2] / 2 + 0.02, -1, a[3]) for a in doors if a[0] == sd] + [(a[1] - a[3] / 2 - 0.04, a[1] + a[3] / 2 + 0.04, a[2] - 0.06, a[2] + a[4] + 0.1) for a in windows if a[0] == sd]
            hi = min(stone, h - 0.12); spans = sorted({-ln / 2 - 0.06, ln / 2 + 0.06, *(e for c in cut for e in c[:2])})
            for a, b in zip(spans[:-1], spans[1:]):
                if b - a < 0.05:
                    continue
                m = (a + b) / 2; zs = [(-0.08, hi)]
                for c in cut:
                    if c[0] < m < c[1]:
                        zs = [e for p0, p1 in zs for e in ((p0, min(p1, c[2])), (max(p0, c[3]), p1)) if e[1] - e[0] > 0.08]
                for z0, z1 in zs:
                    for o, zz, hu, hz in laid(rg, a, b, z0, z1, 0.22 * k, 0.52 * k, (0.13 * k, 0.24 * k)):
                        if stone < h - 0.3 and zz > hi - 0.24 and rg.random() < 0.4:
                            continue
                        p, an = at(sd, o, -0.035 + rg.normal(0, 0.016), zz); Q.append((*p, hu, 0.12, hz, an))
        if Q:
            stones(s, f"foot{seed}", Q, layer, seed)
    thatch(s, x, y, w, d, g + h - 0.14, rz, r, over, layer, seed, fringe=(("near" if q < 26 else q < 60) if reeds is None else reeds), step=max(0.07, step * 0.9))
    mudcap(s, x, y, w, d, g + h - 0.14 + 0.17, rz, r, over, layer, seed, tint, step=max(0.07, step * 0.9))
    if q < 90:                                                                                                  # the gables under the roof
        c, sn = math.cos(rz), math.sin(rz); b, t = np.meshgrid(np.linspace(-d / 2 + 0.08, d / 2 - 0.08, 40), np.linspace(0, 1, 12), indexing="ij"); zt = h - 0.14 + r * (1 - np.abs(b / (d / 2 + over)) ** 1.22) + 0.03; Z = (h - 0.35) + (zt - h + 0.35) * t
        for sg in (-1, 1):
            X = sg * (w / 2 - 0.15 - 0.02 * Z) + 0.03 * (fbm(b * 2 + seed, Z * 2, 3) - 0.5); V = np.stack([x + X * c - b * sn, y + X * sn + b * c, g + Z], -1).reshape(-1, 3); s.add(v.mesh(f"gable{seed}{sg}", V, v.quads(40, 12), {"st": 0.92 * v.stain(b.ravel(), np.full(b.size, 2.5), seed), "wr": -1.0, "hole": 0, "uu": b.ravel(), "vv": Z.ravel(), "dark": 0}, v.clay_mat(f"clay{seed % 3}", tint, 0.0)), layer)
    return at


def _thorn(seed):
    """A sidr or another plain thorn tree: a short crooked trunk, boughs on all sides, a low round uneven crown of small leaves (about 3.7 m high)."""
    rg = np.random.default_rng(5200 + seed); V, F, T, nv = [], [], [], 0; tips = []

    def tube(p, r):
        nonlocal nv
        p = np.array(p); n, m = len(p), 8; a = np.linspace(0, 2 * np.pi, m, endpoint=False); t = np.gradient(p, axis=0); t /= np.linalg.norm(t, axis=1, keepdims=True); e = np.cross(t, [0.3, 0.9, 0.1]); e /= np.linalg.norm(e, axis=1, keepdims=True); f = np.cross(t, e)
        k = r[:, None] * (1 + 0.12 * np.sin(3 * a[None] + 5 * np.linspace(0, 1, n)[:, None])); V.append((p[:, None] + (k * np.cos(a))[..., None] * e[:, None] + (k * np.sin(a))[..., None] * f[:, None]).reshape(-1, 3)); F.append(v.quads(n, m, True) + nv); T.append(np.full(n * m, rg.uniform(0.1, 0.4))); nv += n * m

    q = np.linspace(0, 1, 12); lean = rg.normal(0, 0.25, 2); base = np.stack([lean[0] * q ** 2 + 0.07 * np.sin(q * 5 + seed), lean[1] * q ** 2 + 0.06 * np.sin(q * 4), -0.1 + 1.15 * q], -1); tube(base, 0.17 - 0.06 * q)
    for k in range(13):
        az = k * 2 * np.pi / 6.5 + rg.normal(0, 0.25); L = rg.uniform(1.0, 1.75) if k < 7 else rg.uniform(0.35, 1.0); up = (rg.uniform(0.55, 1.35) if k < 7 else rg.uniform(1.5, 2.2)); p = base[-1] + np.stack([np.cos(az) * L * q ** 1.15, np.sin(az) * L * q ** 1.15, up * (1 - (1 - q) ** 1.5)], -1) + 0.05 * np.sin(q[:, None] * [7, 6, 5] + k); tube(p, 0.075 * (1 - 0.82 * q)); tips += [p[-1], p[8], p[9] + rg.normal(0, 0.35, 3) * [1, 1, 0.3]]
    LV, LF, LT, m = [], [], [], 0
    for c in tips + [base[-1] + [rg.normal(0, 0.6), rg.normal(0, 0.6), rg.uniform(0.9, 1.9)] for _ in range(8)]:
        n = 620; d = rg.normal(0, 1, (n, 3)); d /= np.linalg.norm(d, axis=1, keepdims=True); p = np.array(c) + d * (rg.random((n, 1)) ** 0.5) * [0.62, 0.62, 0.46] * rg.uniform(0.75, 1.2); p[:, 2] = np.maximum(p[:, 2], 0.95 + 0.25 * rg.random(n))
        a = rg.normal(0, 1, (n, 3)); a /= np.linalg.norm(a, axis=1, keepdims=True); b = np.cross(a, d); b /= np.linalg.norm(b, axis=1, keepdims=True) + 1e-6; ln, wd = rg.uniform(0.035, 0.065, (n, 1)), 0.016
        LV.append(np.stack([p - a * ln, p + b * wd, p + a * ln, p - b * wd], 1).reshape(-1, 3)); LF.append(np.arange(4 * n).reshape(-1, 4) + m); LT.append(np.repeat(np.clip(0.55 + 0.45 * d[:, 2] + rg.normal(0, 0.15, n), 0, 1), 4)); m += 4 * n
    if "thorn" not in v._M:
        v._M["thorn"] = v.leaf_mat("thorn", (0.075, 0.088, 0.034), (0.27, 0.27, 0.115), 0.25); v._M["bark2"] = v.wood_mat("bark2", (0.62, 0.52, 0.44), 1.1)
    return [v.mesh(f"thornbole{seed}", np.concatenate(V), np.concatenate(F), {"tone": np.concatenate(T), "dark": 0}, v._M["bark2"]), v.mesh(f"thornleaves{seed}", np.concatenate(LV), np.concatenate(LF), {"tone": np.concatenate(LT)}, v._M["thorn"])]


def thorn(s, x, y, h=3.7, seed=0, layer="far"):
    k = seed % 2
    if seen(x, y, 3) > 1e8:
        return
    if ("thorn", k) not in v._M:
        v._M["thorn", k] = _thorn(k)
    for o in v._M["thorn", k]:
        c = o.copy(); q = h / 3.7; c.location = (x, y, s.gz(x, y)); c.scale = (q,) * 3; c.rotation_euler = (0, 0, seed * 2.3); s.add(c, layer)


def terrace(s, layer="gear"):
    """The stone terrace of the chiefs' house and its steps."""
    q = STEPS; x0, x1, y0, y1 = q["x"] - 5.1, q["x"] + 5.5, q["y"], q["y"] + 8.2; g = s.gz(q["x"], q["y"]) - 0.02; rg = np.random.default_rng(41); Q = []
    boxes(s, "terrace", [((x0 + x1) / 2, (y0 + y1) / 2, g + TOP / 2 - 0.05)], [((x1 - x0) / 2 - 0.10, (y1 - y0) / 2 - 0.10, TOP / 2 + 0.045)], (1.42, 1.16, 0.88), layer, seed=9, r=0.05, rough=0.04, n=41)
    for a, b, o in ((x0, q["x"] - q["w"] / 2, 0), (q["x"] + q["w"] / 2, x1, 0)):                                 # the face beside the steps
        Q += [(u, y0 + rg.normal(0, 0.014), g + z, hu, 0.15, hz, 0.0) for u, z, hu, hz in laid(rg, a, b, -0.08, TOP - 0.01)]
    for xx in (x0, x1):
        Q += [(xx + rg.normal(0, 0.014), u, g + z, hu, 0.15, hz, math.pi / 2) for u, z, hu, hz in laid(rg, y0, y1, -0.08, TOP - 0.01)]
    for xx in (x0, q["x"] + q["w"] / 2):                                                                        # flat stones along the edge
        u = xx - 0.05; end = q["x"] - q["w"] / 2 if xx == x0 else x1 + 0.05
        while u < end - 0.1:
            w = min(rg.uniform(0.45, 0.85), end - u); Q.append((u + w / 2, y0 + 0.13, g + TOP + 0.02, w / 2 - 0.008, 0.26, 0.050, 0.0)); u += w
    for k in range(q["n"]):                                                                                     # each step: big flat stones side by side
        y = y0 - (q["n"] - 1 - k) * q["run"] + 0.10; z = (k + 1) * q["rise"]; u = q["x"] - q["w"] / 2
        while u < q["x"] + q["w"] / 2 - 0.05:
            w = min(rg.uniform(0.55, 1.05), q["x"] + q["w"] / 2 - u); w = q["x"] + q["w"] / 2 - u if q["x"] + q["w"] / 2 - u - w < 0.3 else w; Q.append((u + w / 2, y + rg.normal(0, 0.012), g + z / 2 - 0.02 + rg.normal(0, 0.006), w / 2 - 0.007, 0.30, z / 2 + 0.02, 0.0)); u += w
    stones(s, "steps", Q, layer, 77, rough=0.018, r=0.035)


def land(s, tint, hills, glow, haze=0.66):
    """The plain to the horizon, the track, very low far hills."""
    u = np.linspace(-1, 1, 640); q = np.sign(u) * (62 * np.abs(u) + 2600 * np.abs(u) ** 9); X, Y = np.meshgrid(q + 2, q - 12, indexing="ij")
    at = {"st": 1.0 - 0.28 * np.clip((fbm(X * 0.11 + 5, Y * 0.13, 5) - 0.40) / 0.25, 0, 1) + 0.30 * (fbm(X * 0.9, Y * 0.9 + 11, 4) - 0.5)}
    e = _path(X, Y, smooth(TRACK)); sq = np.maximum(np.hypot((X - 0.5) / 1.05, (Y + 0.5) * 0.98) - 9.5, 0); ln = np.maximum(np.abs(X - 25.5) - 1.2, 0) + np.maximum(np.abs(Y + 2) - 10, 0); w = np.minimum(np.minimum(e, sq), ln) + 1.1 * (fbm(X * 0.45, Y * 0.45 + 40, 3) - 0.5); at["road"] = 0.85 * np.clip((1.9 - w) / 1.3, 0, 1); at["st"] = at["st"] * (0.80 + 0.24 * at["road"])
    at["rut"] = 0.45 * np.exp(-((e - 0.6) / 0.16) ** 2) * np.clip(fbm(X * 0.8, Y * 0.5, 3) * 2 - 0.6, 0, 1) * (Y < -13)
    g = lib3d.mesh_grid("land", X, Y, ground(X, Y) - 0.03 * at["rut"], at); g.data.materials.append(v.dirt_mat(True, 0.0, tint)); s.add(g, "back")
    mat = bpy.data.materials.new("hills"); N, L = nodes(mat); b = N["Principled BSDF"]; b.inputs["Base Color"].default_value = (*[c * 0.8 for c in hills], 1); b.inputs["Roughness"].default_value = 1; em = N.new("ShaderNodeEmission"); em.inputs[0].default_value = (*hills, 1); em.inputs[1].default_value = glow; m = N.new("ShaderNodeMixShader"); m.inputs[0].default_value = haze; L.new(b.outputs[0], m.inputs[1]); L.new(em.outputs[0], m.inputs[2]); L.new(m.outputs[0], N["Material Output"].inputs[0])
    for k, (dist, hgt) in enumerate(((1300, 14), (2000, 34))):
        a, r = np.linspace(-1.7, 1.7, 500), np.linspace(0, 1, 18); A, RR = np.meshgrid(a, r, indexing="ij"); tp = hgt * (0.2 + 1.1 * fbm(A * 3.5 + 31 * k + 6, A * 0 + 2.2 * k + 1, 4)); R = dist * (1 + 0.16 * RR)
        h = lib3d.mesh_grid(f"nhill{k}", np.sin(A) * R, np.cos(A) * R, tp * np.sin(np.pi * RR) * (0.90 + 0.2 * fbm(A * 60, RR * 5 + k, 3)) - 2); h.data.materials.append(mat); s.add(h, "back")


TRACK = [(1.0, -6), (0.6, -12), (-1.5, -20), (-5.5, -29), (-7.0, -37), (-5.0, -45), (-1.5, -54), (0, -66), (-6, -90)]
TINT = ((1.50, 1.22, 0.92), (1.70, 1.42, 1.08), (1.34, 1.06, 0.80))


def town(s, lamp=0.0, door_layer=None, tint=(1.34, 1.12, 0.86), hills=(0.55, 0.52, 0.56), glow=0.6):
    """Everything. lamp: the light in a few windows (night); door_layer: a layer for the leaf of the lane's door."""
    land(s, tint, hills, glow); T, H = TINT, "houses"; w0 = lambda *a, on=0.0: (*a, lamp * on)                   # noqa: E731
    terrace(s); g = s.gz(STEPS["x"], STEPS["y"]) + TOP - 0.03
    E = cot(s, 6.0, 14.6, 8.6, 4.4, 2.75, 0.0, H, 21, T[1], [(0, -1.1, 1.20, 2.05, "shut")], [w0(0, 1.5, 1.35, 0.55, 0.55, on=1.0), w0(0, -3.1, 1.35, 0.5, 0.5, on=0.8)], stone=9, rise=0.28, over=0.6, z=g)
    if seen(5.6, 12, 5) < 1e8:                                                                                  # its porch: four posts, a beam, a lean-to of reed
        xs = (2.4, 4.4, 7.4, 9.6); sticks(s, "porch", [(x, 10.75, g + 1.22) for x in xs] + [(6.0, 10.75, g + 2.44)], [(0.085, 0.085, 1.22)] * 4 + [(4.2, 0.075, 0.085)], H, tint=(0.70, 0.52, 0.36), seed=4, r=0.05)
        n = 150; rg = np.random.default_rng(12); X = np.linspace(1.75, 10.25, n); s.add(v.blocks("porchreed", [(x, 11.45, g + 2.62 + 0.012 * rg.normal()) for x in X], [(0.030, 1.10 + 0.10 * rg.random(), 0.045) for _ in X], [(0.10 + rg.normal(0, 0.01), 0, rg.normal(0, 0.02)) for _ in X], v.wood_mat("reed", (1.75, 1.32, 0.74), 1.3), r=0.02, rough=0.008, tone=rg.random(n), seed=3), H); s.add(paint(v.blocks("porchmud", [(6.0, 11.50, g + 2.735)], [(4.28, 1.02, 0.055)], [(0.10, 0, 0)], v.clay_mat("clay1", T[1], 0.0), r=0.05, rough=0.03, seed=5, n=41), 5), H)
    for x, h in ((9.5, 0.66), (10.05, 0.50)):
        v.jar(s, x, 11.9, h, int(x * 7), H, z=g)
    # the square: houses to the left and the right of it
    A = cot(s, -7.4, 13.0, 8.8, 4.8, 2.45, 0.20, H, 22, T[0], [(0, 1.7, 1.10, 1.95, "shut")], [w0(0, -1.2, 1.25, 0.5, 0.5, on=0.9), w0(0, 3.3, 1.25, 0.42, 0.42, on=0.7)], stone=0.95)
    W = cot(s, -12.2, 2.2, 8.4, 4.8, 2.5, 1.46, H, 23, T[2], [(0, -2.2, 1.10, 1.95, "shut")], [w0(0, 1.0, 1.3, 0.5, 0.5)], stone=1.15)
    cot(s, 13.4, -2.0, 8.0, 5.0, 2.5, -1.50, H, 24, T[1], [(0, 1.9, 1.10, 1.95, "shut")], [w0(0, -1.3, 1.25, 0.5, 0.5, on=0.7)], stone=0.8)
    drystone(s, [(-8.3, -4.2), (-7.9, -1.2), (-7.7, 1.6), (-8.2, 4.6)], 0.62, "gear", 1, 0.26)                    # where simple men sit
    drystone(s, [(-15.5, -4.8), (-11.8, -5.2), (-8.4, -4.4)], 0.95, H, 2); drystone(s, [(-2.4, 14.6), (0.2, 14.9)], 0.95, H, 3)
    for k, (x, y, h) in enumerate(((-5.0, 9.6, 0.62), (-4.5, 9.9, 0.46), (-9.4, 6.0, 0.6))):
        v.jar(s, x, y, h, 11 + k, H)
    thorn(s, -8.9, 7.0, 3.9, 0, "gear"); logs(s, A, 0, 3.2)
    # the lane with one door, east of the square
    cot(s, 21.0, -1.2, 9.4, 4.6, 2.4, math.pi / 2 - 0.02, H, 25, T[0], [], [w0(0, 2.4, 1.3, 0.45, 0.45)], stone=1.3); cot(s, 30.6, 0.4, 8.6, 4.8, 2.5, -math.pi / 2 + 0.03, H, 26, T[2], [], [w0(0, -1.8, 1.3, 0.5, 0.45)], stone=0.9)
    D = cot(s, 25.7, 10.2, 7.8, 4.8, 2.6, 0.04, H, 27, T[1], [(0, -0.15, 1.15, 2.0, "both" if door_layer else "shut")], [w0(0, 2.2, 1.3, 0.5, 0.5, on=1.0)], stone=1.05, door_layer=door_layer)
    drystone(s, [(28.2, -5.2), (28.0, -9.6), (28.4, -14.0)], 1.0, H, 4); drystone(s, [(23.4, -7.0), (23.2, -10.5), (23.6, -15.0)], 0.9, H, 5); v.jar(s, *D(0, 1.0, 0.42, 0)[0][:2], 0.62, 3, H); v.jar(s, *D(0, 1.5, 0.5, 0)[0][:2], 0.44, 5, H); thorn(s, 31.2, 7.8, 3.6, 1, "far")
    # the rest: low roofs, far apart, out into the plain
    far = [(-20.5, -10.5, 1.2), (20.5, -14.0, -0.25), (-29.0, -17.0, 0.25), (17.5, -25.5, 0.9), (31.0, -21.0, -0.2), (-40, -20, 0.1), (45, -24, 0.2), (-27, 1, 0.3), (35, -11.5, 0.15), (42, -2, -1.2), (-38, -7, 0.2), (50, -13, 0.3), (-50, 4, -0.1), (62, 2, 0.1), (-64, -4, 0.2)]
    rg = np.random.default_rng(23)
    for y in np.arange(23, 74, 10.5):
        for x in np.arange(-52, 66, 12.0):
            far.append((x + rg.normal(0, 1.8) + 5 * ((y // 10.5) % 2), y + rg.normal(0, 1.6), rg.normal(0, 0.28) + (math.pi / 2 if rg.random() < 0.2 else 0)))
    for k, (x, y, rz) in enumerate(far):
        w, d, h = rg.uniform(6.4, 9.2), rg.uniform(4.4, 5.2), rg.uniform(2.2, 2.7); r = rg.random(2); cot(s, x, y, w, d, h, rz, "far", 100 + k, T[k % 3], [(0, 1.3, 1.05, 1.9, "shut")] if r[0] < 0.6 else [], [w0(0, -1.4, 1.25, 0.5, 0.5, on=0.8 if r[1] < 0.35 or (-9 < x < 3 and y < 50) else 0)] + ([w0(0, 0.15, 1.30, 0.40, 0.42, on=0.8), w0(0, 2.7, 1.30, 0.40, 0.42, on=0.7)] if -9 < x < 4 and 15 < y < 60 else []), stone=(0.8, 1.2, 9)[k % 3])
    for k, (x, y, h) in enumerate(((1.6, 21.5, 4.6), (15.6, 8.6, 4.4), (-17.0, 17.5, 5.0), (-19.5, -3.0, 4.6), (19.0, -21.5, 4.8), (-30, -14, 4.6), (12.5, 30, 5.0), (-6, 34, 4.6), (33, 24, 5.0), (46, 10, 4.6), (-44, 12, 4.8), (30, -24, 4.4))):
        thorn(s, x, y, h * 0.80, k, "far")
    for k, p in enumerate((((-24, -17), (-17.5, -18.5), (-13.0, -17.0), (-12.4, -12.5)), ((9.5, -13.5), (10.6, -18.5), (15.5, -20.0), (24, -19.0)), ((-33, -12), (-27, -14.5), (-24, -17)))):
        drystone(s, p, 0.85, "far", 10 + k)
    v.pebbles(s, 150, (-22, 20, -50, 8), 1, (0.05, 0.20), keep=lambda x, y: seen(x, y, 0.5) < 45); v.pebbles(s, 60, (18, 33, -9, 7), 2, (0.03, 0.12), keep=lambda x, y: seen(x, y, 0.5) < 30); v.pebbles(s, 70, (-9, 8, -10, 8), 3, (0.03, 0.10), keep=lambda x, y: seen(x, y, 0.5) < 30)
    gr = [q for q in ((-7.6, -4.9), (-8.6, 5.3), (-3.0, 10.6), (0.0, 9.6), (11.2, 8.6), (9.9, 3.0), (10.2, -6.4), (-9.4, -8.0), (23.9, 5.6), (28.1, 5.8), (23.6, -5.4), (28.0, -4.4), (-12.5, -21), (-3.0, -31.5), (-13.5, -33), (3.5, -37), (-15.8, -39.5), (4.2, -26), (-2.2, -42.5)) if seen(*q, 1) < 1e8]
    v.tufts(s, gr, 3, (7, 15), 0.55, (0.22, 0.52)); return D


def logs(s, at, side, o):
    """A small pile of firewood against a wall."""
    rg = np.random.default_rng(8); C, H, R = [], [], []
    for k in range(17):
        r = k // 5; p, a = at(side, o + rg.normal(0, 0.05), 0.24 + 0.17 * (k % 5 - 0.4 * r) + 0.02 * rg.normal(), 0.08 + 0.145 * r); C.append(p); H.append((0.55 + 0.12 * rg.random(), 0.058, 0.058)); R.append(a + rg.normal(0, 0.05))
    sticks(s, "logs", C, H, "houses", R, (0.72, 0.56, 0.42), 8, r=0.05)
