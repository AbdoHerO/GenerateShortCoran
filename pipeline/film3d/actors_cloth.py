"""Cloth for the garments that no pack has: falls once on the standing body in Blender (bpy as a module), then it is an ordinary skinned piece."""
import numpy as np


def drape(garments, body, frames=70, fps=24, sub=0, gravity=1.0):
    """garments: list of dict(x, polys, pin (n,) 0..1, grow=0 share of spare cloth, mass, stiff, bend, dist); body: list of (x, tri) to fall on.
    -> list of new x (same vertices). The pinned vertices stay."""
    import hashlib
    from actors_base import DATA
    h = hashlib.md5(repr((frames, fps, gravity)).encode())
    for g in garments: h.update(repr(sorted((k, v) for k, v in g.items() if k not in ("x", "polys", "pin"))).encode()); [h.update(np.round(np.asarray(g[k], float), 5).tobytes()) for k in ("x", "pin")]; h.update(repr(len(g["polys"])).encode())
    for x, tri in body: h.update(np.round(x, 5).tobytes())
    keep = DATA / "_cloth" / f"{h.hexdigest()}.npz"
    if keep.exists(): z = np.load(keep); return [z[f"a{i}"] for i in range(len(garments))]
    import bpy
    sc = bpy.context.scene
    for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)
    sc.render.fps = fps; sc.frame_start, sc.frame_end = 1, frames; sc.gravity = (0, 0, -9.81 * gravity)

    def obj(n, x, f):
        me = bpy.data.meshes.new(n); me.from_pydata(np.asarray(x).tolist(), [], [list(map(int, p)) for p in f]); me.update(); o = bpy.data.objects.new(n, me); sc.collection.objects.link(o); return o
    for k, (x, tri) in enumerate(body):
        o = obj(f"body{k}", x, tri); o.modifiers.new("hit", "COLLISION"); c = o.collision; c.thickness_outer, c.thickness_inner, c.cloth_friction, c.damping = .004, .03, 14, .5
    out = []
    for k, g in enumerate(garments):
        o = obj(f"cloth{k}", g["x"], g["polys"]); v = o.vertex_groups.new(name="pin"); pin = np.asarray(g["pin"], float)
        for i in np.nonzero(pin > .001)[0]: v.add([int(i)], float(pin[i]), "REPLACE")
        m = o.modifiers.new("cloth", "CLOTH"); s = m.settings; s.quality = g.get("q", 6); s.mass = g.get("mass", .3); s.air_damping = g.get("air", 1.5); s.bending_model = "ANGULAR"; s.vertex_group_mass = "pin"; s.pin_stiffness = 1.0
        t = g.get("stiff", 12); s.tension_stiffness = s.compression_stiffness = t; s.shear_stiffness = t * .5; s.bending_stiffness = g.get("bend", .1); s.tension_damping = s.compression_damping = 8; s.bending_damping = .5
        s.shrink_min = s.shrink_max = -g.get("grow", 0.0); c = m.collision_settings; c.collision_quality = g.get("cq", 3); c.distance_min = g.get("dist", .005); c.use_self_collision = bool(g.get("self", False)); c.self_distance_min = .004; m.point_cache.frame_start, m.point_cache.frame_end = 1, frames
        if g.get("inflate"): s.use_pressure = True; s.uniform_pressure_force = g["inflate"]
        out.append(o)
    for f in range(1, frames + 1): sc.frame_set(f)
    dg = bpy.context.evaluated_depsgraph_get(); r = []
    for o in out:
        e = o.evaluated_get(dg); me = e.to_mesh(); a = np.zeros(len(me.vertices) * 3); me.vertices.foreach_get("co", a); r.append(a.reshape(-1, 3).copy()); e.to_mesh_clear()
    keep.parent.mkdir(parents=True, exist_ok=True); np.savez_compressed(keep, **{f"a{i}": a for i, a in enumerate(r)}); return r


def relax(x, tri, times=2, k=.5, fixed=None):
    """Taubin smoothing: takes the small noise of the simulation away without making the cloth smaller."""
    from actors_mesh import adjacency
    a = adjacency(np.asarray(tri), len(x)); d = np.maximum(1, np.asarray(a.sum(1)).ravel())[:, None]; free = np.ones((len(x), 1)) if fixed is None else 1 - np.asarray(fixed, float).reshape(-1, 1)
    for _ in range(times):
        for s in (k, -k * 1.04): x = x + free * s * ((a @ x) / d - x)
    return x


def push_out(x, bx, btri, gap=.004, near=.05, tri=None):
    """Moves cloth points that lie inside (or closer than gap to) the closed surface below them out of it, along the surface's normal.
    With `tri` (the cloth's own triangles) only surface that looks the same way counts: an arm does not push the cloth of the trunk."""
    from scipy.spatial import cKDTree
    from actors_mesh import vnormals
    n = vnormals(bx, btri); used = np.unique(btri); t = cKDTree(bx[used]); K = 4 if tri is None else 10; d, i = t.query(x, k=K, distance_upper_bound=near); x = x.copy()
    fin = np.isfinite(d); i = np.where(fin, i, 0); w = np.where(fin, 1 / (np.where(fin, d, 1) + 1e-4), 0)
    if tri is not None: c = vnormals(x, tri); w = w * np.clip(np.einsum("nki,ni->nk", n[used][i], c) - .15, 0, 1); w = np.where(w >= np.sort(w, 1)[:, -4:-3], w, 0)
    s = w.sum(1); ok = s > 1e-9; w = w / np.maximum(s, 1e-9)[:, None]
    P = (bx[used][i] * w[..., None]).sum(1); N = (n[used][i] * w[..., None]).sum(1); N /= np.maximum(1e-9, np.linalg.norm(N, axis=1, keepdims=True)); h = ((x - P) * N).sum(1); m = ok & (h < gap); x[m] += N[m] * (gap - h[m])[:, None]; return x


def despike(x, tri, far=.018, rounds=4):
    """Single points that the simulation threw out of the cloth go back between their neighbours."""
    from actors_mesh import adjacency
    a = adjacency(np.asarray(tri), len(x)); d = np.maximum(1, np.asarray(a.sum(1)).ravel())[:, None]; e = np.linalg.norm(x[tri[:, 0]] - x[tri[:, 1]], axis=1); far = max(far, 1.5 * np.median(e))
    for _ in range(rounds): m = (a @ x) / d; b = np.linalg.norm(x - m, axis=1) > far; x = np.where(b[:, None], m, x)
    return x


def seat(x, bx, btri, share, gap=.003):
    """Lays points down on a surface (share 0..1 of the way): the seam of a hood, the edge of a pocket."""
    from scipy.spatial import cKDTree
    from actors_mesh import vnormals
    n = vnormals(bx, btri); used = np.unique(btri); d, i = cKDTree(bx[used]).query(x, k=4); w = 1 / (d + 1e-4); w /= w.sum(1, keepdims=True); P = (bx[used][i] * w[..., None]).sum(1); N = (n[used][i] * w[..., None]).sum(1)
    N /= np.maximum(1e-9, np.linalg.norm(N, axis=1, keepdims=True)); h = ((x - P) * N).sum(1); return x + N * ((gap - h) * np.asarray(share))[:, None]
