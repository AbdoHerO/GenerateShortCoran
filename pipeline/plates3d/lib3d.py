"""Shared toolkit of the 3D sets for the story films (Blender, needs a python with `bpy`; docs/stories3d/BRIEF.md).

A set is a module of this folder with:
  SHOTS  {id: (camera xyz, target xyz, vertical fov of the FINAL frame, (overscan x, overscan y))}
  MARKS  {id: [(metres ahead, metres right), ...]}   stand-in posts drawn in the quick looks only (where lights stand)
  ground(x, y)                                        height of the floor (numpy arrays), used to stand the figures
  build(s)                                            fills the Set: s.add(obj, layer) ... and the light (s.light(...))
  SKY = False                                         only for interiors (no sky plate)
Layers are free names; "back" is the floor + sea + far land. Everything casts its shadow in every layer.
Run through render3d.py. Places and objects only; people come from people.py as sprites; never a face.
"""
import json
import math
import os
import time
from pathlib import Path

if not os.environ.get("RENDER_HEAVY"):         # a draft (not started by heavy.sh): if memory runs out, the kernel stops this one, never the film being exported
    try:
        Path("/proc/self/oom_score_adj").write_text("900")
    except OSError:
        pass

import bpy  # noqa: E402
import numpy as np  # noqa: E402
from mathutils import Vector  # noqa: E402

rng = np.random.default_rng(65)
DENSITY = 0.92                                 # plate pixels per final pixel (final: 1080 x 1920)
SAMPLES = 24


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


def srgb(h):
    """'#rrggbb' -> linear rgba for a Blender socket."""
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return (*(v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in c), 1.0)


_GATES = []


def free_gb():
    """Free memory in GB: the smaller of the machine's figure and the container's own limit (13.3 GB for all of us)."""
    free = int(next(x for x in open("/proc/meminfo") if x.startswith("MemAvailable")).split()[1]) / 2 ** 20
    for line in open("/proc/self/cgroup"):
        _, ctl, rel = line.strip().split(":", 2)
        v1 = "memory" in ctl.split(",")
        if not v1 and ctl:
            continue
        root = Path("/sys/fs/cgroup/memory" if v1 else "/sys/fs/cgroup"); d = root / rel.strip("/")
        names = ("memory.limit_in_bytes", "memory.usage_in_bytes", "total_") if v1 else ("memory.max", "memory.current", "")
        while True:                                            # the tightest limit up the tree
            try:
                top = (d / names[0]).read_text().strip()
                if top != "max" and int(top) < 2 ** 50:
                    st = dict(x.split() for x in (d / "memory.stat").read_text().splitlines())
                    cache = sum(int(st.get(names[2] + k, 0)) for k in ("inactive_file", "active_file"))
                    free = min(free, (int(top) - int((d / names[1]).read_text()) + cache) / 2 ** 30)
            except OSError:
                pass
            if d == root or d == d.parent:
                break
            d = d.parent
    return free


def gate(kind, need_gb=5.0):
    """Wait for our turn: one process per kind (plate | look) and enough free memory. Blender takes 3.5-5 GB and this
    machine has 15: several at once were killed without a word (2026-12-23). Held until the process ends."""
    import fcntl
    f = open(f"/tmp/lib3d_{kind}.gate", "w"); fcntl.flock(f, fcntl.LOCK_EX); _GATES.append(f)
    if kind != "look":
        os.nice(5)                                             # quick looks go first
    said = False
    while True:
        free = free_gb()
        beside = os.system("pgrep -f 'render.mjs video' >/dev/null") == 0        # an export still grows: leave it room
        if free >= need_gb + (2.5 if beside else 0):
            return
        if not said:
            print(f"waiting for memory ({free:.1f} GB free, {need_gb} needed)", flush=True); said = True
        time.sleep(3)


