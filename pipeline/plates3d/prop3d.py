"""Sprites of the basket (مكتل) that Yusha' carries in Part 1, on a transparent background: with the fish, and empty.

  <bpy python> -I pipeline/plates3d/prop3d.py <out_dir>     -> basket_fish.png, basket_empty.png (0.80 m wide, foot at 88 %)
"""
import math
import sys
import types
from pathlib import Path

HERE = Path(__file__).resolve().parent; sys.path.insert(0, str(HERE))
import lib3d  # noqa: E402

lib3d.ASSETS = HERE.parent.parent / "data" / "plates3d" / "_assets"
import bpy  # noqa: E402
import fish3d  # noqa: E402


def build(s):
    s.add(fish3d.make_basket(), "basket"); f = fish3d.make_fish(0.47); fish3d.bend(f, 0.015, 0.4, 0.30)
    f.location = (0, 0, 0.315); f.rotation_euler = (math.radians(38), math.radians(-19), math.radians(180)); s.add(f, "fish")
    s.light(sun_dir=(0.70, 0.55, -0.62), fill=0.6)


EL = math.radians(15); D = 8.0
m = types.SimpleNamespace(SHOTS={"a": ((0, -D * math.cos(EL), 0.16 + D * math.sin(EL)), (0, 0, 0.16), 10, (1, 1))}, ground=lambda x, y: x * 0, build=build)
lib3d.gate("look", 4.0); s = lib3d.Set(m, lib3d.ASSETS); s.aim("a"); s.cam.data.type = "ORTHO"; s.cam.data.sensor_fit = "HORIZONTAL"; s.cam.data.ortho_scale = 0.80
r = s.sc.render; r.resolution_x, r.resolution_y = 640, 560; r.film_transparent = True; s.sc.cycles.samples = 48; im = r.image_settings; im.media_type = "IMAGE"; im.file_format = "PNG"; im.color_mode = "RGBA"
for n, ls in (("basket_fish", ("basket", "fish")), ("basket_empty", ("basket",))):
    for k, obs in s.layers.items():
        for o in obs:
            o.hide_render = k not in ls
    s.show(ls, False); r.filepath = str(Path(sys.argv[1]) / f"{n}.png"); bpy.ops.render.render(write_still=True)
