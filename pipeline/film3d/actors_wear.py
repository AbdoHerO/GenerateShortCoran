"""The wardrobe: garments of the packs, split and recoloured, and the garments that no pack has (hoodie, robes, scarves, coats, caps), made here."""
import functools
import glob

import numpy as np

import actors_body as ab
import actors_cloth as ac
import actors_mesh as am
from actors_base import LIB, MH, SRC, axq, qrot
from actors_body import mh, unit
from actors_mesh import Piece, srgb

sm = lambda a, b, x: (lambda u: u * u * (3 - 2 * u))(np.clip((np.asarray(x, float) - a) / (b - a), 0, 1))      # noqa: E731
PACK = {"sys": MH / "clothes", "hair": MH / "hair"}


def find(name):
    for r in (MH / "clothes", MH / "hair", *(SRC / p / "clothes" for p in ("suits01", "shirts01", "pants01", "dress01", "skirts01", "hair01", "shoes01", "hats01", "hats02")), SRC / "hair01" / "hair"):
        if (r / name).is_dir(): return r / name
    raise FileNotFoundError(name)


def pictures(folder):
    t = {}
    for m in glob.glob(str(folder / "*.mhmat"))[:1]:
        for l in open(m, errors="replace"):
            s = l.split()
            if len(s) > 1 and s[0].endswith("Texture") and (folder / s[1]).exists(): t[s[0][:-7]] = folder / s[1]
    return t


# uv boxes (u0, v0, u1, v1, v from the top) of the parts of a texture
PARTS = {
    "male_casualsuit01": {"trousers": (.36, 0, .72, 1), "shirt": (0, 0, 1, 1)},
    "male_casualsuit03": {"trousers": (.06, 0, .82, .60), "shirt": (0, 0, 1, 1)},
    "male_casualsuit05": {"trousers": (0, .56, .60, 1), "shirt": [(.0, .12, .215, .22), (.58, 0, .70, .30), (.84, .25, 1, .56), (.60, .555, .81, .63)], "jacket": (0, 0, 1, 1)},
    "male_elegantsuit01": {"shirt": [(.32, .0, .50, .48), (.88, .36, .93, .47)], "suit": (0, 0, 1, 1)},
    "toigo_male_suit_3": {"tie": (.83, .02, .95, .27), "shirt": (.56, .18, .93, .52), "buttons": (.58, .02, .76, .12), "suit": (0, 0, 1, 1)},
    "toigo_male_suit_tie_and_jacket": {"tie": (.74, .22, 1, .56), "shirt": (.74, 0, 1, .22), "suit": (0, 0, 1, 1)},
}


@functools.lru_cache(None)
def neutral(name, gain=1.0, level=.5, size=1024, relief=.35, keep=0.0, tag=""):
    """The garment's texture with every part grey around `level` (linear): folds, seams and weave stay, the colour comes from the part."""
    t = pictures(find(name)); boxes = []; done = np.zeros((size, size), bool)
    for part, bx in PARTS.get(name, {"all": (0, 0, 1, 1)}).items():
        m = np.zeros((size, size), bool)
        for u0, v0, u1, v1 in ([bx] if isinstance(bx, tuple) else bx): m[int(v0 * size):int(v1 * size), int(u0 * size):int(u1 * size)] = True
        m &= ~done; done |= m; boxes.append((m, level))
    return am.bake(t["diffuse"], f"tex/{name}{tag}.jpg", t.get("aomap"), t.get("normalmap"), size, [(m & cover(name, size), l) for m, l in boxes], keep, gain, relief)


@functools.lru_cache(None)
def cover(name, size):
    """Where the texture is used by the garment (so that the background does not count in the mean)."""
    from PIL import Image, ImageDraw
    c = am.clo(glob.glob(str(find(name) / "*.mhclo"))[0]); im = Image.new("1", (size, size)); d = ImageDraw.Draw(im)
    for p in c.obj.ft: d.polygon([(c.obj.vt[i][0] % 1.0001 * size, (1 - c.obj.vt[i][1] % 1.0001) * size) for i in p], fill=1, outline=1)
    return np.asarray(im)


def wear(name, body, cols=None, rough=.85, tex=True, **k):
    """A garment of the packs, split into its parts: {part: Piece} and the body vertices it hides."""
    f = find(name); g, hide = am.garment(glob.glob(str(f / "*.mhclo"))[0], body, name); g.rough = rough; t = neutral(name, **k) if tex else None; g.tex = t
    c = g.uv.mean(1); c = np.stack([c[:, 0], 1 - c[:, 1]], 1); done = np.zeros(len(g.tri), bool); out = {}
    for part, bx in PARTS.get(name, {"all": (0, 0, 1, 1)}).items():
        m = np.zeros(len(g.tri), bool)
        for u0, v0, u1, v1 in ([bx] if isinstance(bx, tuple) else bx): m |= (c[:, 0] >= u0) & (c[:, 0] < u1) & (c[:, 1] >= v0) & (c[:, 1] < v1)
        m &= ~done; done |= m
        if m.any(): out[part] = g.keep(m).but(name=part)
    lv = k.get("level", .5)
    for p, col in (cols or {}).items(): out[p].col = tuple(np.array(srgb(col)) / lv)
    return out, hide


