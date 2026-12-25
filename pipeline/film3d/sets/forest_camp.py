"""A camp in a Moroccan oak forest: two tents and a fire in a clearing, a small lake behind the trees. Day (sky + sun) and night (moon + fire + a lamp in the tent) in one place (film k04)."""
from kit_k04 import *
from kit_k04 import _rot

EXPOSURE, FLOOR, CENTRE, RADIUS = 1.6, 0.0, (-1.0, 1.0, 1.0), 11.0
SHOTS = {
    "wide": ((5.0, -6.4, 1.9), (-.7, 1.6, 1.05), 38, 1.2),
    "fire": ((.55, -3.9, 1.12), (-.1, .9, .82), 37, 1.22),
    "faces": ((-2.75, -1.55, 1.02), (1.15, .95, .82), 31, 1.22),
    "tent": ((-.3, -1.7, .95), (-3.3, 3.2, .75), 36, 1.22),
    "lake": ((-9.0, -5.2, 1.75), (-18.5, 5.5, .9), 42, 1.2),
}
PROBES = [(x, y) for x in (-4.5, -1.9, 0.2, 2.1, 4.5) for y in (-3.5, -1.5, .4, 2.0, 4.0)] + [(-9.5, -2.5), (-11.5, -.5), (-12.5, 1.5), (-13.8, 1.2)]
LAKE = (-23.0, 7.5, 12.0, 9.0)


def lake_d(x, y):
    a = np.arctan2(y - LAKE[1], x - LAKE[0]); return np.hypot((x - LAKE[0]) / LAKE[2], (y - LAKE[1]) / LAKE[3]) - 1 - .07 * np.sin(3 * a + 1) - .04 * np.sin(7 * a)


H0 = hills(3, .5, 9.0, flat=[(0, .6, 4.2)])


def ground(x, y):
    d = lake_d(np.asarray(x, float), np.asarray(y, float)); k = np.clip(d / .55, 0, 1); far = np.clip((np.hypot(x, y) - 16) / 26, 0, 1); return H0(x, y) * k + far ** 1.6 * 5.0 * np.clip(d, 0, 1) - .55 * (1 - np.clip(d / .35 + .55, 0, 1)) - .05 * (1 - k)


