"""The bare staircase of a block of flats at night: one flight up to a landing with a flat's door and a window, a weak lamp (film k04). The upper landing lies at z = 1.9."""
from kit_k04 import *
from kit_k04 import _rot

EXPOSURE, FLOOR, CENTRE, RADIUS = 3.6, 0.0, (0.0, 2.0, 1.8), 6.0
SHOTS = {
    "up": ((.62, -3.1, 1.45), (-.15, 3.6, 2.35), 44, 1.22),
    "door": ((-.95, 2.75, 3.35), (.55, 5.7, 2.95), 42, 1.22),
    "flat": ((-1.05, 4.40, 3.42), (3.0, 4.66, 3.00), 44, 1.22),
}
UP = 1.9
PROBES = [(x, y) for x in (-.7, .6) for y in (-2.2, -.6)] + [(-.4, 1.0, 1.7), (-.4, 2.2, 2.5)] + [(x, y, UP + 1.2) for x in (-.8, .3, 1.1) for y in (3.4, 4.3, 5.2)] + [(x, y, UP + 1.2) for x in (2.2, 3.1) for y in (4.2, 5.0)]


def build(s):
    s.layers.setdefault("out", [])
    wall = s.pbr("concrete_wall_006", 2.6, "#a7a596", key="stairw"); low = s.plain("oilpaint", "#4f6a63", .35); m = s.pbr("terrazzo_tiles", 1.4, "#9c968a", key="stairm", rough=.35); s.box(-1.5, -4.2, -.1, 1.5, 2.95, 0, m); s.box(.35, 2.88, 0, 1.5, 2.98, UP - .15, wall); s.wall((1.5, 6.3), (-1.5, 6.3), 5.0, wall, holes=[(.35, 1.35, UP + .95, UP + 2.15)]); s.wall((-1.5, 6.3), (-1.5, -4.2), 5.0, wall); s.wall((1.5, -4.2), (1.5, 6.3), 5.0, wall, holes=[(8.35, 9.25, UP, UP + 2.05)]); s.wall((-1.5, -4.2), (1.5, -4.2), 5.0, wall); s.box(-1.6, -4.3, 5.0, 1.6, 6.4, 5.1, s.plain("ceil", "#a8a69c", .9))
    n = 11; [s.box(-1.5, i * .26, 0, .35, (i + 1) * .26 + (3.6 if i == n - 1 else 0), UP / n * (i + 1), m, bevel=.008) for i in range(n)]; s.box(.35, 2.86, UP - .2, 1.5, 6.3, UP, m, bevel=.004)
    P = [(-1.496, -4.2), (-1.496, 0), (-1.496, 2.86), (-1.496, 6.3)]; [s.mesh("dado", [(P[i][0], P[i][1], a), (P[i + 1][0], P[i + 1][1], b), (P[i + 1][0], P[i + 1][1], b + 1.25), (P[i][0], P[i][1], a + 1.25)], [(0, 1, 2, 3)], low) for i, (a, b) in enumerate(((0, 0), (0, UP), (UP, UP)))]; s.mesh("dado", [(1.496, 2.86, UP), (1.496, 4.10, UP), (1.496, 4.10, UP + 1.25), (1.496, 2.86, UP + 1.25)], [(3, 2, 1, 0)], low); s.mesh("dado", [(1.496, 5.10, UP), (1.496, 6.3, UP), (1.496, 6.3, UP + 1.25), (1.496, 5.10, UP + 1.25)], [(3, 2, 1, 0)], low); s.mesh("dado", [(1.496, -4.2, 0), (1.496, 2.86, 0), (1.496, 2.86, 1.25), (1.496, -4.2, 1.25)], [(3, 2, 1, 0)], low)
    iron = s.plain("rail", "#1c1b1d", .4, .6); h = UP / n; pipes(s, [(np.array([(.32, i * .26 + .13, h * (i + 1)), (.32, i * .26 + .13, h * (i + 1) + .92)]), np.full(2, .009)) for i in range(n)] + [(np.array([(.32, .0, h * .5 + .92), (.32, n * .26, UP + .95)]), np.full(2, .022))] + [(np.array([(x, 2.90, UP), (x, 2.90, UP + .95)]), np.full(2, .009)) for x in np.arange(.45, 1.5, .13)] + [(np.array([(.32, 2.90, UP + .95), (1.5, 2.90, UP + .95)]), np.full(2, .022))], iron, "rail", 8, "rail")
    window(s, .15, 1.15, UP + .95, UP + 2.15, 6.3, frame="#6f726c", bars=1); doorway(s, 1.56, 4.60, .90, UP + 2.05, axis="y", t=.16, col="#4a3626"); s.box(1.5, 4.12, UP - .02, 2.4, 5.08, UP, m)
    # the friend's flat behind the door, on its own layer: a bare room, a tall window open on the night
    n0 = len(s.layers["back"]); s.box(1.62, 3.4, UP - .1, 4.0, 5.9, UP, s.pbr("patterned_terracotta_tiling", 1.8, "#a98a72", key="flatfl")); fw = s.plain("flatw", "#a89a80", .9); s.box(3.9, 3.4, UP, 4.0, 4.05, UP + 2.6, fw); s.box(3.9, 5.25, UP, 4.0, 5.9, UP + 2.6, fw); s.box(3.9, 4.05, UP, 4.0, 5.25, UP + .30, fw); s.box(3.9, 4.05, UP + 2.25, 4.0, 5.25, UP + 2.6, fw)
    window(s, 4.05, 5.25, UP + .30, UP + 2.25, 3.9, frame="#6f726c", bars=1, axis="y"); s.box(1.64, 5.8, UP, 4.0, 5.9, UP + 2.6, fw); s.box(1.64, 3.4, UP, 4.0, 3.5, UP + 2.6, fw); s.box(1.64, 3.4, UP + 2.6, 4.0, 5.9, UP + 2.7, fw)
    s.layers["out"] += s.layers["back"][n0:]; del s.layers["back"][n0:]
    s.put("utility_box_01", -1.38, 1.7, 2.6, rz=90, h=.55); pipes(s, [(np.array([(-1.44, -4.0, 3.4), (-1.44, 1.7, 3.4), (-1.44, 1.7, 3.1)]), np.full(3, .012)), (np.array([(1.44, -4.0, 4.6), (1.44, 6.2, 4.6)]), np.full(2, .03))], s.plain("cable", "#2a2a28", .6)); s.put("potted_plant_04", 1.15, 5.95, UP, h=.7); s.put("cardboard_box_01", -1.15, -3.6, 0, rz=12); s.cloth(.72, 4.28, 1.42, 4.92, UP + .012, s.pbr("hessian_230", .5, "#6d5a42", key="mat"), drop=0, wave=.004, thick=.01); s.put("industrial_wall_sconce", -1.42, 4.3, UP + 1.75, rz=90, h=.3)
    s.lamp("hall", (-1.18, 4.3, UP + 1.95), 30, "#ffcf94", size=.07); s.lamp("hall", (.4, -2.4, 4.6), 60, "#ffcf94", size=.10); s.lamp("flat", (2.9, 4.7, UP + 2.2), 46, "#ffc07a", size=.12); s.world("#16243c", 1.0, "moon"); s.lamp("moon", (2.6, 11.5, 7.6), 1100, "#8fb2ff", size=.3, kind="SPOT", to=(-.2, 4.3, UP + .3), angle=26); s.lamp("moon", (7.6, 5.6, UP + 4.4), 900, "#8fb2ff", size=.25, kind="SPOT", to=(2.5, 4.6, UP + .4), angle=30)