def hair(name, body, col, level=.35, rough=.55):
    f = find(name); g, _ = am.garment(glob.glob(str(f / "*.mhclo"))[0], body, "hair"); t = pictures(f)
    g.tex = am.bake(t["diffuse"], f"tex/{name}.png", t.get("aomap"), t.get("normalmap"), 1024, [(None, level)], 0, .8, .2, alpha=True); g.cutout = True; g.kind = "hair"; g.rough = rough; g.col = tuple(np.array(srgb(col)) / level); return g


def shoes(name, body, col, top=None, rough=.5, sole=None):
    """Shoes; `top`: height above the sole where socks are cut off under the trousers."""
    f = find(name); g, hide = am.garment(glob.glob(str(f / "*.mhclo"))[0], body, "shoes"); t = pictures(f); g.kind = "leather"; g.rough = rough
    g.tex = am.bake(t["diffuse"], f"tex/{name}.jpg", t.get("aomap"), t.get("normalmap"), 512, [(cover(name, 512), .4)], 0, .8, .25); g.col = tuple(np.array(srgb(col)) / .4)
    if top: g = g.keep((g.x[g.tri][:, :, 2] - g.x[:, 2].min() < top).all(1))
    return g, hide


def subdivide(x, W, polys, ft, vt):
    """Every polygon becomes quads (linear); places, weights and texture corners follow."""
    e = {}; nx, nW = [x], [W]; n = len(x); P, U = [], []; ex, ew = [], []; vt = list(map(tuple, vt)); tv = np.array(vt); nt = []; tn = len(vt)
    for p, q in zip(polys, ft):
        k = len(p); c = n + len(ex); ex.append(x[p].mean(0)); ew.append(W[p].mean(0)); ct = tn + len(nt); nt.append(tv[q].mean(0)); m, mt = [], []
        for i in range(k):
            a, b = p[i], p[(i + 1) % k]; key = (min(a, b), max(a, b))
            if key not in e: e[key] = n + len(ex); ex.append((x[a] + x[b]) / 2); ew.append((W[a] + W[b]) / 2)
            m.append(e[key]); mt.append(tn + len(nt)); nt.append((tv[q[i]] + tv[q[(i + 1) % k]]) / 2)
        for i in range(k): P.append([p[i], m[i], c, m[i - 1]]); U.append([q[i], mt[i], ct, mt[i - 1]])
    return np.concatenate([x, ex]), np.concatenate([W, ew]), P, U, np.concatenate([tv, nt])


def raw(name, body):
    """The polygons of a garment, for reworking: x, W, polys, texture corners, vt, hidden body vertices."""
    c = am.clo(glob.glob(str(find(name) / "*.mhclo"))[0]); g, hide = am.garment(glob.glob(str(find(name) / "*.mhclo"))[0], body); return g.x, g.W, c.obj.f, c.obj.ft, c.obj.vt, hide


def piece(name, x, W, polys, ft=None, vt=None, **look):
    tri, tt = am.fan(polys, ft); return Piece(name, x, W, tri, None if tt is None else np.asarray(vt)[tt], **look)


def grid(P, close_u=False):
    """(nv, nu, 3) points -> x, quads."""
    nv, nu = P.shape[:2]; g = np.arange(nv * nu).reshape(nv, nu); r = np.roll(g, -1, 1) if close_u else None
    a, b, c, d = (g[:-1], r[:-1], r[1:], g[1:]) if close_u else (g[:-1, :-1], g[:-1, 1:], g[1:, 1:], g[1:, :-1])
    return P.reshape(-1, 3), np.stack([a, b, c, d], -1).reshape(-1, 4).tolist()


def near_weights(x, src, k=6, bones=None):
    """Weights taken over from the nearest points of other pieces (list of Piece)."""
    from scipy.spatial import cKDTree
    X = np.concatenate([p.x for p in src]); W = np.concatenate([p.W for p in src]); d, i = cKDTree(X).query(x, k=k); w = 1 / (d + 1e-3) ** 2; w /= w.sum(1, keepdims=True); r = (W[i] * w[..., None]).sum(1)
    if bones is not None: m = np.zeros(65); m[[ab.rig().index[b] for b in bones]] = 1; r = r * m + 1e-9 * m
    return r / r.sum(1, keepdims=True)


def tube(path, r, n=6):
    """A thin round string along a path."""
    path = np.asarray(path, float); t = unit(np.gradient(path, axis=0)); u = unit(np.cross(t, [0, 1, .3])); v = np.cross(t, u); a = np.linspace(0, 2 * np.pi, n, endpoint=False)
    return grid(path[:, None] + r * (np.cos(a)[None, :, None] * u[:, None] + np.sin(a)[None, :, None] * v[:, None]), True)


