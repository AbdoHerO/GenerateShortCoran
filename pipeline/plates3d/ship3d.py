"""The one ship of «موسى والخضر» (Parts 3, 4, 6), the reviewed design of mk_p3.js in 3D: a planked wooden hull with a
painted teal band, one mast, one square sail, ropes, a steering oar on the starboard quarter, a rail. 13.5 m long, 4.2 m
wide, 11.8 m high. No person, no figure, no flag, no name.

USE in a set module (toolkit: lib3d.py; textures: fetch_assets.py standard list):
    import ship3d
    ship3d.ship(s, x, y, heading, sail="full" | "slack" | "furled", plank="whole" | "out", layer="ship", scale=1.0)
  x, y, heading   middle of the hull on the water (z = 0) and where the bow points (degrees: 0 = +x, 90 = +y)
  sail            full = drawing and bellied; slack = set but hanging in soft folds; furled = rolled up on the yard
  plank           "out": the plank taken out in Part 3 is missing: starboard side, x = 1.3 .. 2.25 m forward of the middle,
                  0.14 .. 0.40 m above the water (the same place in every part; seen when the bow points to the RIGHT)
                  "layer": the same, and that one plank stands in its place as its own layer "plank" (it can come out)
  near=<layer>    puts the starboard side of the hull above the deck in a second layer. In the scene, draw that layer
                  again in over() so that the rail stands in front of the lights on deck:
                      over: (c, api, t) => c.drawImage(api.set.render(api.id, api.cam, t, ['near'], { move, ... }), 0, 0)
  brace           how far the yard is swung (degrees, 90 = along the ship); default 58, so the sail is seen from the side
  band, cloth     colour of the painted band, tint of the sail (another ship: storm3d.py); sail="reefed": half the sail rolled up
  heel, z         a lean to port in degrees (a ship aground in the shallows), a lift in metres
  hatch           "closed" (default) or "open" (needed for the light inside); inside=True leaves out the dark inner floor
                  ("wide": the floor goes on past the hull, for a camera that stands outside the port side)
  Returns the list of objects (already added to the layer).
A ship that rocks or sails is moved in the scene: move: (t) => ({ ship: { x, z, roll, pivot: [x, y, 0] } }).

    world(lx, ly, lz, x, y, heading, scale)  ship coordinates (forward, to port, up) -> world: cameras and lights on deck
    deck_z(lx)                               height of the deck in ship coordinates (1.18 m in the middle)
    outside(X, Y, x, y, heading, scale)      metres outside the hull at the waterline (numpy): foam line, a hole in the sea
    loose_plank(s, loc, rot, layer)          the plank that was taken out, as its own object (Part 3)
    inside_light(s, x, y, heading, scale)    daylight falling through the open hatch and the hole, for the interior set
Mast at 0.4 m, hatch at -2.7 .. -1.5 m, clear deck for close shots: 1 .. 4.5 m (rail, ropes and sea behind).
Inside (Part 3): floor at FLOOR (-0.62 m), 1.7 m clear under the beams: use scale 1.45 for an interior set.
"""
import math

import bpy
import numpy as np
from mathutils import Matrix, Vector

import lib3d
from lib3d import attr, fbm, mixc, nodes, ramp, srgb, tex

ZK, B, FLOOR, MAST, TOP, YARD = -1.0, 2.1, -0.62, 0.4, 11.8, 10.7
V = [0, .025, .07, .135, .21, .30, .41, .51, .61, .70, .79, .87, .935, 1.0]          # strakes, keel to sheer
HOLE_K, FR0, FRD = 6, 0.216, 0.158                                                   # the missing plank: strake, frames
FRAMES = [FR0 + k * FRD for k in range(-7, 5)]
HATCH = (-2.7, -1.5, 0.62)
BOARDS = [0, .136, .249, .37, .472, .575, .697, .80, .90, 1.0]                      # the boards inside the wood texture
rng = np.random.default_rng(71)


# ------------------------------------------------------------------ the shape of the hull (u: -1 stern .. 1 bow, v: 0 keel .. 1 sheer)
def zs(u):
    return 1.72 + np.where(u > 0, 1.03, 0.85) * np.abs(u) ** 2.2


def X(u, v):
    return u * np.where(u > 0, 5.0 + 1.9 * v ** 0.8, 4.9 + 1.7 * v ** 0.9)


def hull(u, v):
    u, v = np.broadcast_arrays(np.asarray(u, float), np.asarray(v, float))
    w = np.clip(1 - np.abs(u) ** np.where(u > 0, 2.3, 2.7), 0, 1) ** 0.8
    return np.stack([X(u, v), B * np.clip(1 - (1 - v) ** 2.2, 0, 1) ** 0.62 * w, ZK + (zs(u) - ZK) * v], -1)


def normal(u, v):
    e = 1e-3; u, v = np.broadcast_arrays(np.asarray(u, float), np.asarray(v, float))
    a = hull(np.clip(u + e, -.999, .999), v) - hull(np.clip(u - e, -.999, .999), v); b = hull(u, np.clip(v + e, .004, 1)) - hull(u, np.clip(v - e, .002, 1))
    n = np.cross(b, a); n = n / np.maximum(np.linalg.norm(n, axis=-1, keepdims=True), 1e-9)
    return n * np.where(n[..., 1:2] < 0, -1, 1)


_U = np.linspace(-0.999, 0.999, 401)


