"""The shore where the two seas meet, as a real 3D set (Blender, run with a python that has `bpy`).

Backgrounds for the prophet-story films (owner 2026-12-22: 3D backgrounds, our own light figures on top, no paid
generator). Only places and objects: no person, no figure. Models, sand and sky: Poly Haven (CC0).

  <bpy python> -I pipeline/plates3d/coast.py look  <assets> <out_dir> [shot ...]     quick looks
  <bpy python> -I pipeline/plates3d/coast.py plate <assets> <out_dir> <shot>          full plates: layers + position
"""
import math
import sys
import time
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector

MODE, A, OUT = sys.argv[1], Path(sys.argv[2]), Path(sys.argv[3])
ONLY = sys.argv[4:]
rng = np.random.default_rng(65)
TIP = 31.0                                     # the spit ends here (metres, +y = out to sea)

# camera position, target, vertical field of view of the FINAL frame, how much wider the plate is (x, y)
SHOTS = {
    "s1": ((-5.0, -20.0, 12.5), (2.2, 23.0, 5.6), 58, (1.22, 1.16)),
    "s2": ((-8.5, 3.0, 3.2), (0.6, 18.0, 0.9), 58, (1.70, 1.14)),
    "s3": ((-2.4, 6.2, 3.1), (1.0, 17.0, 0.5), 56, (1.26, 1.16)),
    "s4": ((-0.6, 8.8, 3.1), (4.4, 18.0, 0.9), 52, (1.26, 1.16)),
}
# where the light figures stand, per shot: (metres from the camera, metres to its right)  [renderer: mk_p2_3d.js]
MARKS = {"s1": [(27, 0.3), (25.5, -1.6), (37, 3.0)], "s2": [(9.0, -1.5), (9.0, -3.6), (15.0, 1.4)],
         "s3": [(6.4, -0.80), (9.6, -2.1), (6.4, 0.90)], "s4": [(3.4, -1.0), (6.6, 0.35)]}
DENSITY = 0.92                                 # plate pixels per final pixel (final: 1080 x 1920)


# ------------------------------------------------------------------ noise (numpy, periodic lattice)
_L = rng.random((256, 256))


def vn(x, y):
    xi, yi = np.floor(x).astype(int), np.floor(y).astype(int)
    fx, fy = x - xi, y - yi
    fx, fy = fx * fx * (3 - 2 * fx), fy * fy * (3 - 2 * fy)
    g = lambda i, j: _L[(xi + i) % 256, (yi + j) % 256]                       # noqa: E731
    return (g(0, 0) * (1 - fx) + g(1, 0) * fx) * (1 - fy) + (g(0, 1) * (1 - fx) + g(1, 1) * fx) * fy


def fbm(x, y, o=4):
    s, a, n = 0.0, 0.5, 0.0
    for _ in range(o):
        s, n = s + a * vn(x, y), n + a
        x, y, a = x * 2.03 + 17.1, y * 2.03 + 9.7, a * 0.5
    return s / n


def inside(x, y):
    """Signed distance-like value: metres inside the spit (+) or out in the water (-)."""
    k = np.clip((y + 60) / (TIP + 60), 0, 1.6)
    w = 40 * (1 - k ** 1.35)
    d = w - np.abs(x - 1.0 * np.sin(y / 11.0))
    d = np.where(y > TIP, -np.hypot(np.abs(x), y - TIP) - 0.0, d)
    return d + 2.4 * (fbm(x * 0.16 + 5, y * 0.16) - 0.5) + 0.7 * (fbm(x * 0.7, y * 0.7 + 3) - 0.5)


def ground(x, y):
    d = inside(x, y)
    h = np.where(d > 0, 1.55 * np.tanh(d / 13.0), d * 0.10)
    dune = np.clip((d - 3) / 9, 0, 1)
    h = h + dune * (0.85 * (fbm(x * 0.11 + 40, y * 0.09 + 11, 3) - 0.45) + 0.10 * (fbm(x * 0.9, y * 0.9) - 0.5))
    return h


