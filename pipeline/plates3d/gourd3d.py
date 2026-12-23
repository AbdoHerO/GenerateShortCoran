"""Yunus, Part 5: the gourd plant over him in the empty land (37:146; Al-Muyassar: a plant of gourd that shades him; As-Sa'di: broad cool shade).
Ground, light and cameras: bare_noon.py / bare3d.py. Big soft lobed leaves (30-45 cm) on long hollow stalks, thick green ribbed stems that leave the sand at
one crown and arch over his place; a few runners on the ground. No fruit (nothing to count), no flower, no fly, no animal, no glow; it simply stands there.
Layers: back, pa / pb / pc = the stems with their leaves, near, middle, far (each sways a little on its own round CROWN). A light stands in front of them all.
Frame of the plant: a = right in the picture, b = away from the lens, metres from HIM.
"""
import math

import bpy
import numpy as np

import bare3d
import bare_noon
import lib3d
from bare3d import GRID, HIM, SEA, ground  # noqa: F401
from bare_noon import MARKS, SHOTS  # noqa: F401
from lib3d import attr, mixc, nodes, ramp

lib3d.SAMPLES = 40
F = np.array([-.80, .60]); R = np.array([.60, .80])                            # forward and right of the lens on the ground
CROWN = (-1.10, .42)
rng = np.random.default_rng(146)


def place(p):
    p = np.asarray(p, float); x = HIM[0] + p[..., 0] * R[0] + p[..., 1] * F[0]; y = HIM[1] + p[..., 0] * R[1] + p[..., 1] * F[1]; return np.stack([x, y, ground(x, y) * 0 + float(ground(*HIM)) + p[..., 2]], -1)


# stems: points (a, b, height), radius at the foot, layer
C = (*CROWN, -.05)
STEMS = [
    ([C, (-1.26, .40, .70), (-1.18, .34, 1.45), (-.80, .28, 2.10), (-.20, .20, 2.46), (.45, .12, 2.46), (1.02, .06, 2.16), (1.38, .02, 1.66), (1.52, .02, 1.18)], .034, "pb"),
    ([C, (-1.04, .72, .85), (-.74, .92, 1.75), (-.20, .98, 2.35), (.45, .90, 2.58), (1.05, .78, 2.34), (1.46, .66, 1.80), (1.62, .60, 1.20)], .032, "pc"),
    ([C, (-1.36, .02, .75), (-1.32, -.32, 1.55), (-.92, -.52, 2.16), (-.32, -.58, 2.44), (.30, -.54, 2.42), (.82, -.46, 2.16), (1.12, -.40, 1.86)], .030, "pa"),
    ([C, (-1.62, .40, .70), (-1.98, .34, 1.24), (-2.26, .22, 1.42), (-2.52, .10, 1.24), (-2.66, .02, .82), (-2.74, -.04, .42)], .026, "pc"),
    ([C, (-1.54, .10, .13), (-2.05, -.18, .09), (-2.60, -.26, .11), (-3.10, -.14, .07)], .020, "pa"),
    ([C, (-.62, 1.02, .16), (.10, 1.46, .10), (.95, 1.58, .13), (1.70, 1.42, .08)], .020, "pc"),
]


def spline(P, n):
    P = np.asarray(P, float); Q = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]]); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; s = np.linspace(0, d[-1], n); out = []
    for v in s:
        i = min(max(np.searchsorted(d, v, side="right") - 1, 0), len(P) - 2); t = (v - d[i]) / (d[i + 1] - d[i]); p0, p1, p2, p3 = Q[i:i + 4]
        out.append(.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t ** 3))
    return np.array(out), d[-1]


def tube(P, r, n=10, ribs=5, twist=9.0):
    """Rings along a line: a ribbed soft stem. Returns vertices and quads."""
    T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; u = np.cross(T, (0, .2, 1.0)); u /= np.linalg.norm(u, axis=1)[:, None] + 1e-9; w = np.cross(T, u); a = np.linspace(0, 2 * math.pi, n, endpoint=False)
    s = np.linspace(0, 1, len(P))[:, None]; q = np.asarray(r)[:, None] * (1 + .10 * np.cos(ribs * a[None] + twist * s)); V = P[:, None] + q[..., None] * (np.cos(a)[None, :, None] * u[:, None] + np.sin(a)[None, :, None] * w[:, None])
    m = len(P); i = np.arange(m * n).reshape(m, n); j = np.roll(i, -1, 1); return V.reshape(-1, 3), np.stack([i[:-1], j[:-1], j[1:], i[1:]], -1).reshape(-1, 4)


