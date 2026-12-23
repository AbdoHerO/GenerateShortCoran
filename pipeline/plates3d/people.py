"""The ordinary people of the 3D films: faceless adult men as animated sprites (Blender, cloth simulated on a posed body).

  <bpy python> -I pipeline/plates3d/people.py look  <out_dir> [man:action:second ...]   quick pictures (no cloth motion kept)
  <bpy python> -I pipeline/plates3d/people.py still <dir> [man ...]                      one standing sprite of each man, for people(K, .., { base })
  <bpy python> -I pipeline/plates3d/people.py pose  <out_dir> <man> [action ...]         strips of the movement, without the cloth
  <bpy python> -I pipeline/plates3d/people.py build [man | man:action | man:~action ...] all sprites (through heavy.sh)
  <bpy python> -I pipeline/plates3d/people.py redo  man:[~]action:3,4 ...                single drawings of a finished action once more
  -> data/plates3d/people/<man>/<action>/NN.png (sun from the left), rNN.png (the mirrored man in the same sun: `flip`),
     sNN.png / tNN.png (their shadows as seen from the sun) and meta.json.   Played by renderer/js/people3d.js.
Finished actions are kept: delete data/plates3d/people/<man>/<action>/ to redo one (and people/_sim/ to redo its cloth).

PICTURE RULES (CLAUDE.md, docs/CINEMATIC_STORY_SKILLS.md sections 3, 7, 8): ordinary adult men only, never a prophet or an
honoured person. The face is one plain smooth skin shape: nothing on it, nothing across it. On the head a low wound cloth, a
tied kerchief or a smooth cap in undyed earthy cloth, never a cord and never plain white (it reads as a modern ghutra).
Cloth sleeves, soft hands without detailed fingers. No pose that looks like prayer: no raised pair of hands, no hand beside
the head, no deep bend. No blue and no green clothes (those are the colours of the light figures).

A man stands at the origin, z up, facing -Y (towards the camera of the sets), his left is +X. Metres, seconds, degrees.
"""
import hashlib
import json
import math
import os
import struct
import sys
import time
from pathlib import Path

import bpy
import numpy as np

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
sys.path.insert(0, str(HERE))
import lib3d  # noqa: E402
from lib3d import attr, mixc, nodes, srgb, tex  # noqa: E402

ASSETS = ROOT / "data" / "plates3d" / "_assets"
SIM = ROOT / "data" / "plates3d" / "people" / "_sim"
OUT = Path(os.environ.get("PEOPLE_OUT") or SIM.parent)         # PEOPLE_OUT: build a finished action again beside the one in use
FPS = 24                                        # of the cloth simulation
PPM = 400                                       # sprite pixels per metre: a man is about 700 px high
ELEV, DIST = 10.0, 9.0                          # the sprite camera looks down like the cameras of the sets
SUN = (0.86, 0.30, -0.46)                       # lib3d.Set.light: from the left and behind the camera
SAMPLES = 32
sm = lambda a, b, x: (lambda u: u * u * (3 - 2 * u))(np.clip((np.asarray(x, float) - a) / (b - a), 0, 1))   # noqa: E731
V = lambda *a: np.array(a, float)               # noqa: E731
unit = lambda a: a / max(1e-9, float(np.linalg.norm(a)))   # noqa: E731


# ------------------------------------------------------------------ skeleton
ARM = unit(V(0.52, 0, -0.854))                  # the arms of the rest shape: half lowered
J = {"pelvis": V(0, 0, 0.92), "spine": V(0, 0, 1.03), "chest": V(0, 0, 1.16), "neck": V(0, 0.008, 1.435), "head": V(0, 0.0, 1.50)}
for _s, _k in ((1, "L"), (-1, "R")):
    _m = V(_s, 1, 1); _sh = V(0.199, 0, 1.350)
    J["uarm" + _k] = _sh * _m; J["farm" + _k] = (_sh + 0.275 * ARM) * _m; J["hand" + _k] = (_sh + 0.525 * ARM) * _m
    J["thigh" + _k] = V(0.09, 0, 0.90) * _m; J["shin" + _k] = V(0.095, -0.012, 0.49) * _m; J["foot" + _k] = V(0.095, 0.012, 0.085) * _m
SEG = {"pelvis": (V(0, 0, 0.84), V(0, 0, 0.98), 0.16), "spine": (V(0, 0, 1.02), V(0, 0, 1.12), 0.15), "chest": (V(0, 0, 1.17), V(0, 0, 1.36), 0.17),
       "neck": (V(0, 0.01, 1.435), V(0, 0.005, 1.49), 0.055), "head": (V(0, 0, 1.55), V(0, 0, 1.68), 0.09)}
for _k in "LR":
    SEG["uarm" + _k] = (J["uarm" + _k], J["farm" + _k], 0.058); SEG["farm" + _k] = (J["farm" + _k], J["hand" + _k], 0.045)
    SEG["thigh" + _k] = (J["thigh" + _k], J["shin" + _k], 0.085); SEG["shin" + _k] = (J["shin" + _k], J["foot" + _k], 0.055)


def rot(yaw=0, pitch=0, roll=0):
    """yaw: turns to his left; pitch: leans forward; roll: leans to his left (degrees)."""
    a, b, c = (math.radians(q) for q in (yaw, pitch, roll))
    Z = np.array([[math.cos(a), -math.sin(a), 0], [math.sin(a), math.cos(a), 0], [0, 0, 1]])
    X = np.array([[1, 0, 0], [0, math.cos(b), -math.sin(b)], [0, math.sin(b), math.cos(b)]])
    Y = np.array([[math.cos(c), 0, math.sin(c)], [0, 1, 0], [-math.sin(c), 0, math.cos(c)]])
    return Z @ X @ Y


def frame(d, p):
    d = unit(d); y = unit(p - d * np.dot(p, d)); return np.stack([d, y, np.cross(d, y)], 1)


def limb(a, target, l1, l2, pole):
    """Two bones from a to the target: the middle joint (bent towards the pole) and the reached end."""
    d = target - a; n = float(np.linalg.norm(d)); u = d / max(n, 1e-9); n = min(max(n, abs(l1 - l2) + 0.02), (l1 + l2) * 0.996)
    q = (l1 * l1 - l2 * l2 + n * n) / (2 * n); h = math.sqrt(max(0.0, l1 * l1 - q * q)); p = unit(pole - u * np.dot(pole, u))
    return a + u * q + p * h, a + u * n


# The pose of a man at rest. Hands: H* wrist position (c* = 1: carried by the chest), P* where the elbow points, F* fingers, N* palm.
REST = dict(pel=V(0, 0, 0), pelR=V(0, 0, 0), spi=V(0, 0, 0), che=V(0, 0, 0), hed=V(0, 0, 0), shL=V(0, 0, 0), shR=V(0, 0, 0),
            HL=J["handL"].copy(), HR=J["handR"].copy(), cL=V(1), cR=V(1), PL=V(0.2, 1, 0.2), PR=V(-0.2, 1, 0.2),
            FL=ARM.copy(), FR=ARM * V(-1, 1, 1), NL=V(ARM[2], 0, -ARM[0]), NR=V(-ARM[2], 0, -ARM[0]),
            AL=J["footL"].copy(), AR=J["footR"].copy(), foL=V(0, 0, 0), foR=V(0, 0, 0))
STAND = {**REST, **dict(pel=V(0.017, 0.0, -0.007), pelR=V(0, 0, 2.0), spi=V(0, 2.0, -1.6), che=V(1.5, 2.5, -1.2), hed=V(-2, -.5, 1.4), shL=V(-.004, -.004, -.017), shR=V(.004, -.002, -.013),
                        HL=V(0.256, -0.085, 0.866), HR=V(-0.252, -0.050, 0.856), PL=V(0.24, 1, 0.1), PR=V(-0.26, 1, 0.1),
                        FL=V(-0.02, -0.20, -1), FR=V(0.02, -0.14, -1), NL=V(-1, 0.25, 0), NR=V(1, 0.30, 0),
                        AL=V(0.112, -0.035, 0.085), AR=V(-0.112, 0.045, 0.085), foL=V(14, 0, 0), foR=V(-18, 0, 0))}


def mix(a, b, u):
    return {k: a[k] * (1 - u) + b[k] * u for k in a}


def solve(p):
    """Pose -> {bone: (R, position)}; a rest point x moves to R (x - J[bone]) + position."""
    M = {}; Rp = rot(*p["pelR"]); P = J["pelvis"] + p["pel"]; M["pelvis"] = (Rp, P)
    Rs = Rp @ rot(*p["spi"]); S = P + Rp @ (J["spine"] - J["pelvis"]); M["spine"] = (Rs, S)
    Rc = Rs @ rot(*p["che"]); C = S + Rs @ (J["chest"] - J["spine"]); M["chest"] = (Rc, C)
    Rh = Rc @ rot(*p["hed"]); Rn = Rc @ rot(*(p["hed"] * 0.45)); N = C + Rc @ (J["neck"] - J["chest"]); M["neck"] = (Rn, N)
    M["head"] = (Rh, N + Rn @ (J["head"] - J["neck"]))
    for s, k in ((1, "L"), (-1, "R")):
        sh = C + Rc @ (J["uarm" + k] - J["chest"] + p["sh" + k]); c = float(p["c" + k][0])
        t = p["H" + k] * (1 - c) + (C + Rc @ (p["H" + k] - J["chest"])) * c
        el, wr = limb(sh, t, 0.275, 0.25, p["P" + k]); d0 = ARM * V(s, 1, 1); q0 = V(0, 1, 0)
        q = p["P" + k]; M["uarm" + k] = (frame(el - sh, q) @ frame(d0, q0).T, sh); M["farm" + k] = (frame(wr - el, q) @ frame(d0, q0).T, el)
        M["hand" + k] = (frame(p["F" + k], p["N" + k]) @ frame(V(0, 0, -1), V(-s, 0, 0)).T, wr)
        hp = P + Rp @ (J["thigh" + k] - J["pelvis"]); fy = float(p["fo" + k][0]); fwd = rot(fy * 0.8) @ V(0, -1, 0)
        kn, an = limb(hp, p["A" + k], 0.41, 0.405, fwd); f0 = V(0, -1, 0)
        M["thigh" + k] = (frame(kn - hp, fwd) @ frame(J["shin" + k] - J["thigh" + k], f0).T, hp)
        M["shin" + k] = (frame(an - kn, fwd) @ frame(J["foot" + k] - J["shin" + k], f0).T, kn); M["foot" + k] = (rot(*p["fo" + k]), an)
    return M


def weights(v, bones, pw=5.0):
    """Smooth skin weights from the distance to each bone, in units of the limb's thickness."""
    W = []
    for b in bones:
        a, c, r = SEG[b]; d = c - a; u = np.clip((v - a) @ d / (d @ d), 0, 1); W.append((np.linalg.norm(v - a - u[:, None] * d, axis=1) / r + 0.05) ** -pw)
    W = np.stack(W, 1); return W / W.sum(1, keepdims=True)


def skin(v, W, bones, M):
    o = np.zeros_like(v)
    for i, b in enumerate(bones):
        R, t = M[b]; o += W[:, i:i + 1] * ((v - J[b]) @ R.T + t)
    return o


def rigid(v, b, M):
    R, t = M[b]; return (v - J[b]) @ R.T + t


# ------------------------------------------------------------------ meshes as (vertices, faces)
def loft(C, A, B, U, W, n=40):
    """Closed tube through the centres C with half-axes A along U and B along W (each may vary per ring and per angle)."""
    C = np.asarray(C, float); m = len(C); th = np.linspace(0, 2 * np.pi, n, endpoint=False)
    A, B = (np.broadcast_to(np.asarray(q, float).reshape(m, -1), (m, n)) for q in (A, B))
    U, W = (np.broadcast_to(np.asarray(q, float), (m, 3)) for q in (U, W))
    R = C[:, None] + (A * np.cos(th))[..., None] * U[:, None] + (B * np.sin(th))[..., None] * W[:, None]
    v = np.concatenate([R.reshape(-1, 3), C[:1], C[-1:]]); i = np.arange(m * n).reshape(m, n); j = np.roll(i, -1, 1)
    f = np.stack([i[:-1], j[:-1], j[1:], i[1:]], -1).reshape(-1, 4).tolist()
    return v, f + [[m * n, int(b), int(a)] for a, b in zip(i[0], j[0])] + [[m * n + 1, int(a), int(b)] for a, b in zip(i[-1], j[-1])]


def pipe(P, r, n=20, caps=True):
    """Round tube along a polyline with rounded ends (r: one radius or one per point)."""
    P = np.asarray(P, float); r = np.broadcast_to(np.asarray(r, float), (len(P),)).copy()
    T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True)
    if caps:
        a = np.linspace(0, np.pi / 2, 5)[:-1]
        P = np.concatenate([[P[0] - T[0] * r[0] * math.cos(q) for q in a], P, [P[-1] + T[-1] * r[-1] * math.cos(q) for q in a[::-1]]])
        r = np.concatenate([[r[0] * math.sin(q) + 1e-4 for q in a], r, [r[-1] * math.sin(q) + 1e-4 for q in a[::-1]]])
        T = np.concatenate([np.repeat(T[:1], 4, 0), T, np.repeat(T[-1:], 4, 0)])
    U = []; u = np.cross(T[0], V(0.31, 0.2, 0.93))
    for t in T:
        u = unit(u - t * np.dot(u, t)); U.append(u)
    U = np.array(U); return loft(P, r, r, U, np.cross(T, U), n)


