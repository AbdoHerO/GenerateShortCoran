"""A small clay house alone among bare stony hills near the ocean: noon, evening, night with one lit window (film k04)."""
from kit_k04 import *
from kit_k04 import _rot

EXPOSURE, FLOOR, CENTRE, RADIUS = 1.5, 0.0, (0.0, 3.0, 1.0), 13.0
SHOTS = {
    "valley": ((-9.5, -13.5, 3.0), (2.5, 9.0, 1.7), 40, 1.2),
    "front": ((-3.3, -.4, 1.6), (.9, 7.0, 1.3), 40, 1.22),
    "yard": ((4.6, 2.9, 1.55), (-7.5, -6.5, 1.15), 40, 1.22),
}
PROBES = [(x, y) for x in (-6, -3, -.6, 1.6, 4.4) for y in (-7, -3.5, -.4, 2.4, 5.2)] + [(.55, 6.3), (-9, -9)]
way = lambda y: .55 - 3.2 * np.clip((3.5 - np.asarray(y, float)) / 14, 0, 1.6) ** 1.3   # noqa: E731
H0, H1 = hills(41, .35, 7.0), hills(42, 5.5, 46.0)


def ground(x, y):
    x, y = np.asarray(x, float), np.asarray(y, float); d = np.abs(x - way(y)); q = np.hypot(x - .5, (y - 4) * .9); k = np.clip((q - 9) / 9, 0, 1); far = np.clip((np.hypot(x, y) - 26) / 60, 0, 1); return H0(x, y) * np.clip((d - .7) / 2, 0, 1) * np.clip((q - 5) / 4, .12, 1) + (H1(x, y) + 1.2) * k * .8 + 24 * far ** 1.5 * (1 + .5 * np.sin(np.arctan2(y, x) * 5 + 1))


def clay_box(s, x0, y0, x1, y1, h, mat, holes=(), seed=1, z0=-.3, t=.38):
    """Walls of clay, hand made: soft edges; holes in the front (y0) wall = [(from x, to x, z0, z1)]."""
    r = np.random.default_rng(seed)
    def rough(o, amp=.035):                                         # noqa: E306
        m = o.modifiers.new("sub", "REMESH"); m.mode = "VOXEL"; m.voxel_size = .055; m.use_smooth_shade = True; tx = bpy.data.textures.new("c", "CLOUDS"); tx.noise_scale = .55; d = o.modifiers.new("d", "DISPLACE"); d.texture = tx; d.strength = amp * 2; d.mid_level = .5; d.texture_coords = "GLOBAL"; e = o.modifiers.new("sm", "SMOOTH"); e.factor = .6; e.iterations = 3
    xs = sorted({x0, x1, *[a for q in holes for a in q[:2]]}); segs = []
    for a, b in zip(xs[:-1], xs[1:]):
        hs = [q for q in holes if q[0] <= a + 1e-6 and q[1] >= b - 1e-6]; z = z0
        for lo, hi in [(q[2], q[3]) for q in hs] + [(h, h)]:
            if lo - z > .01:
                segs.append((a, y0, z, b, y0 + t, lo))
            z = hi
    segs += [(x0, y1 - t, z0, x1, y1, h), (x0, y0, z0, x0 + t, y1, h), (x1 - t, y0, z0, x1, y1, h)]; V, F = [], []
    for a, b, c, d, e, f in segs:
        n = len(V); V += [(x, y, z) for z in (c, f) for y in (b, e) for x in (a, d)]; F += [tuple(n + i for i in q) for q in ((0, 2, 3, 1), (4, 5, 7, 6), (0, 1, 5, 4), (2, 6, 7, 3), (0, 4, 6, 2), (1, 3, 7, 5))]
    rough(s.mesh("clay", V, F, mat, "house")); s.box(x0 + .1, y0 + .1, h - .32, x1 - .1, y1 - .1, h - .22, mat, "house")


