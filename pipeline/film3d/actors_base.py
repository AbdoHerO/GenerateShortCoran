"""Shared ground of the actors tool: turns (quaternions), a reader of .glb with meshopt compression, the readers of the MakeHuman files, and the
one skeleton of all people (mesh2motion's human, 65 bones). numpy and scipy only. Everything here is z up, facing -y, metres; his left is +x."""
import gzip
import json
import struct
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / "data" / "actors3d"
SRC, DL, ANIM, LIB = DATA / "src", DATA / "_dl", DATA / "anim", DATA / "lib"
MH = SRC / "makehuman_system_assets"
YUP = np.array([[1, 0, 0], [0, 0, -1], [0, 1, 0]], float)            # glTF and MakeHuman (y up, facing +z) -> ours


# ------------------------------------------------------------------ turns: quaternions x, y, z, w
def qmul(a, b):
    ax, ay, az, aw = np.moveaxis(np.asarray(a, float), -1, 0); bx, by, bz, bw = np.moveaxis(np.asarray(b, float), -1, 0)
    return np.stack([aw * bx + ax * bw + ay * bz - az * by, aw * by - ax * bz + ay * bw + az * bx,
                     aw * bz + ax * by - ay * bx + az * bw, aw * bw - ax * bx - ay * by - az * bz], -1)


def qinv(q):
    return np.asarray(q, float) * np.array([-1, -1, -1, 1.0])


def qnorm(q):
    return q / np.maximum(1e-12, np.linalg.norm(q, axis=-1, keepdims=True))


def qrot(q, v):
    q, v = np.asarray(q, float), np.asarray(v, float); u = q[..., :3]; w = q[..., 3:]
    t = 2 * np.cross(np.broadcast_to(u, np.broadcast_shapes(u.shape, v.shape)), v); return v + w * t + np.cross(np.broadcast_to(u, t.shape), t)


def qmat(q):
    x, y, z, w = np.moveaxis(qnorm(np.asarray(q, float)), -1, 0)
    return np.stack([np.stack([1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)], -1),
                     np.stack([2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)], -1),
                     np.stack([2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)], -1)], -2)


def matq(m):
    from scipy.spatial.transform import Rotation
    m = np.asarray(m, float); return Rotation.from_matrix(m.reshape(-1, 3, 3)).as_quat().reshape(m.shape[:-2] + (4,))


def axq(axis, deg):
    a = np.asarray(axis, float); a = a / np.linalg.norm(a); h = np.radians(np.asarray(deg, float)) / 2
    return np.concatenate([a * np.sin(h)[..., None], np.cos(h)[..., None]], -1)


def q_between(a, b):
    """The shortest turn that brings direction a to direction b."""
    a, b = (np.asarray(v, float) / np.maximum(1e-12, np.linalg.norm(v, axis=-1, keepdims=True)) for v in (a, b))
    w = 1 + (a * b).sum(-1, keepdims=True); return qnorm(np.concatenate([np.cross(a, b), np.maximum(w, 1e-9)], -1))


def slerp(a, b, t):
    d = (a * b).sum(-1, keepdims=True); b = np.where(d < 0, -b, b); d = np.clip(np.abs(d), 0, 1); th = np.arccos(d); s = np.sin(th); t = np.asarray(t, float)
    t = t.reshape(t.shape + (1,) * (np.ndim(a) - t.ndim)) if t.ndim else t
    with np.errstate(divide="ignore", invalid="ignore"):
        k0 = np.where(s > 1e-6, np.sin((1 - t) * th) / s, 1 - t); k1 = np.where(s > 1e-6, np.sin(t * th) / s, t)
    return qnorm(k0 * a + k1 * b)


