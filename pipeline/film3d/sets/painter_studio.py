"""The studio of a painter under the roof: easel with a large canvas (its picture belongs to the film: Pic at (.15, 1.0, 1.38), size (.98, 1.24)), a working lamp, candles, a tall window, a door in the back (film k01, scene 5).
Light: lamp (over the canvas), candle, sky + sun (the hours of the day), moon, door (what shines in from behind the door)."""
from kit_k04 import *
from kit_k04 import _rot

EXPOSURE, FLOOR, CENTRE, RADIUS = 3.2, 0.0, (0.0, 0.0, 1.0), 4.5
SHOTS = {
    "wide": ((2.12, -1.80, 1.62), (-.52, 1.05, 1.12), 50, 1.25),
    "canvas": ((-.42, -.62, 1.50), (.17, 1.0, 1.34), 40, 1.25),
    "face": ((1.18, 1.52, 1.52), (-.10, -.62, 1.22), 46, 1.25),
}
PROBES = [(x, y) for x in (-1.1, .15, 1.2) for y in (-1.5, -.4, .3)] + [(.15, .3, .8), (-.3, -1.9)]


def easel(s, x, y, w):
    b = lambda sz, at, tilt=(0, 0), rz=0: slab(s, sz, at, rz, w, "easel", .005, "easel", tilt)   # noqa: E731
    [b((.035, .035, 2.18), (x + d, y + .075, 0), (0, -d * 9)) for d in (-.36, .36)]; b((.035, .035, 2.1), (x, y + .75, 0), (18, 0)); b((.86, .075, .028), (x, y + .01, .725)); b((.70, .03, .05), (x, y + .085, 1.28)); b((.055, .03, 1.75), (x, y + .085, .55)); b((.12, .07, .04), (x, y + .03, 2.01))


def tubes_of_paint(s, pts, z, layer):
    for i, (x, y) in enumerate(pts):
        c = ("#a8301f", "#c98a1c", "#23406e", "#2f5a3a", "#e2ddd0", "#5a2a1c", "#6d4a7a")[i % 7]; a = i * 67 % 180; slab(s, (.026, .085, .017), (x, y, z), a, s.plain("tb" + c, c, .35), layer, .006); p = _rot([(0, .052, 0)], a, (x, y, z))[0]; slab(s, (.014, .018, .014), tuple(p), a, s.plain("tcap", "#e8e4da", .5), layer, .003)


def brushes(s, x, y, z, layer, n=9, seed=1, col="#8a8f94"):
    r = np.random.default_rng(seed); lathe(s, [(.0, 0), (.040, .002), (.042, .11), (.038, .11), (.036, .01), (0, .01)], (x, y, z), s.plain("pot" + col, col, .4, .3), layer, 24); w = s.plain("bstick", "#a9743c", .45); h = s.plain("bhair", "#2a1c14", .9); f = s.plain("bring", "#b9b6ac", .25, .9)
    for i in range(n):
        a, L, k = r.uniform(0, 6.28), r.uniform(.20, .28), r.uniform(.08, .17); d = np.array([math.cos(a) * k, math.sin(a) * k, 1.0]); d /= np.linalg.norm(d); p = np.array([x, y, z + .01]) + [math.cos(a) * .012, math.sin(a) * .012, 0]; pipes(s, [(np.array([p, p + d * L * .82]), np.array([.0035, .0045]))], w, layer, 6, "br"); pipes(s, [(np.array([p + d * L * .82, p + d * L * .93]), np.array([.0052, .0058]))], f, layer, 6, "br"); pipes(s, [(np.array([p + d * L * .93, p + d * L * 1.02, p + d * L * 1.12]), np.array([.0058, .007, .001]))], h, layer, 6, "br")


def candle(s, x, y, z, h=.10, layer="mid", power=5.0, light=True):
    lathe(s, [(0, 0), (.045, .001), (.052, .010), (.024, .012), (.022, h), (.016, h + .004), (0, h)], (x, y, z), s.plain("wax", "#e3d3b0", .4), layer, 20); o = lathe(s, [(0, 0), (.007, .008), (.0085, .018), (.005, .034), (0, .048)], (x, y, z + h + .006), None, layer, 12); s.glow(o, "candle", "#ffb347", 34)
    if light:
        s.lamp("candle", (x, y, z + h + .07), power, "#ff9c45", size=.025)


