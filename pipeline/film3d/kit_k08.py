"""Building blocks of film k08 (« قصر الرمال »): dunes and rippled sand, huts of corrugated iron, candles, and the parts of a golden palace (arcades, lamps in rows, star fountain, throne, carved ceilings).

Used by the places tin_lane, tin_hut, desert_edge, dune_hut, palace_hall, palace_garden, palace_dining, palace_bedroom; the pictures for the film (desert round the car, map without borders, notes, the hand before the lens) are at the end and need no Blender.
Same rules as kit.py: the Set `s` first, metres, degrees, z up.
"""
import math

import numpy as np

from kit_k03 import *  # noqa: F401,F403
from kit_k03 import _noise

rad = math.radians


# ------------------------------------------------------------------ sand
def _saw(u, k=.70, e=1.35):
    """The outline of a dune: a long back, a sharp crest, a short steep face (u = place in the wave)."""
    u = u - np.floor(u); return np.where(u < k, (u / k) ** e, 1 - ((u - k) / (1 - k)) ** .92)


def dunes(X, Y, h=5.0, L=34.0, seed=1, turn=20.0):
    """Height of a field of dunes (0..h) at the points X, Y; crests run about across the wind (turn)."""
    r = np.random.default_rng(seed); a = rad(turn); p = r.uniform(0, 6.3, 8); u = X * math.sin(a) + Y * math.cos(a); v = X * math.cos(a) - Y * math.sin(a)
    w = 5.5 * np.sin(v * .062 + p[0]) + 2.2 * np.sin(v * .155 + p[1] + u * .02) + .7 * np.sin(v * .41 + p[2]); A = .55 + .30 * np.sin(v * .045 + u * .031 + p[3]) + .18 * np.sin(v * .093 - u * .05 + p[4]); B = .5 + .5 * np.sin(v * .037 + 2 + p[5])
    z = h * (A * _saw((u + w) / L) + .34 * B * _saw((u + 1.7 * w + 9) / (L * .43) + p[6])); return z + .05 * np.sin(u * 1.3 + 2 * np.sin(v * .3)) * np.minimum(z, 1)


def sand(s, name="sand", col="#c89358", col2="#a97040", ripple=.16, bump=.35, rough=.93, turn=20.0):
    """Sand of our own: two tones in slow drifts, wind ripples that wander, fine grain."""
    if name in s._mats:
        return s._mats[name]
    import bpy
    import stage
    m = bpy.data.materials.new(name); N, L = stage.nodes(m); b = N["Principled BSDF"]; g = N.new("ShaderNodeNewGeometry"); mp = N.new("ShaderNodeMapping"); mp.inputs["Rotation"].default_value = (0, 0, rad(turn)); L.new(g.outputs["Position"], mp.inputs[0])
    n = N.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = .16; n.inputs["Detail"].default_value = 5; L.new(mp.outputs[0], n.inputs[0]); mx = N.new("ShaderNodeMix"); mx.data_type = "RGBA"; mx.inputs[6].default_value = (*stage.srgb(col), 1); mx.inputs[7].default_value = (*stage.srgb(col2), 1); rp = N.new("ShaderNodeMapRange"); rp.inputs[1].default_value, rp.inputs[2].default_value = .36, .68; L.new(n.outputs[0], rp.inputs[0]); L.new(rp.outputs[0], mx.inputs[0])
    w = N.new("ShaderNodeTexWave"); w.bands_direction = "Y"; w.inputs["Scale"].default_value = .314 / ripple; w.inputs["Distortion"].default_value = 5.5; w.inputs["Detail"].default_value = 1.6; w.inputs["Detail Scale"].default_value = .55; L.new(mp.outputs[0], w.inputs[0]); f = N.new("ShaderNodeTexNoise"); f.inputs["Scale"].default_value = 70; f.inputs["Detail"].default_value = 3; L.new(g.outputs["Position"], f.inputs[0])
    sm = N.new("ShaderNodeMath"); sm.operation = "MULTIPLY_ADD"; sm.inputs[1].default_value = .22; L.new(f.outputs[0], sm.inputs[0]); L.new(w.outputs[1], sm.inputs[2]); bp = N.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = bump; bp.inputs["Distance"].default_value = ripple * .22; L.new(sm.outputs[0], bp.inputs["Height"]); L.new(bp.outputs[0], b.inputs["Normal"])
    k = N.new("ShaderNodeMix"); k.data_type = "RGBA"; k.blend_type = "MULTIPLY"; k.inputs[0].default_value = .22; L.new(mx.outputs[2], k.inputs[6]); L.new(w.outputs[0], k.inputs[7]); L.new(k.outputs[2], b.inputs["Base Color"]); b.inputs["Roughness"].default_value = rough; b.inputs["Specular IOR Level"].default_value = .15; s._mats[name] = m; return m


