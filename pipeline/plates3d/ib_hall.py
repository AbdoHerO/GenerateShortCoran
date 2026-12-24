"""The stone hall of Ibrahim's people (21:51-67), Parts 3 to 5: a plain house of the same pale limestone as the houses and the old wall of Parts 1 and 2
(ib_hills.py: pale_stone, PALE, COURSE), beams of dark wood, one open door; it stands on the open land of ib_hills.py. In it, in a row along the back wall, the
things the verse calls images: here only rough blocks of grey stone, as they came from the hill. No face, no figure, no eye, no ornament, no lamp, no gift and no
altar before them, no writing: nothing that makes them look like something. Nobody is in the pictures.

ib_hall.py = the hall from inside, whole (Part 3, and Part 4 before the cut); ib_hall_broken.py = small pieces lie where the stones stood, the big one is as it
was; ib_hall_out.py = the hall from outside, by day (its stones broken: Part 5 looks in at the door). How they were broken is not told in a picture: no tool lies there.

Plan (metres; x right, y away = into the hall): the door is in the front wall, its middle (0, 0); the room is 9.6 wide and 12.4 deep. Two pairs of square pillars.
The hills are those of ib_hills.py; the gathering place of Parts 1 and 2 is 46 m to the left (-46, -8).
"""
import math
import sys

import numpy as np
from scipy.spatial import ConvexHull

import ib_hills as ib
import lib3d
import nuh_town as n
import village3d as v
from lib3d import attr, bpy, fbm, mixc, nodes, ramp

SEA, SKY = False, False
GRID = (-40, -60)
OFF = (46.0, 8.0)                                                                  # the door, seen from the lamp of Parts 1 and 2
W, D, H, T = 9.6, 12.4, 4.2, 0.62                                                   # the room: width, depth, height; how thick its walls are
DOOR = (2.3, 3.0)                                                                  # width, height
STEP = (10.35, 0.22)                                                               # the low step along the back wall: its edge (y), its height
#        x, y, half width, half depth, height, turn, seed
ROW = [(-3.95, 11.35, 0.42, 0.36, 1.30, 0.2, 3), (-2.72, 11.45, 0.46, 0.38, 1.72, -0.3, 8), (-1.42, 11.30, 0.40, 0.36, 1.12, 0.5, 14),
       (2.05, 11.35, 0.44, 0.40, 1.55, 0.1, 21), (3.15, 11.45, 0.38, 0.34, 1.05, -0.4, 27), (4.10, 11.40, 0.40, 0.34, 1.38, 0.3, 33)]
BIG = (0.32, 11.25, 0.68, 0.58, 2.50, 0.35, 43)
PILLARS = [(x, y) for x in (-2.75, 2.75) for y in (4.5, 8.4)]
ib.HILLS[:] = [(h[0] - OFF[0], h[1] - OFF[1], *h[2:]) for h in ib.HILLS]


def ground(x, y):
    """The land of ib_hills.py, level under the hall and before its door; the floor of the room is 0."""
    x, y = np.asarray(x, float), np.asarray(y, float); d = np.hypot(np.maximum(np.abs(x) - W / 2 - 0.6, 0), np.maximum(np.abs(y - D / 2) - D / 2 - 0.6, 0)); k = ib.ss((d - 0.5) / 16)
    inside = (np.abs(x) < W / 2 + T * 0.5) & (y > -T * 0.5) & (y < D + T * 0.5)
    return np.where(inside, 0.0, _raw(x, y) * k + (-0.07 + 0.05 * (fbm(x * 0.7 + 2, y * 0.7, 3) - 0.5)) * (1 - k))


def _raw(x, y):                                                                    # ib_hills.ground on the moved hills
    r = np.hypot(x + OFF[0], y + OFF[1]); a, b = x + OFF[0], y + OFF[1]
    z = 0.09 * (fbm(a * 0.14 + 4, b * 0.14 + 8, 3) - 0.5) + 0.03 * (fbm(a * 0.9, b * 0.9 + 3, 3) - 0.5) + 1.7 * (fbm(a * 0.028 + 9, b * 0.028 + 1, 3) - 0.5) * ib.ss((r - 16) / 60)
    for h in ib.HILLS:
        if ((np.abs(x - h[0]) < 1.5 * h[2]) & (np.abs(y - h[1]) < 1.5 * h[3])).any():
            z = z + ib._hill(x, y, h)[0]
    return z


