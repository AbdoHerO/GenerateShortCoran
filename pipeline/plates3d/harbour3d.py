"""The small harbour at dawn (18:79): the ship of Part 3 with its plank out, moored at a wooden pier; nets on poles, oars, rope;
far off a line of sound ships that sail towards a fortress on a headland. Only places and objects: no person anywhere, no flag.
The camera looks out to sea (+y). Layers: ship (it rocks), fleet (it sails; the headland hides it at last)."""
import math

import numpy as np

import coast
import coast_more
import lib3d
import ship3d
import village3d as v
from lib3d import attr, bpy, fbm, mixc, nodes, ramp

SEA = True
GRID = (-40, -40)
SHIP = (3.2, 14.0, 4.0)                          # middle of the hull, heading (the bow to the right: the hole is on our side)
PIER = (-5.6, 1.0, 17.5)                         # x, from y, to y
HEAD = (97.0, 218.0)                             # the headland; the fortress stands on its left end
SHOTS = {
    "h1": ((-2.6, -16.8, 3.4), (1.2, 14.0, 0.9), 54, (1.32, 1.30)),
    "h2": ((-8.6, -4.6, 1.95), (-3.5, 9.0, 0.95), 54, (1.50, 1.14)),
    "h3": ((3.4, 6.7, 1.05), (5.0, 12.0, 0.42), 50, (1.44, 1.22)),
}


def shore(x):
    return 2.4 + 1.3 * np.sin(x / 8.0 + 0.6) + 1.6 * (fbm(x * 0.12 + 9, x * 0 + 4, 3) - 0.5)


def ground(x, y):
    d = shore(x) - y + 0.8 * (fbm(x * 0.5, y * 0.5 + 21, 3) - 0.5)
    h = np.where(d > 0, 1.55 * np.tanh(d / 11.0), np.maximum(d * 0.13, -6.0))
    return h + np.clip((d - 2) / 8, 0, 1) * (0.5 * (fbm(x * 0.14 + 30, y * 0.12, 3) - 0.5) + 0.07 * (fbm(x * 0.9, y * 0.9, 3) - 0.5))


def tube(s, pts, r, mat, layer, n=7, tone=0.4):
    """A rope or a pole through the points."""
    p = np.asarray(pts, float); d = np.gradient(p, axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True); a = np.linspace(0, 2 * np.pi, n, endpoint=False); s1 = np.cross(d, [0.31, 0.17, 0.93]); s1 /= np.linalg.norm(s1, axis=1, keepdims=True); s2 = np.cross(d, s1); r = np.broadcast_to(np.asarray(r, float), (len(p),))
    V = p[:, None] + r[:, None, None] * (np.cos(a)[None, :, None] * s1[:, None] + np.sin(a)[None, :, None] * s2[:, None])
    return s.add(v.mesh("tube", V.reshape(-1, 3), v.quads(len(p), n, True)[:, ::-1], {"tone": tone, "dark": 0}, mat), layer)


def sag(a, b, drop, n=16):
    u = np.linspace(0, 1, n)[:, None]; p = np.array(a) * (1 - u) + np.array(b) * u; p[:, 2] -= drop * 4 * (u * (1 - u))[:, 0]
    return p


def rope_mat():
    if "rope" not in v._M:
        mat = bpy.data.materials.new("hemp"); N, L = nodes(mat); b = N["Principled BSDF"]; b.inputs["Roughness"].default_value = 0.95; L.new(ramp(N, L, v._noise(N, L, 30, 3), [(0.3, (0.20, 0.135, 0.075)), (0.7, (0.42, 0.31, 0.19))]), b.inputs["Base Color"]); v._M["rope"] = mat
    return v._M["rope"]


def net_mat():
    """Cord in diamonds, clear between the cords."""
    mat = bpy.data.materials.new("net"); N, L = nodes(mat); b = N["Principled BSDF"]; b.inputs["Base Color"].default_value = (0.30, 0.215, 0.13, 1); b.inputs["Roughness"].default_value = 0.95; out = []
    for sg in (1, -1):
        m = N.new("ShaderNodeMath"); m.operation = "MULTIPLY_ADD"; L.new(attr(N, "nu"), m.inputs[0]); m.inputs[1].default_value = sg; L.new(attr(N, "nv"), m.inputs[2]); f = N.new("ShaderNodeMath"); f.operation = "PINGPONG"; L.new(m.outputs[0], f.inputs[0]); f.inputs[1].default_value = 0.5; out.append(v._rng(N, L, f.outputs[0], 0.055, 0.085, 1.0, 0.0))
    mx = N.new("ShaderNodeMath"); mx.operation = "MAXIMUM"; L.new(out[0], mx.inputs[0]); L.new(out[1], mx.inputs[1]); L.new(mx.outputs[0], b.inputs["Alpha"])
    return mat


