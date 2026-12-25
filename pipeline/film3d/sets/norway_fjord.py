"""A poor farm on the shore of a Norwegian fjord about 1870: a log house with a roof of turf, a field with drying hay, a small pier with a boat, steep mountains with snow, still water. Grey day, evening, blue night (film k06; good for any northern story).
Light groups: sky, moon, sun (low, pale), hearth (the window of the house)."""
from kit_k06 import *
from kit_k06 import _rot

EXPOSURE, FLOOR, CENTRE, RADIUS = 1.5, 0.0, (-1.0, -4.0, 1.5), 16.0
SHOTS = {
    "wide": ((-9.5, -19.5, 5.4), (2.6, 4.0, 3.6), 42, 1.22),
    "house": ((-5.2, -14.6, 1.72), (2.6, -6.2, 1.75), 40, 1.22),
    "pier": ((-6.2, -2.6, 1.75), (-1.2, 14.0, 2.1), 42, 1.22),
}
PROBES = [(x, y) for x in (-5, -2, 1.0) for y in (-13, -10.5, -8.5)] + [(-6, -5), (-4.4, -1.5), (-4.0, 1.2, 1.3), (-4.0, 4.0, 1.3), (-4.0, 7.0, 1.3), (5, -10)]
SEA = -.55
_h = hills(41, .7, 11.0)


def land(x, y):
    """The shore: water from y = 0, a meadow that climbs to the south."""
    x, y = np.asarray(x, float), np.asarray(y, float); up = .18 * np.clip(-y - 1, 0, 60) ** .9 * np.clip(1 - np.exp(-(np.clip(-y - 13, 0, 99)) / 9), 0, 1); q = np.hypot((x - 1.6) / 1.4, y + 7.8); return -.02 + up * 1.0 + _h(x, y) * np.clip((q - 5.5) / 6, 0, 1) * np.clip((-y - 1) / 6, 0, 1) - 1.5 * np.clip((y + .2) / 3.0, 0, 1)


def rock_and_snow(s, low=16.0, high=33.0):
    """Rock that turns green at its foot and white above, by height, slope and noise."""
    import stage
    m = bpy.data.materials.new("alpine"); N, L = stage.nodes(m); b = N["Principled BSDF"]; b.inputs["Roughness"].default_value = .9; g = N.new("ShaderNodeNewGeometry"); xyz = N.new("ShaderNodeSeparateXYZ"); L.new(g.outputs["Position"], xyz.inputs[0]); nn = N.new("ShaderNodeSeparateXYZ"); L.new(g.outputs["Normal"], nn.inputs[0])
    def noise(scale, detail=8, rough=.6):                           # noqa: E306
        n = N.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value, n.inputs["Detail"].default_value, n.inputs["Roughness"].default_value = scale, detail, rough; L.new(g.outputs["Position"], n.inputs["Vector"]); return n.outputs[0]
    def math_(op, a, c):                                            # noqa: E306
        q = N.new("ShaderNodeMath"); q.operation = op
        for k, v in enumerate((a, c)):
            if isinstance(v, (int, float)):
                q.inputs[k].default_value = v
            else:
                L.new(v, q.inputs[k])
        return q.outputs[0]
    def ramp(v, a, c):                                              # noqa: E306
        q = N.new("ShaderNodeMapRange"); q.interpolation_type = "SMOOTHSTEP"; L.new(v, q.inputs[0]); q.inputs[1].default_value, q.inputs[2].default_value = a, c; return q.outputs[0]
    def mix(f, a, c):                                               # noqa: E306
        q = N.new("ShaderNodeMix"); q.data_type = "RGBA"; L.new(f, q.inputs[0])
        for k, v in ((6, a), (7, c)):
            if isinstance(v, str):
                q.inputs[k].default_value = (*stage.srgb(v), 1)
            else:
                L.new(v, q.inputs[k])
        return q.outputs[2]
    n1, n2 = noise(.045), noise(.35); z = math_("ADD", xyz.outputs[2], math_("MULTIPLY", math_("SUBTRACT", n1, .5), 46)); rock = mix(ramp(n2, .3, .7), "#43474c", "#7b7d7c"); green = mix(ramp(z, low - 9, low + 7), "#4c5a38", rock); snow = math_("MULTIPLY", ramp(z, high - 5, high + 7), ramp(math_("ADD", nn.outputs[2], math_("MULTIPLY", math_("SUBTRACT", n2, .5), .5)), .58, .74)); L.new(mix(snow, green, "#dfe5ea"), b.inputs["Base Color"]); bp = N.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = .9; bp.inputs["Distance"].default_value = 5.0; L.new(noise(.11, 10, .68), bp.inputs["Height"]); L.new(bp.outputs[0], b.inputs["Normal"]); return m


