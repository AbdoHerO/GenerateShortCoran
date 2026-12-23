"""The fish and the basket (مكتل) of Part 1 of Musa and al-Khidr (18:61-63): an ordinary fish, a woven basket.

  make_fish(length)          -> the fish object, swimming towards +x, belly down, centred on its middle
  bend(ob, amp, phase, c)    -> its body waves (amp in metres at the tail) and curves (c: radians along the body)
"""
import math

import bpy
import numpy as np

from lib3d import attr, fbm, mixc, nodes, ramp

# along the body, nose 0 .. tail root 1: half height above the middle, half height below, half width (share of the length)
PROF = np.array([[0.000, .004, .004, .003], [0.02, .022, .020, .014], [0.06, .042, .040, .030], [0.13, .066, .062, .046], [0.22, .088, .084, .058],
                 [0.33, .102, .100, .062], [0.45, .100, .102, .058], [0.58, .084, .088, .046], [0.70, .062, .064, .032], [0.80, .042, .042, .021],
                 [0.86, .034, .033, .015], [0.90, .031, .030, .010]])


def _fin(pts, n=9, m=6):
    """A thin fin between two edges given as polylines (root, tip), both from front to back: vertices, faces."""
    r, t = (np.array(p, float) for p in pts); u = np.linspace(0, 1, n)
    ip = lambda p: np.stack([np.interp(u, np.linspace(0, 1, len(p)), p[:, k]) for k in range(3)], -1)      # noqa: E731
    R, T = ip(r), ip(t); v = np.array([R + (T - R) * k for k in np.linspace(0, 1, m)]).reshape(-1, 3)
    f = [(j * n + i, j * n + i + 1, (j + 1) * n + i + 1, (j + 1) * n + i) for j in range(m - 1) for i in range(n - 1)]
    return v, f


def make_fish(length=0.40, name="fish"):
    L = length; na, ns = 28, 46; s = np.linspace(0, 0.90, ns) ** 1.0; V, F, part, k = [], [], [], 0
    up, dn, wd = (np.interp(s, PROF[:, 0], PROF[:, i]) for i in (1, 2, 3))
    for i in range(ns):
        for a in np.linspace(0, 2 * math.pi, na, endpoint=False):
            z = math.sin(a); V.append((0.5 - s[i], wd[i] * math.copysign(abs(math.cos(a)) ** 0.86, math.cos(a)), (up[i] if z > 0 else dn[i]) * z)); part.append(0)
    F += [(i * na + j, i * na + (j + 1) % na, (i + 1) * na + (j + 1) % na, (i + 1) * na + j) for i in range(ns - 1) for j in range(na)]
    F += [tuple(range(na - 1, -1, -1)), tuple((ns - 1) * na + j for j in range(na))]; k = len(V)
    x = lambda q: 0.5 - q                                                                               # noqa: E731
    fins = [([(x(.30), 0, .095), (x(.45), 0, .098), (x(.62), 0, .074)], [(x(.37), 0, .150), (x(.50), 0, .135), (x(.66), 0, .088)]),               # back
            ([(x(.62), 0, -.078), (x(.70), 0, -.060), (x(.78), 0, -.044)], [(x(.67), 0, -.122), (x(.74), 0, -.092), (x(.80), 0, -.058)]),         # belly, behind
            ([(x(.42), .015, -.098), (x(.48), .015, -.096)], [(x(.49), .035, -.140), (x(.54), .030, -.118)]),
            ([(x(.42), -.015, -.098), (x(.48), -.015, -.096)], [(x(.49), -.035, -.140), (x(.54), -.030, -.118)]),
            ([(x(.225), .054, -.020), (x(.245), .056, -.046)], [(x(.355), .088, -.040), (x(.330), .080, -.075)]),                                   # sides
            ([(x(.225), -.054, -.020), (x(.245), -.056, -.046)], [(x(.355), -.088, -.040), (x(.330), -.080, -.075)]),
            ([(x(.862), 0, .031), (x(.87), 0, .012), (x(.875), 0, 0)], [(x(1.02), 0, .118), (x(.985), 0, .055), (x(.965), 0, 0)]),                  # tail, two lobes
            ([(x(.875), 0, 0), (x(.87), 0, -.012), (x(.862), 0, -.031)], [(x(.965), 0, 0), (x(.985), 0, -.055), (x(1.02), 0, -.118)])]
    for p in fins:
        v, f = _fin(p); V += [tuple(q) for q in v]; F += [tuple(i + k for i in q) for q in f]; part += [1] * len(v); k += len(v)
    for sy in (1, -1):                                                                                   # the eyes
        cx, cy, cz, r = x(.075), sy * 0.0335, 0.012, 0.0135; n0 = k
        for a in np.linspace(0, math.pi / 2, 5):
            for b in np.linspace(0, 2 * math.pi, 14, endpoint=False):
                V.append((cx + r * math.sin(a) * math.cos(b), cy + sy * 0.0055 * math.cos(a), cz + r * math.sin(a) * math.sin(b))); part.append(2 + (1 if a < 0.75 else 0)); k += 1
        F += [(n0 + i * 14 + j, n0 + i * 14 + (j + 1) % 14, n0 + (i + 1) * 14 + (j + 1) % 14, n0 + (i + 1) * 14 + j) for i in range(4) for j in range(14)]
    V = np.array(V, np.float32) * L
    me = bpy.data.meshes.new(name); me.from_pydata(V.tolist(), [], F); me.polygons.foreach_set("use_smooth", np.ones(len(F), bool))
    P = np.array(part, np.float32)
    for n, a in (("fin", P == 1), ("eye", P >= 2), ("pupil", P == 3), ("fz", V[:, 2] / L), ("fx", 0.5 - V[:, 0] / L)):
        at = me.attributes.new(n, "FLOAT", "POINT"); at.data.foreach_set("value", a.astype(np.float32))
    ob = bpy.data.objects.new(name, me); ob["L"] = L; ob["base"] = V.ravel().tolist(); me.materials.append(_mat(L)); return ob