def ring_field(s, f, mat, c=(0, 0), r0=.0, r1=260.0, n=420, k=300, a0=0.0, a1=360.0, layer="back", name="ground"):
    """Ground z = f(x, y) as a fan of rings round c: fine near the camera, wide far away (never flat at the skyline)."""
    from kit_k04 import fast
    u = np.linspace(0, 1, k); R = r0 + .02 + (r1 - r0) * (np.exp(u * 5.2) - 1) / (math.exp(5.2) - 1); A = np.radians(np.linspace(a0, a1, n)); X, Y = c[0] + R[None] * np.cos(A[:, None]), c[1] + R[None] * np.sin(A[:, None]); Z = f(X, Y); i = np.arange(n - 1)[:, None] * k + np.arange(k - 1)
    return s.add(fast(name, np.stack([X, Y, Z], -1).reshape(-1, 3), np.stack([i, i + 1, i + k + 1, i + k], -1).reshape(-1, 4), mat, True), layer)


# ------------------------------------------------------------------ huts of corrugated iron
def tin_mat(s, k=0):
    """Six old sheets: grey zinc, rust, faded paint."""
    t = [("rusty_metal_sheet", "#c9c4ba"), ("corrugated_iron_02", "#d8d4cc"), ("rusty_metal_02", "#a98468"), ("rusty_metal_sheet", "#7fa3a6"), ("corrugated_iron_02", "#b98a62"), ("rusty_metal_sheet", "#a8b48c")][k % 6]; return s.pbr(t[0], 1.7, t[1], rough=.62, bump=.5, key=f"tin{k % 6}", metal=.25)


def tin(s, p, q, h, seed=1, holes=(), z0=0.0, layer="back", w=.78, amp=.011, slope=0.0, inside=False, dark=1.0):
    """A wall of corrugated sheets from p to q (face on the right of the way, seen from there), each a little crooked, cut round holes [(from, to, low, high)]."""
    from kit_k04 import fast
    p, q = np.array(p, float), np.array(q, float); L = float(np.hypot(*(q - p))); d = (q - p) / L; n = np.array([d[1], -d[0]]); r = np.random.default_rng(seed); a = -r.uniform(0, w * .5); G = {}
    while a < L:
        b = a + w + .05; o = r.uniform(.004, .03); dz = r.uniform(-.06, .06); ly = r.normal(0, .010); k = int(r.integers(0, 6)); cuts = sorted({0.0, *(z for hh in holes if hh[0] < b and hh[1] > a for z in hh[2:4])})
        us = np.linspace(max(a, 0), min(b, L), 40); top = h + slope * us + dz; zs = sorted({z0, *[c for c in cuts if z0 < c < h]}) + [None]
        for z1, z2 in zip(zs[:-1], zs[1:]):
            m = np.array([any(hh[0] - 1e-6 <= (x + y) / 2 <= hh[1] + 1e-6 and hh[2] < (z2 if z2 is not None else h) - 1e-4 and hh[3] > z1 + 1e-4 for hh in holes) for x, y in zip(us[:-1], us[1:])]); V, F = G.setdefault(k, ([], [])); i0 = sum(len(v) for v in V); y = o + amp * np.sin(us / .076 * 2 * np.pi); P = []
            for z in (np.full(40, z1), top if z2 is None else np.full(40, z2)):
                P.append(np.stack([p[0] + d[0] * us + n[0] * (y + ly * z), p[1] + d[1] * us + n[1] * (y + ly * z), z], -1))
            V.append(np.concatenate(P)); F += [(i0 + i, i0 + i + 1, i0 + 41 + i, i0 + 40 + i) for i in range(39) if not m[i]]
        a += w * r.uniform(.92, 1.0)
    for k, (V, F) in G.items():
        if F:
            s.add(fast("tin", np.concatenate(V), F, tin_mat(s, k), True), layer)