# ------------------------------------------------------------------ helpers
def mesh_grid(name, X, Y, Z, attrs=None):
    n, m = X.shape
    v = np.stack([X, Y, Z], -1).reshape(-1, 3).astype(np.float32)
    i = np.arange(n * m).reshape(n, m)
    f = np.stack([i[:-1, :-1], i[1:, :-1], i[1:, 1:], i[:-1, 1:]], -1).reshape(-1, 4)
    me = bpy.data.meshes.new(name)
    me.from_pydata(v.tolist(), [], f.tolist())
    me.polygons.foreach_set("use_smooth", np.ones(len(f), bool))
    for k, a in (attrs or {}).items():
        at = me.attributes.new(k, "FLOAT", "POINT")
        at.data.foreach_set("value", a.reshape(-1).astype(np.float32))
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    return ob


def nodes(mat):
    mat.use_nodes = True
    return mat.node_tree.nodes, mat.node_tree.links


def tex(N, path, data=False):
    t = N.new("ShaderNodeTexImage"); t.image = bpy.data.images.load(str(path), check_existing=True)
    if data:
        t.image.colorspace_settings.name = "Non-Color"
    return t


def mixc(N, L, fac, a, b, mode="MIX"):
    m = N.new("ShaderNodeMix"); m.data_type = "RGBA"; m.blend_type = mode
    for s, v in ((m.inputs[0], fac), (m.inputs[6], a), (m.inputs[7], b)):
        if hasattr(v, "links"):
            L.new(v, s)
        else:
            s.default_value = v
    return m.outputs[2]


def ramp(N, L, src, stops):
    r = N.new("ShaderNodeValToRGB"); L.new(src, r.inputs[0]); e = r.color_ramp.elements
    while len(e) < len(stops):
        e.new(0.5)
    for el, (p, c) in zip(e, stops):
        el.position, el.color = p, (c if len(c) == 4 else (*c, 1))
    return r.outputs[0]


def attr(N, name):
    a = N.new("ShaderNodeAttribute"); a.attribute_name = name
    return a.outputs["Fac"]


# ------------------------------------------------------------------ materials
def sand_mat():
    mat = bpy.data.materials.new("sand"); N, L = nodes(mat); b = N["Principled BSDF"]
    co = N.new("ShaderNodeTexCoord").outputs["Object"]

    def layer(scale, rot):
        mp = N.new("ShaderNodeMapping"); L.new(co, mp.inputs[0]); mp.inputs["Scale"].default_value = (scale,) * 3
        mp.inputs["Rotation"].default_value = (0, 0, rot)
        d, n = tex(N, A / "coast_sand_01_diff.jpg"), tex(N, A / "coast_sand_01_nor.jpg", True)
        L.new(mp.outputs[0], d.inputs[0]); L.new(mp.outputs[0], n.inputs[0])
        return d.outputs[0], n.outputs[0]
    (d1, n1), (d2, n2) = layer(0.22, 0.3), layer(0.071, 1.4)
    big = N.new("ShaderNodeTexNoise"); big.inputs["Scale"].default_value = 0.12; L.new(co, big.inputs[0])
    col = mixc(N, L, 0.5, d1, d2)
    col = mixc(N, L, 1.0, col, (2.05, 1.62, 1.12, 1), "MULTIPLY")             # warm golden sand
    col = mixc(N, L, 0.42, col, ramp(N, L, big.outputs[0], [(0.35, (0.62, 0.40, 0.20)), (0.65, (0.92, 0.70, 0.42))]))
    wet = attr(N, "wet")
    col = mixc(N, L, wet, col, mixc(N, L, 1.0, col, (0.46, 0.42, 0.40, 1), "MULTIPLY"))
    L.new(col, b.inputs["Base Color"])
    ro = N.new("ShaderNodeMapRange"); L.new(wet, ro.inputs[0]); ro.inputs[3].default_value, ro.inputs[4].default_value = 0.95, 0.28
    L.new(ro.outputs[0], b.inputs["Roughness"])
    nm = N.new("ShaderNodeNormalMap"); nm.inputs[0].default_value = 0.9; L.new(mixc(N, L, 0.5, n1, n2), nm.inputs[1])
    rip = N.new("ShaderNodeTexWave"); rip.inputs["Scale"].default_value = 0.9; rip.inputs["Distortion"].default_value = 5.0
    rip.inputs["Detail"].default_value = 2; L.new(co, rip.inputs[0])
    bp = N.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = 0.16; bp.inputs["Distance"].default_value = 0.12
    L.new(rip.outputs[1], bp.inputs["Height"]); L.new(nm.outputs[0], bp.inputs["Normal"]); L.new(bp.outputs[0], b.inputs["Normal"])
    return mat