def bend(ob, amp=0.0, phase=0.0, curve=0.0):
    L = ob["L"]; v = np.array(ob["base"], np.float32).reshape(-1, 3); s = 0.5 - v[:, 0] / L
    y = amp * np.clip(s, 0, 1.1) ** 1.8 * np.sin(2 * math.pi * (0.85 * s) - phase); v2 = v.copy(); v2[:, 1] += y
    if abs(curve) > 1e-4:                                                                                # the whole body on an arc
        a = (s - 0.4) * curve; r = L / curve; x, yy = v2[:, 0], v2[:, 1]
        v2[:, 0] = -(r + yy) * np.sin(a) + 0.1 * L; v2[:, 1] = r - (r - yy) * np.cos(a)
    ob.data.vertices.foreach_set("co", v2.ravel()); ob.data.update()


def _mat(L):
    m = bpy.data.materials.new("fish"); N, K = nodes(m); b = N["Principled BSDF"]
    z, x, fin, eye, pup = (attr(N, n) for n in ("fz", "fx", "fin", "eye", "pupil"))
    zz = N.new("ShaderNodeMapRange"); K.new(z, zz.inputs[0]); zz.inputs[1].default_value, zz.inputs[2].default_value = -0.10, 0.10
    col = ramp(N, K, zz.outputs[0], [(0.0, (0.86, 0.86, 0.84)), (0.38, (0.72, 0.76, 0.78)), (0.62, (0.34, 0.43, 0.50)), (0.80, (0.085, 0.13, 0.18)), (1.0, (0.045, 0.07, 0.10))])
    co = N.new("ShaderNodeTexCoord").outputs["Object"]; mp = N.new("ShaderNodeMapping"); K.new(co, mp.inputs[0]); q = 1 / L
    mp.inputs["Scale"].default_value = (58 * q, 1 * q, 66 * q)
    vo = N.new("ShaderNodeTexVoronoi"); K.new(mp.outputs[0], vo.inputs[0]); vo.inputs["Scale"].default_value = 1.0                   # scales
    sc = ramp(N, K, vo.outputs["Distance"], [(0.0, (1.12, 1.12, 1.12)), (0.45, (0.94, 0.94, 0.94)), (0.8, (0.62, 0.64, 0.66))])
    col = mixc(N, K, 0.55, col, mixc(N, K, 1.0, col, sc, "MULTIPLY"))
    head = ramp(N, K, x, [(0.0, (1, 1, 1)), (0.175, (1, 1, 1)), (0.195, (0.35, 0.36, 0.38)), (0.215, (0, 0, 0))])                     # the gill edge
    hb = N.new("ShaderNodeRGBToBW"); K.new(head, hb.inputs[0]); col = mixc(N, K, hb.outputs[0], col, mixc(N, K, 0.72, col, (0.46, 0.50, 0.52, 1)))
    col = mixc(N, K, fin, col, (0.24, 0.27, 0.29, 1)); col = mixc(N, K, eye, col, (0.80, 0.70, 0.42, 1)); col = mixc(N, K, pup, col, (0.004, 0.004, 0.005, 1))
    K.new(col, b.inputs["Base Color"]); b.inputs["Roughness"].default_value = 0.26; b.inputs["Metallic"].default_value = 0.25; b.inputs["Coat Weight"].default_value = 0.5
    bp = N.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = 0.20; bp.inputs["Distance"].default_value = 0.0012; bp.invert = True
    K.new(vo.outputs["Distance"], bp.inputs["Height"]); K.new(bp.outputs[0], b.inputs["Normal"]); return m