def tin_roof(s, x0, y0, x1, y1, z0, z1, axis="x", seed=1, layer="back", over=.22):
    """Sheets laid as a flat roof that falls from z0 to z1 (along axis), stones and tyres hold them down."""
    from kit_k04 import fast
    r = np.random.default_rng(seed); al = axis == "x"; A0, A1, B0, B1 = (x0 - over, x1 + over, y0 - over, y1 + over) if al else (y0 - over, y1 + over, x0 - over, x1 + over); b = B0; i = 0
    while b < B1:
        e = min(b + .82, B1 + .1); v = np.linspace(b, e, 40); o = r.uniform(0, .03); z = o + .011 * np.sin(v / .076 * 2 * np.pi); ex = r.uniform(-.15, .12, 2); P = []
        for a, zz in ((A0 + ex[0], z0), (A1 + ex[1], z1)):
            P.append(np.stack([np.full(40, a), v, zz + z], -1) if al else np.stack([v, np.full(40, a), zz + z], -1))
        s.add(fast("tinroof", np.concatenate(P), [(j, j + 1, 41 + j, 40 + j) for j in range(39)], tin_mat(s, int(r.integers(0, 6))), True), layer); b += .78; i += 1
    for _ in range(int((x1 - x0) * (y1 - y0) / 4) + 1):
        x, y = r.uniform(x0 + .3, x1 - .3), r.uniform(y0 + .3, y1 - .3); t = ((x - x0) / (x1 - x0)) if al else ((y - y0) / (y1 - y0)); z = z0 + (z1 - z0) * t + .04
        if r.random() < .45:
            lathe(s, [(.20, 0), (.30, .02), (.33, .10), (.30, .18), (.20, .20), (.20, 0)], (x, y, z), s.plain("tyre", "#17171a", .9), layer, 20, "tyre")
        else:
            s.put(("namaqualand_boulder_04", "namaqualand_boulder_05")[int(r.integers(0, 2))], x, y, z - .02, rz=float(r.uniform(0, 360)), h=float(r.uniform(.12, .22)), layer=layer)


def wash(s, p, q, seed=1, layer="back", n=5, sag=.12):
    """A washing line with cloths that hang still."""
    from kit_k04 import pipes
    p, q = np.array(p, float), np.array(q, float); r = np.random.default_rng(seed); t = np.linspace(0, 1, 20); W = p + (q - p) * t[:, None]; W[:, 2] -= sag * 4 * t * (1 - t); pipes(s, [(W, np.full(20, .003))], s.plain("rope", "#2c2822", .9), layer, 5); L = float(np.linalg.norm(q - p)); C = ("#c9beaa", "#7d3b34", "#2f4c62", "#c79a4a", "#58735a", "#e0dbce", "#8d5a78"); u = .06
    for i in range(n):
        w = r.uniform(.4, .8); h = r.uniform(.45, .95)
        if u + w / L > .97:
            break
        k = 24; a = np.linspace(u, u + w / L, k); T = p + (q - p) * a[:, None]; T[:, 2] -= sag * 4 * a * (1 - a); d = (q - p)[:2] / np.hypot(*(q - p)[:2]); nn = np.array([-d[1], d[0]]); f = r.uniform(0, 6); P = []
        for zz in np.linspace(0, 1, 8):
            o = (.012 + .05 * zz) * np.sin(a * L * 11 + f + zz); P.append(np.stack([T[:, 0] + nn[0] * o, T[:, 1] + nn[1] * o, T[:, 2] - h * zz * (1 + .03 * np.sin(a * L * 7 + f))], -1))
        s.mesh("wash", np.concatenate(P), [(j * k + i_, j * k + i_ + 1, (j + 1) * k + i_ + 1, (j + 1) * k + i_) for j in range(7) for i_ in range(k - 1)], s.pbr("rough_linen", .6, C[int(r.integers(0, 7))], key=f"wash{i}{seed}"), layer, True); u += w / L + r.uniform(.02, .06)