def _land(x, y):                                                                   # the same, but the earth stays well below the floor and the walls
    return ground(x, y) - 0.45 * ib.ss((np.minimum(W / 2 + T - np.abs(x), D / 2 + T - np.abs(y - D / 2)) - 0.12) / 0.25)


v.ground, ib.ground = ground, _land
_g = lambda x, y: float(ground(np.array([float(x)]), np.array([float(y)]))[0])     # noqa: E731


def view(c, to, hz, fov, over):
    """A camera at (x, y, metres above the ground), turned to the point `to`, with the horizon at the height hz of the picture (0 top)."""
    z = _g(c[0], c[1]) + c[2]; k = math.hypot(to[0] - c[0], to[1] - c[1]); return ((c[0], c[1], z), (to[0], to[1], z - k * (1 - 2 * hz) * math.tan(math.radians(fov / 2))), fov, over)


INSIDE = {
    "i1": view((1.9, 1.7, 1.75), (-0.55, 11.0), 0.41, 56, (1.50, 1.16)),            # from the door: the room, the row of stones, the big one
    "i2": view((3.9, 5.6, 1.65), (-0.19, 9.99), 0.375, 54, (1.50, 1.16)),            # from the side, along the row
    "i3": view((-1.25, 9.7, 1.70), (0.55, 0.0), 0.40, 56, (1.50, 1.16)),            # the other way: the open door and the daylight, no stone in the picture
}
SHOTS = INSIDE
MARKS = {"i1": [(7.9, -0.7)], "i2": [(6.0, -1.0)], "i3": [(6.2, 0.2), (5.0, -1.3)]}


# ------------------------------------------------------------------ walls, floor, roof
def wall(s, name, a, b, out, seed, layer="back", hole=None, z0=-0.02, z1=H, off=0.0):
    """One face of a wall from a to b (x, y), looking to `out`; hole: (from, to, up to) along it."""
    rg = np.random.default_rng(3100 + seed); ln = math.hypot(b[0] - a[0], b[1] - a[1]); u = ((b[0] - a[0]) / ln, (b[1] - a[1]) / ln); rz = math.atan2(u[1], u[0]); Q = []
    for o, zz, hu, hz in n.laid(rg, 0, ln, z0, z1, ib.COURSE["lo"], ib.COURSE["hi"], ib.COURSE["row"]):
        parts = [(o - hu, o + hu)]
        if hole and zz - hz < hole[2] - 0.05:                                       # a block that meets the door is cut
            parts = [e for p, q in parts for e in ((p, min(q, hole[0])), (max(p, hole[1]), q)) if e[1] - e[0] > 0.10]
        for p, q in parts:
            m, w = (p + q) / 2, 0.15 - rg.normal(0, 0.008); Q.append((a[0] + u[0] * m - out[0] * w + out[0] * off, a[1] + u[1] * m - out[1] * w + out[1] * off, zz, (q - p) / 2 - 0.004, 0.15, hz, rz))
    ib.stones(s, name, Q, layer, seed, rough=0.020, r=0.036)


def box(s, name, c, h, mat, tone=0.3, r=0.02, layer="back", rz=0.0, seed=0):
    return s.add(v.blocks(name, [c], [h], [(0, 0, 0)], mat, r=r, rough=0.008, tone=[tone], rz=[rz], seed=seed), layer)


def dark_wood():
    if "hallwood" not in v._M:
        v._M["hallwood"] = v.wood_mat("hallwood", (0.60, 0.45, 0.33), 1.1)
    return v._M["hallwood"]


