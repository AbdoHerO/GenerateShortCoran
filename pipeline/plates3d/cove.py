"""The shore of 18:71-74: a long beach, the ship aground in the shallows with its plank down on the sand, open sea, far
hills, and a rocky headland that closes the bay on the right (Parts 3 and 4). +y = out to sea, +x = along the beach.
Clear morning; cove_gray.py is the same place under clouds. Only places and objects: no person, no figure, no footprint.
"""
import math

import bpy
import numpy as np
from mathutils import Matrix

import lib3d
import ship3d
from coast import hill_mat, sand_mat, sea_mat
from lib3d import fbm, mesh_grid, mixc, nodes, ramp, recolor, tex

lib3d.SAMPLES = 16                             # enough after the denoiser; a third less time
SEA = True
GRID = (-32, -34)
SHIP = (-3.2, 8.6, -20)                                       # x, y, heading of the ship aground
SH = lambda *p: ship3d.world(*p, *SHIP)                       # noqa: E731   ship coordinates -> world
RAMP = (SH(4.25, -1.55, 2.02), (4.3, -0.5, 0.42))            # the plank from the rail down to the sand

SHOTS = {
    "c1": ((5.6, -10.6, 3.4), (0.9, 7.0, 3.75), 56, (1.24, 1.27)),                      # the ship aground and its plank
    "d1": (SH(6.9, -0.25, 3.25), SH(-1.0, 0.25, 1.55), 56, (1.22, 1.14)),              # on deck, from the bow
    "c4": ((17.0, -11.6, 2.72), (17.9, 13.0, -0.75), 54, (1.46, 1.15)),                 # the beach, the open sea, the far hills
    "g1": ((21.0, -11.4, 2.42), (29.2, 1.6, 0.22), 56, (1.56, 1.18)),                  # towards the headland
    "g2": ((31.5, -9.4, 2.36), (20.3, -4.2, 0.60), 56, (1.44, 1.18)),                  # the other way: along the beach to the ship
}
MARKS = {"c1": [(12.4, -1.6), (12.2, -0.1)], "d1": [(5.6, -.85), (5.6, .85)], "c4": [(10.0, -1.5), (10.2, .3)], "g1": [(6.6, -.9), (6.6, 1.0), (13, -1.0), (13, .9)], "g2": [(6.0, -.5), (8.4, 1.1)]}


def shore(x):
    """y of the waterline."""
    return 1.5 * np.sin(x / 15.0 + 0.4) + 0.7 * np.sin(x / 6.1 + 2) - 0.0012 * np.clip(-x, 0, 400) ** 1.7


def inside(x, y):
    d = shore(x) - y
    return d + 1.8 * (fbm(x * 0.16 + 5, y * 0.16) - 0.5) + 0.6 * (fbm(x * 0.7, y * 0.7 + 3) - 0.5)