NR, NA = 11, 60
_a = np.linspace(-math.pi, math.pi, NA, endpoint=False); _r = np.linspace(0, 1, NR) ** .85


def leaf(size, seed):
    """One leaf in its own frame: stalk at the origin, tip along +x, the upper face +z. A broad heart with five soft lobes, veins sunk in, edges wavy."""
    g = np.random.default_rng(seed); k = [0, 1.12, -1.12, 2.12, -2.12]; A, Q = np.meshgrid(_a, _r); lob = sum(np.exp(-((np.angle(np.exp(1j * (A - c))) / (.52 if c == 0 else .46)) ** 2)) * h for c, h in zip(k, (1.0, .92, .92, .78, .78)))
    notch = np.exp(-((math.pi - np.abs(A)) / .34) ** 2); E = (.58 + .40 * np.clip(lob, 0, 1)) * (1 - .72 * notch) * (1 + .025 * np.sin(17 * A + g.uniform(0, 6)) * np.clip(1 - notch, 0, 1)); rr = Q * E; x, y = rr * np.cos(A), rr * np.sin(A)
    vein = np.zeros_like(x)
    for c in k:
        al, ac = x * math.cos(c) + y * math.sin(c), -x * math.sin(c) + y * math.cos(c); vein = np.maximum(vein, np.exp(-(ac / (.030 * (1.15 - np.clip(al, 0, 1)))) ** 2) * (al > -.02)); side = np.abs(((al - 1.1 * np.abs(ac)) * 5.5) % 1 - .5); vein = np.maximum(vein, .42 * np.exp(-((side - .5) / .10) ** 2) * (al > .1) * (np.abs(ac) < .34) * (np.abs(ac) > .02))
    z = .17 * rr * (1 - rr) - .22 * g.uniform(.5, 1.5) * np.clip(x, 0, 1) ** 2 - .10 * np.abs(y) ** 1.6 - .028 * vein * np.clip(rr * 4, 0, 1) + .050 * Q ** 3 * np.sin(5 * A + g.uniform(0, 6)) + .018 * np.sin(9 * x + g.uniform(0, 6)) * np.sin(8 * y)
    V = np.stack([(x + .06) * size, y * size, z * size], -1); i = np.arange(NR * NA).reshape(NR, NA); j = np.roll(i, -1, 1); return V.reshape(-1, 3), np.stack([i[:-1], j[:-1], j[1:], i[1:]], -1).reshape(-1, 4), vein.ravel()


def green(name, stem):
    m = bpy.data.materials.new(name); N, L = nodes(m); b = N["Principled BSDF"]; b.inputs["Roughness"].default_value = .62; co = N.new("ShaderNodeTexCoord").outputs["Object"]
    no = N.new("ShaderNodeTexNoise"); no.inputs["Scale"].default_value = 7; no.inputs["Detail"].default_value = 5; L.new(co, no.inputs[0])
    if stem:
        L.new(ramp(N, L, no.outputs[0], [(.3, (.085, .125, .030)), (.7, (.17, .21, .062))]), b.inputs["Base Color"]); return m
    tone = attr(N, "tone"); base = ramp(N, L, tone, [(0, (.050, .078, .022)), (.55, (.098, .128, .036)), (1, (.165, .182, .058))]); col = mixc(N, L, 1.0, base, ramp(N, L, no.outputs[0], [(.32, (.74, .78, .70)), (.68, (1.18, 1.14, 1.08))]), "MULTIPLY")
    col = mixc(N, L, attr(N, "vein"), col, (.27, .31, .125, 1)); L.new(col, b.inputs["Base Color"]); t = N.new("ShaderNodeBsdfTranslucent"); k = N.new("ShaderNodeVectorMath"); k.operation = "MULTIPLY"; L.new(col, k.inputs[0]); k.inputs[1].default_value = (1.45, 1.55, .80); L.new(k.outputs[0], t.inputs[0])
    fi = N.new("ShaderNodeTexNoise"); fi.inputs["Scale"].default_value = 60; L.new(co, fi.inputs[0]); bp = N.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = .35; bp.inputs["Distance"].default_value = .004; L.new(fi.outputs[0], bp.inputs["Height"]); L.new(bp.outputs[0], b.inputs["Normal"])
    x = N.new("ShaderNodeMixShader"); x.inputs[0].default_value = .34; L.new(b.outputs[0], x.inputs[1]); L.new(t.outputs[0], x.inputs[2]); L.new(x.outputs[0], N["Material Output"].inputs[0]); return m


