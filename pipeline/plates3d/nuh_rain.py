"""The plain in the heavy rain (Part 5, 54:11-12): the place of nuh_yard.py, wet, under a closed grey sky. The rain, the rings and the water that comes out
of the ground are live (nh_ship.js). No ship, no person, nothing that floats. No gate, hole or beam in the sky: rain is rain."""
import lib3d
import nuh_yard as y
import village3d as v
from lib3d import bpy, nodes
from nuh_yard import GRID, SEA, ground, view    # noqa: F401

SHOTS = {"g1": view((-1.0, -9.0, 1.95), (1.2, 12.0), 0.34, 56, (1.40, 1.16)), "g2": view((2.0, -2.0, 1.15), (0.4, 8.0), 0.22, 50, (1.30, 1.16))}
MARKS = {}


def build(s):
    y.CAMS.update(SHOTS); y.yard(s, None, (.52, .48, .43), (.20, .235, .26), .30, ((-4.6, -3.6), (3.6, -3.4), (-1.4, 5.0), (2.6, 4.2)))
    for k in [k for k in s.layers if k == "gear"]:                                        # no timber any more: it became the ship
        for o in s.layers.pop(k):
            bpy.data.objects.remove(o)
    for m in bpy.data.materials:
        if m.name.startswith("dirt"):                                                     # wet earth shines a little
            b = nodes(m)[0]["Principled BSDF"]; b.inputs["Roughness"].default_value = .38; b.inputs["Specular IOR Level"].default_value = .45
    s.light(hdr="overcast_soil_puresky", turn=150, sun=1.2, sun_col=(.80, .90, .96), sun_dir=(.30, .62, -.62), sky_tint=(.74, .88, .98), seen=.42, fill=.75, exposure=.0, look="AgX - Medium High Contrast"); v.haze((.195, .235, .262), 170, .78, 14); _ = lib3d