# ------------------------------------------------------------------ the basket: palm leaf strips woven round upright stakes
def make_basket(R=0.29, H=0.33, name="basket"):
    """Round, a little narrower at the foot, a rope rim and two small rope handles. Returns objects standing on z = 0."""
    from lib3d import mesh_grid
    out = []; mat = _straw(); N = 46; M = 15                                                             # stakes round, strips up
    prof = lambda h: R * (0.74 + 0.30 * np.sin(np.clip(h, 0, 1) * math.pi * 0.44) ** 0.9)               # noqa: E731

    def shell(rin, nm, tk):
        a, h = np.meshgrid(np.linspace(0, 2 * math.pi, 760), np.linspace(0, 1, 230), indexing="ij")
        row = np.floor(h * M * 0.9999); fr = h * M - row; par = np.where(row % 2 > 0, 1.0, -1.0); st = np.cos(a * N / 2 * 1.0) * par
        belly = np.sin(np.clip(fr, 0, 1) * math.pi) ** 0.45; over = np.tanh(st * 2.6)                    # the strip passes over / under
        d = (0.0062 * over * belly + 0.0030 * belly + 0.0007 * (fbm(a * 60, h * 9 + 5, 2) - 0.5)) * tk
        r = prof(h) + rin + d; tone = 0.5 + 0.5 * fbm(row * 3.7 + 0.13 * np.floor((a * N / 2 / math.pi)), row * 1.9 + 4, 1)
        g = mesh_grid(nm, np.cos(a) * r, np.sin(a) * r, 0.006 + h * H, {"cav": np.clip(belly * (0.55 + 0.45 * (over * 0.5 + 0.5)), 0, 1), "tone": tone, "gr": h * 200})
        g.data.materials.append(mat); out.append(g)
    shell(0.0, name + "_out", 1.0); shell(-0.016, name + "_in", -1.0)
    # the woven bottom
    x, y = np.meshgrid(np.linspace(-1, 1, 200), np.linspace(-1, 1, 200), indexing="ij"); rr = np.sqrt(x * x + y * y)
    k = np.maximum(np.maximum(np.abs(x), np.abs(y)), 1e-6) / np.maximum(rr, 1e-6); x, y = x * k, y * k       # a square net laid on a disc
    c = 13; u, v = x * c, y * c; ch = (np.floor(u) + np.floor(v)) % 2; bu, bv = np.abs(np.sin(u * math.pi)) ** 0.4, np.abs(np.sin(v * math.pi)) ** 0.4
    z = 0.020 + 0.004 * np.where(ch > 0, bu, bv); rb = float(prof(np.array(0.0))) - 0.004
    g = mesh_grid(name + "_bot", x * rb, y * rb, z, {"cav": np.where(ch > 0, bu, bv), "tone": 0.3 + 0.6 * vn_(np.floor(u) + 40 * ch, np.floor(v)), "gr": u * 6}); g.data.materials.append(mat); out.append(g)

    def rope(path, r, nm, closed, turns):
        P = np.array(path, float); n = len(P); T = np.gradient(P, axis=0) if not closed else np.roll(P, -1, 0) - np.roll(P, 1, 0); T /= np.linalg.norm(T, axis=1)[:, None]
        up = np.array([0, 0, 1.0]); A = np.cross(T, up); A /= np.maximum(np.linalg.norm(A, axis=1), 1e-6)[:, None]; B = np.cross(A, T); q = np.linspace(0, 2 * math.pi, 25); s = np.linspace(0, 1, n)
        rad = r * (0.86 + 0.20 * np.abs(np.cos(1.5 * (q[None, :] + turns * 2 * math.pi * s[:, None]))))
        X = P[:, None, :] + rad[..., None] * (np.cos(q)[None, :, None] * A[:, None, :] + np.sin(q)[None, :, None] * B[:, None, :])
        g = mesh_grid(nm, X[..., 0], X[..., 1], X[..., 2], {"cav": np.clip((rad / r - 0.86) / 0.2, 0, 1), "tone": np.full(rad.shape, 0.62), "gr": s[:, None] * 300 + q[None, :]}); g.data.materials.append(mat); out.append(g)
    a = np.linspace(0, 2 * math.pi, 700); r1 = float(prof(np.array(1.0))) - 0.006
    rope(np.stack([np.cos(a) * r1, np.sin(a) * r1, 0 * a + H + 0.012], -1), 0.0185, name + "_rim", False, 34)
    for sg in (0, math.pi):
        b = np.linspace(0, math.pi, 90); w = 0.30
        th = sg + (b / math.pi - 0.5) * 2 * w; lift = 0.085 * np.sin(b) ** 0.75
        rope(np.stack([np.cos(th) * (r1 + 0.012 + 0.03 * np.sin(b)), np.sin(th) * (r1 + 0.012 + 0.03 * np.sin(b)), H - 0.02 + lift], -1), 0.0125, name + f"_h{int(sg)}", False, 7)
    return out