def interp(z, Z, Q):
    """Smooth curve through the given stations (monotone cubic is not needed: stations are dense)."""
    return np.interp(z, Z, Q)


def join(parts):
    v, f, o = [], [], 0
    for a, b in parts:
        v.append(a); f += [[i + o for i in q] for q in b]; o += len(a)
    return np.concatenate(v), f


def neighbours(n, f):
    e = np.array([[a, b] for q in f for a, b in zip(q, q[1:] + q[:1])], int); return np.unique(np.sort(e, 1), axis=0)


def smooth(v, f, it, lam=0.5, keep=None):
    e = neighbours(len(v), f); d = np.zeros(len(v)); np.add.at(d, e[:, 0], 1); np.add.at(d, e[:, 1], 1); d = np.maximum(d, 1)[:, None]; v = v.copy()
    for _ in range(it):
        s = np.zeros_like(v); np.add.at(s, e[:, 0], v[e[:, 1]]); np.add.at(s, e[:, 1], v[e[:, 0]]); w = v + lam * (s / d - v)
        v = w if keep is None else np.where(keep[:, None], v, w)
    return v


def mesh_ob(name, v, f, link=True):
    me = bpy.data.meshes.new(name); me.from_pydata(np.asarray(v).tolist(), [], f); me.polygons.foreach_set("use_smooth", np.ones(len(f), bool))
    o = bpy.data.objects.new(name, me)
    if link:
        bpy.context.scene.collection.objects.link(o)
    return o


def read(o):
    d = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); me = d.to_mesh()
    v = np.zeros(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", v); f = [list(p.vertices) for p in me.polygons]; d.to_mesh_clear()
    return v.reshape(-1, 3).astype(float), f


def coords(o):
    d = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); v = np.zeros(len(d.data.vertices) * 3, np.float32); d.data.vertices.foreach_get("co", v); return v.reshape(-1, 3).astype(float)


def union(parts, voxel, it=4):
    """One clean skin around overlapping closed parts."""
    v, f = join(parts); o = mesh_ob("u", v, f); m = o.modifiers.new("r", "REMESH"); m.mode = "VOXEL"; m.voxel_size = voxel
    bpy.context.view_layer.update(); v, f = read(o); bpy.data.objects.remove(o); return smooth(v, f, it), f


def cut(v, f, planes, lines=()):
    """Cut the mesh open: planes = [(point, normal, region(v) -> bool)], what lies on the normal's side of the region goes.
    lines: the same, but only a clean seam is cut and nothing goes."""
    import bmesh
    b = bmesh.new(); vs = [b.verts.new(p) for p in v]
    for q in f:
        b.faces.new([vs[i] for i in q])
    for k, (p, n, where) in enumerate([*lines, *planes]):
        b.faces.ensure_lookup_table(); g = [q for q in b.faces if where(np.array(q.calc_center_median()))]
        g = g + list({e for q in g for e in q.edges}) + list({w for q in g for w in q.verts})
        bmesh.ops.bisect_plane(b, geom=g, dist=1e-4, plane_co=p, plane_no=n)
        if k < len(lines):
            continue
        bmesh.ops.delete(b, geom=[q for q in b.faces if where(np.array(q.calc_center_median())) and np.dot(np.array(q.calc_center_median()) - p, n) > 0], context="FACES")
    # the largest piece only
    left, best = set(b.verts), []
    while left:
        s = [left.pop()]; c = []
        while s:
            q = s.pop(); c.append(q)
            for e in q.link_edges:
                w = e.other_vert(q)
                if w in left:
                    left.discard(w); s.append(w)
        best = c if len(c) > len(best) else best
    keep = set(best); bmesh.ops.delete(b, geom=[q for q in b.verts if q not in keep or not q.link_faces], context="VERTS")
    bmesh.ops.remove_doubles(b, verts=b.verts, dist=0.0025); b.verts.index_update()
    v = np.array([q.co for q in b.verts], float); f = [[w.index for w in q.verts] for q in b.faces]; b.free(); return v, f


def boundary(f):
    """Vertices on an open edge."""
    c = {}
    for q in f:
        for a, b in zip(q, q[1:] + q[:1]):
            k = (min(a, b), max(a, b)); c[k] = c.get(k, 0) + 1
    return np.array(sorted({i for k, n in c.items() if n == 1 for i in k}), int)


def smooth_edge(v, f, it):
    """Straighten the open edges of a cloth: each edge point moves towards its two neighbours on the edge."""
    c = {}
    for q in f:
        for a, b in zip(q, q[1:] + q[:1]):
            k = (min(a, b), max(a, b)); c[k] = c.get(k, 0) + 1
    e = np.array([k for k, n in c.items() if n == 1]); d = np.zeros(len(v)); np.add.at(d, e.ravel(), 1); on = d > 0; v = v.copy()
    for _ in range(it):
        s = np.zeros_like(v); np.add.at(s, e[:, 0], v[e[:, 1]]); np.add.at(s, e[:, 1], v[e[:, 0]]); v[on] += .5 * (s[on] / d[on, None] - v[on])
    return v


