"""The light figure of the prophet-story films as a real 3D drop of light (sprites with a transparent background).

  <bpy python> -I pipeline/plates3d/drop.py <out_dir>      -> drop_prophet.png (blue), drop_honored.png (green)
Never a person: a drop of light only; the name is written on it by the renderer (K.lightFigure rules).
"""
import math, sys
from pathlib import Path
import bpy

OUT = Path(sys.argv[1]); OUT.mkdir(parents=True, exist_ok=True)
KINDS = {"prophet": ((0.002, 0.075, 0.48), (0.03, 0.34, 1.0)), "honored": ((0.001, 0.14, 0.035), (0.03, 0.62, 0.14))}
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
prof = [(0.0, 1.62), (0.045, 1.50), (0.11, 1.34), (0.22, 1.14), (0.37, 0.93), (0.52, 0.72), (0.625, 0.50), (0.665, 0.26), (0.645, 0.02), (0.57, -0.22), (0.43, -0.42), (0.23, -0.545), (0.0, -0.58)]
n = 72; v = [(r * math.cos(a), r * math.sin(a), z) for r, z in prof for a in [2 * math.pi * k / n for k in range(n)]]
f = [(i * n + k, i * n + (k + 1) % n, (i + 1) * n + (k + 1) % n, (i + 1) * n + k) for i in range(len(prof) - 1) for k in range(n)]
me = bpy.data.meshes.new("drop"); me.from_pydata(v, [], f); me.update()
o = bpy.data.objects.new("drop", me); sc.collection.objects.link(o); bpy.context.view_layer.objects.active = o
m = o.modifiers.new("w", "WELD"); m.merge_threshold = 1e-4; m = o.modifiers.new("s", "SUBSURF"); m.levels = m.render_levels = 2
for p in me.polygons: p.use_smooth = True
mat = bpy.data.materials.new("light"); mat.use_nodes = True; N, L = mat.node_tree.nodes, mat.node_tree.links
b = N["Principled BSDF"]; b.inputs["Roughness"].default_value = 0.16; b.inputs["Coat Weight"].default_value = 0.8; b.inputs["Coat Roughness"].default_value = 0.03
lw = N.new("ShaderNodeLayerWeight"); lw.inputs[0].default_value = 0.42
rp = N.new("ShaderNodeValToRGB"); L.new(lw.outputs["Facing"], rp.inputs[0]); L.new(rp.outputs[0], b.inputs["Emission Color"]); b.inputs["Emission Strength"].default_value = 0.95
o.data.materials.append(mat)
for kx, kz, ky, e, s in ((-2.6, 2.6, -3.2, 260, 1.5), (3.0, 1.0, -1.5, 90, 2.0), (0.3, 2.0, 3.4, 420, 2.2)):
    l = bpy.data.objects.new("l", bpy.data.lights.new("l", "AREA")); l.data.energy, l.data.size, l.data.shape = e * 0.45, s, "DISK"; l.location = (kx, ky, kz); sc.collection.objects.link(l)
    c = l.constraints.new("TRACK_TO"); c.target = o; c.track_axis, c.up_axis = "TRACK_NEGATIVE_Z", "UP_Y"
cam = bpy.data.objects.new("c", bpy.data.cameras.new("c")); sc.collection.objects.link(cam); sc.camera = cam
cam.data.type = "ORTHO"; cam.data.ortho_scale = 2.4; cam.location = (0, -8, 0.52); cam.rotation_euler = (math.pi / 2, 0, 0)
sc.render.engine = "CYCLES"; sc.cycles.samples = 64; sc.cycles.use_denoising = True; sc.render.film_transparent = True
sc.render.resolution_x, sc.render.resolution_y = 700, 1000; sc.view_settings.view_transform = "Standard"
for k, (deep, mid) in KINDS.items():
    b.inputs["Base Color"].default_value = (*(c * 0.25 for c in mid), 1); e = rp.color_ramp.elements
    while len(e) < 3: e.new(0.5)
    e[0].position, e[0].color = 0.0, (0.62, 0.86, 1.0, 1) if k == "prophet" else (0.66, 1.0, 0.70, 1)
    e[1].position, e[1].color = 0.5, (*mid, 1); e[2].position, e[2].color = 0.9, (*deep, 1)
    sc.render.filepath = str(OUT / f"drop_{k}.png"); bpy.ops.render.render(write_still=True)
