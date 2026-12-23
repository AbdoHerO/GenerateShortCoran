"""Yunus, end of Part 4 and Part 5: the coast and the empty land (68:49, 37:145). A low sandy shore, then a wide plain to the horizon: sand, small
stones, sky. No tree, no bush, no building, no path, no person, no animal: As the verse and Al-Muyassar say: empty, bare.
The sea is LIVE (renderer/js/ocean3d.js, option `shore`: the same line as shore() here); in the quick looks a plain sheet stands for it.
Hour: first daylight. The sun is just up behind the lens on the left (from the sea side, -x -y), low and soft; its place is never in a picture.
World: +y = inland, the water lies at y < shore(x), z = 0; HIM = where his light lies. Forenoon and the gourd plant: gourd3d.py.
"""
import math
import sys

import bpy
import numpy as np

import coast_more
import lib3d
from lib3d import attr, fbm, mesh_grid, mixc, nodes, ramp, tex

lib3d.SAMPLES = 28
SEA = False
GRID = (-40, -26)
HIM = (0.0, 15.0)

SHOTS = {
    "a1": ((-40.0, -90.0, 3.2), (-85.3, -111.1, -1.0), 50, (1.10, 1.30)),      # the open sea (sky only: the land lies behind the lens)
    "c1": ((8.0, -50.0, 3.4), (-4.9, 15.0, 1.6), 36, (1.22, 1.04)),            # the coast from the sea, far
    "e1": ((4.4, 8.4, 1.60), (-1.2, 17.3, 1.22), 50, (1.22, 1.10)),            # low on the sand beside him: ground and sky
    "r1": ((-23.0, 17.0, 10.0), (3.2, 15.6, 1.0), 54, (1.16, 1.12)),           # from above: how wide it is, the shore on the right
    "n1": ((10.0, -8.5, 1.28), (-2.7, 14.4, 0.95), 31, (1.22, 1.08)),          # the same coast, nearer and lower: the last water, the empty land behind him
}
MARKS = {"n1": [(25.3, 2.6)], "c1": [(65.4, 5.8)], "e1": [(7.9, 0.1)], "r1": [(23.0, 0.0)]}


def shore(x):
    return 2.2 * np.sin(np.asarray(x, float) / 19.0 + 0.7) + 1.1 * np.sin(np.asarray(x, float) / 7.3 + 2.1)


def ground(x, y):
    x, y = np.asarray(x, float), np.asarray(y, float); d = y - shore(x)
    h = np.where(d > 0, 1.45 * np.tanh(d / 15.0), np.maximum(0.075 * d, -7.0))
    land = np.clip((d - 3.5) / 12, 0, 1); far = np.clip((d - 40) / 240, 0, 1)
    h = h + land * (1.5 * (fbm(x * 0.035 + 40, y * 0.05 + 11, 3) - 0.46) + 0.62 * (fbm(x * 0.17 + 3, y * 0.24, 4) - 0.5)) + np.clip((d - 26) / 60, 0, 1) * 3.4 * (fbm(x * 0.022 + 71, y * 0.030 + 5, 4) - 0.40) + far * (15 * (fbm(x * 0.0065 + 9, y * 0.0065 + 3, 4) - 0.40)) + np.clip((d - 200) / 1500, 0, 1) * 16
    near = np.exp(-(((x - HIM[0]) ** 2 + (y - HIM[1]) ** 2) / 16.0)); return h + near * 0.10                 # his place: a little higher, flat


