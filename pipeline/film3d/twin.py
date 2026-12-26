"""Two faces lying in exactly the same plane shade each other: a black patch in the baked picture. This finds the ones a camera of the place can see.
python -I -X utf8 pipeline/film3d/twin.py <set> [...]"""
import math
import sys
from collections import defaultdict
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import bpy  # noqa: E402
import numpy as np  # noqa: E402
from mathutils import Vector  # noqa: E402


def look(name):
    import stage
    S = stage.Set(name); G = defaultdict(list); bpy.context.view_layer.update()
    for o in S.sc.objects:
        if o.type != "MESH" or len(o.data.polygons) > 4000:
            continue
        M = o.matrix_world; R = M.to_3x3()
        for p in o.data.polygons:
            n = (R @ p.normal).normalized(); k = max(range(3), key=lambda i: abs(n[i]))
            if abs(n[k]) < .9999 or p.area < .002:
                continue
            V = np.array([M @ o.data.vertices[i].co for i in p.vertices]); a = [i for i in range(3) if i != k]; G[k, n[k] > 0, round(float(V[:, k].mean()) * 2e4)].append((V[:, a].min(0), V[:, a].max(0), float(V[:, k].mean()), o))
    dg = bpy.context.evaluated_depsgraph_get(); out = {}
    for (k, up, _), F in G.items():
        for i in range(len(F)):
            for j in range(i):
                A, B = F[i], F[j]; lo, hi = np.maximum(A[0], B[0]), np.minimum(A[1], B[1])
                if A[3] is B[3] or (hi - lo).min() < .008 or (hi - lo).prod() < .002:
                    continue
                n = Vector([0, 0, 0]); n[k] = 1 if up else -1; seen = {}
                for shot, q in S.m.SHOTS.items():
                    p, tg, fov = Vector(q[0]), Vector(q[1]), q[2]; f = (tg - p).normalized(); r = f.cross(Vector((0, 0, 1))).normalized(); u = r.cross(f); c = 0
                    for s in (.15, .4, .6, .85):
                        for t in (.15, .4, .6, .85):
                            a = [w for w in range(3) if w != k]; c3 = Vector([0, 0, 0]); c3[k] = A[2]; c3[a[0]] = lo[0] + (hi[0] - lo[0]) * s; c3[a[1]] = lo[1] + (hi[1] - lo[1]) * t; d = c3 - p; z = d.dot(f)
                            if z < .1 or (p - c3).dot(n) <= 0 or abs(d.dot(r) / z) > math.tan(math.radians(fov) / 2) * 1.25 or abs(d.dot(u) / z) > math.tan(math.radians(fov) / 2) * .72:
                                continue
                            hit, at, *_ = S.sc.ray_cast(dg, p, d.normalized()); c += bool(hit and (at - c3).length < .012)
                    if c:
                        seen[shot] = c
                if seen:
                    K = (A[3].name.split(".")[0], B[3].name.split(".")[0], "xyz"[k], "+" if up else "-", round(A[2], 3)); out.setdefault(K, (lo.round(2).tolist(), hi.round(2).tolist(), seen))
    print(f"TWIN {name}: {len(out)}"); [print("  ", K, *v) for K, v in list(out.items())[:40]]


if __name__ == "__main__":
    for w in sys.argv[1:]:
        look(w)
