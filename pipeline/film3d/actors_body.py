"""Bodies of the actors: the MakeHuman base mesh shaped by its targets, the faceless head, and the common rest pose of all actors."""
import functools
import json

import numpy as np

from actors_base import ANIM, SRC, YUP, Obj, Rig, axq, matq, q_between, qinv, qmat, qmul, qrot, target

MD = SRC / "mpfb" / "data"; TG = MD / "targets"
unit = lambda v: np.asarray(v, float) / np.maximum(1e-12, np.linalg.norm(v, axis=-1, keepdims=True))   # noqa: E731


@functools.lru_cache(None)
def base():
    o = Obj(MD / "3dobjs" / "base.obj"); g = {}
    for k, name in enumerate(o.g): g.setdefault(name, []).append(k)
    o.joints = {n[6:]: np.unique([v for k in f for v in o.f[k]]) for n, f in g.items() if n.startswith("joint-")}; o.groups = g; return o


@functools.lru_cache(None)
def rig():
    """The one skeleton: 65 bones (without `root`), parents first; rest turns and places of the source."""
    r = Rig(ANIM / "human_skeleton.glb"); r.names, r.parents = r.names[1:], np.array([p - 1 for p in r.parents[1:]], np.int32); r.q, r.p = r.q[1:], r.p[1:]
    r.index = {n: i for i, n in enumerate(r.names)}; return r


@functools.lru_cache(None)
def weights():
    """(N, 65) weights of MakeHuman's game engine rig on every vertex of the base mesh."""
    w = json.loads((MD / "rigs/standard/weights.game_engine.json").read_text())["weights"]; R = rig(); W = np.zeros((len(base().v), len(R.names)))
    for b, l in w.items():
        if b in R.index and l: a = np.array(l); W[a[:, 0].astype(int), R.index[b]] = a[:, 1]
    s = W.sum(1); W[s < 1e-6, R.index["pelvis"]] = 1; return W / W.sum(1, keepdims=True)


def _parts(name, v):
    m = json.loads((TG / "macrodetails/macro.json").read_text())["macrotargets"][name]["parts"]
    for p in m:
        if p["lowest"] < v < p["highest"]:
            u = (v - p["lowest"]) / (p["highest"] - p["lowest"]); return [(n, w) for n, w in ((p["low"], 1 - u), (p["high"], u)) if n and w > 0]
    return []


def shape(gender=1.0, age=.5, muscle=.5, weight=.5, height=.5, proportions=.5, cup=.5, race=None, extra=None):
    """The base mesh (all vertices, MakeHuman axes, decimetres) of a person. extra: {"head/head-oval": .5, ...}."""
    v = base().v.copy(); race = race or {"caucasian": .5, "african": .25, "asian": .25}; todo = {}
    G, A, M, W, H, P = (_parts(k, x) for k, x in (("gender", gender), ("age", age), ("muscle", muscle), ("weight", weight), ("height", height), ("proportions", proportions)))
    C, F = _parts("cupsize", cup), _parts("firmness", .5)
    for g, wg in G:
        for a, wa in A:
            for r, wr in race.items(): todo[f"macrodetails/{r}-{g}-{a}"] = wg * wa * wr
            for m, wm in M:
                for w, ww in W:
                    k = wg * wa * wm * ww; todo[f"macrodetails/universal-{g}-{a}-{m}-{w}"] = k
                    for h, wh in H: todo[f"macrodetails/height/{g}-{a}-{m}-{w}-{h}"] = k * wh
                    for p, wp in P: todo[f"macrodetails/proportions/{g}-{a}-{m}-{w}-{p}"] = k * wp
                    if g == "female":
                        for c, wc in C:
                            for f, wf in F: todo[f"breast/{g}-{a}-{m}-{w}-{c}-{f}"] = wa * wm * ww * wc * wf * wg
    todo.update(extra or {})
    for n, k in todo.items():
        f = TG / (n + ".target.gz")
        if abs(k) > .005 and f.exists(): i, d = _target(f); v[i] += k * d
    return v