def ripple(th, seed, n, jitter=0.35):
    """A closed wavy line with about n uneven waves: the spare cloth that becomes folds."""
    r = np.random.default_rng(seed); s = 0
    for k, a in ((n, 1.0), (n - 3, 0.7), (n + 4, 0.55), (max(2, n // 2), 0.6)):
        s = s + a * (1 + jitter * r.normal()) * np.cos(k * th + r.uniform(0, 6.3))
    return s / 1.7


# ------------------------------------------------------------------ the body (hidden under the cloth, only for the simulation) and its skin
TORSO = ((0.80, .150, .125), (0.92, .165, .135), (1.02, .164, .128), (1.12, .178, .130), (1.24, .200, .136), (1.33, .197, .122), (1.38, .156, .098), (1.425, .078, .074), (1.47, .060, .061))
BB = ["pelvis", "spine", "chest", "neck", "uarmL", "farmL", "uarmR", "farmR", "thighL", "shinL", "thighR", "shinR"]


LEG_Z, LEG_R = [.105, .125, .15, .22, .40, .60, .80], [.050, .054, .068, .080, .086, .096, .102]        # loose trousers


def body(w):
    g = w["girth"]
    z, a, b = (np.array(q) for q in zip(*TORSO)); fat = .016 if "legs" in w else 0; parts = [loft(np.c_[z * 0, z * 0, z], a * g, b * g, V(1, 0, 0), V(0, 1, 0))]
    for k in "LR":
        parts.append(pipe([J["uarm" + k], (J["uarm" + k] + J["farm" + k]) / 2, J["farm" + k], (J["farm" + k] + J["hand" + k]) / 2, J["hand" + k]], np.array([.064, .057, .048, .046, .036])))
        parts.append(pipe([J["thigh" + k], (J["thigh" + k] + J["shin" + k]) / 2, J["shin" + k], J["shin" + k] * 0.62 + J["foot" + k] * 0.38, J["foot" + k]], np.array([.090, .084 + fat, .064 + 1.9 * fat, .062 + 1.9 * fat, .043])))
    v, f = union(parts, 0.020, 1); return v, f, weights(v, BB)


def head_mesh(ears):
    z = np.array([1.468, 1.474, 1.488, 1.508, 1.535, 1.57, 1.61, 1.65, 1.69, 1.72, 1.742, 1.752]); a = np.array([.010, .026, .046, .061, .075, .087, .0935, .0945, .087, .070, .043, .012])
    cy = np.array([-.066, -.064, -.055, -.044, -.030, -.016, -.006, .000, .004, .006, .008, .008]); b = np.array([.010, .024, .046, .064, .082, .098, .109, .113, .106, .087, .054, .014])
    p = [loft(np.c_[z * 0, cy, z], a, b, V(1, 0, 0), V(0, 1, 0), 48), pipe([V(0, .012, 1.38), V(0, .014, 1.45), V(0, .012, 1.55)], np.array([.064, .056, .056]), 28)]
    if ears:
        for s in (1, -1):
            t = np.linspace(0, np.pi, 9); c = np.c_[0 * t + s * 0.092, 0.012 + 0 * t, 1.603 + 0.036 * np.cos(t)]
            p.append(loft(c, 0.013 * np.sin(t) + .001, 0.021 * np.sin(t) + .001, V(1, 0.25 * s, 0), V(-0.25 * s, 1, 0), 16))
    return union(p, 0.0048, 14)


def hand_mesh(kind):
    """A soft left hand, wrist at the origin, fingers down (-Z), palm towards -X, thumb forward (-Y)."""
    curl = {"rest": (26, 34, 22), "open": (5, 10, 8), "grip": (62, 82, 50), "hold": (46, 62, 38)}[kind]; S = 1.10
    p = [loft([V(0, 0, .035), V(0, 0, 0), V(0, 0, -.03), V(0, 0, -.062), V(0, 0, -.088)], [.024, .021, .019, .018, .015], [.027, .028, .038, .042, .040], V(1, 0, 0), V(0, 1, 0), 28)]
    for i, (y, ln, r) in enumerate(((-.030, .070, .0112), (-.0105, .078, .0116), (.0095, .073, .0112), (.0285, .058, .0100))):
        a, q = 0.0, V(0.002, y, -.082); pts = [q]
        for c, s in zip(curl, (0.45, 0.31, 0.24)):
            for _ in range(3):
                a += math.radians(c + 3 * i) / 3; q = q + V(-math.sin(a), 0.03 * (i - 1.5), -math.cos(a)) * ln * s / 3; pts.append(q)
        p.append(pipe(pts, r, 14))
    t = {"rest": (V(-.35, -.55, -.75), V(-.45, -.12, -.88)), "open": (V(-.10, -.72, -.65), V(-.10, -.42, -.88)), "grip": (V(-.62, -.55, -.55), V(-.72, .45, -.50)), "hold": (V(-.66, -.62, -.42), V(-.80, .30, -.50))}[kind]
    a = V(-.006, -.026, -.026); b = a + unit(t[0]) * .036; p.append(pipe([a, (a + b) / 2, b, b + unit(t[1]) * .016, b + unit(t[1]) * .032], np.array([.0155, .0145, .0125, .012, .0108]), 14))
    v, f = union(p, 0.0034, 7); return v * S, f


GRIP = {"grip": V(-0.0225, 0, -0.091), "hold": V(-0.033, 0, -0.092)}      # where a rope / a shaft passes through the closed left hand


def foot_mesh(shin=True):
    """A soft left foot with a sandal, ankle at the origin, toes to -Y. Returns the skin and the leather."""
    y = np.array([.068, .060, .035, .0, -.04, -.08, -.115, -.145, -.160]); a = np.array([.012, .026, .034, .035, .037, .043, .046, .038, .014]); h = np.array([.020, .034, .044, .046, .036, .026, .019, .014, .006])
    x = np.array([0, 0, 0, 0, .002, .004, .004, .002, .0]); c = np.c_[x, y, -.070 + h]
    foot = [loft(c, a, h, V(1, 0, 0), V(0, 0, 1), 28), pipe([V(0, .012, -.03), V(0, .010, .05), V(0, -.002, .16), V(0, -.008, .26)][:4 if shin else 2], np.array([.037, .036, .044, .050])[:4 if shin else 2], 28)]
    v, f = union(foot, 0.0048, 8)
    s = [loft(np.c_[x, y * 1.05, 0 * y - .078], a + .006, 0 * y + .0085, V(1, 0, 0), V(0, 0, 1), 28)]
    t = np.linspace(-0.12, np.pi + 0.12, 26)
    for yy, w, hh, tilt in ((-.088, .049, .056, 0.10), (-.030, .046, .083, 0.25)):
        c = np.c_[.003 + w * np.cos(t), yy + tilt * .05 * np.sin(t), -.076 + hh * np.sin(t)]; T = np.gradient(c, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True); Y = np.repeat(V(0, 1, 0)[None], len(c), 0)
        s.append(loft(c, 0 * t + .0125, 0 * t + .0032, Y, np.cross(T, Y), 12))
    return (v, f), join(s)


# ------------------------------------------------------------------ clothes
COAT = (.060, .040, .34, .055)                     # the open coat: half opening at the neck, how much it widens per metre down, hem, end on the arm


def coat_lines():
    a, b, h, e = COAT; out = [(V(0, 0, h), V(0, 0, -1), lambda c: abs(c[0]) < .5)]
    for s in (1, -1):
        d = ARM * V(s, 1, 1); out += [(V(s * a, 0, 1.45), unit(V(s, 0, b)), lambda c: c[1] < 0 and abs(c[0]) < .16 and c[2] > .3), (J["uarmL" if s > 0 else "uarmR"] + d * e, d, (lambda s: lambda c: on_arm(c[None], s)[0] > -.05)(s))]
    return out


def on_arm(v, s):
    """How far along the arm (metres from the shoulder) a point of the sleeve is; below 0 elsewhere."""
    d = ARM * V(s, 1, 1); q = v - J["uarmL" if s > 0 else "uarmR"]; t = q @ d; return np.where((np.linalg.norm(q - t[:, None] * d, axis=1) < .125) & (v[:, 0] * s > .198), t, -.1)


def robe(w):
    """The robe or tunic in the rest pose, cut open at the neck, the cuffs and the hem, with spare cloth for the folds."""
    g, hem = w["girth"], w["hem"]; th = np.linspace(0, 2 * np.pi, 200, endpoint=False); sash = w.get("sash")
    Z = [hem - .06, hem, .60, .78, .88, .945, .975, 1.035, 1.075, 1.16, 1.26, 1.335, 1.375, 1.408, 1.44, 1.50]
    wa = (.200, .182, .182, .198) if sash else (.212, .212, .213, .215); fl = w["flare"]
    A = [fl, fl, .5 * fl + .105, .214, .208, *wa, .215, .223, .211, .168, .120, .087, .080]
    wb = (.170, .144, .144, .156) if sash else (.182, .178, .176, .170); fb = fl * .90
    B = [fb, fb, .5 * fb + .10, .188, .180, *wb, .162, .160, .140, .114, .096, .084, .080]
    z = np.linspace(hem - .06, 1.50, 130); a, b = np.interp(z, Z, A), np.interp(z, Z, B); k = np.where(z < 1.36, g, 1 + (g - 1) * (1.45 - z).clip(0) / .09)
    n = w.get("pleats", 20 if sash else 13)
    amp = np.interp(z, [hem, .72, .92, 1.0, 1.07, 1.20, 1.32], [.016, .014, .010, .0085, .0085, .005, 0]) if sash else np.interp(z, [hem, .8, 1.2, 1.33], [.026, .018, .010, 0])
    r1, r2 = ripple(th, w["seed"], n), ripple(th, w["seed"] + 1, n // 2 + 2); u = sm(hem, 1.0, z)[:, None]; R = amp[:, None] * (r1 * u + r2 * (1 - u) * 1.2)
    parts = [loft(np.c_[z * 0, z * 0 + .004, z], (a * k)[:, None] + R, (b * k)[:, None] + R, V(1, 0, 0), V(0, 1, 0), 200)]
    ln, sr = w.get("sleeve", .553), w.get("cuff", .066); planes = [(V(0, 0, hem), V(0, 0, -1), lambda c: abs(c[0]) < .5), (V(0, 0, 1.452), V(0, 0, 1), lambda c: abs(c[0]) < .13)]
    for s, key in ((1, "L"), (-1, "R")):
        d = ARM * V(s, 1, 1); t = np.linspace(-.05, ln + .06, 64); c = J["uarm" + key] + t[:, None] * d + V(0, .004, -.006); u = V(0, 1, 0); q = np.cross(d, u)
        r = np.interp(t, [-.05, .02, .12, .27, ln], [.040, .054, .074, .073 + (sr - .066) * .5, sr]); wv = 0.006 * np.sin(t * 70 + w["seed"]) * sm(.10, .2, t) + 0.004 * np.sin(t * 41 + 2 * w["seed"]) * sm(.10, .2, t)
        rp = .0035 * ripple(np.linspace(0, 2 * np.pi, 60, endpoint=False), w["seed"] + 5 * s, 9) * sm(.05, .2, t)[:, None]
        parts.append(loft(c, (r + wv)[:, None] + rp, (r + wv)[:, None] + rp, u, q, 60)); planes.append((J["uarm" + key] + d * ln, d, (lambda s: lambda c: c[0] * s > .33 and c[2] > .78)(s)))
    v, f = union(parts, w.get("voxel", .0145), 3); v = smooth(v, f, 14, .5, (v[:, 2] < 1.29) | (np.abs(v[:, 0]) < .11)); v, f = cut(v, f, planes, coat_lines() if "coat" in w else ())
    arm = np.maximum(*[on_arm(v, s) for s in (1, -1)])
    pin = np.maximum(sm(1.325, 1.385, v[:, 2]) * (1 - sm(-.01, .05, arm)), 0.0)
    if sash:
        pin = np.maximum(pin, sm(.940, .968, v[:, 2]) * (1 - sm(1.042, 1.075, v[:, 2])) * (arm < .05))
    pin = np.maximum(pin, np.where(arm > .10, .10 + .75 * sm(ln - .07, ln - .015, arm), 0))      # the sleeve hangs free but its cuff stays at the wrist
    tr = w.get("trim_w", .020); hemd = np.where(arm > .1, np.abs(ln - arm), v[:, 2] - hem); neck = np.where((np.abs(v[:, 0]) < .12) & (v[:, 2] > 1.38), 1.452 - v[:, 2], 1.0)
    at = {"trim": np.minimum(hemd, neck * 1.4) - tr, "low": 1 - sm(hem, hem + .28, np.where(arm > .1, 9, v[:, 2])), "u": v[:, 0]}
    return dict(v=v, f=f, W=weights(v, BB[:8] + BB[8:]), pin=pin, at=at)


HC, HX = V(0, .003, 1.622), V(.1085, .1285, .1465)     # the cloth on the skull: centre and half-axes
hold_at = lambda ap: np.radians(56) + np.radians(27) * sm(.3, 2.9, ap)   # noqa: E731  above this line the cloth rests on the head


def on_skull(psi, ph, out=0.0):
    """A point of the cloth's skull (angle from the crown, angle from the front) and the direction outwards."""
    n = np.stack([np.sin(psi) * np.sin(ph) / HX[0], -np.sin(psi) * np.cos(ph) / HX[1], np.cos(psi) / HX[2]], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True)
    p = HC + np.stack([HX[0] * np.sin(psi) * np.sin(ph), -HX[1] * np.sin(psi) * np.cos(ph), HX[2] * np.cos(psi)], -1); return p + np.asarray(out)[..., None] * n, n


def head_cloth(w):
    """A plain cloth laid loosely over the head: its front edge at the hair line, its sides falling beside the cheeks (or thrown
    back behind the shoulder) to the shoulders and the back. Nothing lies on the face."""
    h = w["head"]; nphi, nr = 150, 44; ph = np.linspace(-np.pi, np.pi, nphi, endpoint=False); ap = np.abs(ph); L_, R_ = h.get("open", (34, 72)), h.get("open_r", h.get("open", (34, 72)))
    front, side, back = h.get("front", .146), h.get("side", .43), h.get("back", .50); lift = np.where(ph > 0, sm(*np.radians(L_), ap), sm(*np.radians(R_), ap)); hemL = side + (back - side) * sm(np.radians(100), np.radians(160), ap)
    L = front + (hemL - front) * lift; psi = np.linspace(0, np.pi / 2, 200); arc = np.concatenate([[0], np.cumsum(np.hypot(np.diff(np.sin(psi)) * .118, np.diff(np.cos(psi)) * HX[2]))]); s1 = arc[-1]; sc = np.interp(hold_at(ap), psi, arc)[None]
    fr = (np.linspace(0, 1, nr) ** 0.92)[1:]; s = fr[:, None] * L[None]; q = np.interp(np.minimum(s, s1), arc, psi); down = np.maximum(0, s - s1); near = sm(.030, .004, L[None] - s)
    rp = ripple(ph, w["seed"] + 9, 12) * .55 + ripple(ph, w["seed"] + 12, 6) * .75; free = sm(0, .10, s - sc); side_ = sm(.45, .8, ap); amp = .013 * free * side_ + .012 * sm(0, .2, down) + .0055 * sm(.02, .10, s); rad = 1 + .06 * free * side_ + .95 * down
    sag = .0045 * np.sin(3 * ph + 7 * s / .15 + w["seed"]) * sm(.02, .08, s) * (1 - sm(.15, .22, s)) + .007 * near * (1 - side_)      # slack folds over the crown, a rolled front edge
    X = HC[0] + (HX[0] * np.sin(q) * rad + amp * rp + sag) * np.sin(ph); Y = HC[1] - (HX[1] * np.sin(q) * rad + amp * rp + sag) * np.cos(ph); Zz = HC[2] + (HX[2] + np.abs(sag)) * np.cos(q) - down
    m = nr - 1; v = np.concatenate([np.stack([X, Y, Zz], -1).reshape(-1, 3), [HC + V(0, 0, HX[2])]]); i = np.arange(m * nphi).reshape(m, nphi); j = np.roll(i, -1, 1)
    f = np.stack([i[:-1], i[1:], j[1:], j[:-1]], -1).reshape(-1, 4).tolist() + [[m * nphi, int(a), int(b)] for a, b in zip(i[0], j[0])]
    pin = np.concatenate([np.maximum(1 - sm(.0, .055, s - sc), 1 - sm(.75, 1.05, np.broadcast_to(ap, s.shape))).ravel(), [1]]); stripe = np.abs(s - hemL[None] + .036) - .007
    return dict(v=v, f=f, pin=pin, at={"trim": np.concatenate([stripe.ravel(), [1]]), "u": (s * np.sin(ph)).ravel().tolist() + [0], "low": 0 * pin})


def wound_cloth(w):
    """A long plain cloth wound low and loosely around the head: a slack crown and a few uneven turns that cross above the
    forehead, with a short loose end behind the ear. Its lowest turn stays above the hair line, never on the face."""
    g = np.random.default_rng(w["seed"]); ph = np.linspace(-np.pi, np.pi, 97)[:-1]; m = 22; t = np.linspace(0, 2 * np.pi, m, endpoint=False); parts = []
    q = np.linspace(0, np.radians(66), 22); P, _ = on_skull(np.repeat(q[1:, None], 96, 1), np.repeat(ph[None], 21, 0), .004 + .0035 * ripple(ph, w["seed"] + 3, 7)[None] * np.sin(q[1:, None] * 1.3)); low = HC + (P[-1] - HC) * V(.72, .72, 1)
    r_ = np.concatenate([P.reshape(-1, 3), low, [HC + V(0, 0, HX[2] + .004)], [low.mean(0)]]); i = np.arange(22 * 96).reshape(22, 96); j = np.roll(i, -1, 1); top, bot = 22 * 96, 22 * 96 + 1
    parts.append((r_, np.stack([i[:-1], j[:-1], j[1:], i[1:]], -1).reshape(-1, 4).tolist() + [[top, int(b), int(a)] for a, b in zip(i[0], j[0])] + [[bot, int(a), int(b)] for a, b in zip(i[-1], j[-1])]))
    for k, (pf, pb, roll, out, hw) in enumerate(((49, 95, 4, .006, .024), (47, 86, -7, .0135, .025), (39, 80, 8, .013, .023), (33, 71, -5, .0150, .022), (26, 60, 6, .009, .020))):
        c = np.radians((pf + pb) / 2 - (pb - pf) / 2 * np.cos(ph) + roll * np.sin(ph) + 1.6 * np.sin(2 * ph + g.uniform(0, 6))); o = out + .0025 * np.sin(3 * ph + g.uniform(0, 6)); P, n = on_skull(c, ph, o)
        T = np.gradient(np.concatenate([P[-1:], P, P[:1]]), axis=0)[1:-1]; T /= np.linalg.norm(T, axis=1, keepdims=True); B = np.cross(n, T); wd = hw * (1 + .16 * np.sin(2 * ph + g.uniform(0, 6))); fold = 1 + .22 * np.cos(4 * t[None] + 2.2 * np.sin(ph + k)[:, None] + k)
        X = P[:, None] + (wd[:, None] * np.sin(t)[None])[..., None] * B[:, None] + (.0098 * np.cos(t)[None] * fold)[..., None] * n[:, None]; ii = np.arange(96 * m).reshape(96, m); jj = np.roll(ii, -1, 0)
        parts.append((X.reshape(-1, 3), np.stack([ii, jj, np.roll(jj, -1, 1), np.roll(ii, -1, 1)], -1).reshape(-1, 4).tolist()))
    v, f = union(parts, .0038, 3); low = HC[2] + HX[2] * math.cos(math.radians(62.5)); k = sm(.030, -.075, v[:, 1]); v[:, 2] = np.where(v[:, 2] < low, v[:, 2] + k * .8 * (low - v[:, 2]), v[:, 2]); v = smooth(v, f, 3)      # the front stays above the hair line
    # the loose end
    s = np.linspace(0, 1, 26); a = np.radians(w["head"].get("end", 158)); P0, n0 = on_skull(np.radians(84), a, .012); ln = w["head"].get("tail", .13); C = P0 + s[:, None] * V(0, 0, -ln) + (.002 + .006 * np.sin(np.pi * s * .8) - .012 * s ** 2)[:, None] * n0 * V(1, 1, 0); side = unit(np.cross(n0, V(0, 0, 1))); y = np.linspace(-1, 1, 15)
    X = C[:, None] + ((.020 + .014 * s)[:, None] * y[None])[..., None] * side + (.0055 * np.cos(y * 5.5 + 1)[None] * (1 - .3 * s)[:, None])[..., None] * n0; ii = np.arange(26 * 15).reshape(26, 15)
    return (v, f), (X.reshape(-1, 3), np.stack([ii[:-1, :-1], ii[:-1, 1:], ii[1:, 1:], ii[1:, :-1]], -1).reshape(-1, 4).tolist())


def kerchief(w):
    """A square of plain cloth tied at the nape: its edge at the hair line, over the tops of the ears, with a small knot and two
    short ends behind."""
    g = np.random.default_rng(w["seed"]); n, m = 132, 44; ph = np.linspace(-np.pi, np.pi, n, endpoint=False); ap = np.abs(ph); u = np.linspace(0, 1, m)[1:, None]
    edge = np.radians(60 + 25 * sm(.35, 1.45, ap) + 19 * sm(1.6, 2.9, ap)); q = u * edge[None]; back = sm(.6, 2.6, ap)[None]                # the folds run back to the knot
    fold = .0042 * np.sin(u * 17 + 2.4 * ap[None] + g.uniform(0, 6)) * back * np.sin(np.pi * u) ** .5 + .0030 * np.sin(u * 9 - 1.7 * ph[None] + 1) * np.sin(np.pi * u) + .0030 * ripple(ph, w["seed"] + 3, 6)[None] * u * (1 - back)
    P, _ = on_skull(q, np.repeat(ph[None], m - 1, 0), .003 + .010 * np.sin(np.pi * u) * (.5 + .5 * back) + fold + .0035 * sm(.90, 1, u)); v = np.concatenate([P.reshape(-1, 3), [HC + V(0, 0, HX[2] + .006)]])
    i = np.arange((m - 1) * n).reshape(m - 1, n); j = np.roll(i, -1, 1); f = np.stack([i[:-1], i[1:], j[1:], j[:-1]], -1).reshape(-1, 4).tolist() + [[(m - 1) * n, int(a), int(b)] for a, b in zip(i[0], j[0])]
    K, k = on_skull(np.radians(101), np.pi, .012); t = np.linspace(0, np.pi, 9); a = K + V(0, 0, 1) * (-.017 * np.cos(t))[:, None]; knot = loft(a, .025 * np.sin(t) + .001, .017 * np.sin(t) + .001, V(1, 0, 0), V(0, 1, 0), 18); ends = []
    for s_, ln in ((1, .125), (-1, .095)):
        s = np.linspace(0, 1, 22); C = K + V(.010 * s_, .004, -.006) + s[:, None] * V(.030 * s_, .004, -ln); y = np.linspace(-1, 1, 11); X = C[:, None] + ((.011 + .017 * s)[:, None] * y[None])[..., None] * V(1, 0, .25 * s_) + (.004 * np.cos(y * 5 + s_)[None] * (1 - .3 * s)[:, None])[..., None] * V(0, 1, 0)
        ii = np.arange(22 * 11).reshape(22, 11); ends.append((X.reshape(-1, 3), np.stack([ii[:-1, :-1], ii[:-1, 1:], ii[1:, 1:], ii[1:, :-1]], -1).reshape(-1, 4).tolist()))
    return (v, f), join([knot] + ends)


def cap_mesh(w):
    """A plain close cap of smooth cloth with a narrow flat hem, on the head above the forehead."""
    c = w["head"]; e = np.radians(68); q = np.linspace(0, e, 26); H = V(0, .004, 1.628); ax = V(.1025, .1215, c.get("tall", .139)); n = 72; th = np.linspace(0, 2 * np.pi, n, endpoint=False)
    wob = 1 + .008 * ripple(th, w["seed"] + 3, 5)[None] * np.sin(q)[:, None]; pw = np.sin(q)[:, None] ** .82                          # a little squarer than the skull
    pts = np.stack([ax[0] * pw * np.cos(th) * wob, ax[1] * pw * np.sin(th) * wob, ax[2] * np.cos(q)[:, None] + 0 * th], -1)[::-1]
    v = np.concatenate([pts.reshape(-1, 3), [V(0, 0, ax[2])]]); m = len(q); i = np.arange(m * n).reshape(m, n); j = np.roll(i, -1, 1)
    f = np.stack([i[:-1], j[:-1], j[1:], i[1:]], -1).reshape(-1, 4).tolist() + [[m * n, int(a), int(b)] for a, b in zip(i[-1], j[-1])]
    k = np.sin(e) ** .82; P = np.c_[ax[0] * k * np.cos(th), ax[1] * k * np.sin(th), 0 * th + ax[2] * np.cos(e) + .004]; R = np.c_[np.cos(th), np.sin(th), 0 * th]; t2 = np.linspace(0, 2 * np.pi, 16, endpoint=False)
    ring = P[:, None] + (-.0002 + .0021 * np.cos(t2))[None, :, None] * R[:, None] + .0085 * np.sin(t2)[None, :, None] * V(0, 0, 1); ii = np.arange(n * 16).reshape(n, 16); a, b = ii, np.roll(ii, -1, 0)
    g = np.stack([a, b, np.roll(b, -1, 1), np.roll(a, -1, 1)], -1).reshape(-1, 4).tolist(); v, f = join([(v, f), (ring.reshape(-1, 3), g)]); return v @ rot(0, c.get("tip", -10), 0).T + H, f


def hair_mesh(hv, hf):
    """Short dark hair under the cap: a thin shell over the back and the sides of the skull, well behind the face."""
    y, z = hv[:, 1], hv[:, 2]; edge = np.interp(z, [1.49, 1.515, 1.54, 1.57, 1.60, 1.64, 1.70], [.052, .044, .036, .022, .004, -.012, -.020]); m = sm(-.006, .012, y - edge) * sm(1.500, 1.518, z); keep = m > .01
    f = [q for q in hf if all(keep[i] for i in q)]; use = np.unique(np.array([i for q in f for i in q])); idx = -np.ones(len(hv), int); idx[use] = np.arange(len(use))
    d = hv - V(0, .005, 1.62); d /= np.linalg.norm(d, axis=1, keepdims=True); v = hv + d * (.0085 * m - .0015)[:, None]; return v[use], [[int(idx[i]) for i in q] for q in f]


def trousers(w):
    """Loose trousers gathered at the ankles (only their lower part shows under the tunic)."""
    parts = []; W = []; z = np.linspace(w["hem"] + .10, .105, 60); n = 72; th = np.linspace(0, 2 * np.pi, n, endpoint=False)
    for s, k in ((1, "L"), (-1, "R")):
        c = np.stack([np.interp(z, [.085, .49, .90], [J[b + k][i] for b in ("foot", "shin", "thigh")]) for i in (0, 1)] + [z], 1); r = np.interp(z, LEG_Z, LEG_R) * (1 + .3 * (w["girth"] - 1)) - .004
        fold = .0055 * ripple(th, w["seed"] + 30 + s, 8)[None] * (sm(.108, .16, z) * (1 - .45 * sm(.2, .5, z)))[:, None] + .0022 * np.sin(z[:, None] * 62 + 1.6 * np.sin(th + s)[None] + s) * (1 - sm(.22, .40, z))[:, None] * sm(.125, .17, z)[:, None]
        v, f = loft(c, r[:, None] + fold, r[:, None] + fold, V(1, 0, 0), V(0, 1, 0), n); v = smooth(v, f, 6); parts.append((v, f)); W.append(weights(v, ["thigh" + k, "shin" + k]))
    v, f = join(parts); q = np.zeros((len(v), 4)); q[:len(W[0]), :2], q[len(W[0]):, 2:] = W[0], W[1]; return v, f, q


def sash_mesh(w):
    """Several turns of cloth around the waist, with uneven folds."""
    g = w["girth"]; n, m = 120, 30; th = np.linspace(0, 2 * np.pi, n, endpoint=False); q = np.linspace(0, 2 * np.pi, m, endpoint=False); h = w["sash"].get("half", .044)
    a, b = .186 * g + .004, .148 * g + .004; zc = 1.004 + .006 * np.sin(th + 1); wr = sum(.0024 * np.cos(k * q[None] + p * th[:, None] * 1 + o) for k, p, o in ((5, 1, .4), (8, -2, 2.0), (3, 1, 4.0)))
    r = .0125 * np.abs(np.cos(q)) ** .6 * np.sign(np.cos(q)) + wr * (np.cos(q) > -.2); X = np.stack([(a + r) * np.cos(th)[:, None], (b + r) * np.sin(th)[:, None] + .004, zc[:, None] + h * np.sin(q)[None] + 0 * r], -1)
    i = np.arange(n * m).reshape(n, m); j = np.roll(i, -1, 0); f = np.stack([i, j, np.roll(j, -1, 1), np.roll(i, -1, 1)], -1).reshape(-1, 4).tolist(); return X.reshape(-1, 3), f


# ------------------------------------------------------------------ simulation
def pc2(path, frames):
    fr = np.asarray(frames, np.float32)
    with open(path, "wb") as h:
        h.write(struct.pack("<12siiffi", b"POINTCACHE2\0", 1, fr.shape[1], 1.0, 1.0, fr.shape[0])); h.write(fr.tobytes())


def animated(name, f, frames):
    p = SIM / f"{os.getpid()}_{name}.pc2"; pc2(p, frames); o = mesh_ob(name, frames[0], f); m = o.modifiers.new("anim", "MESH_CACHE"); m.cache_format = "PC2"; m.filepath = str(p); m.frame_start = 1; return o


def collider(o, thick, fric=8.0):
    o.modifiers.new("hit", "COLLISION"); c = o.collision; c.thickness_outer, c.thickness_inner, c.cloth_friction, c.damping = thick, 0.03, fric, 0.4


def cloth(o, pin, mass=.25, bend=.6, stiff=10, air=1.2, q=4, dist=.004):
    g = o.vertex_groups.new(name="pin")
    for lv in np.unique(np.round(pin, 2)):
        if lv > 0:
            g.add(np.nonzero(np.round(pin, 2) == lv)[0].tolist(), float(lv), "REPLACE")
    m = o.modifiers.new("cloth", "CLOTH"); s = m.settings; s.quality, s.mass, s.air_damping = q, mass, air; s.bending_model = "ANGULAR"; s.vertex_group_mass = "pin"; s.pin_stiffness = 1.0
    s.tension_stiffness = s.compression_stiffness = stiff; s.shear_stiffness = stiff * .35; s.bending_stiffness = bend; s.tension_damping = s.compression_damping = 6; s.shear_damping = 5; s.bending_damping = .6
    c = m.collision_settings; c.use_collision, c.distance_min, c.collision_quality, c.use_self_collision = True, dist, 2, False; m.point_cache.frame_start = 1; m.point_cache.frame_end = 1000; return m


def fresh():
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.context.scene.render.fps = FPS


def step(objs, n, want):
    sc = bpy.context.scene; got = {o.name: {} for o in objs}
    for k in range(1, n + 1):
        sc.frame_set(k)
        if k - 1 in want:
            for o in objs:
                got[o.name][k - 1] = coords(o)
    return got


def simulate(man, action, times=None, tag=None):
    """Cloth on the posed man at the action's sample times -> {part: (faces, [vertices per sample])} in his own space."""
    w = MEN[man]; A = ACTIONS[action]; ts = list(times if times is not None else A["t"]); f_ = SIM / f"{man}_{tag or action}.npz"; m_ = len(ts); (i0, i1), ez = A["loop"], A.get("ease", 0); round_ = times is None and A["mode"] == "cycle"
    if round_:                                                     # one more round of the loop: the cloth of the two rounds is mixed so that its end meets its start
        ts += [t + (ts[i0 + 1] - ts[i0]) * (i1 + 1 - i0) for t in ts[i0 - ez:i1 + 1]]              # (ease: so many drawings before it lead into that cloth)
    pre = 22 + A.get("settle", 11); lead = A.get("lead", 0.0); at = [pre + (t + lead) * FPS for t in ts]; n = int(max(at)) + 2; want = sorted({k for x in at for k in (int(x), int(x) + 1)})
    PS = [A["pose"](t, w) for t in ts[:m_]]; MS = [solve(p) for p in PS]
    def cut_(q):                                                   # the cloth at the exact moments of the drawings  # noqa: E306
        e = np.array([q[want.index(int(x))] * (1 - x % 1) + q[want.index(int(x) + 1)] * (x % 1) for x in at])
        if round_:
            u = np.r_[1 - (np.arange(ez) + 1) / (ez + 1), np.arange(i1 + 1 - i0) / (i1 + 1 - i0)][:, None, None]; e[i0 - ez:i1 + 1] = e[m_:] * (1 - u) + e[i0 - ez:i1 + 1] * u
        return e[:m_]
    poses = [A["pose"](max(0.0, (k - pre) / FPS - lead) if lead == 0 else (k - pre) / FPS - lead, w) if k >= pre else mix(REST, A["pose"](-lead, w), float(sm(0, 22, k))) for k in range(n)]
    M = [solve(p) for p in poses]; SIM.mkdir(parents=True, exist_ok=True); shape = {k: v for k, v in w.items() if k in ("girth", "hem", "flare", "cuff", "sleeve", "seed", "pleats", "voxel", "bend")}
    key = json.dumps([shape, "sash" in w, "coat" in w, "legs" in w, "cloth" in w["head"], [w["head"].get(k) for k in ("side", "back", "front", "open", "open_r")], want]) + hashlib.md5(np.array([np.c_[m[b][0], m[b][1]] for m in M for b in m]).round(5).tobytes()).hexdigest() + SOURCE
    if f_.exists():
        d = np.load(f_, allow_pickle=True)
        if str(d["key"]) == key:
            return d["robe"], (d["head"] if "head" in d else None), MS, PS
    t0 = time.time(); fresh(); bv, bf, bW = body(w); hv, hf = head_mesh(False); R = robe(w)
    hW = weights(hv, ["neck", "head"], 7); hW[hv[:, 2] > 1.56] = (0, 1)
    b = animated("body", bf, [skin(bv, bW, BB, m) for m in M]); collider(b, .007)
    r = animated("robe", R["f"], [skin(R["v"], R["W"], BB, m) for m in M]); cloth(r, R["pin"], bend=w.get("bend", .10))
    got = step([r], n, want if "cloth" not in w["head"] else range(n)); rv = got["robe"]; hs = None
    if "cloth" in w["head"]:                                       # the head cloth falls on the clothed shoulders
        fresh(); C = head_cloth(w); keep = R["v"][:, 2] > 1.08; fk = [q for q in R["f"] if all(keep[i] for i in q)]
        a = animated("shoulders", fk, [rv[k] for k in range(n)]); collider(a, .010, 5); h = animated("skull", hf, [skin(hv, hW, ["neck", "head"], m) for m in M]); collider(h, .004, 5)
        b = animated("body", bf, [skin(bv, bW, BB, m) for m in M]); collider(b, .016, 5)
        c = animated("hcloth", C["f"], [rigid(C["v"], "head", m) for m in M]); cloth(c, C["pin"], mass=.18, bend=.08, stiff=10, air=1.6); hs = np.array([v for _, v in sorted(step([c], n, want)["hcloth"].items())])
        hs = cut_(hs)
    for q in SIM.glob(f"{os.getpid()}_*.pc2"):
        q.unlink()
    rs = cut_(np.array([rv[k] for k in want])); np.savez(f_, robe=rs.astype(np.float32), key=key, **({"head": hs.astype(np.float32)} if hs is not None else {}))
    print(f"{man} {action}: cloth {n} steps, {rs.shape[1]} points, {time.time() - t0:.0f}s", flush=True); return rs, hs, MS, PS


# ------------------------------------------------------------------ materials
def rest_uv(o, v):
    a = o.data.attributes.new("rest", "FLOAT_VECTOR", "POINT"); a.data.foreach_set("vector", np.asarray(v, np.float32).ravel())


def cloth_mat(name, base, trim=None, stripe=None, weave=5.0, tone=.09, rough=.92, tx="rough_linen"):
    m = bpy.data.materials.new(name); N, L = nodes(m); b = N["Principled BSDF"]; b.inputs["Roughness"].default_value = rough; b.inputs["Specular IOR Level"].default_value = .25
    b.inputs["Sheen Weight"].default_value = .22; b.inputs["Sheen Roughness"].default_value = .55
    r = N.new("ShaderNodeAttribute"); r.attribute_name = "rest"; mp = N.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (weave,) * 3; L.new(r.outputs["Vector"], mp.inputs[0])
    def im(k, data):
        t = tex(N, ASSETS / f"{tx}_{k}.jpg", data); t.projection = "BOX"; t.projection_blend = .3; L.new(mp.outputs[0], t.inputs[0]); return t.outputs[0]
    n = N.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = 7; n.inputs["Detail"].default_value = 5; L.new(r.outputs["Vector"], n.inputs[0])
    col = srgb(base); dark = tuple(c * (1 - 2.2 * tone) for c in col[:3]) + (1,); light = tuple(min(1, c * (1 + 1.1 * tone)) for c in col[:3]) + (1,)
    c = lib3d.ramp(N, L, n.outputs["Fac"], [(.30, dark), (.52, col), (.75, light)])
    if stripe:                                                     # woven stripes that run down the cloth
        q = N.new("ShaderNodeMath"); q.operation = "MULTIPLY"; q.inputs[1].default_value = 2 * math.pi / stripe[1]; L.new(attr(N, "u"), q.inputs[0])
        q2 = N.new("ShaderNodeMath"); q2.operation = "SINE"; L.new(q.outputs[0], q2.inputs[0]); c = mixc(N, L, lib3d.ramp(N, L, q2.outputs[0], [(.50, (0, 0, 0)), (.62, (.8, .8, .8))]), c, srgb(stripe[0]))
    if trim:
        q = N.new("ShaderNodeMapRange"); L.new(attr(N, "trim"), q.inputs[0]); q.inputs[1].default_value, q.inputs[2].default_value, q.inputs[3].default_value, q.inputs[4].default_value = -.0012, .0012, 1, 0; c = mixc(N, L, q.outputs[0], c, srgb(trim))
    bw = N.new("ShaderNodeRGBToBW"); L.new(im("diff", False), bw.inputs[0]); mr = N.new("ShaderNodeMapRange"); L.new(bw.outputs[0], mr.inputs[0]); mr.inputs[1].default_value, mr.inputs[2].default_value, mr.inputs[3].default_value, mr.inputs[4].default_value = .15, .75, .78, 1.12
    k = N.new("ShaderNodeVectorMath"); k.operation = "SCALE"; L.new(c, k.inputs[0]); L.new(mr.outputs[0], k.inputs["Scale"]); c = k.outputs[0]
    c = mixc(N, L, attr(N, "low"), c, mixc(N, L, .30, c, srgb("#a8845a")))              # dust on the hem
    L.new(c, b.inputs["Base Color"]); bp = N.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = .38; bp.inputs["Distance"].default_value = .004; L.new(im("disp", True), bp.inputs["Height"]); L.new(bp.outputs[0], b.inputs["Normal"])
    return m


def skin_mat(col):
    m = bpy.data.materials.new("skin"); N, _ = nodes(m); b = N["Principled BSDF"]; b.inputs["Base Color"].default_value = srgb(col); b.inputs["Roughness"].default_value = .55; b.inputs["Specular IOR Level"].default_value = .35
    b.inputs["Subsurface Weight"].default_value = .22; b.inputs["Subsurface Radius"].default_value = (1.0, .35, .2); b.inputs["Subsurface Scale"].default_value = .02; return m


def flat_mat(name, col, rough=.8):
    m = bpy.data.materials.new(name); N, L = nodes(m); b = N["Principled BSDF"]; b.inputs["Roughness"].default_value = rough; n = N.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = 60; n.inputs["Detail"].default_value = 4
    c = srgb(col); L.new(N.new("ShaderNodeTexCoord").outputs["Object"], n.inputs[0]); L.new(lib3d.ramp(N, L, n.outputs["Fac"], [(.3, tuple(v * .62 for v in c[:3])), (.7, tuple(min(1, v * 1.15) for v in c[:3]))]), b.inputs["Base Color"]); return m


def wood_mat():
    m = bpy.data.materials.new("wood"); N, L = nodes(m); b = N["Principled BSDF"]; b.inputs["Roughness"].default_value = .7; w = N.new("ShaderNodeTexNoise"); mp = N.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (60, 60, 3)
    L.new(N.new("ShaderNodeTexCoord").outputs["Object"], mp.inputs[0]); L.new(mp.outputs[0], w.inputs[0]); w.inputs["Detail"].default_value = 4
    L.new(lib3d.ramp(N, L, w.outputs["Fac"], [(.3, srgb("#4a2f1c")), (.55, srgb("#80583a")), (.75, srgb("#a57c54"))]), b.inputs["Base Color"]); return m


# ------------------------------------------------------------------ ropes and the steering oar
def rope(P, r=.011, pitch=.075):
    """Three strands twisted along a smooth curve."""
    P = np.asarray(P, float); d = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]); s = np.arange(0, d[-1], .009); C = np.stack([np.interp(s, d, P[:, i]) for i in range(3)], 1)
    k = np.ones(9) / 9; C2 = np.stack([np.convolve(np.pad(C[:, i], 4, "edge"), k, "valid") for i in range(3)], 1); C2[0], C2[-1] = C[0], C[-1]; C = C2
    T = np.gradient(C, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True) + 1e-9; U = []; u = np.cross(T[0], V(.3, .2, .9))
    for t in T:
        u = unit(u - t * np.dot(u, t)); U.append(u)
    U = np.array(U); W = np.cross(T, U); a = 2 * np.pi * s / pitch; out = []
    for i in range(3):
        q = a + i * 2 * np.pi / 3; out.append(pipe(C + .52 * r * (np.cos(q)[:, None] * U + np.sin(q)[:, None] * W), r * .60, 8, False))
    return join(out)


def curve(pts, n=60):
    """Smooth (Catmull-Rom) curve through a few points."""
    P = np.asarray(pts, float); P = np.concatenate([[2 * P[0] - P[1]], P, [2 * P[-1] - P[-2]]]); out = []
    for i in range(1, len(P) - 2):
        t = np.linspace(0, 1, n, endpoint=False)[:, None]; a, b, c, d = P[i - 1:i + 3]; out.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (3 * b - a - 3 * c + d) * t ** 3))
    return np.concatenate(out + [P[-2:-1]])


