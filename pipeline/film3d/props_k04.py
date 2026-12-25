"""Things of film k04 that move or change: the family car, a lorry, flames, a stain, the land round a driving car. `python props_k04.py` (with bpy) writes the meshes to data/actors3d/lib; the picture functions need no bpy."""
import math
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

sys.path.insert(0, str(Path(__file__).parent))


# ------------------------------------------------------------------ meshes (run once)
def quad(name, w=1.0, h=1.0, cutout=True, origin=(.5, 0.0), emit=None, bend=0.0):
    """An upright picture plane (x wide, z high), both sides."""
    import props
    x0, z0 = -w * origin[0], -h * origin[1]; P = np.array([(x0, 0, z0), (x0 + w, 0, z0), (x0 + w, 0, z0 + h), (x0, 0, z0 + h)]); U = np.array([(0, 0), (1, 0), (1, 1), (0, 1)], float)
    q = lambda n, I: dict(pos=P, nrm=np.tile([0, n, 0], (4, 1)).astype(float), uv=U, idx=np.array(I))   # noqa: E731
    a, b = q(-1.0, [(0, 1, 2), (0, 2, 3)]), q(1.0, [(0, 2, 1), (0, 3, 2)]); m = dict(pos=np.r_[a["pos"], b["pos"]], nrm=np.r_[a["nrm"], b["nrm"]], uv=np.r_[a["uv"], b["uv"]], idx=np.r_[a["idx"], b["idx"] + 4]); props.write(name, [dict(name="face", col=(1, 1, 1), rough=.9, cutout=cutout, tex="_white.png", **({"emit": emit} if emit else {}), **m)])


def ring(name, a0, a1, r=9.0, z0=-5.0, z1=7.0, n=96):
    """A piece of a cylinder seen from inside: azimuth a0..a1 degrees (0 = +y, 90 = +x)."""
    import props
    t = np.radians(np.linspace(a0, a1, n)); X = np.stack([np.sin(t) * r, np.cos(t) * r], -1); P = np.concatenate([np.c_[X, np.full(n, z0)], np.c_[X, np.full(n, z1)]]); N = np.concatenate([np.c_[-X / r, np.zeros(n)]] * 2); u = np.linspace(0, 1, n); U = np.concatenate([np.c_[u, np.zeros(n)], np.c_[u, np.ones(n)]]); i = np.arange(n - 1); I = np.concatenate([np.stack([i, i + 1, i + n + 1], -1), np.stack([i, i + n + 1, i + n], -1)]); props.write(name, [dict(name="face", pos=P, nrm=N, uv=U, idx=np.concatenate([I, I[:, ::-1]]), col=(1, 1, 1), rough=1.0, tex="_white.png")])