@functools.lru_cache(4000)
def _target(f): return target(f)


BONE = {"pelvis": ("pelvis", "spine-4"), "spine_01": ("spine-4", "spine-3"), "spine_02": ("spine-3", "spine-2"), "spine_03": ("spine-2", "spine-1"), "neck_01": ("neck", "head"), "head": ("head", "head-2")}
for _s in "lr":
    BONE.update({f"clavicle_{_s}": (f"{_s}-clavicle", f"{_s}-shoulder"), f"upperarm_{_s}": (f"{_s}-shoulder", f"{_s}-elbow"), f"lowerarm_{_s}": (f"{_s}-elbow", f"{_s}-hand"), f"hand_{_s}": (f"{_s}-hand", f"{_s}-hand-3"),
                 f"thigh_{_s}": (f"{_s}-upper-leg", f"{_s}-knee"), f"calf_{_s}": (f"{_s}-knee", f"{_s}-ankle"), f"foot_{_s}": (f"{_s}-ankle", f"{_s}-foot-1"), f"ball_{_s}": (f"{_s}-foot-1", f"{_s}-toe-2-4")})
    for _k, _f in enumerate(("thumb", "index", "middle", "ring", "pinky"), 1):
        for _i in (1, 2, 3): BONE[f"{_f}_0{_i}_{_s}"] = (f"{_s}-finger-{_k}-{_i}", f"{_s}-finger-{_k}-{_i + 1}")
LEAF = {"head_leaf": "head"}
for _s in "lr":
    LEAF[f"ball_leaf_{_s}"] = f"ball_{_s}"
    for _f in ("thumb", "index", "middle", "ring", "pinky"): LEAF[f"{_f}_04_leaf_{_s}"] = f"{_f}_03_{_s}"

REST_DROP = 0.0            # degrees the arms of the common rest pose hang below the T of the source


def common_rest():
    """Turns that lead from the source's T to the common rest pose of all actors (identity when REST_DROP is 0)."""
    R = rig(); t = np.tile([0, 0, 0, 1.0], (len(R.names), 1))
    for i, n in enumerate(R.names):
        s = 1 if n.endswith("_l") else -1; p = R.parents[i]
        if n.startswith("upperarm"): t[i] = axq([0, 1, 0], s * REST_DROP)
        elif p >= 0 and not n.startswith("clavicle") and any(k in n for k in ("lowerarm", "hand", "thumb", "index", "middle", "ring", "pinky")): t[i] = t[p]
    return t


def align(v):
    """v: a shaped base mesh in our axes, metres -> (J places of the 65 joints as modelled, Q turns, P places in the common rest pose)."""
    B = base(); R = rig(); n = len(R.names); at = lambda k: v[B.joints[k]].mean(0)                       # noqa: E731
    J = np.zeros((n, 3)); T = np.zeros((n, 3))
    for i, b in enumerate(R.names):
        if b in LEAF: J[i] = at(BONE[LEAF[b]][1]); T[i] = J[i] + [0, 0, .01]
        else: J[i], T[i] = at(BONE[b][0]), at(BONE[b][1])
    c = common_rest(); child = {}
    for i, p in enumerate(R.parents):
        if p >= 0: child.setdefault(p, []).append(i)
    Q = np.tile([0, 0, 0, 1.0], (n, 1)); P = J.copy(); X = R.index; src = lambda a, b: qrot(c[a], unit(R.p[b] - R.p[a]))   # noqa: E731
    for i, b in enumerate(R.names):
        p = R.parents[i]
        if p >= 0: Q[i] = Q[p]; P[i] = P[p] + qrot(Q[p], J[i] - J[p])
        s = b[-1]
        if b.startswith(("upperarm", "lowerarm", "thigh", "calf")) or (b[:-5] in ("thumb", "index", "middle", "ring", "pinky") and b in BONE):
            k = child[i][0]; Q[i] = qmul(q_between(qrot(Q[i], unit(T[i] - J[i])), src(i, k)), Q[i])
        elif b.startswith("hand"):
            m, a, z = X["middle_01_" + s], X["index_01_" + s], X["pinky_01_" + s]

            def fr(o, d, u): d = unit(d - o); w = unit(np.cross(d, u)); return np.stack([d, np.cross(w, d), w], 1)
            S = fr(R.p[i], R.p[m], R.p[z] - R.p[a]); M = fr(J[i], J[m], J[z] - J[a]); Q[i] = qmul(c[i], matq(S @ M.T))
        elif b.startswith("foot"):
            d, e = R.p[X["ball_" + s]] - R.p[i], T[i] - J[i]; Q[i] = axq([0, 0, 1], np.degrees(np.arctan2(d[1], d[0]) - np.arctan2(e[1], e[0])))
    for s in "lr":                    # half of the turn of the hand about the forearm belongs to the forearm
        i, h = X["lowerarm_" + s], X["hand_" + s]; ax = unit(P[h] - P[i]); d = qmul(Q[h], qinv(Q[i])); d = d if d[3] > 0 else -d; tw = 2 * np.degrees(np.arctan2(d[:3] @ ax, d[3])); Q[i] = qmul(axq(ax, tw * .5), Q[i])
    for i in range(n):
        p = R.parents[i]
        if p >= 0: P[i] = P[p] + qrot(Q[p], J[i] - J[p])
    return J, Q, P