def half_beam(x, z):
    """Half the width of the hull at (x, z), 0 outside."""
    v = np.clip((np.broadcast_to(z, _U.shape) - ZK) / (zs(_U) - ZK), 0, 1) if np.ndim(z) == 0 else None
    p = hull(_U, v); return np.interp(x, p[:, 0], p[:, 1], left=0, right=0)


def deck_z(x):
    return 1.18 + 0.30 * np.abs(np.asarray(x, float) / 6.7) ** 2.2


def deck_half(x):
    v = (deck_z(X(_U, .8)) - ZK) / (zs(_U) - ZK); p = hull(_U, v)
    return np.interp(x, p[:, 0], p[:, 1], left=0, right=0)


# ------------------------------------------------------------------ mesh builder: boards and spars with the grain along them
class Mesh:
    def __init__(self):
        self.v, self.f, self.uv, self.t, self.n = [], [], [], [], 0

    def add(self, P, F, UV, tone):
        self.v.append(P.reshape(-1, 3)); self.f.append(np.asarray(F) + self.n); self.uv.append(UV.reshape(-1, 2))
        self.t.append(np.full(len(self.v[-1]), tone)); self.n += len(self.v[-1])

    def object(self, name, mat, M, smooth=True):
        v, f, uv = np.concatenate(self.v), np.concatenate(self.f), np.concatenate(self.uv)
        me = bpy.data.meshes.new(name); me.from_pydata(v.tolist(), [], f.tolist())
        me.polygons.foreach_set("use_smooth", np.full(len(f), smooth))
        l = np.zeros(len(me.loops), np.int32); me.loops.foreach_get("vertex_index", l)
        me.uv_layers.new(name="UVMap").data.foreach_set("uv", uv[l].astype(np.float32).ravel())
        me.attributes.new("tone", "FLOAT", "POINT").data.foreach_set("value", np.concatenate(self.t).astype(np.float32))
        me.validate(); me.materials.append(mat)
        if smooth:
            me.set_sharp_from_angle(angle=math.radians(24))
        o = bpy.data.objects.new(name, me); o.matrix_world = M
        return o


def tube(rows, cols, closed=True):
    """Quads of a (rows x cols) grid closed around the columns."""
    i = np.arange(rows * cols).reshape(rows, cols); j = np.roll(i, -1, 1) if closed else i[:, 1:]; i = i if closed else i[:, :-1]
    return np.stack([i[:-1], i[1:], j[1:], j[:-1]], -1).reshape(-1, 4)


def patch(m, P, N, thick, width, tone=None, e=0.012, span=3.0, u0=None):
    """A board: P, N (n stations x 5 across: edge, bevel, middle, bevel, edge), thickness outward along N."""
    n = len(P); k = 1.0 - 0.30 * np.isin(np.arange(n), (0, n - 1)); off = np.array([.72, 1, 1, 1, .72]) * thick
    top = P + N * (off * k[:, None])[..., None]; low = P[:, [4, 2, 0]]
    Q = np.concatenate([top, low], 1); F = tube(n, 8)[:, ::-1]
    cap = lambda a, s: [[a, a + 1, a + 2, a + 3][::s], [a, a + 3, a + 4, a + 5][::s], [a, a + 5, a + 6, a + 7][::s]]     # noqa: E731
    F = np.concatenate([F, cap(0, 1), cap((n - 1) * 8, -1)])
    L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P[:, 2], axis=0), axis=1))]; b = rng.integers(len(BOARDS) - 1); lo, hi = BOARDS[b] + .010, BOARDS[b + 1] - .010
    r0 = rng.uniform(.03, max(.031, .97 - L[-1] / span)) if u0 is None else u0; fl = rng.random() < .5; s = np.array([0, e / width, .5, 1 - e / width, 1, 1, .5, 0])
    if fl:
        s = 1 - s
    UV = np.stack(np.broadcast_arrays((r0 + L / span)[:, None], lo + (hi - lo) * s[None]), -1); m.add(Q, F, UV, rng.uniform(0, 1) if tone is None else tone)


def beam(m, pts, a, b, w, h, tone=None, span=3.0):
    """A squared timber along pts; a, b: directions of its width and height (arrays or vectors)."""
    pts = np.asarray(pts, float); n = len(pts); a, b = (np.broadcast_to(np.asarray(q, float), pts.shape) for q in (a, b)); w, h = (np.broadcast_to(q, (n,)) for q in (w, h))
    c = 0.16; S = np.array([(-1, -1 + c), (-1 + c, -1), (1 - c, -1), (1, -1 + c), (1, 1 - c), (1 - c, 1), (-1 + c, 1), (-1, 1 - c)]) / 2
    Q = pts[:, None] + a[:, None] * (S[None, :, 0] * w[:, None])[..., None] + b[:, None] * (S[None, :, 1] * h[:, None])[..., None]
    F = np.concatenate([tube(n, 8), [[0, 1, 2, 3], [0, 3, 4, 5], [0, 5, 6, 7]], (n - 1) * 8 + np.array([[3, 2, 1, 0], [5, 4, 3, 0], [7, 6, 5, 0]])])
    L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(pts, axis=0), axis=1))]; k = rng.integers(len(BOARDS) - 1); lo, hi = BOARDS[k] + .012, BOARDS[k + 1] - .012
    s = np.array([0, .12, .42, .55, .95, .9, .5, .4]); UV = np.stack(np.broadcast_arrays((rng.uniform(.03, .1) + L / max(span, L[-1] * 1.12))[:, None], lo + (hi - lo) * s[None]), -1)
    m.add(Q, F, UV, rng.uniform(0, 1) if tone is None else tone)


