"""The rocky slope above the sea and the path that climbs into the hills (Part 4, 18:75-76), under clouds.
+y = out to sea (0 m; the ledge is 11 m above it), +x = up the slope. slope_gold.py: the end of the day.
Only a place: no person, no figure, no footprint.
"""
import math

import bpy
import numpy as np

import lib3d
from coast import hill_mat, sea_mat
from cove import good_grass, haze, lacy
from lib3d import attr, fbm, mesh_grid, mixc, nodes, ramp, recolor, tex

lib3d.SAMPLES = 16                             # enough after the denoiser; a third less time
SEA = True
GRID = (-14, -40)
PATH = np.array([(-30, -6), (-14, -3.2), (-4, -1.6), (6, -2.4), (15, -5.6), (24, -6.4), (33, -3.4), (42, -2.6), (52, -8), (63, -13), (76, -12), (90, -4), (106, -4), (125, -14), (150, -18)], float)

SHOTS = {
    "h1": ((-1.6, -8.6, 12.45), (1.2, 8.0, 10.10), 54, (1.42, 1.18)),
    "h2": ((-9.4, -2.9, 12.55), (6.0, -0.9, 10.40), 54, (1.36, 1.18)),
}
MARKS = {"h1": [(6.6, -.95), (6.6, .95)], "h2": [(6.8, -.8), (8.6, 1.0)]}


def edge(x):
    return 4.6 + 1.6 * np.sin(x / 9.0 + 1) + 3.2 * (fbm(x * 0.10 + 3, x * 0 + 5, 3) - 0.5) - 5.5 * np.clip((x - 14) / 30, 0, 1) * np.sin(x / 13.0) ** 2