def to_rest(x, W, J, Q, P, exact=True):
    """Brings vertices from the modelled pose to the common rest pose. exact: so that the skinning gives the modelled shape back in the modelled pose."""
    R = qmat(Q)
    if not exact: return np.einsum("nb,nbi->ni", W, np.einsum("bij,nbj->nbi", R, x[:, None] - J[None]) + P)
    A = np.einsum("nb,bij->nij", W, np.swapaxes(R, 1, 2)); t = np.einsum("nb,bi->ni", W, J - np.einsum("bij,bj->bi", np.swapaxes(R, 1, 2), P))
    return np.linalg.solve(A, (x - t)[..., None])[..., 0]


def mh(v): return np.asarray(v) @ YUP.T / 10          # MakeHuman's axes and decimetres -> ours


# ------------------------------------------------------------------ the head without a face
def hits(o, d, x, tri):
    """The farthest crossing of every ray o + t d with the triangles (0 when none)."""
    a, b, c = x[tri[:, 0]], x[tri[:, 1]], x[tri[:, 2]]; e1, e2 = b - a, c - a; s = o - a; q = np.cross(s, e1); qe = (q * e2).sum(1); out = np.zeros(len(d))
    for i in range(0, len(d), 256):
        D = d[i:i + 256]; p = np.cross(D[:, None], e2[None]); det = (p * e1[None]).sum(2); det = np.where(np.abs(det) < 1e-14, 1e-14, det)
        u = np.einsum("rti,ti->rt", p, s) / det; v = (D @ q.T) / det; t = qe[None] / det; out[i:i + 256] = np.where((u > -1e-5) & (v > -1e-5) & (u + v < 1 + 1e-5) & (t > 0), t, 0).max(1)
    return out


def cot_laplacian(p, tri):
    """Cotangent Laplacian and masses of a plane triangulation."""
    from scipy.sparse import coo_matrix, diags
    n = len(p); I, J, V = [], [], []; area = np.zeros(n)
    for k in range(3):
        i, j, o = tri[:, k], tri[:, (k + 1) % 3], tri[:, (k + 2) % 3]; a, b = p[i] - p[o], p[j] - p[o]; cr = np.abs(a[:, 0] * b[:, 1] - a[:, 1] * b[:, 0]); w = .5 * (a * b).sum(1) / np.maximum(cr, 1e-12)
        I += [i, j]; J += [j, i]; V += [w, w]; np.add.at(area, i, cr / 6)
    W = coo_matrix((np.concatenate(V), (np.concatenate(I), np.concatenate(J))), (n, n)).tocsr(); return diags(np.asarray(W.sum(1)).ravel()) - W, area


