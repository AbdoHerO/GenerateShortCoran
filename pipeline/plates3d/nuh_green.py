"""A later time: wide green land under a clear morning (Part 7, «حتى ملأوا أقطار الأرض ونواحيها», 37:77-79). Low hills of grass, thorn trees, far blue hills.

g3: from a low rise, very wide; the animals graze far off (sprites, herd.py). g4: in the grass, another side of the same land. e3: the open grass where his light is.
Nobody, no house, no path: the sources say no more than that they filled the land.
"""
import math

import numpy as np

import lib3d
import nuh_town as n
import village3d as v
from cove import good_grass
from lib3d import attr, bpy, fbm, mixc, nodes, recolor

SEA, GRID = False, (-40, -10)
ss = lambda q: np.clip(q, 0, 1) ** 2 * (3 - 2 * np.clip(q, 0, 1))             # noqa: E731


def ground(x, y):
    x, y = np.asarray(x, float), np.asarray(y, float); d = np.hypot(x, y); roll = 15 * (fbm(x * .0105 + 4, y * .0105 + 7, 3) - .5) * ss((d - 16) / 70) + 30 * (fbm(x * .0032 + 1, y * .0032 + 3, 3) - .5) * ss((d - 150) / 300)
    return 3.4 * np.exp(-(d / 20) ** 2) + roll + .22 * (fbm(x * .16 + 3, y * .16 + 8, 3) - .5) + .05 * (fbm(x * .9 + 4, y * .9, 3) - .5)


_g = lambda x, y: float(ground(np.array([float(x)]), np.array([float(y)]))[0])  # noqa: E731


def view(c, to, hz, fov, over, up):
    z = _g(*c) + up; k = math.hypot(to[0] - c[0], to[1] - c[1]); return ((*c, z), (*to, z - k * (1 - 2 * hz) * math.tan(math.radians(fov / 2))), fov, over)


SHOTS = {
    "g3": view((0.0, 0.0), (6.0, 60.0), .34, 52, (1.74, 1.20), 2.4),
    "g4": view((-26.0, 14.0), (20.0, 58.0), .40, 52, (1.80, 1.18), 1.35),
    "e3": view((14.0, 16.0), (-6.0, 50.0), .42, 54, (2.00, 1.28), 1.85),
}
MARKS = {"e3": [(8.4, 1.4)], "g3": [(50, -6), (80, 8)]}


def meadow():
    """Short grass seen from far: green, drier on the backs of the hills, the earth between."""
    mat = bpy.data.materials.new("meadow"); N, L = nodes(mat); b = N["Principled BSDF"]; b.inputs["Roughness"].default_value = .96; b.inputs["Specular IOR Level"].default_value = .10
    a, c = v._box(N, L, "dirt_floor_diff.jpg", .30), v._box(N, L, "rocky_terrain_02_diff.jpg", .055, rot=(0, 0, .8)); bw = N.new("ShaderNodeRGBToBW"); L.new(mixc(N, L, .5, a, c), bw.inputs[0]); g = lib3d.ramp(N, L, bw.outputs[0], [(.05, (.040, .056, .018)), (.22, (.105, .135, .042)), (.50, (.21, .235, .085))])
    dry = lib3d.ramp(N, L, bw.outputs[0], [(.05, (.10, .075, .040)), (.25, (.26, .20, .105)), (.55, (.42, .34, .19))]); col = mixc(N, L, attr(N, "dry"), g, dry); L.new(col, b.inputs["Base Color"]); L.new(v._bump(N, L, v._noise(N, L, 9.0, 6), .8, .10), b.inputs["Normal"]); return mat