def spar(m, p, q, r0, r1, n=14, k=16, tone=None, bend=0.0, up=(0, 0, 1)):
    """A round tapered timber from p to q."""
    p, q = np.asarray(p, float), np.asarray(q, float); d = (q - p) / np.linalg.norm(q - p); a = np.cross(d, up if abs(np.dot(d, up)) < .95 else (1, 0, 0)); a /= np.linalg.norm(a); b = np.cross(d, a)
    s = np.linspace(0, 1, n); c = p + (q - p) * s[:, None] + np.asarray(up, float) * (bend * np.sin(np.pi * s))[:, None]; r = r0 + (r1 - r0) * s
    th = np.linspace(0, 2 * math.pi, k, endpoint=False); Q = c[:, None] + (a * np.cos(th)[:, None] + b * np.sin(th)[:, None])[None] * r[:, None, None]
    L = np.linalg.norm(q - p) * s; e = rng.integers(len(BOARDS) - 1); lo, hi = BOARDS[e] + .012, BOARDS[e + 1] - .012; w = np.abs(1 - 2 * np.arange(k) / k)
    UV = np.stack(np.broadcast_arrays((.03 + .94 * L / max(3.2, L[-1]))[:, None], lo + (hi - lo) * w[None]), -1); m.add(Q, tube(n, k), UV, rng.uniform(0, 1) if tone is None else tone)
    for i in (0, n - 1):                                                         # the ends
        base = m.n - n * k + i * k; m.f.append(np.array([[base, base + j, base + j + 1, base + min(j + 2, k - 1)] for j in range(1, k - 1, 2)])[:, ::(1 if i == 0 else -1)])


def nails(m, P, N, r=0.013):
    """Treenail heads: small discs just proud of the wood."""
    th = np.linspace(0, 2 * math.pi, 8, endpoint=False)
    for p, n in zip(P, N):
        a = np.cross(n, (0, 0, 1) if abs(n[2]) < .9 else (1, 0, 0)); a /= np.linalg.norm(a); b = np.cross(n, a)
        ring = p + n * .004 + r * (np.cos(th)[:, None] * a + np.sin(th)[:, None] * b)
        m.add(ring, [[0, 1, 2, 3], [0, 3, 4, 5], [0, 5, 6, 7]], np.full((8, 2), .5), 0)


# ------------------------------------------------------------------ materials
def wood(name, tint=(1, 1, 1), lo=.62, hi=1.18, wet=False, paint=None, bump=1.0):
    """Boards of the wood_planks scan (each plank of the ship shows one whole board of it)."""
    mat = bpy.data.materials.new(name); N, L = nodes(mat); b = N["Principled BSDF"]; A = lib3d.ASSETS
    d, n, r = tex(N, A / "wood_planks_diff.jpg"), tex(N, A / "wood_planks_nor.jpg", True), tex(N, A / "wood_planks_rough.jpg", True)
    t = attr(N, "tone"); m = N.new("ShaderNodeMapRange"); L.new(t, m.inputs[0]); m.inputs[3].default_value, m.inputs[4].default_value = lo, hi
    k = N.new("ShaderNodeVectorMath"); k.operation = "SCALE"; L.new(mixc(N, L, 1.0, d.outputs[0], (*tint, 1), "MULTIPLY"), k.inputs[0]); L.new(m.outputs[0], k.inputs["Scale"]); col = k.outputs[0]
    co = N.new("ShaderNodeTexCoord").outputs["Object"]; no = N.new("ShaderNodeTexNoise"); no.inputs["Scale"].default_value = 1.1; no.inputs["Detail"].default_value = 5; L.new(co, no.inputs[0])
    col = mixc(N, L, 1.0, col, ramp(N, L, no.outputs[0], [(.30, (.70, .68, .66)), (.60, (1.0, 1.0, 1.0)), (.75, (1.12, 1.08, 1.02))]), "MULTIPLY")
    if paint:                                                                    # worn paint: the wood shows through where it is scratched
        q = N.new("ShaderNodeTexNoise"); mp = N.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (2.2, 9, 14); L.new(co, mp.inputs[0]); L.new(mp.outputs[0], q.inputs[0]); q.inputs["Detail"].default_value = 6
        w = ramp(N, L, q.outputs[0], [(.60, (0, 0, 0)), (.70, (1, 1, 1))]); pv = mixc(N, L, .55, paint, mixc(N, L, 1.0, paint, d.outputs[0], "OVERLAY")); col = mixc(N, L, w, pv, col)
    if wet:                                                                      # the wet foot of the hull, a little weed at the waterline
        sx = N.new("ShaderNodeSeparateXYZ"); L.new(co, sx.inputs[0]); j = N.new("ShaderNodeMath"); j.operation = "MULTIPLY_ADD"; L.new(no.outputs[0], j.inputs[0]); j.inputs[1].default_value = -.35; L.new(sx.outputs[2], j.inputs[2])
        if wet is not True:                                                      # a number: the height of the waterline in the object
            h = N.new("ShaderNodeMath"); h.operation = "SUBTRACT"; L.new(sx.outputs[2], h.inputs[0]); h.inputs[1].default_value = float(wet); L.new(h.outputs[0], j.inputs[2])
        w = ramp(N, L, j.outputs[0], [(0.0, (1, 1, 1)), (.10, (0, 0, 0))]); col = mixc(N, L, w, col, mixc(N, L, 1.0, col, (.42, .46, .38, 1), "MULTIPLY"))
        ro = N.new("ShaderNodeMapRange"); L.new(w, ro.inputs[0]); ro.inputs[3].default_value, ro.inputs[4].default_value = .72, .30; L.new(ro.outputs[0], b.inputs["Roughness"])
    else:
        ro = N.new("ShaderNodeMapRange"); L.new(r.outputs[0], ro.inputs[0]); ro.inputs[3].default_value, ro.inputs[4].default_value = .45, .95; L.new(ro.outputs[0], b.inputs["Roughness"])
    L.new(col, b.inputs["Base Color"]); nm = N.new("ShaderNodeNormalMap"); nm.inputs[0].default_value = bump; L.new(n.outputs[0], nm.inputs[1]); L.new(nm.outputs[0], b.inputs["Normal"])
    return mat


