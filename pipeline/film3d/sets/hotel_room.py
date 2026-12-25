"""A cheap hotel room at night: two beds, a table under the window, neon light of the street, the door to the corridor (film k02; the second hotel by day: other light)."""
from kit import *

EXPOSURE, FLOOR = 5.2, 0.0
SHOTS = {"desk": ((-1.25, -.35, 1.36), (.75, 2.0, .86), 42, 1.25), "beds": ((2.0, 1.9, 1.55), (-1.2, -1.3, .55), 52, 1.22), "door": ((.6, 1.9, 1.35), (.1, -2.6, 1.05), 46, 1.25), "screens": ((.60, 1.36, 1.16), (.73, 2.12, .86), 40, 1.25), "faces": ((.70, 2.36, 1.34), (.74, .4, 1.04), 50, 1.25)}
PROBES = [(x, y) for x in (-1.6, -.4, .8, 1.9) for y in (-1.9, -.6, .7, 1.5)]


def bed(s, x0, y0, col, seed):
    s.box(x0, y0, .16, x0 + 1.1, y0 + 2.0, .46, s.pbr("cotton_jersey", .8, "#d8cfbd"), bevel=.05); s.box(x0 - .02, y0 - .06, 0, x0 + 1.12, y0, .95, s.pbr("dark_wooden_planks", 1.2, "#8d6a4c", key="head"), bevel=.01); s.cloth(x0, y0 + .55, x0 + 1.1, y0 + 2.02, .49, s.pbr("cotton_jersey", .7, col, key="bs" + col), drop=.24, wave=.05, seed=seed); s.pillow(x0 + .55, y0 + .28, .47, .64, .40, mat=s.pbr("cotton_jersey", .8, "#ddd6c8", key="pw2"))


def build(s):
    s.room(-2.7, -2.9, 2.7, 2.5, 2.55, wall="painted_plaster_wall", floor="dirty_carpet", wall_tint="#a08f76", floor_tint="#7d4a40", holes={"n": [(2.3, 4.6, .95, 2.15)], "s": [(2.35, 3.25, 0, 2.05)]})
    window(s, -.4, 1.9, .95, 2.15, 2.5, frame="#3a3a3a", bars=1); curtain(s, -.95, -.25, .3, 2.4, 2.4, s.pbr("rough_linen", .8, "#7a3f36", key="hc"), folds=6, seed=3); curtain(s, 1.75, 2.45, .3, 2.4, 2.4, s.pbr("rough_linen", .8, "#7a3f36", key="hc"), folds=6, seed=6); doorway(s, .1, -2.96, .9, 2.05)
    w = s.pbr("dark_wooden_planks", 1.2, "#a37c58", key="hdesk"); slab(s, (1.7, .62, .035), (.75, 2.08, .725), 0, w, "desk", .006); [slab(s, (.035, .56, .725), (.75 + x, 2.08, 0), 0, w, "desk", .004) for x in (-.82, .82)]
    bed(s, -2.55, -2.75, "#5c6a78", 4); bed(s, -1.15 + .0, -2.75, "#5c6a78", 9) if False else bed(s, 1.45, -2.75, "#5c6a78", 9)
    slab(s, (.42, .38, .5), (-1.1, -2.6, 0), 0, w, bevel=.006); s.put("desk_lamp_arm_01", -1.1, -2.62, .5, rz=200, h=.42); s.lamp("lamp", (-1.1, -2.45, .92), 7, "#ffb46a", size=.06)
    s.put("ornate_mirror_01", -2.66, .4, 1.1, rz=90, h=.8); slab(s, (.03, .7, .5), (-2.67, -1.2, 1.35), 0, s.plain("hf", "#2a211b", .5)); slab(s, (.034, .6, .4), (-2.668, -1.2, 1.40), 0, s.plain("ha", "#7f8f86", .8)); s.put("vintage_suitcase", -2.2, .9, 0, rz=70, h=.42); s.put("modern_arm_chair_01", -1.75, 1.75, 0, rz=-40, h=.85)
    o = s.box(-.16, -.36, 2.44, .16, -.04, 2.53, None, bevel=.03); s.glow(o, "ceil", "#ffe0b0", 6); s.lamp("ceil", (0, -.2, 2.36), 38, "#ffd6a0", size=.16)
    s.put("desk_lamp_arm_01", 1.42, 2.14, .76, rz=150, h=.44); s.lamp("table", (1.30, 2.02, 1.12), 6, "#ffc890", size=.06)
    # outside: the other side of the street and its neon sign
    n0 = len(s.layers["back"])
    s.box(-12, 9, -9, 14, 9.2, 6, s.plain("op", "#2a2426", .9)); fw = s.plain("ofr", "#5b5350", .8)
    for i, x in enumerate(np.arange(-10, 13, 1.9)):                # windows with frames; a few people are still awake
        for j, z in enumerate((-3, 0, 2.6)):
            slab(s, (1.16, .05, 1.66), (x, 9.0, z - .08), 0, fw); o = slab(s, (1.0, .05, 1.5), (x, 8.97, z), 0, s.plain("ow", "#0d1118", .3)); slab(s, (.05, .05, 1.5), (x, 8.94, z), 0, fw); slab(s, (1.3, .16, .08), (x, 8.92, z - .16), 0, fw)
            if (i * 5 + j * 3) % 7 == 2:
                s.glow(o, "street", ("#ffcf8f", "#ffb870", "#ffdcae")[(i + j) % 3], .22)
    slab(s, (.62, .12, 2.9), (3.4, 8.74, -.55), 0, s.plain("signbox", "#141012", .5)); [s.glow(slab(s, (.36, .05, .34), (3.4, 8.66, -.40 + .52 * k), 0, None), "neon", "#ff3a2a", 4.5) for k in range(5)]; [s.glow(slab(s, (.025, .05, 2.75), (3.4 + sx * .27, 8.66, -.48), 0, None), "neon", "#ff9a7a", 3) for sx in (-1, 1)]      # an upright sign: squares, no letters
    s.layers["street"] = s.layers["back"][n0:]; del s.layers["back"][n0:]          # a layer of its own: clean edges at the curtain
    s.lamp("neon", (3.2, 7.6, .9), 420, "#ff4a36", size=.6, kind="SPOT", to=(-.3, 0, 1.0), angle=44); s.lamp("street", (-2.6, 7.2, 4.4), 360, "#9db8f2", size=.3, kind="SPOT", to=(.6, .2, .4), angle=30); s.world("#121a2c", .5, "street", seen=.8)
    s.box(-1.4, -5.2, -.05, 1.6, -3.02, 0, s.pbr("dirty_carpet", 2.0, "#5b4038", key="cc")); s.box(-1.4, -5.3, 0, 1.6, -5.2, 2.5, s.plain("cw", "#a8977c", .8)); s.lamp("corridor", (.1, -4.3, 2.3), 40, "#ffd9a0", size=.3, kind="AREA", to=(.1, -3.6, 0))