def nets(s, layer="gear"):
    """Two nets that dry on poles, with wooden floats; two oars; coils of rope."""
    wood, mat = v.wood_mat("pole", (0.92, 0.70, 0.52), 1.1), net_mat(); rg = np.random.default_rng(12); P = [(-9.4, -0.2), (-7.5, 0.25), (-5.75, -0.35)]; H = [2.05, 2.25, 2.0]
    top = [np.array([x, y, s.gz(x, y) + h]) for (x, y), h in zip(P, H)]
    for (x, y), h, t in zip(P, H, top):
        tube(s, [(x + 0.03, y, s.gz(x, y) - 0.3), (x, y, s.gz(x, y) + h * 0.5), t + [0, 0, 0.12]], [0.048, 0.043, 0.034], wood, layer, 10)
    for k in range(2):
        a, b = top[k], top[k + 1]; tube(s, sag(a, b, 0.16), 0.012, rope_mat(), layer); m, n = 70, 60; u, w = np.meshgrid(np.linspace(0, 1, m), np.linspace(0, 1, n), indexing="ij"); ln = np.linalg.norm(b - a); drop = 1.45 + 0.35 * np.sin(np.pi * u) + 0.12 * np.sin(u * 14 + k)
        base = a + (b - a) * u[..., None]; fold = 0.10 * np.sin(u * 21 + 2 * k + 1.5 * w) * (0.3 + w) + 0.10 * np.sin(u * 9 + k) * w; z = base[..., 2] - 0.16 * 4 * u * (1 - u) - drop * w; nx = np.array([-(b - a)[1], (b - a)[0]]) / ln
        q = np.stack([base[..., 0] + nx[0] * fold, base[..., 1] + nx[1] * fold, np.maximum(z, ground(base[..., 0], base[..., 1]) + 0.03 + 0.05 * np.abs(np.sin(u * 30 + w * 9)))], -1)
        s.add(v.mesh(f"net{k}", q.reshape(-1, 3), v.quads(m, n), {"nu": (u * ln / 0.075 * 1.15).ravel(), "nv": (w * drop / 0.075).ravel()}, mat), layer)
        C = [a + (b - a) * t - [0, 0, 0.16 * 4 * t * (1 - t) + 0.02] for t in np.linspace(0.06, 0.94, 11)]; s.add(v.blocks(f"floats{k}", C, [(0.045, 0.028, 0.028)] * 11, rg.normal(0, 0.2, (11, 3)), wood, r=0.024, rough=0.004, tone=rg.random(11)), layer)
    for k, (x0, y0, x1, y1, z1) in enumerate(((-6.9, -1.15, -7.55, 0.10, 2.10), (-6.35, -1.05, -7.38, 0.14, 2.20))):     # oars that lean on a pole
        a, b = np.array([x0, y0, s.gz(x0, y0) + 0.02]), np.array([x1, y1, s.gz(x1, y1) + z1]); d = (b - a) / np.linalg.norm(b - a); tube(s, [a + d * 0.5, (a + b) / 2, b + d * 0.35], [0.026, 0.028, 0.022], wood, layer, 9)
        sd = np.cross(d, [0.2, 1.0, 0.3]); sd /= np.linalg.norm(sd); w = np.array([0.035, 0.075, 0.085, 0.080, 0.03]); u = np.array([0.62, 0.50, 0.30, 0.08, 0.0]); nn = np.cross(d, sd) * 0.011; c = a + d * u[:, None]
        ring = np.stack([c + sd * w[:, None] + nn, c - sd * w[:, None] + nn, c - sd * w[:, None] - nn, c + sd * w[:, None] - nn], 1); s.add(v.mesh(f"blade{k}", ring.reshape(-1, 3), v.quads(5, 4, True), {"tone": 0.6, "dark": 0}, wood, False), layer)
    for x, y, r, zz in ((-5.0, -1.55, 0.24, None), (-5.35, 6.2, 0.22, 0.86)):
        t = np.linspace(0, 10 * np.pi, 150); z0 = (s.gz(x, y) if zz is None else zz) + 0.02; tube(s, np.stack([x + (r - 0.10 * t / t[-1] + 0.02 * np.sin(t * 0.3)) * np.cos(t), y + (r - 0.10 * t / t[-1]) * np.sin(t), z0 + 0.10 * np.abs(np.sin(t / 20 * np.pi)) + 0.012 * np.sin(t * 2)], -1), 0.015, rope_mat(), layer, 6)