def candle(s, x, y, z, h, group, layer="back", r=.022, light=0.0, col="#ffb866", wax="#e6d9bc", power=16.0, seed=0):
    """A wax candle with drips; its flame shines in a light group (group off = an unlit wick)."""
    g = np.random.default_rng(int(x * 971 + y * 577) % 9999 + seed); lathe(s, [(r * 1.5, 0), (r * 1.35, .006), (r * 1.02, .014), (r, h * .5), (r * .97, h - .006), (r * .72, h), (r * .3, h - .004)], (x, y, z), s.plain("wax" + wax, wax, .42), layer, 12, "candle")
    for _ in range(2):
        a = g.uniform(0, 6.3); lathe(s, [(.001, 0), (.004, .004), (.003, h * .3), (.001, h * .34)], (x + r * math.cos(a), y + r * math.sin(a), z + h * g.uniform(.35, .6)), s.plain("wax" + wax, wax, .42), layer, 6, "drip")
    s.box(x - .0012, y - .0012, z + h - .003, x + .0012, y + .0012, z + h + .012, s.plain("wick", "#120e0b", .9), layer, 0, "wick"); k = g.uniform(.85, 1.2); o = lathe(s, [(.0005, 0), (.0055, .008), (.0068, .016), (.0045, .030), (.0005, .046)], (x, y, z + h + .006), s.plain("none", "#000000"), layer, 8, "flame"); o.scale = (1, 1, k); s.glow(o, group, "#ffc574", power)
    if light:
        s.lamp(group, (x, y, z + h + .05), light, col, size=.03)


# ------------------------------------------------------------------ the palace
def gold(s, rough=.28):
    return s.plain("gold", "#c08a34", rough, 1.0)


def plaster(s, tint="#efd9b0", size=2.4):
    return s.pbr("painted_plaster_wall", size, tint, key="pal" + tint)


def polished(s, name="marblefloor", tex="marble_01", size=3.2, tint="#8a6a44", rough=.07, bump=.02):
    """Stone so smooth that every lamp stands in it a second time."""
    return s.pbr(tex, size, tint, rough=rough, bump=bump, key=name)


def pair(s, x, y, h, axis="y", gap=.34, r=.105, layer="back", mat=None):
    """Two slim columns side by side with golden capitals and one block above."""
    m = mat or s.pbr("marble_01", 1.4, "#efe2c8", rough=.18, bump=.02, key="colmarble"); g = gold(s, .34)
    for q in (-gap / 2, gap / 2):
        column(s, x + (q if axis == "x" else 0), y + (q if axis == "y" else 0), h, m, g, r, layer)
    a, b = (gap / 2 + r * 1.75, r * 1.75) if axis == "x" else (r * 1.75, gap / 2 + r * 1.75); s.box(x - a, y - b, h, x + a, y + b, h + .10, g, layer, .01); s.box(x - a * 1.05, y - b * 1.05, 0, x + a * 1.05, y + b * 1.05, .07, m, layer, .01)


