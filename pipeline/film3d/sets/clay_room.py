"""Inside clay houses: a small smoky room with a seat of cushions, incense and a bench for those who wait; beside it a plain guest room with three beds on mats and a door to the yard (film k04)."""
from kit_k04 import *
from kit_k04 import _rot

EXPOSURE, FLOOR, CENTRE, RADIUS = 3.4, 0.0, (5.0, 1.5, 1.0), 8.5
SHOTS = {
    "seat": ((4.25, .75, 1.30), (1.25, 3.75, .72), 40, 1.22),
    "visitors": ((.95, 3.95, 1.28), (4.15, .35, .72), 42, 1.22),
    "guest": ((10.05, 3.75, 1.45), (7.3, .75, .42), 46, 1.2),
    "door": ((7.0, 3.55, .82), (8.75, -.6, 1.02), 40, 1.22),
}
PROBES = [(x, y) for x in (1.1, 2.4, 3.8) for y in (.9, 2.2, 3.6)] + [(x, y) for x in (6.9, 8.3, 9.7) for y in (.8, 2.0, 3.4)] + [(8.7, -1.2), (8.8, -3.0)]


def beams(s, x0, x1, y0, y1, h, mat, step=.55, layer="back"):
    pipes(s, [(np.stack([np.linspace(x0, x1, 6), np.full(6, y), h + .015 * np.sin(np.arange(6) * 2 + y)], -1), np.full(6, .055 + .008 * math.sin(y * 7))) for y in np.arange(y0 + .3, y1, step)], mat, layer, 12, "beam")


def mat_(s, x0, y0, x1, y1, col, key, layer="back", z=.012, tex="floral_jacquard", size=.8):
    s.cloth(x0, y0, x1, y1, z, s.pbr(tex, size, col, key=key), layer, drop=0, wave=.006, thick=.010)