def vn_(x, y):
    from lib3d import vn
    return vn(x * 1.0 + 0.5, y * 1.0 + 0.5)


def _straw():
    m = bpy.data.materials.new("straw"); N, K = nodes(m); b = N["Principled BSDF"]; cav, tone, gr = attr(N, "cav"), attr(N, "tone"), attr(N, "gr")
    col = ramp(N, K, tone, [(0.15, (0.30, 0.165, 0.055)), (0.5, (0.52, 0.32, 0.12)), (0.85, (0.70, 0.49, 0.21))])
    no = N.new("ShaderNodeTexNoise"); no.inputs["Scale"].default_value = 90; no.inputs["Detail"].default_value = 3; K.new(N.new("ShaderNodeTexCoord").outputs["Object"], no.inputs[0])
    col = mixc(N, K, 0.35, col, mixc(N, K, 1.0, col, ramp(N, K, no.outputs[0], [(0.35, (0.45, 0.42, 0.38)), (0.65, (1, 1, 1))]), "MULTIPLY"))
    col = mixc(N, K, 1.0, col, ramp(N, K, cav, [(0.0, (0.10, 0.075, 0.05)), (0.55, (0.62, 0.58, 0.52)), (1.0, (1, 1, 1))]), "MULTIPLY")
    K.new(col, b.inputs["Base Color"]); b.inputs["Roughness"].default_value = 0.62
    bp = N.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = 0.35; bp.inputs["Distance"].default_value = 0.002; K.new(no.outputs[0], bp.inputs["Height"]); K.new(bp.outputs[0], b.inputs["Normal"])
    return m
