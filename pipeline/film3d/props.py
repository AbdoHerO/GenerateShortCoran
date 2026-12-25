"""Things the actors hold or move (doors, phones, letters, lanterns ...), in the npz format of docs/story_films/ENGINE.md, with one rigid part.

  $BP -I pipeline/film3d/props.py [name ...]      builds the missing ones (or the named ones) into data/actors3d/lib/
Models: Poly Haven (CC0), decimated; the simple ones are made here. Local axes: x right, y away from the reader, z up; the origin is where the hand or the hinge is.
"""
import json
import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import numpy as np

LIB = Path(__file__).resolve().parent.parent.parent / "data" / "actors3d" / "lib"


def write(name, parts):
    """parts = [dict(name, pos, nrm, uv, idx, col, rough, kind, tex=None, cutout=False)]"""
    P, N, U, I, info, n, k = [], [], [], [], [], 0, 0
    for q in parts:
        P.append(q["pos"]); N.append(q["nrm"]); U.append(q["uv"]); I.append(np.asarray(q["idx"]) + n); info.append({a: q.get(a) for a in ("name", "tex", "rough", "kind", "cutout", "emit") if q.get(a) is not None} | {"col": list(q.get("col", (1, 1, 1))), "first": k, "count": len(q["idx"])}); n += len(q["pos"]); k += len(q["idx"])
    LIB.mkdir(parents=True, exist_ok=True); np.savez(LIB / f"{name}.npz", pos=np.concatenate(P).astype("f4"), nrm=np.concatenate(N).astype("f4"), uv=np.concatenate(U).astype("f4"), idx=np.concatenate(I).astype("u4"), parts=json.dumps(info), height=1.0); print(name, n, "points", k, "triangles", flush=True)


def box(x0, y0, z0, x1, y1, z1, bevel=0.0, **k):
    """A box with flat faces (uv 0..1 on every face), slightly bevelled when asked."""
    P, N, U, I = [], [], [], []; b = bevel; c = np.array([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2]); h = np.array([x1 - x0, y1 - y0, z1 - z0]) / 2
    for ax in range(3):
        for s in (-1, 1):
            n = np.zeros(3); n[ax] = s; a, d = (ax + 1) % 3, (ax + 2) % 3
            if ax == 1:
                a, d = 0, 2
            elif ax == 0:
                a, d = 1, 2
            q = []
            for u, v in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
                p = c.copy(); p[ax] += s * h[ax]; p[a] += u * (h[a] - b); p[d] += v * (h[d] - b); q.append(p)
            i = len(P); P += q; N += [n] * 4; U += [(0, 0), (1, 0), (1, 1), (0, 1)] if (s < 0) == (ax == 1) else [(1, 0), (0, 0), (0, 1), (1, 1)]; I += [(i, i + 1, i + 2), (i, i + 2, i + 3)]
    return dict(pos=np.array(P), nrm=np.array(N, float), uv=np.array(U, float), idx=np.array(I), **k)


def tube(pts, r, n=14, **k):
    """A round thing along points with a radius at each (bottle, torch, handle)."""
    pts, r = np.asarray(pts, float), np.asarray(r, float); d = np.gradient(pts, axis=0); d /= np.linalg.norm(d, axis=1)[:, None]; ref = np.array([0, 0, 1.0]) if abs(d[0][2]) < .9 else np.array([1.0, 0, 0]); P, N, U = [], [], []
    for i, (p, q) in enumerate(zip(pts, r)):
        a = np.cross(d[i], ref); a /= np.linalg.norm(a); b = np.cross(d[i], a)
        for j in range(n + 1):
            t = 2 * math.pi * j / n; v = a * math.cos(t) + b * math.sin(t); P.append(p + v * q); N.append(v); U.append((j / n, i / (len(pts) - 1)))
    I = [t for i in range(len(pts) - 1) for j in range(n) for t in ((i * (n + 1) + j, i * (n + 1) + j + 1, (i + 1) * (n + 1) + j), (i * (n + 1) + j + 1, (i + 1) * (n + 1) + j + 1, (i + 1) * (n + 1) + j))]
    for e, s in ((0, -1), (len(pts) - 1, 1)):                      # closed ends
        c = len(P); P.append(pts[e]); N.append(d[e] * s); U.append((.5, .5)); P += [P[e * (n + 1) + j] for j in range(n + 1)]; N += [d[e] * s] * (n + 1); U += [(.5, .5)] * (n + 1); I += [(c, c + 1 + j, c + 2 + j) for j in range(n)]
    return dict(pos=np.array(P), nrm=np.array(N), uv=np.array(U, float), idx=np.array(I), **k)