def sea_mat():
    mat = bpy.data.materials.new("sea"); N, L = nodes(mat); b = N["Principled BSDF"]
    co = N.new("ShaderNodeTexCoord").outputs["Object"]
    side, depth, foam = attr(N, "side"), attr(N, "depth"), attr(N, "foam")
    left = ramp(N, L, depth, [(0.0, (0.20, 0.42, 0.50)), (0.22, (0.030, 0.16, 0.34)), (1.0, (0.010, 0.055, 0.19))])
    right = ramp(N, L, depth, [(0.0, (0.30, 0.62, 0.55)), (0.25, (0.030, 0.42, 0.42)), (1.0, (0.010, 0.24, 0.28))])
    col = mixc(N, L, side, left, right)
    col = mixc(N, L, foam, col, (0.93, 0.96, 0.97, 1))
    L.new(col, b.inputs["Base Color"])
    b.inputs["IOR"].default_value = 1.33
    r = N.new("ShaderNodeMapRange"); L.new(foam, r.inputs[0]); r.inputs[3].default_value, r.inputs[4].default_value = 0.10, 0.8
    L.new(r.outputs[0], b.inputs["Roughness"])
    prev = None
    for sc, st, di in ((0.16, 0.55, 0.9), (0.65, 0.45, 0.22), (2.6, 0.35, 0.05)):
        n = N.new("ShaderNodeTexNoise"); n.inputs["Detail"].default_value = 4; n.inputs["Scale"].default_value = sc
        mp = N.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (0.45, 1.0, 1.0); L.new(co, mp.inputs[0]); L.new(mp.outputs[0], n.inputs[0])
        bp = N.new("ShaderNodeBump"); bp.inputs["Strength"].default_value, bp.inputs["Distance"].default_value = st, di
        L.new(n.outputs[0], bp.inputs["Height"])
        if prev:
            L.new(prev, bp.inputs["Normal"])
        prev = bp.outputs[0]
    L.new(prev, b.inputs["Normal"])
    return mat


def hill_mat():
    mat = bpy.data.materials.new("hill"); N, L = nodes(mat); b = N["Principled BSDF"]
    b.inputs["Base Color"].default_value = (0.42, 0.36, 0.42, 1); b.inputs["Roughness"].default_value = 1
    e = N.new("ShaderNodeEmission"); e.inputs[0].default_value = (0.40, 0.50, 0.68, 1); e.inputs[1].default_value = 0.75
    m = N.new("ShaderNodeMixShader"); m.inputs[0].default_value = 0.62
    L.new(b.outputs[0], m.inputs[1]); L.new(e.outputs[0], m.inputs[2]); L.new(m.outputs[0], N["Material Output"].inputs[0])
    return mat