def heap(x, y, seed=3, turns=4, r=.17):
    """The rest of the rope lying on the ground in loose turns; starts at the outside."""
    g = np.random.default_rng(seed); a = np.linspace(0, turns * 2 * np.pi, turns * 26); k = r * (1 - .42 * a / a[-1]) * (1 + .10 * np.sin(a * .73 + g.uniform(0, 6)))
    return np.c_[x + k * np.cos(a) + .03 * np.sin(a / 5), y + k * np.sin(a) * .92 + .03 * np.cos(a / 4), .014 + .020 * a / (2 * np.pi)]


# ------------------------------------------------------------------ actions: pose(t, man), sample times, view
def P_(**k):
    return {**STAND, **k}


def breath(p, t, amp=1.0, T=3.6):
    s = math.sin(2 * math.pi * t / T); p = dict(p); p["che"] = p["che"] + V(0, -.9 * s * amp, 0); p["shL"] = p["shL"] + V(0, 0, .004 * s * amp); p["shR"] = p["shR"] + V(0, 0, .004 * s * amp)
    p["hed"] = p["hed"] + V(0, .8 * s * amp, 0); p["pel"] = p["pel"] + V(.004 * math.sin(2 * math.pi * t / T + .6) * amp, 0, 0); return p


def a_stand(t, w):
    return breath(P_(), t)