def arcade(s, a0, a1, at, n, H, w=.78, hc=2.7, t=.42, axis="y", mat=None, trim=None, layer="back", over=1.10, high=None, ends=True):
    """A row of n horseshoe arches on pairs of columns from a0 to a1 (along axis) at the other coordinate; hc = height of the columns, H = the wall above; w = share of the bay that is open."""
    from kit_k04 import fast  # noqa: F401
    B = (a1 - a0) / n; mat = mat or plaster(s); trim = trim or s.pbr(textures("k03_gebs"), .5, "#f2dfb8", bump=1.0, key="arctrim"); hi = high or min(H - hc - .5, B * .78)
    s.layers.setdefault(layer, []); n0 = len(s.layers[layer])
    for i in range(n):
        c = a0 + (i + .5) * B; arch(s, *((at, c) if axis == "y" else (c, at)), B * w, hi, B + .004, H - hc - .1, t, axis, mat, trim, layer, over)
    for o in s.layers[layer][n0:]:
        o.location.z += hc + .1
    for i in range(n + 1):
        if ends or 0 < i < n:
            q = a0 + i * B; pair(s, *((at, q) if axis == "y" else (q, at)), hc, axis, layer=layer)


def hall_lamp(s, x, y, z, group, power=30.0, r=.26, h=.62, chain=None, layer="back", col="#ffb465"):
    """A great pierced brass lamp with a tail and a small crown."""
    lantern(s, x, y, z, group, power, col, r, h, None, layer, glass=("#ffc46a", "#ff9a44", "#ffd89a")); m = s.plain("brass", "#a8792e", .32, 1.0); lathe(s, [(.004, -.42), (.03, -.36), (.012, -.30), (.05, -.22), (.02, -.14), (.09, -.05), (.03, 0)], (x, y, z), m, layer, 12, "tail"); lathe(s, [(r * .5, h * 1.0), (r * .62, h * 1.10), (r * .20, h * 1.22), (.02, h * 1.36)], (x, y, z), m, layer, 12, "crown")
    if chain:
        s.box(x - .009, y - .009, z + h * 1.3, x + .009, y + .009, chain, m, layer, 0, "chain")


def star_fountain(s, x, y, layer="back", r=1.0, h=.34, group=None):
    """An eight-pointed basin of zellij with a marble bowl and still water."""
    P = [(x + (r if i % 2 == 0 else r * .7654) * math.cos(rad(22.5 * i)), y + (r if i % 2 == 0 else r * .7654) * math.sin(rad(22.5 * i))) for i in range(16)]; n = 16; z = s.pbr(textures("k03_zellige"), .42, "#ffffff", bump=.2, rough=.2, key="fzel"); m = s.pbr("marble_01", 1.4, "#efe2c8", rough=.18, bump=.02, key="colmarble"); wt = s.plain("fwater", "#0c2a30", .03)
    s.mesh("basin", [(*p, 0) for p in P] + [(*p, h) for p in P], [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)], z, layer); Q = [((p[0] - x) * 1.06 + x, (p[1] - y) * 1.06 + y) for p in P]; I = [((p[0] - x) * .86 + x, (p[1] - y) * .86 + y) for p in P]
    s.mesh("rim", [(*p, h) for p in Q] + [(*p, h + .05) for p in Q] + [(*p, h + .05) for p in I] + [(*p, h - .1) for p in I], [(k * n + i, k * n + (i + 1) % n, (k + 1) * n + (i + 1) % n, (k + 1) * n + i) for k in range(3) for i in range(n)], m, layer); s.mesh("fw", [(*p, h - .01) for p in I], [tuple(range(n))], wt, layer)
    lathe(s, [(.16, 0), (.10, .12), (.07, .40), (.10, .62), (.34, .74), (.44, .84), (.42, .86), (.30, .79), (.02, .76)], (x, y, h - .1), m, layer, 32, "bowl"); lathe(s, [(.001, 0), (.40, .0)], (x, y, h - .1 + .825), wt, layer, 32, "bowlwater")


