"""Yunus, Part 2 «وسط الأمواج»: the laden ship in great waves at night (37:141-142). Only the ship and the sky are rendered here: the sea
is LIVE, drawn by renderer/js/ocean3d.js in the same picture, so that the water really rises and falls and stands in front of the hull.
The ship is ship3d.py with another sail (brown linen, half rolled up) and another band (ochre), 20 m long, low in the water, LADEN
as 37:140 and Al-Muyassar say: bales, sacks, jars, baskets on deck, all lashed. No person, no figure, no sign, no flag.
Light: one oil lamp of clay on the mast; a faint cool light behind the clouds; no moon, no ray, no lightning.
Layers: ship, lamp (the hanging lamp: it swings), cargo (what stands near the camera on deck, k1 only).
The bow points to +x, starboard is -y; world(lx, ly, lz) = a point of the ship. The deck is the ground.
"""
import math

import bpy
import numpy as np
from mathutils import Matrix, Vector

import lib3d
import ship3d
import village3d as v
from lib3d import attr, fbm, mixc, nodes, ramp, srgb, tex

lib3d.SAMPLES = 24
SEA = False
S, Z0 = 1.5, -0.45                                                             # the size of this ship, how low it lies in the water
GRID = (-40, -40)


def world(lx, ly, lz):
    return ship3d.world(lx, ly, lz, 0, 0, 0, S, Z0)


def deck(lx, ly, up=0.0):
    x, y, z = world(lx, ly, float(ship3d.deck_z(lx))); return (x, y, z + up)


LAMP = (0.05, 0.0, 1.62)                                                       # the hook on the mast, ship coordinates above the deck
SHOTS = {
    "s1": ((55.0, -83.0, 3.4), (0.0, 0.0, -1.95), 50, (1.10, 1.06)),           # the ship small between the waves (cover)
    "s2": ((-18.0, -31.0, 2.4), (1.0, 0.0, -0.60), 52, (1.40, 1.22)),          # low at the water, from the quarter
    "w1": ((2.6, -10.8, 5.2), (1.3, -6.0, 0.0), 50, (1.24, 1.14)),              # the water beside the hull
}
MARKS = {}


def ground(x, y):
    return Z0 + S * ship3d.deck_z(np.asarray(x, float) / S) + 0 * np.asarray(y)


# ------------------------------------------------------------------ the cargo
def cloth_mat(name, tint, k=2.2):
    mat = bpy.data.materials.new(name); N, L = nodes(mat); b = N["Principled BSDF"]; co = N.new("ShaderNodeTexCoord").outputs["Object"]; A = lib3d.ASSETS
    def box(f, data=False):
        t = tex(N, A / f, data); t.projection = "BOX"; t.projection_blend = .3; mp = N.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (k,) * 3; L.new(co, mp.inputs[0]); L.new(mp.outputs[0], t.inputs[0]); return t.outputs[0]
    no = N.new("ShaderNodeTexNoise"); no.inputs["Scale"].default_value = 3; no.inputs["Detail"].default_value = 5; L.new(co, no.inputs[0])
    c = mixc(N, L, 1.0, box("hessian_230_diff.jpg"), (*tint, 1), "MULTIPLY"); c = mixc(N, L, 1.0, c, ramp(N, L, no.outputs[0], [(.3, (.55, .52, .50)), (.65, (1.1, 1.08, 1.05))]), "MULTIPLY"); c = mixc(N, L, 1.0, c, ramp(N, L, attr(N, "cav"), [(0, (.25, .22, .2)), (.6, (1, 1, 1))]), "MULTIPLY")
    L.new(c, b.inputs["Base Color"]); b.inputs["Roughness"].default_value = .9
    bp = N.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = .5; bp.inputs["Distance"].default_value = .004; L.new(box("hessian_230_disp.jpg", True), bp.inputs["Height"]); L.new(bp.outputs[0], b.inputs["Normal"])
    return mat