def plain(name, col, rough=.9):
    mat = bpy.data.materials.new(name); N, L = nodes(mat); b = N["Principled BSDF"]; b.inputs["Base Color"].default_value = col; b.inputs["Roughness"].default_value = rough
    return mat


def sail_mat(tint=(1, 1, 1)):
    """Sewn canvas: nine cloths, two bands, weave, weather stains; the sun shines through it."""
    h, w = 1100, 1300; y, x = np.mgrid[0:h, 0:w]; fx, fy = x / w, y / h
    c = np.full((h, w), .93) + .10 * (fbm(fx * 9, fy * 5, 5) - .5) + .10 * (fbm(fx * 60, fy * 3 + 4, 3) - .5) + .05 * (fbm(fx * 230, fy * 230, 2) - .5)
    cloth = np.floor(fx * 9); c += .035 * (lib3d._L[7, cloth.astype(int)] - .5) * 2; s = np.abs((fx * 9 + .5) % 1 - .5) / 9 * w
    c *= 1 - .22 * np.exp(-((s - 1) / 1.6) ** 2) - .10 * np.exp(-((s - 9) / 1.3) ** 2)
    for q in (.02, .34, .67, .985):
        e = np.abs(fy - (1 - q)) * h; c *= 1 - .20 * np.exp(-((e - 7) / 1.8) ** 2) - .05 * (e < 7)
    stain = np.clip(fbm(fx * 4 + 3, fy * 3 + 8, 4) - .52, 0, 1) * 1.4; low = np.clip(.16 - fy, 0, 1) * 1.1
    rgb = np.array([*tint, 1.0]) * np.stack([c * .93 - .10 * stain - low * .5, c * .85 - .16 * stain - low * .6, c * .69 - .22 * stain - low * .6, np.ones_like(c)], -1)
    im = bpy.data.images.new("sail", w, h); im.pixels.foreach_set(np.clip(rgb, 0, 1).astype(np.float32).ravel()); im.update(); im.pack()
    mat = bpy.data.materials.new("sail"); N, L = nodes(mat); b = N["Principled BSDF"]; t = N.new("ShaderNodeTexImage"); t.image = im; b.inputs["Roughness"].default_value = .92; L.new(t.outputs[0], b.inputs["Base Color"])
    tr = N.new("ShaderNodeBsdfTranslucent"); L.new(mixc(N, L, 1.0, t.outputs[0], (1, .90, .72, 1), "MULTIPLY"), tr.inputs[0]); m = N.new("ShaderNodeMixShader"); m.inputs[0].default_value = .36
    L.new(b.outputs[0], m.inputs[1]); L.new(tr.outputs[0], m.inputs[2]); L.new(m.outputs[0], N["Material Output"].inputs[0])
    return mat


# ------------------------------------------------------------------ parts
def ropes(name, lines, mat, M, k=1.0):
    cu = bpy.data.curves.new(name, "CURVE"); cu.dimensions = "3D"; cu.bevel_resolution = 1; cu.bevel_depth = 1.0; cu.use_fill_caps = True
    for pts, r in lines:
        sp = cu.splines.new("POLY"); sp.points.add(len(pts) - 1); sp.points.foreach_set("co", np.c_[np.asarray(pts, float), np.ones(len(pts))].astype(np.float32).ravel()); sp.points.foreach_set("radius", np.full(len(pts), r * k, np.float32))
    cu.materials.append(mat); o = bpy.data.objects.new(name, cu); o.matrix_world = M
    return o


def line(p, q, sag=0.0, n=14):
    s = np.linspace(0, 1, n)[:, None]; w = np.asarray(p, float) * (1 - s) + np.asarray(q, float) * s; w[:, 2] -= sag * 4 * (s * (1 - s))[:, 0]
    return w


