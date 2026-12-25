"""A stone stair that goes down into the cellar of an old building; at its top a door to a corridor (the leaf is a thing of the film: hinge at (-.46, -.10, 0), 0 = closed, it opens towards the corridor). Film k01, scene 3.
Steps: 13 of .26 x .19 m along +y from y = 0; the cellar floor lies at z = -2.47. Light: hall (corridor), bulb (a weak bulb below), cold (a small barred window), torch (as from the hand of a man at the top)."""
from kit_k04 import *

EXPOSURE, FLOOR, CENTRE, RADIUS = 3.4, 0.0, (0.0, 2.6, -.6), 6.0
SHOTS = {
    "down": ((.10, -.82, 1.62), (-.10, 4.1, -1.92), 50, 1.22),
    "up": ((.34, 5.45, -1.98), (-.03, .2, .30), 42, 1.22),
}
PROBES = [(0, -.7), (0, -1.5), (0, .3, -.1), (0, 1.1, -.8), (0, 2.2, -1.6), (0, 3.6, -2.4), (-.6, 5, -2.4)]
LOW, N, RISE, RUN = -2.47, 13, .19, .26


def step(i):
    """(y of the middle, z) of the i-th step (0 = the first one below the corridor)."""
    return i * RUN + RUN / 2, -RISE * (i + 1)