def _ball(p, n=72, m=46):
    a, h = np.meshgrid(np.linspace(0, 2 * math.pi, n), np.linspace(-math.pi / 2, math.pi / 2, m), indexing="ij"); q = lambda c: np.sign(c) * np.abs(c) ** p     # noqa: E731
    return a, h, q(np.cos(h)) * q(np.cos(a)), q(np.cos(h)) * q(np.sin(a)), q(np.sin(h))


def bale(seed, l, w, h, mat, rope):
    """A bale of goods sewn in sackcloth: a soft box with two ropes that cut into it. Stands on z = 0."""
    a, e, x, y, z = _ball(.34); X, Y, Z = x * l / 2, y * w / 2, z * h / 2; n = fbm(X * 2.4 + seed * 7, Y * 2.4 + Z * 2.4, 4) - .5; k = 1 + .16 * n; cut = 0
    for c in (-.26, .26):
        cut = cut + np.exp(-((X - c * l) / .045) ** 2)
    k = k * (1 - .10 * cut); g = lib3d.mesh_grid(f"bale{seed}", X * (1 + .08 * n), Y * k, Z * k + h / 2, {"cav": 1 - .9 * np.clip(cut, 0, 1) * .6}); g.data.materials.append(mat); out = [g]; L = []
    for c in (-.26, .26):
        t = np.linspace(0, 2 * math.pi, 40); q = lambda c_: np.sign(c_) * np.abs(c_) ** .34     # noqa: E731
        L.append((np.stack([np.full(40, c * l), q(np.cos(t)) * w / 2 * .93, h / 2 + q(np.sin(t)) * h / 2 * .93], -1), .013))
    L.append((np.stack([q(np.cos(t)) * l / 2 * 1.0, 0 * t, h / 2 + q(np.sin(t)) * h / 2 * .99], -1), .011)); out.append(ship3d.ropes(f"tie{seed}", L, rope, Matrix.Identity(4))); return out


def sack(seed, h, mat, rope):
    """A full sack, tied at the neck, sunk into itself."""
    a, u = np.meshgrid(np.linspace(0, 2 * math.pi, 72), np.linspace(0, 1, 60), indexing="ij")
    r = np.interp(u, [0, .02, .10, .30, .55, .74, .83, .87, .92, 1.0], [0, .30, .42, .46, .42, .27, .10, .075, .13, .17]) * h * .92
    fold = np.sin(a * 9 + seed) * np.clip((u - .45) / .4, 0, 1) * .055 + .16 * (fbm(np.cos(a) * 1.6 + seed * 3, np.sin(a) * 1.6 + u * 2, 4) - .5); r = r * (1 + fold); lean = .10 * h * u ** 2
    g = lib3d.mesh_grid(f"sack{seed}", r * np.cos(a) * 1.08 + lean, r * np.sin(a) * .92, u * h * (1 + .04 * np.sin(a * 2 + seed)), {"cav": np.clip(.75 + 5 * fold, 0, 1)}); g.data.materials.append(mat)
    t = np.linspace(0, 4 * math.pi, 40); return [g, ship3d.ropes(f"neck{seed}", [(np.stack([.085 * h * np.cos(t) + .075 * h, .085 * h * np.sin(t), .865 * h + .012 * t / 6], -1), .012)], rope, Matrix.Identity(4))]