@functools.lru_cache(None)
def grain(name="fleece", size=512, amount=.10, stretch=(1, 1), blotch=.05, seed=1):
    """A fine neutral cloth grain (mean .5 linear)."""
    from PIL import Image
    from scipy.ndimage import gaussian_filter as gf
    r = np.random.default_rng(seed); f = lambda s: (lambda a: a / a.std())(gf(r.standard_normal((size, size)), s, mode="wrap"))       # noqa: E731
    g = .5 * np.exp(amount * (f((.7 * stretch[0], .7 * stretch[1])) * .7 + f((1.6 * stretch[0], 1.6 * stretch[1])) * .5) + blotch * f(18)); (LIB / "tex").mkdir(parents=True, exist_ok=True)
    Image.fromarray((np.clip(g, 0, 1) ** (1 / 2.2) * 255).astype("u1")).convert("RGB").save(LIB / f"tex/{name}.jpg", quality=92); return f"tex/{name}.jpg"


# ------------------------------------------------------------------ cutting, hems, linings
def clip(x, W, polys, f):
    """Keeps the side f <= 0 of a scalar per vertex; the polygons on the line are cut exactly there."""
    f = np.asarray(f, float).copy(); f[np.abs(f) < 1e-6] = -1e-6; X, Ws, e, P = [x], [W], {}, []; n = len(x); ex, ew = [], []
    for p in polys:
        s = [f[i] <= 0 for i in p]
        if all(s): P.append(list(p)); continue
        if not any(s): continue
        q = []
        for k, a in enumerate(p):
            b = p[(k + 1) % len(p)]
            if f[a] <= 0: q.append(a)
            if (f[a] <= 0) != (f[b] <= 0):
                key = (min(a, b), max(a, b))
                if key not in e: t = f[a] / (f[a] - f[b]); e[key] = n + len(ex); ex.append(x[a] + t * (x[b] - x[a])); ew.append(W[a] + t * (W[b] - W[a]))
                q.append(e[key])
        if len(q) > 2: P.append(q)
    if ex: x, W = np.concatenate([x, ex]), np.concatenate([W, ew])
    u, i = np.unique(np.concatenate([np.asarray(p) for p in P]), return_inverse=True); i = np.asarray(i).tolist(); k = 0; Q = []
    for p in P: Q.append(i[k:k + len(p)]); k += len(p)
    return x[u], W[u], Q


def fuse(x, W, polys, eps=.0012):
    """Joins points that lie closer than eps (slivers left by a cut)."""
    from scipy.spatial import cKDTree
    m = np.arange(len(x)); 
    for a, b in sorted(cKDTree(x).query_pairs(eps)): m[m == m[b]] = m[a]
    P = []
    for p in polys:
        q = [int(m[i]) for i in p]; q = [v for k, v in enumerate(q) if v != q[k - 1]]
        if len(set(q)) > 2: P.append(q)
    u, i = np.unique(np.concatenate([np.asarray(p) for p in P]), return_inverse=True); i = np.asarray(i).tolist(); k = 0; Q = []
    for p in P: Q.append(i[k:k + len(p)]); k += len(p)
    return x[u], W[u], Q


def hem(p, thick=.004, depth=.03, which=None):
    """The turned-in edge of a cloth: gives every open edge of a piece its thickness and hides the inside. which(mean of the loop) chooses the edges."""
    n = p.normals(); X, Ws, T = [], [], []; k = 0; adj = am.adjacency(p.tri, len(p.x)); d = np.maximum(1, np.asarray(adj.sum(1)).ravel())[:, None]; into = (adj @ p.x) / d - p.x
    for l in open_loops(p.tri.tolist()):
        l = np.array(l)
        if len(l) < 8 or (which and not which(p.x[l].mean(0))): continue
        m = len(l); c = into[l].copy()
        for _ in range(6): c = (np.roll(c, 1, 0) + c + np.roll(c, -1, 0)) / 3
        c = unit(c); nn = n[l]; r = [p.x[l], p.x[l] - nn * thick * .5 - c * thick * .35, p.x[l] - nn * thick, p.x[l] - nn * thick * 1.3 + c * depth]; R = np.concatenate(r); g = np.arange(4 * m).reshape(4, m) + k; q = np.roll(g, -1, 1)
        X.append(R); Ws.append(np.tile(p.W[l], (4, 1))); T.append(np.concatenate([np.stack([g[:-1], g[1:], q[:-1]], -1).reshape(-1, 3), np.stack([q[:-1], g[1:], q[1:]], -1).reshape(-1, 3)])); k += len(R)
    if not X: return None
    x, W, t = np.concatenate(X), np.concatenate(Ws), np.concatenate(T); q = Piece(p.name + " hem", x, W, t, None, None, p.col if p.tex is None else tuple(np.array(p.col) * .5), p.rough, p.kind)
    # outwards: the first strip looks the way the edge looks
    f = am.vnormals(x, t); return q


def lining(p, thick=.004, dark=.6):
    q = Piece(p.name + " lining", p.x - p.normals() * thick, p.W, p.tri[:, ::-1], p.uv[:, ::-1], p.tex, tuple(np.array(p.col) * dark), p.rough, p.kind); return q