def haven(name, model, h=None, longest=None, tris=9000, origin=(.5, .5, 0), rz=0.0, tex=1024, only=None):
    """A Poly Haven model as a thing: h / longest = its size in metres; origin = where its 0 is, in parts of its box."""
    import bpy
    import stage
    from PIL import Image
    bpy.ops.wm.read_factory_settings(use_empty=True); S = stage.Set.__new__(stage.Set); S._models = {}; obs, size = S.load(model); obs = [o for o in obs if not only or any(w in o.name for w in only)]; parts, total = [], sum(len(o.data.polygons) for o in obs); co, si = math.cos(math.radians(rz)), math.sin(math.radians(rz)); Rz = np.array([[co, -si, 0], [si, co, 0], [0, 0, 1.0]]); done = {}
    for o in obs:
        bpy.context.scene.collection.objects.link(o)
        if total * 2 > tris:
            m = o.modifiers.new("d", "DECIMATE"); m.ratio = min(1.0, tris / (total * 2))
        dg = bpy.context.evaluated_depsgraph_get(); e = o.evaluated_get(dg); me = e.to_mesh(); me.calc_loop_triangles(); L = np.zeros(len(me.loop_triangles) * 3, int); me.loop_triangles.foreach_get("loops", L); V = np.zeros(len(me.loops), int); me.loops.foreach_get("vertex_index", V); c = np.zeros(len(me.vertices) * 3); me.vertices.foreach_get("co", c); c = c.reshape(-1, 3) @ Rz.T
        n = np.zeros(len(me.loops) * 3); me.corner_normals.foreach_get("vector", n); n = n.reshape(-1, 3) @ Rz.T; uv = np.zeros(len(me.loops) * 2)
        if me.uv_layers:
            me.uv_layers[0].uv.foreach_get("vector", uv)
        uv = uv.reshape(-1, 2); mi = np.zeros(len(me.loop_triangles), int); me.loop_triangles.foreach_get("material_index", mi)
        for k in np.unique(mi):
            mat = o.data.materials[k] if len(o.data.materials) else None; lo = L.reshape(-1, 3)[mi == k].ravel(); q = np.round(np.c_[c[V[lo]], n[lo], uv[lo]], 5); q, inv = np.unique(q, axis=0, return_inverse=True); col, rough, metal, file = (1, 1, 1), .6, 0, None
            if mat and mat.use_nodes:
                b = next((x for x in mat.node_tree.nodes if x.type == "BSDF_PRINCIPLED"), None); lk = b.inputs["Base Color"].links if b else ()
                if lk:
                    nd = lk[0].from_node
                    while nd.type != "TEX_IMAGE" and any(i.links for i in nd.inputs):
                        nd = next(i for i in nd.inputs if i.links).links[0].from_node
                    if nd.type == "TEX_IMAGE":
                        src = bpy.path.abspath(nd.image.filepath); file = f"p_{name}_{len(done)}.jpg" if src not in done else done[src]
                        if src not in done:
                            Image.open(src).convert("RGB").resize((tex, tex), Image.LANCZOS).save(LIB / file, quality=90); done[src] = file
                elif b:
                    col = tuple(b.inputs["Base Color"].default_value[:3]); rough = b.inputs["Roughness"].default_value
            parts.append(dict(name=(mat.name if mat else o.name), pos=q[:, :3], nrm=q[:, 3:6], uv=q[:, 6:8], idx=inv.reshape(-1, 3), col=col, rough=float(rough), kind="thing", tex=file))
    A = np.concatenate([q["pos"] for q in parts]); lo, hi = A.min(0), A.max(0); s = h / (hi[2] - lo[2]) if h else longest / (hi - lo).max() if longest else 1.0
    for q in parts:
        q["pos"] = (q["pos"] - lo - (hi - lo) * np.array(origin)) * s
    write(name, parts)


def ring(cx, cy, z, r, n=5, a0=18.0):
    return [(cx + r * math.cos(math.radians(a0 + 360 * i / n)), cy + r * math.sin(math.radians(a0 + 360 * i / n)), z) for i in range(n)]