def sand_mat(tint=(1.86, 1.66, 1.36), deep=((.60, .47, .32), (.86, .74, .55))):
    """Pale dry sand (#d9c7a3), ribs of the wind, darker where the water has been."""
    mat = bpy.data.materials.new("baresand"); N, L = nodes(mat); b = N["Principled BSDF"]; co = N.new("ShaderNodeTexCoord").outputs["Object"]; A = lib3d.ASSETS

    def layer(scale, rot):
        mp = N.new("ShaderNodeMapping"); L.new(co, mp.inputs[0]); mp.inputs["Scale"].default_value = (scale,) * 3; mp.inputs["Rotation"].default_value = (0, 0, rot)
        d, n = tex(N, A / "coast_sand_01_diff.jpg"), tex(N, A / "coast_sand_01_nor.jpg", True); L.new(mp.outputs[0], d.inputs[0]); L.new(mp.outputs[0], n.inputs[0]); return d.outputs[0], n.outputs[0]
    (d1, n1), (d2, n2) = layer(.30, .3), layer(.083, 1.4); big = N.new("ShaderNodeTexNoise"); big.inputs["Scale"].default_value = .10; big.inputs["Detail"].default_value = 5; L.new(co, big.inputs[0])
    col = mixc(N, L, 1.0, mixc(N, L, .5, d1, d2), (*tint, 1), "MULTIPLY"); col = mixc(N, L, .45, col, ramp(N, L, big.outputs[0], [(.36, deep[0]), (.64, deep[1])]))
    wet = attr(N, "wet"); col = mixc(N, L, wet, col, mixc(N, L, 1.0, col, (.42, .40, .40, 1), "MULTIPLY")); L.new(col, b.inputs["Base Color"])
    ro = N.new("ShaderNodeMapRange"); L.new(wet, ro.inputs[0]); ro.inputs[3].default_value, ro.inputs[4].default_value = .95, .30; L.new(ro.outputs[0], b.inputs["Roughness"])
    nm = N.new("ShaderNodeNormalMap"); nm.inputs[0].default_value = .8; L.new(mixc(N, L, .5, n1, n2), nm.inputs[1]); prev = nm.outputs[0]
    for sc, di, st, rot in ((1.35, .030, .42, .35), (.40, .07, .22, .15)):                                    # ribs of the wind, small ones on long ones
        w = N.new("ShaderNodeTexWave"); w.inputs["Scale"].default_value = sc; w.inputs["Distortion"].default_value = 7; w.inputs["Detail"].default_value = 3; w.inputs["Detail Scale"].default_value = .6
        mp = N.new("ShaderNodeMapping"); mp.inputs["Rotation"].default_value = (0, 0, rot); L.new(co, mp.inputs[0]); L.new(mp.outputs[0], w.inputs[0])
        bp = N.new("ShaderNodeBump"); bp.inputs["Strength"].default_value, bp.inputs["Distance"].default_value = st, di; L.new(w.outputs[1], bp.inputs["Height"]); L.new(prev, bp.inputs["Normal"]); prev = bp.outputs[0]
    L.new(prev, b.inputs["Normal"]); return mat


def haze_mat(col, k, near, far):
    """A far land in the morning air: its own colour gives way to the air with the distance."""
    mat = bpy.data.materials.new("farland"); N, L = nodes(mat); b = N["Principled BSDF"]; b.inputs["Base Color"].default_value = (.52, .42, .30, 1); b.inputs["Roughness"].default_value = 1
    e = N.new("ShaderNodeEmission"); e.inputs[0].default_value = (*col, 1); e.inputs[1].default_value = k; m = N.new("ShaderNodeMixShader"); r = N.new("ShaderNodeMapRange"); L.new(N.new("ShaderNodeCameraData").outputs["View Distance"], r.inputs[0])
    r.inputs[1].default_value, r.inputs[2].default_value, r.inputs[3].default_value, r.inputs[4].default_value = near, far, .0, .93; r.interpolation_type = "SMOOTHSTEP"; L.new(r.outputs[0], m.inputs[0]); L.new(b.outputs[0], m.inputs[1]); L.new(e.outputs[0], m.inputs[2]); L.new(m.outputs[0], N["Material Output"].inputs[0]); return mat


def air(mat, col, k, near, far, top=.90):
    """Mix the air into a material with the distance from the lens."""
    N, L = nodes(mat); out = N["Material Output"].inputs[0]; src = out.links[0].from_socket; e = N.new("ShaderNodeEmission"); e.inputs[0].default_value = (*col, 1); e.inputs[1].default_value = k
    m = N.new("ShaderNodeMixShader"); r = N.new("ShaderNodeMapRange"); L.new(N.new("ShaderNodeCameraData").outputs["View Distance"], r.inputs[0]); r.interpolation_type = "SMOOTHSTEP"
    r.inputs[1].default_value, r.inputs[2].default_value, r.inputs[3].default_value, r.inputs[4].default_value = near, far, .0, top; L.new(r.outputs[0], m.inputs[0]); L.new(src, m.inputs[1]); L.new(e.outputs[0], m.inputs[2]); L.new(m.outputs[0], out)


