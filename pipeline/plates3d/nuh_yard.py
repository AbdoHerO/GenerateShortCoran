"""The place where the ship of Nuh, peace be upon him, is built (Part 3: 11:36-39; Part 4 uses the finished hull): an ordinary wide plain with some grass.

Base set for render3d.py; the films use its hours: nuh_yard_eve (no ship yet: timber, nails, one adze), nuh_yard_keel and nuh_yard_ribs (cool morning),
nuh_yard_planks (noon), nuh_yard_whole (late noon). The hull is nuh_hull.py. Nothing here says "far from any water" (the sources do not say it), no water is
seen, no settlement, no person. Tools and wood lie still in every picture: the work goes on only between two pictures.

Plan (metres; x right, y away): the hull lies along x around (0, 20), its bow to the right. Timber and planks lie in front of it, left of the middle.
"""
import math

import numpy as np

import lib3d
import nuh_hull as nh
import nuh_town as n
import ship3d as sh
import village3d as v
from lib3d import bpy, fbm, srgb

SEA = False
GRID = (-46, -40)
SHIP = dict(x=0.0, y=20.0, heading=0.0)
ss = lambda q: np.clip(q, 0, 1) ** 2 * (3 - 2 * np.clip(q, 0, 1))             # noqa: E731


def ground(x, y):
    x, y = np.asarray(x, float), np.asarray(y, float); r = np.hypot(x, y - 12)
    return 0.12 * (fbm(x * 0.11 + 3, y * 0.11 + 8, 3) - 0.5) + 0.03 * (fbm(x * 0.8 + 4, y * 0.8, 3) - 0.5) + 2.6 * (fbm(x * 0.018 + 9, y * 0.018 + 6, 3) - 0.5) * ss((r - 42) / 90)


v.ground = ground
_g = lambda x, y: float(ground(np.array([float(x)]), np.array([float(y)]))[0])  # noqa: E731


def view(c, to, hz, fov, over):
    z = _g(c[0], c[1]) + c[2]; k = math.hypot(to[0] - c[0], to[1] - c[1]); return ((c[0], c[1], z), (to[0], to[1], z - k * (1 - 2 * hz) * math.tan(math.radians(fov / 2))), fov, over)


CAMS = {
    "e1": view((-1.0, -9.0, 1.95), (1.2, 12.0), 0.37, 56, (1.40, 1.14)),        # evening: the wide plain, he stands alone
    "e2": view((-4.9, 4.9, 2.05), (-5.0, 11.0), 0.20, 50, (1.36, 1.14)),        # evening: the timber and what lies on it
    "k1": view((29.5, 11.2, 1.85), (10.0, 20.6), 0.40, 54, (1.36, 1.16)),         # morning: along the keel, the post at its end
    "r1": view((-17.5, 6.0, 1.80), (-1.0, 21.5), 0.42, 56, (1.40, 1.16)),       # the ribs, from the left
    "r2": view((-29.0, 13.2, 1.95), (-13.0, 21.4), 0.44, 54, (1.36, 1.16)),     # the ribs from the end, he stands before them (cover)
    "p1": view((9.0, 6.2, 1.80), (-2.0, 19.0), 0.40, 54, (1.40, 1.16)),         # noon: half of the planks are on
    "w1": view((-29.5, -1.5, 1.90), (-13.5, 20.0), 0.40, 56, (1.50, 1.16)),       # the finished hull over the plain
    "w2": view((9.5, 5.0, 1.75), (2.0, 18.0), 0.40, 54, (1.36, 1.16)),          # nearer: he stands at the foot of its side
}
MARKS = {"e1": [(13, 0.2)], "e2": [(9.6, 1.5)], "k1": [(10.5, -1.6)], "r1": [(11.5, -1.2)], "r2": [(9.0, 1.3)], "p1": [(8.2, -0.25)], "w1": [(14, 0.4)], "w2": [(8.5, 0.3)]}