def picture(s, x, y, z, w, h, cols, seed=1, rz=0.0, tilt=(0, 0), layer="back", frame=None, back=False):
    """A painted canvas: broad strokes of colour (its lower edge at z)."""
    r = np.random.default_rng(seed); M = lambda u, v: _rot([(u, 0, 0)], rz, (x, y, 0))[0] + [0, 0, z + v]   # noqa: E731
    t = tilt[0]; o = slab(s, (w, .022, h), (x, y, z), rz, s.pbr("hessian_230", .5, "#cdbf9f", key="linen") if back else s.plain("ground" + cols[0], cols[0], .7), layer, .003, "canvas", (t, 0))
    if back:
        [slab(s, sz, (*_rot([(a, .016, 0)], rz, (x, y, 0))[0][:2], z + b), rz, s.plain("stretch", "#a47e50", .6), layer, .002, "canvas", (t, 0)) for sz, a, b in (((.04, .02, h), -w / 2 + .02, 0), ((.04, .02, h), w / 2 - .02, 0), ((w, .02, .04), 0, 0))]; return o
    n = np.array([math.sin(rad(rz)), -math.cos(rad(rz)), 0]); e = np.array([math.cos(rad(rz)), math.sin(rad(rz)), 0]); up = np.array([0, 0, 1.0]) * math.cos(rad(t)) - n * math.sin(rad(-t)) * -1
    for i in range(46):
        c = cols[1 + int(r.integers(0, len(cols) - 1))]; v = r.uniform(.06, .94); u = r.uniform(-.44, .44); L = r.uniform(.10, .34) * w; H = r.uniform(.02, .07) * h; u = float(np.clip(u, -.48 + L / w / 2, .48 - L / w / 2)); a = r.uniform(-.25, .25); p = np.array([x, y, z]) + e * u * w + up * v * h + n * (.0125 + .0002 * i)
        q = [(-L / 2, -H / 2), (L / 2, -H / 2 + a * H), (L / 2 * .94, H / 2), (-L / 2 * .9, H / 2 - a * H)]; s.mesh("stroke", [p + e * A + up * B for A, B in q], [(0, 1, 2, 3)], s.plain("st" + c, c, .45), layer)
    if frame:
        [slab(s, sz, (*(np.array([x, y, 0]) + e * a - n * 0)[:2], z + b), rz, s.plain("fr" + frame, frame, .4, .3), layer, .006, "frame", (t, 0)) for sz, a, b in (((.05, .05, h + .1), -w / 2 - .02, -.05), ((.05, .05, h + .1), w / 2 + .02, -.05), ((w + .08, .05, .05), 0, -.05), ((w + .08, .05, .05), 0, h))]
    return o