# ------------------------------------------------------------------ the set
def load(name):
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=str(A / name / f"{name}.gltf"))
    obs = [o for o in bpy.data.objects if o not in before and o.type == "MESH"]
    for o in obs:
        o.parent = None; o.rotation_mode = "XYZ"
        me = o.data
        c = np.zeros(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", c); c = c.reshape(-1, 3)
        c = (np.c_[c, np.ones(len(c))] @ np.array(o.matrix_world).T)[:, :3]          # apply the import transform
        c -= [(c[:, 0].min() + c[:, 0].max()) / 2, (c[:, 1].min() + c[:, 1].max()) / 2, c[:, 2].min()]
        me.vertices.foreach_set("co", c.astype(np.float32).ravel()); me.update()
        o.matrix_world.identity()
        o["size"] = [float(v) for v in c.max(0) - c.min(0)]
        bpy.context.scene.collection.objects.unlink(o) if o.name in bpy.context.scene.collection.objects else None
    return obs


def put(src, x, y, s, rz, sink=0.0, tilt=(0, 0), layer=None):
    o = src.copy(); bpy.context.scene.collection.objects.link(o)
    z = float(ground(np.array([x]), np.array([y]))[0])
    o.location, o.scale, o.rotation_euler = (x, y, z - sink), (s,) * 3, (tilt[0], tilt[1], rz)
    LAYERS[layer].append(o)
    return o


LAYERS = {"back": [], "rock": [], "front": []}


def recolor(obs, fac, tint, gain):
    """Pull a model's own colour texture towards a tint (each material once)."""
    for m in {ms.material for o in obs for ms in o.material_slots if ms.material}:
        N, L = nodes(m); p = next((q for q in N if q.type == "BSDF_PRINCIPLED"), None)
        if p and p.inputs["Base Color"].links:
            src = p.inputs["Base Color"].links[0].from_socket
            bw = N.new("ShaderNodeRGBToBW"); L.new(src, bw.inputs[0])
            v = N.new("ShaderNodeMath"); v.operation = "MULTIPLY"; v.inputs[1].default_value = 3.2 * gain; L.new(bw.outputs[0], v.inputs[0])
            c = mixc(N, L, 1.0, tint, (1, 1, 1, 1), "MULTIPLY")
            k = N.new("ShaderNodeVectorMath"); k.operation = "SCALE"; L.new(c, k.inputs[0]); L.new(v.outputs[0], k.inputs["Scale"])
            L.new(mixc(N, L, fac, src, k.outputs[0]), p.inputs["Base Color"])


def build():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    # ground
    xs, ys = np.linspace(-62, 62, 560), np.linspace(-70, 46, 560)
    X, Y = np.meshgrid(xs, ys, indexing="ij"); Z = ground(X, Y)
    g = mesh_grid("ground", X, Y, Z, {"wet": np.clip((0.30 - Z) / 0.24, 0, 1)}); g.data.materials.append(sand_mat())
    # sea: dense near the shore, stretched to the horizon
    u = np.linspace(-1, 1, 620); s = np.sign(u) * (75 * np.abs(u) + 5000 * np.abs(u) ** 9)
    X, Y = np.meshgrid(s, s + 20, indexing="ij"); d = -ground(np.clip(X, -200, 200), np.clip(Y, -200, 200))
    seam = 2.6 * np.sin(Y / 13.0) + 5 * (fbm(X * 0.05, Y * 0.05 + 60, 3) - 0.5)
    side = 1 / (1 + np.exp(-(X - seam) / 0.9))
    n1, n2 = fbm(X * 0.9, Y * 0.9, 4), fbm(X * 0.35 + 9, Y * 0.35, 3)
    shore = np.clip(1 - np.abs(d - 0.045 - 0.05 * n2) / 0.05, 0, 1) + 0.75 * np.clip(1 - np.abs(d - 0.24 - 0.14 * n2) / 0.05, 0, 1) * (n1 > 0.46)
    line = np.exp(-((X - seam) / (0.32 + 0.010 * np.clip(Y - TIP, 0, 400))) ** 2) * (n1 > 0.40) * (Y > TIP - 2) * np.exp(-np.clip(Y - TIP, 0, 1e4) / 170)
    w = mesh_grid("sea", X, Y, np.zeros_like(X), {"side": side, "depth": np.clip(d / 2.6, 0, 1) ** 0.8, "foam": np.clip(shore * (d < 2) + 0.8 * line, 0, 1)})
    w.data.materials.append(sea_mat())
    # distant hills on both horizons
    hm = hill_mat()
    for k, (dist, hgt) in enumerate(((1500, 95), (2300, 175))):
        a = np.linspace(-1.5, 1.5, 420); r = np.linspace(0, 1, 26); AA, RR = np.meshgrid(a, r, indexing="ij")
        top = hgt * (0.25 + 1.1 * fbm(AA * 5.5 + 31 * k, AA * 0 + 2.2 * k, 5)) * (0.22 + 0.78 * np.clip(np.abs(AA + 0.10) / 0.55, 0, 1))
        R = dist * (1 + 0.16 * RR); H = top * np.sin(np.pi * np.clip(RR, 0, 1)) * (0.86 + 0.28 * fbm(AA * 60, RR * 5 + k, 3)) - 2
        h = mesh_grid(f"hill{k}", np.sin(AA) * R, np.cos(AA) * R, H); h.data.materials.append(hm)
    # the rock of the junction, stones, grass
    rock = load("namaqualand_boulder_04")[0]; k = 5.6 / rock["size"][2]
    put(rock, 4.6, 19.5, k, 2.2, 0.5, layer="rock")
    b5 = load("namaqualand_boulder_05")[0]
    for x, y, h, rz in ((7.6, 15.6, 1.35, 0.4), (1.7, 23.0, 0.95, 2.0), (8.6, 21.5, 1.7, 4.2)):
        put(b5, x, y, h / b5["size"][2], rz, h * 0.22, layer="rock")
    stones = load("namaqualand_stones_01"); grass = load("grass_medium_01")
    recolor(grass, 0.62, (0.60, 0.50, 0.16, 1), 1.15)      # a drier, golden-green beach grass
    recolor([rock], 0.45, (0.42, 0.31, 0.22, 1), 1.0)      # sandstone, less orange than the scan
    n = 0
    while n < 150:
        x, y = rng.uniform(-30, 30), rng.uniform(-28, 29)
        if inside(np.array([x]), np.array([y]))[0] < 1.0:
            continue
        o = stones[rng.integers(len(stones))]; s = rng.uniform(0.10, 0.34) / max(o["size"]); n += 1
        put(o, x, y, s, rng.uniform(0, 6.3), 0.03, layer="back")
    clumps = [(-5.2, 12.2), (6.2, 12.6), (-6.5, 12.5), (-9.5, 9), (-11, 15), (7.5, 11), (10, 7), (-12, 2), (12, 13), (-7, -6), (6.5, 2.5), (13, -3), (-15, -9), (9, -10), (-2, -15), (4, -19), (-9, -17), (17, 4)]
    for cx, cy in clumps:
        for _ in range(rng.integers(16, 30)):
            x, y = cx + rng.normal(0, 1.25), cy + rng.normal(0, 1.1)
            if inside(np.array([x]), np.array([y]))[0] < 3.0 or min(math.hypot(x - c[0][0], y - c[0][1]) for c in SHOTS.values()) < 3.6:
                continue
            o = grass[rng.integers(len(grass))]
            put(o, x, y, rng.uniform(0.45, 0.95) / o["size"][2], rng.uniform(0, 6.3), 0.04, (rng.normal(0, 0.10), rng.normal(0, 0.10)), "front")
    LAYERS["back"] += [g, w] + [o for o in sc.collection.objects if o.name.startswith("hill")]
    # light: the sky's own light + a warm low sun from the left, behind the camera
    wd = bpy.data.worlds.new("w"); sc.world = wd; N, L = nodes(wd); bg = N["Background"]
    env = N.new("ShaderNodeTexEnvironment"); env.image = bpy.data.images.load(str(A / "kloofendal_48d_partly_cloudy_puresky.hdr"))
    mp = N.new("ShaderNodeMapping"); mp.inputs["Rotation"].default_value = (0, 0, math.radians(200)); L.new(N.new("ShaderNodeTexCoord").outputs["Generated"], mp.inputs[0])
    L.new(mp.outputs[0], env.inputs[0]); L.new(env.outputs[0], bg.inputs[0])
    lp = N.new("ShaderNodeLightPath"); st = N.new("ShaderNodeMapRange"); L.new(lp.outputs["Is Camera Ray"], st.inputs[0])
    st.inputs[3].default_value, st.inputs[4].default_value = 0.42, 1.0; L.new(st.outputs[0], bg.inputs[1])      # softer fill than the sky one sees
    sun = bpy.data.objects.new("sun", bpy.data.lights.new("sun", "SUN")); sc.collection.objects.link(sun)
    sun.data.energy, sun.data.color, sun.data.angle = 7.5, (1.0, 0.76, 0.50), math.radians(1.0)
    sun.rotation_euler = Vector((0.86, 0.30, -0.46)).to_track_quat("-Z", "Y").to_euler()
    # camera and film
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); sc.collection.objects.link(cam); sc.camera = cam
    cam.data.sensor_fit = "VERTICAL"; cam.data.clip_end = 20000
    sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 5; sc.cycles.transparent_max_bounces = 32
    sc.render.use_persistent_data = True
    sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Punchy"; sc.view_settings.exposure = 0.25
    return sc, cam