HERE_OUT = dict(HR=V(-.215, -.420, 1.175), cR=V(.8), PR=V(-.75, .35, -.75), FR=V(-.10, -.95, .10), NR=V(.45, .15, .88), che=V(5, 3, -1), hed=V(-3, 2, -2), pel=V(-.008, -.012, -.008))
HERE_IN = dict(HR=V(-.125, -.285, 1.150), cR=V(.8), PR=V(-.85, .30, -.65), FR=V(.88, -.42, .22), NR=V(.10, .80, .52), che=V(9, 1, -1.5), hed=V(-5, 0, -3), pel=V(-.004, -.004, -.006))


def a_beckon(t, w):
    """The right hand comes up to the chest, palm up, and calls: come aboard."""
    u = float(sm(0, .50, t)); p = mix(P_(), P_(**HERE_OUT), u); q = .5 - .5 * math.cos(2 * math.pi * max(0, t - .50) / 1.1); arc = math.sin(math.pi * u) * .05
    p = mix(p, P_(**HERE_IN), q * float(sm(.50, .60, t))); p["HR"] = p["HR"] + V(-arc, -arc, 0); return breath(p, t, .5)


CHEST = dict(HR=V(-.030, -.205, 1.225), cR=V(1), PR=V(-1, -.15, -.62), FR=V(.90, -.12, .28), NR=V(.10, .98, .05), che=V(3, 5, -.5), spi=V(0, 2.5, -1), hed=V(-2, 7, -2), pel=V(0, .008, -.008))


def a_chest(t, w):
    u = float(sm(0, .62, t)); p = mix(P_(), P_(**CHEST), u); a = math.sin(math.pi * u) * .06; p["HR"] = p["HR"] + V(-a * .6, -a, 0); return breath(p, t, .7 if t < .9 else 1.0)


HA = unit(V(0, -1, .30))                         # the haul line: from his hands forward and a little up


def grip(p, k, at, axis, back, kind="grip"):
    """Close hand k around a line through `at` with the given axis; `back`: where the back of the hand looks."""
    s = 1 if k == "L" else -1; ax = unit(axis); n = -unit(back - ax * np.dot(back, ax)); f = np.cross(ax, n) * s; R = frame(f, n) @ frame(V(0, 0, -1), V(-s, 0, 0)).T
    p["F" + k], p["N" + k], p["H" + k], p["c" + k] = f, n, at - R @ (GRIP[kind] * V(s, 1, 1)), V(0); return p


def a_haul(t, w):
    """Hand on the line, a long pull with the whole body, then the hands slide forward for the next one."""
    c = (t / 1.5) % 1; u = float(sm(0, .56, c) - sm(.60, 1.0, c)); p = P_(AL=V(.10, -.27, .085), AR=V(-.12, .24, .085), foL=V(6, 0, 0), foR=V(-34, 0, 0))
    p["pel"] = V(0, .005 + .115 * u, -.055 - .02 * u); p["pelR"] = V(-10, 5 - 12 * u, 0); p["spi"] = V(-4, 5 - 9 * u, 0); p["che"] = V(-8 - 4 * u, 5 - 8 * u, 0); p["hed"] = V(14, -4 + 8 * u, 0)
    b = V(.0, -.40, 1.10); p = grip(p, "L", b + HA * (.155 - .235 * u), HA, V(.75, -.1, .7)); p = grip(p, "R", b + HA * (-.095 - .215 * u), HA, V(-.85, 0, .55)); p["PL"], p["PR"] = V(.9, .3, -.7), V(-1, .5, -.45); return p