def build(s):
    wall = s.pbr("painted_plaster_wall", 2.6, "#b59a83", key="studio"); fl = s.pbr("laminate_floor_02", 2.0, "#a98a6a", key="sfloor", rough=.5)
    s.room(-2.7, -2.4, 2.7, 2.4, 2.9, wall=wall, floor=fl, ceil=s.pbr("rough_wood", 1.6, "#77604a", key="roofw"), skirting="#5a4433", holes={"s": [(2.55, 3.45, 0, 2.06)], "w": [(1.15, 3.35, .70, 2.55)]})
    [s.box(x - .06, -2.4, 2.72, x + .06, 2.4, 2.9, s.pbr("rough_wood", 1.0, "#5a4532", key="beam"), bevel=.01) for x in (-1.8, -.6, .6, 1.8)]
    window(s, -.95, 1.25, .70, 2.55, -2.7, axis="y", depth=-.12, bars=3, frame="#4d4036"); [s.box(-2.765, -.95, z, -2.735, 1.25, z + .03, s._mats["wframe#4d4036"]) for z in (1.32, 1.94)]
    curtain(s, -1.42, -.92, .08, 2.7, -2.60, s.pbr("rough_linen", .8, "#6d3b2c", key="scurt"), axis="y", folds=5, depth=.05, seed=3)
    doorway(s, .30, -2.46, .90, 2.06, col="#4a3526")                                                       # the leaf is a thing of the film: hinge at (-.15, -2.44)
    s.box(-.9, -4.4, -.1, 1.5, -2.5, 0, s.pbr("rough_wood", 1.4, "#6b5644", key="land")); s.box(-.9, -4.5, 0, 1.5, -4.4, 2.6, wall); s.box(-1.0, -4.4, 0, -.9, -2.5, 2.6, wall); s.box(1.5, -4.4, 0, 1.6, -2.5, 2.6, wall); s.box(-1, -4.5, 2.6, 1.6, -2.5, 2.7, wall)
    w = s.pbr("rough_wood", 1.1, "#a0703f", key="easelw", rough=.5); easel(s, .15, 1.0, w); s.box(-.345, 1.004, .755, .645, 1.030, 2.005, s.plain("linen0", "#cfc3a8", .8), "easel", .002); [slab(s, sz, at, 0, s.plain("stretch", "#a47e50", .6), "easel", .002) for sz, at in (((.05, .02, 1.25), (-.32, 1.042, .755)), ((.05, .02, 1.25), (.62, 1.042, .755)), ((.94, .02, .05), (.15, 1.042, 1.35)))]
    # the lamp over the canvas: a bent arm on the easel
    iron = s.plain("sirn", "#1b1a1a", .4, .6); pipes(s, [(np.array([(-.24, 1.09, 1.9), (-.26, 1.06, 2.20), (-.20, .82, 2.36), (-.10, .62, 2.36)]), np.full(4, .008))], iron, "easel", 8, "arm"); lathe(s, [(.012, .10), (.028, .09), (.055, .0), (.052, .0), (.024, .085)], (-.08, .60, 2.27), s.plain("shade", "#7a2b1c", .35, .2), "easel", 28); o = lathe(s, [(0, 0), (.022, .004), (.026, .02), (.012, .045)], (-.08, .60, 2.275), None, "easel", 16); s.glow(o, "lamp", "#ffe0b0", 30); s.lamp("lamp", (-.08, .60, 2.25), 62, "#ffcf98", size=.05, kind="SPOT", to=(.16, .98, 1.36), angle=104, blend=.8); s.lamp("lamp", (.15, .75, 1.40), 2.8, "#f0c08a", size=(.8, 1.0), kind="AREA", to=(.15, 0, 1.40))
    # beside the easel: a table full of colours, candles
    tb = s.pbr("rough_wood", 1.0, "#6f4c30", key="stable", rough=.55); slab(s, (.58, .92, .035), (-.92, .72, .70), 0, tb, "mid", .006); [slab(s, (.045, .045, .70), (-.92 + a, .72 + b, 0), 0, tb, "mid", .004) for a in (-.24, .24) for b in (-.40, .40)]; Z = .735
    lathe(s, [(0, 0), (.17, .0), (.175, .008), (.0, .009)], (-.84, .50, Z), s.pbr("rough_wood", .4, "#8a5a34", key="pal"), "mid", 30, sx=1.0, sy=.72, rz=20); r = np.random.default_rng(5)
    for i, c in enumerate(("#a8301f", "#c98a1c", "#23406e", "#e2ddd0", "#2f5a3a", "#15161c", "#8a5a7a", "#d9b98a")):
        a = i / 8 * 6.0; lathe(s, [(0, .012), (.018 * r.uniform(.7, 1.2), .006), (.022, 0)], (-.84 + .115 * math.cos(a), .50 + .078 * math.sin(a), Z + .008), s.plain("blob" + c, c, .25), "mid", 14)
    brushes(s, -1.04, .98, Z, "mid", 10, 2); brushes(s, -.86, 1.05, Z, "mid", 6, 7, "#6a3a2a"); tubes_of_paint(s, [(-1.10 + .07 * i, .66 + .035 * (i % 3)) for i in range(5)] + [(-.75, .76), (-.70, .90), (-1.08, .40)], Z, "mid"); s.put("glass_bottles", 0, 0, 0) if False else None; lathe(s, [(0, 0), (.036, .0), (.038, .09), (.035, .09), (.033, .004), (0, .004)], (-.70, 1.02, Z), s.glass("jar", (.85, .90, .85)), "mid", 24); s.cloth(-1.16, .30, -.98, .50, Z + .012, s.pbr("cotton_jersey", .3, "#b06a4a", key="rag"), "mid", drop=.06, wave=.05, seed=6)
    candle(s, -1.12, 1.12, Z, .13, "mid", 7); candle(s, -.68, .34, Z, .06, "mid", 4.5)
    # behind the easel: shelves with cans, pictures that lean and hang
    slab(s, (1.55, .26, .03), (1.55, 2.24, 1.02), 0, tb, "back", .004); slab(s, (1.55, .26, .03), (1.55, 2.24, 1.55), 0, tb, "back", .004); r = np.random.default_rng(9)
    for i in range(9):
        c = ("#8a8f94", "#b5452c", "#3d5a78", "#c9a25a", "#5f6b4a", "#d8d2c4")[int(r.integers(0, 6))]; h = r.uniform(.10, .17); q = r.uniform(.04, .06); lathe(s, [(0, 0), (q, 0), (q, h), (q * .9, h), (q * .9, h * .8), (0, h * .8)], (.90 + .16 * i, 2.24 + r.uniform(-.04, .04), 1.05), s.plain("can" + c, c, .4, .2), "back", 22)
    brushes(s, 1.05, 2.22, 1.58, "back", 9, 4); s.put("ceramic_vase_03", 1.42, 2.24, 1.58, h=.26); s.put("brass_vase_02", 1.72, 2.24, 1.58, h=.18); s.put("book_encyclopedia_set_01", 2.10, 2.22, 1.58, h=.24); s.put("fancy_picture_frame_02", -2.0, 2.36, 1.55, h=.5) if False else None
    picture(s, -1.35, 2.37, 1.30, .62, .82, ("#3a4a54", "#51646e", "#8a8f86", "#2a333a", "#b9a67c"), 1, frame="#8a6a3a"); picture(s, -.45, 2.37, 1.62, .50, .40, ("#5a3a2a", "#8a5a3a", "#b98a4a", "#3a241c", "#d0b483"), 2, frame="#3a281c"); picture(s, -2.12, 2.36, 1.72, .42, .54, ("#2f3f35", "#4d5f45", "#7b7c4c", "#1f2a24"), 3, frame="#6a4a2a")
    picture(s, 1.10, 2.12, 0, .80, .92, ("#4a4f58", "#77808a", "#2f333c", "#a9a596", "#5a4438"), 4, rz=4, tilt=(9, 0)); picture(s, 1.95, 2.05, 0, .70, .78, ("#7a4a30", "#a86a3a", "#4a2a1e", "#c99a5a"), 5, rz=-7, tilt=(11, 0)); picture(s, 1.62, 1.86, 0, .55, .60, (), 6, rz=12, tilt=(14, 0), back=True) if False else None
    picture(s, 2.60, .2, 0, .9, 1.15, ("#223", "#334", "#445"), 7, rz=-90, tilt=(8, 0), back=True); picture(s, 2.52, -.55, 0, .7, .8, ("#223", "#334"), 8, rz=-82, tilt=(10, 0), back=True)
    # the side of the door: hooks with a smock, a chest of drawers, a stove pipe, an old chair
    s.put("vintage_wooden_drawer_01", 1.75, -2.08, 0, rz=180, h=.85); s.put("wooden_candlestick", 1.50, -2.10, .85, h=.28); s.put("ceramic_vase_01", 2.02, -2.12, .85, h=.24); picture(s, 1.72, -2.37, 1.35, .60, .46, ("#40352c", "#6a5038", "#8f7a56", "#2a211b", "#b0532f"), 9, rz=180, frame="#8a6a3a"); picture(s, -1.05, -2.37, 1.30, .46, .62, ("#54606a", "#7d8a90", "#c2b89c", "#33424c"), 10, rz=180, frame="#3a281c")
    curtain(s, -2.05, -1.62, .75, 1.72, -2.34, s.pbr("cotton_jersey", .5, "#c5b79a", key="smock"), folds=3, depth=.05, seed=8); slab(s, (.9, .03, .07), (-1.75, -2.385, 1.72), 0, tb, "back", .004); s.put("wooden_stool_01", -2.05, -1.35, 0, h=.48); s.put("wooden_crate_02", 2.25, -1.35, 0, rz=12, h=.36); s.put("potted_plant_02", -2.38, 1.72, 0, h=.95); s.put("wicker_basket_01", 2.2, 1.35, 0, h=.3)
    s.cloth(-.62, -.10, .95, 1.55, .010, s.pbr("hessian_230", .7, "#8d7a5c", key="drop"), drop=0, wave=.006, seed=3, thick=.006); r = np.random.default_rng(12)
    for i in range(70):                                                                                     # spots of paint on the cloth and the boards
        c = ("#a8301f", "#c98a1c", "#23406e", "#e2ddd0", "#2f5a3a", "#5a2a1c")[int(r.integers(0, 6))]; q = r.uniform(.004, .022); lathe(s, [(0, .003), (q * .8, .0025), (q, 0)], (r.normal(.1, .55), r.normal(.62, .42), .018 if i % 3 else .020), s.plain("dot" + c, c, .3), "back", 10, sx=r.uniform(.7, 1.3), rz=r.uniform(0, 180))
    # light: hours of the day, the moon, the landing behind the door
    s.world("#8fa6c8", 1.0, "sky", seen=1.1); s.lamp("sky", (-2.60, .15, 1.65), 52, "#bcd0ea", size=(1.9, 1.7), kind="AREA", to=(0, .15, .9)); s.lamp("sun", (-7.6, -.9, 4.4), 1500, "#ffb878", size=.35, kind="SPOT", to=(-.4, .35, .7), angle=30); s.lamp("moon", (-7.4, -1.6, 5.0), 1300, "#8fb2ff", size=.3, kind="SPOT", to=(-.9, .1, .3), angle=30); s.lamp("moon", (-2.55, .15, 1.7), 5, "#7fa0e8", size=(1.8, 1.6), kind="AREA", to=(0, 0, .9))
    s.lamp("door", (.30, -3.5, 2.2), 60, "#ffc98a", size=.12)
