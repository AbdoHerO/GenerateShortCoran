"""The library of the late grandfather in an old Moroccan house: a cedar wall of leather books, zellige, a low sofa under a lattice window, a chest, a brass lantern (film k03; good for any old scholar's room).
Light groups: sun (through the lattice; a small blue level = moonlight), sky, lamp (lantern and table lamp)."""
from kit import *
from kit import _rot
from kit_k03 import *

EXPOSURE, FLOOR = 3.4, 0.0
SHOTS = {
    "wide": ((1.92, -1.62, 1.62), (-1.25, .95, 1.12), 52, 1.25),
    "shelf": ((.25, -.85, 1.48), (-2.05, .42, 1.34), 38, 1.28),
    "book": ((-1.18, .02, 1.56), (-2.02, .42, 1.50), 34, 1.25),
    "door": ((-1.55, .95, 1.50), (1.30, -1.60, 1.15), 48, 1.25),
    "table": ((-.75, -.95, 1.12), (.85, .95, .52), 42, 1.25),
}
PROBES = [(x, y) for x in (-1.5, -.6, .4, 1.3) for y in (-1.3, -.4, .5, 1.3)]
X0, X1, Y0, Y1, H = -2.2, 2.2, -1.9, 1.9, 3.12
LEVELS = [.10 + .43 * i for i in range(6)]                           # the boards of the bookcase
SPOT = (-1.985, .445, LEVELS[3] + .03 + .167)                       # where the book stands in the row (its back to the room: rz 180)


def chest(s, x, y, z=0.0, rz=0.0, w=.95, d=.5, h=.52, layer="back"):
    c, b, f = s.pbr(textures("k03_cedar"), .42, "#c89468", bump=.9, key="chest"), s.plain("brass", "#a8792e", .32, 1.0), s.pbr("dark_wooden_planks", 1.0, "#704a30", key="chestf"); T = lambda p: tuple(_rot([p], rz, (x, y, 0))[0])   # noqa: E731
    slab(s, (w, d, h), (x, y, z), rz, f, layer, .01); slab(s, (w - .12, d + .012, h - .12), (x, y, z + .06), rz, c, layer, .006); slab(s, (w + .03, d + .03, .06), (x, y, z + h), rz, f, layer, .012); slab(s, (w - .1, d - .1, .012), (x, y, z + h + .055), rz, c, layer, .004)
    for u in (-w * .32, w * .32):
        slab(s, (.05, d + .02, h), T((u, 0, z)), rz, b, layer, .003)
    slab(s, (.10, .012, .13), T((0, -d / 2 - .008, z + h - .14)), rz, b, layer, .004); lathe(s, [(0, 0), (.03, 0), (.03, .012), (0, .014)], T((0, -d / 2 - .012, z + h - .10)), b, layer, 12).rotation_euler = (rad(90), 0, rad(rz))