def room(s, layer="back"):
    """The hall itself, both faces of its walls."""
    w, x, y, t = DOOR[0] / 2, W / 2, D, T; st = ib.pale_stone(); hole = (x - w, x + w, DOOR[1])
    wall(s, "in_back", (-x, y), (x, y), (0, -1), 1); wall(s, "in_left", (-x, 0), (-x, y), (1, 0), 2); wall(s, "in_right", (x, 0), (x, y), (-1, 0), 3); wall(s, "in_front", (-x, 0), (x, 0), (0, 1), 4, hole=hole)
    X = x + t; wall(s, "out_front", (-X, -t), (X, -t), (0, -1), 5, hole=(X - w, X + w, DOOR[1]), z0=-0.25, z1=H + 0.45); wall(s, "out_left", (-X, -t), (-X, y + t), (-1, 0), 6, z0=-0.25, z1=H + 0.45); wall(s, "out_right", (X, -t), (X, y + t), (1, 0), 7, z0=-0.25, z1=H + 0.45); wall(s, "out_back", (-X, y + t), (X, y + t), (0, 1), 8, z0=-0.25, z1=H + 0.45)
    m = t / 2                                                                       # the earth and small stones inside the walls: no light comes through
    for k, (c, h) in enumerate((((0, y + m, H / 2), (X - 0.1, m - 0.12, H / 2 + 0.2)), ((-x - m, y / 2, H / 2), (m - 0.12, y / 2 + t - 0.1, H / 2 + 0.2)), ((x + m, y / 2, H / 2), (m - 0.12, y / 2 + t - 0.1, H / 2 + 0.2)), ((-(x + w) / 2 - 0.10, -m, H / 2), ((x - w) / 2 - 0.12, m - 0.12, H / 2 + 0.2)), (((x + w) / 2 + 0.10, -m, H / 2), ((x - w) / 2 - 0.12, m - 0.12, H / 2 + 0.2)), ((0, -m, (H + 0.4 + DOOR[1]) / 2 + 0.12), (w + 0.4, m - 0.12, (H + 0.4 - DOOR[1]) / 2 - 0.16)))):
        box(s, f"core{k}", c, h, st, 0.1, layer=layer)
    rg = np.random.default_rng(77); Q, z = [], -0.05                                 # the sides of the door
    while z < DOOR[1] - 0.05:
        hz = min(rg.uniform(*ib.COURSE["row"]), DOOR[1] - z)
        for sg in (-1, 1):
            c = rg.uniform(-0.10, 0.10); Q += [(sg * (w + 0.11), -m + (c - m + 0.02) / 2 - 0.0, z + hz / 2, (c + m) / 2 - 0.012, 0.11, hz / 2 - 0.004, math.pi / 2), (sg * (w + 0.11), -m + (c + m - 0.02) / 2, z + hz / 2, (m - c) / 2 - 0.012, 0.11, hz / 2 - 0.004, math.pi / 2)]
        z += hz
    ib.stones(s, "jambs", Q, layer, 9); wd = dark_wood()
    for k, yy in enumerate((-t + 0.12, -t / 2, -0.12)):
        box(s, f"lintel{k}", (0.02 * k, yy, DOOR[1] + 0.13), (w + 0.42, 0.145, 0.135), wd, 0.4 + 0.1 * k, layer=layer, seed=k)
    box(s, "sill", (0, -m, -0.05), (w + 0.05, m + 0.10, 0.07), st, 0.45, 0.04, layer=layer)
    for sg in (-1, 1):                                                               # the two leaves of the door, open against the wall inside
        for k in range(4):
            box(s, f"leaf{sg}{k}", (sg * (w + 0.09 + 0.02 * k + 0.14 + 0.275 * k), 0.10 + 0.02 * k, DOOR[1] / 2 - 0.02), (0.134, 0.030, DOOR[1] / 2 - 0.05), wd, 0.25 + 0.12 * k, 0.012, layer=layer, rz=sg * 0.05, seed=20 + k)
    Q, yy = [], 0.0                                                                  # the floor: flat old slabs
    while yy < y:
        h = min(rg.uniform(0.62, 1.05), y - yy); u = -x
        while u < x - 0.02:
            q = min(rg.uniform(0.7, 1.5), x - u); q = x - u if x - u - q < 0.35 else q; Q.append((u + q / 2, yy + h / 2, -0.075 + rg.normal(0, 0.006), q / 2 - 0.010, h / 2 - 0.010, 0.075, 0.0)); u += q
        yy += h
    ib.stones(s, "floor", Q, layer, 10, rough=0.010, r=0.022); box(s, "bed", (0, y / 2, -0.17), (x, y / 2, 0.10), st, 0.0, layer=layer)
    for k, (px, py) in enumerate(PILLARS):                                           # square pillars, one block on the other
        z, Q = 0.0, [(px, py, 0.09, 0.42, 0.42, 0.10, 0.0)]; z = 0.19
        while z < H - 0.62:
            h = min(rg.uniform(0.30, 0.46), H - 0.36 - z); Q.append((px + rg.normal(0, 0.008), py + rg.normal(0, 0.008), z + h / 2, 0.30, 0.30, h / 2 - 0.004, rg.normal(0, 0.012))); z += h
        Q.append((px, py, (z + H - 0.24) / 2, 0.38, 0.38, (H - 0.24 - z) / 2, 0.0)); ib.stones(s, f"pillar{k}", Q, layer, 11 + k, rough=0.016)
    for k, px in enumerate((-2.75, 2.75)):
        box(s, f"beam{k}", (px, y / 2, H - 0.12), (0.15, y / 2, 0.13), wd, 0.5, 0.03, layer=layer, seed=30 + k)
    C = [(rg.normal(0, 0.03), yy, H + 0.10) for yy in np.arange(0.35, y, 0.62)]; k = len(C)
    s.add(v.blocks("joists", C, [(x + 0.2, 0.085, 0.095)] * k, rg.normal(0, 0.008, (k, 3)), wd, r=0.04, rough=0.014, tone=rg.random(k), seed=41), layer)
    C = [(xx, y / 2, H + 0.225 + rg.normal(0, 0.006)) for xx in np.arange(-x + 0.13, x, 0.26)]; k = len(C); s.add(v.blocks("boards", C, [(0.127, y / 2 + 0.1, 0.022)] * k, np.zeros((k, 3)), wd, r=0.008, rough=0.006, tone=rg.random(k) * 0.6, seed=42), layer)
    box(s, "roof", (0, y / 2, H + 0.34), (x + t - 0.12, y / 2 + t - 0.12, 0.09), st, 0.5, layer=layer)
    Q = []                                                                           # one row round the edge of the roof
    for a, b, rz in (((-X, -t + 0.17), (X, -t + 0.17), 0), ((-X, y + t - 0.17), (X, y + t - 0.17), 0), ((-X + 0.17, -t), (-X + 0.17, y + t), math.pi / 2), ((X - 0.17, -t), (X - 0.17, y + t), math.pi / 2)):
        ln = math.hypot(b[0] - a[0], b[1] - a[1]); u = 0.0
        while u < ln - 0.05:
            q = min(rg.uniform(0.5, 0.95), ln - u); m2 = (u + q / 2) / ln; Q.append((a[0] + (b[0] - a[0]) * m2, a[1] + (b[1] - a[1]) * m2, H + 0.57, q / 2 - 0.008, 0.17, 0.12, rz)); u += q
    ib.stones(s, "edge", Q, layer, 15)
    Q, u = [], -x                                                                    # the low step
    while u < x - 0.02:
        q = min(rg.uniform(0.8, 1.4), x - u); q = x - u if x - u - q < 0.4 else q; Q.append((u + q / 2, (STEP[0] + D) / 2, STEP[1] / 2, q / 2 - 0.006, (D - STEP[0]) / 2, STEP[1] / 2, 0.0)); u += q
    ib.stones(s, "step", Q, layer, 16, rough=0.014, r=0.035)