# ------------------------------------------------------------------ glb with EXT_meshopt_compression
def _meshopt_attributes(src, count, stride):
    """The vertex codec, version 0, of meshoptimizer (public format of the glTF extension)."""
    if src[0] != 0xA0: raise ValueError(f"meshopt header {src[0]:#x}")
    out = np.zeros((count, stride), np.uint8); last = np.frombuffer(src[len(src) - stride:], np.uint8).copy(); p = 1
    size = min((8192 // stride) & ~15, 256); done = 0
    while done < count:
        n = min(size, count - done); na = (n + 15) & ~15
        for k in range(stride):
            head = src[p:p + (na // 16 + 3) // 4]; p += (na // 16 + 3) // 4; d = np.zeros(na, np.uint8)
            for g in range(na // 16):
                bits = (head[g // 4] >> (g % 4 * 2)) & 3
                if bits == 0: continue
                if bits == 3: d[g * 16:g * 16 + 16] = np.frombuffer(src[p:p + 16], np.uint8); p += 16; continue
                b = 2 if bits == 1 else 4; m = (1 << b) - 1; per = 8 // b; body = src[p:p + 16 // per]; p += 16 // per
                for i in range(16):
                    v = (body[i // per] >> (8 - b - i % per * b)) & m
                    if v == m: v = src[p]; p += 1
                    d[g * 16 + i] = v
            z = d[:n].astype(np.int32); z = (z >> 1) ^ -(z & 1)
            col = (np.cumsum(z) + int(last[k])) & 255; out[done:done + n, k] = col; last[k] = col[-1]
        done += n
    return out


def _views(j, blob):
    res = []
    for v in j["bufferViews"]:
        x = v.get("extensions", {}).get("EXT_meshopt_compression")
        if not x: o = v.get("byteOffset", 0); res.append(blob[o:o + v["byteLength"]]); continue
        if x["mode"] != "ATTRIBUTES": raise ValueError("meshopt mode " + x["mode"])
        o = x.get("byteOffset", 0); a = _meshopt_attributes(blob[o:o + x["byteLength"]], x["count"], x["byteStride"]); f = x.get("filter", "NONE")
        if f == "EXPONENTIAL":
            i = a.reshape(x["count"], -1).copy().view(np.int32); e = i >> 24; m = (i << 8) >> 8; a = np.ldexp(m.astype(np.float32), e).astype(np.float32)
        elif f == "QUATERNION":
            i = a.copy().view(np.int16).reshape(-1, 4).astype(int); s = 1 / np.sqrt(2) / (i[:, 3] | 3); q = i[:, :3] * s[:, None]
            w = np.sqrt(np.maximum(0, 1 - (q * q).sum(1))); order = np.array([[1, 2, 3, 0], [2, 3, 0, 1], [3, 0, 1, 2], [0, 1, 2, 3]])[i[:, 3] & 3]
            r = np.zeros((len(i), 4)); np.put_along_axis(r, order, np.concatenate([q, w[:, None]], 1), 1); a = np.round(r * 32767).astype(np.int16)
        elif f != "NONE": raise ValueError("meshopt filter " + f)
        res.append(a.tobytes())
    return res


def read_glb(path):
    b = Path(path).read_bytes(); n = struct.unpack("<I", b[12:16])[0]; j = json.loads(b[20:20 + n]); views = _views(j, b[28 + n:])
    T = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}
    C = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4, "MAT4": 16}

    def acc(i):
        a = j["accessors"][i]; t = np.dtype(T[a["componentType"]]); c = C[a["type"]]; v = views[a["bufferView"]]; o = a.get("byteOffset", 0)
        bv = j["bufferViews"][a["bufferView"]]; st = bv.get("byteStride") or bv.get("extensions", {}).get("EXT_meshopt_compression", {}).get("byteStride") or t.itemsize * c
        if bv.get("extensions") and st == 4 and c * t.itemsize < 4: st = 4
        r = np.stack([np.frombuffer(v, t, c, o + st * k) for k in range(a["count"])]) if st != t.itemsize * c else np.frombuffer(v, t, c * a["count"], o).reshape(-1, c)
        if a.get("normalized"): r = np.maximum(r.astype(np.float64) / np.iinfo(t).max, -1)
        return r
    return j, acc, views


class Rig:
    """The skeleton of a glb: names (parents first), parents, lengths and rest turns, already z up."""

    def __init__(self, path, first=()):
        j, acc, _ = read_glb(path); skin = j["skins"][0]; nodes = j["nodes"]; up = {c: i for i, n in enumerate(nodes) for c in n.get("children", [])}
        joints = set(skin["joints"]); order = []

        def walk(i):
            if i in joints: order.append(i)
            for c in nodes[i].get("children", []): walk(c)
        for r in [i for i in range(len(nodes)) if i not in up]: walk(r)
        self.node = order; self.names = [nodes[i]["name"] for i in order]; at = {n: k for k, n in enumerate(order)}
        self.parents = np.array([at.get(up.get(i), -1) for i in order], np.int32); self.index = {n: k for k, n in enumerate(self.names)}
        self.j = j; self.skin_order = [at[i] for i in skin["joints"]]
        self.lt = np.array([nodes[i].get("translation", [0, 0, 0]) for i in order], float); self.lq = np.array([nodes[i].get("rotation", [0, 0, 0, 1]) for i in order], float)
        self.ls = np.array([nodes[i].get("scale", [1, 1, 1]) for i in order], float)
        self.up = matq(YUP); self.q, self.p = self.globals(self.lt[None], self.lq[None]); self.q, self.p = self.q[0], self.p[0]

    def globals(self, lt, lq):
        """Local (F, B, 3), (F, B, 4) as the glb has them -> global turns and places, z up. (The rigs have no scale.)"""
        F, B = lt.shape[:2]; q = np.zeros((F, B, 4)); p = np.zeros((F, B, 3))
        for b in range(B):
            a = self.parents[b]
            if a < 0: q[:, b] = qmul(self.up, lq[:, b]); p[:, b] = qrot(self.up, lt[:, b])
            else: q[:, b] = qmul(q[:, a], lq[:, b]); p[:, b] = p[:, a] + qrot(q[:, a], lt[:, b])
        return qnorm(q), p

    def clip(self, path, fps=24.0):
        """One movement file -> (global turns, global places, seconds) at a steady rate."""
        j, acc, _ = read_glb(path); an = j["animations"][0]; name = [n.get("name") for n in j["nodes"]]; tmax = 0; tr = []
        for c in an["channels"]:
            s = an["samplers"][c["sampler"]]; t = acc(s["input"])[:, 0].astype(float); v = acc(s["output"]).astype(float); tmax = max(tmax, t[-1])
            if name[c["target"]["node"]] in self.index: tr.append((self.index[name[c["target"]["node"]]], c["target"]["path"], t, v, s.get("interpolation", "LINEAR")))
        F = max(1, int(round(tmax * fps)) + 1); T = np.arange(F) / fps; lt = np.repeat(self.lt[None], F, 0); lq = np.repeat(self.lq[None], F, 0)
        for b, what, t, v, how in tr:
            i = np.clip(np.searchsorted(t, T, "right") - 1, 0, max(0, len(t) - 2)); k = np.minimum(i + 1, len(t) - 1); u = np.clip((T - t[i]) / np.maximum(1e-9, t[k] - t[i]), 0, 1)
            if how == "STEP": u = (T >= t[k]).astype(float)
            if what == "rotation": lq[:, b] = slerp(qnorm(v[i]), qnorm(v[k]), u)
            elif what == "translation": lt[:, b] = v[i] * (1 - u[:, None]) + v[k] * u[:, None]
        q, p = self.globals(lt, lq); return q, p, tmax


# ------------------------------------------------------------------ MakeHuman: base mesh, targets, clothes
class Obj:
    """A wavefront file with quads kept: v (N,3), vt, faces = lists of (v, vt), group of every face."""

    def __init__(self, path):
        v, vt, f, ft, g, cur = [], [], [], [], [], ""
        for line in open(path, encoding="utf-8", errors="replace"):
            s = line.split()
            if not s: continue
            if s[0] == "v": v.append([float(x) for x in s[1:4]])
            elif s[0] == "vt": vt.append([float(x) for x in s[1:3]])
            elif s[0] == "g": cur = s[1] if len(s) > 1 else ""
            elif s[0] == "f":
                w = [x.split("/") for x in s[1:]]; f.append([int(x[0]) - 1 for x in w]); ft.append([int(x[1]) - 1 if len(x) > 1 and x[1] else -1 for x in w]); g.append(cur)
        self.v = np.array(v, float); self.vt = np.array(vt, float) if vt else np.zeros((1, 2)); self.f, self.ft, self.g = f, ft, g


def target(path):
    """Offsets of a .target(.gz) in MakeHuman's own axes and decimetres: (indices, offsets)."""
    o = gzip.open if str(path).endswith(".gz") else open; i, d = [], []
    with o(path, "rt") as f:
        for line in f:
            s = line.split()
            if len(s) == 4 and s[0][0] != "#": i.append(int(s[0])); d.append([float(x) for x in s[1:]])
    return np.array(i, int), np.array(d, float).reshape(-1, 3)


class Mhclo:
    """A piece of clothing or hair: bound to three vertices of the base mesh each."""

    def __init__(self, path):
        self.path = Path(path); self.scale = {}; self.delete = set(); self.author = ""; self.licence = ""; rows = []; mode = None; obj = None
        for line in open(path, encoding="utf-8", errors="replace"):
            s = line.split()
            if not s: continue
            if s[0] == "#":
                t = line[1:].strip()
                if t.lower().startswith("author"): self.author = t.split(":", 1)[-1].strip()
                if t.lower().startswith("license") or t.lower().startswith("licence"): self.licence = t.split(":", 1)[-1].strip()
                continue
            if s[0] in ("x_scale", "y_scale", "z_scale"): self.scale[s[0][0]] = (int(s[1]), int(s[2]), float(s[3]))
            elif s[0] == "obj_file": obj = " ".join(s[1:])
            elif s[0] == "verts": mode = "v"
            elif s[0] == "delete_verts": mode = "d"
            elif mode == "v" and (s[0].isdigit()): rows.append([float(x) for x in s] if len(s) >= 9 else [int(s[0])] * 3 + [1, 0, 0, 0, 0, 0])
            elif mode == "d" and s[0].isdigit():
                it = iter(range(len(s))); k = 0
                while k < len(s):
                    if k + 2 < len(s) and s[k + 1] == "-": self.delete |= set(range(int(s[k]), int(s[k + 2]) + 1)); k += 3
                    else: self.delete.add(int(s[k])); k += 1
        r = np.array([x[:9] for x in rows], float); self.i = r[:, :3].astype(int); self.w = r[:, 3:6]; self.d = r[:, 6:9]; self.obj = Obj(self.path.parent / obj)

    def fit(self, base):
        """base: the shaped base mesh (all vertices) in MakeHuman axes -> the places of the clothing's vertices, same axes."""
        s = np.ones(3)
        for k, ax in enumerate("xyz"):
            if ax in self.scale: a, b, d = self.scale[ax]; s[k] = abs(base[a, k] - base[b, k]) / d
        return (base[self.i] * self.w[..., None]).sum(1) + self.d * s
