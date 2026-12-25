"""The small fishing port of an old Moroccan town: a stone quay, blue boats, nets, a rampart, the open sea. Evening, night (film k04)."""
from kit_k04 import *
from kit_k04 import _rot

EXPOSURE, FLOOR, CENTRE, RADIUS = 1.5, 0.0, (0.0, 1.0, .8), 9.0
SHOTS = {
    "quay": ((-2.1, -7.6, 1.6), (.9, 6.0, .95), 42, 1.22),
    "edge": ((-1.15, -2.2, 1.35), (2.7, 1.6, .55), 40, 1.22),
    "sea": ((5.6, 5.8, .95), (1.2, -.4, .72), 38, 1.22),
}
PROBES = [(x, y) for x in (-2.6, -.9, .9, 1.6) for y in (-5.5, -3, -.6, 1.6, 4.5)] + [(2.4, 1.2, .2)]
SEA = -1.45


def build(s):
    r = np.random.default_rng(8); stone = s.pbr("rough_concrete", 1.8, "#a39783", key="quaytop", bump=.8, rough=.55); face = s.pbr("medieval_wall_01", 2.2, "#8f826c", key="quayface", bump=1.0)
    s.box(-7, -16, -4, 2.0, 30, -.30, face)
    for y in np.arange(-15, 30, 1.45):                              # big cut stones along the edge, paving behind
        s.box(1.25, y + .008, -.30, 2.05, y + 1.44, .015 + r.uniform(-.006, .006), s.pbr("rock_face_03", 1.4, "#b3a68f", key="edgestone", bump=.6), "back", .025)
    s.box(-7, -16, -.30, 1.25, 30, 0, s.pbr("cobblestone_floor_08", 2.6, "#948a7a", key="quaypave", bump=.9, rough=.45))
    # the sea: small waves
    X, Y = np.meshgrid(np.arange(2.0, 34, .16), np.arange(-16, 40, .16), indexing="ij"); Z = SEA + sum(a * np.sin((X * math.cos(d) + Y * math.sin(d)) * k + p) for a, k, d, p in ((.045, 1.1, .5, 0), (.030, 2.1, 1.3, 1), (.022, 3.4, -.4, 2), (.014, 5.6, .9, 3), (.010, 8.3, 2.0, 4), (.006, 12.5, .2, 5))); n, k = X.shape; i = np.arange(n - 1)[:, None] * k + np.arange(k - 1); w = s.plain("water", "#0f2a33", .07); s.add(fast("sea", np.stack([X, Y, Z], -1).reshape(-1, 3), np.stack([i, i + k, i + k + 1, i + 1], -1).reshape(-1, 4), w, True), "back"); s.box(34, -400, SEA - 1, 900, 900, SEA, s.plain("water2", "#143038", .22)); s.box(2, 40, SEA - 1, 34, 900, SEA, s._mats["water2"]); s.box(2, -400, SEA - 1, 34, -16, SEA, s._mats["water2"])
    for x0, x1, y0, y1 in ((2.0, 130, -140, -16), (34, 130, -16, 130)):   # farther out: the same waves, coarser
        X, Y = np.meshgrid(np.arange(x0, x1 + .4, .42), np.arange(y0, y1 + .4, .42), indexing="ij"); Z = SEA + .03 + sum(a * np.sin((X * math.cos(d) + Y * math.sin(d)) * k + p) for a, k, d, p in ((.045, 1.1, .5, 0), (.030, 2.1, 1.3, 1), (.022, 3.4, -.4, 2))); n, k = X.shape; i = np.arange(n - 1)[:, None] * k + np.arange(k - 1); s.add(fast("sea2", np.stack([X, Y, Z], -1).reshape(-1, 3), np.stack([i, i + k, i + k + 1, i + 1], -1).reshape(-1, 4), w, True), "back")
    # boats: moored along the quay, one on the stones
    for x, y, rz, c, sd in ((3.15, -4.6, 88, ("#1f5fa8", "#e8e4d8", "#b23a2a"), 1), (3.35, 3.9, 93, ("#2a77b8", "#e8e4d8", "#d9a53a"), 2), (3.3, 9.6, 86, ("#1f5fa8", "#d9d4c4", "#3f7d4a"), 3), (5.6, 7.6, 70, ("#235d97", "#e8e4d8", "#b23a2a"), 4), (5.9, 13.2, 100, ("#2a77b8", "#e8e4d8", "#b23a2a"), 5), (9.5, 1.5, 60, ("#1f5fa8", "#e8e4d8", "#d9a53a"), 6)):
        boat(s, x, y, SEA - .22, rz, cols=c, layer="boats" if y < 5 and x < 4 else "back", seed=sd, L=4.8 + .4 * (sd % 3)); 
    boat(s, -2.95, 3.2, .06, 80, cols=("#1f5fa8", "#e8e4d8", "#b23a2a"), layer="ashore", tilt=(13, 0), seed=8, L=4.9); wd = s.pbr("rough_wood", .9, "#8a6c4a", key="prop"); [slab(s, (.9, .16, .14), (-2.95, y, 0), 5, wd, "ashore", .01) for y in (1.9, 4.4)]; [pipes(s, [(np.array([(-2.95 + g * .95, y, 0), (-2.95 + g * .62, y, .62)]), np.full(2, .035))], wd, "ashore", 8) for g in (-1, 1) for y in (2.3, 4.0)]
    net = lambda c: s.pbr("wool_boucle", .35, c, key="net" + c, bump=1.0, rough=.9)   # noqa: E731
    heap(s, .35, 4.7, 0, 1.7, 1.2, .42, net("#4a6a52"), "back", 3); heap(s, -.6, -4.0, 0, 1.2, 1.0, .34, net("#7a4a34"), "back", 5); heap(s, -1.0, 7.5, 0, 2.2, 1.5, .55, net("#4a6a52"), "back", 6); o = [lathe(s, [(.001, -.055), (.05, -.035), (.06, 0), (.05, .035), (.001, .055)], (.35 + .75 * math.cos(a) + r.normal(0, .06), 4.7 + .55 * math.sin(a), .10 + .22 * r.random()), s.plain("float", "#c8652a", .5), "back", 14) for a in np.linspace(.4, 5.6, 9)]
    for y in (-2.2, 2.0, 6.6):                                      # mooring stones and ropes to the boats
        lathe(s, [(.17, 0), (.15, .05), (.13, .30), (.19, .36), (.19, .43), (.10, .47), (.001, .48)], (1.62, y, .01), s.plain("bollard", "#2a2624", .5, .3), "back", 24)
    for a, b in (((1.62, -2.2, .33), (3.05, -2.4, -.55)), ((1.62, 2.0, .33), (3.25, 1.7, -.5)), ((1.62, 6.6, .33), (3.3, 6.2, -.55)), ((1.62, 6.6, .30), (3.3, 7.3, -.5))):
        q = np.linspace(0, 1, 10); p = np.array(a) + (np.array(b) - np.array(a)) * q[:, None]; p[:, 2] -= .30 * np.sin(q * np.pi); pipes(s, [(p, np.full(10, .014))], s.pbr("hessian_230", .2, "#b59a6c", key="rope"), "back", 7, "rope")
    s.put("wooden_barrels_01", -4.3, -1.4, 0, rz=20, h=.95); s.put("wooden_crate_02", -1.6, -1.35, 0, rz=16, h=.46); [s.put("plastic_crate_01", -2.0 + .04 * i, 6.0, .30 * i, rz=6 * i, h=.30) for i in range(3)]; s.put("wooden_crate_02", -2.7, -3.4, 0, rz=-20, h=.46); s.put("plastic_jerrycan", -.95, -1.55, 0, rz=40, h=.42); s.put("lifebuoy", -4.92, .6, 1.25, rz=90, h=.7)
    # the rampart on the land side, a bastion at the end
    s.box(-8, -16, -1, -5.0, 15, 5.4, s.pbr("medieval_wall_01", 3.2, "#b0a48c", key="rampart", bump=1.0)); [s.box(-5.6, y, 5.4, -5.0, y + .8, 6.0, s._mats["rampart"], "back", .03) for y in np.arange(-15, 15, 1.5)]; [lathe(s, [(4.4, -2), (3.9, 3.4), (3.85, 5.6), (4.05, 5.7), (4.05, 6.3), (.1, 6.3)], (-5.4, 18.5, 0), s._mats["rampart"], "back", 48)]; s.box(-5.06, -4.0, 0, -4.98, -2.8, 2.3, s.pbr("rough_wood", 1.0, "#2f6f96", key="portdoor", gain=1.3), "back", .01)
    # breakwater, small light at its end, town lights
    for i in range(130):
        t = i / 130; x, y = 8 + 26 * t + r.normal(0, .8), 34 - 6 * t + r.normal(0, .9); q = s.pillow(x, y, SEA - .5 + .3 * r.random(), r.uniform(1.2, 2.2), r.uniform(1.0, 1.8), r.uniform(1.0, 1.9), rz=r.uniform(0, 180), mat=s.pbr("rock_face_03", 1.6, "#6d675d", key="bwater", bump=.8), layer="back")
    lathe(s, [(.7, -1), (.55, 3.2), (.75, 3.3), (.75, 3.5), (.4, 3.5), (.4, 4.3), (.05, 4.8)], (33.5, 28.5, SEA + 1), s.plain("beacon", "#c9c0ae", .6), "back", 24); o = lathe(s, [(.42, 3.55), (.42, 4.25)], (33.5, 28.5, SEA + 1), None, "back", 20); s.glow(o, "beacon", "#9dffb0", 30); [s.glow(s.box(x, 60 + r.uniform(0, 20), z, x + .5, 60 + 20.5, z + .5, None), "lamp", "#ffbe78", 16) for x, z in [(r.uniform(-30, -9), r.uniform(1, 7)) for _ in range(26)]]
    pipes(s, [(np.array([(-4.1, 1.0, 0), (-4.1, 1.0, 4.2), (-3.9, 1.0, 4.5), (-3.3, 1.0, 4.5)]), np.array([.07, .05, .04, .035]))], s.plain("iron", "#201d1b", .6, .4), "back", 10); o = s.box(-3.5, .9, 4.40, -3.1, 1.1, 4.46, None); s.glow(o, "lamp", "#ffb45e", 24); s.lamp("lamp", (-3.3, 1.0, 4.36), 420, "#ffa850", size=.1, kind="SPOT", to=(-2.0, .8, 0), angle=130, blend=.6)
    s.world("qwantani_late_afternoon_puresky", .8, "sky", turn=140); s.lamp("sun", (0, 0, 0), 3.4, "#ff9f5c", size=1.0, kind="SUN", to=(-.86, -.36, -.24)); s.lamp("moon", (0, 0, 0), 1.0, "#9dbcff", size=1.0, kind="SUN", to=(-.62, .35, -.62))