def aim(cam, shot, over=(1, 1)):
    p, t, fov, _ = SHOTS[shot]
    cam.location = p; cam.rotation_euler = (Vector(t) - Vector(p)).to_track_quat("-Z", "Y").to_euler()
    cam.data.angle = 2 * math.atan(math.tan(math.radians(fov) / 2) * over[1])


def show(sc, layers, sky):
    """Only these layers are seen by the camera; everything still casts its shadow and its light."""
    for k, obs in LAYERS.items():
        for o in obs:
            o.visible_camera = k in layers
    sc.render.film_transparent = not sky


def plate(sc, cam, shot):
    """sky.jpg + <layer>.png (colour, alpha) + <layer>_d.png (inverse depth 16 bit in R,G; sea mask in B) + meta.json."""
    import json
    import OpenEXR
    from PIL import Image
    from scipy import ndimage as nd
    p, tg, fov, over = SHOTS[shot]
    d = OUT / shot; d.mkdir(parents=True, exist_ok=True)
    f = (Vector(tg) - Vector(p)).normalized(); r = f.cross(Vector((0, 0, 1))).normalized(); u = r.cross(f)
    W, H = (int(round(v * DENSITY * o / 4)) * 4 for v, o in zip((1080, 1920), over))
    near = 1.2
    aim(cam, shot, over)
    sc.render.resolution_x, sc.render.resolution_y = W, H
    bpy.context.view_layer.use_pass_position = True
    im = sc.render.image_settings
    # the sky alone, wider still (the clouds drift)
    so = (over[0] * 1.35, over[1] * 1.12); aim(cam, shot, so); show(sc, (), True)
    sc.render.resolution_x, sc.render.resolution_y = (int(v * 0.8 * o) for v, o in zip((1080, 1920), so))
    sc.cycles.samples = 6; im.media_type = "IMAGE"; im.file_format = "JPEG"; im.quality = 93
    sc.render.filepath = str(d / "sky.jpg"); bpy.ops.render.render(write_still=True)
    aim(cam, shot, over); sc.render.resolution_x, sc.render.resolution_y = W, H
    for layer in LAYERS:
        if (d / f"{layer}_d.png").exists():                       # finished before a stop
            continue
        t0 = time.time(); show(sc, (layer,), False)
        sc.cycles.samples = 24
        im.media_type = "MULTI_LAYER_IMAGE"; im.file_format = "OPEN_EXR_MULTILAYER"; im.color_depth = "32"
        exr = d / f"{layer}.exr"; sc.render.filepath = str(exr); bpy.ops.render.render(write_still=True)
        im.media_type = "IMAGE"; im.file_format = "PNG"; im.color_mode = "RGBA"; im.color_depth = "8"
        bpy.data.images["Render Result"].save_render(str(d / f"{layer}.png"))
        with OpenEXR.File(str(exr), separate_channels=True) as e:
            ch = {k: c for q in e.parts for k, c in q.channels.items() if ".Position." in k}
            pos = np.stack([np.array(next(c for k, c in ch.items() if k.endswith(x)).pixels) for x in (".X", ".Y", ".Z")], -1)
        exr.unlink()
        alpha = np.asarray(Image.open(d / f"{layer}.png"))[..., 3]
        z = (pos - np.array(p)) @ np.array(f)
        good = (alpha > 250) & (z > 0.05)
        if good.any():
            i = nd.distance_transform_edt(~good, return_distances=False, return_indices=True)
            z, pz = z[tuple(i)], pos[..., 2][tuple(i)]
        else:
            z, pz = np.full(alpha.shape, 50.0), np.ones(alpha.shape)
        q = np.clip(near / np.maximum(z, near) * 65535, 0, 65535).astype(np.uint16)
        sea = (np.abs(pz) < 0.004) & good if layer == "back" else np.zeros_like(good)
        sea = nd.uniform_filter(sea.astype(np.float32), 5)
        out = np.stack([q >> 8, q & 255, (sea * 255).astype(np.uint16)], -1).astype(np.uint8)
        Image.fromarray(out).save(d / f"{layer}_d.png")
        print(f"{shot} {layer} {W}x{H} {time.time() - t0:.0f}s", flush=True)
    gx, gy = np.arange(-40, 41, 1.0), np.arange(-40, 41, 1.0); GX, GY = np.meshgrid(gx, gy, indexing="ij")
    th = math.tan(math.radians(fov) / 2)
    json.dump({"shot": shot, "p": list(p), "f": list(f), "r": list(r), "u": list(u), "th": th, "near": near, "w": W, "h": H,
               "tan": [th * 1080 / 1920 * over[0], th * over[1]], "skyTan": [th * 1080 / 1920 * so[0], th * so[1]],
               "ground": {"x0": -40, "y0": -40, "n": 81, "z": [round(float(v), 3) for v in ground(GX, GY).ravel()]}}, open(d / "meta.json", "w"))