def cargo(s, near="ship", stern=True):
    """The goods along both sides; the middle of the deck stays free. stern=False: nothing at the very stern, where the deck camera stands."""
    rope = ship3d.plain("cargo_rope", srgb("#7a5f3c")); m1, m2, m3 = cloth_mat("hess1", (1.15, .95, .70)), cloth_mat("hess2", (.80, .62, .46)), cloth_mat("hess3", (.95, .55, .36))
    def put(obs, lx, ly, rz, up=0.0, layer="ship", tilt=0.0):
        for o in obs:
            x, y, z = deck(lx, ly, up); o.matrix_world = Matrix.Translation((x, y, z)) @ Matrix.Rotation(math.radians(rz), 4, "Z") @ Matrix.Rotation(math.radians(tilt), 4, "X"); s.add(o, layer)
    # port and starboard, from the mast to the bow, and behind the mast
    B = [(2.35, 1.02, 4, .95, .62, .56, m1, 0), (2.95, .98, -6, .85, .60, .50, m2, 0), (2.62, 1.0, 2, .90, .60, .46, m3, .54), (3.62, -.70, 12, .95, .62, .55, m2, 0), (3.0, -.98, 3, .90, .60, .52, m1, 0),
         (3.30, -.88, 8, .85, .56, .44, m1, .53), (.55, 1.28, 1, 1.0, .60, .54, m3, 0), (-.25, 1.30, -3, .95, .60, .52, m1, 0), (.15, 1.30, 5, .9, .56, .46, m2, .52), (-.35, -1.30, 2, 1.0, .62, .56, m2, 0), (.42, -1.28, -4, .92, .60, .50, m1, 0),
         (4.05, .25, 88, .95, .60, .52, m1, 0), (-1.1, 1.32, 3, .95, .6, .5, m2, 0), (2.72, .95, -4, .86, .58, .46, m2, .98), (3.18, -.82, 6, .84, .56, .44, m3, .95), (-3.95, .10, 90, 1.0, .62, .56, m2, 0), (-3.98, -.02, 84, .92, .58, .48, m1, .54), (-3.92, .06, 96, .84, .54, .42, m3, 1.00),
         (.35, 1.28, -3, .92, .58, .48, m1, .96), (-.62, 1.30, 4, .84, .54, .44, m3, .50), (.02, -1.30, 3, .90, .58, .48, m3, .54), (.10, -1.28, -5, .84, .54, .44, m1, 1.01), (2.30, 1.0, 5, .80, .54, .42, m1, 1.0), (3.45, -.80, -6, .80, .54, .42, m2, 1.37)]
    for i, (lx, ly, rz, l, w, h, m, up) in enumerate(B):
        if lx < -3.8 and not stern:
            continue
        put(bale(i, l, w, h, m, rope), lx, ly, rz, up)
    for i, (lx, ly, h, m, ti) in enumerate([(1.35, 1.22, .78, m1, 5), (1.72, 1.12, .70, m2, -6), (1.25, -1.26, .74, m3, 4), (1.66, -1.16, .80, m1, -5), (2.10, -1.12, .68, m2, 6), (-1.55, -1.24, .72, m1, 5), (-1.95, -1.22, .64, m3, -4)]):
        put(sack(i, h, m, rope), lx, ly, 40 * i, 0, "ship", ti)
    for i, (lx, ly, h) in enumerate([(-1.72, 1.34, .82), (-2.02, 1.30, .74), (-1.88, 1.10, .66), (-3.05, 1.22, .86), (-3.36, 1.12, .76), (-3.20, .92, .62)]):      # jars, roped together
        x, y, z = deck(lx, ly); v.jar(s, x, y, h, i, "ship" if lx > -2.5 else near, (.05 * math.sin(i * 2.1), .05 * math.cos(i * 1.7)), z)
    for c, r, z in (((-1.88, 1.25), .40, .42), ((-3.2, 1.08), .42, .44)):
        t = np.linspace(0, 4 * math.pi, 60); x, y, zz = deck(*c, z); s.add(ship3d.ropes(f"jars{c[0]}", [(np.stack([x + r * 1.15 * np.cos(t), y + r * .95 * np.sin(t), zz + .02 * t / 6 + .02 * np.sin(3 * t)], -1), .014)], rope, Matrix.Identity(4)), "ship" if c[0] > -2.5 else near)
    bk = s.load("wicker_basket_01")
    for lx, ly, rz, k in ((-3.35, -1.02, .4, .62), (-2.95, -1.20, 1.9, .55), (2.52, -1.12, .9, .50)):
        for o in bk:
            x, y, z = deck(lx, ly); s.put(o, x, y, k / max(o["size"][:2]), rz, layer="ship" if lx > -2.5 else near, z=z)
    # lashings over the goods, rail to rail
    L = []; rl = lambda lx, sd: np.array(world(*(ship3d.hull(np.interp(lx, ship3d.X(np.linspace(-1, 1, 99), 1.0), np.linspace(-1, 1, 99)), 1.0) * (1, sd, 1))))      # noqa: E731
    for lx, sd, tops in ((2.62, 1, [(1.17, 1.43), (.85, 1.42)]), (.36, 1, [(1.44, 1.46), (1.11, 1.45)]), (3.2, -1, [(1.05, 1.42), (.74, 1.40)])):
        p = [rl(lx, sd)] + [np.array(deck(lx, sd * a, b)) for a, b in tops] + [np.array(deck(lx + .05, sd * (tops[-1][0] - .06), .03))]; L.append((np.array(p), .016))
    s.add(ship3d.ropes("lashings", L, rope, Matrix.Identity(4)), "ship")