def pier(s, layer="gear"):
    """A plain pier: posts, two long beams, planks that do not quite match."""
    x, y0, y1 = PIER; rg = np.random.default_rng(31); wood = v.wood_mat("pierwood", (0.90, 0.72, 0.56), 0.9); C, S, R, T = [], [], [], []; y = y0; w = 0.86
    while y < y1:
        b = rg.uniform(0.15, 0.24); C.append((x + rg.normal(0, 0.03), y + b / 2, 0.80 + rg.normal(0, 0.006))); S.append((w + rg.normal(0, 0.05), b / 2 - 0.010, 0.026)); R.append((0, rg.normal(0, 0.012), rg.normal(0, 0.012))); T.append(rg.random()); y += b
    for sg in (-1, 1):
        C.append((x + sg * 0.62, (y0 + y1) / 2, 0.70)); S.append((0.055, (y1 - y0) / 2, 0.075)); R.append((0, 0, 0)); T.append(0.3)
    s.add(v.blocks("pier", C, S, R, wood, r=0.010, rough=0.006, tone=T), layer)
    for y in np.arange(y0 + 0.5, y1, 2.75):
        for sg in (-1, 1):
            up = 1.45 if sg > 0 and y > 7 else 0.95; tube(s, [(x + sg * 0.80, y, -2.2), (x + sg * 0.79, y, 0.0), (x + sg * 0.78 + rg.normal(0, 0.02), y, up + rg.normal(0, 0.04))], [0.115, 0.11, 0.095], wood, layer, 14, rg.random() * 0.5)


def fleet(s, n=6, y=252.0, x0=-58.0, gap=18.5, layer="fleet"):
    """The sound ships: the same model, all under sail, in a line."""
    obs = ship3d.ship(s, x0, y, 2, sail="full", plank="whole", layer=layer, scale=1.0, rope=0.045); M = lib3d.Vector; from mathutils import Matrix
    for k in range(1, n):
        for o in list(obs):
            c = o.copy(); s.add(c, layer); c.matrix_world = Matrix.Translation(M((k * gap + (1.5, -2.0, 0.8, 0)[k % 4], (3.0, -2.5, 4.0, 0)[k % 4], 0))) @ o.matrix_world


def headland(s):
    """A low rocky point and the plain square fortress on it, seen from far."""
    cx, cy = HEAD; x, y = np.linspace(cx - 62, cx + 130, 420), np.linspace(cy - 26, cy + 26, 120); X, Y = np.meshgrid(x, y, indexing="ij")
    a = np.clip((X - (cx - 60)) / 30, 0, 1); a = a * a * (3 - 2 * a); b = np.clip(1 - np.abs(Y - cy) / 26, 0, 1) ** 0.34; H = -2 + (11.5 * a + 7 * np.clip((X - cx - 10) / 60, 0, 1.2)) * b * (0.80 + 0.40 * fbm(X * 0.07, Y * 0.07 + 3, 5)) + 1.6 * a * (fbm(X * 0.5, Y * 0.5, 4) - 0.5)
    mat = bpy.data.materials.new("point"); N, L = nodes(mat); b_ = N["Principled BSDF"]; b_.inputs["Roughness"].default_value = 1; L.new(ramp(N, L, v._noise(N, L, 0.22, 7), [(0.35, (0.20, 0.135, 0.10)), (0.65, (0.46, 0.33, 0.23))]), b_.inputs["Base Color"]); s.add(v.mesh("point", np.stack([X, Y, H], -1).reshape(-1, 3), v.quads(*X.shape)[:, ::-1], mat=mat), "back")
    fx, fy = cx - 30, cy; z = 7.4; C, S = [], []; add = lambda x, y, z0, w, d, h: (C.append((fx + x, fy + y, z0 + h / 2)), S.append((w / 2, d / 2, h / 2)))      # noqa: E731

    def merlons(x, y, zt, w, d):
        k = max(3, int(w / 1.7))
        for i in range(k):
            add(x - w / 2 + (i + 0.5) * w / k, y - d / 2 + 0.3, zt - 0.05, w / k * 0.55, 0.6, 1.0)
    add(0, 0, z - 6, 23, 12, 11.4); merlons(0, 0, z + 5.4, 23, 12)
    for x, h, w in ((-11.5, 8.6, 5.0), (11.5, 8.0, 5.0), (2.5, 10.8, 5.6)):
        add(x, -5.0 if abs(x) > 5 else 1.0, z - 6, w, w, h + 6); merlons(x, -5.0 if abs(x) > 5 else 1.0, z + h, w, w)
    s.add(v.blocks("fort", C, S, np.zeros((len(C), 3)), v.clay_mat("fortclay", (1.22, 1.20, 1.18)), r=0.12, rough=0.05), "back"); me = s.layers["back"][-1].data; me.attributes.new("st", "FLOAT", "POINT").data.foreach_set("value", np.full(len(me.vertices), 0.95, np.float32))
    s.add(v.blocks("slits", [(fx + x, fy - 7.62 if abs(x) > 8 else fy - 6.03, z + zz) for x, zz in ((-11.5, 6), (11.5, 5.5), (-5, 2.5), (6.5, 2.5))], [(0.28, 0.1, 0.8)] * 4, np.zeros((4, 3)), v.wood_mat("slit", (0.1, 0.08, 0.06)), r=0.05, rough=0.0, dark=np.ones(4)), "back")