def land(s, mist=((.80, .62, .52), .46), layer="back", stones=True):
    """Ground from the bed of the sea to the horizon: fine near his place, wide outside, then a low far rise."""
    sand = sand_mat(); air(sand, *mist, 60, 1500)
    ax = lambda c, w, n, far, m: np.unique(np.concatenate([np.linspace(c - w, c + w, n), c + w + (far - w) * np.linspace(0, 1, m)[1:] ** 2.4, c - w - (far - w) * np.linspace(0, 1, m)[1:] ** 2.4]))     # noqa: E731
    X, Y = np.meshgrid(ax(0, 26, 900, 2600, 260), np.concatenate([np.linspace(-34, 0, 70)[:-1], np.linspace(0, 44, 780)[:-1], 44 + 2600 * np.linspace(0, 1, 330) ** 2.4]), indexing="ij"); Z = ground(X, Y)
    g = mesh_grid("ground", X, Y, Z, {"wet": np.clip((.26 + .10 * (fbm(X * .5, Y * .5, 3) - .5) - Z) / .16, 0, 1)}); g.data.materials.append(sand); s.add(g, layer)
    if stones:                                                                 # small stones, few, in loose drifts; nothing higher than a hand
        rng = np.random.default_rng(37); src = s.load("namaqualand_stones_01"); lib3d.recolor(src, .75, (.52, .44, .34, 1), .9); n = 0
        while n < 420:
            a, r = rng.uniform(0, 6.283), 3 + 55 * rng.uniform() ** .8; x, y = HIM[0] + r * math.cos(a), HIM[1] + r * math.sin(a)
            if y - shore(x) < 4 or fbm(np.array([x * .10 + 70]), np.array([y * .10]), 2)[0] < .47 or r < 3.2:
                continue
            o = src[rng.integers(len(src))]; k = (.03 + .16 * rng.uniform() ** 3) / max(o["size"]); s.put(o, x, y, k, rng.uniform(0, 6.3), .012, layer=layer); n += 1


def hills(s, col=(.60, .48, .48), k=.42, high=95, layer="back"):
    a = np.linspace(-1.75, 1.75, 460); r = np.linspace(0, 1, 24); AA, RR = np.meshgrid(a, r, indexing="ij"); edge = np.clip((1.72 - np.abs(AA)) / .5, 0, 1)
    H = high * (.25 + .9 * fbm(AA * 4.2 + 17, AA * 0 + 5.2, 5)) * edge * np.sin(np.pi * RR) * (.88 + .24 * fbm(AA * 50, RR * 5, 3)) - 3; R = 4200 * (1 + .12 * RR)
    m = bpy.data.materials.new("hills"); N, L = nodes(m); b = N["Principled BSDF"]; b.inputs["Base Color"].default_value = (.40, .32, .28, 1); b.inputs["Roughness"].default_value = 1; e = N.new("ShaderNodeEmission"); e.inputs[0].default_value = (*col, 1); e.inputs[1].default_value = k
    q = N.new("ShaderNodeMixShader"); q.inputs[0].default_value = .80; L.new(b.outputs[0], q.inputs[1]); L.new(e.outputs[0], q.inputs[2]); L.new(q.outputs[0], N["Material Output"].inputs[0])
    h = mesh_grid("hills", np.sin(AA) * R, np.cos(AA) * R, H); h.data.materials.append(m); s.add(h, layer)


def water(s):
    """Only for the quick looks: a sheet where the live sea will be."""
    m = bpy.data.materials.new("sheet"); N, L = nodes(m); b = N["Principled BSDF"]; b.inputs["Base Color"].default_value = (.03, .07, .08, 1); b.inputs["Roughness"].default_value = .18
    X, Y = np.meshgrid(np.linspace(-6000, 6000, 40), np.linspace(-6000, 12, 40), indexing="ij"); g = mesh_grid("sheet", X, Y, 0 * X); g.data.materials.append(m); s.add(g, "back")


HDR = dict(hdr="qwantani_dawn_puresky", turn=92, seen=.40, fill=.40)
PEACH = [(0, (1.30, .98, .78)), (.10, (1.26, 1.0, .82)), (.30, (1.06, 1.0, .92)), (.60, (.86, .97, 1.0)), (1, (.74, .92, 1.02))]


def build(s):
    land(s); hills(s)
    if "look" in sys.argv[:3]:
        water(s)
    s.light(**HDR, sun=8.0, sun_col=(1.0, .66, .38), sun_dir=(.66, .72, -.17), exposure=-.05, look="AgX - Medium High Contrast"); bpy.data.objects["sun"].data.angle = math.radians(5)
    coast_more.sky_colours(s, PEACH)