def build(s):
    wall = s.pbr("painted_plaster_wall", 2.4, "#e6c79c", key="lwall"); s.room(X0, Y0, X1, Y1, H, wall=wall, floor=s.pbr(textures("k03_floor"), .72, "#d8c6b0", bump=.22, key="lfloor"), ceil=s.plain("cl", "#3a261a", .9), skirting=None, holes={"n": [(2.45, 3.75, .98, 2.42)], "s": [(.35, 1.30, 0, 2.15)]})
    beams(s, X0, Y0, X1, Y1, H - .14, 11, "y"); frieze(s, X0, Y0, X1, Y1, H - .50, .32); dado(s, X0, Y0, X1, Y1, 1.0, "nse", holes={"s": [(.85, 1.92)]})
    cedar = s.pbr(textures("k03_cedar"), .5, "#c08a5c", bump=.8, key="shelfc"); wd = s.pbr("weathered_brown_planks", 1.3, "#a8744a", key="shelfw")
    # the window: a deep reveal, a lattice, a shutter
    m = s.pbr("painted_plaster_wall", 2.0, "#d9bd96", key="reveal"); [slab(s, z, p, 0, m) for z, p in (((1.42, .34, .05), (.90, 2.02, .94)), ((1.42, .34, .05), (.90, 2.02, 2.41)))]; lattice(s, .25, 1.55, .98, 2.42, 1.97, s.pbr("dark_wooden_planks", 1.0, "#7a5236", key="lat"), pitch=.105, w=.015)
    slab(s, (.62, .035, 1.46), (-.085, 1.875, .97), 0, cedar, "back", .006, "shutter"); slab(s, (.62, .035, 1.46), (1.885, 1.875, .97), 0, cedar, "back", .006, "shutter")
    # the wall of books
    a, b = -1.62, 1.62; s.box(X0, a, 0, X0 + .025, b, 2.72, wd, name="case")
    for y in (a, -.54, .54, b):
        s.box(X0, y - .025, 0, X0 + .33, y + .025, 2.74, wd, bevel=.004, name="case")
    [s.box(X0, a, z, X0 + .32, b, z + .03, wd, bevel=.004, name="board") for z in LEVELS + [2.68]]; s.box(X0, a - .05, 2.70, X0 + .37, b + .05, 2.86, cedar, bevel=.01, name="crown"); s.box(X0, a, 0, X0 + .335, b, .10, cedar, name="foot")
    r = np.random.default_rng(12)
    for i, z in enumerate(LEVELS):
        for k, (u, v) in enumerate(((a + .03, -.57), (-.51, .51), (.57, b - .03))):
            gap = [(.40, .492)] if (i, k) == (3, 1) else []
            if (i, k) in ((1, 2), (4, 0)):                           # two boards with lying books and small things
                q = u + .02
                while q < v - .28:
                    pile(s, X0 + .19, q + .13, z + .03, int(r.integers(3, 6)), 90 + float(r.uniform(-4, 4)), seed=int(r.integers(99)), w=.24, d=.22) ; q += .30
            else:
                e = v - (float(r.uniform(.05, .32)) if r.random() < .5 and not gap else 0); tomes(s, u, e, 0, z + .03, 90, seed=i * 7 + k, h=(.21, .355), d=.21, at=(X0 + .19, 0), gap=gap)
                if v - e > .2:
                    pile(s, X0 + .19, e + .12, z + .03, 2, 88, seed=i + k, w=.2, d=.2)
    [pile(s, x, y, z, n, a0, seed=q) for x, y, z, n, a0, q in ((-1.62, 1.28, 0, 7, 80, 3), (-1.35, 1.52, 0, 4, 20, 8), (-1.70, -1.25, 0, 5, 100, 5), (X0 + .17, -1.1, 2.86, 3, 90, 2), (X0 + .17, .9, 2.86, 4, 86, 6))]
    # sofas, table, rug, chest, lantern, small things
    sofa(s, .62, Y1 - .02, 3.1, 0, seed=2, cushions=[(-1.1, "#1f4e46"), (.35, "#b9822e"), (1.0, "#1f4e46")]); sofa(s, X1 - .02, -.15, 2.4, -90, seed=3, cushions=[(-.8, "#b9822e"), (.5, "#7a2420")]); rug(s, -.15, -.25, 1.75, 2.7, 0); z = tray_table(s, .72, .42, "table", rz=25)
    chest(s, .15, -1.62, 0, 180); pile(s, -.02, -1.62, .60, 3, 170, seed=11); s.put("brass_vase_01", .42, -1.66, .60, h=.24); s.put("vintage_oil_lamp", 1.86, 1.55, .40 + .0, h=.40) if False else None
    lantern(s, .30, .62, 1.92, "lamp", 34, chain=H - .14, r=.17, h=.50); slab(s, (.34, .34, .52), (-1.05, 1.66, 0), 0, cedar, bevel=.008); s.put("vintage_oil_lamp", -1.05, 1.66, .52, h=.36); s.lamp("lamp", (-1.05, 1.60, .92), 10, "#ffae5c", size=.05)
    s.put("fancy_picture_frame_01", 2.17, -.2, 1.62, rz=-90, h=.55); s.put("ornate_mirror_01", 2.16, -1.05, 1.55, rz=-90, h=.75) if False else None; s.put("vintage_grandfather_clock_01", 1.82, -1.62, 0, rz=180 + 30, h=1.95) if False else None
    carved_door(s, 1.37, -1.96, .95, 2.15); s.box(.7, -2.6, -.1, 2.1, -1.9, 0, s.pbr(textures("k03_floor"), .72, "#d8c6b0", bump=.22, key="lfloor"))
    s.world("#b4c8e4", 1.5, "sky", seen=1.0); s.lamp("sky", (.9, 1.80, 1.72), 85, "#c4d4ee", size=(1.25, 1.35), kind="AREA", to=(-.6, -1.0, .9)); s.lamp("sun", (0, 0, 0), 55, "#ffcf96", size=.6, kind="SUN", to=(-.80, -.50, -.30))