def water(s):
    u = np.linspace(-1, 1, 640); q = np.sign(u) * (62 * np.abs(u) + 5000 * np.abs(u) ** 9); X, Y = np.meshgrid(q, q + 18, indexing="ij"); d = -ground(np.clip(X, -200, 200), np.clip(Y, -200, 200))
    n1, n2 = fbm(X * 0.9, Y * 0.9, 4), fbm(X * 0.35 + 9, Y * 0.35, 3); foam = np.clip(1 - np.abs(d - 0.045 - 0.05 * n2) / 0.05, 0, 1) + 0.7 * np.clip(1 - np.abs(d - 0.24 - 0.14 * n2) / 0.05, 0, 1) * (n1 > 0.46)
    near = ship3d.outside(X, Y, *SHIP); foam = np.where(d < 2, foam, 0) + 0.55 * np.clip(1 - np.abs(near - 0.10) / 0.16, 0, 1) * (n1 > 0.44); Z = np.where(near < -0.15, -0.35, 0.0)
    w = lib3d.mesh_grid("sea", X, Y, Z, {"side": np.full_like(X, 0.30), "depth": np.clip(d / 2.6, 0, 1) ** 0.8, "foam": np.clip(foam, 0, 1)}); w.data.materials.append(coast.sea_mat()); s.add(w, "back")


def harbour(s, far=True):
    xs, ys = np.linspace(-46, 46, 520), np.r_[np.linspace(-60, -20, 60)[:-1], np.linspace(-20, 34, 420)]; X, Y = np.meshgrid(xs, ys, indexing="ij"); Z = ground(X, Y)
    g = lib3d.mesh_grid("beach", X, Y, Z, {"wet": np.clip((0.30 - Z) / 0.24, 0, 1)}); g.data.materials.append(coast.sand_mat()); s.add(g, "back"); water(s); headland(s)
    ship3d.ship(s, *SHIP, sail="furled", plank="out"); pier(s); nets(s)
    w = lambda *p: ship3d.world(*p, *SHIP); x = PIER[0] + 0.78      # noqa: E731
    for a, b, dr in ((w(-6.6, 0, 2.75), (x, 12.0, 1.30), 0.35), (w(-5.4, -1.35, 2.35), (x, 9.2, 1.30), 0.40)):                         # mooring lines
        tube(s, sag(a, b, dr), 0.017, rope_mat(), "gear", 6)
    fleet(s); v.pebbles(s, 120, (-14, 14, -13, 1.5), 9, (0.03, 0.15)); v.tufts(s, [(-11.5, -4.5), (6.4, -6.0), (8.8, -3.2), (-12.5, -1.5), (4.0, -10.0), (-7.5, -9.2)], 9, (12, 22), 0.6, (0.3, 0.7))


def build(s):
    harbour(s)
    s.light(hdr="qwantani_sunrise_puresky", turn=140, seen=0.95, fill=0.55, sun=6.5, sun_col=(1.0, 0.66, 0.42), sun_dir=(0.66, 0.70, -0.26), exposure=0.05); coast_more.sky_colours(s, [(0.0, (1.55, 1.04, 0.80)), (0.10, (1.40, 1.02, 0.90)), (0.30, (1.02, 0.94, 1.02)), (0.75, (0.74, 0.84, 1.12))]); v.haze((0.88, 0.70, 0.63), 420, 0.72, 20.0); v.finer(1.25, 11, ("h1",))
    v.fold(s, {"h1": {"front": "back"}, "h2": {"front": "back"}, "h3": {"front": "back", "fleet": "back", "gear": "back"}})