# ------------------------------------------------------------------ what lies there
def timber(s, x, y, rz, rows, L, w, h, seed, layer="gear", mat=None, gap=.05, skew=.03):
    """A stack of squared timbers on two bearers."""
    rg = np.random.default_rng(seed); sh.rng = np.random.default_rng(seed + 9); m = sh.Mesh(); g = _g(x, y); c, d = math.cos(rz), math.sin(rz); P = lambda a, b, z: (x + a * c - b * d, y + a * d + b * c, g + z)      # noqa: E731
    W = rows[0] * (w + gap)
    for a in (-L * .30, L * .30):
        sh.beam(m, [P(a, -W / 2 - .1, .07), P(a, W / 2 + .1, .07)], (c, d, 0), (0, 0, 1), .16, .16, span=5)
    for k, r in enumerate(rows):
        for i in range(r):
            o = (i - (r - 1) / 2) * (w + gap) + rg.normal(0, .012); l, sft, t = L * rg.uniform(.90, 1.02), rg.normal(0, .16), rg.normal(0, skew) * w; z = .15 + h * (k + .5) + .004 * k
            sh.beam(m, [P(sft - l / 2, o - t, z), P(sft, o, z), P(sft + l / 2, o + t, z)], (-d, c, 0), (0, 0, 1), w, h, span=9)
    s.add(m.object(f"stack{seed}", mat, nh._matrix(0, 0, 0, 0)), layer); return .15 + h * len(rows) + g


def loose(s, items, mat, layer="gear", seed=0):
    """Single boards that lie on the ground or on each other: (x, y, z above the ground, turn, length, width, thickness)."""
    sh.rng = np.random.default_rng(seed + 31); m = sh.Mesh()
    for x, y, z, rz, L, w, t in items:
        c, d = math.cos(rz), math.sin(rz); a, b = (x - c * L / 2, y - d * L / 2), (x + c * L / 2, y + d * L / 2); sh.beam(m, [(*a, _g(*a) + z + t / 2), (*b, _g(*b) + z + t / 2)], (-d, c, 0), (0, 0, 1), w, t, span=8)
    s.add(m.object(f"loose{seed}", mat, nh._matrix(0, 0, 0, 0)), layer)


def adze(s, x, y, z, rz, wood, iron, layer="gear"):
    """A simple adze lying on its side: a bent handle, a broad blade tied to it."""
    M = nh._matrix(x, y, math.degrees(rz), z); m = sh.Mesh(); q = np.linspace(0, 1, 9); c = np.stack([.62 * q - .31, .035 * np.sin(q * 3.1), 0 * q + .022], -1)
    sh.beam(m, c, (0, 1, 0), (0, 0, 1), .036 + .010 * q, .030, span=1.2); sh.beam(m, [(.29, -.055, .024), (.315, .085, .024)], (1, 0, 0), (0, 0, 1), .055, .040, span=1.0); s.add(m.object("adze_w", wood, M), layer)
    m = sh.Mesh(); k = np.linspace(0, 1, 6); sh.beam(m, np.stack([.325 - .03 * k ** 2, -.03 - .17 * k, 0 * k + .026], -1), (1, 0, 0), (0, 0, 1), .045 + .040 * k, .016 - .011 * k, span=1.0); s.add(m.object("adze_i", iron, M), layer)


def nails(s, x, y, z, seed, iron, n=46, layer="gear", spread=.15):
    """A small heap of hand-made nails."""
    rg = np.random.default_rng(seed); m = sh.Mesh()
    for _ in range(n):
        r, a = spread * rg.random() ** .7, rg.uniform(0, 6.3); p = np.array([x + r * math.cos(a), y + r * math.sin(a), z + .010 + .045 * (1 - r / spread) * rg.random()]); b = rg.uniform(0, 6.3); d = np.array([math.cos(b), math.sin(b), rg.normal(0, .12)]); L = rg.uniform(.11, .16)
        sh.spar(m, p - d * L / 2, p + d * L / 2, .0065, .0022, n=3, k=6); sh.spar(m, p - d * (L / 2 + .006), p - d * L / 2, .015, .014, n=2, k=8)
    s.add(m.object(f"nails{seed}", iron, nh._matrix(0, 0, 0, 0)), layer)


def chips(s, n, box, seed, layer="back"):
    """Shavings and chips of the work on the ground."""
    rg = np.random.default_rng(seed); X, Y = rg.normal((box[0] + box[1]) / 2, (box[1] - box[0]) / 4, n), rg.normal((box[2] + box[3]) / 2, (box[3] - box[2]) / 4, n); C = [(a, b, _g(a, b) + .012) for a, b in zip(X, Y)]; H = np.stack([rg.uniform(.025, .10, n), rg.uniform(.012, .035, n), rg.uniform(.004, .010, n)], -1)
    s.add(v.blocks(f"chips{seed}", C, H, rg.normal(0, .16, (n, 3)), v.wood_mat("chip", (1.75, 1.35, .88), 1.4), r=.004, rough=.003, tone=rg.random(n), rz=rg.uniform(0, 6.3, n), seed=seed, n=3), layer)