if __name__ == "__main__":
    t0 = time.time(); sc, cam = build(); OUT.mkdir(parents=True, exist_ok=True); print(f"built {time.time() - t0:.1f}s", flush=True)
    for shot in ONLY or SHOTS:
        if MODE == "look":
            sc.render.resolution_x, sc.render.resolution_y, sc.cycles.samples = 360, 640, 16
            aim(cam, shot); posts = []
            f = (Vector(SHOTS[shot][1]) - Vector(SHOTS[shot][0])); f.z = 0; f.normalize(); r = Vector((f.y, -f.x, 0))
            for dep, lat in MARKS[shot]:                          # stand-ins, only in the quick looks
                q = Vector(SHOTS[shot][0]) + f * dep + r * lat; gz = float(ground(np.array([q.x]), np.array([q.y]))[0])
                bpy.ops.mesh.primitive_uv_sphere_add(radius=0.5, location=(q.x, q.y, gz + 0.85)); o = bpy.context.object; o.scale = (1, 1, 1.75); posts.append(o)
            sc.render.filepath = str(OUT / f"look_{shot}.png"); bpy.ops.render.render(write_still=True)
            print(shot, "ground under the camera", round(float(ground(np.array([SHOTS[shot][0][0]]), np.array([SHOTS[shot][0][1]]))[0]), 2))
            for o in posts:
                bpy.data.objects.remove(o)
        else:
            plate(sc, cam, shot)
