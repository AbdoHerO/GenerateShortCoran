"""The fish stirs in the basket and leaps into the sea (18:61, 63), as transparent frames from the lens of coast_p1 "c1".

  <bpy python> -I pipeline/plates3d/leap3d.py frames [from to]    -> data/plates3d/coast_p1/leap/<f>.png + leap.json
  <bpy python> -I pipeline/plates3d/leap3d.py look <out.png>      a few frames on one sheet
leap.json: { fps, stir, n, w, h, frames: [{ box: [x, y, w, h] on the plate, p: world point of the fish, k: pixels per metre }] }
The basket is a hold-out (its front rim hides the fish). An ordinary fish: no glow, no sign. Run through heavy.sh.
"""
import json
import math
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent; ROOT = HERE.parent.parent; sys.path.insert(0, str(HERE))
import lib3d  # noqa: E402

lib3d.ASSETS = ROOT / "data" / "plates3d" / "_assets"
import bpy  # noqa: E402
import coast_p1  # noqa: E402
import fish3d  # noqa: E402
import numpy as np  # noqa: E402
from mathutils import Euler, Quaternion, Vector  # noqa: E402

OUT = ROOT / "data" / "plates3d" / "coast_p1" / "leap"
FPS, STIR, FLY = 30, 58, 25                                               # frames: stirring in the basket, then the leap
LAND = (-4.30, 24.20, -0.05)
KEEP = [f for f in range(STIR + FLY) if f < 20 or f >= STIR - 2 or f % 2 == 0]        # the slow stirring needs only every second frame


def pose(f, rest, q0):
    """World place, turn and bend of the fish at frame f."""
    if f < STIR:                                                          # it wakes: three bursts, each stronger, still between them
        u = f / STIR; p = Vector(rest); amp = cur = up = 0.0
        for a, b, g in ((0.10, 0.30, 0.35), (0.40, 0.66, 0.7), (0.74, 1.0, 1.0)):
            if a <= u < b:
                k = (u - a) / (b - a); e = math.sin(math.pi * k); amp += 0.055 * g * e; up += 0.035 * g * math.sin(math.pi * min(1, k * 1.6)) ** 2
        cur = 0.30 * (1 - 0.5 * u) - 0.9 * max(0, u - 0.86) / 0.14                                     # it bends before it springs
        p.z += up; q = q0 @ Quaternion((0, 1, 0), -0.35 * up / 0.035 * 0.35)
        return p, q, 0.012 + amp, 2 * math.pi * f / 6.2, cur
    s = (f - STIR) / FPS; T = FLY / FPS; k = min(1, s / T); a, b = Vector(rest), Vector(LAND); vz = (b.z - a.z) / T + 4.9 * T
    p = a.lerp(b, k); p.z = a.z + vz * s - 4.9 * s * s; v = Vector(((b.x - a.x) / T, (b.y - a.y) / T, vz - 9.8 * s)).normalized()
    side = Vector((0, 0, 1)).cross(v).normalized(); top = v.cross(side); m = bpy_matrix(v, side, top)     # along its path, back upwards
    q = q0.slerp(m @ Quaternion((1, 0, 0), 0.9 * (1 - k)), min(1, s / 0.16)); return p, q, 0.06, 2 * math.pi * f / 5.5, -0.6 * (1 - k)


def bpy_matrix(x, y, z):
    from mathutils import Matrix
    return Matrix((x, y, z)).transposed().to_quaternion()


def main():
    mode = sys.argv[1]; lib3d.gate("look", 4.0); s = lib3d.Set(coast_p1, lib3d.ASSETS); sc = s.sc; fish = s.layers["fish"][0]
    p, tg, fov, over = coast_p1.SHOTS["c1"]; W, H = (int(round(v * lib3d.DENSITY * o / 4)) * 4 for v, o in zip((1080, 1920), over)); s.aim("c1", over)
    rest = tuple(fish.location); q0 = Euler(fish.rotation_euler, "XYZ").to_quaternion(); fish.rotation_mode = "QUATERNION"
    s.show(("fish", "basket"), False)
    for o in s.layers["basket"]:
        o.is_holdout = True
    r = sc.render; r.resolution_x, r.resolution_y = W, H; sc.cycles.samples = 20; r.film_transparent = True; r.use_border = r.use_crop_to_border = True
    im = r.image_settings; im.media_type = "IMAGE"; im.file_format = "PNG"; im.color_mode = "RGBA"; im.color_depth = "8"
    cam = s.cam; f0 = (Vector(tg) - Vector(p)).normalized(); rt = f0.cross(Vector((0, 0, 1))).normalized(); up = rt.cross(f0); th = math.tan(math.radians(fov) / 2)
    tx, ty = th * 1080 / 1920 * over[0], th * over[1]

    def px(q):
        d = Vector(q) - Vector(p); z = d.dot(f0); return (0.5 + 0.5 * d.dot(rt) / z / tx) * W, (0.5 - 0.5 * d.dot(up) / z / ty) * H, H / 2 / ty / z
    N = STIR + FLY; OUT.mkdir(parents=True, exist_ok=True); from PIL import Image
    todo = KEEP if mode == "frames" else (0, 12, 32, 50, 57, 60, 64, 69, 75, 80); sheet = None
    if mode == "frames" and len(sys.argv) > 3:
        todo = [f for f in KEEP if int(sys.argv[2]) <= f < int(sys.argv[3])]
    rec = {}
    for f in todo:
        q, rot, amp, ph, cur = pose(f, rest, q0); fish.location, fish.rotation_quaternion = q, rot; fish3d.bend(fish, amp, ph, cur)
        x, y, k = px(q); m = 0.36 * k; x0, x1, y0, y1 = (max(0, int(x - m)), min(W, int(x + m)), max(0, int(y - m)), min(H, int(y + m)))
        rec[f] = {"box": [x0, y0, x1 - x0, y1 - y0], "p": [round(v, 4) for v in q], "at": [round(x, 2), round(y, 2)], "k": round(k, 2)}
        out = OUT / f"{f:03d}.png"
        if mode == "frames" and out.exists():
            continue
        r.border_min_x, r.border_max_x, r.border_min_y, r.border_max_y = x0 / W, x1 / W, 1 - y1 / H, 1 - y0 / H
        r.filepath = str(out if mode == "frames" else Path(sys.argv[2]).with_suffix(f".{f}.png")); bpy.ops.render.render(write_still=True)
        if mode == "look":
            sheet = sheet or Image.new("RGB", (W, H), (120, 150, 180)); c = Image.open(r.filepath); sheet.paste(c, (x0, y0), c)
    if mode == "look":
        sheet.save(sys.argv[2]); return
    j = OUT / "leap.json"; old = json.loads(j.read_text())["frames"] if j.exists() else [None] * N
    json.dump({"fps": FPS, "stir": STIR, "n": N, "w": W, "h": H, "land": LAND, "keep": KEEP, "frames": [rec.get(i, old[i]) for i in range(N)]}, open(j, "w")); print("leap done", flush=True)


main()
