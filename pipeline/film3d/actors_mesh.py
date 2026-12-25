"""Pieces of an actor (skin, clothes, hair) and how they become one npz file; textures."""
import functools
import json
from pathlib import Path

import numpy as np
from PIL import Image

import actors_body as ab
from actors_base import LIB, Mhclo, qmat
from actors_body import mh, rig, unit


class Piece:
    """x (n,3) in the modelled pose; W (n,65); tri (m,3); uv (m,3,2) of every corner; look = the part's entry in the npz."""

    def __init__(self, name, x, W, tri, uv=None, tex=None, col=(1, 1, 1), rough=.8, kind="cloth", cutout=False, nrm=None):
        self.name, self.x, self.W, self.tri = name, np.asarray(x, float), np.asarray(W, float), np.asarray(tri, int)
        self.uv = np.zeros((len(self.tri), 3, 2)) if uv is None else np.asarray(uv, float); self.tex, self.col, self.rough, self.kind, self.cutout = tex, col, rough, kind, cutout; self.nrm = nrm

    def normals(self):
        if self.nrm is not None: return self.nrm
        return vnormals(self.x, self.tri)

    def keep(self, mask):
        """Only the triangles in mask, unused vertices dropped."""
        n = self.normals(); t = self.tri[mask]; u, i = np.unique(t, return_inverse=True); q = Piece(self.name, self.x[u], self.W[u], i.reshape(-1, 3), self.uv[mask], self.tex, self.col, self.rough, self.kind, self.cutout, n[u]); return q

    def but(self, **k):
        for a, b in k.items(): setattr(self, a, b)
        return self


def vnormals(x, tri):
    f = np.cross(x[tri[:, 1]] - x[tri[:, 0]], x[tri[:, 2]] - x[tri[:, 0]]); n = np.zeros_like(x)
    a = np.linalg.norm(f, axis=1, keepdims=True); e = [unit(x[tri[:, (k + 1) % 3]] - x[tri[:, k]]) for k in range(3)]; fu = f / np.maximum(1e-15, a)
    for k in range(3): np.add.at(n, tri[:, k], fu * np.arccos(np.clip(-(e[k] * e[k - 1]).sum(1), -1, 1))[:, None])
    return unit(n)


def fan(f, ft=None):
    """Polygons -> triangles (and the texture corners)."""
    t, u = [], []
    for k, p in enumerate(f):
        for i in range(1, len(p) - 1):
            t.append((p[0], p[i], p[i + 1]))
            if ft is not None: q = ft[k]; u.append((q[0], q[i], q[i + 1]))
    return np.array(t, int).reshape(-1, 3), (np.array(u, int).reshape(-1, 3) if ft is not None else None)


@functools.lru_cache(64)
def clo(path): return Mhclo(path)


def garment(path, body, name=None, **look):
    """A MakeHuman piece fitted to a shaped body (MakeHuman axes)."""
    c = clo(str(path)); x = mh(c.fit(body)); w = np.clip(c.w, 0, None); w = w / np.maximum(1e-9, w.sum(1, keepdims=True)); bw = ab.weights()
    W = (bw[c.i] * w[..., None]).sum(1); tri, tt = fan(c.obj.f, c.obj.ft); uv = c.obj.vt[np.clip(tt, 0, len(c.obj.vt) - 1)]
    return Piece(name or Path(path).stem, x, W, tri, uv, **look), c.delete


def components(tri, n):
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components
    e = np.concatenate([tri[:, [0, 1]], tri[:, [1, 2]]]); return connected_components(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (n, n)), directed=False)[1]


def adjacency(tri, n):
    from scipy.sparse import coo_matrix
    e = np.concatenate([tri[:, [0, 1]], tri[:, [1, 2]], tri[:, [2, 0]]]); e = np.concatenate([e, e[:, ::-1]]); a = coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (n, n)).tocsr(); a.data[:] = 1; return a


def smooth_weights(W, tri, times=2, k=.5):
    a = adjacency(tri, len(W)); d = np.maximum(1, np.asarray(a.sum(1)).ravel())[:, None]
    for _ in range(times): W = W * (1 - k) + k * (a @ W) / d
    return W