COIL = V(.150, -.330, 1.075)                     # the left hand that holds the coil


def a_coil(t, w):
    """The left hand holds the coil; the right one draws a length out and lays it on."""
    c = (t / 1.6) % 1; a = 2 * math.pi * c; p = P_(che=V(5, 5, 0), spi=V(0, 3, 0), hed=V(4 + 4 * math.cos(a), 7, 0)); out = .5 - .5 * math.cos(a); p = dict(p)
    at = COIL + V(-.09 - .30 * out, -.03 - .02 * math.sin(a), .035 - .13 * out + .075 * math.sin(a)); p["che"] = p["che"] + V(-5 * out, 0, -1.5 * out)
    p = grip(p, "L", COIL + V(0, 0, .008 * math.sin(a)), V(-.35, -1, .0), V(.5, 0, .8)); p = grip(p, "R", at, V(1, -.25, .25), V(-.35, -.7, .55)); p["PL"], p["PR"] = V(.8, .55, -.9), V(-1, .5, -.7); return p


def oar_line(t):
    s = math.sin(2 * math.pi * t / 3.2); return V(.0, -.82 + .02 * s, 0), V(.045, -.245 + .070 * s, 1.33)                 # its top stays below the chin: no line or shadow on the face


def a_oar(t, w):
    """Both hands on the loom of the steering oar, easing it to and fro with the sea."""
    s = math.sin(2 * math.pi * t / 3.2); a, b = oar_line(t); d = b - a; q = lambda z: a + d * z / d[2]                       # noqa: E731
    p = P_(AL=V(.135, -.10, .085), AR=V(-.135, .13, .085), foL=V(12, 0, 0), foR=V(-30, 0, 0), pel=V(0, .02 + .025 * s, -.03), spi=V(0, 2 + 1.5 * s, 0), che=V(-6, 3 + s, 0), hed=V(10 + 3 * math.sin(2 * math.pi * t / 3.2 - .8), 2, 0))
    p = grip(p, "L", q(1.175), d, V(.55, -.8, 0), "hold"); p = grip(p, "R", q(.97), d, V(-.75, -.65, 0), "hold"); p["PL"], p["PR"] = V(.95, .25, -.55), V(-1, .35, -.6); return p


def a_shake(t, w):
    """No: the head turns from side to side, calmly; the hands stay at rest."""
    a = 2 * math.pi * t / 1.5; p = dict(P_()); p["hed"] = p["hed"] + V(25 * math.sin(a), 1.5 + 1.5 * math.cos(2 * a), 1.5 * math.sin(a)); p["che"] = p["che"] + V(2.5 * math.sin(a - .5), -1, 0); return p


def turn_body(p, yaw):
    """The whole pose turned on the spot."""
    R = rot(yaw); p = dict(p); p["pelR"] = p["pelR"] + V(yaw, 0, 0); p["pel"] = np.append((R @ p["pel"])[:2], p["pel"][2])
    for k in "LR":
        for q in ("P", "F", "N"):
            p[q + k] = R @ p[q + k]
        p["A" + k] = R @ p["A" + k]; p["fo" + k] = p["fo" + k] + V(yaw, 0, 0)
    return p


STRIDE, STEP_T = .42, .56                         # a calm walk: metres and seconds of one step


def walk_pose(a):
    """a: phase of the walk (1 = two steps), in place."""
    p = dict(P_(pel=V(0, 0, 0), pelR=V(0, 0, 0), che=V(0, 2, 0), spi=V(0, 1, 0), hed=V(0, 1, 0))); w = 2 * math.pi * a; h = STRIDE / 2
    for s, k, o in ((1, "L", 0.0), (-1, "R", 0.5)):
        c = (a + o) % 1; st = c < .58; y = -h + 2 * h * (c / .58) if st else h - 2 * h * float(sm(.58, 1, c)); up = 0 if st else .065 * math.sin(math.pi * (c - .58) / .42)
        p["A" + k] = V(.085 * s, y, .085 + up); p["fo" + k] = V(5 * s, 22 * float(sm(.42, .60, c)) * (1 - float(sm(.60, .86, c))) - 9 * float(sm(.86, .98, c)) * 1.0 - 9 * (1 - float(sm(0, .10, c))) * (c < .2), 0)
        q = math.cos(2 * math.pi * (a + o + .5)); p["H" + k] = V(.268 * s, -.03 - .11 * q, .875 + .012 * abs(q)); p["F" + k] = V(0, -.18 - .30 * q, -1)
    p["pel"] = V(.012 * math.sin(w), 0, -.016 - .010 * math.cos(2 * w)); p["pelR"] = V(-4 * math.cos(w), 1, 0); p["che"] = V(6 * math.cos(w), 2, 0); p["hed"] = V(-2 * math.cos(w), 1, 0); return p


TURN = -140                                       # to his right: he ends with his back to us, walking away


def a_turn(t, w):
    """He turns his back and walks in: the turn takes 1.0 s, then the walk goes on in place (the scene moves him)."""
    if t < 1.0:
        u = float(sm(0, .95, t)); p = turn_body(P_(), TURN * u); q = float(sm(.0, .85, t)); hd = -30 * math.sin(math.pi * min(1, max(0, t) / .95))            # the head leads
        for k, (a, b) in {"R": (.05, .50), "L": (.40, .95)}.items():
            y = float(sm(a, b, t)) * TURN; lift = math.sin(math.pi * np.clip((t - a) / (b - a), 0, 1)); f = rot(y) @ STAND["A" + k]; p["A" + k] = V(f[0], f[1], .085 + .05 * lift); p["fo" + k] = STAND["fo" + k] + V(y, 10 * lift, 0)
        p["hed"] = p["hed"] + V(hd, 0, 0); p["spi"] = p["spi"] + V(-8 * math.sin(math.pi * q), 0, 0); return p
    a = (t - 1.0) / (2 * STEP_T); u = float(sm(1.0, 1.30, t)); return turn_body(mix(P_(), walk_pose(a + .25), u), TURN)


def loop(t0, T, n):
    return [t0 + T * i / n for i in range(n)]


def swing(t0, T, n):
    """n steps of equal way (not of equal time) of a cosine swing: people3d.js moves through them with the cosine."""
    return [t0 + T * math.acos(1 - 2 * i / n) / math.pi for i in range(n + 1)]


# t: the moments drawn; fps: how fast they are played; loop: [first, last] frame that repeats; mode: "pingpong" (swing: seconds one way)
# or "cycle"; lead: seconds of the simulation before the first drawing (the robe takes about 3 s to hang still); yaw: + = his left. Fast movements have closer drawings: the player melts one into the next, wide steps would show double
ACTIONS = {
    "stand": dict(pose=a_stand, lead=3.0, t=[1.8 * i / 7 for i in range(8)], fps=3.9, loop=[0, 7], mode="pingpong", swing=2.4, yaw=-30),
    "beckon": dict(pose=a_beckon, lead=3.0, t=[.50 * i / 12 for i in range(12)] + swing(.50, .55, 8), fps=24, loop=[12, 20], mode="pingpong", swing=.55, yaw=-30),
    "chest": dict(pose=a_chest, lead=3.0, t=[.62 * i / 14 for i in range(15)] + [.80, 1.0, 1.3, 1.6, 1.9], fps=14 / .62, loop=[16, 19], mode="pingpong", swing=1.5, yaw=-30),
    "haul": dict(pose=a_haul, t=loop(0, 1.5, 24), lead=1.5, fps=24 / 1.5, loop=[0, 23], mode="cycle", yaw=-66, prop="haul"),
    "coil": dict(pose=a_coil, t=loop(0, 1.6, 24), lead=1.6, fps=24 / 1.6, loop=[0, 23], mode="cycle", yaw=-34, prop="coil"),
    "oar": dict(pose=a_oar, t=loop(0, 3.2, 32), lead=1.6, fps=10, loop=[0, 31], mode="cycle", yaw=-58, prop="oar"),
    "shake": dict(pose=a_shake, t=loop(0, 1.5, 20), lead=1.5, fps=20 / 1.5, loop=[0, 19], mode="cycle", yaw=-30),
    # the turn (10 drawings, 0.67 s), the first steps (9, the robe comes to rest), then the walk in place (15): `speed` is his way on the ground as it is played
    "turn": dict(pose=a_turn, lead=3.0, t=[.96 * i / 9 for i in range(10)] + [1.035 + .0747 * i for i in range(9)] + loop(1.707, 2 * STEP_T, 15), fps=15, loop=[19, 33], ease=2, mode="cycle", yaw=-30, go=.667, speed=STRIDE / .58, heading=TURN - 30),
}
SAILOR, VILLAGER = ("stand", "beckon", "chest", "haul", "coil", "oar"), ("stand", "shake", "turn")

# the men: told apart by the colours and the cut of their clothes. hem: metres above the ground; head: one of wound, kerchief, cap or cloth
# (a cloth laid loosely over the head: it reads as long hair without a cord, so nobody wears it now), with its colour
MEN = {
    "sailor1": dict(does=SAILOR, tall=1.00, girth=1.00, skin="#ad8468", seed=11, base="#d9c6a0", trim="#8d3b2a", hem=.44, flare=.245, cuff=.062, sash=dict(col="#93392a"), legs="#6e5138",
                    head=dict(kerchief="#c0a070")),
    "sailor2": dict(does=SAILOR, tall=.965, girth=1.13, skin="#93694f", seed=23, base="#98523a", trim="#e0c48e", hem=.42, flare=.262, cuff=.064, sash=dict(col="#4b3222"), legs="#b9a27c", head=dict(cap="#6d4a30")),
    "sailor3": dict(does=SAILOR, tall=1.045, girth=.96, skin="#b9947a", seed=37, base="#5a473c", trim="#c99a4a", hem=.40, flare=.240, cuff=.066, sash=dict(col="#d9a441"), legs="#d8cbb0", head=dict(wound="#c2a273")),
    "villager1": dict(does=VILLAGER, tall=1.02, girth=1.05, skin="#a67d64", seed=41, base="#7a3b36", trim="#d8b26a", hem=.12, flare=.258, cuff=.085, sash=dict(col="#3f2a20"), head=dict(wound="#9c7440", end=-152, tail=.12)),
    "villager2": dict(does=VILLAGER, tall=.985, girth=1.12, skin="#966e56", seed=53, base="#cdb891", trim="#6a4a33", hem=.12, flare=.262, cuff=.082, coat=dict(col="#6b4a35", stripe=("#8f6a45", .060)), head=dict(cap="#a98a5e")),
    "villager3": dict(does=VILLAGER, tall=1.00, girth=.97, skin="#b68f74", seed=67, base="#6d5254", trim="#d0b98e", hem=.13, flare=.250, cuff=.070, sash=dict(col="#b08a4c"), head=dict(wound="#b3a07e", end=150, tail=.10)),
}
SOURCE = ""                                       # set in main: the simulation is redone when the shapes change