@functools.lru_cache(None)
def ball(n=5):
    """Points and triangles of a fine even sphere."""
    t = (1 + 5 ** .5) / 2; v = [unit(np.array(q, float)) for q in ((-1, t, 0), (1, t, 0), (-1, -t, 0), (1, -t, 0), (0, -1, t), (0, 1, t), (0, -1, -t), (0, 1, -t), (t, 0, -1), (t, 0, 1), (-t, 0, -1), (-t, 0, 1))]
    f = [(0, 11, 5), (0, 5, 1), (0, 1, 7), (0, 7, 10), (0, 10, 11), (1, 5, 9), (5, 11, 4), (11, 10, 2), (10, 7, 6), (7, 1, 8), (3, 9, 4), (3, 4, 2), (3, 2, 6), (3, 6, 8), (3, 8, 9), (4, 9, 5), (2, 4, 11), (6, 2, 10), (8, 6, 7), (9, 8, 1)]
    for _ in range(n):
        e, g = {}, []

        def mid(a, b):
            k = (min(a, b), max(a, b))
            if k not in e: e[k] = len(v); v.append(unit(v[a] + v[b]))
            return e[k]
        for a, b, c in f: x, y, z = mid(a, b), mid(b, c), mid(c, a); g += [(a, x, z), (b, y, x), (c, z, y), (x, y, z)]
        f = g
    return np.array(v), np.array(f)


def head_center(J):
    X = ab.rig().index; return J[X["head"]] + np.array([0, -.012, .045]) * (J[X["head"]][2] - J[X["neck_01"]][2]) / .095


def around_head(J, over, gap, keep_dir, keep_pos, level=5, rounds=60, pull=.5, ease=None, center=None):
    """A cloth around the head and down over what is below it: seen from the middle of the head, the farthest surface of the pieces in `over` plus `gap`,
    drawn tight like a skin. keep_dir(az, el) and keep_pos(x, az, el): <= 0 where there is cloth. ease(az, el): more room (metres). -> x, polys, az, el"""
    C = head_center(J) if center is None else center; D, T = ball(level); az = np.degrees(np.arctan2(D[:, 0], -D[:, 1])); el = np.degrees(np.arcsin(np.clip(D[:, 2], -1, 1))); f = keep_dir(az, el); use = f < 6
    x = np.concatenate([p.x for p in over]); k = np.cumsum([0] + [len(p.x) for p in over]); t = np.concatenate([p.tri + k[i] for i, p in enumerate(over)]); lim = np.linalg.norm(x[t].mean(1) - C, axis=1) < .62; r = np.zeros(len(D)); r[use] = ab.hits(C, D[use], x, t[lim])
    A = am.adjacency(T, len(D)); A = A[use][:, use]; d = np.maximum(1, np.asarray(A.sum(1)).ravel()); g = gap(az, el)[use] if callable(gap) else np.full(use.sum(), gap); lo = r[use] + g; q = lo.copy()
    for _ in range(rounds): q = np.maximum(q + pull * ((A @ q) / d - q), lo)
    if ease is not None: q = q + ease(az, el)[use]
    for _ in range(3): q = q + .5 * ((A @ q) / d - q)
    at = -np.ones(len(D), int); at[use] = np.arange(use.sum()); T = at[T]; T = T[(T >= 0).all(1)]; y = C + D[use] * q[:, None]; y, w, P = clip(y, np.stack([az[use], el[use]], 1), T.tolist(), f[use])
    ff = keep_pos(y, w[:, 0], w[:, 1]) if keep_pos else None
    if ff is not None: y, w, P = clip(y, w, P, ff)
    y, w, P = fuse(y, w, P); return y, P, w[:, 0], w[:, 1]


def head_weights(x, J, neck=(.0, -.075), chest=(-.10, -.17), others=None):
    """Head, neck and chest share a hood or a scarf by height."""
    X = ab.rig().index; z = x[:, 2] - J[X["head"]][2]; h = sm(neck[1], neck[0], z); W = np.zeros((len(x), 65)); W[:, X["head"]] = h; c = sm(chest[0], chest[1], z); W[:, X["neck_01"]] = (1 - h) * (1 - c); rest = (1 - h) * c
    if others is not None: W += rest[:, None] * near_weights(x, others, 8)
    else: W[:, X["spine_03"]] += rest
    return W


# ------------------------------------------------------------------ a loose shell around the body: the start of every garment made here
def body_tris(): return am.fan([ab.base().f[k] for k in ab.base().groups["body"]])[0]


def armw(W): return W[:, [i for i, b in enumerate(ab.rig().names) if b.startswith(("upperarm", "lowerarm", "hand", "thumb", "index", "middle", "ring", "pinky"))]].sum(1)


def ordered(loop_edges):
    """Directed open edges -> loops of vertex numbers."""
    nxt = dict(loop_edges); out = []
    while nxt:
        a = next(iter(nxt)); l = [a]; b = nxt.pop(a)
        while b != a and b in nxt: l.append(b); b = nxt.pop(b)
        out.append(l)
    return out


def open_loops(polys):
    e = {(p[i], p[(i + 1) % len(p)]) for p in polys for i in range(len(p))}; return ordered([(a, b) for a, b in e if (b, a) not in e])


