"""The small harbour at dawn (18:79): the ship of Part 3 with its plank out, moored at a wooden pier; oars that lean on a rail, coiled
ropes; far off a line of sound ships that all sail the same way. Only places and objects: no person anywhere, no flag, no building,
no net (owner's lead, review of Part 6: the text says only that they work at sea).
The camera looks out to sea (+y). Layers: ship (it rocks), fleet (it sails), pier with the mooring lines, oars."""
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


def coil(s, q, r, layer, hang=False, turns=5, seed=0):
    """A coil of rope: flat on a plank or on the sand, or (`hang`) long loops hung over a bar at q."""
    t = np.linspace(0, 2 * np.pi * turns, 34 * turns); w = 0.016 * np.sin(t * 0.37 + seed)
    if hang:
        p = np.stack([q[0] + (0.42 * r + w) * np.sin(t) + 0.03 * np.sin(t * 0.21), q[1] - 0.075 + 0.075 * np.cos(t) - 0.016 * np.cos(t * 0.5), q[2] + 0.035 - (r + 2 * w) * (1 - np.cos(t))], -1)
    else:
        k = t / t[-1]; p = np.stack([q[0] + (r - 0.42 * r * k + w) * np.cos(t), q[1] + (r - 0.42 * r * k + w) * np.sin(t), q[2] + 0.018 + 0.085 * np.abs(np.sin(t / 5 * 0.9)) * (0.4 + 0.6 * k)], -1)
    tube(s, p, 0.0155, rope_mat(), layer, 6)


def oars(s, layer="oars"):
    """Four plain oars that lean on a low rail, blades up; a coil of rope over the rail, one on the sand, two on the pier."""
    wood, grey = v.wood_mat("oar", (1.10, 0.84, 0.60), 1.1), v.wood_mat("pole", (0.92, 0.70, 0.52), 1.1); y = 0.05; top = 1.42; X0, X1 = -8.45, -5.95
    for x in (X0 + 0.12, X1 - 0.12):
        tube(s, [(x + 0.02, y, s.gz(x, y) - 0.3), (x, y, 1.0), (x, y, top + 0.16)], [0.062, 0.056, 0.050], grey, layer, 12, 0.3)
    bar = s.gz(-7.2, y) + top - s.gz(-7.2, y); tube(s, [(X0 - 0.10, y - 0.05, bar), ((X0 + X1) / 2, y - 0.05, bar - 0.012), (X1 + 0.10, y - 0.05, bar + 0.01)], 0.040, grey, layer, 12, 0.55)
    for k, (x0, dx, ln, y0) in enumerate(((-7.86, -0.10, 2.92, -0.78), (-7.50, 0.05, 3.02, -0.86), (-7.08, -0.02, 2.86, -0.74), (-6.80, 0.20, 2.98, -0.82))):
        a = np.array([x0, y0, s.gz(x0, y0) - 0.02]); m = np.array([x0 + dx, y - 0.125, bar + 0.03]); d = (m - a) / np.linalg.norm(m - a); b = a + d * ln
        tube(s, [a, a + d * 0.10, a + d * 1.2, b - d * 0.55, b - d * 0.05], [0.030, 0.026, 0.029, 0.026, 0.012], wood, layer, 10, 0.25 + 0.2 * k)
        sd = np.cross(d, [0.25 - 0.12 * k, 1.0, 0.0]); sd /= np.linalg.norm(sd); nn = np.cross(d, sd) * 0.011; u = np.array([0.86, 0.74, 0.52, 0.26, 0.07, 0.0]); w = np.array([0.028, 0.062, 0.094, 0.104, 0.092, 0.050]); c = b - d * u[:, None]
        ring = np.stack([c + sd * w[:, None] + nn, c - sd * w[:, None] + nn, c - sd * w[:, None] - nn, c + sd * w[:, None] - nn], 1); q = v.quads(6, 4, True); s.add(v.mesh(f"blade{k}", ring.reshape(-1, 3), np.concatenate([q, [[20, 21, 22, 23]]]), {"tone": 0.35 + 0.15 * k, "dark": 0}, wood, False), layer)
    coil(s, (-6.36, y - 0.05, bar + 0.02), 0.27, layer, True, 6, 1); coil(s, (-8.12, y - 0.05, bar + 0.02), 0.22, layer, True, 4, 2)
    x, yy = -5.35, -1.60; coil(s, (x, yy, s.gz(x, yy)), 0.27, layer, seed=3); coil(s, (PIER[0] - 0.36, 2.35, 0.826), 0.25, "pier", seed=4); coil(s, (PIER[0] + 0.30, 6.2, 0.826), 0.24, "pier", seed=5)


