"""The upper hall of an old house at night: a tall mirror on the east wall (a hole into a mirrored hall: whoever stands at (x, y) has a reflection at (2.5 - x, y), turned the other way), a door to a room opposite to it, wall lamps that can go out one after the other (film k01, scene 8).
Light: l1 (far lamp), l2 (middle), l3 (near), candle (on the console), moon, room (what shines in the room opposite). The cloth over the mirror is a thing of the film: k01_cloth, hung at (1.17, .48, 2.16), rz = -90."""
from kit_k04 import *
from kit_k04 import _rot
from sets.painter_studio import candle, picture

PLANE = 1.25
EXPOSURE, FLOOR, CENTRE, RADIUS = 3.2, 0.0, (0.0, -.4, 1.1), 5.0
SHOTS = {
    "mirror": ((-1.02, -.62, 1.52), (1.25, .52, 1.20), 46, 1.22),
    "hall": ((-.42, -3.72, 1.56), (.22, 2.4, 1.06), 44, 1.22),
}
PROBES = [(x, y) for x in (-.5, .5) for y in (-3.0, -1.9, -.8, .3, 1.4)] + [(2.0, .3), (3.0, .4), (-2.0, .5)]


def sconce(s, x, y, z, group, power):
    """A small wall lamp with a paper shade on a brass arm; the wall is on the side of x."""
    d = -1 if x > 0 else 1; br = s.plain("brass", "#8a6a34", .35, .8); lathe(s, [(0, 0), (.045, .004), (.04, .012), (0, .014)], (x + d * .004, y, z - .1), br, "back", 20); pipes(s, [(np.array([(x, y, z - .09), (x + d * .07, y, z - .10), (x + d * .11, y, z - .03)]), np.full(3, .006))], br, "back", 8); o = lathe(s, [(.075, 0), (.050, .13)], (x + d * .11, y, z - .02), None, "back", 26); s.glow(o, group, "#ffcf94", 7); s.lamp(group, (x + d * .13, y, z + .05), power, "#ffb673", size=.05)