def skirt_weights(x, J, side=.11, pelvis=.0, calf=1.0):
    """Skirts and robes below the hips: both legs share the cloth, so that it does not tear when they walk and sit."""
    X = ab.rig().index; W = np.zeros((len(x), 65)); hip, knee = J[X["thigh_l"]][2], J[X["calf_l"]][2]; s = sm(-side, side, x[:, 0]); k = sm(hip + .10, hip - .16, x[:, 2]) * (1 - pelvis); c = sm(knee + .11, knee - .13, x[:, 2]) * calf
    for b, q in (("l", s), ("r", 1 - s)): W[:, X["thigh_" + b]] = q * k * (1 - c); W[:, X["calf_" + b]] = q * k * c
    W[:, X["pelvis"]] += 1 - k; return W


def shell(body, J, hem, ease=(.014, .02, .02), neck_drop=0.0, flare=(.10, .10), rows=26, waves=(9, .012), smooth=10, sleeve=1.0, skirt_side=.11, room=.03, high=None):
    """A one-layer garment from the high neck to the wrists and down to `hem` (height over the modelled ground). ease = room at the torso, the elbow, the wrist;
    below the hips it goes on as a skirt that is `flare` wider at the hem. -> x, W, polys, info."""
    X = ab.rig().index; v = mh(body); T = [ab.base().f[k] for k in ab.base().groups["helper-tights"]]; W0 = ab.weights(); zc = J[X["pelvis"]][2] + .035; arm = np.abs(v[:, 0]) > .30; cut = max(hem, zc)
    P = [p for p in T if (arm[p] | (v[p][:, 2] > cut)).all()]
    u, i = np.unique(np.concatenate([np.asarray(p) for p in P]), return_inverse=True); P = np.asarray(i).reshape(-1, 4).tolist(); x, W = v[u].copy(), W0[u].copy(); n = am.vnormals(x, am.fan(P)[0])
    el = [J[X["lowerarm_l"]], J[X["lowerarm_r"]]]; ha = [J[X["hand_l"]], J[X["hand_r"]]]; ua = [J[X["upperarm_l"]], J[X["upperarm_r"]]]; k = np.where(x[:, 0] > 0, 0, 1); el, ha, ua = (np.array(q)[k] for q in (el, ha, ua))
    a = ha - ua; t = np.clip(((x - ua) * a).sum(1) / (a * a).sum(1), 0, 1.1); onarm = sm(.14, .24, np.abs(x[:, 0])) * (t > .02)
    e = ease[0] * (1 - onarm) + onarm * np.interp(t, [0, .5, 1], [ease[0], ease[1], ease[2]]); neck = J[X["neck_01"]]; r = np.hypot(x[:, 0], x[:, 1] - neck[1]); nk = sm(.12, .07, r) * (x[:, 2] > neck[2] - .06); e = e * (1 - nk) + .004 * nk
    tri = am.fan(P)[0]; A = am.adjacency(tri, len(x)); d = np.asarray(A.sum(1)).ravel()[:, None]; x0 = x + n * e[:, None]; x = x0.copy(); lo = [l for l in open_loops(P)]; edge = np.unique(np.concatenate([np.array(l) for l in lo])); free = np.ones((len(x), 1)); free[edge] = 0
    for _ in range(smooth): x = x + free * .5 * ((A @ x) / d - x); W = W + free * .5 * ((A @ W) / d - W)
    x = ac.push_out(x, v, body_tris(), .006)
    fa = ha - el; fa = fa / np.linalg.norm(fa, axis=1, keepdims=True); hand = ((x - ha) * fa).sum(1); L = np.linalg.norm(J[X["hand_l"]] - J[X["lowerarm_l"]])
    fw = np.where(np.abs(x[:, 0]) > .3, hand - L * (sleeve - 1), -1)              # sleeve: where it ends along the forearm (1 = wrist)
    if high is not None: fw = np.maximum(fw, high(x))     # the neckline: high(x) > 0 is cut away
    x, W, P = clip(x, W, P, fw); x, W, P = fuse(x, W, P)
    loops = open_loops(P); low = min(loops, key=lambda l: x[l][:, 2].mean() + (np.abs(x[l][:, 0].mean()) > .1) * 9); x[low, 2] = cut; info = {"cut": cut}
    if hem < zc:
        l = np.array(low); l = l[::-1]; m = len(l); cy = (x[l, 1].max() + x[l, 1].min()) / 2; dx, dy = x[l, 0], x[l, 1] - cy; ph = np.arctan2(dy, dx); r0 = np.hypot(dx, dy); g = np.linspace(0, 1, rows + 1)[1:]; rng = np.random.default_rng(3); R = []
        legs = v[np.unique(body_tris())]; legs = legs[np.abs(legs[:, 0]) < .3]
        for f in g:
            z = cut + (hem - cut) * f; q = legs[np.abs(legs[:, 2] - z) < .03]; ax = max(np.abs(q[:, 0]).max() + room if len(q) else 0, np.abs(dx).max() * (1 + .02 * f)) + flare[0] * f ** 1.2; q2 = np.abs(q[:, 1] - cy).max() + room * .85 if len(q) else 0; ay = max(q2, np.abs(dy).max()) + flare[1] * f ** 1.2
            el_ = ax * ay / np.sqrt((ay * np.cos(ph)) ** 2 + (ax * np.sin(ph)) ** 2); b = sm(0, .25, f); rr = r0 * (1 - b) + el_ * b + waves[1] * f * (np.sin(waves[0] * ph + .7) + .6 * np.sin((waves[0] * 2 - 3) * ph + 2.1)); R.append(np.stack([rr * np.cos(ph), cy + rr * np.sin(ph), np.full(m, z)], 1))
        n0 = len(x); S = np.concatenate(R); G = np.concatenate([l[None], n0 + np.arange(rows * m).reshape(rows, m)]); r1 = np.roll(G, -1, 1); Q = np.stack([G[:-1], G[1:], r1[1:], r1[:-1]], -1).reshape(-1, 4)
        x = np.concatenate([x, S]); W = np.concatenate([W, np.zeros((len(S), 65))]); P = P + Q.tolist(); w = skirt_weights(x, J, skirt_side); k = sm(cut + .10, cut - .04, x[:, 2]) * (np.arange(len(x)) >= n0) + sm(cut + .10, cut - .04, x[:, 2]) * (np.arange(len(x)) < n0) * (armw(W) < .3); W = W * (1 - k)[:, None] + w * k[:, None]
        f = am.fan(P)[0]; c = x[f].mean(1) - [0, cy, 0]; nn = np.cross(x[f[:, 1]] - x[f[:, 0]], x[f[:, 2]] - x[f[:, 0]]); lowf = c[:, 2] < cut - .01
        if (nn[lowf][:, :2] * c[lowf][:, :2]).sum() < 0: P = P[:-len(Q)] + [q[::-1] for q in Q.tolist()]
    return x, W, P, info