# ------------------------------------------------------------------ the drawn man
class Man:
    def __init__(self, man):
        """All meshes and materials of one man in a fresh scene with the light of the sets."""
        self.man, self.w = man, MEN[man]; w = self.w; fresh(); sc = bpy.context.scene; self.o = {}; self.rest = {}
        s = type("S", (), {})(); s.sc, s.A = sc, ASSETS; lib3d.Set.light(s, sun_dir=SUN); self.sun = bpy.data.objects["sun"]; env = next(q for q in sc.world.node_tree.nodes if q.type == "TEX_ENVIRONMENT").image; env.scale(1024, 512)          # only light, never seen
        sc.render.engine = "CYCLES"; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 5; sc.render.film_transparent = True; sc.render.use_persistent_data = True
        cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); sc.collection.objects.link(cam); sc.camera = self.cam = cam
        g = mesh_ob("floor", [(-9, -9, 0), (9, -9, 0), (9, 9, 0), (-9, 9, 0)], [[0, 1, 2, 3]]); g.visible_camera = False; m = bpy.data.materials.new("floor"); N, _ = nodes(m)      # the sand throws its light back
        N["Principled BSDF"].inputs["Base Color"].default_value = srgb("#c79f6c"); N["Principled BSDF"].inputs["Roughness"].default_value = 1; g.data.materials.append(m); self.floor = g
        sk = skin_mat(w["skin"]); R = self.R = robe(w); rm = cloth_mat("robe", w["base"], w["trim"], w.get("stripe"))
        self.put("robe", R["v"], R["f"], rm, thick=.0045, at=R["at"]); b = np.array(boundary(R["f"])); self.hem = b[R["v"][b, 2] < w["hem"] + .04]; bare = "cloth" not in w["head"]; hv, hf = head_mesh(False); self.hW = weights(hv, ["neck", "head"], 7); self.hW[hv[:, 2] > 1.56] = (0, 1); self.put("face", hv, hf, sk)
        none = lambda v: {"trim": 0 * v[:, 0] + 1, "low": 0 * v[:, 0]}                               # noqa: E731
        if bare:                                                   # a cap or a wound cloth; short hair shows under it
            if "cap" in w["head"]:
                v, f = cap_mesh(w); self.put("cap", v, f, cloth_mat("cap", w["head"]["cap"], weave=8, tone=.06), at=none(v), thick=.003)
            else:
                k = "wound" if "wound" in w["head"] else "kerchief"; (v, f), (v2, f2) = (wound_cloth if k == "wound" else kerchief)(w); wm = cloth_mat("wound", w["head"][k], weave=6, tone=.11)
                self.put("wound", v, f, wm, at=none(v), thick=0 if k == "wound" else .0055); self.put("tail", v2, f2, wm, at=none(v2), thick=.004)
            v, f = hair_mesh(hv, hf); self.put("hair", v, f, flat_mat("hair", "#2a1a12", .75))
        else:
            C = self.C = head_cloth(w); self.put("hcloth", C["v"], C["f"], cloth_mat("hcloth", w["head"]["cloth"], w["head"].get("trim"), tone=.12), thick=.0045, at=C["at"])
        if "sash" in w:
            v, f = sash_mesh(w); self.sm = cloth_mat("sash", w["sash"]["col"], tone=.14, weave=7); self.put("sash", v, f, self.sm, at={"trim": 0 * v[:, 0] + 1, "low": 0 * v[:, 0]}); self.sW = weights(v, ["pelvis", "spine"])
        if "coat" in w:
            self.coat(R, w)
        if "legs" in w:
            v, f, self.tW = trousers(w); self.put("legs", v, f, cloth_mat("legs", w["legs"], tone=.14), at={"trim": 0 * v[:, 0] + 1, "low": 1 - sm(.10, .30, v[:, 2])})
        (sv, sf), (lv, lf) = foot_mesh("legs" not in w); lm = flat_mat("leather", "#5b3a24")
        for s_, k in ((1, "L"), (-1, "R")):
            fl = lambda f: f if s_ > 0 else [q[::-1] for q in f]                                    # noqa: E731
            self.put("foot" + k, sv * V(s_, 1, 1) + J["foot" + k], fl(sf), sk); self.put("sole" + k, lv * V(s_, 1, 1) + J["foot" + k], fl(lf), lm)
            v, f = pipe([J["farm" + k] * u + J["hand" + k] * (1 - u) for u in (.20, .15, .08, 0)], np.array([.010, .024, .029, .0285])); self.put("fore" + k, v, f, sk)
            for kind in ("rest", "open", "grip", "hold"):
                v, f = hand_mesh(kind); self.put(f"hand{k}_{kind}", v * V(s_, 1, 1) + J["hand" + k], fl(f), sk)
        self.props = []; self.pm = {"rope": flat_mat("rope", "#b9945c", .9), "wood": wood_mat()}

    def put(self, name, v, f, mat, thick=0, at=None):
        o = mesh_ob(name, v, f); rest_uv(o, v); o.data.materials.append(mat); self.o[name], self.rest[name] = o, v
        for k, a in (at or {}).items():
            q = o.data.attributes.new(k, "FLOAT", "POINT"); q.data.foreach_set("value", np.asarray(a, np.float32))
        if thick:
            m = o.modifiers.new("t", "SOLIDIFY"); m.thickness = thick; m.offset = 0; m.use_rim = True
        m = o.modifiers.new("s", "SUBSURF"); m.levels = m.render_levels = 1; return o

    def coat(self, R, w):
        """An open sleeveless coat over the robe: it is the robe's own cloth, a little further out, without the front."""
        v = R["v"]; F = R["f"]; c = np.array([v[q].mean(0) for q in F]); a_, b_, h, e = COAT; arm = np.maximum(on_arm(c, 1), on_arm(c, -1))
        ok = ~((c[:, 1] < 0) & (np.abs(c[:, 0]) < a_ + b_ * (1.45 - c[:, 2]))) & (c[:, 2] > h) & (arm < e); f = [q for q, g in zip(F, ok) if g]; idx = -np.ones(len(v), int); use = np.unique([i for q in f for i in q]); idx[use] = np.arange(len(use)); self.cu = use
        f = [[int(idx[i]) for i in q] for q in f]; b = boundary(f); d = np.min(np.linalg.norm(v[use][:, None] - v[use][b][None], axis=2), 1); self.cd = d; self.cf = f; c = w["coat"]
        self.put("coat", v[use], f, cloth_mat("coat", c["col"], c.get("trim", "#3c271b"), c.get("stripe"), tone=.12), thick=.007, at={"trim": d - .015, "low": 0 * d, "u": v[use][:, 0]}); self.cb = b

    def move(self, name, v):
        me = self.o[name].data; me.vertices.foreach_set("co", np.asarray(v, np.float32).ravel()); me.update()

    def at(self, name):
        me = self.o[name].data; v = np.zeros(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", v); return v.reshape(-1, 3).astype(float)

    def normals(self, name):
        me = self.o[name].data; n = np.zeros(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("normal", n); return n.reshape(-1, 3).astype(float)

    def pose(self, action, rv, hs, M, p, t):
        """Put every part where the simulation and the bones say; the man is scaled to his own height at the end."""
        k = self.w["tall"]; S = lambda v: v * k; rv = np.asarray(rv, float); rv = smooth(rv, self.R["f"], 2, .4); q = self.R["v"]; q = (sm(1.26, 1.32, q[:, 2]) * sm(.10, .14, np.abs(q[:, 0])))[:, None]; rv = rv * (1 - q) + smooth(rv, self.R["f"], 12) * q; self.move("robe", S(rv))                      # noqa: E731
        fv = skin(self.rest["face"], self.hW, ["neck", "head"], M); self.move("face", S(fv)); self.fv = fv * k
        for n in ("cap", "wound", "tail", "hair"):
            if n in self.o:
                self.move(n, S(rigid(self.rest[n], "head", M)))
        if hs is not None:
            self.move("hcloth", S(smooth(np.asarray(hs, float), self.C["f"], 2, .4)))
        if "sash" in self.o:
            sv = skin(self.rest["sash"], self.sW, ["pelvis", "spine"], M); self.move("sash", S(sv))
        if "legs" in self.o:
            self.move("legs", S(skin(self.rest["legs"], self.tW, ["thighL", "shinL", "thighR", "shinR"], M)))
        if "coat" in self.o:
            n = self.normals("robe")[self.cu]; c = smooth(rv[self.cu] + n * .012, self.cf, 5, .5, None); c = smooth_edge(c + n * .004, self.cf, 12); self.move("coat", S(c))
        for s in "LR":
            self.move("fore" + s, S(rigid(self.rest["fore" + s], "farm" + s, M))); fv = self.rest["foot" + s]; u = sm(.105, .165, fv[:, 2]); self.move("foot" + s, S(skin(fv, np.c_[1 - u, u], ["foot" + s, "shin" + s], M))) if "legs" in self.o else self.move("foot" + s, S(self.under_hem(skin(fv, np.c_[1 - u, u], ["foot" + s, "shin" + s], M), rv, M["foot" + s][1], M["shin" + s][1]))); self.move("sole" + s, S(rigid(self.rest["sole" + s], "foot" + s, M)))
            if action == "turn":
                for n in ("foot", "sole"):
                    self.move(n + s, S(self.tuck(self.at(n + s) / k, rv)))
            use = "hold" if action == "oar" else "grip" if ACTIONS[action].get("prop") else "open" if (action, s) in (("beckon", "R"), ("chest", "R")) and t > .15 else "rest"
            for kind in ("rest", "open", "grip", "hold"):
                o = self.o[f"hand{s}_{kind}"]; o.hide_render = kind != use
                if kind == use:
                    self.move(f"hand{s}_{kind}", S(rigid(self.rest[f"hand{s}_{kind}"], "hand" + s, M)))
        for o in self.props:
            bpy.data.objects.remove(o)
        self.props = []; self.pts = {}
        hold = {s: (M["hand" + s][0] @ (GRIP["hold" if action == "oar" else "grip"] * V(1 if s == "L" else -1, 1, 1)) + M["hand" + s][1]) for s in "LR"}; getattr(self, "prop_" + ACTIONS[action].get("prop", "none"))(hold, M, t, k)

    def tuck(self, v, rv):
        """Seen from the back: the tip of the front foot does not peep out beside the cloth above the hem (it read as a speck)."""
        _, _f, r, u = self.cv; x, y = v @ r, v @ u; rx, ry = rv @ r, rv @ u; b = np.floor(ry / .025).astype(int); h = self.hem; v = v.copy()
        for sg in (-1, 1):
            e = h[np.argmax(sg * rx[h])]; row = {k: (sg * rx[b == k]).max() for k in np.unique(b[(ry < ry[e] + .30)])}; lim = np.array([min(row.get(k, 9), row.get(k + 1, 9), row.get(k - 1, 9)) for k in np.floor(y / .025).astype(int)]) - .012
            q = (y > ry[e] - .004) & (sg * x > lim); v[q] += ((sg * lim - x)[q])[:, None] * r
        return v

    def under_hem(self, v, rv, an, kn):
        """Above the hem, as the camera sees it, a bare leg steps back behind the cloth, so that no calf ever shows through it."""
        h = rv[self.hem]; _, f, r, _u = self.cv; q = an + (kn - an) * (float(h[:, 2].mean()) - an[2]) / (kn[2] - an[2]); x = (h - q) @ r; near = np.abs(x) < .075
        if near.any():
            h, x = h[near], x[near]; d = h @ f; k = d <= (d.min() + d.max()) / 2; h, x = h[k], x[k]; o = np.argsort(x)          # the hem in front, left to right
            z = np.maximum(an[2] + .03, np.interp((v - q) @ r, x[o], h[o, 2])); v = v.copy(); v[:, 2] = np.minimum(v[:, 2], z + .07); v += (.11 * sm(z - .012, z + .012, v[:, 2]))[:, None] * f
        return v

    def solid(self, vf, mat, k):
        o = mesh_ob("prop", vf[0] * k, vf[1]); o.data.materials.append(self.pm[mat]); self.props.append(o)

    def prop_none(self, h, M, t, k):
        pass

    def prop_haul(self, h, M, t, k):
        """The line runs through both hands and falls to loose turns at his feet; ahead of the front hand the scene draws it."""
        H = heap(-.12, .02 - .18, 5, 4); a, b = h["L"], h["R"]; d = unit(a - b); tail = b - d * .10; self.pts = {"rope": a * k, "ropeDir": d}
        P = np.concatenate([[a + d * .05], curve([a, (a + b) / 2, b, tail, V(tail[0] - .03, tail[1] + .02, .62), V(-.16, -.02, .30), H[0] + V(0, 0, .05), H[0]], 24)[1:-1], H]); self.solid(rope(P), "rope", k)

    def prop_coil(self, h, M, t, k):
        """Five turns hang from the left hand; the right hand holds the next length, whose end lies on the ground."""
        L_, R_ = h["L"], h["R"]; sw = .02 * math.sin(2 * math.pi * t / 1.6 - .9); g = np.random.default_rng(4); ax = unit(V(-.35, -1, 0)); s_ = unit(np.cross(ax, V(0, 0, 1)))
        for i in range(5):
            a = np.linspace(0, 2 * np.pi, 70); wd, ht = .105 + .012 * g.normal(), .215 + .018 * g.normal(); c = L_ + ax * (.030 * (i - 2) * .75) + V(0, 0, -ht + .012)
            q = c[None] + (wd * np.sin(a) * (1 - .25 * np.cos(a)))[:, None] * s_ + (ht * np.cos(a))[:, None] * V(0, 0, 1) + (sw * (1 - np.cos(a)))[:, None] * s_ * .5 + (.018 * np.sin(a + i))[:, None] * ax; self.solid(rope(q, .0105), "rope", k)
        m = (L_ + R_) / 2 - V(0, 0, .03 + .10 * max(0, .40 - np.linalg.norm(L_ - R_))); H = heap(-.42, -.32, 8, 3, .15); d = unit(R_ - L_)
        self.solid(rope(np.concatenate([curve([L_ + ax * .02, m, R_, R_ + d * .06 - V(0, 0, .05), V(R_[0] - .07, R_[1], .60), V(-.36, -.34, .22), H[0] + V(0, 0, .04), H[0]], 24)[:-1], H]), .0105), "rope", k)

    def prop_oar(self, h, M, t, k):
        a, b = oar_line(t); d = unit(b - a); self.pts = {"oar0": a * k, "oar1": b * k}; P = [a + d * .02, a + d * .5, b - d * .1, b]; self.solid(pipe(P, np.array([.024, .023, .0215, .021]), 18), "wood", k)

    # -------------------------------------------------- camera, light, pictures
    def view(self, yaw, mirror):
        """Turn the camera and the sun around the man instead of the man; `mirror`: the picture is flipped afterwards."""
        R = rot(-yaw); e = math.radians(ELEV); aim = V(0, 0, .85); p = R @ (V(0, -DIST * math.cos(e), DIST * math.sin(e)) + V(0, 0, 0)) + aim; f = unit(aim - p); r = unit(np.cross(f, V(0, 0, 1))); u = np.cross(r, f)
        from mathutils import Matrix, Vector
        self.cam.matrix_world = Matrix(np.vstack([np.c_[r, u, -f, p], [0, 0, 0, 1]]).tolist()); self.cam.data.type = "PERSP"; self.cv = (p, f, r, u)
        sd = V(*SUN) * V(-1 if mirror else 1, 1, 1); self.sd = R @ sd; self.sun.rotation_euler = Vector(self.sd).to_track_quat("-Z", "Y").to_euler()
        mp = next(q for q in bpy.context.scene.world.node_tree.nodes if q.type == "MAPPING"); mp.inputs["Rotation"].default_value = (0, 0, math.radians(200 + yaw))

    def shoot(self, path, size, crop=None, samples=SAMPLES):
        """size: the full canvas; crop: (x0, y0, x1, y1) of it that is drawn."""
        sc = bpy.context.scene; W, H = size; p, f, *_ = self.cv; self.foot_z = float((V(0, 0, 0) - p) @ f); c = self.cam.data; c.sensor_fit = "VERTICAL"; c.angle = 2 * math.atan(H / 2 / PPM / self.foot_z)
        r = sc.render; r.resolution_x, r.resolution_y = W, H; r.use_border = r.use_crop_to_border = crop is not None
        if crop is not None:
            r.border_min_x, r.border_max_x, r.border_min_y, r.border_max_y = crop[0] / W, crop[2] / W, 1 - crop[3] / H, 1 - crop[1] / H
        sc.cycles.samples = samples; r.image_settings.file_format = "PNG"; r.image_settings.color_mode = "RGBA"; r.filepath = str(path); bpy.ops.render.render(write_still=True)

    def cloud(self):
        """Every drawn vertex, for the frame's size and the shadow."""
        out = []
        for o in [*self.o.values(), *self.props]:
            if not o.hide_render:
                v = np.zeros(len(o.data.vertices) * 3, np.float32); o.data.vertices.foreach_get("co", v); f = np.array([(*q.vertices, q.vertices[-1])[:4] for q in o.data.polygons]); out.append((v.reshape(-1, 3), f))
        return out

    def shadow(self, path, mirror):
        """The man as the sun sees him: x = metres to the right of the sun's view, y = metres along its up; 100 px per metre."""
        from PIL import Image, ImageDraw, ImageFilter
        s = unit(self.sd); r = unit(np.cross(s, V(0, 0, 1))); u = np.cross(r, s); W, H = 300, 250; im = Image.new("L", (W * 2, H * 2)); d = ImageDraw.Draw(im)
        for v, f in self.cloud():
            q = np.stack([(v @ r) * 200 + W, 2 * H - 30 - (v @ u) * 200], 1)[f]
            for a in q.tolist():
                d.polygon([tuple(b) for b in a], fill=255)
        im = im.filter(ImageFilter.GaussianBlur(3.0)).resize((W, H), Image.LANCZOS); im = im.transpose(Image.FLIP_LEFT_RIGHT) if mirror else im; Image.merge("LA", (Image.new("L", (W, H)), im)).save(path, optimize=True)


SIZE = (1100, 900)                                # the canvas the sprites are cut from


def has(man, a, part):
    p = OUT / man / a / "meta.json"; return p.exists() and part in json.loads(p.read_text())


def way(a, w):
    """How far he has come on the ground at each drawing (metres, for a man of size 1), so that the foot he stands on does not slide."""
    A = ACTIONS[a]
    if "go" not in A:
        return []
    D = rot(TURN) @ V(0, -1, 0); P = [A["pose"](t, w) for t in A["t"]]; s = [0.0]
    for p, q in zip(P, P[1:]):
        d = [float((p["A" + k] - q["A" + k]) @ D) for k in "LR" if max(p["A" + k][2], q["A" + k][2]) < .088]; s.append(s[-1] + (max(0.0, sum(d) / len(d)) if d else 0.0))
    return s


def lean(d, pre, m, N=24, X=30):
    """A quick sway of the whole body (haul): how far each band of rows moves to the next drawing (px), so that the player can slide
    the two drawings onto each other while it fades between them and no second outline shows."""
    from PIL import Image
    def load(i):
        a = np.asarray(Image.open(d / f"{pre}{i:02d}.png").convert("RGBA"), np.float32) / 255; a = np.pad(a, ((0, 0), (X + 2, X + 2), (0, 0))); a[..., :3] *= a[..., 3:]; return a
    ims = [load(i) for i in range(m["n"])]; ed = np.linspace(0, ims[0].shape[0], N + 1).astype(int); ds = np.arange(-X, X + 1); i0, i1 = m["loop"]; out = []
    for i in range(m["n"]):
        A, B = ims[i], ims[i + 1 if i < i1 else i0]; E = np.array([np.abs(np.roll(A, k, 1) - B).sum((1, 2)) for k in ds]); C = np.array([E[:, a:b].sum(1) for a, b in zip(ed, ed[1:])]); S = C.copy(); S[1:] += .5 * C[:-1]; S[:-1] += .5 * C[1:]; v = []
        for r in S:
            q = int(r.argmin()); g = 0
            if 0 < q < 2 * X and (e := r[q - 1] - 2 * r[q] + r[q + 1]) > 1e-6:
                g = .5 * (r[q - 1] - r[q + 1]) / e
            v.append((ds[q] + g) * min(1, max(0, (1 - r[q] / max(r[X], 1e-6) - .05) / .15)))
        v = np.array([np.median(v[max(0, b - 1):b + 2]) for b in range(N)]); w = v.copy(); w[1:-1] = .25 * v[:-2] + .5 * v[1:-1] + .25 * v[2:]; out.append([round(float(x), 1) for x in w])
    return out


def build(man, actions, mirror=False, only=None):
    """All frames of the actions that are not there yet (only: these drawings of a finished action once more); mirror: the man turned the other way in the same sun ('~action')."""
    from PIL import Image
    part = "flip" if mirror else "main"; todo = [a for a in actions if only or not has(man, a, part)]; sims = {a: simulate(man, a) for a in todo}
    if not todo:
        return
    m = Man(man)
    for a in todo:
        t0 = time.time(); A = ACTIONS[a]; d = OUT / man / a; d.mkdir(parents=True, exist_ok=True); rs, hs, Ms, ps = sims[a]; n = len(rs)
        m.view(A["yaw"], mirror); m.foot_z = float((V(0, 0, 0) - m.cv[0]) @ m.cv[1]); box = [9e9, 9e9, -9e9, -9e9]; pts = []; put = lambda i: m.pose(a, rs[i], None if hs is None else hs[i], Ms[i], ps[i], A["t"][i])  # noqa: E731
        for i in range(n):                                       # one frame size for the whole action
            put(i)
            for v, _ in m.cloud():
                x, y = _px_many(m, v); box = [min(box[0], x.min()), min(box[1], y.min()), max(box[2], x.max()), max(box[3], y.max())]
        c = [int(max(0, box[0] - 8)), int(max(0, box[1] - 8)), int(min(SIZE[0], box[2] + 8)), int(min(SIZE[1], box[3] + 8))]; w, h = c[2] - c[0], c[3] - c[1]
        if only and [w, h] != (o := [json.loads((d / "meta.json").read_text())[part][q] for q in "wh"]):
            raise SystemExit(f"{man} {a}: the frame would be {w}x{h}, the finished drawings are {o}: build the action again")
        for i in only or range(n):
            put(i); f = d / f"{'r' if mirror else ''}{i:02d}.png"; m.shoot(f, SIZE, c); m.shadow(d / f"{'t' if mirror else 's'}{i:02d}.png", mirror)
            pts.append({k: [round(float(q), 4) for q in rot(A["yaw"]) @ v] for k, v in m.pts.items()}); im = Image.open(f); (im.transpose(Image.FLIP_LEFT_RIGHT) if mirror else im.copy()).save(f, optimize=True)
        if only:
            print(f"{man} {'~' if mirror else ''}{a}: drawings {only} once more, {time.time() - t0:.0f}s", flush=True); continue
        fx, fy = _px_many(m, np.zeros((1, 3))); foot = [round(float(fx[0]) - c[0], 1), round(float(fy[0]) - c[1], 1)]; foot = [round(w - foot[0], 1), foot[1]] if mirror else foot; q = d / "meta.json"
        meta = json.loads(q.read_text()) if q.exists() else {}
        meta.update({"man": man, "action": a, "n": n, "fps": round(A["fps"], 3), "loop": A["loop"], "mode": A["mode"], "ppm": PPM, "tall": round(1.755 * MEN[man]["tall"], 3), "speed": round(A.get("speed", 0) * MEN[man]["tall"], 3), "heading": A.get("heading", 0), "go": A.get("go", 0), "way": [round(x * MEN[man]["tall"], 4) for x in way(a, MEN[man])], "swing": A.get("swing", 0),
                     "elev": ELEV, "yaw": A["yaw"], "sun": list(SUN), "shadow": {"w": 300, "h": 250, "ppm": 100, "foot": [150, 235]}, "points": pts, part: {"w": w, "h": h, "foot": foot}})
        if a == "haul":
            meta[part]["lean"] = lean(d, "r" if mirror else "", meta)
        q.write_text(json.dumps(meta)); print(f"{man} {'~' if mirror else ''}{a}: {n} frames of {w}x{h}, {time.time() - t0:.0f}s", flush=True)


def _px_many(m, v):
    p, f, r, u = m.cv; d = np.asarray(v, float) - p; z = d @ f; s = PPM * m.foot_z / z; return SIZE[0] / 2 + (d @ r) * s, SIZE[1] / 2 - (d @ u) * s


def look(out, jobs, samples=16):
    out.mkdir(parents=True, exist_ok=True); men = {}
    for j in jobs:
        q = j.split(":"); men.setdefault(q[0], []).append((q[1], float(q[2]) if len(q) > 2 else ACTIONS[q[1]]["t"][0], float(q[3]) if len(q) > 3 else None))
    for man, js in men.items():
        S = [simulate(man, a, [t], f"look_{a}_{t}") for a, t, _ in js]; m = Man(man)
        for (a, t, yaw), (rs, hs, Ms, ps) in zip(js, S):
            m.view(ACTIONS[a]["yaw"] if yaw is None else yaw, False); m.pose(a, rs[0], None if hs is None else hs[0], Ms[0], ps[0], t); t0 = time.time(); m.shoot(out / f"{man}_{a}_{t}_{int(yaw or 0)}.png", (640, 860), samples=samples); print(f"{man} {a} {t}: {time.time() - t0:.1f}s", flush=True)


def poses(out, man, actions, n=7):
    """Quick strips of an action without the cloth simulation: only to judge the movement."""
    from PIL import Image
    out.mkdir(parents=True, exist_ok=True); m = Man(man); hd = m.o.get("hcloth")
    for a in actions:
        A = ACTIONS[a]; T = A["t"]; ts = [T[round(i * (len(T) - 1) / (n - 1))] for i in range(n)]; m.view(A["yaw"], False); ims = []
        for i, t in enumerate(ts):
            p = A["pose"](t, m.w); M = solve(p); m.pose(a, skin(m.R["v"], m.R["W"], BB, M), None if hd is None else rigid(m.C["v"], "head", M), M, p, t); f = out / f"_{a}_{i}.png"; bpy.context.scene.render.resolution_percentage = 50; m.shoot(f, (800, 860), (60, 0, 740, 860), samples=4); ims.append(Image.open(f).convert("RGBA"))
        s = Image.new("RGB", (sum(i.width for i in ims), ims[0].height), (196, 170, 132)); x = 0
        for i in ims:
            s.paste(i, (x, 0), i); x += i.width
        s.save(out / f"pose_{man}_{a}.png")
        for i in range(n):
            (out / f"_{a}_{i}.png").unlink()


if __name__ == "__main__" and not lib3d._GATES:                     # wait for our turn, then run the file as it is by then
    import runpy
    lib3d.gate("plate" if sys.argv[1] in ("build", "redo") else "look"); runpy.run_path(__file__, run_name="__main__")
elif __name__ == "__main__":
    src = Path(__file__).read_text(); SOURCE = hashlib.md5("".join(src[src.index(a):src.index(b)] for a, b in (("ARM =", "def head_mesh"), ("def robe", "def cap_mesh"), ("# ----- simulation".replace("-----", "-" * 66), "# ---- materials".replace("----", "-" * 66)))).encode()).hexdigest()
    mode, rest = sys.argv[1], sys.argv[2:]
    if mode == "still":                                              # one standing frame of each man, as a sprite set in its own folder
        OUT = Path(rest[0]); ACTIONS["stand"].update(t=[.2], loop=[0, 0])
        for man in rest[1:] or MEN:
            build(man, ["stand"], False)
    elif mode == "look":
        look(Path(rest[0]), rest[1:] or [f"{m}:stand" for m in MEN])
    elif mode == "pose":
        poses(Path(rest[0]), rest[1], rest[2:] or MEN[rest[1]]["does"])
    elif mode == "redo":                                             # redo man:[~]action:3,4 ...: single drawings
        for j in rest:
            man, a, k = j.split(":"); build(man, [a.strip("~")], a[0] == "~", [int(i) for i in k.split(",")])
    else:
        for man in MEN:
            for mirror in (False, True):
                k = "~" if mirror else ""; acts = [a for a in MEN[man]["does"] if not rest or man in rest or f"{man}:{k}{a}" in rest]
                if acts:
                    build(man, acts, mirror)