def mesh(name, V, Q, mat, attrs=None):
    me = bpy.data.meshes.new(name); me.from_pydata(np.asarray(V, float).tolist(), [], np.asarray(Q).tolist()); me.polygons.foreach_set("use_smooth", np.ones(len(Q), bool))
    for k, a in (attrs or {}).items():
        me.attributes.new(k, "FLOAT", "POINT").data.foreach_set("value", np.asarray(a, np.float32))
    me.materials.append(mat); o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); return o


def plant(s):
    ms, ml = green("stem", True), green("leaf", False); G = {}

    def put(layer, kind, V, Q, **at):
        g = G.setdefault((layer, kind), dict(V=[], Q=[], n=0, at={})); g["V"].append(V); g["Q"].append(Q + g["n"]); g["n"] += len(V)
        for k, v in at.items():
            g["at"].setdefault(k, []).append(np.broadcast_to(v, len(V)))
    n = 0
    for si, (pts, r0, layer) in enumerate(STEMS):
        P, ln = spline(pts, 90); low = max(p[2] for p in pts) < .3; u = np.linspace(0, 1, 90); wob = .018 * np.stack([np.sin(u * 23 + si), np.sin(u * 19 + 2 * si), np.sin(u * 27 + 3 * si)], -1) * np.clip(u * 6, 0, 1)[:, None]; W = place(P + wob); V, Q = tube(W, r0 * (1 - .68 * u)); put(layer, "stem", V, Q)
        step = .165 if not low else .23; k = int(ln / step); side = 1
        for i in range(k):
            t = (.36 + i * step) / ln
            if t > .985:
                break
            side = -side; j = t * 89; i0 = int(j); o = W[i0] + (W[min(i0 + 1, 89)] - W[i0]) * (j - i0); T = W[min(i0 + 2, 89)] - W[max(i0 - 2, 0)]; T /= np.linalg.norm(T); up = np.array([0, 0, 1.0]); sd = np.cross(T, up); sd /= np.linalg.norm(sd) + 1e-6
            height = o[2] - W[0][2]; size = rng.uniform(.38, .56) * (1 - .32 * t) * (.62 if low else 1) * (.80 if t * ln < .7 else 1); reach = rng.uniform(.20, .36) * (.7 if low else 1); d = sd * side * rng.uniform(.65, 1) + up * (rng.uniform(.35, .8) if not low else 1.0) + T * rng.uniform(-.2, .55); d /= np.linalg.norm(d)
            tip = o + d * reach; mid = o + d * reach * .55 + up * .03; S, _ = spline([o, mid, tip], 9); V, Q = tube(S, np.linspace(.0085, .0055, 9), 6, 3); put(layer, "stem", V, Q)
            # the blade: its face to the sky, leaning outward, the tip hanging
            fwd = d * (1, 1, 0) + sd * side * .35 + rng.normal(0, .28, 3) * (1, 1, 0); fwd /= np.linalg.norm(fwd); droop = rng.uniform(.10, .55) if not low else rng.uniform(-.1, .2); x = fwd - up * droop; x /= np.linalg.norm(x); z = up + fwd * .25 * droop + rng.normal(0, .20, 3); z -= x * (z @ x); z /= np.linalg.norm(z); y = np.cross(z, x)
            V, Q, ve = leaf(size, 1000 * si + i); V = tip + V[:, :1] * x + V[:, 1:2] * y + V[:, 2:] * z
            if low:
                V[:, 2] = np.maximum(V[:, 2], W[0][2] + .07)
            put(layer, "leaf", V, Q, vein=ve, tone=np.float32(np.clip(rng.normal(.50, .20) + .18 * t, 0, 1))); n += 1
        # the soft end of a runner curls
        e, T = W[-1], W[-1] - W[-4]; T /= np.linalg.norm(T); a = np.linspace(0, 9, 60); c = np.stack([e + T * (.05 + .012 * v) + .035 * (1 - v / 14) * (np.cos(v) * np.cross(T, (0, 0, 1.0)) + np.sin(v) * np.array([0, 0, 1.0])) for v in a]); V, Q = tube(c, np.full(60, .0035), 5, 2); put(layer, "stem", V, Q)
    for (layer, kind), g in sorted(G.items()):
        s.add(mesh(f"{layer}_{kind}", np.concatenate(g["V"]), np.concatenate(g["Q"]), ms if kind == "stem" else ml, {k: np.concatenate(v) for k, v in g["at"].items()}), layer)
    print("leaves", n, flush=True)


def build(s):
    bare3d.land(s, mist=((.80, .74, .66), .72)); bare3d.hills(s, col=(.66, .62, .60), k=.66); plant(s); bare_noon.light(s)
