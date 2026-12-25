"""Inside an old family car on the road: two seats in front, a bench behind. The land that goes by is a picture ring of the film (props_k04.py: drive). Front = +y, the driver sits at x = -.36. Day and night (film k04)."""
from kit_k04 import *
from kit_k04 import _rot

EXPOSURE, FLOOR, CENTRE, RADIUS = 2.4, 0.0, (0.0, -.3, .8), 2.4
SHOTS = {
    "front": ((.06, .70, 1.19), (-.03, -1.0, .97), 54, 1.18),
    "back": ((-.03, -1.12, 1.24), (-.03, 1.3, 1.02), 52, 1.18),
    "rear": ((-.10, -.10, 1.20), (.40, -1.12, .99), 50, 1.18),
}
PROBES = [(-.36, .0, 1.0), (.36, .0, 1.0), (-.38, -1.0, 1.0), (.38, -1.0, 1.0), (0, -1.0, 1.0), (-.36, .4, .8), (0, .3, .5), (0, -.7, .5)]


def seat(s, x, y, mat, trim, layer, w=.50):
    s.box(x - w / 2 + .03, y - .22, .05, x + w / 2 - .03, y + .22, .26, trim, layer, .02); s.box(x - w / 2, y - .27, .25, x + w / 2, y + .26, .45, mat, layer, .06); slab(s, (w, .15, .62), (x, y - .26, .38), 0, mat, layer, .06, tilt=(9, 0)); slab(s, (.27, .10, .17), (x, y - .385, 1.055), 0, mat, layer, .045, tilt=(7, 0)); [pipes(s, [(np.array([(x + d, y - .36, .95), (x + d, y - .375, 1.10)]), np.full(2, .007))], s._mats["chr"], layer, 6) for d in (-.06, .06)]