# ------------------------------------------------------------------ the rough blocks
def grey_stone():
    """A coarse grey stone of the hills, another one than the walls: broken faces, dust on what looks up."""
    if "greystone" in v._M:
        return v._M["greystone"]
    mat = bpy.data.materials.new("greystone"); N, L = nodes(mat); b = N["Principled BSDF"]; b.inputs["Roughness"].default_value = 0.93; b.inputs["Specular IOR Level"].default_value = 0.14
    bw = N.new("ShaderNodeRGBToBW"); L.new(v._box(N, L, "rocky_terrain_02_diff.jpg", 0.62), bw.inputs[0]); g = ramp(N, L, bw.outputs[0], [(0.05, (0.55, 0.55, 0.55)), (0.30, (1.0, 1.0, 1.0)), (0.65, (1.40, 1.40, 1.40))])
    col = mixc(N, L, 1.0, g, ramp(N, L, attr(N, "tone"), [(0.0, (0.150, 0.136, 0.120)), (0.5, (0.270, 0.248, 0.220)), (1.0, (0.400, 0.368, 0.322))]), "MULTIPLY")
    up = N.new("ShaderNodeSeparateXYZ"); L.new(N.new("ShaderNodeNewGeometry").outputs["Normal"], up.inputs[0]); col = mixc(N, L, v._rng(N, L, up.outputs[2], 0.35, 0.95, 0.0, 0.50), col, (0.42, 0.36, 0.275, 1)); L.new(col, b.inputs["Base Color"])
    L.new(v._bump(N, L, v._noise(N, L, 14, 8), 0.9, 0.022, v._bump(N, L, v._box(N, L, "rocky_terrain_02_disp.jpg", 0.62, True), 0.9, 0.060)), b.inputs["Normal"]); v._M["greystone"] = mat
    return mat