def build(s):
    wall = s.pbr("painted_plaster_wall", 2.4, "#7f8f86", key="hwall"); low = s.pbr("rough_wood", 1.3, "#5a3a26", key="panel", rough=.45); fl = s.pbr("herringbone_parquet", 1.8, "#8a6244", key="hfloor", rough=.3); M = (.02, .94, .16, 2.10)
    s.room(-1.25, -4.2, 1.25, 2.8, 2.75, wall=wall, floor=fl, skirting="#3f2a1c", holes={"e": [(2.8 - M[1], 2.8 - M[0], M[2], M[3])], "w": [(4.2 + .06, 4.2 + .98, 0, 2.06)], "n": [(.80, 1.70, .85, 2.15)]})
    for x, spans in ((-1.25, ((-4.2, -.02 - .0), (1.06, 2.8))), (1.25, ((-4.2, -.06), (1.02, 2.8)))):         # wooden panels below
        for a, b in spans:
            d = .02 if x < 0 else -.02; s.box(min(x, x + d), a, .0, max(x, x + d), b, .95, low, bevel=.002); s.box(min(x, x + d * 2), a, .95, max(x, x + d * 2), b, .99, low, bevel=.004); n = max(int((b - a) / .55), 1); [s.box(min(x + d, x + d * 1.7), a + (b - a) * (i + .10) / n, .16, max(x + d, x + d * 1.7), a + (b - a) * (i + .90) / n, .84, low, bevel=.008) for i in range(n)]
    window(s, -.45, .45, .85, 2.15, 2.8, depth=.12, frame="#4a3424", bars=1); cu = s.pbr("rough_linen", .8, "#6d2f2a", key="hcurt"); curtain(s, -.95, -.38, .05, 2.45, 2.70, cu, folds=6, seed=2); curtain(s, .38, .95, .05, 2.45, 2.70, cu, folds=6, seed=5); pipes(s, [(np.array([(-1.05, 2.68, 2.48), (1.05, 2.68, 2.48)]), np.full(2, .014))], s.plain("rod", "#8a6a34", .35, .8), "back", 10)
    doorway(s, -1.31, .52, .92, 2.06, axis="y", t=.12, col="#4a3020")
    # the mirror: a carved frame, dark spots in the glass at its edge
    g = s.plain("gilt", "#8d6a35", .38, .7); y0, y1, z0, z1 = M
    for a, b, c, d in ((y0 - .09, y0 + .015, z0 - .09, z1 + .09), (y1 - .015, y1 + .09, z0 - .09, z1 + .09), (y0 - .09, y1 + .09, z0 - .09, z0 + .015), (y0 - .09, y1 + .09, z1 - .015, z1 + .09)):
        s.box(1.185, a, c, 1.262, b, d, g, "back", .018); s.box(1.170, a + .022, c + .022, 1.20, b - .022, d - .022, s.plain("gilt2", "#6b4e24", .45, .6), "back", .010)
    for i in range(30):                                                                                     # beads round the frame
        for y in (y0 - .038, y1 + .038):
            lathe(s, [(0, -.012), (.012, 0), (0, .012)], (1.172, y, z0 + (z1 - z0) * i / 29), g, "back", 8)
    lathe(s, [(0, -.02), (.10, -.015), (.13, .02), (.06, .10), (0, .16)], (1.215, (y0 + y1) / 2, z1 + .09), g, "back", 20, sx=.35)
    # beside it: a console with a candle, photographs, a vase; on the other wall pictures
    s.put("ClassicConsole_01", 1.02, -.72, 0, rz=-90, h=.80); candle(s, 1.00, -.42, .80, .14, "back", 7); s.put("standing_picture_frame_01", 1.04, -.72, .80, rz=-70, h=.20); s.put("standing_picture_frame_02", 1.02, -.96, .80, rz=-100, h=.16); s.put("ceramic_vase_02", 1.02, -1.16, .80, h=.24)
    picture(s, 1.235, -1.75, 1.30, .46, .60, ("#3a3a34", "#5a5a48", "#77705a", "#26241e"), 21, rz=90, frame="#6a4a2a"); picture(s, 1.235, 1.75, 1.35, .40, .52, ("#4a3a30", "#7a5a3a", "#2a201a", "#a08050"), 22, rz=90, frame="#3a281c"); picture(s, -1.235, -1.30, 1.32, .52, .66, ("#2f3a40", "#4a5a62", "#1f272c", "#7a7a6a"), 23, rz=-90, frame="#6a4a2a"); picture(s, -1.235, 1.75, 1.36, .40, .52, ("#5a3a2a", "#7a4a30", "#c0a070", "#2a1a12"), 24, rz=-90, frame="#3a281c")
    s.cloth(-.48, -3.9, .42, 2.2, .012, s.pbr("floral_jacquard", .9, "#7a2f2a", key="hrun"), drop=0, wave=.004, thick=.008); s.put("vintage_grandfather_clock_01", -1.02, -2.35, 0, rz=90, h=1.95); s.put("painted_wooden_chair_01", -.98, -.72, 0, rz=80, h=.88); s.put("potted_plant_04", .95, 2.35, 0, h=.85); s.put("ClassicNightstand_01", -.98, 2.25, 0, rz=90, h=.58); s.put("lantern_chandelier_01", 0, -1.6, 2.1, h=.62) if False else None
    # the room of the sister behind the door: a made bed, a lamp nobody lights, the moon
    s.room(-4.3, -1.2, -1.37, 2.4, 2.6, wall=s.pbr("painted_plaster_wall", 2.4, "#8d8f9c", key="rwall"), floor=fl, holes={"e": [(1.42, 2.34, 0, 2.06)], "n": [(.8, 1.9, .9, 2.1)]}, skirting="#3f2a1c"); window(s, -3.5, -2.4, .9, 2.1, 2.4, depth=.12, frame="#4a3424", bars=1); bed(s, -4.2, .2, -2.35, 1.5, "w", ("#6a5a78", "#d8d4ca"), layer="back"); s.put("ClassicNightstand_01", -4.0, -.15, 0, rz=90, h=.5); s.cloth(-2.9, -.9, -1.6, .15, .012, s.pbr("wool_boucle", .6, "#8a7a8a", key="rmat"), drop=0, wave=.005, thick=.01)
    # light
    for g_, y, x in (("l1", 1.55, 1.25), ("l1", 1.42, -1.25), ("l2", -.18, 1.25), ("l2", -.45, -1.25), ("l3", -2.45, 1.25), ("l3", -3.05, -1.25)):
        sconce(s, x, y if (x, y) != (1.25, -.18) else -1.38, 1.86, g_, 13)
    s.world("#1a2740", 1.0, "moon", seen=1.6); s.lamp("moon", (1.0, 8.5, 4.6), 900, "#8fb2ff", size=.3, kind="SPOT", to=(-.05, .9, .1), angle=26); s.lamp("moon", (-2.4, 7.8, 5.0), 700, "#8fb2ff", size=.3, kind="SPOT", to=(-3.0, .7, .5), angle=28); s.lamp("moon", (0, -1.0, 2.7), 3.0, "#7fa0e8", size=(1.6, 5.0), kind="AREA", to=(0, -1.0, 0)); s.lamp("room", (-2.6, .6, 2.45), 30, "#ffc68a", size=.12)
    def keep(o):                                                   # what the glass shows: hall and room, without the wall it hangs on
        import mathutils
        if o.type == "LIGHT":
            return True
        b = np.array([o.matrix_world @ mathutils.Vector(c) for c in o.bound_box]); return b[:, 0].min() < 1.10 and not (o.name.startswith("wall") and b[:, 0].min() > 1.1)
    mirror_world(s, PLANE, keep)