def save(name, pieces, joints, leg_extra=None, ground=None, scale=1.0, texsize=1024):
    """Writes data/actors3d/lib/<name>.npz. joints = (J, Q, P) of actors_body.align."""
    J, Q, P = joints; R = rig(); V, N, U, JJ, WW, I, parts = [], [], [], [], [], [], []; nv = nt = 0
    A = np.swapaxes(qmat(Q), 1, 2); lo = min(p.x[:, 2].min() for p in pieces) if ground is None else ground
    for p in pieces:
        nrm = p.normals(); key = np.concatenate([p.tri.reshape(-1, 1), np.round(p.uv.reshape(-1, 2) * 16384).astype(int)], 1); u, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); inv = np.asarray(inv).reshape(-1)
        i = u[:, 0]; w = p.W[i]; o = np.argsort(-w, 1)[:, :4]; ww = np.take_along_axis(w, o, 1); ww[ww < .004] = 0; ww /= ww.sum(1, keepdims=True); w4 = np.zeros_like(w); np.put_along_axis(w4, o, ww, 1)
        x = ab.to_rest(p.x[i], w4, J, Q, P); M = np.einsum("nb,bij->nij", w4, A); n = unit(np.linalg.solve(M, nrm[i][..., None])[..., 0])
        V.append(x); N.append(n); U.append(p.uv.reshape(-1, 2)[first]); JJ.append(o); WW.append(ww); I.append(inv.reshape(-1, 3) + nv)
        parts.append({"name": p.name, "first": nt, "count": len(p.tri), "tex": p.tex, "col": [round(float(c), 5) for c in p.col], "rough": p.rough, "kind": p.kind, "cutout": bool(p.cutout)}); nv += len(x); nt += len(p.tri)
    V = np.concatenate(V); rest = np.tile(np.eye(4), (len(R.names), 1, 1)); c = ab.common_rest(); from actors_base import qmul
    rest[:, :3, :3] = qmat(qmul(c, R.q)); rest[:, :3, 3] = P; dz = np.array([0, 0, -lo]); V = V + dz; rest[:, :3, 3] += dz; V *= scale; rest[:, :3, 3] *= scale
    # the soles of the rest pose stand on the floor
    foot = np.isin(np.argmax(np.concatenate(WW), 1), [0, 1, 2, 3]) & (V[:, 2] < .1); g = V[foot, 2].min() if foot.any() else 0; V[:, 2] -= g; rest[:, 2, 3] -= g
    a = dict(pos=V.astype("f4"), nrm=np.concatenate(N).astype("f4"), uv=np.concatenate(U).astype("f4"), joints=np.concatenate(JJ).astype("u1"), weights=np.concatenate(WW).astype("f4"), idx=np.concatenate(I).astype("u4"),
             parts=np.array(json.dumps(parts)), bones=np.array(json.dumps(R.names)), parents=R.parents.astype("i4"), rest=rest.astype("f4"), height=np.float32(V[:, 2].max()))
    LIB.mkdir(parents=True, exist_ok=True); np.savez_compressed(LIB / f"{name}.npz", **a); return nv, nt, float(V[:, 2].max())


# ------------------------------------------------------------------ textures: a neutral picture of the folds and seams; the colour is `col` of the part
def srgb(r, g=None, b=None):
    """'#rrggbb' or 0..255 -> linear."""
    if isinstance(r, str): r, g, b = (int(r[i:i + 2], 16) for i in (1, 3, 5))
    c = np.array([r, g, b], float) / 255; return tuple(np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4))


def bake(src, out, ao=None, normal=None, size=1024, neutral=None, keep=0.0, gain=1.0, relief=.35, alpha=False, quality=90):
    """diffuse x ambient occlusion x light on the relief of the normal map -> one picture. neutral: list of (mask or None, target) -> grey pictures whose colour comes from the part."""
    f = LIB / out; im = Image.open(src).convert("RGBA").resize((size, size), Image.LANCZOS); a = np.asarray(im, float) / 255; rgb = a[..., :3] ** 2.2
    if ao: rgb *= (np.asarray(Image.open(ao).convert("L").resize((size, size), Image.LANCZOS), float) / 255)[..., None] ** 1.0
    if normal:
        n = np.asarray(Image.open(normal).convert("RGB").resize((size, size), Image.LANCZOS), float) / 127.5 - 1; from scipy.ndimage import gaussian_filter as gf
        dx, dy = n[..., 0], n[..., 1]; h = (np.gradient(dx, axis=1) - np.gradient(dy, axis=0)); cav = -sum(gf(h, s) * s for s in (.7, 1.6, 3.5)); cav /= max(1e-6, np.percentile(np.abs(cav), 97)); rgb *= np.exp(np.clip(cav, -1.6, 1.0) * relief)[..., None]
    if neutral:
        lum = rgb @ [.2126, .7152, .0722]; res = rgb.copy()
        for mask, level in neutral:
            m = (a[..., 3] > .5 if alpha else np.ones(lum.shape, bool)) if mask is None else mask; g = np.exp(np.log(np.maximum(lum[m], 1e-4)).mean()); k = np.clip((lum / g) ** gain * level, 0, 1); res = np.where(m[..., None], k[..., None] * (1 - keep) + keep * rgb, res)
        rgb = res
    o = np.clip(rgb, 0, 1) ** (1 / 2.2) * 255; f.parent.mkdir(parents=True, exist_ok=True)
    if alpha: Image.fromarray(np.dstack([o, a[..., 3] * 255]).astype("u1"), "RGBA").save(f)
    else: Image.fromarray(o.astype("u1"), "RGB").save(f, quality=quality)
    return out