def rough_block(s, x, y, hw, hd, ht, rz, seed, layer="stones", z=STEP[1]):
    """A block as it was broken from the rock: flat uneven faces, blunt edges, nothing cut into it."""
    rg = np.random.default_rng(5000 + seed); a, b = np.meshgrid(np.linspace(0, math.pi, 150), np.linspace(0, 2 * math.pi, 220, endpoint=False), indexing="ij"); d = np.stack([np.sin(a) * np.cos(b), np.sin(a) * np.sin(b), np.cos(a)], -1)
    N = [(sx * math.cos(q) - sy * math.sin(q), sx * math.sin(q) + sy * math.cos(q), t) for (sx, sy), q, t in (((1, 0), rg.normal(0, .22), rg.normal(.10, .06)), ((-1, 0), rg.normal(0, .22), rg.normal(.10, .06)), ((0, 1), rg.normal(0, .2), rg.normal(.08, .05)), ((0, -1), rg.normal(0, .2), rg.normal(.08, .05)))] + [(rg.normal(0, .16), rg.normal(0, .16), 1), (0, 0, -1)]
    dist = [1.0, 1.0, 1.0, 1.0, 1.0, 1.0]
    for _ in range(16):                                                               # the edges that broke off
        e = rg.normal(0, 1, 3); e[2] = abs(e[2]) * 0.9; e /= np.linalg.norm(e); N.append(tuple(e)); dist.append(float(np.abs(e).sum()) * rg.uniform(0.62, 0.84))
    q = np.full(d.shape[:2], 9.0)
    for m, h in zip(N, dist):
        m = np.array(m) / np.linalg.norm(m); c = d @ m; q = np.minimum(q, np.where(c > 1e-3, h / np.maximum(c, 1e-3), 9.0))
    q = q * (1 + 0.26 * (fbm(d[..., 0] * 2.6 + seed, d[..., 1] * 2.6 + d[..., 2] * 2.3 + 5, 4) - 0.5) + 0.09 * (fbm(d[..., 0] * 8 + seed, d[..., 1] * 8 + d[..., 2] * 7, 4) - 0.5)); P = d * q[..., None] * [hw, hd, ht / 2]
    t = np.clip(0.42 + 0.9 * (fbm(P[..., 0] * 2.4 + seed, P[..., 2] * 2.4 + P[..., 1], 4) - 0.5) + rg.normal(0, 0.08), 0, 1); P[..., 2] -= P[..., 2].min() + 0.02
    o = v.mesh(f"block{seed}", P.reshape(-1, 3), v.quads(150, 220, True), {"tone": t.ravel()}, grey_stone()); o.location = (x, y, z); o.rotation_euler = (0, 0, rz); return s.add(o, layer)


