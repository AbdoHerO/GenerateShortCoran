"""Places of the 16:9 story films, rendered in Blender (Cycles) as layers with depth, one picture per light (docs/story_films/ENGINE.md).

  BP=data/plates3d/_bvenv/bin/python
  $BP -I pipeline/film3d/stage.py look  <set> <out_dir> [shot ...] [--clay] [--groups a=1,b=0.3]   small quick pictures (--clay: forms only, seconds)
  $BP -I pipeline/film3d/stage.py plate <set> [shot ...]                                  the finished layers (2-6 min a shot; finished ones are kept)
  $BP -I pipeline/film3d/stage.py probe <set>                                             the light that reaches the actors (after the shots, once per set)
  -> data/film3d/plates/<set>/<shot>/{meta.json, <layer>_<group>.f16.zst, <layer>_a.zst (alpha), <layer>_z.zst (inverse depth)}, <set>/{probes.npz, lights.json}

A set = pipeline/film3d/sets/<set>.py with
  SHOTS  {id: (camera xyz, target xyz, vertical fov of the FINAL frame, overscan)}   overscan 1.25 = 25 % wider and higher than the film frame
  PROBES [(x, y), ...]   where actors may stand (every 1-1.5 m)      FLOOR = 0.0
  build(s)               s.room(...), s.put(s.load("Sofa_01"), x, y, rz=90, layer="sofa"), s.lamp(...), s.world(...)
Layers: "back" = room, floor, everything against the walls. What stands free in front of something gets its own layer (the camera travels: behind it the
picture must exist). Every light belongs to a group ("lamp", "tv", "moon", "street" ...): the film turns each group up, down or lets it flicker.
Metres, degrees; z up. Places and things only: people are actors (actors.py), never part of a plate.
"""
import ctypes
import glob
import importlib
import json
import math
import os
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent)); sys.path.insert(0, str(ROOT / "pipeline" / "plates3d"))
import bpy  # noqa: E402
import numpy as np  # noqa: E402
import zstandard  # noqa: E402
from mathutils import Matrix, Vector  # noqa: E402

A = ROOT / "data" / "plates3d" / "_assets"
OUT = ROOT / "data" / "film3d" / "plates"
FW, FH, DENSITY = 1920, 1080, 0.8
LIGHT = 0.6                                    # the light is computed at this part of the size, its forms and colours at full size
SAMPLES = int(os.environ.get("SPP", 16))
rad = math.radians


def _tbb():
    for f in glob.glob(str(ROOT / "data/plates3d/_bvenv/lib/**/libtbb.so.12*"), recursive=True):
        try:
            return ctypes.CDLL(f, mode=ctypes.RTLD_GLOBAL)
        except OSError:
            pass


def denoise(col, alb, nor):
    """Open Image Denoise on one light's picture (HDR), guided by the colours and the shape of the place."""
    _tbb(); import oidn
    global _DEV
    if "_DEV" not in globals():
        _DEV = oidn.NewDevice(); oidn.CommitDevice(_DEV)
    f = oidn.NewFilter(_DEV, "RT"); H, W = col.shape[:2]; res = np.zeros((H, W, 3), np.float32)
    keep = [np.ascontiguousarray(a, np.float32) for a in (col, alb, nor)]
    for n, a in zip(("color", "albedo", "normal"), keep):
        oidn.SetSharedFilterImage(f, n, a, oidn.FORMAT_FLOAT3, W, H)
    oidn.SetSharedFilterImage(f, "output", res, oidn.FORMAT_FLOAT3, W, H)
    for fn in ("SetFilter1b", "SetFilterBool", "oidnSetFilterBool", "oidnSetFilter1b"):
        g = getattr(oidn, fn, None) or getattr(getattr(oidn, "RawFunctions", None), fn, None)
        if g:
            try:
                g(f, "hdr" if not fn.startswith("oidn") else b"hdr", True); break
            except Exception:  # noqa: BLE001
                continue
    oidn.CommitFilter(f); oidn.ExecuteFilter(f); e = oidn.GetDeviceError(_DEV); oidn.ReleaseFilter(f)
    if e and e[0]:
        raise RuntimeError(f"denoiser: {e}")
    return res


def nodes(m):
    m.use_nodes = True
    return m.node_tree.nodes, m.node_tree.links


def fetch(kind, name):
    p = A / name if kind == "model" else A / (f"{name}.hdr" if kind == "hdri" else f"{name}_diff.jpg")
    if not p.exists():
        subprocess.run([sys.executable, "-I", str(ROOT / "pipeline/plates3d/fetch_assets.py"), f"{kind}:{name}"], check=True)
    return p


def srgb(h):
    c = np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]); return tuple(float(v) for v in np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4))