def build(s):
    s.plain("chr", "#8f9499", .25, .9); cloth = s.pbr("cotton_jersey", .35, "#5b5f63", key="carcloth"); plas, dark, head = s.plain("plas", "#26282b", .55), s.plain("cdark", "#121315", .6), s.pbr("rough_linen", .7, "#a39d90", key="headliner"); paint = s.plain("cpaint", "#8f979b", .35, .2); carpet = s.pbr("terry_cloth", .5, "#2b2c2e", key="carpet")
    s.box(-.80, -1.75, -.05, .80, 1.1, 0, carpet); s.box(-.12, -1.0, 0, .12, .75, .16, plas, "back", .04)
    for g in (-1, 1):
        a, b = sorted((g * .755, g * .82)); s.box(a, -1.75, 0, b, 1.1, .84, plas, "back"); s.box(*sorted((g * .735, g * .80))[:1], -1.4, .40, sorted((g * .735, g * .80))[1], .66, .72, s.pbr("cotton_jersey", .35, "#6c6a62", key="doorcl"), "back", .012); a, b = sorted((g * .70, g * .835)); s.box(a, -1.75, .83, b, 1.0, .875, plas, "back", .014)
        for y0, y1 in ((-.16, .22), (-1.12, -.78)):                 # arm rests and handles
            a, b = sorted((g * .67, g * .76)); s.box(a, y0, .60, b, y1, .655, dark, "back", .018)
        W = [(np.array([(g * .785, 1.0, .87), (g * .74, .72, 1.12), (g * .655, .42, 1.40)]), np.array([.036, .034, .034])), (np.array([(g * .785, -.40, .86), (g * .745, -.41, 1.12), (g * .665, -.42, 1.42)]), np.array([.045, .042, .042])), (np.array([(g * .785, -1.36, .86), (g * .72, -1.36, 1.14), (g * .64, -1.30, 1.41)]), np.array([.05, .06, .07])), (np.array([(g * .66, .44, 1.415), (g * .665, -.4, 1.44), (g * .64, -1.32, 1.42)]), np.full(3, .034)), (np.array([(g * .785, -.42, .88), (g * .785, .98, .88)]), np.full(2, .010))]; pipes(s, W, head, "back", 12, "pillar")
        s.box(*sorted((g * .60, g * .635))[:1], -1.75, .95, sorted((g * .60, g * .635))[1], -1.36, 1.40, head, "back") if False else None
    n = 15; xs = np.linspace(-.68, .68, n); ys = np.linspace(-1.42, .47, 16); X, Y = np.meshgrid(xs, ys, indexing="ij"); Z = 1.475 - .045 * (X / .68) ** 2 - .03 * ((Y + .45) / .95) ** 2; i = np.arange(n - 1)[:, None] * 16 + np.arange(15); s.add(fast("roof", np.stack([X, Y, Z], -1).reshape(-1, 3), np.stack([i, i + 1, i + 17, i + 16], -1).reshape(-1, 4), head, True), "back"); s.box(-.80, -1.6, 1.50, .80, .52, 1.53, paint, "back")
    s.box(-.68, -1.80, .90, .68, -1.36, .945, s.pbr("terry_cloth", .5, "#3a3835", key="shelfcl"), "back", .01); pipes(s, [(np.array([(-.70, -1.80, .95), (.70, -1.80, .95)]), np.full(2, .025)), (np.array([(-.60, -1.42, 1.40), (0, -1.42, 1.43), (.60, -1.42, 1.40)]), np.full(3, .03)), (np.array([(-.60, .455, 1.415), (0, .48, 1.445), (.60, .455, 1.415)]), np.full(3, .028))] + [(np.array([(g * .70, -1.80, .95), (g * .62, -1.42, 1.41)]), np.full(2, .035)) for g in (-1, 1)], head, "back", 12, "frame")
    # seats
    seat(s, -.36, 0, cloth, plas, "seats"); seat(s, .36, 0, cloth, plas, "seats"); s.box(-.70, -1.30, .10, .70, -.74, .45, cloth, "back", .06); [slab(s, (.68, .16, .60), (g * .35, -1.28, .40), 0, cloth, "back", .06, tilt=(10, 0)) for g in (-1, 1)]
    # dashboard, wheel, mirror
    s.box(-.78, .66, .50, .78, 1.08, .86, plas, "dash", .05); s.box(-.78, .72, .84, .78, 1.12, .885, dark, "dash", .02); s.box(-.62, .60, .78, -.10, .80, .955, dark, "dash", .04); s.box(-.13, .62, .16, .13, .90, .80, plas, "dash", .03); s.box(.16, .640, .52, .66, .665, .68, dark, "dash", .01); s.box(-.105, .612, .66, .105, .625, .72, s.plain("radio", "#0b0c0d", .3), "dash", .003)
    o = s.box(-.095, .609, .70, .045, .611, .713, None, "dash"); s.glow(o, "dash", "#ff9a3a", 5)
    for x, r in ((-.47, .062), (-.29, .062), (-.38, .03)):
        a = np.linspace(0, 6.283, 33)[:-1]; o = s.mesh("dial", [(x + r * math.cos(t), .597, .872 + r * math.sin(t) * (1 if r > .05 else 1)) for t in a], [tuple(range(32))], None, "dash"); s.glow(o, "dash", "#7fd6a0", .55); pipes(s, [(np.array([(x, .594, .872), (x + r * .6 * math.cos(2.2 + x * 3), .594, .872 + r * .6 * math.sin(2.2 + x * 3))]), np.full(2, .0022))], s.plain("needle", "#ff5030", .5), "dash", 5); s.box(x - .001, .5945, .872 + r * .75, x + .001, .596, .872 + r * .95, s._mats["chr"], "dash")
    for x in (-.70, -.02, .06, .70):                                 # air vents
        [s.box(x - .035, .612 if abs(x) < .1 else .655, .745 + .018 * i, x + .035, .63 if abs(x) < .1 else .672, .752 + .018 * i, s._mats["chr"] if i == 0 else dark, "dash") for i in range(3)]
    c, u, v = np.array([-.36, .40, .83]), np.array([1.0, 0, 0]), np.array([0, .42, .908]); a = np.linspace(0, 2 * np.pi, 41); pipes(s, [(c + .18 * (np.cos(a)[:, None] * u + np.sin(a)[:, None] * v), np.full(41, .015))], dark, "wheel", 12, "wheel"); pipes(s, [(np.array([c - v * .02 + np.cross(u, v) * 0, c + .172 * (math.cos(t) * u + math.sin(t) * v)]), np.array([.020, .013])) for t in (-.25, np.pi + .25, -np.pi / 2)] + [(np.array([c + np.array([0, .01, -.005]), (-.36, .66, .72)]), np.array([.035, .03]))], dark, "wheel", 10, "spoke"); o = slab(s, (.11, .03, .09), (-.36, .385, .79), 0, plas, "wheel", .012, tilt=(-25, 0))
    slab(s, (.23, .025, .065), (0, .50, 1.335), 0, dark, "dash", .012); slab(s, (.21, .002, .052), (0, .486, 1.341), 0, s.plain("mir", "#aab2bb", .03, 1.0), "dash"); pipes(s, [(np.array([(0, .52, 1.37), (0, .50, 1.43)]), np.full(2, .008))], dark, "dash", 6); [slab(s, (.30, .012, .10), (g * .34, .43, 1.345), 0, head, "dash", .01, tilt=(-65, 0)) for g in (-1, 1)]
    for g in (-1, 1):                                               # outer mirrors
        slab(s, (.16, .07, .10), (g * .93, .78, .93), 0, dark, "back", .02); slab(s, (.14, .003, .08), (g * .93, .742, .94), 0, s._mats["mir"], "back")
    s.box(-.80, 1.05, .80, .80, 2.1, .86, paint, "back", .04)          # the bonnet
    pipes(s, [(np.array([(0, .49, 1.33), (.004, .488, 1.24)]), np.full(2, .0015))], s._mats["chr"], "dash", 5); s.pillow(.004, .488, 1.20, .035, .02, .05, mat=s.plain("charm", "#2f6f86", .5), layer="dash")
    s.world("#b4c8dc", .8, "day", seen=1.0); s.lamp("day", (0, 1.7, 1.5), 16, "#dbe8f5", size=(1.3, .6), kind="AREA", to=(0, 0, .9)); s.lamp("day", (1.5, -.6, 1.3), 14, "#dbe8f5", size=(1.6, .5), kind="AREA", to=(0, -.6, .8)); s.lamp("day", (-1.5, -.6, 1.3), 14, "#dbe8f5", size=(1.6, .5), kind="AREA", to=(0, -.6, .8))
    s.lamp("sun", (3.2, 3.0, 3.4), 900, "#ffd9a0", size=.06, kind="SPOT", to=(-.05, -.5, .85), angle=30); s.lamp("dash", (-.36, .53, .90), .9, "#a8e0b8", size=.10); s.lamp("dash", (.0, .52, .72), .35, "#ffa050", size=.06); s.lamp("moon", (-3.4, 1.4, 3.4), 170, "#8fb2ff", size=.2, kind="SPOT", to=(.1, -.6, .85), angle=36)
    s.lamp("pass", (2.6, 1.6, 2.5), 240, "#ffb060", size=.1, kind="SPOT", to=(-.1, -.5, .9), angle=44)