def head(x, y):
    """Metres inside the headland (+) seen from above: a long rock running out to sea on the right."""
    ax, ay, bx, by = 74.0, -60.0, 50.0, 46.0; t = np.clip(((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2), 0, 1)
    return 24 - 13 * t - np.hypot(x - ax - t * (bx - ax), y - ay - t * (by - ay)) + 7 * (fbm(x * 0.07 + 9, y * 0.07 + 2, 3) - 0.5) + 2.2 * (fbm(x * 0.35, y * 0.35 + 7, 3) - 0.5)


def terrain(x, y):
    d = inside(x, y)
    h = np.where(d > 0, 1.55 * np.tanh(d / 13.0), d * 0.10); dune = np.clip((d - 4) / 9, 0, 1)
    h = h + dune * (0.75 * (fbm(x * 0.11 + 40, y * 0.09 + 11, 3) - 0.45) + 0.09 * (fbm(x * 0.9, y * 0.9) - 0.5))
    far = np.clip((d - 20) / 45, 0, 1); far = far * far * (3 - 2 * far)
    return h + far * (1.5 + 7.0 * fbm(x * 0.030 + 60, y * 0.030 + 8, 4))


def ground(x, y):
    """The floor for the lights: the sand, the plank and the deck."""
    x, y = np.asarray(x, float), np.asarray(y, float); z = terrain(x, y)
    (ax, ay, az), (bx, by, bz) = RAMP; L2 = (bx - ax) ** 2 + (by - ay) ** 2; t = ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / L2
    off = np.abs((x - ax) * (by - ay) - (y - ay) * (bx - ax)) / math.sqrt(L2); z = np.where((t > -.12) & (t < 1.0) & (off < 1.5), np.maximum(z, az + (bz - az) * np.clip(t, 0, 1)), z)
    c, s = math.cos(math.radians(SHIP[2])), math.sin(math.radians(SHIP[2])); lx = (x - SHIP[0]) * c + (y - SHIP[1]) * s
    return np.where(ship3d.outside(x, y, *SHIP) < 0.35, ship3d.deck_z(lx), z)


def good_grass(obs):
    """The tufts of the scan that hold together: the others carry a torn black leaf that reads as a blade."""
    return [o for o in obs if any(k in o.name for k in ("large_", "mid_c", "small_"))]


# ------------------------------------------------------------------ materials
def rock_mat():
    """Sandstone in layers, dry grass where the top is flat enough."""
    mat = bpy.data.materials.new("headland"); N, L = nodes(mat); b = N["Principled BSDF"]; co = N.new("ShaderNodeTexCoord").outputs["Object"]
    mp = N.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (.16,) * 3; L.new(co, mp.inputs[0])
    wb = N.new("ShaderNodeTexNoise"); wb.inputs["Scale"].default_value = .11; wb.inputs["Detail"].default_value = 4; L.new(co, wb.inputs[0]); wa = N.new("ShaderNodeVectorMath"); wa.operation = "MULTIPLY_ADD"; L.new(wb.outputs[1], wa.inputs[0]); wa.inputs[1].default_value = (0, 0, 7.0); L.new(co, wa.inputs[2])
    d = tex(N, lib3d.ASSETS / "rocky_terrain_02_diff.jpg"); d.projection = "BOX"; d.projection_blend = .3; L.new(mp.outputs[0], d.inputs[0])
    wv = N.new("ShaderNodeTexNoise"); m2 = N.new("ShaderNodeMapping"); m2.inputs["Scale"].default_value = (.10, .10, .62); L.new(wa.outputs[0], m2.inputs[0]); L.new(m2.outputs[0], wv.inputs[0]); wv.inputs["Detail"].default_value = 6
    band = ramp(N, L, wv.outputs[0], [(.34, (.17, .115, .08)), (.46, (.36, .26, .175)), (.56, (.47, .355, .25)), (.68, (.26, .18, .125))])
    col = mixc(N, L, .55, band, mixc(N, L, 1.0, d.outputs[0], (1.5, 1.2, .95, 1), "MULTIPLY")); g = N.new("ShaderNodeNewGeometry"); sx = N.new("ShaderNodeSeparateXYZ"); L.new(g.outputs["Normal"], sx.inputs[0])
    no = N.new("ShaderNodeTexNoise"); no.inputs["Scale"].default_value = .35; no.inputs["Detail"].default_value = 6; L.new(co, no.inputs[0]); a = N.new("ShaderNodeMath"); a.operation = "MULTIPLY"; L.new(sx.outputs[2], a.inputs[0]); L.new(no.outputs[0], a.inputs[1])
    col = mixc(N, L, ramp(N, L, a.outputs[0], [(.44, (0, 0, 0)), (.52, (1, 1, 1))]), col, mixc(N, L, no.outputs[0], (.16, .13, .045, 1), (.36, .29, .11, 1)))
    L.new(col, b.inputs["Base Color"]); b.inputs["Roughness"].default_value = .95; bp = N.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = .7; bp.inputs["Distance"].default_value = .5; L.new(wv.outputs[0], bp.inputs["Height"]); L.new(bp.outputs[0], b.inputs["Normal"])
    return mat


def lacy(mat, k=5.0, dull=1.0):
    """The sea of coast.py with torn foam edges (real detail close to the camera); dull < 1: a greyer water under clouds."""
    N, L = nodes(mat); a = next(n for n in N if n.type == "ATTRIBUTE" and n.attribute_name == "foam"); to = [l.to_socket for l in a.outputs["Fac"].links]
    co = N.new("ShaderNodeTexCoord").outputs["Object"]; no = N.new("ShaderNodeTexNoise"); no.inputs["Scale"].default_value = k; no.inputs["Detail"].default_value = 7; no.inputs["Roughness"].default_value = .68; L.new(co, no.inputs[0])
    m = N.new("ShaderNodeMath"); m.operation = "MULTIPLY_ADD"; L.new(a.outputs["Fac"], m.inputs[0]); m.inputs[1].default_value = 1.35; q = N.new("ShaderNodeMath"); q.operation = "MULTIPLY"; q.inputs[1].default_value = -1.0; L.new(no.outputs[0], q.inputs[0]); L.new(q.outputs[0], m.inputs[2])
    o = ramp(N, L, m.outputs[0], [(.02, (0, 0, 0)), (.34, (.8, .8, .8)), (.9, (1, 1, 1))])
    for t in to:
        L.new(o, t)
    if dull < 1:
        b = N["Principled BSDF"]; src = b.inputs["Base Color"].links[0].from_socket; L.new(mixc(N, L, 1 - dull, src, mixc(N, L, 1.0, src, (.62, .60, .62, 1), "MULTIPLY")), b.inputs["Base Color"])
    return mat


def haze(mat, col, k):
    """The colour of the air on the far hills (hill_mat glows with it)."""
    e = next(n for n in nodes(mat)[0] if n.type == "EMISSION"); e.inputs[0].default_value, e.inputs[1].default_value = (*col, 1), k
    return mat


def gangplank(s, layer):
    """Two boards with cleats, from the rail of the ship to the sand."""
    a, b = (np.array(p) for p in RAMP); d = (b - a) / np.linalg.norm(b - a); sd = np.cross(d, (0, 0, 1)); sd /= np.linalg.norm(sd); up = np.cross(sd, d); m = ship3d.Mesh()
    for q in (-.15, .15):
        ship3d.beam(m, [a - d * .35 + sd * q, (a + b) / 2 + sd * q - up * .05, b + d * .15 + sd * q], sd, up, .285, .05, span=6)
    for t in np.linspace(.04, .94, 13):
        p = a + (b - a) * t + up * (.045 - .05 * math.sin(math.pi * t)); ship3d.beam(m, [p - sd * .29, p + sd * .29], d, up, .06, .035)
    s.add(m.object("gangplank", ship3d.wood("gang_wood", (1.5, 1.4, 1.25), .8, 1.1), Matrix()), layer)


# ------------------------------------------------------------------ the set
def build(s, shots=None, ship=True, dull=1.0, air=None, sail=None, **light):
    """sail = (x, y, heading, sail, plank): another ship instead of the one aground, afloat and free to move (Part 3: no foam ring, no plank down)."""
    rng = np.random.default_rng(184); cams = list(SHOTS.values()) + list((shots or {}).values())
    xs, ys = np.linspace(-90, 92, 760), np.linspace(-92, 26, 560); X, Y = np.meshgrid(xs, ys, indexing="ij"); Z = terrain(X, Y)
    g = mesh_grid("ground", X, Y, Z, {"wet": np.clip((0.30 - Z) / 0.24, 0, 1)}); g.data.materials.append(sand_mat())
    u = np.linspace(-1, 1, 760); q = np.sign(u) * (95 * np.abs(u) + 5000 * np.abs(u) ** 9); X, Y = np.meshgrid(q + 6, q + 40, indexing="ij"); d = np.where(Y < 60, -terrain(np.clip(X, -300, 300), Y), 9.0) * 1.0
    n1, n2 = fbm(X * 0.9, Y * 0.9, 4), fbm(X * 0.35 + 9, Y * 0.35, 3)
    fo = np.clip(1 - np.abs(d - 0.045 - 0.05 * n2) / 0.05, 0, 1) + 0.75 * np.clip(1 - np.abs(d - 0.24 - 0.14 * n2) / 0.05, 0, 1) * (n1 > 0.46)
    k = ship3d.outside(X, Y, *SHIP) if ship and not sail else X * 0 + 9; fo = np.maximum(fo * (d < 2), .75 * np.exp(-(np.maximum(k, 0) / .16) ** 1.3) * (n1 > .40)); fo = np.maximum(fo, .8 * np.exp(-((head(X, Y) + 1.2 + 1.5 * n2) / .55) ** 2) * (n1 > .44))
    w = mesh_grid("sea", X, Y, np.zeros_like(X), {"side": 0.22 * np.exp(-np.maximum(d, 0) / .8), "depth": np.clip(d / 2.8, 0, 1) ** 0.8, "foam": np.clip(fo, 0, 1)}); w.data.materials.append(lacy(sea_mat(), dull=dull))
    s.add([g, w], "back")
    # far hills across the water
    hm = hill_mat()
    if air:
        haze(hm, *air)
    for k, (dist, hgt) in enumerate(((1900, 105), (2700, 190))):
        a = np.linspace(-1.5, 1.5, 420); r = np.linspace(0, 1, 26); AA, RR = np.meshgrid(a, r, indexing="ij")
        top = hgt * (0.25 + 1.1 * fbm(AA * 5.5 + 31 * k + 7, AA * 0 + 2.2 * k + 4, 5)) * (0.30 + 0.70 * np.clip(np.abs(AA - 0.05) / 0.6, 0, 1)); R = dist * (1 + 0.16 * RR)
        h = mesh_grid(f"hill{k}", np.sin(AA) * R, np.cos(AA) * R, top * np.sin(np.pi * np.clip(RR, 0, 1)) * (0.86 + 0.28 * fbm(AA * 60, RR * 5 + k, 3)) - 2); h.data.materials.append(hm); s.add(h, "back")
    # the headland: a rocky body, real cliff scans set into its side, boulders at the foot
    xs, ys = np.linspace(26, 112, 520), np.linspace(-75, 70, 700); X, Y = np.meshgrid(xs, ys, indexing="ij"); e = head(X, Y); st = np.clip(e / 5.2, 0, 1) ** .62
    top = 9.5 + 5.0 * np.clip((X - 50) / 45, 0, 1.2) + 4.0 * (fbm(X * .05, Y * .05 + 3, 4) - .5) + 1.0 * (fbm(X * .4, Y * .4, 4) - .5); led = np.round(st * 6 + .8 * fbm(X * .2, Y * .2, 3)) / 6.6
    h = mesh_grid("headland", X, Y, np.where(e > 0, top * (.45 * st + .55 * np.clip(led, 0, 1)), e * 1.2) + .35 * (fbm(X * 1.3, Y * 1.3, 4) - .5) * (e > .3)); h.data.materials.append(rock_mat()); s.add(h, "rock")
    c2 = s.load("namaqualand_cliff_02")[0]; b4, b5 = s.load("namaqualand_boulder_04")[0], s.load("namaqualand_boulder_05")[0]; recolor([c2, b4, b5], .40, (.46, .34, .23, 1), 1.0)
    for i, (t, k, dz) in enumerate(((.26, 1.6, .8), (.36, 1.4, .3), (.44, 1.55, .7), (.53, 1.35, .2), (.61, 1.6, .6), (.70, 1.4, .3), (.79, 1.55, .7), (.88, 1.35, .3), (.97, 1.4, .6))):       # along the beach side of the headland
        ax, ay, bx, by = 74.0, -60.0, 50.0, 46.0; cx, cy = ax + t * (bx - ax), ay + t * (by - ay); nx, ny = -.975, -.22
        r = np.linspace(0, 45, 200); e = head(cx + nx * r, cy + ny * r); r0 = r[np.argmax(e < 1.0)] if (e < 1.0).any() else 15
        s.put(c2, cx + nx * (r0 - 2.6), cy + ny * (r0 - 2.6), k, math.atan2(ny, nx) + math.pi / 2 + rng.normal(0, .16) + (.35 if i % 2 else 0), dz * 1.6, layer="rock", z=0.6)
    n = 0
    while n < 46:
        x, y = rng.uniform(27, 62), rng.uniform(-45, 58); e = float(head(np.array([x]), np.array([y]))[0])
        if not -3.0 < e < 1.0:
            continue
        o = b4 if rng.random() < .55 else b5; k = rng.uniform(.5, 2.0) / o["size"][2]; n += 1; s.put(o, x, y, k, rng.uniform(0, 6.3), k * o["size"][2] * .3, (rng.normal(0, .15), rng.normal(0, .15)), "rock", z=max(-.4, float(terrain(x, y))))
    for x, y, h, rz in ((19.4, 2.2, .8, .4), (20.9, 3.4, 1.25, 2.0), (22.3, 2.6, .55, 4.2), (17.6, 4.4, .4, 1.0)):           # rocks at the water's edge
        s.put(b5, x, y, h / b5["size"][2], rz, h * .25, layer="rock", z=float(terrain(x, y)) * .5)
    # stones and grass on the sand
    stones = s.load("namaqualand_stones_01"); grass = good_grass(s.load("grass_medium_01")); recolor(grass, 0.62, (0.60, 0.50, 0.16, 1), 1.15); recolor(stones, .9, (.44, .37, .30, 1), 1.0); n = 0     # plain grey-brown stones: nothing red on this beach
    while n < 170:
        x, y = rng.uniform(-24, 46), rng.uniform(-30, 2)
        if inside(np.array([x]), np.array([y]))[0] < 1.0 or min(math.hypot(x - c[0][0], y - c[0][1]) for c in cams) < 5.5:      # no lone stone in the foreground
            continue
        o = stones[rng.integers(len(stones))]; n += 1; s.put(o, x, y, rng.uniform(.08, .30) / max(o["size"]), rng.uniform(0, 6.3), .03, layer="back", z=float(terrain(x, y)))
    for cx, cy in ((-6, -8), (-12, -10), (1.0, -9.5), (9.4, -4.6), (31.0, -1.6), (33.5, -12.5), (35.5, -4), (21, -17), (12, -17), (32, -16), (3, -16), (-9, -17), (38, -12), (28.5, -21), (19, -23), (36, -22)):
        for _ in range(rng.integers(14, 26)):
            x, y = cx + rng.normal(0, 1.2), cy + rng.normal(0, 1.0)
            if inside(np.array([x]), np.array([y]))[0] < 3.0 or min(math.hypot(x - c[0][0], y - c[0][1]) for c in cams) < 3.4 or float(head(np.array([x]), np.array([y]))[0]) > -1:
                continue
            o = grass[rng.integers(len(grass))]; s.put(o, x, y, rng.uniform(.40, .90) / o["size"][2], rng.uniform(0, 6.3), .04, (rng.normal(0, .10), rng.normal(0, .10)), "front", z=float(terrain(x, y)))
    if sail:
        ship3d.ship(s, *sail[:3], sail=sail[3], plank=sail[4], layer="ship", near="near")
    elif ship:
        ship3d.ship(s, *SHIP, sail="furled", plank="out", layer="ship", near="near"); gangplank(s, "near")
    s.light(**{**dict(hdr="kloofendal_48d_partly_cloudy_puresky", turn=121, sun=8.0, sun_col=(1.0, .83, .62), sun_dir=(.42, .72, -.50), fill=.5, exposure=.4), **light})