class Set:
    def __init__(self, name):
        self.name = name; self.m = m = importlib.import_module(f"sets.{name}"); self.layers, self.lights, self.groups, self._mats, self._models, self.screens = {}, [], [], {}, {}, {}
        bpy.ops.wm.read_factory_settings(use_empty=True); self.sc = sc = bpy.context.scene
        sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"; sc.cycles.use_denoising = False; sc.cycles.max_bounces = 5; sc.cycles.diffuse_bounces = 3
        sc.cycles.glossy_bounces = 3; sc.cycles.transparent_max_bounces = 24; sc.cycles.caustics_reflective = sc.cycles.caustics_refractive = False; sc.cycles.blur_glossy = 1.0
        sc.cycles.sample_clamp_indirect = 6; sc.render.use_persistent_data = True; sc.cycles.use_adaptive_sampling = True; sc.cycles.adaptive_threshold = 0.05
        sc.view_settings.view_transform = "Standard"; self.vl = bpy.context.view_layer
        m.build(self)
        if not sc.world:
            self.world((0, 0, 0), 0)
        self.cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); sc.collection.objects.link(self.cam); sc.camera = self.cam
        self.cam.data.sensor_fit = "VERTICAL"; self.cam.data.clip_start = 0.04; self.cam.data.clip_end = 5000

    # ---------------------------------------------------------------- things
    def add(self, obs, layer="back"):
        for o in (obs if isinstance(obs, (list, tuple)) else [obs]):
            if not o.users_collection:
                self.sc.collection.objects.link(o)
            self.layers.setdefault(layer, []).append(o)
        return obs

    def load(self, name):
        """A Poly Haven model (downloaded when missing): centred on x, y and standing on z = 0. Copy it with put()."""
        if name in self._models:
            return self._models[name]
        fetch("model", name); before = set(bpy.data.objects)
        bpy.ops.import_scene.gltf(filepath=str(A / name / f"{name}.gltf")); bpy.context.view_layer.update()
        obs = [o for o in bpy.data.objects if o not in before]; ms = [o for o in obs if o.type == "MESH"]; P = []
        for o in ms:
            me = o.data; c = np.zeros(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", c); c = np.c_[c.reshape(-1, 3), np.ones(len(me.vertices))] @ np.array(o.matrix_world).T; P.append(c[:, :3])
        q = np.concatenate(P); c0 = np.array([(q[:, 0].min() + q[:, 0].max()) / 2, (q[:, 1].min() + q[:, 1].max()) / 2, q[:, 2].min()]); size = q.max(0) - q.min(0)
        for o, c in zip(ms, P):
            o.parent = None; o.data.vertices.foreach_set("co", (c - c0).astype(np.float32).ravel()); o.data.update(); o.matrix_world = Matrix.Identity(4); o.rotation_mode = "XYZ"
        for o in obs:
            for q_ in list(o.users_collection):
                q_.objects.unlink(o)
        self._models[name] = (ms, size); return self._models[name]

    def put(self, model, x=0, y=0, z=0.0, rz=0.0, s=1.0, layer="back", tilt=(0, 0), parts=None, group=None, h=None):
        """Copies of a model at x, y, z, turned by rz degrees; `h`: scaled to this height in metres; `parts`: only the meshes whose name holds one of these words."""
        ms, size = self.load(model) if isinstance(model, str) else model; made = []
        if h:
            s = h / float(size[2])
        for o in ms:
            if parts and not any(w in o.name for w in parts):
                continue
            c = o.copy(); c.location = (x, y, z); c.scale = (s,) * 3 if np.isscalar(s) else s; c.rotation_euler = (rad(tilt[0]), rad(tilt[1]), rad(rz)); made.append(c)
            if group:
                c.lightgroup = self.group(group)
        return self.add(made, layer)

    def mesh(self, name, v, f, mat=None, layer="back", smooth=False, uv=None):
        me = bpy.data.meshes.new(name); me.from_pydata([tuple(map(float, p)) for p in v], [], [tuple(map(int, q)) for q in f]); me.update()
        if smooth:
            me.polygons.foreach_set("use_smooth", [True] * len(me.polygons))
        o = bpy.data.objects.new(name, me)
        if mat:
            me.materials.append(mat)
        return self.add(o, layer)

    def box(self, x0, y0, z0, x1, y1, z1, mat=None, layer="back", bevel=0.0, name="box"):
        self.boxes = getattr(self, "boxes", 0) + 1; e = (self.boxes % 29) * 4e-5; (x0, x1), (y0, y1), (z0, z1) = ((min(p, q) - e, max(p, q) + e) for p, q in ((x0, x1), (y0, y1), (z0, z1)))      # less than a millimetre, never the same for neighbours: two faces in one plane would come out black (twin.py finds them)
        v = [(x, y, z) for z in (z0, z1) for y in (y0, y1) for x in (x0, x1)]; f = [(0, 2, 3, 1), (4, 5, 7, 6), (0, 1, 5, 4), (2, 6, 7, 3), (0, 4, 6, 2), (1, 3, 7, 5)]
        o = self.mesh(name, v, f, mat, layer)
        if bevel:
            b = o.modifiers.new("b", "BEVEL"); b.width = bevel; b.segments = 2
        return o

    def cloth(self, x0, y0, x1, y1, z, mat, layer="back", drop=0.0, wave=0.03, seed=1, n=70, thick=0.02, rz=0.0):
        """A soft sheet with folds lying at height z over a rectangle, its border falling `drop` metres (blanket, table cloth, rug: drop 0, wave 0.004)."""
        r = np.random.default_rng(seed); u = np.linspace(-1, 1, n); U, V = np.meshgrid(u, u, indexing="ij"); cx, cy, hx, hy = (x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2, (y1 - y0) / 2
        ex = drop / hx if drop else 0; ey = drop / hy if drop else 0; X, Y = U * (1 + ex), V * (1 + ey); Z = np.zeros_like(X)
        for _ in range(9):
            a, k, ph = r.uniform(0, np.pi), r.uniform(2, 9), r.uniform(0, 6.3); Z += np.abs(np.sin((X * hx * np.cos(a) + Y * hy * np.sin(a)) * k + ph + .6 * np.sin(Y * 3 + ph))) ** 1.6 * wave / 3.2
        ox, oy = np.maximum(np.abs(X) - 1, 0) * hx, np.maximum(np.abs(Y) - 1, 0) * hy; Z -= np.minimum(np.hypot(ox, oy) * 1.0, drop) * (drop > 0); fold = .02 * np.sin((X + Y) * 16) * (np.hypot(ox, oy) > .02)
        PX = np.clip(X, -1, 1) * hx + np.sign(X) * np.minimum(ox * .12 + (ox > 0) * .015, .06) + fold * (ox > 0); PY = np.clip(Y, -1, 1) * hy + np.sign(Y) * np.minimum(oy * .12 + (oy > 0) * .015, .06) + fold * (oy > 0)
        c, si = math.cos(rad(rz)), math.sin(rad(rz)); v = np.stack([cx + PX * c - PY * si, cy + PX * si + PY * c, z + Z], -1).reshape(-1, 3); i = np.arange(n - 1)[:, None] * n + np.arange(n - 1); f = np.stack([i, i + n, i + n + 1, i + 1], -1).reshape(-1, 4)
        o = self.mesh("cloth", v, f, mat, layer, smooth=True); m = o.modifiers.new("s", "SOLIDIFY"); m.thickness = thick; m.offset = -1; return o

    def pillow(self, x, y, z, w=.6, d=.4, t=.13, rz=0.0, mat=None, layer="back", tilt=0.0):
        n = 28; u = np.linspace(-1, 1, n); U, V = np.meshgrid(u, u, indexing="ij"); e = (np.clip(1 - U ** 4, 0, 1) * np.clip(1 - V ** 4, 0, 1)) ** .55; k = 1 - .06 * (np.abs(U * V))
        top = np.stack([U * w / 2 * k, V * d / 2 * k, e * t / 2 + .006 * np.sin(U * 7) * np.sin(V * 5)], -1).reshape(-1, 3); bot = top * [1, 1, -1]; i = np.arange(n - 1)[:, None] * n + np.arange(n - 1); f = np.stack([i, i + n, i + n + 1, i + 1], -1).reshape(-1, 4)
        o = self.mesh("pillow", np.concatenate([top, bot]), np.concatenate([f, f[:, ::-1] + n * n]), mat, layer, smooth=True); o.location = (x, y, z + t / 2); o.rotation_euler = (rad(tilt), 0, rad(rz)); return o

    def wall(self, p, q, h, mat, holes=(), t=0.12, layer="back", z0=0.0):
        """A wall from p to q (floor points, its face on the left of the way), with holes [(from, to, z0, z1), ...] in metres along the wall."""
        p, q = np.array(p, float), np.array(q, float); L = float(np.linalg.norm(q - p)); d = (q - p) / L; n = np.array([d[1], -d[0]]); xs = sorted({0.0, L, *[a for w in holes for a in w[:2]]}); out = []
        for a, b in zip(xs[:-1], xs[1:]):
            hs = sorted([w for w in holes if w[0] <= a + 1e-6 and w[1] >= b - 1e-6], key=lambda w: w[2]); z = z0
            for lo, hi in [(w[2], w[3]) for w in hs] + [(h, h)]:
                if lo - z > 1e-4:
                    c = [p + d * a, p + d * b, p + d * b + n * t, p + d * a + n * t]; v = [(*k, zz) for zz in (z, lo) for k in c]
                    out.append(self.mesh("wall", v, [(3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], mat, layer))
                z = hi
        return out

    def room(self, x0, y0, x1, y1, h=2.7, wall="painted_plaster_wall", floor="laminate_floor_02", ceil=None, wall_tint="#ffffff", floor_tint="#ffffff", holes=None, open_side=None, scale=(2.0, 2.0), skirting="#d8d2c6"):
        """Floor, ceiling and four walls seen from inside; holes = {"n"|"s"|"e"|"w": [(from, to, z0, z1)]} counted from the left end as seen from inside; open_side leaves one wall out."""
        W = self.pbr(wall, scale[0], wall_tint) if isinstance(wall, str) else wall; F = self.pbr(floor, scale[1], floor_tint) if isinstance(floor, str) else floor; holes = holes or {}
        self.box(x0 - .2, y0 - .2, -0.1, x1 + .2, y1 + .2, 0, F, name="floor"); self.box(x0 - .2, y0 - .2, h, x1 + .2, y1 + .2, h + .1, ceil or self.plain("ceil", "#cfcac0", .9), name="ceiling")
        ends = {"n": ((x0, y1), (x1, y1)), "e": ((x1, y1), (x1, y0)), "s": ((x1, y0), (x0, y0)), "w": ((x0, y0), (x0, y1))}
        for k, (p, q) in ends.items():
            if k == open_side:
                continue
            hs = holes.get(k, []); self.wall(q, p, h, W, [(np.hypot(*np.subtract(q, p)) - b, np.hypot(*np.subtract(q, p)) - a, lo, hi) for a, b, lo, hi in hs])
            if skirting:
                d = np.subtract(q, p) / np.hypot(*np.subtract(q, p)); n = np.array([d[1], -d[0]]); L = np.hypot(*np.subtract(q, p)); cuts = sorted([(a, b) for a, b, lo, hi in hs if lo < .05]); a0 = 0
                for a, b in cuts + [(L, L)]:
                    if a - a0 > .02:
                        c = [np.array(p) + d * a0, np.array(p) + d * a, np.array(p) + d * a + n * .014, np.array(p) + d * a0 + n * .014]
                        self.mesh("skirting", [(*k2, z) for z in (0, .09) for k2 in c], [(0, 1, 2, 3), (7, 6, 5, 4), (4, 5, 1, 0), (5, 6, 2, 1), (6, 7, 3, 2), (7, 4, 0, 3)], self.plain("skirt" + skirting, skirting, .5))
                    a0 = b
        return self

    # ---------------------------------------------------------------- materials
    def plain(self, name, col, rough=0.6, metal=0.0, emit=0.0, alpha=None):
        if name in self._mats:
            return self._mats[name]
        m = bpy.data.materials.new(name); N, _ = nodes(m); b = N["Principled BSDF"]; c = srgb(col) if isinstance(col, str) else tuple(col)
        b.inputs["Base Color"].default_value = (*c, 1); b.inputs["Roughness"].default_value = rough; b.inputs["Metallic"].default_value = metal
        if emit:
            b.inputs["Emission Color"].default_value = (*c, 1); b.inputs["Emission Strength"].default_value = emit
        if alpha is not None:
            b.inputs["Alpha"].default_value = alpha
        self._mats[name] = m; return m

    def glass(self, name="glass", tint=(1, 1, 1), rough=0.0):
        if name not in self._mats:
            m = bpy.data.materials.new(name); N, L = nodes(m); N.clear(); o = N.new("ShaderNodeOutputMaterial"); mx = N.new("ShaderNodeMixShader"); t = N.new("ShaderNodeBsdfTransparent"); g = N.new("ShaderNodeBsdfGlossy"); fr = N.new("ShaderNodeFresnel")
            t.inputs[0].default_value = (*tint, 1); g.inputs["Roughness"].default_value = rough; fr.inputs[0].default_value = 1.45
            L.new(fr.outputs[0], mx.inputs[0]); L.new(t.outputs[0], mx.inputs[1]); L.new(g.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], o.inputs[0]); self._mats[name] = m
        return self._mats[name]

    def pbr(self, tex, size=2.0, tint="#ffffff", rough=None, bump=0.35, turn=0.0, gain=1.0, key=None, metal=0.0):
        """A Poly Haven texture (tex id), one tile = `size` metres, laid on from the three sides (no uv needed), tinted."""
        k = key or f"{tex}{size}{tint}{rough}{turn}{gain}"
        if k in self._mats:
            return self._mats[k]
        fetch("tex", tex); m = bpy.data.materials.new(k); N, L = nodes(m); b = N["Principled BSDF"]; g = N.new("ShaderNodeNewGeometry"); mp = N.new("ShaderNodeMapping")
        mp.inputs["Scale"].default_value = (1 / size,) * 3; mp.inputs["Rotation"].default_value = (0, 0, rad(turn)); L.new(g.outputs["Position"], mp.inputs[0])

        def im(suffix, data):
            p = A / f"{tex}_{suffix}.jpg"
            if not p.exists():
                return None
            n = N.new("ShaderNodeTexImage"); n.image = bpy.data.images.load(str(p), check_existing=True); n.projection = "BOX"; n.projection_blend = 0.15
            if data:
                n.image.colorspace_settings.name = "Non-Color"
            L.new(mp.outputs[0], n.inputs[0]); return n
        d = im("diff", False); mx = N.new("ShaderNodeMix"); mx.data_type = "RGBA"; mx.blend_type = "MULTIPLY"; mx.inputs[0].default_value = 1.0
        t = srgb(tint) if isinstance(tint, str) else tint; L.new(d.outputs[0], mx.inputs[6]); mx.inputs[7].default_value = (*[v * gain for v in t], 1); L.new(mx.outputs[2], b.inputs["Base Color"])
        r = im("rough", True)
        if rough is not None or r is None:
            b.inputs["Roughness"].default_value = 0.7 if rough is None else rough
        else:
            L.new(r.outputs[0], b.inputs["Roughness"])
        h = im("disp", True)
        if h and bump:
            q = N.new("ShaderNodeBump"); q.inputs["Strength"].default_value = bump; q.inputs["Distance"].default_value = 0.02 * size / 2; L.new(h.outputs[0], q.inputs["Height"]); L.new(q.outputs[0], b.inputs["Normal"])
        b.inputs["Metallic"].default_value = metal; self._mats[k] = m; return m

    def picture(self, path, name, emit=0.0, rough=0.5):
        """An image file on an object with uv (a screen, a poster)."""
        m = bpy.data.materials.new(name); N, L = nodes(m); b = N["Principled BSDF"]; n = N.new("ShaderNodeTexImage"); n.image = bpy.data.images.load(str(path)); L.new(n.outputs[0], b.inputs["Base Color"]); b.inputs["Roughness"].default_value = rough
        if emit:
            L.new(n.outputs[0], b.inputs["Emission Color"]); b.inputs["Emission Strength"].default_value = emit
        return m

    # ---------------------------------------------------------------- light
    def group(self, g):
        if g not in self.groups:
            self.groups.append(g); self.vl.lightgroups.add(name=g)
        return g

    def lamp(self, group, loc, energy, col="#ffb070", size=0.08, kind="POINT", to=None, angle=60, blend=0.4, actors=True):
        """POINT, SPOT (`to`, `angle`), SUN (`to` = where it shines, energy about 0.05 moon, 3 sun) or AREA (`size` = (w, h), `to`)."""
        d = bpy.data.lights.new(group, kind); o = bpy.data.objects.new(f"L_{group}", d); self.sc.collection.objects.link(o); c = srgb(col) if isinstance(col, str) else col
        d.energy, d.color, o.location = energy, c, loc; o.lightgroup = self.group(group)
        if kind == "AREA":
            d.shape = "RECTANGLE"; d.size, d.size_y = size if not np.isscalar(size) else (size, size)
        elif kind == "SUN":
            d.angle = rad(size if size > .2 else 1.0)
        else:
            d.shadow_soft_size = size
        if kind == "SPOT":
            d.spot_size, d.spot_blend = rad(angle), blend
        if to is not None:
            o.rotation_euler = (Vector(to) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
        o.visible_camera = kind == "AREA" and False
        self.lights.append({"o": o, "group": group, "kind": kind, "loc": list(map(float, loc)), "dir": list((Vector(to) - Vector(loc)).normalized()) if to is not None else [0, 0, -1], "energy": energy, "col": list(c),
                            "size": float(np.max(size)), "angle": angle, "blend": blend, "actors": actors})
        return o

    def glow(self, obs, group, col, strength):
        """Things that shine by themselves (a lamp shade, a screen, a window)."""
        m = self.plain(f"glow_{group}_{col}_{strength}", col, .6, emit=strength)
        for o in (obs if isinstance(obs, (list, tuple)) else [obs]):
            o.data = o.data.copy(); o.data.materials.clear(); o.data.materials.append(m); o.lightgroup = self.group(group)
        return obs

    def world(self, sky, strength=1.0, group="sky", turn=0.0, seen=None, tint=(1, 1, 1)):
        """sky = an HDR id of Poly Haven or a colour; `seen` = its brightness for the camera when that differs from its light."""
        wd = bpy.data.worlds.new("w"); self.sc.world = wd; N, L = nodes(wd); bg = N["Background"]; self.sky = isinstance(sky, str) and not sky.startswith("#")
        if self.sky:
            fetch("hdri", sky); e = N.new("ShaderNodeTexEnvironment"); e.image = bpy.data.images.load(str(A / f"{sky}.hdr")); mp = N.new("ShaderNodeMapping"); mp.inputs["Rotation"].default_value = (0, 0, rad(turn))
            mx = N.new("ShaderNodeMix"); mx.data_type = "RGBA"; mx.blend_type = "MULTIPLY"; mx.inputs[0].default_value = 1; mx.inputs[7].default_value = (*tint, 1)
            L.new(N.new("ShaderNodeTexCoord").outputs["Generated"], mp.inputs[0]); L.new(mp.outputs[0], e.inputs[0]); L.new(e.outputs[0], mx.inputs[6]); L.new(mx.outputs[2], bg.inputs[0])
        else:
            bg.inputs[0].default_value = (*(srgb(sky) if isinstance(sky, str) else sky), 1)
        bg.inputs[1].default_value = strength
        if seen is not None:
            lp = N.new("ShaderNodeLightPath"); st = N.new("ShaderNodeMapRange"); L.new(lp.outputs["Is Camera Ray"], st.inputs[0]); st.inputs[3].default_value, st.inputs[4].default_value = strength, seen; L.new(st.outputs[0], bg.inputs[1])
        wd.lightgroup = self.group(group)

    # ---------------------------------------------------------------- pictures
    def aim(self, shot, over=1.0):
        p, t, fov = self.m.SHOTS[shot][:3]; self.cam.location = p; self.cam.rotation_euler = (Vector(t) - Vector(p)).to_track_quat("-Z", "Y").to_euler(); self.cam.data.type = "PERSP"
        self.cam.data.angle = 2 * math.atan(math.tan(rad(fov) / 2) * over)

    def show(self, names):
        for k, obs in self.layers.items():
            for o in obs:
                o.visible_camera = k in names

    def _render(self, path, w, h, spp, transparent=True, extra=True):
        sc, vl = self.sc, self.vl; sc.render.resolution_x, sc.render.resolution_y, sc.cycles.samples = w, h, spp; sc.render.film_transparent = transparent
        vl.use_pass_position = extra; vl.cycles.denoising_store_passes = extra; im = sc.render.image_settings; im.media_type = "MULTI_LAYER_IMAGE"; im.file_format = "OPEN_EXR_MULTILAYER"; im.color_depth = "32"; im.exr_codec = "NONE"
        sc.render.filepath = str(path); bpy.ops.render.render(write_still=True); import OpenEXR
        with OpenEXR.File(str(path), separate_channels=True) as e:
            ch = {k: np.array(c.pixels) for q in e.parts for k, c in q.channels.items()}
        Path(path).unlink(); P = {}
        for k in ch:
            _, *n, c = k.split("."); P.setdefault(".".join(n), {})[c] = ch[k]
        rgb = lambda n: np.stack([P[n][c] for c in ("RGB" if "R" in P[n] else "XYZ")], -1).astype(np.float32)   # noqa: E731
        G = {g: rgb(f"Combined_{g}") for g in self.groups if f"Combined_{g}" in P}
        return P, G, rgb

    def look(self, shot, out, levels, spp=int(os.environ.get("LOOK_SPP", 16)), clay=False):
        self.aim(shot); self.show(self.layers); w, h = 640, 360
        if clay:                                               # plain daylight without walls' shadows: where everything stands
            self.vl.material_override = self.plain("clay", "#b9b9b9", .9); self.sc.cycles.max_bounces = 1; spp = 4
            sun = bpy.data.objects.new("s", bpy.data.lights.new("s", "SUN")); sun.data.energy = 2; sun.data.use_shadow = False; sun.location = self.cam.location; sun.rotation_euler = self.cam.rotation_euler; self.sc.collection.objects.link(sun); sun.lightgroup = self.groups[0]
            levels = {g: 1.0 if g == self.groups[0] else 0.0 for g in self.groups}
        from PIL import Image
        import engine_math as em; t0 = time.time()
        P, G, rgb = self._render(Path(out) / f"_{shot}.exr", w, h, spp, transparent=False)
        al, no = rgb("Denoising Albedo"), rgb("Denoising Normal"); c = sum(denoise(G[g], al, no) * levels.get(g, 1.0) for g in G if levels.get(g, 1.0))
        Image.fromarray((em.tonemap(c * (1 if clay else getattr(self.m, "EXPOSURE", 1.0))) * 255).astype(np.uint8)).save(Path(out) / f"look_{self.name}_{shot}.jpg", quality=90)

    def matt(self):
        """Every material without its shine, until the function given back is called: the renderer takes the colour of a shining floor from what stands in it."""
        kept = []
        for m in bpy.data.materials:
            for n in (m.node_tree.nodes if m.node_tree else ()):
                if n.type == "BSDF_PRINCIPLED":
                    for k, v in (("Specular IOR Level", 0.0), ("Roughness", max(n.inputs["Roughness"].default_value, .5)), ("Metallic", 0.0), ("Coat Weight", 0.0), ("Sheen Weight", 0.0)):
                        q = n.inputs.get(k)
                        if q is not None and not q.is_linked:
                            kept.append((q, q.default_value)); q.default_value = v
        return lambda: [setattr(q, "default_value", v) for q, v in kept]

    def plate(self, shot):
        from scipy import ndimage as nd
        p, tg, fov = self.m.SHOTS[shot][:3]; over = self.m.SHOTS[shot][3] if len(self.m.SHOTS[shot]) > 3 else 1.25; d = OUT / self.name / shot; d.mkdir(parents=True, exist_ok=True)
        f = (Vector(tg) - Vector(p)).normalized(); r = f.cross(Vector((0, 0, 1))).normalized(); u = r.cross(f); W, H = (int(round(v * DENSITY * over / 4)) * 4 for v in (FW, FH)); near = 0.25; zc = zstandard.ZstdCompressor(3, threads=2)
        put = lambda n, a: (d / f"{n}.zst").write_bytes(zc.compress(a.tobytes()))   # noqa: E731
        self.aim(shot, over); kept, sizes = [], {}
        todo = (["sky"] if self.sky else []) + list(self.layers)
        for layer in todo:
            if (d / f"{layer}.json").exists():
                kept.append(layer) if json.loads((d / f"{layer}.json").read_text()) else None; continue
            t0 = time.time(); self.show(() if layer == "sky" else (layer,))
            if layer == "sky":
                P, G, rgb = self._render(d / "_.exr", W // 2, H // 2, 4, transparent=False); g = next(k for k in G if G[k].max() > 0); put(f"sky_{g}", G[g].astype(np.float16)); info = {"groups": [g], "w": W // 2, "h": H // 2, "sky": True}
                (d / "sky.json").write_text(json.dumps(info)); kept.append("sky"); continue
            cy = self.sc.cycles; on = [o for o in self.sc.objects if o.type == "LIGHT" and not o.hide_render]; [setattr(o, "hide_render", True) for o in on]; cy.max_bounces, cy.use_adaptive_sampling = 0, False; back = self.matt(); w, h = int(W * LIGHT), int(H * LIGHT); P, _, rgb = self._render(d / "_.exr", w, h, 32); ga, gn = rgb("Denoising Albedo"), rgb("Denoising Normal"); P, _, rgb = self._render(d / "_.exr", W, H, 6); back(); cy.max_bounces, cy.use_adaptive_sampling = 5, True; [setattr(o, "hide_render", False) for o in on]; al = P["Combined"]["A"]
            if not (al > .02).any():
                (d / f"{layer}.json").write_text("null"); print(f"{shot} {layer}: not in the frame", flush=True); continue
            ab, no = rgb("Denoising Albedo"), rgb("Denoising Normal"); z = (rgb("Position") - np.array(p, np.float32)) @ np.array(f, np.float32); good = (al > .98) & (z > .03); used = []; t1 = time.time()
            P, G, rgb = self._render(d / "_.exr", w, h, SAMPLES); la, ln = rgb("Denoising Albedo"), rgb("Denoising Normal"); soft = lambda a: nd.uniform_filter(a, (7, 7, 1)); s = np.clip((np.abs(soft(la) - soft(ga)).max(-1, keepdims=True) - .02) / .03, 0, 1); lA = np.maximum(la * (1 - s) + ga * s, .03); fA = np.maximum(ab / np.maximum(al, .02)[..., None], .03); lz = (rgb("Position") - np.array(p, np.float32)) @ np.array(f, np.float32); lal = P["Combined"]["A"]; t2 = time.time()
            glass = (ab.max(-1) < .02) & (al > .5)                  # water, mirrors, polished metal: their own colour is counted as black, so the light they send back is kept as it is
            Y, X = np.meshgrid((np.arange(H) + .5) * h / H - .5, (np.arange(W) + .5) * w / W - .5, indexing="ij"); y0, x0 = np.floor(Y).astype(int), np.floor(X).astype(int); fy, fx = (Y - y0).astype(np.float32), (X - x0).astype(np.float32); taps, sw = [], 1e-6      # every full-size point takes the light of the small points that lie on the same surface
            for dy in (0, 1):
                for dx in (0, 1):
                    j = np.clip(y0 + dy, 0, h - 1) * w + np.clip(x0 + dx, 0, w - 1); k = (fy if dy else 1 - fy) * (fx if dx else 1 - fx) + .02
                    k = k * np.clip((gn.reshape(-1, 3)[j] * no).sum(-1), .02, 1) ** 6 * np.exp(-np.abs(lz.ravel()[j] - z) / (np.abs(z) * .015 + .01)) * np.where(glass, 1, np.exp(-np.abs(lA.reshape(-1, 3)[j] - fA).sum(-1) * 3)) * (lal.ravel()[j] + .01) + 1e-7; taps.append((j, k)); sw = sw + k
            solid = al > .5; edge = nd.distance_transform_edt(~solid, return_distances=False, return_indices=True) if al.min() < .999 and solid.any() and not solid.all() else None
            for g in G:
                if G[g].max() < 1e-5:
                    continue
                c = np.clip(denoise(G[g], la, ln), 0, 4000) / np.maximum(lal, .05)[..., None]; q = (c / lA).reshape(-1, 3); q = sum(q[j] * (k / sw)[..., None] for j, k in taps) * fA; c = c.reshape(-1, 3)
                if glass.any():
                    q = np.where(glass[..., None], sum(c[j] * (k / sw)[..., None] for j, k in taps), q)
                if edge is not None:                               # the colour runs on a little past the edges: no dark or bright rim
                    q[~solid] = q[tuple(edge)][~solid]
                put(f"{layer}_{g}", np.clip(q, 0, 4000).astype(np.float16)); used.append(g)
            if good.any():
                i = nd.distance_transform_edt(~good, return_distances=False, return_indices=True); z = z[tuple(i)]
            else:
                z = np.full(al.shape, 50.0, np.float32)
            put(f"{layer}_z", np.clip(near / np.maximum(z, near), 0, 1).astype(np.float32)); put(f"{layer}_a", (np.clip(al, 0, 1) * 255 + .5).astype(np.uint8))
            (d / f"{layer}.json").write_text(json.dumps({"groups": used, "w": W, "h": H})); kept.append(layer); print(f"{shot} {layer} {W}x{H} {used} {time.time() - t0:.0f}s (forms {t1 - t0:.0f}, light {t2 - t1:.0f})", flush=True)
        th = math.tan(rad(fov) / 2); L = {k: json.loads((d / f"{k}.json").read_text()) for k in kept}
        (d / "meta.json").write_text(json.dumps({"set": self.name, "shot": shot, "p": list(p), "f": list(f), "r": list(r), "u": list(u), "th": th, "over": over, "near": near, "order": kept, "layers": L, "exposure": getattr(self.m, "EXPOSURE", 1.0)}))

    def maps(self, d):
        """What stands in the way of every spot and sun: the distance to the first thing, seen from the lamp (so the blind and the window frame fall on the actors and in the hazy air)."""
        self.show(self.layers); hid = [o for obs in self.layers.values() for o in obs if o.data.materials and o.data.materials[0] and o.data.materials[0].name.startswith("glass")]
        for o in hid:
            o.visible_camera = False
        self.cam.data.type = "PERSP"; S = 1024; c0 = np.array(getattr(self.m, "CENTRE", np.mean([q[:2] for q in self.m.PROBES], 0).tolist() + [self.m.FLOOR + 1.0]))
        for i, l in enumerate(self.lights):
            if l["kind"] not in ("SPOT", "SUN") or l["kind"] == "SPOT" and l["angle"] > 125:
                continue
            f = np.array(l["dir"]); eye = np.array(l["loc"]) if l["kind"] == "SPOT" else c0 - f * 60; a = rad(l["angle"]) if l["kind"] == "SPOT" else 2 * math.atan(getattr(self.m, "RADIUS", 8.0) / 60)
            self.cam.location = eye; self.cam.rotation_euler = Vector(f).to_track_quat("-Z", "Y").to_euler(); self.cam.data.angle = a; self.sc.camera = self.cam; bpy.context.view_layer.update()
            P, _, rgb = self._render(d / "_m.exr", S, S, 1, transparent=True); al = P["Combined"]["A"]; q = np.linalg.norm(rgb("Position") - eye, axis=-1); q = np.where(al > .5, q, 1e4).astype(np.float32)
            V = np.array(self.cam.matrix_world.inverted()); t = math.tan(a / 2); M = np.zeros((4, 4)); M[0, 0] = M[1, 1] = 1 / t; M[2, 2], M[2, 3], M[3, 2] = -1.0, -.1, -1; np.savez(d / f"light{i}.npz", d=q, m=M @ V, eye=eye)
        for o in hid:
            o.visible_camera = True

    def probe(self):
        """The light at the places of the actors: 9 numbers (spherical harmonics) a light group for the soft light, and how much of every lamp is seen from there."""
        d = OUT / self.name; d.mkdir(parents=True, exist_ok=True); self.show(self.layers); self.cam.data.type = "PANO"; self.cam.data.panorama_type = "EQUIRECTANGULAR"; self.cam.rotation_euler = (rad(90), 0, 0)
        W, H = 48, 24; th, ph = np.meshgrid((np.arange(H) + .5) / H * np.pi, (np.arange(W) + .5) / W * 2 * np.pi, indexing="ij"); n = np.stack([-np.sin(th) * np.sin(ph - 0), -np.sin(th) * np.cos(ph), np.cos(th)], -1)
        x, y, z = n[..., 0], n[..., 1], n[..., 2]; Y = np.stack([.282095 + 0 * x, .488603 * y, .488603 * z, .488603 * x, 1.092548 * x * y, 1.092548 * y * z, .315392 * (3 * z * z - 1), 1.092548 * x * z, .546274 * (x * x - y * y)], -1); dw = np.sin(th) * (np.pi / H) * (2 * np.pi / W)
        pos = [(*q, self.m.FLOOR + 1.2) if len(q) == 2 else q for q in self.m.PROBES]; SH = np.zeros((len(self.groups), len(pos), 9, 3), np.float32); vis = np.zeros((len(self.lights), len(pos)), np.float32); dg = bpy.context.evaluated_depsgraph_get()
        for k, q in enumerate(pos):
            self.cam.location = q; _, G, _ = self._render(d / "_p.exr", W, H, 96, transparent=False, extra=False)
            for i, g in enumerate(self.groups):
                if g in G:
                    SH[i, k] = np.einsum("hwc,hwk,hw->kc", np.minimum(G[g], 60), Y, dw)
            for j, l in enumerate(self.lights):
                for dz in (-.7, 0, .4):
                    a = Vector((q[0], q[1], q[2] + dz)); b = a - Vector(l["dir"]) * 60 if l["kind"] == "SUN" else Vector(l["loc"]); w = b - a; hit, hp, *_ = self.sc.ray_cast(dg, a, w.normalized(), distance=w.length - max(.12, l["size"] if l["kind"] != "AREA" else .1)); vis[j, k] += 0 if hit else 1 / 3
        self.maps(d)
        np.savez(d / "probes.npz", pos=np.array(pos, np.float32), sh=SH, vis=vis); (d / "lights.json").write_text(json.dumps({"groups": self.groups, "floor": self.m.FLOOR, "screens": self.screens, "lights": [{k: v for k, v in l.items() if k != "o"} for l in self.lights]}))
        print("probes", len(pos), self.groups, flush=True)


if __name__ == "__main__":
    os.environ.setdefault("DRAFT3D", "")
    mode, name, *rest = sys.argv[1:]; lv = {}
    if "--groups" in rest:
        i = rest.index("--groups"); lv = {k: float(v) for k, v in (q.split("=") for q in rest[i + 1].split(","))}; del rest[i:i + 2]
    clay = "--clay" in rest; rest = [r for r in rest if r != "--clay"]
    t0 = time.time(); S = Set(name); print(f"built {time.time() - t0:.0f}s, groups {S.groups}, layers {list(S.layers)}", flush=True)
    if mode == "look":
        Path("/proc/self/oom_score_adj").write_text("600")        # when the memory is full, a quick look dies, not the drawing
        Path(rest[0]).mkdir(parents=True, exist_ok=True)
        for s in rest[1:] or list(S.m.SHOTS):
            t0 = time.time(); S.look(s, rest[0], lv, clay=clay); print(s, f"{time.time() - t0:.0f}s", flush=True)
    elif mode == "plate":
        for s in rest or list(S.m.SHOTS):
            if not (OUT / name / s / "meta.json").exists():
                S.plate(s)
    elif mode == "probe":
        t0 = time.time(); S.probe(); print(f"{time.time() - t0:.0f}s", flush=True)