def from_blender(name, build, emit=None):
    """Runs build(s) in an empty scene and writes all its meshes as one thing (parts by material)."""
    import bpy
    import props
    import stage
    s = stage.Set.__new__(stage.Set); s.name, s.layers, s.lights, s.groups, s._mats, s._models, s.screens = name, {}, [], [], {}, {}, {}; bpy.ops.wm.read_factory_settings(use_empty=True); s.sc = bpy.context.scene; build(s); bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); Q = {}
    for o in [o for L in s.layers.values() for o in L]:
        e = o.evaluated_get(dg); me = e.to_mesh(); me.calc_loop_triangles(); M = np.array(o.matrix_world); R = np.linalg.inv(M[:3, :3]).T; m = o.data.materials[0] if o.data.materials else None; T = me.loop_triangles; n = len(T); v = np.zeros(n * 3, int); T.foreach_get("vertices", v); co = np.zeros(len(me.vertices) * 3); me.vertices.foreach_get("co", co); no = np.zeros(n * 9); T.foreach_get("split_normals", no); p = np.c_[co.reshape(-1, 3), np.ones(len(co) // 3)] @ M.T; k = no.reshape(-1, 3) @ R.T; k /= np.linalg.norm(k, axis=1)[:, None] + 1e-9
        key = m.name if m else "none"; b = m.node_tree.nodes.get("Principled BSDF") if m else None; q = Q.setdefault(key, dict(pos=[], nrm=[], col=tuple(b.inputs["Base Color"].default_value)[:3] if b else (.5, .5, .5), rough=float(b.inputs["Roughness"].default_value) if b else .6)); q["pos"].append(p[v][:, :3]); q["nrm"].append(k); e.to_mesh_clear()
    out = []
    for key, q in Q.items():
        P, N = np.concatenate(q["pos"]), np.concatenate(q["nrm"]); d = dict(name=key.replace("#", ""), pos=P, nrm=N, uv=np.zeros((len(P), 2)), idx=np.arange(len(P)).reshape(-1, 3), col=[float(c) for c in q["col"]], rough=q["rough"])
        for w, v in (emit or {}).items():
            if w in key:
                d["emit"], d["name"] = v[1], v[0]
        out.append(d)
    props.write(name, out)


def lorry(s):
    """The front of a big lorry (seen only as a dark shape behind its lamps). Its front looks towards -y."""
    from kit_k04 import fast, pipes, slab
    d, g, c = s.plain("lorry", "#3b2a22", .5), s.plain("lglass", "#06080a", .06), s.plain("lchrome", "#9a9da1", .25, .9); t = s.plain("ltyre", "#101011", .9); k = s.plain("lcanvas", "#5a5a50", .85)
    s.box(-1.2, 0, .9, 1.2, 2.0, 2.75, d, bevel=.10); s.box(-1.05, -.012, 1.75, 1.05, 0, 2.5, g, bevel=.0); s.box(-1.22, -.10, .45, 1.22, .3, .92, c, bevel=.05); [s.box(-.75, -.03, 1.05 + .09 * i, .75, .0, 1.09 + .09 * i, c) for i in range(6)]; s.box(-1.25, 2.2, 1.0, 1.25, 8.6, 3.3, k, bevel=.06); s.box(-1.1, .3, .6, 1.1, 8.6, 1.0, t)
    for x in (-1.0, 1.0):
        for y in (1.0, 5.6, 6.9):
            a = np.arange(24) * 2 * np.pi / 24; P = [(x + w, y + .5 * math.cos(q), .5 + .5 * math.sin(q)) for w in (-.16, .16) for q in a]; s.mesh("w", P, [tuple(range(24)), tuple(range(47, 23, -1))] + [(i, 24 + i, 24 + (i + 1) % 24, (i + 1) % 24) for i in range(24)], t)
        s.box(x - .22, -.13, .56, x + .22, -.10, .82, s.plain("lamp_h", "#fff1d6", .2), bevel=.0); s.box(x * 1.32 - .05, -.1, 1.7, x * 1.32 + .05, .05, 2.4, t)
    for x in (-.8, -.4, 0, .4, .8):
        s.box(x - .05, -.02, 2.8, x + .05, .02, 2.86, s.plain("lamp_t", "#ffb04a", .2))


def make():
    import props
    Image.new("RGBA", (8, 8), (255, 255, 255, 255)).save(props.LIB / "_white.png"); quad("k04_flame", .62, .80, True, (.5, .02), 1.0); quad("k04_card", 1.0, 1.0, True, (.5, .5)); ring("k04_ahead", -58, 58, n=48); ring("k04_behind", 98, 262, n=64)
    import kit_k04 as k
    from_blender("k04_car", lambda s: k.car(s, 0, 0, 0, 0, "#8f979b", "car"), {"lens#fff": ("head", .02), "lens#7a": ("tail", .02)}); from_blender("k04_car_dark", lambda s: k.car(s, 0, 0, 0, 0, "#3d4a54", "car"), {"lens#fff": ("head", .02), "lens#7a": ("tail", .02)}); from_blender("k04_lorry", lorry, {"lamp_h": ("head", 1.0), "lamp_t": ("top", 1.0)})


# ------------------------------------------------------------------ pictures
def _cache(fn):
    d = {}
    def g(*a):                                                     # noqa: E306
        if a not in d:
            d[a] = fn(*a)
        return d[a]
    return g


def flames(seed=1, fps=12, size=(160, 208)):
    """A small camp fire: tongues that rise and break (alpha = its shape)."""
    w, h = size; X, Y = np.meshgrid(np.linspace(-1, 1, w), np.linspace(1, 0, h)); r = np.random.default_rng(seed); K = [(r.uniform(2, 9), r.uniform(1.2, 5.5), r.uniform(0, 6.3), r.uniform(2.2, 5.5)) for _ in range(9)]
    def mk(i):                                                     # noqa: E306
        t = i / fps; n = sum(np.sin(X * a + (Y * 1.0 * b * 1.7 - t * c) * 1.6 + p + .8 * np.sin(Y * 5 - t * 4 + p)) for a, b, p, c in K) / 9 ** .5; sway = .16 * np.sin(t * 2.3 + seed) * Y ** 1.5; x = X - sway - .10 * n * Y; tongue = sum(np.clip(1 - np.abs(x - q) / (wd * (1.02 - Y / top) + 1e-3), 0, 1) * (Y < top) for q, wd, top in ((0, .52, .90 + .10 * math.sin(t * 5 + seed)), (-.36, .32, .58 + .12 * math.sin(t * 6.1 + 1)), (.34, .34, .66 + .12 * math.sin(t * 4.7 + 2)))); v = np.clip(tongue * 1.25 + .42 * n * (.25 + Y) * np.clip(tongue * 6, 0, 1) - .16, 0, 1.6); v = v * np.clip(Y * 14, 0, 1) * np.clip((1 - np.abs(X)) * 5, 0, 1) * np.clip((1.0 - Y) * 9, 0, 1); a = np.clip(v * 3.0 - .25, 0, 1); q = np.clip(v / 1.15, 0, 1)
        c = np.stack([np.clip(.62 + .9 * q, 0, 1), np.clip(.10 + 1.0 * q ** 1.25, 0, 1), np.clip(-.05 + .85 * q ** 2.8, 0, 1)], -1); return Image.fromarray((np.dstack([c, a]) * 255).astype("u1"), "RGBA")
    mk = _cache(mk); return lambda t: (f"flame{seed}-{int(t * fps) % 96}", lambda: mk(int(t * fps) % 96))


def _seeded(n, seed):
    return np.random.default_rng(seed).uniform(0, 1, n)


def _bumps(x, seed, wide, sharp=1.0):
    """A silhouette: soft random heights 0..1 along x."""
    q = x / wide; i = np.floor(q).astype(int); f = q - i; f = f * f * (3 - 2 * f); R = _seeded(1024, seed); a, b = R[i % 1024], R[(i + 1) % 1024]; return (a + (b - a) * f) ** sharp


AHEAD, BEHIND = (-58, 58), (98, 262)


def drive(kind="day", speed=22.0, a=AHEAD, size=(704, 176), eye=1.1, r=9.0, z=(-5.0, 7.0), seed=3, start=0.0, bend=0.0):
    """What one sees round the car: road, verge, rows of trees and hills passing in true perspective. kind: day, bare (stony hills), dusk, night (own headlights), highway."""
    w, h = size; th = np.radians(a[0] + (np.arange(w) + .5) / w * (a[1] - a[0])); zz = z[1] - (np.arange(h) + .5) / h * (z[1] - z[0]); TH, EL = np.meshgrid(th, (zz - eye) / r); sx, cy = np.sin(TH), np.cos(TH)
    P = dict(day=dict(sky=((150, 178, 205), (214, 220, 218)), hill=(128, 136, 118), rows=((70, 88, 52), (52, 68, 40), (40, 52, 31)), ground=(150, 128, 92), road=(98, 98, 100), line=(214, 210, 198), top=(9, 6.5, 5)),
             bare=dict(sky=((160, 182, 204), (226, 218, 200)), hill=(164, 140, 112), rows=((140, 116, 86), (120, 102, 72), (86, 84, 52)), ground=(176, 146, 106), road=(118, 112, 104), line=(196, 186, 168), top=(3.4, 1.5, 1.7)),
             dusk=dict(sky=((52, 62, 92), (214, 138, 92)), hill=(62, 58, 70), rows=((40, 40, 46), (30, 31, 34), (22, 23, 26)), ground=(62, 54, 50), road=(52, 52, 58), line=(150, 140, 124), top=(8, 6, 4.5)),
             night=dict(sky=((8, 12, 24), (16, 22, 38)), hill=(9, 13, 23), rows=((7, 10, 17), (5, 8, 13), (4, 6, 10)), ground=(16, 16, 18), road=(20, 21, 25), line=(120, 116, 104), top=(9, 7, 5.5)))[kind]
    c = lambda q: np.array(q, np.float32)   # noqa: E731
    base = c(P["sky"][0]) + (c(P["sky"][1]) - c(P["sky"][0])) * np.clip(1 - EL * 1.6, 0, 1)[..., None] ** 1.6; hillh = .06 + .10 * _bumps(np.degrees(TH) + 400, seed + 9, 23.0); far = (EL < hillh * (1.5 if kind == "bare" else 1.0)); base = np.where(far[..., None], c(P["hill"]), base).astype(np.float32); g = EL < -.004; dist = np.where(g, eye / np.maximum(-EL, .004), 1e3); gx, gy = sx * dist, cy * dist; rows = []
    for L, col, top, wd in zip((27.0, 14.0, 7.6), P["rows"], P["top"], (9.0, 5.5, 3.4)):
        for sd in (-1, 1):
            with np.errstate(divide="ignore", invalid="ignore"):
                q = L / np.where(sx * sd > .02, sx * sd, np.nan)
            ok = np.isfinite(q) & (q < 260); q = np.where(ok, q, 0); rows.append((ok, cy * q, eye + EL * q, c(col), top, wd, seed + int(L) + (50 if sd > 0 else 0), q))
    lit = np.exp(-dist / 26) * np.exp(-(np.degrees(TH) / 24) ** 2) if kind == "night" else None; hz = c(P["sky"][1]) * .92
    def mk(i):                                                     # noqa: E306
        y = start + speed * i / 24.0; im = base.copy(); Y = gy + y; X = gx + bend * dist * dist * .0004; n = .5 + .5 * np.sin(X * 1.7 + np.sin(Y * .8) * 2) * np.sin(Y * 1.1 + X * .4); col = c(P["ground"]) * (.80 + .36 * n)[..., None]; rd = np.abs(X - .0 + 1.75) < 3.5; col = np.where(rd[..., None], c(P["road"]) * (.94 + .1 * n)[..., None], col); ln = (np.abs(X + 1.75) < .10) & (np.mod(Y, 9.0) < 3.4) | (np.abs(np.abs(X + 1.75) - 3.2) < .07); k = np.exp(-dist / 60)[..., None]; col = np.where((rd & ln)[..., None], c(P["line"]), col)
        if lit is not None:
            col = col * (1 + 7.0 * lit[..., None])
        im = np.where(g[..., None], col * k + hz * (1 - k), im)
        for ok, yy, zt, co, top, wd, sd, q in rows:
            v = yy + y; hh = top * (.35 + .65 * _bumps(v, sd, wd, .8)) * (.55 + .45 * _bumps(v, sd + 3, wd * .23)); hh = hh * np.clip((_bumps(v, sd + 7, wd * 2.1) - .26) * 7, 0, 1) ** .5; m = ok & (zt < hh) & (zt > 0); kk = np.exp(-q / 90)[..., None]; cc = co * (.62 + .45 * _bumps(v, sd + 5, .8) + .40 * _bumps(zt + .6 * np.sin(v * 1.7), sd + 6, .7) * np.clip(zt / 2, .2, 1))[..., None]
            if lit is not None:
                cc = cc * (1 + 5 * np.exp(-q / 22)[..., None] * np.exp(-(np.degrees(TH) / 26) ** 2)[..., None])
            im = np.where(m[..., None], cc * kk + hz * (1 - kk), im)
        return Image.fromarray(np.clip(im, 0, 255).astype("u1")).filter(ImageFilter.GaussianBlur(1.1))
    name = f"drv{kind}{speed}{a[0]}{seed}{start}"; return lambda t: (f"{name}-{int(t * 24)}", lambda: mk(int(t * 24)))


def stain(seed=4, size=(512, 512)):
    """A dark damp stain on a wall that slowly gets larger (no writing, nothing runs down, nothing else)."""
    w, h = size; X, Y = np.meshgrid(np.linspace(-1, 1, w), np.linspace(-1, 1, h)); r = np.random.default_rng(seed); N = sum(a * np.asarray(Image.fromarray(r.normal(0, 1, (n, n)).astype("f4")).resize((w, h), Image.BICUBIC)) for n, a in ((5, .17), (11, .10), (26, .055), (60, .03), (128, .018))); F = np.asarray(Image.fromarray(r.normal(0, 1, (170, 170)).astype("f4")).resize((w, h), Image.BICUBIC))
    def mk(i):                                                     # noqa: E306
        d = .42 + .16 * i / 24 - np.hypot(X * (1.05 - .1 * (Y > 0)), Y * np.where(Y > 0, .78, 1.15)) + N; m = np.clip(d * 5, 0, 1) * (.86 + .05 * F); rim = np.exp(-((d - .12) / .10) ** 2)
        c = np.dstack([38 - 14 * rim + 4 * F, 13 - 6 * rim + 2 * F, 12 - 6 * rim + 2 * F, m * 235]); return Image.fromarray(np.clip(c, 0, 255).astype("u1"), "RGBA")
    return lambda t: (f"stain{seed}-{min(int(t * 6), 48)}", lambda: mk(min(int(t * 6), 48) / 2))


def friends(size=(900, 600), seed=3):
    """An old holiday photograph: three friends seen from behind against a low sun."""
    def mk():
        w, h = size; X, Y = np.meshgrid(np.linspace(-1.5, 1.5, w), np.linspace(-1, 1, h)); k = np.clip((Y + 1) / 1.25, 0, 1)[..., None]; im = np.array([116, 128, 150.0]) * (1 - k) + np.array([252, 186, 112.0]) * k; d = np.hypot(X - .25, Y + .02); im = im + (np.array([255, 236, 190.0]) - im) * np.exp(-(d / .30) ** 2)[..., None]; hill = Y > .22 - .10 * np.sin(X * 1.7 + 1) - .05 * np.sin(X * 4.1); im = np.where(hill[..., None], np.array([92, 66, 52.0]) * (1.25 - .5 * Y[..., None]), im); im = Image.fromarray(np.clip(im, 0, 255).astype("u1")); q = ImageDraw.Draw(im); c = (44, 32, 34)
        def man(x, s, lean, legs):                                    # noqa: E306  seen from behind
            H = h * .56 * s; b = h * .93; P = lambda u, v: (x * w + u * H + lean * H * v, b - v * H); r = .062 * H; cx, cy = P(0, .925); q.ellipse((cx - r, cy - 1.18 * r, cx + r, cy + 1.18 * r), fill=c)   # noqa: E731
            q.polygon([P(-.03, .88), P(.03, .88), P(.045, .83), P(.125, .80), P(.145, .755), P(.115, .60), P(.105, .46), P(-.105, .46), P(-.115, .60), P(-.145, .755), P(-.125, .80), P(-.045, .83)], fill=c)
            for g in (-1, 1):
                q.polygon([P(g * .004, .48), P(g * .108, .48), P(g * (.085 + legs), .24), P(g * (.072 + legs), .02), P(g * (.10 + legs), 0), P(g * (.018 + legs), 0), P(g * (.022 + legs), .24)], fill=c)
            return P
        A, B, C = man(.32, 1.0, -.01, .02), man(.47, 1.06, .0, .035), man(.625, .97, .015, .015); lw = int(h * .034)
        for L in ((A(.12, .77), A(.25, .74), B(-.05, .79)), (B(-.12, .77), B(-.28, .80), A(.02, .80)), (B(.12, .77), B(.27, .76), C(-.02, .79)), (C(-.12, .77), C(-.24, .72), B(.04, .77)), (A(-.13, .76), A(-.175, .60), A(-.15, .45)), (C(.13, .76), C(.21, .66), C(.115, .55))):
            q.line(L, fill=c, width=lw, joint="curve"); [q.ellipse((x - lw / 2, y - lw / 2, x + lw / 2, y + lw / 2), fill=c) for x, y in L]
        im = im.filter(ImageFilter.GaussianBlur(1.6)); f = Image.new("RGB", (w + 80, h + 80), (232, 224, 206)); f.paste(im, (40, 40)); return f
    return lambda t: ("k04friends", mk)


def footprints(n=7, size=(1024, 1024), step=.0):
    """Small prints of bare feet in dust, one after the other (step = seconds between two; 0: all there)."""
    def mk(k):                                                     # noqa: E306
        im = Image.new("RGBA", size, (30, 22, 16, 0)); w, h = size
        for i in range(k):
            m = Image.new("L", (90, 150), 0); q = ImageDraw.Draw(m); q.ellipse((24, 84, 62, 146), fill=255); q.ellipse((18, 26, 72, 92), fill=255); q.rectangle((28, 66, 60, 112), fill=235); [q.ellipse((16 + 12 * j, 8 + 3 * abs(j - 1), 30 + 12 * j - j, 26 + 3 * abs(j - 1)), fill=255) for j in range(5)]
            m = m.transpose(Image.FLIP_LEFT_RIGHT) if i % 2 else m; m = m.rotate((-8 if i % 2 else 8) + 3 * math.sin(i * 2.1), Image.BICUBIC).filter(ImageFilter.GaussianBlur(1.5)); x = int(w / 2 - 45 + (28 if i % 2 else -28)); y = int(h - 150 - i * (h - 160) / max(n - 1, 1)); im.paste(Image.new("RGBA", m.size, (34, 25, 18, 255)), (x, y), m)
        return im
    return lambda t: (f"foot{n}{min(int(t / step), n) if step else n}", lambda: mk(min(int(t / step), n) if step else n))


def mattress(s):
    """A sleeping place on the floor: pillow at -y (the head), a blanket over the foot half."""
    s.box(-.43, -.98, .0, .43, .98, .13, s.plain("mbase", "#cfc6b4", .9), "back", .045); s.box(-.29, -.94, .13, .29, -.56, .22, s.plain("mpillow", "#ded8ca", .9), "back", .042); s.cloth(-.49, -.12, .49, 1.02, .17, s.plain("mblanket", "#5a3b33", .95), "back", drop=.13, wave=.05, seed=5)


def chest(s):
    """A small old wooden box with a rounded lid, iron bands and earth on it (.52 x .32 x .34)."""
    w, w2, i, e = s.plain("cwood", "#4a3220", .8), s.plain("cwood2", "#3a2718", .85), s.plain("ciron", "#2a2522", .55, .5), s.plain("cearth", "#3b2a1c", .98); s.box(-.25, -.15, .0, .25, .15, .20, w, "back", .008); s.box(-.262, -.162, .0, .262, .162, .03, w2, "back", .006); s.box(-.262, -.162, .185, .262, .162, .205, w2, "back", .005)
    a = np.linspace(0, np.pi, 15); P = [(x, .158 * np.cos(t), .205 + .115 * np.sin(t)) for x in (-.255, .255) for t in a]; n = len(a); s.mesh("lid", P, [(k, k + 1, n + k + 1, n + k) for k in range(n - 1)] + [tuple(range(n - 1, -1, -1)), tuple(range(n, 2 * n))], w, "back")
    for x in (-.17, .17):
        s.box(x - .02, -.157, .0, x + .02, .157, .205, i, "back", .003); P = [(x + d, .164 * np.cos(t), .205 + .121 * np.sin(t)) for d in (-.02, .02) for t in a]; s.mesh("band", P, [(k, k + 1, n + k + 1, n + k) for k in range(n - 1)], i, "back")
    s.box(-.035, -.176, .15, .035, -.158, .235, i, "back", .004); r = np.random.default_rng(4)
    for _ in range(16):
        x, y = r.uniform(-.24, .24), r.uniform(-.12, .12); h = .205 + .112 * np.sqrt(max(0, 1 - (y / .158) ** 2)); q = r.uniform(.010, .026); s.box(x - q, y - q * .8, h - .006, x + q, y + q * .8, h + q * .5, e, "back", q * .24)


if __name__ == "__main__":
    make() if len(sys.argv) < 2 else [from_blender("k04_" + n, globals()[n]) for n in sys.argv[1:]]