def mountains(s):
    """Both sides of the fjord and its far end, one relief."""
    X, Y = np.meshgrid(np.arange(-760, 781, 7.0), np.arange(20, 1301, 7.0), indexing="ij"); r = np.random.default_rng(12); K = [(r.uniform(.006, .085), r.uniform(0, 6.3), r.uniform(0, 6.3)) for _ in range(34)]; N = sum((1 - np.abs(np.sin((X * math.cos(d) + Y * math.sin(d)) * k + p))) ** 1.5 / (k / .006) ** .80 for k, d, p in K) / 2.6; c = 46 * np.sin(Y * .0052 + .4) + 10; q = np.clip((np.abs(X - c) - 118 - .02 * Y) / 165, 0, 1.4); far = np.clip((Y - 860 - 60 * np.sin(X * .008)) / 260, 0, 1.4); e = np.maximum(q, far); Z = -3 + 66 * e ** .85 * (.45 + .85 * N) * (1 + .00045 * Y); n, k = X.shape; i = np.arange(n - 1)[:, None] * k + np.arange(k - 1); s.add(fast("alps", np.stack([X, Y, Z], -1).reshape(-1, 3), np.stack([i, i + k, i + k + 1, i + 1], -1).reshape(-1, 4), rock_and_snow(s), True), "back")