def cypress(s, x, y, z=0.0, h=5.0, r=.62, seed=1, layer="back"):
    """A slim dark tree of a palace garden."""
    from kit_k04 import fast, leaf_mat
    g = np.random.default_rng(seed); n = 9000; u = g.random(n) ** .8; a = g.uniform(0, 6.283, n); R = r * np.clip(np.sin(np.pi * (u * .86 + .10)), .05, 1) ** .8 * g.uniform(.55, 1, n) ** .5; P = np.stack([x + R * np.cos(a), y + R * np.sin(a), z + .25 + u * (h - .25)], -1); d = np.stack([np.cos(a) * .35, np.sin(a) * .35, np.full(n, .95)], -1); d += g.normal(0, .22, d.shape); d /= np.linalg.norm(d, axis=1)[:, None]; b = np.cross(d, g.normal(0, 1, d.shape)); b /= np.linalg.norm(b, axis=1)[:, None]; l = g.uniform(.10, .22, n)[:, None]; V = np.stack([P - b * l * .22, P + b * l * .22, P + d * l + b * l * .05, P + d * l - b * l * .05], 1).reshape(-1, 3); s.add(fast("cypress", V, np.arange(n * 4).reshape(-1, 4), leaf_mat(s, "cypress", "#1d2d1c", "#3c5130", trans=.12)), layer); lathe(s, [(.09, 0), (.07, .5), (.05, h * .6)], (x, y, z), s.plain("trunk", "#3a2c20", .9), layer, 8)


def palm(s, x, y, z=0.0, h=6.0, seed=1, layer="back", fronds=26, L=2.5):
    """A date palm: scarred trunk, hanging old leaves, a crown of feathers."""
    from kit_k04 import fast, leaf_mat, pipes
    g = np.random.default_rng(seed); k = 40; t = np.linspace(0, 1, k); bx, by = g.normal(0, .35, 2); T = np.stack([x + bx * t ** 2, y + by * t ** 2, z + h * t], -1); R = np.interp(t, [0, .06, .9, 1], [.27, .19, .15, .20]) * (1 + .10 * (np.arange(k) % 2)); pipes(s, [(T, R)], s.pbr("bark_brown_02", .5, "#9a7a58", key="palmbark", bump=1.0), layer, 12, "palmtrunk"); V, F, Rb = [], [], []; top = T[-1]
    for i in range(fronds):
        az = i * 2.39996 + g.normal(0, .15); e = np.interp(i / fronds, [0, .45, .8, 1], [1.35, .55, -.1, -.95]) + g.normal(0, .08); l = L * g.uniform(.85, 1.08) * (.72 if e < -.4 else 1); m = 22; q = np.linspace(0, 1, m); el = e - q ** 1.4 * (1.25 if e > -.4 else .45); st = np.stack([np.cos(el) * math.cos(az), np.cos(el) * math.sin(az), np.sin(el)], -1) * l / m; C = top + np.cumsum(st, 0); Rb.append((C, np.linspace(.022, .005, m))); d = st / np.linalg.norm(st, axis=1)[:, None]; sd = np.stack([-np.sin(az) * np.ones(m), np.cos(az) * np.ones(m), np.zeros(m)], -1); up = np.cross(sd, d)
        for sg in (-1, 1):
            for j in range(3, m):
                for o in (0, .5):
                    c = C[j] - st[j] * o; ll = .50 * math.sin(math.pi * min(q[j] * .82 + .14, 1)) * g.uniform(.85, 1.1); w = d[j] * .55 + sg * sd[j] * .78 + up[j] * .22 - np.array([0, 0, .18]); w /= np.linalg.norm(w); n0 = len(V); V += [c - d[j] * .013, c + d[j] * .013, c + w * ll]; F.append((n0, n0 + 1, n0 + 2))
    s.add(fast("palmleaf", V, F, leaf_mat(s, "palmleaf", "#2f4024", "#5d6b38", trans=.22)), layer); pipes(s, Rb, s.plain("palmrib", "#6a6a3a", .7), layer, 5, "ribs")


