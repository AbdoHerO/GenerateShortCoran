"""A clay floor with the clay oven in which bread is baked (Part 4, 11:40), a grey day without wind; and the water that comes out of it.

Al-Muyassar: "the water welled with force from the oven, the place where bread is baked, a sign". Whose oven it was and where it stood is not told: a plain
court with a low mud wall, the open plain and the trees of nuh_yard.py behind it, no house, no ship, nobody. Props: firewood, a jar, a bowl.
The plate shows the oven without water; the water on the floor is live (ocean3d.js), and the water that boils over the mouth and runs down the clay is a loop
of drawings made here with the same lens and light:
  <bpy python> -I pipeline/plates3d/nuh_yard_oven.py look <out.png> | draft | build      -> data/plates3d/[_lo/]herd/oven/o1/NN.png, meta.json (herd3d.js)
"""
import math
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
import lib3d  # noqa: E402
import nuh_town as n
import nuh_yard as y
import nuh_yard_ramp as rp
import village3d as v
from lib3d import attr, bpy, fbm, mixc, nodes, ramp, srgb

SEA = False
GRID = (-46, -40)
OVEN = (0.0, 0.0)
OUT = [(.55, -.03), (.545, .06), (.535, .22), (.505, .46), (.455, .68), (.395, .85), (.345, .945), (.318, .985), (.300, 1.0)]                             # radius, height: the wall outside, up to the rim
IN = [(.272, .992), (.262, .962), (.285, .90), (.330, .78), (.39, .52), (.41, .25), (.40, .10), (0.0, .08)]                                                  # and down inside
ss = y.ss


def ground(x, yy):
    x, yy = np.asarray(x, float), np.asarray(yy, float); far = y.__dict__["_plain"](x, yy); d = np.maximum(np.maximum(-4.6 - x, x - 4.4), np.maximum(-7.5 - yy, yy - 3.9)); k = ss(-d / .5)
    fl = .045 + .050 * (fbm(x * .55 + 21, yy * .55 + 4, 3) - .5) + .010 * (fbm(x * 3 + 2, yy * 3 + 9, 3) - .5) + .012 * np.exp(-((np.hypot(x, yy) / .9) ** 4)); return fl * k + (far + .16 + .34 * np.clip((np.hypot(x, yy) - 9) / 14, 0, 1)) * (1 - k)


if "_plain" not in y.__dict__:
    y._plain = y.ground
y.ground = ground; v.ground = ground
SHOTS = {"o1": y.view((-.42, -4.35, 2.05), (.02, 0.0), .19, 56, (1.42, 1.20))}
MARKS = {}


def oven(s, layer="oven"):
    pr = np.array(OUT + IN); q = np.linspace(0, len(pr) - 1, 170); i = np.arange(len(pr)); f = np.stack([np.interp(q, i, pr[:, c]) for c in (0, 1)], -1); k = np.array([1, 2, 3, 2, 1]) / 9; g = f.copy(); g[2:-2] = np.stack([np.convolve(f[:, c], k, "valid") for c in (0, 1)], -1)
    m, a = 120, np.linspace(0, 2 * np.pi, 120, endpoint=False); lump = 1 + .030 * (fbm(np.cos(a)[None] * 2.2 + 5, g[:, 1:] * 2.6 + np.sin(a)[None] * 2.2 + 5, 4) - .5) * 2 * (g[:, 1:] > .12); r = g[:, :1] * lump; Z = g[:, 1:] + .012 * (fbm(np.cos(a)[None] * 1.7 + 9, np.sin(a)[None] * 1.7 + 0 * g[:, 1:] + 3, 3) - .5) * (g[:, 1:] > .8)
    V = np.stack([OVEN[0] + r * np.cos(a), OVEN[1] + r * np.sin(a), float(ground(*OVEN)) + Z], -1).reshape(-1, 3); inner = np.repeat(q > len(OUT) - .4, m); hz = np.repeat(g[:, 1], m); up = np.clip((hz - .62) / .4, 0, 1)
    soot = np.where(inner, .80, .55 * up ** 1.5 * np.clip(fbm(np.tile(a, len(g)) * 2.2, hz * 5, 4) * 2.4 - .55, 0, 1)); wet = .60 + .22 * np.clip(fbm(np.tile(np.cos(a) * 5, len(g)) + 3, np.tile(np.sin(a) * 5, len(g)) + hz * .6, 4) * 2 - .5, 0, 1)
    mat = v.clay_mat("oven", (1.46, 1.02, .76)).copy(); b = nodes(mat)[0]["Principled BSDF"]; b.inputs["Roughness"].default_value = .42; b.inputs["Specular IOR Level"].default_value = .45                # the clay is wet
    s.add(v.mesh("oven", V, v.quads(len(g), m, True), {"st": wet, "hole": 0, "dark": np.clip(soot, 0, .9)}, mat), layer)