def pier(s, layer="pier"):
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


def water(s):
    u = np.linspace(-1, 1, 640); q = np.sign(u) * (62 * np.abs(u) + 5000 * np.abs(u) ** 9); X, Y = np.meshgrid(q, q + 18, indexing="ij"); d = -ground(np.clip(X, -200, 200), np.clip(Y, -200, 200))
    n1, n2 = fbm(X * 0.9, Y * 0.9, 4), fbm(X * 0.35 + 9, Y * 0.35, 3); foam = np.clip(1 - np.abs(d - 0.045 - 0.05 * n2) / 0.05, 0, 1) + 0.7 * np.clip(1 - np.abs(d - 0.24 - 0.14 * n2) / 0.05, 0, 1) * (n1 > 0.46)
    near = ship3d.outside(X, Y, *SHIP); foam = np.where(d < 2, foam, 0) + 0.55 * np.clip(1 - np.abs(near - 0.10) / 0.16, 0, 1) * (n1 > 0.44); Z = np.where(near < -0.15, -0.35, 0.0)
    w = lib3d.mesh_grid("sea", X, Y, Z, {"side": np.full_like(X, 0.30), "depth": np.clip(d / 2.6, 0, 1) ** 0.8, "foam": np.clip(foam, 0, 1)}); w.data.materials.append(coast.sea_mat()); s.add(w, "back")


def harbour(s, far=True):
    xs, ys = np.linspace(-46, 46, 520), np.r_[np.linspace(-60, -20, 60)[:-1], np.linspace(-20, 34, 420)]; X, Y = np.meshgrid(xs, ys, indexing="ij"); Z = ground(X, Y)
    g = lib3d.mesh_grid("beach", X, Y, Z, {"wet": np.clip((0.30 - Z) / 0.24, 0, 1)}); g.data.materials.append(coast.sand_mat()); s.add(g, "back"); water(s)
    ship3d.ship(s, *SHIP, sail="furled", plank="out"); pier(s); oars(s)
    w = lambda *p: ship3d.world(*p, *SHIP); x = PIER[0] + 0.78      # noqa: E731
    for a, b, dr in ((w(-6.6, 0, 2.75), (x, 12.0, 1.30), 0.35), (w(-5.4, -1.35, 2.35), (x, 9.2, 1.30), 0.40)):                         # mooring lines
        tube(s, sag(a, b, dr), 0.017, rope_mat(), "pier", 6)
    fleet(s); v.pebbles(s, 120, (-14, 14, -13, 1.5), 9, (0.03, 0.15)); v.tufts(s, [(-11.5, -4.5), (6.4, -6.0), (8.8, -3.2), (-12.5, -1.5), (4.0, -10.0), (-7.5, -9.2)], 9, (12, 22), 0.6, (0.3, 0.7))


def build(s):
    harbour(s)
    s.light(hdr="qwantani_sunrise_puresky", turn=140, seen=0.95, fill=0.55, sun=6.5, sun_col=(1.0, 0.66, 0.42), sun_dir=(0.66, 0.70, -0.26), exposure=0.05); coast_more.sky_colours(s, [(0.0, (1.55, 1.04, 0.80)), (0.10, (1.40, 1.02, 0.90)), (0.30, (1.02, 0.94, 1.02)), (0.75, (0.74, 0.84, 1.12))]); v.haze((0.88, 0.70, 0.63), 420, 0.72, 20.0); v.finer(1.25, 11, ("h1",))
    v.fold(s, {"h1": {"front": "back", "oars": "pier"}, "h2": {"front": "back"}, "h3": {"front": "back", "fleet": "back", "pier": "back", "oars": "back"}})