def pad(w, d, h, z, y=0.0, crown=.03, tilt=0.0, up=False, **k):
    """A soft cushion w x d x h, rounded at the edges; up=True: it stands (a chair's back)."""
    n = 18; u = np.linspace(-1, 1, n); U, V = np.meshgrid(u, u, indexing="ij"); e = np.clip(1 - np.maximum(abs(U), abs(V)) ** 6, 0, 1) ** .4; q = lambda s: np.stack([U * w / 2 * (1 - .06 * (abs(V) ** 4)), V * d / 2 * (1 - .06 * (abs(U) ** 4)), s * (h / 2 * e + crown * (1 - U ** 2) * (1 - V ** 2) * (s > 0))], -1).reshape(-1, 3); i = np.arange(n - 1)[:, None] * n + np.arange(n - 1); f = np.stack([i, i + n, i + n + 1, i, i + n + 1, i + 1], -1).reshape(-1, 3)   # noqa: E731
    P = np.concatenate([q(1), q(-1)]); I = np.concatenate([f, f[:, ::-1] + n * n]); P = np.stack([P[:, 0], -P[:, 2], P[:, 1]], -1) if up else P; a = math.radians(tilt); P = np.stack([P[:, 0], P[:, 1] * math.cos(a) - P[:, 2] * math.sin(a), P[:, 1] * math.sin(a) + P[:, 2] * math.cos(a)], -1) + [0, y, z]; N = np.zeros_like(P); t = P[I]; g = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0]); [np.add.at(N, I[:, j], g) for j in range(3)]; N /= np.linalg.norm(N, axis=1)[:, None] + 1e-12
    return dict(pos=P, nrm=N, uv=np.tile(np.stack([U, V], -1).reshape(-1, 2) * .5 + .5, (2, 1)), idx=I, **k)


def office_chair(seat=.47):
    """Its middle at 0, 0; one sits facing -y (like an actor at rz 0)."""
    f, m = dict(col=(.035, .037, .042), rough=.85, kind="cloth"), dict(col=(.02, .02, .023), rough=.4, kind="thing"); return [pad(.50, .48, .07, seat - .045, name="seat", **f), pad(.46, .58, .06, seat + .40, y=.27, tilt=-9, up=True, crown=.015, name="back", **f), tube([(0, 0, .09), (0, 0, seat - .08)], [.028, .028], name="column", **m), box(-.035, .10, seat - .10, .035, .30, seat - .08, name="arm", **m), box(-.03, .275, seat - .10, .03, .30, seat + .22, name="arm2", **m), *[tube([(0, 0, .10), (x * .93, y * .93, .065)], [.024, .017], name="leg", **m) for x, y, _ in ring(0, 0, 0, .30)], *[tube([(x - .014, y, .027), (x + .014, y, .027)], [.027, .027], name="wheel", **m) for x, y, _ in ring(0, 0, 0, .30)]]


def notebook(open_=108):
    """A dark laptop, open; its middle at 0, 0, the user at -y; part "face" = the screen (.33 x .21 m)."""
    k = dict(col=(.018, .019, .022), rough=.38, kind="thing"); a = math.radians(open_ - 90); c, q = math.cos(a), math.sin(a); base = box(-.172, -.12, 0, .172, .12, .016, bevel=.002, name="case", **k); keys = [box(-.155 + .0262 * i, .068 - .026 * j, .016, -.155 + .0262 * i + .022, .068 - .026 * j + .021, .0185, name="keys", col=(.035, .037, .042), rough=.6, kind="thing") for j in range(5) for i in range(12)]; pad_ = box(-.05, -.105, .016, .05, -.05, .0166, name="keys", col=(.03, .031, .035), rough=.3, kind="thing")
    lid = box(-.172, 0, 0, .172, .008, .225, bevel=.002, name="case", **k); face = dict(name="face", pos=np.array([(-.164, -.0006, .012), (.164, -.0006, .012), (.164, -.0006, .217), (-.164, -.0006, .217)]), nrm=np.array([(0, -1, 0)] * 4, float), uv=np.array([(0, 0), (1, 0), (1, 1), (0, 1)], float), idx=np.array([(0, 1, 2), (0, 2, 3)]), col=(.004, .004, .005), rough=.2, kind="thing")
    for m in (lid, face):
        P, N = m["pos"], m["nrm"]; m["pos"] = np.stack([P[:, 0], P[:, 1] * c + P[:, 2] * q + .118, -P[:, 1] * q + P[:, 2] * c + .012], -1); m["nrm"] = np.stack([N[:, 0], N[:, 1] * c + N[:, 2] * q, -N[:, 1] * q + N[:, 2] * c], -1)
    return [base, *keys, pad_, lid, face]