def court(s):
    u, w = np.meshgrid(np.linspace(-4.7, 4.5, 260), np.linspace(-7.6, 4.0, 300), indexing="ij"); st = .92 + .30 * (fbm(u * .9 + 4, w * .9 + 7, 5) - .5) - .26 * np.exp(-((np.hypot(u, w) / 1.5) ** 2))
    g = lib3d.mesh_grid("floor", u, w, ground(u, w) + .004, {"st": st, "hole": 0 * u, "dark": 0 * u}); g.data.materials.append(v.clay_mat("floor", (1.02, .92, .80))); s.add(g, "back")
    v.low_wall(s, [(-6.4, 3.0), (-3.0, 3.45), (.6, 3.35), (4.2, 3.7)], 1.12, .34, "wall", 3); v.low_wall(s, [(4.2, 3.9), (4.35, 1.0), (4.6, -2.6)], 1.05, .34, "wall", 5)
    at = lambda side, o, d, z: ((2.45 + o, 2.95 - d, z + .04), 0.06)             # noqa: E731
    n.logs(s, at, 0, 0.0); v.jar(s, -2.35, 2.35, .66, 2, "wall"); v._M.pop("jar", 0)
    bowl = [(0, 0), (.09, 0), (.12, .015), (.19, .075), (.225, .135), (.215, .140), (.18, .085), (.11, .032), (0, .026)]; q = np.linspace(0, 8, 50); f = np.stack([np.interp(q, np.arange(9), [c[i] for c in bowl]) for i in (0, 1)], -1); o = v.lathe("bowl", f, v.clay_mat("bowl", (1.35, .80, .52)), seed=4); o.location = (-1.72, 1.78, float(ground(-1.72, 1.78))); s.add(o, "wall")
    for k in ("st", "hole", "dark"):
        if k not in o.data.attributes:
            z = o.data.attributes.new(k, "FLOAT", "POINT"); z.data.foreach_set("value", np.full(len(o.data.vertices), 1.0 if k == "st" else 0.0, np.float32))


def build(s):
    s.state = None; n.seen = lambda *a, **k: 1.0; y.CAMS = SHOTS; y.land(s, (1.22, 1.03, .80), (.40, .45, .49), .5); court(s); oven(s)
    for k, (x, yy, h) in enumerate(((-7.2, 27, 3.9), (4.8, 36, 3.6), (17, 44, 4.0), (-24, 40, 3.7), (9.5, 70, 3.8))):
        n.thorn(s, x, yy, h, k, "far")
    y.grass(s, ((-4.4, 2.2), (3.7, 1.9), (-5.2, -2.6)), 7); rp.grey(s); v.finer(1.55, 14, ("o1",))


# ------------------------------------------------------------------ the water that boils over (sprites)
T, N = 1.25, 30                                                                    # one loop, its drawings


def loop(f, p):
    """A noise that runs in p and comes back to itself after 1."""
    p = p % 1.0; w = p * p * (3 - 2 * p); a = f(p) * (1 - w) + f(p - 1) * w; return .5 + (a - .5) / np.sqrt(w * w + (1 - w) ** 2)


def _wall(z):
    o = np.array(OUT); return np.interp(z, o[:, 1], o[:, 0])