def build(s):
    g = lambda x, y: float(land(x, y)); field(s, land, -60, 62, -52, 4, s.pbr("grass_medium_none" if False else "forrest_ground_01", 2.6, "#93946c", key="shoregrass", bump=.6), .4); water(s, -46, 0, 46, 70, SEA, .3, .55, "#152b33", .05); s.box(-900, 70, SEA - 1, 900, 1500, SEA, s.plain("water2", "#1a313a", .10)); s.box(-900, -2, SEA - 1, -46, 70, SEA, s._mats["water2"]); s.box(46, -2, SEA - 1, 900, 70, SEA, s._mats["water2"])
    mountains(s)
    r = np.random.default_rng(6); st = s.pbr("rock_face_03", 1.0, "#7d7a74", key="shorestone", bump=.8); [s.pillow(x, r.uniform(-.7, 1.4), r.uniform(-.75, -.35), r.uniform(.4, 1.3), r.uniform(.35, .9), r.uniform(.3, .7), rz=r.uniform(0, 180), mat=st, layer="back") for x in np.arange(-24, 26, .62) if not -5.0 < x < -2.9]
    # the log house
    x0, y0, x1, y1, h = -1.6, -10.2, 5.4, -5.4, 2.25; lg = s.pbr("weathered_brown_planks", 1.3, "#8d7259", key="logw", bump=.7); n = 9; d = h / n; ways = []
    for k in range(n):
        z = .30 + (k + .5) * d; w = .30 * (1 + (k % 2) * .5)
        for y in (y0, y1):
            cuts = [(x0 - .30, x1 + .30)] if y == y1 or not .85 < z < 1.0 + 1.05 else [(x0 - .30, -.35), (.45, 2.0) if z < 2.25 else (.45, x1 + .3), (2.95, x1 + .30)]
            if y == y0 and z < .30 + 1.95 and not .85 < z < 2.05:
                cuts = [(x0 - .30, -.35), (.45, x1 + .30)] if z < 2.25 else cuts
            ways += [(np.array([(a, y, z), ((a + b) / 2, y, z), (b, y, z)]) + r.normal(0, .006, (3, 3)), np.full(3, d * .54)) for a, b in cuts]
        ways += [(np.array([(x, y0 - .30, z + d * .5), (x, (y0 + y1) / 2, z + d * .5), (x, y1 + .30, z + d * .5)]), np.full(3, d * .54)) for x in (x0, x1)]
    pipes(s, ways, lg, "house", 12, "log"); s.box(x0 + .05, y0 + .08, .1, x1 - .05, y1 - .08, .32 + h, s.plain("logdark", "#17120e", .95), "house"); [s.pillow(x, y, -.15, .8, .6, .55, rz=20 * i, mat=st, layer="house") for i, (x, y) in enumerate(((x0, y0), (x1, y0), (x0, y1), (x1, y1), (1.9, y0)))]
    panel_door(s, -.36, y0 - .10, .34, .82, 1.80, 0, "#5a3f2c", "house"); tr = s.pbr("weathered_planks", 1.0, "#a89a84", key="fjtrim"); [slab(s, (.10, .12, 1.95), (x, y0 - .10, .32), 0, tr, "house", .006) for x in (-.42, .52)]; slab(s, (1.05, .13, .12), (.05, y0 - .10, 2.16), 0, tr, "house", .006); o = s.box(2.05, y0 - .06, .98, 2.90, y0 - .05, 1.92, None, "house"); s.glow(o, "hearth", "#ffb469", 2.4)
    for a, b, c, e in ((1.98, 2.06, .92, 1.98), (2.89, 2.97, .92, 1.98), (1.95, 3.0, 1.95, 2.04), (1.95, 3.0, .88, .97), (2.455, 2.485, .95, 1.95), (2.05, 2.9, 1.44, 1.47)):
        s.box(a, y0 - .14, c, b, y0 - .055, e, tr, "house", .004)
    s.lamp("hearth", (2.45, y0 - .7, 1.5), 14, "#ffb469", size=.4); [s.box(-.75, y0 - .55 - .30 * i, -.3, .85, y0 - .20 - .30 * i, .30 - .16 * i, st, "house", .03) for i in range(2)]
    # a turf roof with long grass
    zr, over = .30 + h + .02, .55; ym, rise = (y0 + y1) / 2, 1.75; W = (y1 - y0) / 2; k = rise / W
    for sg, ye in ((1, y0 - over), (-1, y1 + over)):
        P = [(x0 - .55, ye, zr - over * k), (x1 + .55, ye, zr - over * k), (x1 + .55, ym, zr + rise), (x0 - .55, ym, zr + rise)]; T = lambda q, o: [(a, b - sg * o * .55, c + o * .83) for a, b, c in q]   # noqa: E731,B023
        A = T(P, .22); q = [(3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (3, 0, 4, 7)]; s.mesh("turf", P + A, q if sg > 0 else [f[::-1] for f in q], s.pbr("forrest_ground_01", 1.6, "#6d7046", key="turf", bump=.9), "house"); s.box(x0 - .6, min(ye, ye + sg * .06), zr - over * k - .05, x1 + .6, max(ye, ye + sg * .06), zr - over * k + .24, lg, "house", .01); rf = lambda x, y, ye=ye: zr - over * k + abs(y - ye) * k + .19   # noqa: E731
        tufts(s, [(r.uniform(x0 - .5, x1 + .5), ye + sg * (ym - ye) * sg * 0 + (ym - ye) * r.uniform(.02, .98)) for _ in range(330)], rf, "house", 11 + sg, (.10, .34), 26, .14, ("#87874e", "#5d6a3a"), "roofgrass")
    for x in (x0, x1):                                            # gables of boards
        V = [(x, y0, zr - .05), (x, y1, zr - .05), (x, ym, zr + rise - .02)]; s.mesh("gab", V, [(0, 1, 2) if x == x1 else (2, 1, 0)], lg, "house")
    s.box(3.6, ym - .38, zr + rise - .7, 4.35, ym + .38, zr + rise + .85, s.pbr("medieval_wall_01", 1.0, "#6f6a62", key="fjchim"), "house", .03)
    # hay on drying fences, a wood pile, a cart wheel, sheep-less pasture, a stone wall
    hay = s.pbr("riet_01", .9, "#b09a58", key="hay2", gain=1.1)
    for i, (x, y, a) in enumerate(((-11.0, -9.0, 20), (-13.4, -12.5, 25), (10.2, -12.0, -20))):
        zz = g(x, y); L = 4.4; c, q = math.cos(rad(a)), math.sin(rad(a)); [slab(s, (.09, .09, 1.7), (x + c * t, y + q * t, zz - .1), a, lg, "mid", .01) for t in (-L / 2, 0, L / 2)]; U, V_ = np.meshgrid(np.linspace(-1, 1, 60), np.linspace(0, np.pi, 24), indexing="ij"); rr = r.normal(0, .02, U.shape); X = U * (L / 2 + .1); Yy = (.30 + rr) * np.cos(V_) * (1 + .10 * np.sin(U * 21)); Zz = .45 + (1.15 + rr) * np.sin(V_) ** .5 * (1 - .05 * np.sin(U * 13)); P = _rot(np.stack([X, Yy, Zz], -1).reshape(-1, 3), a, (x, y, zz)); j = (np.arange(59)[:, None] * 24 + np.arange(23)).reshape(-1); s.add(fast("hay", P, np.stack([j, j + 24, j + 25, j + 1], -1), hay, True), "mid"); tufts(s, [tuple(_rot([(r.uniform(-L / 2, L / 2), r.uniform(-.3, .3), 0)], a, (x, y, 0))[0][:2]) for _ in range(70)], lambda u, v, zz=zz: zz + 1.35, "mid", i + 3, (.2, .5), 30, .16, ("#c2aa66", "#9a8748"), "hayblades")
    ends = s.pbr("rough_wood", .4, "#b99b72", key="logend"); [pipes(s, [(np.array([(5.95 + .02 * j, y0 + .5 + .21 * i + .1 * (j % 2), .10 + .185 * j), (6.55, y0 + .5 + .21 * i + .1 * (j % 2), .10 + .185 * j)]), np.full(2, .095))], ends, "house", 10, "wood") for j in range(5) for i in range(12)]
    fw = s.pbr("weathered_planks", .9, "#9d9688", key="fencew", bump=.6); fence(s, [(-15, -15.5), (-10, -17), (-6.8, -17.8)], g, fw, "mid", 1.0, 2.0, 3, 4, 6); fence(s, [(7.5, -13.5), (12, -14.5), (19, -12)], g, fw, "mid", 1.0, 2.0, 3, 5, 6); ok = lambda x, y: not (x0 - .4 < x < x1 + 1.4 and y0 - .9 < y < y1 + .3) and y < -.8 and all(math.hypot(x - q[0][0], y - q[0][1]) > 1.6 for q in SHOTS.values()) and not abs(x + 4.0 - .0 * y) < .7   # noqa: E731
    tufts(s, spots(9, 1500, (-22, -26, 24, -.8), .36, ok, 6), g, "back", 5, (.08, .30), 30, .18, ("#8f8f52", "#5f6d3c")); tufts(s, spots(10, 90, (-14, -14, 9, -1.2), .8, ok), g, "mid", 6, (.25, .55), 24, .10, ("#a59a5a", "#6f7a3f"))
    B = [oak(s, 61, 6.2, 1.9, .13, 9000, .075, ("#4c5a30", "#7d8a48"), "#c9c2b6", .35, "birch"), oak(s, 62, 7.4, 2.1, .15, 10000, .075, ("#4c5a30", "#7d8a48"), "#c9c2b6", .4, "birch")]; wood(s, [(-15.5, -7.5), (12.4, -7.0), (16.0, -9.5), (-19, -11), (20, -6), (-22.5, -6.5)], B, g, "mid", 4); s.put(B[1], 7.9, -4.6, g(7.9, -4.6) - .05, layer="mid", s=.95)
    # the pier and its boat
    pw = s.pbr("weathered_planks", 1.2, "#8d8578", key="pierw", bump=.6); plank_floor(s, -4.8, -1.6, -3.2, 8.2, .10, pw, "pier", axis="x", w=.17, t=.045, seed=3); pipes(s, [(np.array([(x + r.normal(0, .02), y, -2.4), (x, y, .55 if x < -4 else .25)]), np.array([.085, .075])) for y in np.arange(.4, 8.4, 1.9) for x in (-4.86, -3.14)] + [(np.array([(x, -1.6, .02), (x, 8.2, .02)]), np.full(2, .06)) for x in (-4.65, -3.35)], pw, "pier", 10, "pile")
    boat(s, -2.05, 5.4, SEA - .20, 86, 5.0, 1.6, .74, ("#4a3b2e", "#8a7d68", "#3d3128"), "boats", (0, 2), 4); boat(s, -8.6, 9.5, SEA - .20, 60, 4.4, 1.5, .7, ("#3d4a4a", "#8a8474", "#38302a"), "boats", (0, 0), 6); pipes(s, [(np.array([(-3.14, 4.2, .28), (-2.75, 4.5, .02), (-2.3, 4.9, .22)]), np.full(3, .014))], s.plain("rope", "#8d7d5e", .9), "pier", 8, "rope"); s.put("wooden_barrels_01", -4.45, -1.0, .10, h=.8, layer="pier") if False else s.put("wooden_barrels_01", -5.6, -1.0, g(-5.6, -1.0), h=.85, layer="pier")
    s.world("kloofendal_overcast_puresky", .62, "sky"); s.lamp("moon", (0, 0, 0), 2.0, "#9dbcff", size=1.0, kind="SUN", to=(.58, .50, -.55)); s.lamp("sun", (0, 0, 0), 3.2, "#ffd9b0", size=.9, kind="SUN", to=(.72, .52, -.34))