# ------------------------------------------------------------------ the lamp
def lamp(s, power):
    """A clay lamp with openings, hung from the mast by three cords; its small flame is hidden in it."""
    hook = np.array(deck(LAMP[0], LAMP[1], LAMP[2] * S)); c = hook - (0, 0, .52); mat = bpy.data.materials.new("lampclay"); N, L = nodes(mat); N["Principled BSDF"].inputs["Base Color"].default_value = (.36, .17, .085, 1)
    n, m = 48, 26; a = np.linspace(0, 2 * math.pi, n, endpoint=False); u = np.linspace(0, 1, m); r = np.interp(u, [0, .06, .30, .55, .80, .92, 1], [.05, .085, .125, .130, .105, .075, .082]); z = u * .27 - .13
    V = np.stack([np.outer(r, np.cos(a)), np.outer(r, np.sin(a)), np.repeat(z[:, None], n, 1)], -1).reshape(-1, 3); F = [f for f in v.quads(m, n, True) if not ((f % n).min() % 6 < 3 and 6 <= f.min() // n <= 18 and (f % n).max() % 6 != 0)]
    o = v.mesh("lamp", V, np.array(F), None, mat); o.location = c; md = o.modifiers.new("t", "SOLIDIFY"); md.thickness = .010; s.add(o, "lamp")
    fl = bpy.data.materials.new("flame"); N, L = nodes(fl); e = N.new("ShaderNodeEmission"); e.inputs[0].default_value = (1, .50, .16, 1); e.inputs[1].default_value = 26; L.new(e.outputs[0], N["Material Output"].inputs[0])
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.066, location=tuple(c + (0, 0, -.01))); q = bpy.context.object; q.scale = (1, 1, 1.35); q.data.materials.append(fl); q.visible_diffuse = q.visible_glossy = q.visible_shadow = False; s.add(q, "lamp")
    s.add(ship3d.ropes("cords", [(np.array([c + (.075 * math.cos(b), .075 * math.sin(b), .13), hook]), .007) for b in (.4, 2.5, 4.6)], ship3d.plain("cord", srgb("#5b4630")), Matrix.Identity(4)), "lamp")
    m = ship3d.Mesh(); x, y, z = deck(ship3d.MAST, 0, LAMP[2] * S); ship3d.beam(m, [(x, y, z + .03), (hook[0] - .12, hook[1], z + .03)], (0, 1, 0), (0, 0, 1), .07, .07); s.add(m.object("arm", ship3d.wood("arm_wood", (1, .9, .8)), Matrix.Identity(4)), "ship")
    s.lamp(tuple(c), power, (1.0, .60, .27), .10)
    return c


def build(s, shots=None, power=620, near="ship", cool=2.4, seen=.045, fill=.09, exposure=.6, stern=True):
    v._M.clear()
    ship3d.ship(s, 0, 0, 0, sail="reefed", layer="ship", scale=S, z=Z0, brace=66, band="#a8622c", cloth=(.80, .73, .66), rope=.014)
    cargo(s, near, stern); lamp(s, power)
    s.light(hdr="overcast_soil_puresky", turn=180, sun=cool, sun_col=(.62, .82, .88), sun_dir=(.62, -.60, -.50), sky_tint=(.72, .96, .96), seen=seen, fill=fill, exposure=exposure, look="AgX - Medium High Contrast")
    bpy.data.objects["sun"].data.angle = math.radians(40)                      # the light behind the clouds: broad and soft