def pieces(s, row, layer="stones"):
    """Small pieces of the blocks on the step and the floor, each heap where its block stood. They lie; nothing hangs or falls."""
    rg = np.random.default_rng(88); V, F, T, nv = [], [], [], 0; g = 0.04; nx, ny = int((W + 0.4) / g), int(6.0 / g); X0, Y0 = -W / 2 - 0.2, D - 5.9; hm = np.zeros((nx, ny)); hm[:, int((STEP[0] - Y0) / g):] = STEP[1]
    for x, y, hw, hd, ht, _, sd in row:
        vol = 8 * hw * hd * ht / 2 * 0.62; S = [q for q in np.sort(rg.uniform(0.045, 1.0, 74) ** 2.2 * 0.24 + 0.030)[::-1]]; S = np.array(S) * (vol / (np.sum(np.array(S) ** 3) * 3.0)) ** (1 / 3) * 0.80; S = np.minimum(S, 0.27)
        for i, r in enumerate(S):
            sg = 0.16 + 0.50 * (i / len(S)) ** 0.8; px, py = x + rg.normal(0, sg * 1.05), y - 0.30 - abs(rg.normal(0, sg * 1.5)) + 0.42 * (r > 0.14); px, py = np.clip(px, -W / 2 + r + .02, W / 2 - r - .02), min(py, D - r - 0.02)
            if math.hypot(px - BIG[0], (py - BIG[1]) * 1.2) < BIG[2] + r * 0.7:       # not in the big one
                px = BIG[0] + math.copysign(BIG[2] + r + 0.05, px - BIG[0])
            p = rg.normal(0, 1, (15, 3)); p /= np.linalg.norm(p, axis=1, keepdims=True); p = p * rg.uniform(0.80, 1.05, (15, 1)) * r * [1.15, 0.95, 0.70]; hl = ConvexHull(p); a = rg.uniform(0, 6.28); c, sn = math.cos(a), math.sin(a); p = np.stack([p[:, 0] * c - p[:, 1] * sn, p[:, 0] * sn + p[:, 1] * c, p[:, 2]], -1)
            i0, i1, j0, j1 = int((px - r * 0.7 - X0) / g), int((px + r * 0.7 - X0) / g) + 1, int((py - r * 0.7 - Y0) / g), int((py + r * 0.7 - Y0) / g) + 1; at = hm[max(i0, 0):i1, max(j0, 0):j1]; base = float(np.percentile(at, 60)) if at.size else 0.0; lo, hi = p[:, 2].min(), p[:, 2].max(); p = p + [px, py, base - lo - 0.10 * r]; hm[max(i0, 0):i1, max(j0, 0):j1] = np.maximum(at, base + (hi - lo) * 0.72)
            f = hl.simplices.copy(); nm = hl.equations[:, :3]; cr = np.cross(p[f[:, 1]] - p[f[:, 0]], p[f[:, 2]] - p[f[:, 0]]); nm = np.stack([nm[:, 0] * c - nm[:, 1] * sn, nm[:, 0] * sn + nm[:, 1] * c, nm[:, 2]], -1); f[(cr * nm).sum(1) < 0] = f[(cr * nm).sum(1) < 0][:, ::-1]
            V.append(p[f].reshape(-1, 3)); F.append(np.arange(3 * len(f)).reshape(-1, 3) + nv); T.append(np.full(3 * len(f), np.clip(rg.normal(0.62, 0.16), 0, 1))); nv += 3 * len(f)
    o = v.mesh("pieces", np.concatenate(V), np.concatenate(F), {"tone": np.concatenate(T)}, grey_stone(), smooth=False); s.add(o, layer)


def row(s, broken=False, layer="stones"):
    rough_block(s, *BIG, layer=layer)
    if broken:
        pieces(s, ROW, layer)
    else:
        for q in ROW:
            rough_block(s, *q, layer=layer)