def sheets(t):
    """The water at the moment t (0..1 of the loop): the dome in the mouth, the sheets that run down the clay, the ring where they strike the floor."""
    a = np.linspace(-math.pi * 1.16, math.pi * .16, 520); c, s_ = np.cos(a), np.sin(a)
    # along the way of the water: 0 middle of the mouth ... 1 rim ... 2 foot ... 3 out on the floor
    q = np.concatenate([np.linspace(0, 1, 34, endpoint=False), np.linspace(1, 2, 150, endpoint=False), np.linspace(2, 3, 60)]); A, Q = np.meshgrid(a, q, indexing="ij"); C, S = np.cos(A), np.sin(A)
    d, f, o = np.clip(Q, 0, 1), np.clip(Q - 1, 0, 1), np.clip(Q - 2, 0, 1); z0 = 1.0 - 1.0 * f
    ph = 1.25 * (.30 * d + .62 * f ** .72 + .55 * o ** .8)                                             # it falls faster and faster, then slows on the floor
    streak = loop(lambda p: fbm(C * 9 + 3 + S * 2, S * 9 + 7 + p * 2.6, 4), ph - t); fine = loop(lambda p: fbm(A * 14 + 40, p * 7 + C * 3, 4), ph - t); big = loop(lambda p: fbm(C * 1.5 + 11 + p * 1.6, S * 1.5 + 4, 3), .5 * ph - t)
    dx, dy = d * C, d * S; boil = loop(lambda p: fbm(dx * 2.6 + 5 + p * 1.1, dy * 2.6 + 2 - p * .7, 4), 0 * d - t); chop = loop(lambda p: fbm(dx * 7 + 25, dy * 7 + 9 + p * 2.4, 4), 0 * d - t + .37); u = np.clip((d - .62) / .38, 0, 1); fine = np.where(Q < 1, chop * (1 - u) + fine * u, fine)      # in the mouth it boils up, no rays
    rf = .545 + .95 * o; froth = loop(lambda p: fbm(rf * C * 5.5 + 3 + p * .9, rf * S * 5.5 + 8 - p * 1.2, 5), 0 * o - t); e = np.clip(o / .10, 0, 1); fine, streak = np.where(Q > 2, froth, fine), np.where(Q > 2, streak * (1 - e) + froth * e, streak)      # on the floor no rays either
    lobes = np.clip((fbm(C * 1.9 + 30, S * 1.9 + 31, 3) - .36) / .20, 0, 1); lobes = .10 + .90 * lobes                             # where the rim is lower more comes over
    hide = lobes * (.55 + .9 * streak) - .36 - .10 * f; edge = np.clip(hide / .22, 0, 1); th = np.where(hide > 0, (.006 + .015 * lobes) * (1 - .40 * f) * (.35 + 1.4 * np.clip(streak - .18, 0, 1) + .5 * (big - .5)), 0)
    r_out = _wall(z0) + th + .010 * f * (1 - f) * lobes; dome = (.055 + .050 * (big - .5) * u + .16 * np.clip(boil - .34, 0, 1)) * (1 - d ** 2.4) + .060 * (fine - .5) * (1 - d ** 6)
    r_fl = .545 + .95 * o; R = np.where(Q < 1, .30 * d, np.where(Q < 2, r_out, r_fl + .03 * (streak - .5))); Z = np.where(Q < 1, 1.0 + .012 + dome, np.where(Q < 2, z0 + .012 * (1 - f) + .010 * np.sin(np.pi * np.clip(f * 4, 0, 1)), .020 + .034 * np.exp(-(o / .13) ** 2) * (.2 + 1.5 * streak) * lobes + .020 * (fine - .4) * np.exp(-o * 3.2)))
    foam = np.where(Q < 1, .06 + 1.5 * np.clip(fine - .50, 0, 1) + .22 * d ** 6, np.where(Q < 2, 1.8 * np.clip(fine * .5 + streak * .6 - .56, 0, 1) + .25 * np.exp(-f * 14) + .30 * f ** 6, .75 * np.exp(-o * 4.0) * (.10 + 1.3 * fine) * (.35 + .65 * lobes) + 1.2 * np.clip(fine - .55, 0, 1) * np.exp(-o * 2.4)))
    al = np.where(Q < 1, .95, np.where(Q < 2, (.34 + .42 * np.clip(streak * 1.7 - .35, 0, 1)) * edge, .50 * np.exp(-(o / .27) ** 2.0) * (.25 + 1.1 * streak) * (.30 + .70 * lobes) * np.clip(o / .035 + .25, 0, 1))); g = float(ground(*OVEN)); return A, OVEN[0] + R * C, OVEN[1] + R * S, g + Z, np.clip(foam, 0, 1), np.clip(al, 0, 1)


def water_mat():
    m = bpy.data.materials.new("water"); N_, L = nodes(m); b = N_["Principled BSDF"]; fo = attr(N_, "foam"); L.new(mixc(N_, L, ramp(N_, L, fo, [(.05, (0, 0, 0)), (.75, (1, 1, 1))]), srgb("#6f6b5e"), srgb("#cfcec4")), b.inputs["Base Color"]); L.new(ramp(N_, L, fo, [(.0, (.07, .07, .07)), (.6, (.55, .55, .55))]), b.inputs["Roughness"]); b.inputs["Specular IOR Level"].default_value = .75
    q = N_.new("ShaderNodeMath"); q.operation = "MAXIMUM"; L.new(attr(N_, "al"), q.inputs[0]); w = N_.new("ShaderNodeMath"); w.operation = "MULTIPLY"; L.new(fo, w.inputs[0]); L.new(attr(N_, "al"), w.inputs[1]); w2 = N_.new("ShaderNodeMath"); w2.operation = "MULTIPLY_ADD"; L.new(w.outputs[0], w2.inputs[0]); w2.inputs[1].default_value = .55; L.new(attr(N_, "al"), w2.inputs[2]); L.new(w2.outputs[0], q.inputs[1]); L.new(q.outputs[0], b.inputs["Alpha"]); return m