def build(s):
    clay = lambda c, k: s.pbr("clay_plaster", 2.0, c, key=k, bump=.9)   # noqa: E731
    reed = s.pbr("riet_01", 1.2, "#b89a6c", key="reed"); bw = s.pbr("bark_brown_02", .8, "#8a6f52", key="beamwood"); earth = s.pbr("dirt_floor", 2.2, "#a98862", key="earth", bump=.6)
    # the room of the old man
    s.room(0, 0, 5.0, 4.6, 2.5, wall=clay("#d3bf9e", "clayA"), floor=earth, ceil=reed, holes={"e": [(1.0, 1.55, 1.25, 1.85)], "s": [(.55, 1.45, 0, 1.98)]}, skirting=None); beams(s, 0, 5.0, 0, 4.6, 2.42, bw); doorway(s, 4.0, -.06, .90, 1.98, col="#5a402a"); window(s, 3.05, 3.60, 1.25, 1.85, 5.0, axis="y", frame="#5a402a", glass=False, bars=1)
    mat_(s, .35, 1.9, 2.6, 4.4, "#a4553a", "matA"); mat_(s, 1.9, .9, 3.5, 2.7, "#7f6b46", "matB", z=.020, tex="hessian_230"); s.box(.15, 3.05, .0, 1.75, 4.45, .16, s.pbr("floral_jacquard", .7, "#6d2f27", key="seatA"), "seat", .05); s.cloth(.25, 3.15, 1.6, 4.3, .17, s.pbr("wool_boucle", .5, "#cdbfa3", key="fleece"), "seat", drop=.05, wave=.05, seed=4)
    for x, y, a, c, t in ((.42, 4.28, 20, "#8d4430", 74), (1.0, 4.36, 2, "#c9a25a", 76), (1.52, 4.33, -10, "#4c5a4a", 74), (.25, 3.55, 88, "#7a2b22", 74)):
        s.pillow(x, y, .30, .56, .42, .16, rz=a, mat=s.pbr("quatrefoil_jacquard_fabric", .5, c, key="cuA" + c), layer="seat", tilt=t)
    round_table(s, 2.02, 3.10, .30, .24, "seat", "#6b4529"); lathe(s, [(.02, 0), (.075, .005), (.03, .05), (.035, .07), (.085, .10), (.095, .15), (.085, .155), (.07, .12)], (2.02, 3.10, .24), s.plain("brass", "#9a7430", .3, .9), "seat", 32); e = [slab(s, (.016, .014, .012), (2.02 + .045 * math.cos(i * 2.4) * (i / 14) ** .5, 3.10 + .045 * math.sin(i * 2.4) * (i / 14) ** .5, .365), i * 31, None, "seat") for i in range(15)]; s.glow(e, "ember", "#ff5a1c", 14); s.lamp("ember", (2.02, 3.10, .43), 2.2, "#ff8436", size=.04)
    s.put("vintage_oil_lamp", .30, 2.75, .0, rz=20, h=.34, layer="seat"); s.lamp("lamp", (.42, 2.72, .40), 40, "#ffc488", size=.05); s.put("tea_set_01", 2.55, 3.72, .025, rz=140, s=.62, layer="seat")
    for i, (x, h) in enumerate(((.4, .34), (.78, .26), (1.15, .38), (1.55, .24))):                      # jars in a niche shelf
        lathe(s, [(.02, 0), (h * .30, .01), (h * .42, h * .4), (h * .26, h * .8), (h * .20, h * .86), (h * .24, h)], (4.55 - .02 * i, 4.35 - x * .85, .0), s.pbr("clay_plaster", .6, ("#a8633f", "#7d8a78", "#b98f69", "#8a4a34")[i], key=f"jar{i}"), "back", 28)
    s.box(4.42, 3.0, 1.05, 4.98, 4.5, 1.09, s.pbr("rough_wood", .9, "#7a5a3e", key="oldwood"), "back", .006); [s.put("ceramic_vase_01", 4.75, 3.2 + .32 * i, 1.09, h=.14 + .03 * (i % 2)) for i in range(4)]; curtain(s, 2.35, 3.2, .1, 2.2, 4.5, s.pbr("floral_jacquard", .9, "#8c5a3a", key="hang"), folds=5, depth=.04, seed=4)
    s.box(1.0, .06, 0, 3.05, .46, .36, clay("#bfa884", "clayB"), "back", .04); s.cloth(1.02, .08, 3.03, .47, .375, s.pbr("floral_jacquard", .6, "#8a6b4c", key="benchcl"), "back", drop=.10, wave=.02); s.box(4.55, 1.15, 0, 4.95, 2.9, .36, clay("#bfa884", "clayB"), "back", .04)
    # the guest room
    G = 6.0; s.room(G, 0, 10.6, 4.4, 2.5, wall=clay("#d6c6a8", "clayC"), floor=earth, ceil=reed, holes={"s": [(1.4, 2.3, 0, 1.98)], "w": [(1.7, 2.3, 1.2, 1.8)]}, skirting=None); beams(s, G, 10.6, 0, 4.4, 2.42, bw); doorway(s, 8.75, -.06, .90, 1.98, col="#5a402a"); window(s, 1.7, 2.3, 1.2, 1.8, 6.0, axis="y", depth=-.12, frame="#5a402a", bars=1)
    mat_(s, 6.25, .55, 9.9, 3.9, "#8d7a52", "matC", tex="hessian_230"); q = lambda c, k: s.pbr("cotton_jersey", .7, c, key=k)   # noqa: E731
    for i, (x, y, a, c) in enumerate(((6.72, 1.45, 0, "#5a6b52"), (7.72, 1.55, 3, "#7a4436"), (6.75, 3.40, 90, "#3f5468"))):
        p = lambda u, v: _rot([(u, v, 0)], a, (x, y, 0))[0][:2]; o = s.box(-.40, -.95, .02, .40, .95, .15, q("#cfc5b0", "mattr"), "beds", .04); o.location = (x, y, 0); o.rotation_euler = (0, 0, rad(a)); w = s.cloth(-.42, -.98, .42, .35, .175, q(c, "bk" + c), "beds", drop=.10, wave=.06, seed=7 + i); w.location = (x, y, 0); w.rotation_euler = (0, 0, rad(a)); s.pillow(*p(0, .72), .15, .55, .36, .11, rz=a + 4, mat=q("#ded6c4", "pwg"), layer="beds")
    s.put("vintage_oil_lamp", 8.55, 3.55, 0, rz=50, h=.34); s.lamp("lamp", (8.52, 3.45, .40), 42, "#ffc488", size=.05); round_table(s, 9.7, 2.55, .34, .26, "beds", "#6b4529"); s.put("tea_set_01", 9.7, 2.55, .26, rz=30, s=.55, layer="beds"); s.put("wooden_crate_02", 10.25, .5, 0, rz=8, h=.4); lathe(s, [(.02, 0), (.13, .01), (.18, .16), (.11, .34), (.085, .37), (.10, .43)], (10.2, 1.2, 0), s._mats["jar0"], "back", 28); curtain(s, 9.6, 10.25, .9, 1.6, 4.33, q("#6d5a44", "coat"), folds=4, depth=.05, seed=9)
    # the yard outside the doors
    ff = lambda x, y: .10 * np.sin(x * .7) * np.cos(y * .5) * np.clip((-y - 1) / 3, 0, 1) - .03 + 2.2 * np.clip((-y - 9) / 9, 0, 1) ** 1.4   # noqa: E731
    field(s, ff, -10, 24, -30, -.10, s.pbr("dry_ground_rocks", 3.0, "#bfa27c", key="nearsoil", bump=.9), .4, "yard"); B = [bush(s, 41, .5, .55, 3000, .035, ("#5a5a38", "#8a8658")), bush(s, 42, .35, .6, 2600, .035, ("#5a5a38", "#8a8658"))]; wood(s, spots(51, 40, (-6, -22, 22, -2.2), 1.4, lambda x, y: abs(x - 8.8) > .9 and abs(x - 4) > .9), B, ff, "yard", 51, (.6, 1.5), 6); A = oak(s, 41, 4.6, 3.3, .24, 14000, .085, ("#4a5230", "#7b7c4c"), "#8f8577", .20, "argan"); s.put(A, 11.6, -7.2, -.05, layer="yard"); s.put(A, 6.4, -13.5, .2, rz=120, layer="yard"); scatter(s, "namaqualand_boulder_02", [(7.2, -3.4), (10.4, -4.8), (9.6, -9.5), (4.9, -5.0)], (.25, .6), "yard", 52, 12, .06, ff)
    s.world("kloofendal_48d_partly_cloudy_puresky", 1.0, "day", turn=150)
    s.lamp("sun", (5.6, 1.05, 2.35), 60, "#ffdfae", size=.08, kind="SPOT", to=(2.4, 2.75, .2), angle=34); s.lamp("sun", (4.9, -5.5, 5.2), 1500, "#ffdfae", size=.3, kind="SPOT", to=(3.6, .9, .1), angle=20); s.lamp("sun", (9.9, -5.5, 5.2), 1500, "#ffdfae", size=.3, kind="SPOT", to=(8.5, .9, .1), angle=20)
    [s.lamp("day", (x, y, 2.35), w, "#ffe9d0", size=(1.6, 1.6), kind="AREA", to=(x, y, 0)) for x, y, w in ((2.4, 2.3, 46), (8.6, 2.2, 46))]   # what the light walls throw back
    s.lamp("lamp", (2.3, 1.2, 2.2), 7, "#ffc488", size=(1.2, 1.2), kind="AREA", to=(2.6, 2.4, 0)); s.lamp("moon", (9.7, -6.5, 5.2), 1200, "#8fb2ff", size=.3, kind="SPOT", to=(8.55, .4, .3), angle=30)
