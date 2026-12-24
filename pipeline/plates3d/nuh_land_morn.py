"""The morning on the mountain: the water is gone, the earth is wet and bare (Part 7, 29:15, 11:48, 37:75-76). The place: nuh_land.py.

h3: the hull at rest, from the slope above it, the wide valley beyond. r3: the way of boards down from the rail to the ground (the same plain slope of boards on
trestles as nuh_yard_ramp.py, on the other side of the hull). o3: the open ground before the ship, his light far from it. No name plate, no landmark; nobody.
"""
import math

import numpy as np

import lib3d
import nuh_land as ld
import nuh_yard_ramp as yr
import village3d as v
from lib3d import bpy, fbm
from nuh_land import GRID, SEA, ground    # noqa: F401

H = (34.0, 35.5)                                                                  # on the slope above the hull, not the place of nuh_land_dawn.py h2
FOOT, TOP, Z0, Z1 = (-20.0, 22.0), (-1.0, 5.8), .16, 7.89                          # the ramp in plan and the heights of its boards (nh_p7.js has the same numbers)


def view(c, to, hz, fov, over, up=1.9):
    """hz: where the horizon stands in the picture (0 = top)."""
    z = ld._t(*c) + up; k = math.hypot(to[0] - c[0], to[1] - c[1]); return ((*c, z), (*to, z - k * (1 - 2 * hz) * math.tan(math.radians(fov / 2))), fov, over)


SHOTS = {
    "h3": view(H, (7.0, 2.0), .37, 52, (1.50, 1.24), 2.6),
    "r3": view((-30.5, 28.6), (-12.0, 14.6), .43, 54, (1.50, 1.20)),
    "o3": view((26.0, 27.6), (2.0, -1.0), .46, 54, (1.70, 1.20)),
}
MARKS = {"r3": [(8.6, -.3)], "o3": [(8.4, 1.5)]}


def vale(s):
    """What the water left: a wide low land of wet earth, still pools in its hollows, low bare hills, then far mountains in the haze."""
    u = np.linspace(-1, 1, 760); q = np.sign(u) * (700 * np.abs(u) + 9300 * np.abs(u) ** 4); X, Y = np.meshgrid(q, q - 40, indexing="ij"); d = np.hypot(X, Y); k = np.clip((d - 330) / 500, 0, 1)
    ridge = 1 - np.abs(2 * fbm(X * .0014 + 3, Y * .0014 + 8, 5) - 1); Z = ld.W0 - 13.4 + k * (26 * (fbm(X * .0050 + 5, Y * .0050 + 2, 5) - .52) + 210 * np.clip(ridge - .74, 0, 1) * np.clip((d - 700) / 1500, 0, 1))
    wet = np.clip((ld.W0 - 13.0 - Z) / 4 + .35, 0, 1); g = lib3d.mesh_grid("vale", X, Y, Z, {"st": (.98 - .45 * wet) * (.80 + .5 * (fbm(X * .02, Y * .02 + 9, 4) - .3)), "road": 0 * X, "rut": 0 * X}); g.data.materials.append(v.dirt_mat(False, .0, (.56, .52, .44))); s.add(g, "land")
    w = lib3d.mesh_grid("pools", *np.meshgrid(np.linspace(-9000, 9000, 40), np.linspace(-9000, 9000, 40), indexing="ij"), np.full((40, 40), ld.W0 - 15.0)); mat = bpy.data.materials.new("pools"); b = lib3d.nodes(mat)[0]["Principled BSDF"]; b.inputs["Base Color"].default_value = (.05, .06, .06, 1); b.inputs["Roughness"].default_value = .10; w.data.materials.append(mat); s.add(w, "land")
    # the far mountains, nearer than 6 km: set3d.js draws nothing beyond, and cuts what reaches over it in steps. Their own air (v.haze leaves "hills" out): a little darker than the sky behind them
    for k, (dist, hgt, air) in enumerate(((3700, 205, .66), (4850, 390, .80))):
        mat = bpy.data.materials.new(f"hills{k}"); N, L = lib3d.nodes(mat); b = N["Principled BSDF"]; b.inputs["Base Color"].default_value = (.20, .17, .15, 1); b.inputs["Roughness"].default_value = 1
        em = N.new("ShaderNodeEmission"); em.inputs[0].default_value = (.42, .47, .56, 1); m = N.new("ShaderNodeMixShader"); m.inputs[0].default_value = air; L.new(b.outputs[0], m.inputs[1]); L.new(em.outputs[0], m.inputs[2]); L.new(m.outputs[0], next(n for n in N if n.type == "OUTPUT_MATERIAL").inputs[0])
        a, r = np.linspace(-3.14, 3.14, 1200), np.linspace(0, 1, 22); A, RR = np.meshgrid(a, r, indexing="ij"); tp = hgt * (.15 + 1.15 * fbm(np.cos(A) * 7 + 31 * k + 8, np.sin(A) * 7 + 2.2 * k + 9, 6)); R = dist * (1 + .20 * RR); h = lib3d.mesh_grid(f"fhill{k}", np.sin(A) * R, np.cos(A) * R, ld.W0 - 16 + tp * np.sin(np.pi * RR) * (.8 + .4 * fbm(A * 40, RR * 6 + k, 4))); h.data.materials.append(mat); s.add(h, "land")


def ramp(s):
    yr.FOOT, yr.TOP, yr.Z0, yr.Z1 = FOOT, TOP, Z0, Z1; yr.LEN = math.hypot(TOP[0] - FOOT[0], TOP[1] - FOOT[1]); yr.D = ((TOP[0] - FOOT[0]) / yr.LEN, (TOP[1] - FOOT[1]) / yr.LEN); yr.R = (yr.D[1], -yr.D[0]); yr.ground = ld.terrain; yr.ramp(s, "ramp")


def build(s):
    import sys
    one = [q for q in SHOTS if q in sys.argv] or list(SHOTS); ld.mountain(s, line=.03, near=(-22.0, 21.0, 16.0) if one == ["r3"] else (20.0, 21.0, 16.0) if one == ["o3"] else (H[0] - 2.0, H[1] - 9.0, 13.0), tint=(1.16, 1.04, .86), shine=.26); vale(s); ld.ship(s); ramp(s)
    rg = np.random.default_rng(22); sp = [(rg.uniform(-60, 60), rg.uniform(-60, 60), rg.uniform(.3, 1.0) ** 2.4 * 2.4) for _ in range(240)]; away = [(H, 6), ((-25, 25), 8), ((-30.5, 28.6), 6), ((20, 21), 8), ((26, 27.6), 5)]
    ld.boulders(s, [q for q in sp if all(math.hypot(q[0] - c[0], q[1] - c[1]) > d for c, d in away) and not (abs(q[0]) < 23 and -8 < q[1] < 20)])
    s.light(hdr="kloofendal_48d_partly_cloudy_puresky", turn=200, sun=5.4, sun_col=(1.0, .86, .68), sun_dir=(.80, -.30, -.44), sky_tint=(1.10, 1.02, .95), seen=1.25, fill=.70, exposure=.30); bpy.data.objects["sun"].data.angle = math.radians(2.5); v.haze((.52, .60, .67), 2900, .64, 30); v.finer(1.15, 14, ("h3", "r3", "o3"))