def coil(x, y, z, r=.24, turns=6, rr=.02):
    a = np.linspace(0, 2 * math.pi * turns, turns * 22); k = (a / (2 * math.pi)); rad = r - .035 * (k % 3)
    return np.stack([x + rad * np.cos(a), y + rad * np.sin(a), z + rr + .022 * (k // 3 + (k % 3) * .3)], -1)


def strakes(m, side, ks, skip=None, wide=0.0):
    """Hull planks of strakes ks on one side, end to end with staggered butts on the frames."""
    for k in ks:
        fr = [-.993] + [f for i, f in enumerate(FRAMES) if (i + 2 * k) % 3 == (0 if k != HOLE_K else 7 % 3)] + [.993]
        if k == HOLE_K:
            fr = sorted(set(fr) | {FR0, FR0 + FRD})
        for a, b in zip(fr, fr[1:]):
            if skip and k == HOLE_K and side < 0 and abs(a - FR0) < 1e-6:
                continue
            m_plank(m, side, a, b, V[k] - (.005 if k > len(V) - 4 else 0), V[k + 1], .05 + wide)


def m_plank(m, side, a, b, v0, v1, thick, tone=None):
    ga, gb = .0005, .0025; n = max(3, int((b - a) * 26)); u = np.r_[a + ga, np.linspace(a + gb, b - gb, n), b - ga]
    wid = np.linalg.norm(hull((a + b) / 2, v1) - hull((a + b) / 2, v0)); g, e = .0014 / wid, .013 / wid
    s = np.array([g, e, .5, 1 - e, 1 - g]); U, W = np.meshgrid(u, v0 + (v1 - v0) * s, indexing="ij"); P, N = hull(U, W), normal(U, W)
    if side < 0:
        P, N = P[:, ::-1] * (1, -1, 1), N[:, ::-1] * (1, -1, 1)
    patch(m, P, N, thick, wid, tone, e=.016)


def rows(m, z, x0, x1, half, w, thick, up=1, cut=None, tone=None):
    """Boards laid along the ship at height z(x), inside half(x); cut = (x0, x1, y) leaves an opening."""
    j = int(math.ceil(half(np.linspace(x0, x1, 80)).max() / w)); xx = np.linspace(x0, x1, 500); hb = half(xx)
    for r in range(-j, j):
        y0, y1 = r * w, (r + 1) * w; ok = hb > max(abs(y0), abs(y1)) - w * .33
        if not ok.any():
            continue
        a, b = xx[ok].min(), xx[ok].max(); ends = [a]; q = a + rng.uniform(.9, 2.6)
        while q < b - .6:
            ends.append(q); q += rng.uniform(1.9, 2.9)
        for p0, p1 in zip(ends, ends[1:] + [b]):
            for s0, s1 in ([(p0, p1)] if not cut or abs(y0 + y1) / 2 > cut[2] or p1 < cut[0] or p0 > cut[1] else [(p0, cut[0]), (cut[1], p1)]):
                if s1 - s0 < .12:
                    continue
                x = np.r_[s0 + .003, np.linspace(s0 + .012, s1 - .012, max(3, int((s1 - s0) / .3))), s1 - .003]; s = np.array([.003, .010, w / 2, w - .010, w - .003]); s = s if up > 0 else s[::-1]
                P = np.stack(np.broadcast_arrays(x[:, None], y0 + s[None], z(x)[:, None] - thick), -1)
                patch(m, P, np.broadcast_to((0., 0., 1.), P.shape), thick, w, tone, e=.008)


def sail_shape(sail, brace):
    """Points (n across x m down) of the sail in ship coordinates; the wind comes from aft and to port."""
    a, b = np.meshgrid(np.linspace(-1, 1, 90), np.linspace(0, 1, 70), indexing="ij"); th = math.radians(brace); e1, e2 = np.array([math.sin(th), math.cos(th) * -1, 0]), np.array([math.cos(th), math.sin(th), 0])
    WD, HT = 3.85, 6.35
    if sail == "full":
        d = 1.55 * (1 - .84 * a ** 2) * b * (1.95 - 1.28 * b) + .035 * np.cos(a * 9 * math.pi) * np.sin(np.pi * b); z = -HT * b + .42 * (1 - a ** 2) * b ** 3; wx = a * WD * (1 - .05 * np.sin(np.pi * b) - .02 * b)
    elif sail == "reefed":                                                       # half of it rolled up on the yard, the rest full of wind
        HT = 3.1; d = 1.25 * (1 - .84 * a ** 2) * b * (1.95 - 1.28 * b) + .05 * np.cos(a * 9 * math.pi) * np.sin(np.pi * b) + .03 * np.sin(a * 31 + b * 5) * b; z = -HT * b + .34 * (1 - a ** 2) * b ** 3; wx = a * WD * (1 - .05 * np.sin(np.pi * b) - .02 * b)
    else:
        f = .17 * np.sin(a * 17 + 1.3 * np.sin(a * 5)) + .07 * np.sin(a * 41 + 2) ; d = (f + .30 * (1 - a ** 2)) * (b ** .7) * (1 - .25 * b) + .10 * np.sin(b * 6 + a * 3) * b; z = -(HT + .1) * b + .10 * np.sin(a * 13) * b ** 2; wx = a * WD * (1 - .10 * b * (1.1 - b) * 2)
    P = np.array([MAST + .20, 0, YARD - .10]) + wx[..., None] * e1 + d[..., None] * e2 + np.stack([0 * z, 0 * z, z], -1)
    return P, e1, e2


def matrix(x, y, heading, scale=1.0, z=0.0, heel=0.0):
    return Matrix.Translation((x, y, z)) @ Matrix.Rotation(math.radians(heading), 4, "Z") @ Matrix.Rotation(math.radians(-heel), 4, "X") @ Matrix.Scale(scale, 4)


def world(lx, ly, lz, x=0, y=0, heading=0, scale=1.0, z=0.0, heel=0.0):
    return tuple(matrix(x, y, heading, scale, z, heel) @ Vector((lx, ly, lz)))


def outside(PX, PY, x, y, heading, scale=1.0):
    c, s = math.cos(math.radians(heading)), math.sin(math.radians(heading)); dx, dy = (np.asarray(PX) - x) / scale, (np.asarray(PY) - y) / scale
    lx, ly = dx * c + dy * s, -dx * s + dy * c; p = hull(_U, (0.0 - ZK) / (zs(_U) - ZK)); hb = np.interp(lx, p[:, 0], p[:, 1] + .05)
    ends = np.maximum(lx - p[:, 0].max(), p[:, 0].min() - lx); side = np.abs(ly) - hb
    return np.where(ends > 0, np.hypot(np.maximum(ends, 0), np.abs(ly)), side) * scale


def loose_plank(s, loc, rot=(0, 0, 0), layer="plank", scale=1.0):
    m = Mesh(); w = .275; x = np.array([-.475, -.462, -.2, .2, .462, .475]); q = np.array([.004, .016, w / 2, w - .016, w - .004]) - w / 2
    P = np.stack(np.broadcast_arrays(x[:, None], q[None], 0.0), -1); patch(m, P, np.broadcast_to((0., 0., 1.), P.shape), .05, w, .55, e=.016)
    o = m.object("plank", wood("plank_wood"), Matrix.Translation(loc) @ Matrix.Rotation(rot[2], 4, "Z") @ Matrix.Rotation(rot[1], 4, "Y") @ Matrix.Rotation(rot[0], 4, "X") @ Matrix.Scale(scale, 4)); s.add(o, layer)
    return o


def inside_light(s, x=0, y=0, heading=0, scale=1.0, hatch=420, hole=60, fill=26):
    """Daylight inside the hull: the open hatch from above, the hole low on the starboard side, a faint bounce."""
    M = matrix(x, y, heading, scale)
    for loc, aim_, size, e, col in (((-2.1, 0, 1.12), (-1.2, -.35, FLOOR), (1.0, 1.1), hatch, (1.0, .93, .82)), ((1.79, -2.02, .27), (1.2, .8, FLOOR), (.80, .24), hole, (.78, .90, 1.0)),
                                    ((-1.0, 1.0, .75), (1.6, -.9, -.2), (2.4, .8), fill, (1.0, .80, .58))):
        o = bpy.data.objects.new("day", bpy.data.lights.new("day", "AREA")); s.sc.collection.objects.link(o); d = o.data; d.shape = "RECTANGLE"; d.size, d.size_y, d.energy, d.color = size[0] * scale, size[1] * scale, e, col
        p, q = M @ Vector(loc), M @ Vector(aim_); o.location = p; o.rotation_euler = (q - p).to_track_quat("-Z", "Y").to_euler(); o.visible_camera = False


# ------------------------------------------------------------------ the ship
def ship(s, x, y, heading=0, sail="full", plank="whole", layer="ship", scale=1.0, near=None, brace=58, heel=0.0, z=0.0, hatch="closed", inside=False, rig=True, rope=.017, band="#3f7f86", cloth=(1, 1, 1)):
    global rng
    rng = np.random.default_rng(71)                                              # the same planks every time
    M = matrix(x, y, heading, scale, z, heel); out = []; put = lambda o, l=layer: out.append(s.add(o, l))     # noqa: E731
    hullw, dark, bandw = wood("hull_wood", (1.42, 1.22, 1.04), .62, 1.15, wet=True), wood("dark_wood", (.62, .50, .42), .75, 1.1), wood("teal_band", (.9, .85, .8), .9, 1.1, paint=srgb(band))
    deckw, spars, frame = wood("deck_wood", (1.75, 1.72, 1.62), .72, 1.12), wood("spar_wood", (1.15, 1.02, .88), .85, 1.1), wood("frame_wood", (.80, .68, .58), .7, 1.05)
    hemp, iron = plain("rope", srgb("#6b5236")), plain("nail", srgb("#2a1a0f"), .7)
    n = len(V) - 1; top = lambda sd: near if near and sd < 0 else layer           # noqa: E731
    for sd in (1, -1):
        tag = "stb" if sd < 0 else "port"; lo, hi = Mesh(), Mesh()
        strakes(lo, sd, range(0, 9), skip=plank != "whole"); strakes(hi, sd, range(9, n - 2), wide=0.0)
        put(lo.object(f"hull_{tag}", hullw, M), top(sd)); put(hi.object(f"hull_up_{tag}", hullw, M), top(sd))
        b = Mesh(); strakes(b, sd, [n - 2], wide=.004); put(b.object(f"band_{tag}", bandw, M), top(sd))
        w = Mesh(); strakes(w, sd, [n - 1], wide=.035)
        u = np.linspace(-.985, .985, 60); P = hull(u, 1.0) * (1, sd, 1) + (0, -.03 * sd, .03); t = np.gradient(P, axis=0); t[:, 2] = 0; t /= np.linalg.norm(t, axis=1, keepdims=True)
        for a, c in ((0, 21), (20, 41), (40, 60)):
            beam(w, P[a:c], np.cross((0, 0, 1), t[a:c]), (0, 0, 1), .21, .065)
        put(w.object(f"rail_{tag}", dark, M), top(sd))
        q = Mesh(); fu = np.array(FRAMES);
        for k in range(2, n):
            for f in (.27, .73):
                for du in (-.004, .004):
                    v = V[k] + (V[k + 1] - V[k]) * f; nn = normal(fu + du, v); pp = hull(fu + du, v) + nn * (.05 if k < n - 2 else (.054 if k == n - 2 else .085)); ok = np.ones(len(fu), bool)
                    if k == HOLE_K and plank != "whole" and sd < 0:
                        ok = (np.abs(fu + du - FR0 - FRD / 2) > FRD / 2)
                    nails(q, (pp * (1, sd, 1))[ok], (nn * (1, sd, 1))[ok])
        put(q.object(f"nails_{tag}", iron, M, False), top(sd))
        fm = Mesh()                                                              # frames (ribs), seen inside and above the deck
        for uf in FRAMES:
            v = np.linspace(.03, .985, 22); nn, pp = normal(uf, v), hull(uf, v); t = np.gradient(pp, axis=0); t /= np.linalg.norm(t, axis=1, keepdims=True)
            beam(fm, (pp - nn * .058) * (1, sd, 1), np.cross(t, nn) * (1, sd, 1), nn * (1, sd, 1), .13, .12)
        put(fm.object(f"frames_{tag}", frame, M), top(sd))
    if plank == "layer":
        m = Mesh(); m_plank(m, -1, FR0, FR0 + FRD, V[HOLE_K], V[HOLE_K + 1], .05, .55); o = m.object("plank_in_place", hullw, M); s.add(o, "plank"); out.append(o)
    # stem, sternpost, keel
    m = Mesh()
    for e in (1, -1):
        v = np.linspace(0, 1, 18); P = np.stack([X(e * 1.0, v) + e * .02, 0 * v, ZK + (zs(e * 1.0) - ZK) * v], -1); t = P[-1] - P[-2]; t /= np.linalg.norm(t)
        k = np.linspace(.07, .72, 8)[:, None]; P = np.concatenate([P, P[-1] + t * k + np.array([-.10 * e, 0, .10]) * k ** 2]); d = np.gradient(P, axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True)
        beam(m, P, (0, 1, 0), np.cross(d, (0, 1, 0)), np.r_[np.full(18, .20), np.linspace(.19, .15, 8)], np.r_[np.full(18, .30), np.linspace(.29, .20, 8)])
    beam(m, [(-4.9, 0, ZK), (0, 0, ZK - .02), (5.0, 0, ZK)], (0, 1, 0), (0, 0, 1), .2, .22); put(m.object("stem", dark, M))
    # deck, its margin plank, beams under it, the hatch
    m = Mesh(); in_ = lambda q: deck_half(q) - .05                               # noqa: E731
    rows(m, deck_z, -5.6, 5.8, in_, .205, .045, cut=(HATCH[0], HATCH[1], HATCH[2]));
    q = np.linspace(-5.75, 5.95, 60)
    for sd in (1, -1):
        P = np.stack([q, sd * (deck_half(q) - .12), deck_z(q) + .012], -1); t = np.gradient(P, axis=0); t /= np.linalg.norm(t, axis=1, keepdims=True)
        for a, c in ((0, 16), (15, 31), (30, 46), (45, 60)):
            beam(m, P[a:c], np.cross((0, 0, 1), t[a:c]), (0, 0, 1), .22, .05)
    put(m.object("deck", deckw, M)); m = Mesh()
    for uf in FRAMES[1:-1]:
        xb = float(X(uf, .8)); hb = float(deck_half(xb)) - .03
        for y0, y1 in ([(-hb, hb)] if not (HATCH[0] < xb < HATCH[1]) else [(-hb, -HATCH[2]), (HATCH[2], hb)]):
            beam(m, [(xb, y0, deck_z(xb) - .115), (xb, (y0 + y1) / 2, deck_z(xb) - .10), (xb, y1, deck_z(xb) - .115)], (1, 0, 0), (0, 0, 1), .13, .14)
    put(m.object("beams", frame, M)); m = Mesh(); zc = float(deck_z(-2.1)); hx0, hx1, hy = HATCH
    for sd in (1, -1):
        beam(m, [(hx0 - .06, sd * hy, zc + .08), (hx1 + .06, sd * hy, zc + .08)], (0, 1, 0), (0, 0, 1), .09, .22); beam(m, [(hx0 if sd < 0 else hx1, -hy, zc + .08), (hx0 if sd < 0 else hx1, hy, zc + .08)], (1, 0, 0), (0, 0, 1), .09, .22)
    if hatch == "closed":
        for i in range(5):
            y0 = -hy - .02 + i * (2 * hy + .04) / 5; beam(m, [(hx0 - .04, y0 + .125, zc + .21), (hx1 + .04, y0 + .125, zc + .21)], (0, 1, 0), (0, 0, 1), .245, .04)
    put(m.object("hatch", spars, M)); q = Mesh(); P = []
    for uf in FRAMES[1:-1]:
        xb = float(X(uf, .8)); r = np.arange(-9, 9) * .205; hb = float(deck_half(xb)) - .25
        P += [(xb, a + b, float(deck_z(xb))) for a in r for b in (.05, .155) if abs(a + b) < hb and not (HATCH[0] - .1 < xb < HATCH[1] + .1 and abs(a + b) < HATCH[2] + .05)]
    nails(q, np.array(P), np.tile((0., 0., 1.), (len(P), 1)), .011); put(q.object("deck_nails", iron, M, False))
    # floor inside: boards for the interior set, or a dark sheet that hides the water when it is only seen through the hole
    if inside:
        m = Mesh(); rows(m, lambda q: np.full(np.shape(q), FLOOR), -4.6, 4.8, (lambda q: half_beam(q, FLOOR) + .02) if inside != "wide" else (lambda q: np.full(np.shape(q), 2.6)), .23, .05); put(m.object("floor", wood("floor_wood", (.95, .84, .72), .65, 1.05), M))
    else:
        u = np.linspace(-.97, .97, 60); p = hull(u, (.05 - ZK) / (zs(u) - ZK)); Q = np.stack([p * (1, .985, 1), p * (1, -.985, 1)], 1); m = Mesh(); m.add(Q, tube(60, 2, False), np.full((120, 2), .5), 0)
        put(m.object("dark_floor", plain("dark_floor", srgb("#120a05")), M))
    # mast, yard, oar
    m = Mesh(); spar(m, (MAST, 0, FLOOR), (MAST - .04, 0, TOP), .155, .085, 24);
    if rig:
        spar(m, (MAST - .04, 0, TOP - .02), (MAST - .04, 0, TOP + .16), .13, .11, 3); beam(m, [(MAST - .32, 0, deck_z(MAST) + .06), (MAST + .32, 0, deck_z(MAST) + .06)], (0, 1, 0), (0, 0, 1), .62, .12)
    P, e1, e2 = sail_shape(sail, brace); c = np.array([MAST + .20, 0, YARD])
    if rig:
        spar(m, c, c + e1 * 4.25 + (0, 0, .04), .095, .05, 12, 14, .3); spar(m, c, c - e1 * 4.25 + (0, 0, .04), .095, .05, 12, 14, .3)
    put(m.object("spars", spars, M)); m = Mesh(); piv = np.array([-5.05, -1.62, float(zs(-.77)) + .16]); tip = np.array([-6.75, -1.95, -.35]); hd = piv - (tip - piv) / np.linalg.norm(tip - piv) * .95
    spar(m, hd, tip, .065, .05, 10, 12); d = (tip - piv) / np.linalg.norm(tip - piv); beam(m, [tip - d * .55, tip - d * .25, tip + d * .75, tip + d * .95], np.cross(d, (0, 1, 0)), (0, 1, 0), [.10, .40, .50, .36], [.06, .05, .045, .03])
    spar(m, hd + d * .12, hd + d * .12 + (.95, .28, .02), .035, .028, 6, 10); put(m.object("oar", dark, M), top(-1))
    if not rig:
        return out
    # the sail
    mt = sail_mat(cloth)
    if sail in ("furled", "reefed"):
        m = Mesh(); a = np.linspace(-1, 1, 150); th = np.linspace(0, 2 * math.pi, 22, endpoint=False); A, T = np.meshgrid(a, th, indexing="ij"); tie = np.abs((A * 5.5) % 1 - .5) * 2
        r = (.20 - .05 * A ** 2) * (.72 + .28 * tie ** .5) * (1 + .09 * np.sin(3 * T + A * 23) + .035 * np.sin(7 * T - A * 41)); C = c + (0, 0, -.20) + A[..., None] * 3.9 * e1 + .05 * np.sin(A * 9)[..., None] * e2
        Q = C + (r * np.cos(T))[..., None] * e2 + np.stack([0 * r, 0 * r, r * np.sin(T) * 1.05], -1); m.add(Q, tube(150, 22), np.stack([(A + 1) / 2, .3 + T / 40], -1), 0); put(m.object("sail", mt, M))
    if sail != "furled":
        m = Mesh(); a, b = np.meshgrid(np.linspace(0, 1, 90), np.linspace(1, 0, 70), indexing="ij"); m.add(P, tube(90, 70, False), np.stack([a, b], -1), 0); put(m.object("sail", mt, M))
    # ropes
    hd = np.array([MAST - .04, 0, TOP]); y0, y1 = c - e1 * 4.1, c + e1 * 4.1; rl = lambda u, sd: hull(u, 1.0) * (1, sd, 1) + (0, 0, .05)      # noqa: E731
    bow, st = np.array([7.10, 0, 3.15]), np.array([-6.80, 0, 2.95]); r = rope
    L = [(line(hd, bow, .12), r), (line(hd, st, .15), r)]
    for sd in (1, -1):
        L += [(line(hd - (0, 0, .5), rl(uu, sd), .02), r) for uu in (-.24, -.12, .19)]
    L += [(line(hd, y0 + (0, 0, .06), .05), r * .75), (line(hd, y1 + (0, 0, .06), .05), r * .75), (line(hd - (.16, 0, .1), (MAST - .28, .12, 1.25), .0), r), (line(y0, rl(-.80, -1 if y0[1] < 0 else 1), .25), r * .8), (line(y1, rl(-.62, 1 if y1[1] > 0 else -1), .25), r * .8)]
    if sail != "furled":
        a, b = P[0, -1], P[-1, -1]; aft, fore = (a, b) if a[0] < b[0] else (b, a)
        L += [(line(aft, rl(-.70, 1 if aft[1] > 0 else -1), .10), r), (line(fore, rl(.80, 1 if fore[1] > 0 else -1), .10), r), (np.concatenate([P[0], P[1:, -1], P[-1, ::-1][1:]]), r * .9)]
    if sail in ("furled", "reefed"):
        for a in np.linspace(-.9, .9, 11):
            t = np.linspace(0, 2 * math.pi, 14); L.append((c + (0, 0, -.13) + a * 3.9 * e1 + np.outer(np.cos(t) * .19, e2) + np.outer(np.sin(t) * .24, (0, 0, 1)), r * .7))
    for zz in (.35, .42, .49):                                                   # lashings: mast foot, oar
        t = np.linspace(0, 2 * math.pi, 16); L.append((np.stack([MAST + .165 * np.cos(t), .165 * np.sin(t), deck_z(MAST) + zz + .02 * t / 6], -1), r))
    t = np.linspace(0, 6 * math.pi, 40); L.append((np.stack([piv[0] + .02 + .11 * np.cos(t), piv[1] + .13 * np.sin(t), piv[2] - .07 + .05 * np.sin(t * .5)], -1), r))
    L += [(coil(3.55, .85, float(deck_z(3.5)), .27), r * 1.1), (coil(MAST - .62, .34, float(deck_z(0)), .20, 6), r)]
    put(ropes("ropes", L, hemp, M))
    return out
