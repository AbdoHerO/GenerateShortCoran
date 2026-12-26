"""A small bank on a road at the edge of the town, a dark wood on the other side, a country house with a car for sale close by (film k07: the ambush).
The road runs along x; the bank (its wall at y = 13) looks towards -y, the cash machine is at ATM; the wood stands at y < -5.5; the house stands at x = -26. The cars are Things. Light groups: bank (its sign and hall), atm (the machine), sodium, porch (the house), sky + sun (afternoon), moon, fire (deep in the wood)."""
from kit_k07 import *

EXPOSURE, FLOOR = 4.0, 0.0
ATM, HOUSE, SALE = (1.6, 12.98), (-25.4, 9.0), (-20.6, 4.9, 115)   # the machine; the house's door (porch floor .18); where the car for sale stands (x, y, rz)
SHOTS = {
    "road": ((-9.5, -4.4, 1.60), (2.6, 11.5, 1.70), 42, 1.25),      # the bank over the road, the edge of the wood on the right
    "atm": ((-1.3, 8.0, 1.55), (1.75, 13.0, 1.30), 38, 1.25),       # the machine
    "trees": ((-.7, -11.6, 1.35), (.9, 13.0, 1.45), 34, 1.25),      # out of the wood: dark trunks, the lit bank
    "yard": ((-15.8, -.2, 1.55), (-24.2, 8.2, 1.25), 42, 1.25),     # the house and the car for sale
    "porch": ((-21.6, 3.3, 1.50), (-25.1, 8.2, 1.15), 40, 1.25),    # near: the steps, the door, who lives there
}
PROBES = [(x, y) for x in (-6, -1, 2, 6) for y in (-10, -6.5, 0, 6.5, 11.5)] + [(-25.4, 6.6), (-25.4, 8.0), (-22, 3.4), (-18, 2.5)]
CENTRE, RADIUS = [-6, 3, 2], 24.0


def ground(X, Y):
    w = np.clip((-5.2 - Y) / 3, 0, 1); return w * (.10 * np.sin(X * .7 + Y * .5) + .07 * np.sin(X * 1.9 - Y * 1.3) + .10) - .02