def on_path(x, y):
    d = np.full(np.broadcast(x, y).shape, 1e9)
    for (ax, ay), (bx, by) in zip(PATH, PATH[1:]):
        t = np.clip(((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2), 0, 1); d = np.minimum(d, np.hypot(x - ax - t * (bx - ax), y - ay - t * (by - ay)))
    return d


def ground(x, y):
    x, y = np.asarray(x, float), np.asarray(y, float); up = np.clip((x - 4) / 60, 0, 6)
    h = 11.0 + 5.2 * up ** 1.25 + 0.030 * np.clip(-y - 6, 0, 200) + 7.0 * np.clip((x - 26) / 60, 0, 1.4) * (fbm(x * .028 + 3, y * .028 + 14, 4) - .35) + 14 * np.clip((-y - 26) / 90, 0, 1) * fbm(x * .02 + 30, y * .02 + 4, 4)
    p = np.exp(-(on_path(x, y) / 1.5) ** 2); h = h + (1 - .85 * p) * (.65 * (fbm(x * .22 + 8, y * .22, 4) - .5) + .16 * (fbm(x * 1.1, y * 1.1 + 5, 3) - .5)) - .10 * p
    e = y - edge(x); c = np.clip(e / 3.6, 0, 1); return np.where(e > 0, h * (1 - c ** 1.6) - 1.5 * c + 1.4 * (fbm(x * .5, y * .5 + 9, 3) - .5) * c * (1 - c) * 4, h)


def slope_mat():
    """Dry earth and rock, a paler trodden path, rock on the steep side."""
    mat = bpy.data.materials.new("slope"); N, L = nodes(mat); b = N["Principled BSDF"]; co = N.new("ShaderNodeTexCoord").outputs["Object"]; A = lib3d.ASSETS

    def t2(name, sc, data=False, blend=.25):
        mp = N.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (sc,) * 3; L.new(co, mp.inputs[0]); t = tex(N, A / name, data); t.projection = "BOX"; t.projection_blend = blend; L.new(mp.outputs[0], t.inputs[0]); return t.outputs[0]
    rk, sd = t2("rocky_terrain_02_diff.jpg", .30), t2("coast_sand_01_diff.jpg", .30); no = N.new("ShaderNodeTexNoise"); no.inputs["Scale"].default_value = .30; no.inputs["Detail"].default_value = 6; L.new(co, no.inputs[0])
    bw = N.new("ShaderNodeRGBToBW"); L.new(rk, bw.inputs[0]); rk = mixc(N, L, .72, rk, mixc(N, L, 1.0, bw.outputs[0], (1.12, .96, .72, 1), "MULTIPLY"))      # dry earth: hardly any green
    col = mixc(N, L, 1.0, rk, (1.75, 1.48, 1.12, 1), "MULTIPLY"); dirt = mixc(N, L, 1.0, sd, (1.55, 1.18, .80, 1), "MULTIPLY"); col = mixc(N, L, ramp(N, L, no.outputs[0], [(.42, (0, 0, 0)), (.62, (.75, .75, .75))]), col, dirt)
    col = mixc(N, L, attr(N, "path"), col, mixc(N, L, 1.0, sd, (1.95, 1.52, 1.05, 1), "MULTIPLY")); steep = attr(N, "steep"); col = mixc(N, L, steep, col, mixc(N, L, 1.0, rk, (1.15, .92, .74, 1), "MULTIPLY"))
    L.new(col, b.inputs["Base Color"]); b.inputs["Roughness"].default_value = .95
    bp = N.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = .55; bp.inputs["Distance"].default_value = .12; L.new(t2("rocky_terrain_02_disp.jpg", .30, True), bp.inputs["Height"]); L.new(bp.outputs[0], b.inputs["Normal"])
    return mat


def build(s, shots=None, dull=.25, air=((.36, .41, .50), .34), **light):
    rng = np.random.default_rng(275); cams = list(SHOTS.values()) + list((shots or {}).values())
    sx, sy = np.linspace(0, 1, 760), np.linspace(-1, 1, 640); xs = -32 + 62 * sx + 210 * sx ** 4; ys = np.where(sy < 0, 24 * sy - 170 * np.abs(sy) ** 5, 17 * sy); X, Y = np.meshgrid(xs, ys, indexing="ij"); Z = ground(X, Y); d = on_path(X, Y)
    g = mesh_grid("slope", X, Y, Z, {"path": np.clip(1.5 - d / .95 + .9 * (fbm(X * .9, Y * .9, 3) - .5), 0, 1) * .92, "steep": np.clip((Y - edge(X)) / .8 + .5, 0, 1)}); g.data.materials.append(slope_mat()); s.add(g, "back")
    u = np.linspace(-1, 1, 500); q = np.sign(u) * (110 * np.abs(u) + 5000 * np.abs(u) ** 9); X, Y = np.meshgrid(q + 40, q + 60, indexing="ij"); e = Y - edge(np.clip(X, -200, 300)) - 3.6
    fo = np.exp(-(np.maximum(e - 1.2 * fbm(X * .5, Y * .5, 3), 0) / 1.0) ** 1.4) * (fbm(X * .8, Y * .8, 3) > .40)
    w = mesh_grid("sea", X, Y, np.zeros_like(X), {"side": 0.16 * np.exp(-np.maximum(e, 0) / 6), "depth": np.clip(e / 14, .05, 1) ** .6, "foam": np.clip(fo, 0, 1) * .85}); w.data.materials.append(lacy(sea_mat(), 1.6, dull)); s.add(w, "back")
    hm = haze(hill_mat(), *air)
    for k, (dist, hgt) in enumerate(((1900, 105), (2700, 190))):
        a = np.linspace(-1.5, 1.9, 460); r = np.linspace(0, 1, 26); AA, RR = np.meshgrid(a, r, indexing="ij"); R = dist * (1 + 0.16 * RR)
        top = hgt * (0.25 + 1.1 * fbm(AA * 5.5 + 31 * k + 7, AA * 0 + 2.2 * k + 4, 5)) * (0.30 + 0.70 * np.clip(np.abs(AA - 0.05) / 0.6, 0, 1))
        h = mesh_grid(f"hill{k}", np.sin(AA) * R, np.cos(AA) * R, top * np.sin(np.pi * np.clip(RR, 0, 1)) * (0.86 + 0.28 * fbm(AA * 60, RR * 5 + k, 3)) - 2); h.data.materials.append(hm); s.add(h, "back")
    b4, b5, c2 = s.load("namaqualand_boulder_04")[0], s.load("namaqualand_boulder_05")[0], s.load("namaqualand_cliff_02")[0]; recolor([c2, b4, b5], .40, (.46, .34, .23, 1), 1.0)
    for x, k, dz in ((-13, .9, 0), (6, 1.0, .5), (19, 1.1, 0), (38, 1.3, .6)):                                              # the broken face of the ledge
        y = float(edge(np.array(float(x)))); s.put(c2, x, y + 2.3, k, math.pi + rng.normal(0, .15), 0, layer="rock", z=float(ground(x, y - 1)) - 7.2 * k - 1.1 + dz * .4)
    for x, y, h, rz in ((4.6, 2.7, 1.5, .5), (6.6, 3.3, 2.3, 2.2), (3.0, 3.7, .7, 4.0), (-7.4, 3.4, 1.0, 1.2), (12.8, 1.0, 1.4, 3.1), (18, -1.6, 1.9, .4), (22, -10.5, 2.4, 1.0), (31, .4, 2.2, 2.6), (13, -9.6, 1.2, 5.0), (39, -8, 2.6, 4.4), (56, -3, 3, .3), (70, -18, 3.4, 2.0)):
        o = b4 if h > 1.3 else b5; s.put(o, x, y, h / o["size"][2], rz, h * .28, (rng.normal(0, .1), rng.normal(0, .1)), "rock")
    stones, grass = s.load("namaqualand_stones_01"), good_grass(s.load("grass_medium_01")); recolor(grass, 0.62, (0.60, 0.50, 0.16, 1), 1.15); recolor(stones, .9, (.44, .37, .30, 1), 1.0); n = 0
    while n < 420:
        x, y = rng.uniform(-14, 60), rng.uniform(-20, 5)
        if y > edge(np.array(x)) or on_path(np.array(x), np.array(y)) < rng.uniform(.3, 1.6):
            continue
        o = stones[rng.integers(len(stones))]; n += 1; s.put(o, x, y, rng.uniform(.08, .42) * (1 + x / 60) / max(o["size"]), rng.uniform(0, 6.3), .03, layer="back")
    n = 0
    while n < 95:
        cx, cy = -10 + 80 * rng.random() ** 1.5, rng.uniform(-19, 4.4); far = 1 + max(cx - 20, 0) / 40
        if on_path(np.array(cx), np.array(cy)) < 1.7 or cy > edge(np.array(cx)) - .4 or (abs(cx - .5) < 3 and -3.4 < cy < 1.2) or min(math.hypot(cx - c[0][0], cy - c[0][1]) for c in cams) < 4.6:
            continue
        n += 1
        for _ in range(rng.integers(7, 18)):
            x, y = cx + rng.normal(0, .7 * far), cy + rng.normal(0, .6 * far)
            if on_path(np.array(x), np.array(y)) < 1.1 or y > edge(np.array(x)) - .1:
                continue
            o = grass[rng.integers(len(grass))]; s.put(o, x, y, rng.uniform(.35, .85) * min(far, 1.5) / o["size"][2], rng.uniform(0, 6.3), .04, (rng.normal(0, .10), rng.normal(0, .10)), "front")
    s.light(**{**dict(hdr="overcast_soil_puresky", turn=-165, seen=.55, fill=.50, sun=.9, sun_col=(1.0, .93, .84), sun_dir=(.42, .72, -.62), sky_tint=(.88, .98, 1.12), exposure=.1, look="AgX - Medium High Contrast"), **light})