def land(s, tint, hills, glow, grass=.0, haze=.66):
    u = np.linspace(-1, 1, 640); q = np.sign(u) * (56 * np.abs(u) + 2600 * np.abs(u) ** 9); X, Y = np.meshgrid(q, q + 6, indexing="ij")
    at = {"st": 1.0 - .26 * np.clip((fbm(X * .11 + 5, Y * .13, 5) - .40) / .25, 0, 1) + .28 * (fbm(X * .9, Y * .9 + 11, 4) - .5)}
    w = np.maximum(np.abs(X) - 21, 0) + np.maximum(np.abs(Y - 16) - 8.5, 0) + 2.6 * (fbm(X * .30, Y * .30 + 40, 4) - .5); at["road"] = .75 * np.clip((2.2 - w) / 2.6, 0, 1) if s.state else 0 * X; at["rut"] = 0 * X      # trodden earth where the work is
    g = lib3d.mesh_grid("land", X, Y, ground(X, Y), at); g.data.materials.append(v.dirt_mat(True, grass, tint)); s.add(g, "back")
    mat = bpy.data.materials.new("hills"); N, L = lib3d.nodes(mat); b = N["Principled BSDF"]; b.inputs["Base Color"].default_value = (*[c * .8 for c in hills], 1); b.inputs["Roughness"].default_value = 1; em = N.new("ShaderNodeEmission"); em.inputs[0].default_value = (*hills, 1); em.inputs[1].default_value = glow; m = N.new("ShaderNodeMixShader"); m.inputs[0].default_value = haze; L.new(b.outputs[0], m.inputs[1]); L.new(em.outputs[0], m.inputs[2]); L.new(m.outputs[0], N["Material Output"].inputs[0])
    for k, (dist, hgt) in enumerate(((1300, 14), (2000, 34))):
        a, r = np.linspace(-3.14, 3.14, 900), np.linspace(0, 1, 16); A, RR = np.meshgrid(a, r, indexing="ij"); tp = hgt * (.2 + 1.1 * fbm(np.cos(A) * 6 + 31 * k + 8, np.sin(A) * 6 + 2.2 * k + 9, 4)); R = dist * (1 + .16 * RR)
        h = lib3d.mesh_grid(f"yhill{k}", np.sin(A) * R, np.cos(A) * R, tp * np.sin(np.pi * RR) - 2); h.data.materials.append(mat); s.add(h, "back")


def _stand(s):
    out = []
    for k in s.m.SHOTS:
        p, t = np.array(CAMS[k][0][:2]), np.array(CAMS[k][1][:2]); f = (t - p) / np.linalg.norm(t - p); r = np.array([f[1], -f[0]]); out += [p + f * a + r * b for a, b in MARKS.get(k, [])]
    return out


def grass(s, front, seed=3):
    """Dry and green tufts, thick away from the work, none where the lights stand."""
    rg = np.random.default_rng(seed); sp = []
    for x, y in zip(rg.uniform(-46, 46, 5200), rg.uniform(-10, 70, 5200)):
        busy = s.state and abs(x) < 22 and 8 < y < 28; near = min(math.hypot(x - c[0][0], y - c[0][1]) for k, c in CAMS.items() if k in s.m.SHOTS)
        if busy or near < 2.6 or near > 46 or fbm(np.array([x * .12]), np.array([y * .12 + 5]), 3)[0] < .44 + .10 * (near < 12) or any(math.hypot(x - q[0], y - q[1]) < 1.7 for q in _stand(s)):
            continue
        sp.append((x, y))
    v.tufts(s, sp, seed, (3, 6), .5, (.12, .32), "far"); v.tufts(s, front, seed + 1, (6, 12), .45, (.20, .46), "front")


