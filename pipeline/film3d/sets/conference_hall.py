"""A dark hall with rows of seats, a stage with a lectern, a microphone, a large picture wall (film k03: the congress; with the lamps up also a lecture hall of the university).
Light groups: stage (spot on the microphone), wall (the picture wall, its picture is `screen`), house (lamps over the seats), aisle (small lights on the steps)."""
from kit import *
from kit import _rot
from kit_k03 import *

EXPOSURE, FLOOR = 3.6, 0.0
SHOTS = {
    "back": ((1.4, -6.2, 2.55), (-.2, 5.0, 1.45), 42, 1.25),
    "mike": ((2.3, 2.1, 1.75), (-.55, 5.2, 1.62), 40, 1.28),
    "rows": ((-2.7, 3.4, 2.05), (1.2, -3.4, 1.15), 46, 1.25),
    "seat": ((-2.15, -2.05, 1.40), (.15, -.1, .95), 38, 1.25),
}
STAGE = .62                                                         # its height; the microphone stands at (0, 4.6)
ROWS = [(-4.6 + 1.05 * i) for i in range(7)]                        # y of the seats; people sit there at x = (k + .5) * .62, face 180
PROBES = [(x, y) for x in (-3, -1, 1, 3) for y in (-4.6, -2.5, -.4, 1.7)] + [(x, y, STAGE + .95) for x in (-1.5, 0, 1.5) for y in (4.0, 5.2)]


def seat(s, x, y, col, m, i):
    """A folding seat of the hall, its back towards the stage-less side."""
    slab(s, (.50, .46, .10), (x, y + .04, .40), 0, col, bevel=.03, name="seat"); slab(s, (.52, .09, .62), (x, y - .24, .42), 0, col, bevel=.035, tilt=(9, 0), name="seat back"); slab(s, (.05, .36, .05), (x - .30, y, .60), 0, m, bevel=.008, name="arm"); slab(s, (.05, .10, .62), (x - .30, y - .10, 0), 0, m, name="leg")


def build(s):
    w = s.pbr("oak_veneer_01", 1.4, "#8a6242", key="panel", rough=.45); dk = s.plain("dark", "#14151a", .8); W, S0, N0, H = 5.0, -7.2, 7.4, 5.4
    s.box(-W - .2, S0 - .2, -.1, W + .2, 2.7, 0, s.pbr("dirty_carpet", 1.6, "#5a3034", key="carpet"), name="floor"); s.box(-W, 2.7, 0, W, N0, STAGE, s.pbr("wood_floor_worn", 1.8, "#a87c58", key="stagef", rough=.35), name="stage"); s.box(-W, 2.66, 0, W, 2.72, STAGE + .01, w); s.wall((-W, N0), (-W, S0), H, w); s.wall((W, S0), (W, N0), H, w); s.wall((-W, S0), (W, S0), H, dk); s.wall((W, N0), (-W, N0), H, dk); s.box(-W, S0, H, W, N0, H + .1, dk)
    for sx in (-1, 1):                                               # wooden ribs and wall lamps
        for i in range(17):
            slab(s, (.10, .16, H), (sx * (W - .05), S0 + .8 + i * .86, 0), 0, w, bevel=.01, name="rib")
        for i in range(5):
            y = S0 + 1.2 + i * 2.05; o = slab(s, (.07, .16, .34), (sx * (W - .14), y, 2.3), 0, None); s.glow(o, "house", "#ffcf94", 5)
    red = s.pbr("cotton_jersey", .7, "#7c2328", key="seatc"); m = s.plain("arm", "#1b1a1c", .5)
    for y in ROWS:
        for k in range(-7, 7):
            seat(s, (k + .5) * .62 + (0 if abs(k + .5) < 8 else 0), y, red, m, k)
    velvet = s.pbr("cotton_jersey", 1.0, "#5a1c22", key="stagec"); curtain(s, -W, -3.0, STAGE, H, 6.75, velvet, folds=12, depth=.12, seed=2); curtain(s, 3.0, W, STAGE, H, 6.75, velvet, folds=12, depth=.12, seed=5); curtain(s, -W, W, H - .75, H, 6.55, velvet, folds=40, depth=.08, seed=7)
    q = [(-2.6, 7.05, 1.75), (2.6, 7.05, 1.75), (2.6, 7.05, 4.45), (-2.6, 7.05, 4.45)]; s.box(-2.68, 7.07, 1.67, 2.68, 7.14, 4.53, dk); o = s.mesh("face", q, [(0, 1, 2, 3)], s.plain("off", "#000000")); s.glow(o, "wall", "#9fc0ea", 1.6); o.visible_camera = False; s.screens["wall"] = [[x, y - .01, z] for x, y, z in q]; s.lamp("wall", (0, 6.9, 3.1), 70, "#9fc0ea", size=(5.0, 2.6), kind="AREA", to=(0, 0, 1.2))
    # microphone, lectern, a table with four chairs and name-less cards, water
    st = s.plain("steel", "#8f9496", .3, .9); lathe(s, [(0, 0), (.15, 0), (.15, .02), (.012, .035), (.012, 1.42), (0, 1.42)], (0, 4.60, STAGE), st, n=20, name="stand"); o = lathe(s, [(0, 0), (.014, .0), (.018, .11), (.027, .125), (.027, .165), (.012, .185), (0, .187)], (0, 4.60, STAGE + 1.40), s.plain("mike", "#17181b", .45, .5), n=16); o.rotation_euler = (rad(38), 0, 0)
    slab(s, (.72, .48, 1.08), (-2.15, 4.7, STAGE), 14, w, bevel=.02); slab(s, (.80, .56, .05), (-2.15, 4.7, STAGE + 1.08), 14, w, bevel=.01, tilt=(12, 0)); slab(s, (2.5, .62, .05), (2.3, 5.5, STAGE + .72), -12, w, bevel=.01); slab(s, (2.45, .04, .70), (2.24, 5.24, STAGE + .02), -12, velvet)
    for i in range(4):
        x, y = 1.35 + i * .60, 5.70 - i * .128; s.put("dining_chair_02", x + .10, y + .45, STAGE, rz=-12, h=.9); lathe(s, [(0, 0), (.028, 0), (.030, .15), (.012, .19), (.012, .21), (0, .21)], (x, y, STAGE + .77), s.glass("bottle", (.8, .9, .95), .05), n=14); slab(s, (.20, .06, .07), (x + .16, y - .14, STAGE + .77), -12, s.plain("card", "#d8d4c8", .8), bevel=.004)
    s.put("potted_plant_01", -3.4, 5.6, STAGE, h=1.5); s.put("potted_plant_01", 4.1, 5.9, STAGE, rz=80, h=1.3)
    for i in range(8):
        for sx in (-1, 1):
            o = slab(s, (.03, .10, .03), (sx * 4.62, S0 + 1.0 + i * 1.15, .12), 0, None); s.glow(o, "aisle", "#ffb060", 14)
    s.lamp("aisle", (-4.5, -1.5, .4), 5, "#ffb060", size=1.5); s.lamp("aisle", (4.5, -1.5, .4), 5, "#ffb060", size=1.5)
    s.lamp("stage", (1.6, 1.2, 5.1), 520, "#ffe2b8", size=.12, kind="SPOT", to=(0, 4.75, STAGE + .8), angle=27, blend=.5); s.lamp("house", (0, -2.2, 5.2), 260, "#ffd4a0", size=(6, 7), kind="AREA", to=(0, -2.2, 0)); s.world((0, 0, 0), 0, "house")