def build(s):
    import sys
    n.seen = lambda *a, **k: 1.0; u = np.linspace(-1, 1, 900); q = np.sign(u) * (70 * np.abs(u) + 4200 * np.abs(u) ** 6); X, Y = np.meshgrid(q, q + 26, indexing="ij"); Z = ground(X, Y)
    g = lib3d.mesh_grid("land", X, Y, Z, {"dry": np.clip((fbm(X * .035 + 5, Y * .035, 5) - .52) / .22 + .5 * np.clip((fbm(X * .5, Y * .5 + 4, 4) - .55) / .2, 0, 1), 0, 1) * .62}); g.data.materials.append(meadow()); s.add(g, "back")
    mat = bpy.data.materials.new("far"); b = nodes(mat)[0]["Principled BSDF"]; b.inputs["Base Color"].default_value = (.075, .105, .090, 1); b.inputs["Roughness"].default_value = 1
    for k, (dist, hgt) in enumerate(((1900, 110), (3000, 260))):
        a, r = np.linspace(-3.14, 3.14, 900), np.linspace(0, 1, 18); A, RR = np.meshgrid(a, r, indexing="ij"); tp = hgt * (.15 + 1.1 * fbm(np.cos(A) * 5 + 31 * k + 3, np.sin(A) * 5 + 2.2 * k + 5, 5)); R = dist * (1 + .20 * RR); h = lib3d.mesh_grid(f"ghill{k}", np.sin(A) * R, np.cos(A) * R, tp * np.sin(np.pi * RR) - 8); h.data.materials.append(mat); s.add(h, "back")
    rg = np.random.default_rng(6); cams = [c for k, c in SHOTS.items() if k in sys.argv] or list(SHOTS.values())
    for k in range(46):                                                                       # trees: single ones and loose groups, none near the lens; a layer of their own, so that no crown is torn where the land ends behind it
        x, y = rg.uniform(-170, 170), rg.uniform(34, 330); f = fbm(np.array([x * .02 + 3]), np.array([y * .02 + 8]), 3)[0]
        if f > .47 and min(math.hypot(x - c[0][0], y - c[0][1]) for c in SHOTS.values()) > 34:
            n.thorn(s, x, y, rg.uniform(3.2, 5.2), k, "trees")
    tpl = good_grass(s.load("grass_medium_01")); recolor(tpl, .62, (.50, .68, .20, 1), 2.7); marks = [(c[0][0] + d * f[0] + w * f[1], c[0][1] + d * f[1] - w * f[0]) for k, c in SHOTS.items() for f in [((c[1][0] - c[0][0]) / math.dist(c[0][:2], c[1][:2]), (c[1][1] - c[0][1]) / math.dist(c[0][:2], c[1][:2]))] for d, w in MARKS.get(k, ()) if k == "e3"]
    for c in cams:                                                                            # grass: thick near the lens, thinner with the distance; low where a light stands
        f = np.array([c[1][0] - c[0][0], c[1][1] - c[0][1]]); f = f / np.linalg.norm(f); w = np.array([f[1], -f[0]])
        for _ in range(9000):
            d = 1.9 + 62 * rg.random() ** 1.9; t = rg.uniform(-1, 1) * (1.0 + .52 * d); x, y = c[0][0] + d * f[0] + t * w[0], c[0][1] + d * f[1] + t * w[1]; m = min([math.hypot(x - q[0], y - q[1]) for q in marks] or [99]); k = fbm(np.array([x * .30]), np.array([y * .30 + 5]), 3)[0]
            if rg.random() > np.clip((k - .26) / .34, .10, 1) * np.clip((66 - d) / 30, .1, 1) or m < .55:                     # thinner little by little, no edge
                continue
            o = tpl[rg.integers(len(tpl))]; h = rg.uniform(.08, .27) * np.clip(.35 + 1.5 * (k - .22), .35, 1.15) * min(1, .45 + m / 5); s.put(o, x, y, h / o["size"][2] * (1 + d / 60), rg.uniform(0, 6.3), .02, (rg.normal(0, .12), rg.normal(0, .12)), "front" if d < 9 else "back")
    s.light(hdr="kloofendal_48d_partly_cloudy_puresky", turn=200, sun=5.6, sun_col=(1.0, .87, .68), sun_dir=(.72, .30, -.46), sky_tint=(.95, 1.0, 1.04), seen=.95, fill=.60, exposure=.12); bpy.data.objects["sun"].data.angle = math.radians(2.5); v.haze((.55, .64, .72), 620, .54, 20); v.finer(1.12, 14, ("g3", "g4", "e3"))