def dome():
    """What one sees of the sky through the open door from inside: pale, even, no sun and no cloud. It gives no light."""
    a, b = np.meshgrid(np.linspace(-0.2, math.pi / 2, 24), np.linspace(0, 2 * math.pi, 48, endpoint=False), indexing="ij"); P = np.stack([np.cos(a) * np.cos(b), np.cos(a) * np.sin(b), np.sin(a)], -1) * 9000
    mat = bpy.data.materials.new("paleday"); N, L = nodes(mat); e = N.new("ShaderNodeEmission"); e.inputs[0].default_value = (0.62, 0.76, 0.92, 1); e.inputs[1].default_value = 1.5; L.new(e.outputs[0], N["Material Output"].inputs[0]); o = v.mesh("dome", P.reshape(-1, 3), v.quads(24, 48, True), {}, mat)
    for k in ("diffuse", "glossy", "shadow", "transmission", "volume_scatter"):
        setattr(o, f"visible_{k}", False)
    return o


def area(s, name, loc, size, energy, col, to):
    """A soft helper light where the daylight comes from; the camera never sees it."""
    o = bpy.data.objects.new(name, bpy.data.lights.new(name, "AREA")); s.sc.collection.objects.link(o); o.data.shape = "RECTANGLE"; o.data.size, o.data.size_y = size; o.data.energy, o.data.color = energy, col; o.location = loc; o.rotation_euler = lib3d.Vector(to).to_track_quat("-Z", "Y").to_euler(); o.visible_camera = False
    return o


def outside(s, cams):
    """The open land round the hall (ib_hills.py), for the pictures that see it."""
    ib.CAMS.clear(); ib.CAMS.update(cams); ib.WANT[:] = list(cams); ib.land(s, (1.36, 1.20, 0.96), (0.60, 0.62, 0.68), 0.6); rg = np.random.default_rng(61)
    for h in ib.HILLS:
        if ib.seen(h[0], h[1], h[2]) > 1e8:
            continue
        for _ in range(int(150 / ib.ROUGH)):
            p, r, e = rg.uniform(-1, 1), rg.uniform(-1, 1), rg.random(); x, y = h[0] + p * h[2] * 1.05, h[1] + r * h[3] * 1.05
            if math.hypot(p, r) < 1.1:
                ib.rock(s, x, y, rg.uniform(1.2, 4.2), int(e * 1000)) if e < 0.42 else ib.bush(s, x, y, rg.uniform(0.7, 1.7), int(e * 1000))
    for _ in range(int(170 / ib.ROUGH)):
        x, y = rg.uniform(-70, 70), rg.uniform(-80, 60)
        if not (abs(x) < 9 and -14 < y < 16) and ib.seen(x, y, 1) < 1e8:
            ib.bush(s, x, y, rg.uniform(0.35, 0.95), int(rg.integers(1000)))


def inside(s, broken):
    if ib.ROUGH > 1:
        s.sc.render.use_simplify = True; s.sc.cycles.texture_limit_render = "1024"
    one = [k for k in SHOTS if k in sys.argv] or list(SHOTS); room(s); row(s, broken)
    if "i3" in one:
        outside(s, {"i3": INSIDE["i3"]}); s.add(dome(), "back")
    s.light(hdr="kloofendal_48d_partly_cloudy_puresky", turn=300, seen=1.0, fill=0.55, sun=6.0, sun_col=(1.0, 0.90, 0.74), sun_dir=(0.08, 0.80, -0.44), sky_tint=(0.96, 1.0, 1.03), exposure=1.75 if one == ["i3"] else 1.35)
    area(s, "daydoor", (0, 0.35, 1.7), (2.2, 2.8), 300, (0.93, 0.97, 1.0), (0.05, 1, -0.10)); area(s, "bounce", (0, 5.0, 0.35), (3.4, 5.0), 70, (1.0, 0.86, 0.66), (0, 0.15, 1)); area(s, "soft", (0, 6.0, H - 0.35), (7.5, 9.0), 46, (1.0, 0.93, 0.84), (0, 0.1, -1))
    s.sc.cycles.max_bounces = 6; s.sc.cycles.diffuse_bounces = 4; lib3d.SAMPLES = 40; v.finer(1.10, 34, ("i1", "i2"))


def build(s):
    inside(s, False)
