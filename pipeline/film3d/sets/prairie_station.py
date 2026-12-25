"""A small wooden railway station in the American plains about 1905: a platform of boards, a depot with a deep roof, oil lamps, a bench, a clock, a luggage cart; to the west a passenger coach stands at the platform, to the east the track runs out empty into the fields. Night, dusk, day (film k06).
Light groups: sky, moon, sun, lamps (under the roof), inside (the windows of the depot), train (the windows of the coach)."""
from kit_k06 import *

EXPOSURE, FLOOR, CENTRE, RADIUS = 1.9, 0.0, (0.0, 2.0, 1.5), 15.0
SHOTS = {
    "east": ((-2.3, .95, 1.58), (9.0, 1.65, 1.50), 42, 1.22),
    "train": ((3.55, 1.75, 1.60), (-7.5, .15, 1.74), 40, 1.22),
    "bench": ((-.30, .55, 1.32), (2.35, 3.75, 1.02), 40, 1.24),
}
PROBES = [(x, y) for x in (-9, -5, -2, .5, 3, 6, 10) for y in (.7, 2.6)] + [(2.3, 3.3, .95), (-6, -2.6)]
Z = -.95                                                           # the rails


def build(s):
    r = np.random.default_rng(4); g = lambda x, y: Z - .22 + .10 * np.sin(np.asarray(x) * .13 + 1) * np.sin(np.asarray(y) * .11) + 1.6 * np.clip((np.abs(np.asarray(y) - 2) - 45) / 60, 0, 1)   # noqa: E731
    field(s, g, -90, 130, -80, 90, s.pbr("dry_ground_rocks", 3.4, "#8f8468", key="meadow", bump=.5), 1.0); track(s, -60, 110, -1.75, Z); pl = s.pbr("weathered_planks", 1.3, "#8f8374", key="platf", bump=.55); plank_floor(s, -15, 0, 15, 3.95, 0, pl, axis="y", w=.17, seed=5); dk = s.pbr("weathered_brown_planks", 1.4, "#6a584a", key="platb"); s.box(-15, .02, -1.2, 15, .10, -.04, dk); s.box(15 - .1, 0, -1.2, 15, 3.95, -.04, dk); [s.box(x - .1, -.02, -1.2, x + .1, .02, -.03, dk) for x in np.arange(-15, 15.1, 1.5)]
    # the depot
    mat, tr = s.pbr("wood_planks", 1.4, "#8b7a55", key="dep", bump=.3, gain=1.35), s.pbr("wood_planks", 1.2, "#4d2f24", key="deptr", rough=.5); x0, y0, x1, y1, H = -5.4, 3.95, 6.6, 8.6, 3.3; W = ((x1, y0), (x0, y0)); at = lambda xc, w: x1 - xc - w / 2   # noqa: E731
    boards(s, *W, H, mat, layer="house"); s.box(x0, y0 + .15, 0, x1, y1, H, mat, "house"); s.box(x0 - .02, y0 - .05, 0, x1 + .02, y0 + .0, .22, tr, "house", .01); [slab(s, (.15, .15, H), (x, y0, 0), 0, tr, "house", .01) for x in (x0, x1)]; s.box(x0, y0 - .045, 2.52, x1, y0 + .01, 2.66, tr, "house", .008)
    for xc, gr in ((-4.1, None), (-2.3, "inside"), (4.3, "inside"), (5.7, None)):
        sash(s, *W, at(xc, .95), .85, .95, 1.5, gr, "#ffc27a", 1.8, trim="#7a4a38", layer="house", seed=int(xc * 7) % 50)
    for xc in (-.75,):
        panel_door(s, xc - .5, y0 - .06, 0, 1.0, 2.15, 0, "#5a3526", "house", ("inside", "#ffc27a", 1.5)); [slab(s, (.13, .08, 2.27), (xc + d, y0 - .05, 0), 0, tr, "house", .006) for d in (-.57, .57)]; slab(s, (1.36, .09, .16), (xc, y0 - .05, 2.2), 0, tr, "house", .006)
    # deep roof on brackets
    e = y0 - 2.15; shingles(s, (x0 - 1.0, e, 2.95), (x1 - x0 + 2.0, 0, 0), (0, y1 - y0 + 1.0, 2.35) if False else (0, 4.4, 2.2), layer="roof", seed=6); s.box(x0 - 1.0, e - .03, 2.80, x1 + 1.0, e + .03, 2.98, tr, "roof", .01); v = np.array([0, 2.3, 1.12]); P = [(x0 - .98, e + .02, 2.90), (x1 + .98, e + .02, 2.90), (x1 + .98, e + 2.2, 3.98), (x0 - .98, e + 2.2, 3.98)]; s.mesh("soffit", P, [(3, 2, 1, 0)], s.pbr("wood_planks", 1.0, "#6d5f49", key="soff"), "roof")
    for x in np.linspace(x0 + .1, x1 - .1, 6):
        a = np.linspace(0, np.pi / 2, 9); pipes(s, [(np.stack([np.full(9, x), y0 - .05 - 1.55 * (1 - np.cos(a)), 1.75 + 1.25 * np.sin(a)], -1), np.full(9, .045)), (np.array([(x, y0 - .02, 3.0), (x, e + .1, 2.98)]), np.full(2, .06)), (np.array([(x, y0 - .04, 1.3), (x, y0 - .04, 3.1)]), np.full(2, .06))], tr, "roof", 6, "bracket")
    # lamps under the roof, a clock, a blank board (the film may write on it), bench, cart, barrels
    for x in (-3.4, 1.35, 6.9):
        hung_lamp(s, x, y0 - 1.05, 2.18, "lamps", 75, "roof", 3.4)
    clock(s, .62, y0 - .04, 2.05, .19, 0, "house", 8, 20); s.box(1.35, y0 - .06, 1.98, 3.35, y0 - .025, 2.40, tr, "house", .008); q = [(1.40, y0 - .066, 2.02), (3.30, y0 - .066, 2.02), (3.30, y0 - .066, 2.36), (1.40, y0 - .066, 2.36)]; s.mesh("board", q, [(0, 1, 2, 3)], s.plain("cream", "#cfc4a4", .7), "house"); s.screens["board"] = [[a, b - .004, c] for a, b, c in q]
    w = s.pbr("rough_wood", 1.0, "#5b412c", key="benchw", rough=.5); [s.box(1.35, 3.12 + .13 * i, .43, 3.35, 3.23 + .13 * i, .465, w, "mid", .008) for i in range(4)]; [s.box(1.35, 3.70 + .02 * i, .60 + .14 * i, 3.35, 3.73 + .02 * i, .71 + .14 * i, w, "mid", .008) for i in range(3)]; [s.box(x - .04, 3.12, 0, x + .04, 3.70, .43, w, "mid", .01) for x in (1.5, 3.2)]; [slab(s, (.06, .05, 1.02), (x, 3.72, 0), 0, w, "mid", .008, tilt=(-3, 0)) for x in (1.5, 3.2)]
    ir = s.plain("ironh", "#1d1d1f", .45, .6); s.box(-9.4, 2.3, .42, -7.4, 3.4, .49, w, "mid", .008); W = []
    for x in (-9.0, -7.8):
        for y in (2.25, 3.45):
            a = np.linspace(0, 2 * np.pi, 25); W.append((np.stack([x + .26 * np.cos(a), np.full(25, y), .27 + .26 * np.sin(a)], -1), np.full(25, .02))); W += [(np.array([(x, y, .27), (x + .26 * math.cos(t), y, .27 + .26 * math.sin(t))]), np.full(2, .012)) for t in np.arange(6) * np.pi / 3]
    W.append((np.array([(-7.4, 2.5, .45), (-6.9, 2.6, .95), (-6.9, 3.1, .95), (-7.4, 3.2, .45)]), np.full(4, .016))); pipes(s, W, ir, "mid", 8, "cart"); suitcase(s, -8.9, 2.8, .49, 82, .8, .5, .26, "#3e4438", "mid", seed=3); suitcase(s, -8.4, 2.9, .49, 95, .62, .4, .2, "#6b4a2f", "mid", seed=4); s.put("wooden_crate_01", 7.6, 3.45, 0, rz=8, h=.5, layer="mid"); s.put("wooden_barrels_01", 8.8, 3.3, 0, h=.95, layer="mid"); s.put("vintage_suitcase", 7.6, 3.4, .5, rz=20, h=.42, layer="mid") if False else None
    # the coach (west), a signal post and telegraph poles (east), trees far away
    coach(s, -19.0, -4.2, -1.75, Z + .14); coach(s, -34.5, -20.6, -1.75, Z + .14, col="#3d3a26"); o = lathe(s, [(.001, 0), (.05, .0), (.055, .10), (.001, .11)], (-3.62, -.95, 1.05), None, "train", 14); s.glow(o, "train", "#ff4a2a", 20)
    pw = s.pbr("weathered_brown_planks", 1.0, "#5d5148", key="pole"); P = [(x, -5.4 - .2 * math.sin(x)) for x in np.arange(-32, 100, 14)]; wires = []
    for x, y in P:
        lathe(s, [(.13, 0), (.09, 7.2), (.001, 7.25)], (x, y, Z - .2), pw, "back", 10); s.box(x - .05, y - .95, Z + 6.2, x + .05, y + .95, Z + 6.32, pw); s.box(x - .05, y - .75, Z + 5.6, x + .05, y + .75, Z + 5.72, pw)
    for d, z in ((-.85, 6.36), (-.35, 6.36), (.35, 6.36), (.85, 6.36), (-.6, 5.76), (.6, 5.76)):
        for (xa, ya), (xb, yb) in zip(P[:-1], P[1:]):
            t = np.linspace(0, 1, 9); wires.append((np.stack([xa + (xb - xa) * t, ya + (yb - ya) * t + d, Z + z - .35 * np.sin(np.pi * t)], -1), np.full(9, .008)))
    pipes(s, wires, ir, "back", 4, "wire"); lathe(s, [(.12, 0), (.08, 5.4), (.001, 5.45)], (19, 1.2, Z - .2), pw, "back", 10); s.box(18.95, .2, Z + 4.6, 19.05, 1.25, Z + 4.85, s.plain("arm", "#a33a2a", .6)); o = lathe(s, [(.001, 0), (.09, .02), (.09, .16), (.001, .18)], (18.9, 1.42, Z + 4.6), None, "back", 14); s.glow(o, "lamps", "#ff5a3a", 26)
    T = bare_trees(s, 4, 51); wood(s, spots(5, 60, (-70, 26, 110, 60), 3.4), T, g, "back", 5, (.9, 1.5)); wood(s, spots(6, 46, (-40, -50, 100, -16), 4.0), T, g, "back", 6, (.8, 1.4)); wood(s, [(12.6, 9.0), (18.0, 7.2), (-12, 9.5)], T, g, "house", 8, (.8, 1.0)); tufts(s, spots(7, 420, (-14, -12, 40, -4.4), .45), g, "back", 3, (.12, .45), 30, .2, ("#8d7d54", "#6a6440")); tufts(s, spots(8, 300, (15.3, -.0, 44, 14), .5), g, "back", 4, (.12, .45), 30, .2, ("#8d7d54", "#6a6440"))
    s.world("kloofendal_overcast_puresky", .55, "sky"); s.lamp("moon", (0, 0, 0), 2.0, "#9dbcff", size=1.0, kind="SUN", to=(-.62, .55, -.55)); s.lamp("sun", (0, 0, 0), 3.0, "#ffbe86", size=.9, kind="SUN", to=(-.80, .50, -.33)); s.lamp("inside", (-2.3, 3.4, 1.6), 8, "#ffb469", size=.6); s.lamp("train", (-8, .3, 1.9), 60, "#ffbe7a", size=(6, .8), kind="AREA", to=(-8, 3, .2)); s.lamp("train", (-13.5, .3, 1.9), 60, "#ffbe7a", size=(6, .8), kind="AREA", to=(-13.5, 3, .2))