def in_polygon(q, poly):
    a, b = poly, np.roll(poly, -1, 0); c = (a[None, :, 1] > q[:, None, 1]) != (b[None, :, 1] > q[:, None, 1])
    with np.errstate(divide="ignore", invalid="ignore"): x = a[None, :, 0] + (q[:, None, 1] - a[None, :, 1]) / (b - a)[None, :, 1] * (b - a)[None, :, 0]
    return (c & (q[:, None, 0] < x)).sum(1) % 2 == 1


def polygon_distance(q, poly):
    a, d = poly, np.roll(poly, -1, 0) - poly; t = np.clip(((q[:, None] - a) * d).sum(2) / np.maximum(1e-15, (d * d).sum(1)), 0, 1); return np.linalg.norm(q[:, None] - a - t[..., None] * d, axis=2).min(1)


def faceless(v, polys, nose=.0045, half=(66, 47), mid=-7.0):
    """v: shaped base mesh (ours, metres); polys: faces of the body to keep (lists of vertex numbers).
    The front of the head between the temples, the forehead and the chin becomes one smooth shape: -> new vertices, triangles, and for every new vertex the
    vertex of the base mesh whose weights it takes (the head)."""
    from scipy.sparse import diags, identity
    from scipy.sparse.linalg import spsolve
    B = base(); at = lambda k: v[B.joints[k]].mean(0); e = (at("l-eye") + at("r-eye")) / 2; C = np.array([0, e[1] + .062, e[2] - .004])    # noqa: E731
    from actors_mesh import components, fan
    alltri, _ = fan([B.f[k] for k in B.groups["body"]]); near = np.linalg.norm(v[alltri].mean(1) - C, axis=1) < .22; T = alltri[near]
    d = v - C; az = np.degrees(np.arctan2(d[:, 0], -d[:, 1])); el = np.degrees(np.arctan2(d[:, 2], np.hypot(d[:, 0], d[:, 1])))
    inside = ((np.abs(az) / half[0]) ** 2.3 + (np.abs(el - mid) / half[1]) ** 2.3 < 1) & (np.linalg.norm(d, axis=1) < .2)
    tri, _ = fan(polys); out0 = inside[tri].any(1)
    for _ in range(3):                                   # no lonely teeth along the edge of the hole
        e = np.sort(np.concatenate([tri[:, [0, 1]], tri[:, [1, 2]], tri[:, [2, 0]]]), 1); u, inv = np.unique(e, axis=0, return_inverse=True); inv = np.asarray(inv).reshape(3, -1); hole = np.zeros(len(u), bool)
        for k in range(3): hole[inv[k][out0]] = True
        out0 = out0 | (sum(hole[inv[k]].astype(int) for k in range(3)) >= 2)
    keep = tri[~out0]; c = components(keep, len(v)); used = np.unique(keep); keep = keep[c[keep[:, 0]] == np.bincount(c[used]).argmax()]
    # the open edge of the hole, in order
    ed = {}
    for t in keep:
        for k in range(3): ed[(t[k], t[(k + 1) % 3])] = 1
    nxt = {b: a for (a, b) in ed if (b, a) not in ed and np.linalg.norm(v[a] - C) < .2 and d[a, 1] < .02}; loops = []
    while nxt:
        s = next(iter(nxt)); l = [s]; q = nxt.pop(s)
        while q != s and q in nxt: l.append(q); q = nxt.pop(q)
        loops.append(l)
    loop = max(loops, key=len); n = len(loop)
    # directions of the loop on a plane (azimuthal, about the front), rings towards the middle and two known rings outside
    ax = unit(np.array([0, -np.cos(np.radians(mid)), np.sin(np.radians(mid))])); X = np.array([1.0, 0, 0]); Y = np.cross(ax, X) * -1; Y = Y if Y[2] > 0 else -Y

    def plane(q): u = unit(q - C); th = np.arccos(np.clip(u @ ax, -1, 1)); w = np.stack([u @ X, u @ Y], 1); return w / np.maximum(1e-9, np.linalg.norm(w, axis=1, keepdims=True)) * th[:, None]

    def ray(p): th = np.linalg.norm(p, axis=1); w = p / np.maximum(1e-9, th[:, None]); return np.cos(th)[:, None] * ax + np.sin(th)[:, None] * (w[:, :1] * X + w[:, 1:] * Y)
    mids = np.array([(v[loop[k]] + v[loop[(k + 1) % n]]) / 2 for k in range(n)]); vl = np.stack([v[loop], mids], 1).reshape(-1, 3); n = 2 * n      # the edge twice as fine: no gaps
    p0 = plane(vl); h = np.radians(2.3); lim = np.abs(p0).max(0) + h; gx, gy = np.meshgrid(np.arange(-lim[0], lim[0], h), np.arange(-lim[1], lim[1], h * .866)); gx[1::2] += h / 2; q = np.stack([gx.ravel(), gy.ravel()], 1)
    inpoly, edge_distance = in_polygon, polygon_distance
    q = q[inpoly(q, p0) & (edge_distance(q, p0) > h * .55)]; p = np.concatenate([p0 * 1.16, p0 * 1.08, p0, q]); D = ray(p); R0 = hits(C, D, v, T)
    from scipy.spatial import Delaunay
    body = np.arange(2 * n, len(p)); t2 = Delaunay(p[body]).simplices; t2 = t2[inpoly(p[body][t2].mean(1), p0)] + 2 * n
    g = np.arange(3 * n).reshape(3, n); a, b = g[:-1], g[1:]; r = lambda z: np.roll(z, -1, 1)              # noqa: E731
    pt = np.concatenate([np.stack([a, b, r(a)], -1).reshape(-1, 3), np.stack([r(a), b, r(b)], -1).reshape(-1, 3), t2])
    known = np.arange(3 * n); R0[2 * n:3 * n] = np.linalg.norm(vl - C, axis=1); deg = np.degrees(p); x, y = np.abs(deg[:, 0]), deg[:, 1] + mid
    # how much of the real head shape stays: forehead, cheek bones, jaw and chin; nothing of the eyes, nose and mouth
    s = lambda q0, q1, q: (lambda u: u * u * (3 - 2 * u))(np.clip((q - q0) / (q1 - q0), 0, 1))               # noqa: E731
    fore = s(20, 30, y); side = s(30, 46, x); chin = s(-38, -46, y) * s(26, 12, x); keepw = np.maximum.reduce([fore, side * .7, chin * .8]) + 1e-5
    L, M = cot_laplacian(p, pt); K = L.T @ diags(1 / np.maximum(M, 1e-9)) @ L; A = K * 2e-3 + diags(M * keepw * 40); rhs = M * keepw * 40 * R0
    free = np.arange(3 * n, len(p)); A = A.tocsr(); sol = R0.copy(); sol[free] = spsolve(A[free][:, free].tocsc(), rhs[free] - A[free][:, known] @ R0[known])
    ridge = np.exp(-(deg[:, 0] / 8.5) ** 2) * s(20, 0, y) * s(-27, -12, y); sol += nose * ridge
    new = np.concatenate([mids, C + D[free] * sol[free][:, None]]); at0 = len(v); edge = np.stack([np.array(loop), at0 + np.arange(n // 2)], 1).ravel(); remap = np.concatenate([np.full(2 * n, -1), edge, at0 + n // 2 + np.arange(len(free))]); pt = pt[(pt >= 2 * n).all(1)]; add = remap[pt]
    x2 = np.concatenate([v, new]); f = np.cross(x2[add[:, 1]] - x2[add[:, 0]], x2[add[:, 2]] - x2[add[:, 0]]); out = (f * (x2[add].mean(1) - C)).sum(1)
    if np.median(out) < 0: add = add[:, ::-1]
    return x2, np.concatenate([keep, add]), len(new)