def build(s):
    s.box(-90, -4.0, -.3, 90, 4.0, 0, wet(s, water=.40)); lines(s, [(x, 0, x + 2.6, 0) for x in range(-86, 88, 7)], col="#b09c55"); lines(s, [(-90, -3.7, 90, -3.7), (-90, 3.7, -14, 3.7), (9, 3.7, 90, 3.7)], w=.09); field(s, ground, -60, 60, -46, -4.0, s.pbr("forest_leaves_03", 1.8, "#a89a80", key="wfloor", bump=.8), .35); s.box(-60, 4.0, -.3, -11.5, 60, .02, s.pbr("dirt_floor", 2.6, "#a3917a", key="yardg")); s.box(9, 4.0, -.3, 60, 60, .02, s._mats["yardg"]); s.box(-11.5, 4.0, -.3, 9, 60, .0, s.pbr("asphalt_02", 3.2, "#85878b", key="lotg", rough=.5))
    lines(s, [(x, 5.2, x, 9.4) for x in (-10, -7.2, -4.4, 4.0, 6.8)]); kerb(s, -8.6, 11.4, 8.6, 13, .12)
    # the bank: a low modern box, a glass front, a lit band without letters, the machine in the wall
    w, dk, st = s.pbr("concrete_wall_006", 2.6, "#b5b0a6", key="bankw"), s.plain("bankd", "#1f2a33", .4), s.plain("steelb", "#9aa1a6", .3, .85); s.box(-8, 13, 0, 8, 22, 3.9, w); s.box(-8.5, 12.1, 3.5, 8.5, 22.3, 4.35, dk, bevel=.02); o = s.box(-8.3, 12.06, 3.72, 8.3, 12.09, 4.12, None); s.glow(o, "bank", "#9ed0ff", 3.2); s.lamp("bank", (0, 12.0, 3.4), 150, "#a8d4ff", size=(15, .3), kind="AREA", to=(0, 9.0, 0))
    g = s.box(-6.9, 12.965, .15, -1.2, 12.985, 2.9, None); s.glow(g, "bank", "#cfe2f2", 1.15); [s.box(x - .04, 12.90, .12, x + .04, 12.99, 2.95, dk) for x in (-6.95, -5.5, -4.05, -2.6, -1.15)]; s.box(-7, 12.90, 2.88, -1.1, 12.99, 3.0, dk); s.lamp("bank", (-4, 12.7, 1.6), 60, "#cfe2f2", size=(5.4, 2.4), kind="AREA", to=(-4, 6, .2)); [s.box(x, 12.93, .15, x + .9, 12.962, 1.0, s.plain("poster%d" % i, c, .6)) for i, (x, c) in enumerate(((-5.2, "#3f6a86"), (-3.8, "#7a8a5a")))]
    x, y = ATM; s.box(x - .62, y - .10, .12, x + .62, y + .02, 2.55, st, bevel=.03); s.box(x - .50, y - .135, .85, x + .50, y - .09, 1.95, dk, bevel=.015); o = s.box(x - .30, y - .145, 1.36, x + .14, y - .134, 1.72, None); s.glow(o, "atm", "#8fd4ff", 5.0); s.box(x - .34, y - .30, 1.02, x + .34, y - .13, 1.07, st, bevel=.01); [s.box(x - .14 + i * .07, y - .28 + j * .035, 1.07, x - .09 + i * .07, y - .255 + j * .035, 1.08, dk) for i in range(4) for j in range(4)]; s.box(x + .20, y - .15, 1.45, x + .42, y - .13, 1.49, s.plain("slotg", "#2fae6a", .4)); s.box(x - .28, y - .15, 1.14, x + .16, y - .13, 1.22, s.plain("blk", "#050607", .5)); o = s.box(x - .60, y - .12, 2.12, x + .60, y - .105, 2.46, None); s.glow(o, "atm", "#4ea8ff", 3.6)
    s.lamp("atm", (x, y - .30, 2.10), 26, "#8fc8ff", size=(1.0, .25), kind="AREA", to=(x, y - 1.6, .4)); s.lamp("atm", (x - .08, y - .20, 1.54), 7, "#8fd4ff", size=(.42, .34), kind="AREA", to=(x - .08, y - 1.5, 1.5)); s.put("metal_trash_can", x + 1.15, y - .45, .12, rz=10, h=.75); s.put("potted_plant_04", -7.6, 12.3, .12, rz=60, h=1.1); s.put("potted_plant_04", 7.4, 12.3, .12, rz=10, h=1.1); s.put("security_camera_01" if False else "utility_box_01", 7.0, 12.75, .12, rz=0, h=1.1)
    street_lamp(s, 9.8, 5.2, 180, 6.4, "sodium", 460, angle=128); street_lamp(s, -11.8, 5.4, 0, 6.4, "sodium", 460, angle=128); street_lamp(s, -36, 5.2, 270, 6.4, "sodium", 380, angle=128); street_lamp(s, 30, 5.2, 270, 6.4, "sodium", 380, angle=128)
    # the country house with its porch, a fence, a barrel
    from sets.home_street import cottage
    cottage(s, -31.5, -20.8, 9.0, 3.0, "#b9a07c", 1, HOUSE[0], (0,), "porch"); s.lamp("porch", (HOUSE[0], 7.9, 2.5), 34, "#ffcf98", size=.10); o = slab(s, (.20, .20, .06), (HOUSE[0], 7.9, 2.55), 0, None, bevel=.03); s.glow(o, "porch", "#ffd9a8", 18); fw = s.pbr("weathered_planks", 1.0, "#a8906e", key="fence"); [slab(s, (.09, .09, 1.05), (x, 4.7, 0), 0, fw, tilt=(0, (i * 7) % 5 - 2)) for i, x in enumerate(np.arange(-40, -27, 1.6))]; [s.box(-40, 4.68, z, -27.8, 4.73, z + .10, fw) for z in (.45, .82)]; s.put("Barrel_01", -30.2, 7.9, 0, rz=20, h=.9); s.put("wicker_basket_01", -27.6, 8.4, .18, rz=0, h=.3); s.put("Rockingchair_01", -23.8, 8.35, .18, rz=200, h=.95); s.put("wooden_crate_01", -20.3, 9.6, 0, rz=14, h=.5)
    # the wood
    T_ = [oak(s, 31, 8.6, 2.5, .17, 9000, first=.42), oak(s, 32, 9.8, 2.8, .21, 9000, first=.46), oak(s, 33, 7.4, 2.3, .15, 8000, first=.40)]; B = [bush(s, 31, .8, .7, 2600), bush(s, 32, 1.2, .9, 2600)]; view = SHOTS["trees"][0]; cone = lambda x, y: abs((x - view[0]) - (y - view[1]) * .065) < .5 + max(y - view[1], 0) * .20   # noqa: E731   (the look out of the wood stays open)
    ok = lambda x, y: math.hypot(x - view[0], y - view[1]) > 1.5 and not (cone(x, y) and y > view[1] - 1); P = spots(7, 150, (-44, -40, 44, -6.4), 1.9, ok); near = [(-1.62, -8.7), (1.25, -7.3), (-3.3, -7.2), (4.3, -7.8)]; P = [p for p in P if all(math.hypot(p[0] - a, p[1] - b) > 1.3 for a, b in near)]; wood(s, P, T_, ground, "wood", 5); wood(s, near, T_, ground, "near", 8, (.95, 1.1)); wood(s, spots(9, 70, (-30, -16, 30, -5.4), 1.3, ok), B, ground, "wood", 6, (.6, 1.2), 8)
    for x, y, h in ((-42, 16, 8), (-34, 20, 9), (-15.5, 18, 8.5), (14, 17, 9), (22, 12, 8), (34, 18, 9)):
        s.put(T_[int(x) % 3], x, y, 0, rz=x * 31, layer="back")
    s.put("dry_branches_medium_01", -2.6, -9.9, float(ground(-2.6, -9.9)), rz=30, layer="near"); block(s, 18, 32, 24, 6.5, "#6a645c", rows=2, seed=9, lit=.25); block(s, 38, 52, 22, 8, "#5f6268", rows=2, seed=11, lit=.25); skyline(s, 150, -60, 190, 34, 17, hi=40)
    s.lamp("fire", (7.5, -24, 2.4), 9000, "#ff8a34", size=1.2); s.lamp("moon", (-46, -20, 48), 60000, "#86a6f0", size=2.4, kind="SPOT", to=(-6, 4, 0), angle=54); s.world("kloofendal_misty_morning_puresky" if False else "qwantani_sunset_puresky", .55, "sky", turn=120, seen=.75); s.lamp("sun", (0, 0, 0), 2.6, "#ffc48a", size=.8, kind="SUN", to=(.62, .48, -.32)); s.lamp("night", (0, 0, 60), .10, "#5f7fc8", size=40, kind="SUN", to=(.1, .2, -1))