def world_uv(x, P, J, size=.35):
    """Texture corners in real size (one picture = `size` metres, it repeats): around the trunk and the arms."""
    X = ab.rig().index; cy = J[X["spine_02"]][1]; u = np.arctan2(x[:, 0], -(x[:, 1] - cy)) * .16; c = np.stack([u, x[:, 2]], 1) / size; arm = np.abs(x[:, 0]) > .22; out = []
    for p in P:
        q = c[p].copy()
        if np.ptp(q[:, 0]) > .5 / size: q[q[:, 0] < 0, 0] += 2 * np.pi * .16 / size
        if arm[p].all(): q = np.stack([x[p][:, 1] * 1.4, x[p][:, 2]], 1) / size
        out.append(q)
    ft = np.arange(sum(len(p) for p in P)); k = 0; F = []
    for p in P: F.append(ft[k:k + len(p)].tolist()); k += len(p)
    return F, np.concatenate(out)


def dressed(x, W, P, J, body, under=(), grow=.06, frames=60, pin=None, times=1, final=2, gap=.005, **sim):
    """Finer mesh, one fall of the cloth over the body and the garments under it, smoothing. -> x, W, polys"""
    v = mh(body); bt = body_tris(); f0 = [[0] * len(p) for p in P]
    for _ in range(times): x, W, P, f0, _v = subdivide(x, W, P, f0, np.zeros((1, 2)))
    tri = am.fan(P)[0]; col = [(v, bt)] + [(p.x, p.tri) for p in under]
    for c in col: x = ac.push_out(x, *c, gap)
    y = ac.drape([dict(x=x, polys=P, pin=pin(x), grow=grow, **sim)], col, frames)[0] if frames else x
    for _ in range(final):
        y = ac.relax(y, tri, 1, fixed=pin(x) > .9)
        for c in col: y = ac.push_out(y, *c, gap)
    return y, W, P


def neckline(J, back=.045, front=-.035, y0=None):
    """A round neck: its height over the neck joint at the nape and at the front."""
    X = ab.rig().index; n = J[X["neck_01"]]
    def f(x): t = sm(n[1] + .06, n[1] - .09, x[:, 1]); return np.where((np.abs(x[:, 0]) < .13) & (x[:, 2] > n[2] - .14), x[:, 2] - (n[2] + back + (front - back) * t), -1)
    return f