def throne(s, x, y, z=0.0, layer="back"):
    """A royal chair (looks towards -y): carved gold, red silk, a high back with an arch. Seat at z + .47."""
    g = gold(s, .30); c = s.pbr(textures("k03_brocade"), .5, "#ffffff", bump=.3, key="thsilk"); ce = s.pbr(textures("k03_cedar"), .34, "#f0b060", bump=1.0, key="thcedar", rough=.35, metal=.6)
    s.box(x - .50, y - .36, z + .06, x + .50, y + .42, z + .36, ce, layer, .02); s.box(x - .53, y - .39, z, x + .53, y + .45, z + .07, g, layer, .015); s.box(x - .52, y - .38, z + .35, x + .52, y + .44, z + .385, g, layer, .01); s.pillow(x, y - .02, z + .42, .84, .70, .15, mat=c, layer=layer)
    for sg in (-1, 1):
        a, b = sorted((x + sg * .44, x + sg * .55)); s.box(a, y - .34, z + .36, b, y + .36, z + .66, ce, layer, .02); s.box(a - .015, y - .37, z + .66, b + .015, y + .36, z + .71, g, layer, .015); lathe(s, [(.03, 0), (.055, .03), (.05, .07), (.02, .10), (.001, .12)], (x + sg * .495, y - .33, z + .71), g, layer, 16, "knob"); lathe(s, [(.05, 0), (.05, .9), (.07, .93), (.09, 1.0), (.06, 1.08), (.015, 1.16), (.001, 1.2)], (x + sg * .50, y + .40, z + .36), g, layer, 16, "post")
    s.box(x - .46, y + .36, z + .40, x + .46, y + .44, z + 1.42, ce, layer, .01); s.pillow(x, y + .33, z + .92, .74, .80, .13, mat=c, layer=layer, tilt=88)
    arch(s, x, y + .40, .62, .52, 1.0, .74, .07, "x", ce, g, layer); [setattr(o.location, "z", o.location.z + z + 1.36) for o in s.layers[layer][-3:]]


def ottoman(s, x, y, rz=0.0, w=1.05, d=.62, h=.42, layer="back", tex="k03_brocade"):
    """A low broad seat without a back, silk on a gilded box."""
    from kit import slab
    slab(s, (w, d, .06), (x, y, 0), rz, gold(s, .34), layer, .01); slab(s, (w - .06, d - .06, h - .16), (x, y, .06), rz, s.pbr(textures("k03_cedar"), .34, "#d8a060", bump=1.0, key="otcedar", rough=.4), layer, .01); slab(s, (w, d, .03), (x, y, h - .11), rz, gold(s, .34), layer, .008); s.pillow(x, y, h - .02, w - .02, d - .02, .15, rz, s.pbr(textures(tex), .5, "#ffffff", bump=.3, key="ot" + tex), layer)


def weapons(s, x, y, layer="back"):
    """A stand of a palace guard against a wall on the left (x): four lances, two round shields. No blade is drawn out."""
    g = gold(s, .30); w = s.pbr("dark_wooden_planks", 1.0, "#9a6a42", key="lng"); st = s.plain("steel8", "#b9bcc0", .25, 1.0)
    for z in (.55, 1.45):
        s.box(x - .06, y - .62, z, x + .06, y + .62, z + .07, w, layer, .01)
    for i in range(4):
        yy = y - .48 + i * .32; lathe(s, [(.016, 0), (.016, 2.25)], (x, yy, .02), w, layer, 10, "shaft"); lathe(s, [(.018, 2.25), (.030, 2.31), (.012, 2.36), (.034, 2.45), (.001, 2.66)], (x, yy, .02), st, layer, 4, "tip"); lathe(s, [(.03, 2.18), (.04, 2.22), (.02, 2.27)], (x, yy, .02), g, layer, 12, "ring")
    for yy in (y - .30, y + .30):
        n0 = len(s.layers[layer]); lathe(s, [(.001, .085), (.05, .075), (.07, .045), (.20, .030), (.24, .012), (.265, .022), (.27, .0), (.001, 0)], (0, 0, 0), s.pbr(textures("k03_cedar"), .3, "#e0b064", bump=1.0, key="shield", rough=.32, metal=.8), layer, 40, "shield")
        for o in s.layers[layer][n0:]:
            o.location = (x + .10, yy, 1.10); o.rotation_euler = (0, rad(90), 0)