def yard(s, state=None, tint=(1.26, 1.10, .86), hills=(.55, .55, .60), glow=.6, front=()):
    """state: None (before the work), keel, ribs, planks, whole."""
    s.state = state; n.seen = lambda *a, **k: 1.0; land(s, tint, hills, glow)
    new, old, iron = sh.wood("y_new", (1.95, 1.58, 1.12), .78, 1.14), sh.wood("y_old", (1.50, 1.24, .92), .68, 1.05), sh.plain("y_iron", srgb("#3a3532"), .5); iron.node_tree.nodes["Principled BSDF"].inputs["Metallic"].default_value = .7
    for k, (x, y, h) in enumerate(((-34, 46, 4.8), (24, 58, 4.6), (44, 40, 5.0), (-12, 78, 4.8), (62, 66, 4.6), (-60, 60, 5.0), (8, 104, 5.0))):
        n.thorn(s, x, y, h, k, "far")
    if state != "whole":
        a, b = (-6.6, 9.6) if state is None else (-19.0, 7.6) if state != "keel" else (-13.0, 9.0), .16 if state else .42                                            # the timber
        top = timber(s, *a, b, (5, 4) if state != "planks" else (4,), 6.2, .30, .28, 1, mat=old); timber(s, a[0] - 1.0, a[1] + 3.6, b + .10, (4, 4, 3), 7.4, .26, .24, 2, mat=old)
        if state is None:                                                                                      # on top of it: the nails and the adze; boards on the ground
            c, d = math.cos(b), math.sin(b); loose(s, [(a[0] + .9, a[1] - 1.55, .02, b + .06, 4.6, .34, .07), (a[0] + 1.3, a[1] - 1.62, .09, b - .05, 4.0, .30, .07), (a[0] + 2.9, a[1] - 2.35, .02, b + .5, 3.2, .32, .07)], new, seed=1)
            adze(s, a[0] + 1.75 * c + .3 * d, a[1] + 1.75 * d - .3 * c, top + .004, b + 2.5, new, iron); nails(s, a[0] + .75 * c + .3 * d, a[1] + .75 * d - .3 * c, top + .004, 4, iron, 70, spread=.20); chips(s, 120, (a[0] - 1, a[0] + 5, a[1] - 3.6, a[1] - 1.2), 2)
    if state:
        nh.hull(s, SHIP["x"], SHIP["y"], SHIP["heading"], state, z=.50, near="shipb", far="ship"); chips(s, 420, (-15, 15, 9.5, 15.5), 5)
        if state in ("ribs", "planks"):
            timber(s, 13.6, 8.8, -.22, (6, 5, 5), 6.8, .30, .085, 6, mat=new, gap=.02); loose(s, [(4.6, 11.2, .02, .30, 5.2, .34, .08), (5.3, 11.6, .10, .12, 4.8, .32, .08), (-5.2, 11.0, .02, -.24, 5.6, .34, .08)], new, seed=2)
    grass(s, front); v.pebbles(s, 90, (-24, 24, -6, 12), 4, (.03, .12))


HOURS = {
    "eve": dict(light=dict(hdr="qwantani_late_afternoon_puresky", turn=70, seen=1.0, fill=.50, sun=5.6, sun_col=(1.0, .74, .50), sun_dir=(.80, .34, -.30), exposure=.42), hills=(.62, .52, .52), haze=((.86, .72, .60), 260, .5), tint=(1.22, 1.08, .90)),
    "morn": dict(light=dict(hdr="kloofendal_38d_partly_cloudy_puresky", turn=60, seen=1.9, fill=.80, sun=7.0, sun_col=(1.0, .90, .76), sun_dir=(-.62, .50, -.46), exposure=.30), hills=(.56, .62, .70), haze=((.76, .80, .84), 240, .5), tint=(1.20, 1.10, .92)),
    "noon": dict(light=dict(hdr="kloofendal_38d_partly_cloudy_puresky", turn=60, seen=1.8, fill=.72, sun=7.6, sun_col=(1.0, .92, .78), sun_dir=(-.34, .50, -.80), exposure=.22), hills=(.58, .60, .66), haze=((.80, .82, .82), 360, .45), tint=(1.28, 1.12, .88)),
    "late": dict(light=dict(hdr="kloofendal_38d_partly_cloudy_puresky", turn=40, seen=1.8, fill=.70, sun=7.2, sun_col=(1.0, .86, .66), sun_dir=(.60, .56, -.56), exposure=.22), hills=(.58, .57, .62), haze=((.84, .78, .72), 320, .45), tint=(1.28, 1.10, .86)),
}


def make(s, state, hour, front=()):
    h = HOURS[hour]; yard(s, state, h["tint"], h["hills"], front=front); s.light(**h["light"]); v.haze(*h["haze"][:2], h["haze"][2])