def hoodie(body, J, under, head, col="#26282c", hood="down"):
    """A plain hooded sweater, draped over the trousers: hood, front pocket, two strings, ribbed cuffs and hem."""
    X = ab.rig().index; low = J[X["thigh_l"]][2] - .05; c = tuple(np.array(srgb(col)) / .5); look = dict(tex=grain(), col=c, rough=.95); neck = J[X["neck_01"]]; ha = np.array([J[X["hand_l"]], J[X["hand_r"]]])
    x, W, P, _ = shell(body, J, low, ease=(.024, .032, .014), flare=(-.004, -.004), rows=4, waves=(5, .0), smooth=16, sleeve=1.05, room=.018, high=neckline(J, .028, -.045)); wrist = lambda q: np.linalg.norm(q[:, None] - ha[None], axis=2).min(1)          # noqa: E731
    pin = lambda q: np.clip((neckline(J, .010, -.065)(q) > 0) + sm(.055, .035, wrist(q)) + sm(low + .05, low + .035, q[:, 2]) * (np.abs(q[:, 0]) < .3), 0, 1)     # noqa: E731
    y, W, P = dressed(x, W, P, J, body, under, grow=.05, frames=50, pin=pin, final=4, mass=.4, stiff=18, bend=5, dist=.006); F, vt = world_uv(y, P, J); out = [piece("hoodie", y, W, P, F, vt, **look)]
    # the front pocket: a flat bag with slanted openings
    top, bot = low + .235, low + .055; gz, gx = np.meshgrid(np.linspace(0, 1, 9), np.linspace(-1, 1, 19), indexing="ij"); wid = .155 - .055 * sm(.45, 1, gz); px = gx * wid; pz = bot + (top - bot) * gz; o = np.stack([px, np.full_like(px, -1.0), pz], -1).reshape(-1, 3)
    t = ab_ray(o, np.array([0, 1.0, 0]), y, out[0].tri); py = (-1 + t).reshape(gz.shape); edge = np.minimum(np.minimum(1 - np.abs(gx), gz * 1.2), (1 - gz) * 1.2); py = py - .0035 - .011 * sm(0, .30, edge); q, Q = grid(np.stack([px, py, pz], -1)); Q = [p[::-1] for p in Q]
    u = np.stack([px, pz], -1).reshape(-1, 2) / .35; pk = Piece("pocket", q, near_weights(q, out), am.fan(Q)[0], u[am.fan(Q)[0]], **look); pk = turn_out(pk, [0, -1, 0]); out += [pk]
    out += hood_up(J, head, out[0], look) if hood == "up" else hood_down(J, out[0], look, body)
    return out


def turn_out(p, d):
    if (p.normals() @ np.asarray(d, float)).mean() < 0: p.tri = p.tri[:, ::-1]; p.uv = p.uv[:, ::-1]
    return p


def ab_ray(o, d, x, tri):
    """First crossing of parallel rays o + t d with a surface (distance t; the median where a ray misses)."""
    a, b, c = x[tri[:, 0]], x[tri[:, 1]], x[tri[:, 2]]; e1, e2 = b - a, c - a; h = np.cross(np.broadcast_to(d, e2.shape), e2); det = (e1 * h).sum(1); det = np.where(np.abs(det) < 1e-14, 1e-14, det); out = np.full(len(o), np.nan)
    for i in range(0, len(o), 128):
        s = o[i:i + 128, None] - a[None]; u = (s * h).sum(2) / det; q = np.cross(s, e1[None]); v = (q @ d) / det; t = (q * e2).sum(2) / det; t = np.where((u >= -1e-6) & (v >= -1e-6) & (u + v <= 1 + 1e-6), t, np.inf).min(1); out[i:i + 128] = np.where(np.isfinite(t), t, np.nan)
    return np.where(np.isnan(out), np.nanmedian(out), out)


def curve(P, n):
    """Catmull-Rom through points (k, ..., 3) along the first axis -> n points."""
    P = np.asarray(P, float); k = len(P); t = np.linspace(0, k - 1, n); i = np.clip(t.astype(int), 0, k - 2); u = (t - i).reshape((-1,) + (1,) * (P.ndim - 1)); g = lambda j: P[np.clip(j, 0, k - 1)]     # noqa: E731
    a, b, c, d = g(i - 1), g(i), g(i + 1), g(i + 2); return .5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u ** 2 + (3 * b - 3 * c + d - a) * u ** 3)


def hood_down(J, top, look, body):
    """The hood lies on the back: a soft roll around the neck that hangs down behind."""
    X = ab.rig().index; n = J[X["neck_01"]]; ph = np.linspace(0, 2 * np.pi, 72, endpoint=False); back = (1 + np.cos(ph)) / 2; dirs = np.stack([np.sin(ph), np.cos(ph), 0 * ph], 1); C = np.array([0, n[1], 0]); ln = [l for l in open_loops(top.tri.tolist()) if top.x[l][:, 2].mean() > n[2] - .1 and abs(top.x[l][:, 0].mean()) < .05]
    loop = top.x[max(ln, key=len)]; a = np.arctan2(loop[:, 0], loop[:, 1] - n[1]); o = np.argsort(a); a, loop = a[o], loop[o]; f = lambda k: np.interp((ph + np.pi) % (2 * np.pi) - np.pi, np.concatenate([a - 2 * np.pi, a, a + 2 * np.pi]), np.tile(loop[:, k], 3))      # noqa: E731
    r = np.hypot(f(0), f(1) - n[1]); z = f(2); b2 = back ** 1.6; h = .016 + .034 * b2; d = .035 + .15 * back ** 3; w = .022 + .030 * b2; pt = lambda rr, zz: C + dirs * rr[:, None] + np.array([0, 0, 1.0]) * zz[:, None]           # noqa: E731
    G = curve([pt(r - .002, z - .012), pt(r - .001, z + h * .55), pt(r + .010, z + h), pt(r + .012 + w * .8, z + h * .55), pt(r + .016 + w, z - d * .35), pt(r + .012 + w * 1.1, z - d * .8), pt(r + .004 + w * .5, z - d), pt(r - .004, z - d * .82)], 26)
    x, Q = grid(G, True); W = near_weights(x, [top], 8); tri = am.fan(Q)[0]; x = ac.push_out(x, top.x, top.tri, .006, .12); v = mh(body); pin = np.zeros(len(x)); pin[:72 * 6] = 1; pin[-72 * 3:] = 1
    y = ac.drape([dict(x=x, polys=Q, pin=pin, grow=.05, mass=.35, stiff=14, bend=2.5, dist=.005)], [(top.x, top.tri)], 30)[0]; y = ac.relax(y, tri, 3); y = ac.push_out(y, top.x, top.tri, .004, .1)
    W = am.smooth_weights(near_weights(y, [top], 8), tri, 6); p = Piece("hood", y, W, tri, None, **look); u = np.stack([np.tile(ph * .12, 26), np.repeat(np.linspace(0, .3, 26), 72)], 1) / .35; p.uv = u[tri]
    c = y[tri].mean(1); nn = np.cross(y[tri[:, 1]] - y[tri[:, 0]], y[tri[:, 2]] - y[tri[:, 0]]); k = np.arange(len(tri)); mid = (k > len(k) * .3) & (k < len(k) * .6)
    if (nn[mid] * (c[mid] - C - [0, 0, n[2]])).sum() < 0: p.tri, p.uv = p.tri[:, ::-1], p.uv[:, ::-1]
    # two strings
    res = [p]
    for s in (1, -1):
        zz = np.linspace(n[2] - .045, n[2] - .20 - .015 * s, 14); xx = s * (.030 + .006 * np.linspace(0, 1, 14)); o = np.stack([xx, np.full(14, -1.0), zz], 1); t = ab_ray(o, np.array([0, 1.0, 0]), np.concatenate([top.x, y]), np.concatenate([top.tri, tri + len(top.x)])); path = np.stack([xx, -1 + t - .004, zz], 1); path[:, 1] = np.minimum(path[:, 1], (np.roll(path[:, 1], 1) + np.roll(path[:, 1], -1)) / 2 + .001)
        q, Q = tube(path, .0027); res.append(Piece("string", q, near_weights(q, [top]), am.fan(Q)[0], None, None, (.35, .35, .34), .8))
    return res