def sprites(out, lo=False, only=None):
    import json
    import shutil
    import time
    from mathutils import Matrix, Vector
    bpy.ops.wm.read_factory_settings(use_empty=True); v._M.clear(); st = type("S", (), {})(); sc = st.sc = bpy.context.scene; st.A = lib3d.ASSETS; lib3d.Set.light(st, hdr="overcast_soil_puresky", turn=150, sun=1.5, sun_col=(.92, .95, .96), sun_dir=(.55, .60, -.70), sky_tint=(.88, .95, 1.0), seen=.62, fill=1.0, exposure=.30); bpy.data.objects["sun"].data.angle = math.radians(40)
    lay = []; box = type("B", (), {"add": lambda self, o, layer: lay.append(o)})(); oven(box); lay[0].is_holdout = True; p, to, fov, _ = SHOTS["o1"]; p, to = np.array(p), np.array(to); cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); sc.collection.objects.link(cam); sc.camera = cam; f = to - p; f /= np.linalg.norm(f); r = np.cross(f, (0, 0, 1)); r /= np.linalg.norm(r); u = np.cross(r, f); cam.matrix_world = Matrix(np.vstack([np.c_[r, u, -f, p], [0, 0, 0, 1]]).tolist()); _ = Vector
    g = np.array([*OVEN, float(ground(*OVEN))]); dist = float((g - p) @ f); ppm = 330 if lo else 680; W, H = int(3.3 * ppm), int(3.4 * ppm); c = cam.data; c.sensor_fit = "HORIZONTAL"; c.angle = 2 * math.atan(W / 2 / ppm / dist); px = lambda q: (W / 2 + (q - p) @ r * ppm * dist / ((q - p) @ f), H / 2 - (q - p) @ u * ppm * dist / ((q - p) @ f))      # noqa: E731
    c.shift_x, c.shift_y = float((g + [0, 0, .5] - p) @ r) * ppm * dist / float((g + [0, 0, .5] - p) @ f) / W, float((g + [0, 0, .5] - p) @ u) * ppm * dist / float((g + [0, 0, .5] - p) @ f) / W; sh = (c.shift_x * W, c.shift_y * W)
    A, X, Y, Z, fo, al = sheets(0.0); o = lib3d.mesh_grid("water", X, Y, Z, {"foam": fo, "al": al}); o.data.materials.append(water_mat()); sc.collection.objects.link(o) if o.name not in sc.collection.objects else None
    q = sc.render; sc.render.engine = "CYCLES"; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 4; sc.cycles.transparent_max_bounces = 8; sc.cycles.samples = 6 if lo else 20; q.film_transparent = True; q.use_persistent_data = True; q.resolution_x, q.resolution_y, q.resolution_percentage = W, H, 100; q.image_settings.file_format = "PNG"; q.image_settings.color_mode = "RGBA"; x0, y0, x1, y1 = int(.10 * W), int(.16 * H), int(.90 * W), int(.86 * H); q.use_border = q.use_crop_to_border = True; q.border_min_x, q.border_max_x, q.border_min_y, q.border_max_y = x0 / W, x1 / W, 1 - y1 / H, 1 - y0 / H
    nn = 15 if lo else N; fx, fy = px(g); foot = [round(fx - sh[0] - x0, 1), round(fy + sh[1] - y0, 1)]
    if only is None:
        shutil.rmtree(out, ignore_errors=True); out.mkdir(parents=True)
    for i in range(nn) if only is None else only:
        t0 = time.time(); _, X, Y, Z, fo, al = sheets(i / nn); o.data.vertices.foreach_set("co", np.stack([X, Y, Z], -1).reshape(-1).astype(np.float32)); o.data.attributes["foam"].data.foreach_set("value", fo.reshape(-1).astype(np.float32)); o.data.attributes["al"].data.foreach_set("value", al.reshape(-1).astype(np.float32)); o.data.update(); q.filepath = str(out / f"{i:02d}.png") if only is None else str(out); bpy.ops.render.render(write_still=True); print("oven", i, round(time.time() - t0, 1), "s", flush=True)
    if only is None:
        (out / "meta.json").write_text(json.dumps({"kind": "oven", "view": "o1", "n": nn, "T": T, "stride": 0, "ppm": ppm, "w": x1 - x0, "h": y1 - y0, "foot": foot, "tall": 1.0}))
    else:
        print("foot", foot, "ppm", ppm)


if __name__ == "__main__":
    R = Path(__file__).resolve().parents[2]; lib3d.ASSETS = R / "data/plates3d/_assets"; mode = sys.argv[1]; lib3d.gate("plate" if mode == "build" else "look", 2.5)
    sprites(Path(sys.argv[2]), True, [3]) if mode == "look" else sprites(R / ("data/plates3d/_lo/herd/oven/o1" if mode == "draft" else "data/plates3d/herd/oven/o1"), mode == "draft")