def build(s):
    field(s, ground, -120, 130, -34, 190, s.pbr("rocky_trail_02", 5.0, "#b8a488", key="hillsoil", bump=.9), 1.0); field(s, lambda x, y: ground(x, y) + .02, -22, 22, -22, 22, s.pbr("dry_ground_rocks", 3.0, "#b3a083", key="nearsoil", bump=.9), .28)
    clay = s.pbr("clay_plaster", 2.4, "#b98f69", key="clay", bump=.9); clay_box(s, -2.4, 7.0, 3.4, 11.2, 2.75, clay, [(.12, 1.02, -.3, 2.02), (-1.55, -.95, 1.15, 1.75), (2.0, 2.5, 1.2, 1.7)]); clay_box(s, 3.2, 7.9, 6.2, 11.0, 2.15, clay, [(4.3, 5.1, -.3, 1.75)], seed=2)
    wood_ = s.pbr("rough_wood", .9, "#7a5a3e", key="oldwood", bump=.8); pipes(s, [(np.array([(x, 6.72, 2.36), (x, 7.2, 2.38)]), np.array([.05, .055])) for x in np.arange(-2.0, 3.3, .62)], wood_, "house", 10, "beams"); pipes(s, [(np.array([(x, 7.62, 1.84), (x, 8.0, 1.85)]), np.array([.04, .045])) for x in np.arange(3.6, 6.1, .6)], wood_, "house", 10, "beams")
    for a, b in ((.08, .16), (.98, 1.06)):
        s.box(a, 7.10, -.02, b, 7.3, 2.06, wood_, "house", .01)
    s.box(.0, 7.06, 2.02, 1.14, 7.34, 2.16, wood_, "house", .012); s.box(.0, 6.7, -.05, 1.15, 7.2, .035, s.pbr("rock_face_03", .9, "#a39a8a", key="stonestep"), "house", .02); s.box(-2.2, 8.4, -.05, 3.2, 8.5, 2.5, s.plain("inside", "#1a1410", .95), "house")
    for x0, x1, z0, z1 in ((-1.55, -.95, 1.15, 1.75), (2.0, 2.5, 1.2, 1.7)):
        o = s.box(x0 - .05, 7.30, z0 - .05, x1 + .05, 7.31, z1 + .05, None, "house"); s.glow(o, "window", "#ffb05a", 5); pipes(s, [(np.array([(x0 + (x1 - x0) * i / 4, 7.12, z0 - .04), (x0 + (x1 - x0) * i / 4, 7.12, z1 + .04)]), np.full(2, .010)) for i in (1, 2, 3)] + [(np.array([(x0 - .04, 7.12, (z0 + z1) / 2), (x1 + .04, 7.12, (z0 + z1) / 2)]), np.full(2, .010))], s.plain("grille", "#1d1915", .7), "house", 6); s.lamp("window", ((x0 + x1) / 2, 6.95, (z0 + z1) / 2), 26, "#ffb05a", size=(.5, .5), kind="AREA", to=((x0 + x1) / 2, 4.0, .2))
    s.box(4.2, 7.98, 0, 5.2, 8.02, 1.8, wood_, "house"); lathe(s, [(.02, 0), (.15, .02), (.22, .16), (.24, .30), (.19, .44), (.10, .52), (.11, .58), (.08, .57)], (-.45, 6.55, 0), s.pbr("clay_plaster", .8, "#a8633f", key="jar"), "house", 32); lathe(s, [(.02, 0), (.12, .02), (.17, .12), (.18, .22), (.14, .34), (.08, .40), (.09, .45)], (-.92, 6.62, 0), s._mats["jar"], "house", 32, .95, .95); s.box(1.55, 6.35, .34, 3.1, 6.78, .42, wood_, "house", .01); [s.box(a, 6.4, 0, a + .12, 6.74, .34, s._mats["stonestep"], "house", .02) for a in (1.65, 2.85)]
    r = np.random.default_rng(3); pipes(s, [(np.array([(3.45 + .08 * (i % 9) + r.normal(0, .01), 7.0 + r.normal(0, .06), .05 + .085 * (i // 9)), (3.45 + .08 * (i % 9), 7.85, .05 + .085 * (i // 9))]), np.full(2, r.uniform(.028, .042))) for i in range(54)], s.pbr("bark_brown_02", .5, "#9a8670", key="firewood"), "house", 7, "wood")
    A = [oak(s, 41, 4.6, 3.3, .24, 14000, .085, ("#4a5230", "#7b7c4c"), "#8f8577", .20, "argan"), oak(s, 42, 5.2, 3.0, .22, 13000, .085, ("#4a5230", "#7b7c4c"), "#8f8577", .24, "argan")]; ok = lambda x, y: abs(x - float(way(y))) > 3.4 and math.hypot(x - 1.5, y - 8.5) > 7 and math.hypot(x + 9.5, y + 13.5) > 6 and not (-10 < x < 3 and -14 < y < 6 and x > -8.5 + (y + 13.5) * .1)   # noqa: E731
    wood(s, spots(43, 60, (-60, -28, 66, 90), 6.5, ok), A, ground, "back", 43, (.7, 1.15), 5); s.put(A[0], -5.4, 8.6, -.05, rz=70, layer="house"); s.put(A[1], 9.4, 6.4, float(ground(9.4, 6.4)) - .05, rz=20, layer="back"); B = [bush(s, 41, .5, .55, 3000, .035, ("#5a5a38", "#8a8658")), bush(s, 42, .35, .6, 2600, .035, ("#5a5a38", "#8a8658"))]
    free = lambda x, y: abs(x - float(way(y))) > 1.1 and not (-2.8 < x < 6.6 and y > 6.2) and math.hypot(x + 9.5, y + 13.5) > 2.5 and math.hypot(x + 3.3, y + .4) > 1.6 and math.hypot(x - 5.8, y - 3.4) > 1.8   # noqa: E731
    wood(s, spots(44, 170, (-30, -20, 32, 34), 1.7, free), B, ground, "back", 44, (.6, 1.5), 6); [scatter(s, m, spots(k, n, (-26, -18, 28, 26), 1.6, free), sc, "back", k, 12, .06, ground) for m, k, n, sc in (("namaqualand_boulder_02", 45, 34, (.25, .8)), ("namaqualand_stones_01", 46, 26, (.6, 1.1)))]; s.put("namaqualand_boulder_04", 13.5, 18, float(ground(13.5, 18)) - .5, rz=40, layer="back"); s.put("namaqualand_boulder_05", -14, 12, float(ground(-14, 12)) - .5, rz=120, layer="back")
    clay_box(s, 27, 40, 32, 44, float(ground(29, 42)) + 2.4, clay, seed=5, z0=float(ground(29, 42)) - 1.5); car(s, 6.6, 1.4, float(ground(6.6, 1.4)) + .02, 62, "#8f979b")
    s.world("kloofendal_48d_partly_cloudy_puresky", .8, "sky", turn=150); s.lamp("sun", (0, 0, 0), 4.4, "#ffe0b4", size=.6, kind="SUN", to=(.62, .50, -.60)); s.lamp("moon", (0, 0, 0), 1.0, "#9dbcff", size=1.0, kind="SUN", to=(-.50, .62, -.55))