DARK, METAL = (.012, .013, .016), (.30, .31, .33)
P = {
    "_quad": lambda: write("_quad", [dict(name="face", pos=np.array([(-.5, 0, -.5), (.5, 0, -.5), (.5, 0, .5), (-.5, 0, .5)]), nrm=np.array([(0, -1, 0)] * 4, float), uv=np.array([(0, 0), (1, 0), (1, 1), (0, 1)], float), idx=np.array([(0, 1, 2), (0, 2, 3)]), rough=.55, kind="thing")]),
    "phone": lambda: write("phone", [box(-.036, -.0045, -.075, .036, .0045, .075, name="case", col=DARK, rough=.3, kind="thing"), dict(name="face", pos=np.array([(-.033, -.0052, -.071), (.033, -.0052, -.071), (.033, -.0052, .071), (-.033, -.0052, .071)]), nrm=np.array([(0, -1, 0)] * 4, float), uv=np.array([(0, 0), (1, 0), (1, 1), (0, 1)], float), idx=np.array([(0, 1, 2), (0, 2, 3)]), col=(.02, .02, .025), rough=.2, kind="thing")]),
    "torch": lambda: write("torch", [tube([(0, .09, 0), (0, -.05, 0), (0, -.075, 0), (0, -.10, 0), (0, -.115, 0)], [.014, .014, .022, .025, .025], name="body", col=(.03, .03, .034), rough=.35, kind="thing"), tube([(0, -.114, 0), (0, -.1165, 0)], [.022, .022], name="glass", col=(1, .95, .85), rough=.2, kind="thing")]),
    "letter": lambda: write("letter", [box(-.105, -.0006, -.148, .105, .0006, .148, name="face", col=(.82, .78, .70), rough=.85, kind="thing")]),
    "envelope": lambda: write("envelope", [box(-.11, -.0015, -.06, .11, .0015, .06, name="face", col=(.62, .52, .38), rough=.85, kind="thing")]),
    "note": lambda: write("note", [box(-.05, -.0005, -.035, .05, .0005, .035, name="face", col=(.85, .82, .75), rough=.85, kind="thing")]),
    "book": lambda: write("book", [box(-.09, -.02, -.13, .09, .02, .13, name="cover", col=(.10, .035, .022), rough=.6, kind="leather"), box(-.086, -.0165, -.126, .0915, .0165, .126, name="paper", col=(.62, .54, .40), rough=.9, kind="thing")]),
    "door": lambda: write("door", [box(0, -.02, 0, .86, .02, 2.04, name="wood", col=(.28, .19, .12), rough=.55, kind="thing"), *[box(.12, -.026, a, .74, .026, b, name="panel", col=(.23, .15, .09), rough=.55, kind="thing") for a, b in ((.22, .92), (1.10, 1.84))], tube([(.79, -.07, 1.0), (.79, .07, 1.0)], [.011, .011], name="lock", col=METAL, rough=.3, kind="thing"), tube([(.79, -.065, 1.0), (.68, -.065, 1.0)], [.010, .009], name="handle", col=METAL, rough=.3, kind="thing"), tube([(.79, .065, 1.0), (.68, .065, 1.0)], [.010, .009], name="handle2", col=METAL, rough=.3, kind="thing")]),
    "cup": lambda: write("cup", [tube([(0, 0, 0), (0, 0, .001), (0, 0, .095)], [.0, .036, .042], n=20, name="cup", col=(.72, .70, .66), rough=.4, kind="thing")]),
    "paper_cup": lambda: write("paper_cup", [tube([(0, 0, 0), (0, 0, .001), (0, 0, .11)], [.0, .029, .041], n=20, name="cup", col=(.62, .60, .55), rough=.7, kind="thing"), tube([(0, 0, .03), (0, 0, .075)], [.0335, .0385], n=20, name="sleeve", col=(.25, .15, .08), rough=.9, kind="thing"), tube([(0, 0, .108), (0, 0, .118)], [.043, .040], n=20, name="lid", col=(.05, .05, .05), rough=.4, kind="thing")]),
    "notebook": lambda: write("notebook", notebook()), "photo": lambda: write("photo", [box(-.075, -.0005, -.05, .075, .0005, .05, name="face", col=(.8, .78, .74), rough=.35, kind="thing")]), "button": lambda: write("button", [box(-.018, -.006, -.03, .018, .006, .03, bevel=.002, name="case", col=(.02, .02, .022), rough=.35, kind="thing"), tube([(0, -.005, .006), (0, -.0095, .006)], [.0095, .0085], name="key", col=(.65, .03, .02), rough=.35, kind="thing")]),
    "office_chair": lambda: write("office_chair", office_chair()), "school_chair": lambda: haven("school_chair", "SchoolChair_01", h=.82, rz=0), "dining_chair": lambda: haven("dining_chair", "dining_chair_02", h=.88), "wood_chair": lambda: haven("wood_chair", "painted_wooden_chair_02", h=.88),
    "lantern": lambda: haven("lantern", "wooden_lantern_01", h=.34, origin=(.5, .5, 1.0)), "oil_lamp": lambda: haven("oil_lamp", "vintage_oil_lamp", h=.36, origin=(.5, .5, 0)), "laptop": lambda: haven("laptop", "classic_laptop", longest=.36),
    "shovel": lambda: haven("shovel", "rusted_spade_01", longest=1.25), "suitcase": lambda: haven("suitcase", "vintage_suitcase", longest=.6, origin=(.5, .5, 1.0)), "chair": lambda: haven("chair", "WoodenChair_01", h=.95), "camera": lambda: haven("camera", "Camera_01", longest=.16),
}

if __name__ == "__main__":
    for n in sys.argv[1:] or [k for k in P if not (LIB / f"{k}.npz").exists()]:
        P[n]()