def build(s):
    g = s.pbr("forest_leaves_03", 2.4, "#c9b79a", key="floor", bump=.7); field(s, ground, -46, 34, -14, 52, g, .33)
    s.box(-44, -8, -.42, -9, 26, -.40, s.plain("water", "#0b1416", .06), "back"); m = s._mats["water"]; import stage; N, L = stage.nodes(m); n = N.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = 2.6; b = N.new("ShaderNodeBump"); b.inputs["Strength"].default_value = .06; L.new(n.outputs[0], b.inputs["Height"]); L.new(b.outputs[0], N["Principled BSDF"].inputs["Normal"])
    T = [oak(s, 1, 7.4, 3.3), oak(s, 2, 8.6, 3.6, .23), oak(s, 3, 6.2, 3.0, .17, first=.28), oak(s, 4, 9.2, 3.3, .22, first=.42)]; B = [bush(s, 1), bush(s, 2, 1.3, 1.0), bush(s, 3, .7, .9)]
    cams = [q[0][:2] for q in SHOTS.values()]; free = lambda x, y: math.hypot(x, y - .8) > 6.6 and lake_d(x, y) > .12 and not (abs((x + 9) * .74 + (y + 5.2) * .67) < 2.6 and x < -3) and all(math.hypot(x - a, y - b) > 2.4 for a, b in cams)   # noqa: E731
    P = spots(7, 260, (-46, -10, 30, 46), 2.6, free); near = [p for p in P if p[1] < 9 and abs(p[0]) < 12]; wood(s, [p for p in P if p not in near], T, ground, "back", 3); wood(s, near, T, ground, "mid", 5)
    wood(s, spots(8, 70, (-24, -9, 18, 24), 1.6, lambda x, y: math.hypot(x, y - .8) > 5.2 and lake_d(x, y) > .03 and all(math.hypot(x - a, y - b) > 2.0 for a, b in cams)), B, ground, "back", 9, (.7, 1.4), 8)
    scatter(s, "fern_02", spots(9, 40, (-14, -7, 12, 13), 1.1, lambda x, y: math.hypot(x, y - .8) > 4.4 and lake_d(x, y) > .05), (.5, .9), "back", 4, gz=ground); scatter(s, "grass_medium_02", spots(10, 46, (-19, -8, 9, 14), 1.3, lambda x, y: math.hypot(x, y - .8) > 4.0 and lake_d(x, y) > .02), (.35, .6), "back", 5, gz=ground, sink=.03)
    s.put("dead_tree_trunk_02", 3.6, 5.4, -.05, rz=24, s=1.1, layer="mid"); s.put("root_cluster_01", 6.8, 3.2, float(ground(6.8, 3.2)) - .1, rz=60, s=.7, layer="back"); scatter(s, "dry_branches_medium_01", [(-3.9, -2.6), (3.4, -2.4), (1.9, 4.6), (-11.5, -4.5)], (.8, 1.2), "back", 6, gz=ground)
    # reeds and stones at the lake
    r = np.random.default_rng(5); W = []
    for _ in range(420):
        a = r.uniform(-2.6, 1.0); q = 1 + r.normal(.02, .035); x, y = LAKE[0] + LAKE[2] * q * math.cos(a), LAKE[1] + LAKE[3] * q * math.sin(a); hh = r.uniform(.5, 1.35); W.append((np.array([[x, y, -.45], [x + r.normal(0, .04), y + r.normal(0, .04), -.45 + hh * .6], [x + r.normal(0, .14), y + r.normal(0, .14), -.45 + hh]]), np.array([.008, .006, .002])))
    pipes(s, W, s.plain("reed", "#6f7443", .8), "back", 4, "reeds"); [s.put("namaqualand_boulder_02", x, y, float(ground(x, y)) - .12, rz=a, s=c, layer="mid") for x, y, a, c in ((-12.4, .5, 20, .62), (-10.6, -3.6, 130, .4), (-14.6, 1.9, 70, .5))]
    # the camp
    camp_fire(s, 0, 0, 0.0, power=620); tent(s, -3.05, 3.0, 24, "#4c5a38", glow=("tent", 60)); tent(s, 2.75, 3.7, -20, "#8f4a2c", seed=3)
    lw = s.pbr("bark_brown_02", .8, "#a08d78", key="logseat", bump=.8)
    for x, y, a, L in ((0, 1.75, 4, 1.7), (-1.72, .15, 96, 1.4), (1.72, .25, 82, 1.4)):
        d = np.array([math.cos(rad(a)), math.sin(rad(a))]); q = np.linspace(-L / 2, L / 2, 9); pipes(s, [(np.stack([x + d[0] * q, y + d[1] * q, np.full(9, .19)], -1), .185 + .012 * np.sin(q * 9))], lw, "mid", 18, "seat"); [s.mesh("cut", [(x + d[0] * e * L / 2 - d[1] * .187 * math.cos(c), y + d[1] * e * L / 2 + d[0] * .187 * math.cos(c), .19 + .187 * math.sin(c)) for c in np.linspace(0, 6.283, 25)[:-1]], [tuple(range(24))], s.pbr("rough_wood", .5, "#b98f5e", key="cut"), "mid") for e in (-1, 1)]
    pot = s.plain("tin", "#4b4d50", .35, .8); pipes(s, [(np.array([(.62, -.12, .0), (.30, -.05, .78), (0, 0, .92)]), np.full(3, .013)), (np.array([(-.60, .05, 0), (-.3, .02, .78), (0, 0, .92)]), np.full(3, .013)), (np.array([(0, .62, 0), (0, .3, .78), (0, 0, .92)]), np.full(3, .013)), (np.array([(0, 0, .92), (0, 0, .62)]), np.full(2, .004))], pot, "mid", 8, "tripod"); s.put("brass_pot_01", 0, 0, .42, h=.20, layer="mid")
    s.put("plastic_crate_01", -2.55, -1.25, 0, rz=32, layer="mid", h=.28); s.put("plastic_jerrycan", 2.75, -.95, 0, rz=-30, layer="mid", h=.34); s.put("folding_wooden_stool", -1.25, -1.35, 0, rz=20, layer="mid", h=.40); s.put("tea_set_01", -.86, .92, .0, rz=30, s=.5, layer="mid")
    for x, y, a, c in ((-1.85, 2.35, 10, "#24405e"), (1.55, 2.5, -40, "#5e2b24"), (3.6, 2.2, 60, "#3a3d2a")):     # rucksacks
        m = s.pbr("cotton_jersey", .4, c, key="bag" + c); s.pillow(x, y, 0, .36, .30, .56, rz=a, mat=m, layer="mid"); s.pillow(x + .02, y - .15, .05, .26, .14, .26, rz=a, mat=m, layer="mid"); s.pillow(x, y, .50, .44, .20, .17, rz=a, mat=s.pbr("cotton_jersey", .4, "#9a8a6a", key="roll"), layer="mid")
    pipes(s, [(np.array([(-4.6, 1.0, 1.75), (-2.9, .8, 1.60), (-1.0, .7, 1.72)]) + [-.8, 5.0, .15], np.full(3, .005))], s.plain("rope", "#b9a988", .9), "mid", 5, "line")
    s.world("kloofendal_48d_partly_cloudy_puresky", .75, "sky", turn=40); s.lamp("sun", (0, 0, 0), 4.2, "#ffd9a6", size=.8, kind="SUN", to=(-.62, .42, -.60)); s.lamp("moon", (0, 0, 0), 1.0, "#9dbcff", size=1.2, kind="SUN", to=(.45, -.62, -.62))