class Set:
    def __init__(self, module, assets):
        self.m, self.A, self.layers, self.hidden = module, Path(assets), {}, []
        bpy.ops.wm.read_factory_settings(use_empty=True)
        self.sc = bpy.context.scene
        module.build(self)
        self._camera()

    # -------------------------------------------------- objects
    def add(self, obs, layer):
        for o in (obs if isinstance(obs, (list, tuple)) else [obs]):
            if o.name not in self.sc.collection.objects:
                self.sc.collection.objects.link(o)
            self.layers.setdefault(layer, []).append(o)
        return obs

    def gz(self, x, y):
        return float(self.m.ground(np.array([float(x)]), np.array([float(y)]))[0])

    def load(self, name):
        """A Poly Haven glTF as template objects: centred, standing on z = 0, o["size"] in metres. Copy with put()."""
        before = set(bpy.data.objects)
        bpy.ops.import_scene.gltf(filepath=str(self.A / name / f"{name}.gltf"))
        bpy.context.view_layer.update()
        obs = [o for o in bpy.data.objects if o not in before and o.type == "MESH"]
        for o in obs:
            mw = np.array(o.matrix_world); o.parent = None; o.rotation_mode = "XYZ"
            me = o.data
            c = np.zeros(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", c); c = c.reshape(-1, 3)
            c = (np.c_[c, np.ones(len(c))] @ mw.T)[:, :3]
            c -= [(c[:, 0].min() + c[:, 0].max()) / 2, (c[:, 1].min() + c[:, 1].max()) / 2, c[:, 2].min()]
            me.vertices.foreach_set("co", c.astype(np.float32).ravel()); me.update()
            o.matrix_world.identity(); o["size"] = [float(v) for v in c.max(0) - c.min(0)]
            if o.name in self.sc.collection.objects:
                self.sc.collection.objects.unlink(o)
        return obs

    def put(self, src, x, y, s, rz, sink=0.0, tilt=(0, 0), layer="back", z=None):
        o = src.copy()
        o.location = (x, y, (self.gz(x, y) if z is None else z) - sink); o.scale = (s,) * 3; o.rotation_euler = (tilt[0], tilt[1], rz)
        return self.add(o, layer)

    # -------------------------------------------------- light
    def light(self, hdr="kloofendal_48d_partly_cloudy_puresky", turn=200, seen=1.0, fill=0.42, sun=7.5, sun_col=(1.0, 0.76, 0.50),
              sun_dir=(0.86, 0.30, -0.46), sky_tint=(1, 1, 1), exposure=0.25, look="AgX - Punchy"):
        """Sky from an HDR (`seen`: brightness for the camera, `fill`: as light) + one sun (`sun_dir`: where the light goes)."""
        sc = self.sc; wd = bpy.data.worlds.new("w"); sc.world = wd; N, L = nodes(wd); bg = N["Background"]
        env = N.new("ShaderNodeTexEnvironment"); env.image = bpy.data.images.load(str(self.A / f"{hdr}.hdr"))
        mp = N.new("ShaderNodeMapping"); mp.inputs["Rotation"].default_value = (0, 0, math.radians(turn))
        L.new(N.new("ShaderNodeTexCoord").outputs["Generated"], mp.inputs[0]); L.new(mp.outputs[0], env.inputs[0])
        L.new(mixc(N, L, 1.0, env.outputs[0], (*sky_tint, 1), "MULTIPLY"), bg.inputs[0])
        lp = N.new("ShaderNodeLightPath"); st = N.new("ShaderNodeMapRange"); L.new(lp.outputs["Is Camera Ray"], st.inputs[0])
        st.inputs[3].default_value, st.inputs[4].default_value = fill, seen; L.new(st.outputs[0], bg.inputs[1])
        if sun:
            o = bpy.data.objects.new("sun", bpy.data.lights.new("sun", "SUN")); sc.collection.objects.link(o)
            o.data.energy, o.data.color, o.data.angle = sun, sun_col, math.radians(1.0)
            o.rotation_euler = Vector(sun_dir).to_track_quat("-Z", "Y").to_euler()
        sc.view_settings.view_transform = "AgX"; sc.view_settings.look = look; sc.view_settings.exposure = exposure

    def lamp(self, loc, energy, col=(1.0, 0.62, 0.30), size=0.15):
        o = bpy.data.objects.new("lamp", bpy.data.lights.new("lamp", "POINT")); self.sc.collection.objects.link(o)
        o.location, o.data.energy, o.data.color, o.data.shadow_soft_size = loc, energy, col, size
        return o

    # -------------------------------------------------- camera and film
    def _camera(self):
        sc = self.sc; cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); sc.collection.objects.link(cam); sc.camera = self.cam = cam
        cam.data.sensor_fit = "VERTICAL"; cam.data.clip_start = 0.05; cam.data.clip_end = 20000
        sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"; sc.cycles.use_denoising = True
        sc.cycles.max_bounces = 5; sc.cycles.transparent_max_bounces = 32; sc.render.use_persistent_data = True

    def aim(self, shot, over=(1, 1)):
        p, t, fov, _ = self.m.SHOTS[shot]
        self.cam.location = p; self.cam.rotation_euler = (Vector(t) - Vector(p)).to_track_quat("-Z", "Y").to_euler()
        self.cam.data.angle = 2 * math.atan(math.tan(math.radians(fov) / 2) * over[1])

    def show(self, names, sky):
        """Only these layers are seen by the camera; everything still casts its shadow and its light."""
        for k, obs in self.layers.items():
            for o in obs:
                o.visible_camera = k in names
        self.sc.render.film_transparent = not sky

    def look(self, shot, out, samples=16):
        sc = self.sc; sc.render.resolution_x, sc.render.resolution_y, sc.cycles.samples = 360, 640, samples
        self.aim(shot); self.show(self.layers, True); posts = []
        p, tg = Vector(self.m.SHOTS[shot][0]), Vector(self.m.SHOTS[shot][1]); f = tg - p; f.z = 0; f.normalize(); r = Vector((f.y, -f.x, 0))
        for dep, lat in getattr(self.m, "MARKS", {}).get(shot, []):
            q = p + f * dep + r * lat
            bpy.ops.mesh.primitive_uv_sphere_add(radius=0.5, location=(q.x, q.y, self.gz(q.x, q.y) + 0.87)); o = bpy.context.object; o.scale = (1, 1, 1.75); posts.append(o)
        sc.render.image_settings.media_type = "IMAGE"; sc.render.image_settings.file_format = "PNG"
        sc.render.filepath = str(Path(out) / f"look_{shot}.png"); bpy.ops.render.render(write_still=True)
        for o in posts:
            bpy.data.objects.remove(o)

    def plate(self, shot, out):
        """sky.jpg + <layer>.png (colour, alpha) + <layer>_d.png (inverse depth 16 bit in R,G; sea mask in B) + meta.json."""
        import OpenEXR
        from PIL import Image
        from scipy import ndimage as nd
        sc = self.sc; p, tg, fov, over = self.m.SHOTS[shot]
        d = Path(out) / shot; d.mkdir(parents=True, exist_ok=True)
        f = (Vector(tg) - Vector(p)).normalized(); r = f.cross(Vector((0, 0, 1))).normalized(); u = r.cross(f)
        W, H = (int(round(v * DENSITY * o / 4)) * 4 for v, o in zip((1080, 1920), over))
        near = getattr(self.m, "NEAR", 1.2); has_sky = getattr(self.m, "SKY", True)
        bpy.context.view_layer.use_pass_position = True
        im = sc.render.image_settings; so = (over[0] * 1.35, over[1] * 1.12)
        if has_sky and not (d / "sky.jpg").exists():               # the sky alone, wider still (the clouds drift)
            self.aim(shot, so); self.show((), True)
            sc.render.resolution_x, sc.render.resolution_y = (int(v * 0.8 * o) for v, o in zip((1080, 1920), so))
            sc.cycles.samples = 6; im.media_type = "IMAGE"; im.file_format = "JPEG"; im.quality = 93
            sc.render.filepath = str(d / "sky.jpg"); bpy.ops.render.render(write_still=True)
        self.aim(shot, over); sc.render.resolution_x, sc.render.resolution_y = W, H
        kept = []
        for layer in self.layers:
            if (d / f"{layer}_d.png").exists():                    # finished before a stop
                kept.append(layer); continue
            t0 = time.time(); self.show((layer,), False); sc.cycles.samples = SAMPLES
            im.media_type = "MULTI_LAYER_IMAGE"; im.file_format = "OPEN_EXR_MULTILAYER"; im.color_depth = "32"
            exr = d / f"{layer}.exr"; sc.render.filepath = str(exr); bpy.ops.render.render(write_still=True)
            im.media_type = "IMAGE"; im.file_format = "PNG"; im.color_mode = "RGBA"; im.color_depth = "8"
            bpy.data.images["Render Result"].save_render(str(d / f"{layer}.png"))
            with OpenEXR.File(str(exr), separate_channels=True) as e:
                ch = {k: c for q in e.parts for k, c in q.channels.items() if ".Position." in k}
                pos = np.stack([np.array(next(c for k, c in ch.items() if k.endswith(x)).pixels) for x in (".X", ".Y", ".Z")], -1)
            exr.unlink()
            alpha = np.asarray(Image.open(d / f"{layer}.png"))[..., 3]
            if not (alpha > 8).any():                              # not in this shot at all
                (d / f"{layer}.png").unlink(); print(f"{shot} {layer}: not in the frame", flush=True); continue
            z = (pos - np.array(p)) @ np.array(f); good = (alpha > 250) & (z > 0.05)
            if good.any():
                i = nd.distance_transform_edt(~good, return_distances=False, return_indices=True)
                z, pz = z[tuple(i)], pos[..., 2][tuple(i)]
            else:
                z, pz = np.full(alpha.shape, 50.0), np.ones(alpha.shape)
            q = np.clip(near / np.maximum(z, near) * 65535, 0, 65535).astype(np.uint16)
            sea = (np.abs(pz) < 0.004) & good if layer == "back" and getattr(self.m, "SEA", False) else np.zeros_like(good)
            sea = nd.uniform_filter(sea.astype(np.float32), 5)
            Image.fromarray(np.stack([q >> 8, q & 255, (sea * 255).astype(np.uint16)], -1).astype(np.uint8)).save(d / f"{layer}_d.png")
            kept.append(layer); print(f"{shot} {layer} {W}x{H} {time.time() - t0:.0f}s", flush=True)
        x0, y0 = getattr(self.m, "GRID", (-40, -40)); g = np.arange(0, 81, 1.0); GX, GY = np.meshgrid(x0 + g, y0 + g, indexing="ij")
        th = math.tan(math.radians(fov) / 2)
        json.dump({"shot": shot, "p": list(p), "f": list(f), "r": list(r), "u": list(u), "th": th, "near": near, "w": W, "h": H, "layers": kept, "sky": has_sky,
                   "tan": [th * 1080 / 1920 * over[0], th * over[1]], "skyTan": [th * 1080 / 1920 * so[0], th * so[1]],
                   "ground": {"x0": x0, "y0": y0, "n": 81, "z": [round(float(v), 3) for v in self.m.ground(GX, GY).ravel()]}}, open(d / "meta.tmp", "w")); (d / "meta.tmp").replace(d / "meta.json")