def build(s):
    r = np.random.default_rng(3); brick = s.pbr("brick_wall_10", 1.7, "#a99a90", key="cbrick", bump=.9); pl = s.pbr("medieval_wall_01", 2.2, "#a5a79c", key="cplaster", bump=.8); st = s.pbr("rough_concrete", 1.6, "#a7a298", key="cstep", rough=.45); fl = s.pbr("concrete_floor_painted", 2.2, "#7d7a74", key="cfloor", rough=.22)
    for i in range(N):                                                                                      # worn steps, each a little askew
        y, z = i * RUN, -RISE * (i + 1); o = s.box(-.66, y, z - .5, .66, y + RUN + .02, z, st, bevel=.014); o.rotation_euler = (0, rad(r.uniform(-.35, .35)), 0)
        s.box(-.66, y - .012, z - .035 + RISE, .66, y + .015, z + RISE, s.plain("nosing", "#6b655c", .5), bevel=.006)
    W = lambda x, y0, y1, z0, z1, m, t=.2: s.box(min(x, x + t), y0, z0, max(x, x + t), y1, z1, m)   # noqa: E731
    W(.66, 0, 7.6, LOW - .3, 2.4, brick); W(-.66, 0, 2.55, LOW - .3, 2.4, pl, -.2); s.box(-2.9, 2.35, LOW - .3, -.66, 2.55, .2, brick); W(-2.9, 2.4, 7.6, LOW - .3, .2, brick, -.2); s.box(-3.1, 7.6, LOW - .3, .9, 7.8, .2, brick); s.box(-3.1, 2.4, LOW - .1, .9, 7.8, LOW, fl)
    ce = s.pbr("concrete_wall_006", 1.8, "#77736c", key="cceil"); s.mesh("slope", [(-.7, .55, 2.35), (.7, .55, 2.35), (.7, 3.05, .02), (-.7, 3.05, .02)], [(0, 1, 2, 3)], ce); s.box(-.9, -.1, 2.35, .9, .6, 2.45, ce); s.box(-3.1, 2.5, .0, .9, 7.8, .12, ce); s.mesh("dado", [(.655, -.02, .02), (.655, 3.38, LOW + .02), (.655, 3.38, LOW + 1.02), (.655, -.02, 1.02)], [(0, 1, 2, 3)], s.plain("oil", "#4a5f58", .35)); s.mesh("dado2", [(-.655, -.02, .02), (-.655, 2.55, -1.86), (-.655, 2.55, -.86), (-.655, -.02, 1.02)], [(3, 2, 1, 0)], s._mats["oil"])
    # the corridor above and the door hole
    co = s.pbr("painted_plaster_wall", 2.2, "#b8ad94", key="corr"); s.box(-2.2, -2.9, -.1, 2.2, 0, 0, s.pbr("patterned_terracotta_tiling", 1.6, "#a08a72", key="cofl", rough=.4)); s.wall((-2.2, 0), (2.2, 0), 2.6, co, holes=[(1.74, 2.66, 0, 2.05)], t=.14); s.wall((2.2, -2.9), (-2.2, -2.9), 2.6, co); s.wall((-2.2, -2.9), (-2.2, 0), 2.6, co); s.wall((2.2, 0), (2.2, -2.9), 2.6, co); s.box(-2.3, -3, 2.6, 2.3, .1, 2.7, s.plain("ceil", "#b9b2a4", .9)); doorway(s, 0, .06, .92, 2.05, t=.16, col="#41362c"); s.put("korean_fire_extinguisher_01", -1.05, -2.72, 0, h=.55); s.box(.55, -2.88, 1.25, 1.15, -2.85, 1.75, s.plain("board", "#6a5a44", .8), bevel=.004); [s.box(.60 + .18 * i, -2.89 + .045, 1.32 + .05 * (i % 2), .74 + .18 * i, -2.842, 1.52 + .05 * (i % 2), s.plain("sheet", "#c9c2b0", .8)) for i in range(3)]
    # rail, pipes, cables, damp
    iron = s.plain("crail", "#2a2622", .45, .6); pipes(s, [(np.array([(.60, .05, .88), (.60, 3.40, LOW + 1.0)]), np.full(2, .019))] + [(np.array([(.65, y, z + .80), (.60, y, z + .88)]), np.full(2, .008)) for y, z in ((.3, -.23), (1.7, -1.24), (3.0, -2.19))], iron, "back", 10); cu = s.plain("cpipe", "#6b4a34", .45, .5)
    pipes(s, [(np.array([(-.60, .02, 1.95), (-.60, 1.2, 1.55), (-.60, 2.62, -.02 - .12), (-.75, 3.2, -.14), (-2.8, 3.2, -.14)]), np.full(5, .034)), (np.array([(-.60, .02, 1.80), (-.60, 1.2, 1.40), (-.60, 2.62, -.30), (-.60, 7.5, -.30)]), np.full(4, .022)), (np.array([(.60, 3.4, -.15), (.60, 7.5, -.15)]), np.full(2, .055)), (np.array([(.52, 5.9, -.15), (.52, 5.9, LOW)]), np.full(2, .045))], cu, "back", 12); [lathe(s, [(.045, 0), (.052, .01), (.052, .05), (.045, .06)], (.52, 5.9, z), iron, "back", 16) for z in (-1.0, -1.9)]
    # what stands below
    s.put("wine_barrel_01", -1.25, 6.9, LOW, h=.85); s.put("wine_barrel_01", -2.15, 6.95, LOW, rz=40, h=.85); s.put("wooden_crate_01", -.35, 7.15, LOW, rz=12, h=.45); s.put("wooden_crate_02", -.32, 7.10, LOW + .45, rz=-14, h=.34); s.put("steel_frame_shelves_01", -2.55, 5.0, LOW, rz=90, h=1.75); s.put("cardboard_box_01", -2.0, 3.3, LOW, rz=20, h=.42); s.put("metal_jerrycan_green", .35, 6.6, LOW, rz=80, h=.42); s.put("wooden_ladder", -.55, 7.45, LOW, tilt=(-12, 0), h=2.0) if False else None; s.put("plastic_broom", .48, 4.3, LOW, rz=-80, tilt=(0, 9), h=1.35); s.put("wooden_bucket_02", -.40, 4.6, LOW, h=.30); s.put("tool_cart", -2.3, 4.1, LOW, rz=80, h=.85) if False else None; s.put("can_rusted", -.05, 5.95, LOW, rz=50, tilt=(90, 0), h=.12)
    lathe(s, [(0, .004), (.55, .003), (.62, 0)], (-.55, 5.0, LOW), s.plain("puddle", "#1a201e", .03), "back", 30, sx=1.3, sy=.8, rz=20)
    # light
    o = lathe(s, [(0, 0), (.022, .010), (.030, .034), (.020, .06), (.013, .085)], (-.9, 4.6, -.72), None, "back", 18); s.glow(o, "bulb", "#ffdca0", 22); pipes(s, [(np.array([(-.9, 4.6, .0), (-.9, 4.6, -.63)]), np.full(2, .005))], s.plain("cable", "#151413", .6), "back", 6); s.lamp("bulb", (-.9, 4.6, -.75), 26, "#ffc987", size=.03)
    o = s.box(-2.899, 5.65, -.62, -2.885, 6.25, -.28, None); s.glow(o, "cold", "#a9c8e8", 3); [s.box(-2.885, y - .008, -.62, -2.868, y + .008, -.28, iron) for y in (5.8, 5.95, 6.1)]; s.lamp("cold", (-2.8, 5.95, -.45), 26, "#9cc4ea", size=(.55, .3), kind="AREA", to=(-.4, 4.3, LOW))
    s.lamp("hall", (0, -1.75, 2.35), 70, "#ffcf94", size=.12); s.lamp("torch", (.16, -.35, 1.22), 240, "#e8f0ff", size=.03, kind="SPOT", to=(-.02, 3.7, -2.2), angle=42, blend=.55)