def hood_up(J, head, top, look):
    """The hood over the head, open in front; the face stays free."""
    el0 = lambda a, e: 1 - ((np.abs(a) / 62) ** 2.2 + (np.abs(e + 4) / 60) ** 2.2)                       # noqa: E731
    keep = lambda a, e: np.maximum(el0(a, e) * 60, -52 - e)                                              # noqa: E731
    X = ab.rig().index; n = J[X["neck_01"]]; pos = lambda x, a, e: (n[2] - .035 - .03 * sm(n[1], n[1] - .1, x[:, 1])) - x[:, 2]                          # noqa: E731
    room = lambda a, e: .012 + .022 * sm(20, 75, e) + .02 * sm(110, 170, np.abs(a)) * sm(-30, 20, e)     # noqa: E731
    x, P, az, el = around_head(J, list(head) + [top], .010, keep, pos, ease=room); tri = am.fan(P)[0]; W = head_weights(x, J, (.03, -.05), (-.05, -.10), [top]); W = am.smooth_weights(W, tri, 6)
    edge = np.concatenate([np.array(l) for l in open_loops(P)]); pin = np.zeros(len(x)); low = x[:, 2] < n[2] + .0; pin[edge] = .6; pin[(x[:, 2] < n[2] - .02)] = 1; pin[el > 62] = .5
    y = ac.drape([dict(x=x, polys=P, pin=pin, grow=.035, mass=.35, stiff=14, bend=2, dist=.004)], [(p.x, p.tri) for p in list(head) + [top]], 30)[0]; y = ac.relax(y, tri, 3)
    uv = np.stack([az / 360 * .75, el / 360 * .75], 1) / .35; p = Piece("hood", y, W, tri, uv[tri], **look); p = turn_out_from(p, head_center(J)); return [p, lining(p, .005)]


def turn_out_from(p, c):
    if ((p.x - c) * p.normals()).sum(1).mean() < 0: p.tri = p.tri[:, ::-1]; p.uv = p.uv[:, ::-1]
    return p


def robe(body, J, under=(), col="#0c0c0e", hem=None, ease=(.022, .035, .045), flare=(.07, .06), waves=(9, .014), grow=.05, frames=60, name="robe", side=.13, **sim):
    """A long robe (thobe, abaya, dress) from the neck to the hem."""
    X = ab.rig().index; hem = J[X["foot_l"]][2] + .02 if hem is None else hem; x, W, P, _ = shell(body, J, hem, ease=ease, flare=flare, waves=waves, smooth=18, skirt_side=side); neck = J[X["neck_01"]]; ha = np.array([J[X["hand_l"]], J[X["hand_r"]]])
    pin = lambda q: np.clip(sm(neck[2] - .055, neck[2] - .035, q[:, 2]) * (np.abs(q[:, 0]) < .1), 0, 1)                      # noqa: E731
    y, W, P = dressed(x, W, P, J, body, under, grow=grow, frames=frames, pin=pin, **{**dict(mass=.3, stiff=12, bend=.12, dist=.005), **sim})
    F, vt = world_uv(y, P, J); return [piece(name, y, W, P, F, vt, tex=grain(), col=tuple(np.array(srgb(col)) / .5), rough=.92)]
