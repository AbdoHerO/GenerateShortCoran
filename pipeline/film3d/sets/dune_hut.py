"""A small worn wooden hut alone between high dunes: outside in the last sun, inside bare boards and one small mat (film k08).
Light groups: sun (low, from the left), sky, moon and glim (for the night: the light of the hut from outside), lamp (an oil lamp inside), gaps (the light that comes in between the boards).
"match" = the same camera place as palace_hall "match" (inside, the camera looks along +y; the hut lies round 0, 0 with its door in the wall behind the camera)."""
from kit import *
from kit import _rot
from kit_k06 import boards
from kit_k08 import *

EXPOSURE, FLOOR = 1.0, 0.0
SHOTS = {
    "far": ((-15.0, -47.0, 7.2), (2.4, -1.0, 3.6), 40, 1.25),
    "path": ((3.3, -13.6, 1.35), (-.35, -3.0, 1.35), 40, 1.25),
    "door": ((-2.15, -6.55, 1.50), (.62, -3.4, 1.22), 42, 1.25),
    "match": ((0, -3.0, 1.42), (0, 6.0, 1.05), 58, 1.22),
    "mat": ((1.62, -1.95, 1.02), (-.62, .85, .74), 48, 1.25),
}
PROBES = [(x, y) for x in (-.8, .8) for y in (-2.0, -.4, 1.0)] + [(0, -4.4), (-2, -7), (1.5, -10), (-5, -20), (4, -16)]
CENTRE, RADIUS = [0, -6, 1], 14.0
X, Y0, Y1, H = 1.95, -3.45, 1.95, 2.35                               # the hut; the ground outside is .0 too; the door opening: x from -.42 to .52 in the wall y = -3.45, 2.0 high


def ground(X_, Y_):
    """A hollow between the dunes; the hut stands on its floor, the way to it comes from -y."""
    q = np.hypot((X_ + 0) / 1.0, (Y_ + 2.5) / 1.5); k = np.clip((q - 6.5) / 26, 0, 1); k = k * k * (3 - 2 * k); way = np.exp(-((X_ + .18 * (Y_ + 4)) / 5.5) ** 2) * np.clip((-Y_ - 4) / 6, 0, 1) * np.clip((58 + Y_) / 30, 0, 1); z = dunes(X_, Y_, 14.0, 46, 5, 24) * k * (1 - .80 * way) + 2.4 * k * np.clip(Y_ / 40, 0, 1.4)
    sm = .10 * np.sin(X_ * .55 + 1) * np.sin(Y_ * .4) + .03 * np.sin(X_ * 1.7 + Y_ * .8); ins = (np.abs(X_) < X + .02) & (Y_ > Y0 - .02) & (Y_ < Y1 + .02)
    return np.where(ins, -.03, z + sm * np.clip(q / 5 - .7, 0, 1) - .02)


def drifts(s, mat):
    """Sand that the wind heaped against the hut from outside: soft ends, cut exactly at the boards (nothing comes through)."""
    from kit_k04 import fast
    end = lambda a, h, w: 1 / (1 + np.exp((np.abs(a) - h) / w))    # noqa: E731
    for name, xs, ys, f in (("driftl", np.linspace(-X - 2.6, -X - .03, 90), np.linspace(-6.4, 4.2, 200), lambda x, y: .42 * np.exp(-((x + 2.30) / .72) ** 2) * end(y + .7 + .18 * np.sin(x * 2.1), 2.5, .30) * (1 + .12 * np.sin(y * 1.3))),
                            ("driftb", np.linspace(-4.2, 4.2, 170), np.linspace(Y1 + .03, Y1 + 2.8, 80), lambda x, y: .30 * np.exp(-((y - 2.45) / .75) ** 2) * end(x + .15 * np.sin(y * 2), 2.3, .30))):
        A, B = np.meshgrid(xs, ys, indexing="ij"); Z = ground(A, B) + f(A, B) - .012; n, k = A.shape; i = np.arange(n - 1)[:, None] * k + np.arange(k - 1)
        s.add(fast(name, np.stack([A, B, Z], -1).reshape(-1, 3), np.stack([i, i + k, i + k + 1, i + 1], -1).reshape(-1, 4), mat, True), "back")


def thatch(s, b, seed=6):
    """A steep straw roof with its gable to the front, over the flat planks: from far away the hut reads as a hut and never as a dark cube in the sand."""
    from kit_k04 import fast
    g = np.random.default_rng(seed); top, low, ex, ya, yb = 4.15, 2.45, X + .62, Y0 - .55, Y1 + .55; k = (top - low) / ex; nr = np.array([k, 1.0]) / math.hypot(k, 1)
    under = s.pbr("riet_01", .7, "#a5814a", key="thatchu", bump=1.0)
    for sg in (-1, 1):
        P = [(0, ya, top - .10), (sg * ex, ya, low - .10), (sg * ex, yb, low - .10), (0, yb, top - .10)]; s.mesh("thatchbase", P + [(x, y, z + .10) for x, y, z in P], [(0, 1, 2, 3), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], under)
    for col, key, n in (("#c39c5a", "straw1", 9000), ("#8f6d3c", "straw2", 7000), ("#d8b878", "straw3", 3500)):
        sg = g.choice([-1.0, 1.0], n); row = g.integers(0, 15, n) / 15 + g.uniform(-.012, .012, n); u = np.clip(row, 0, 1) * ex; L = g.uniform(.36, .62, n) * np.where(row > .88, .75, 1); y = g.uniform(ya - .03, yb + .03, n); da = g.normal(0, .10, n); w = g.uniform(.007, .014, n)
        u1 = u + L * np.cos(da) / math.hypot(1, k); y1 = y + L * np.sin(da); h0, h1 = .01 + g.uniform(0, .02, n), .035 + g.uniform(0, .05, n)
        at = lambda uu, yy, h: np.stack([sg * (uu + nr[0] * h), yy, top - k * uu + nr[1] * h], -1)    # noqa: E731
        V = np.concatenate([at(u, y - w, h0), at(u, y + w, h0), at(u1, y1 + w * .6, h1), at(u1, y1 - w * .6, h1)]); i = np.arange(n); s.add(fast(key, V, np.stack([i, i + n, i + 2 * n, i + 3 * n], -1), s.plain(key, col, .85), False), "back")
    for y, sd in ((Y0 - .03, 4), (Y1 + .03, 9)):                                                       # the boards of the two gables
        a = -X - .10; q = np.random.default_rng(sd)
        while a < X + .10:
            w = float(q.uniform(.13, .20)); c = a + w / 2; h = top - .12 - k * abs(c) - 2.40; slab(s, (w - .012, .026, max(h, .05)), (c, y, 2.40), 0, b, "back", .003); a += w
    for y in (ya + .10, yb - .10):                                                                     # the poles that carry it, a little too long
        for sg in (-1, 1):
            beam(s, (-sg * .14, y, top - .02), (sg * (ex + .10), y, low - .20), .045)


def beam(s, p, q, r):
    from kit_k04 import pipes
    pipes(s, [(np.linspace(p, q, 6), np.full(6, r))], s.pbr("rough_wood", 1.0, "#7a6148", key="thatchp", bump=.8), name="pole")


def build(s):
    ds = sand(s, "dsand", "#d39a5e", "#b47842", .17, .42); ring_field(s, ground, ds, (0, -6), 0, 420, 520, 340); drifts(s, ds)
    # the hut: grey boards with gaps, posts, a roof of planks and palm leaves, a door that hangs a little open
    b = s.pbr("weathered_planks", 1.5, "#b59a7c", key="hutb", bump=.8); b2 = s.pbr("old_planks_02", 1.3, "#a68a6a", key="hutb2", bump=.8); r = np.random.default_rng(4); door = (X - .42, X + .52)            # along the front wall (from the left as seen from outside)
    def planks(p, q, h0, h1, holes=(), seed=1):                     # noqa: E306   upright boards with gaps
        p, q = np.array(p, float), np.array(q, float); L = float(np.hypot(*(q - p))); d = (q - p) / L; an = math.degrees(math.atan2(d[1], d[0])); g = np.random.default_rng(seed); a = 0.0
        while a < L - .02:
            w = min(g.uniform(.13, .22), L - a); c = a + w / 2; hh = h0 + (h1 - h0) * c / L + g.uniform(-.05, .05); z0 = g.uniform(-.06, .03) if g.random() < .8 else g.uniform(.05, .3)
            hole = [k for k in holes if k[0] < c < k[1]]; o = p + d * c
            if not (hole and hole[0][2] <= 0 and hole[0][3] >= hh):
                zz = max([z0] + [k[3] for k in hole]); slab(s, (w - g.uniform(.006, .022), .026, hh - zz), (o[0], o[1], zz), an + g.uniform(-.6, .6), b if g.random() < .7 else b2, "back", .003, tilt=(0, g.uniform(-.6, .6)))
            a += w
    planks((-X, Y0), (X, Y0), H - .05, H + .12, [(door[0], door[1], 0, 2.0)], 2); planks((X, Y0), (X, Y1), H + .12, H + .12, [(3.4, 3.85, 1.2, 1.62)], 3); planks((X, Y1), (-X, Y1), H + .12, H - .05, (), 8); planks((-X, Y1), (-X, Y0), H - .05, H - .05, (), 5)
    w = s.pbr("rough_wood", 1.0, "#8d7458", key="hutp", bump=.8)
    for x in (-X + .05, X - .05):
        for y in (Y0 + .05, -.75, Y1 - .05):
            slab(s, (.10, .10, H + .1), (x, y, 0), float(r.uniform(-4, 4)), w, bevel=.01)
    for z in (.55, 1.75):
        s.box(-X, Y1 - .09, z, X, Y1 - .035, z + .08, w); s.box(-X + .02, Y0, z, -X + .075, Y1, z + .08, w); s.box(X - .075, Y0, z, X - .02, Y1, z + .08, w)
    [slab(s, (.09, Y1 - Y0 + .7, .10), (x, (Y0 + Y1) / 2, H + .02 + (x + X) / (2 * X) * .12), 0, w, bevel=.01) for x in (-1.6, -.55, .55, 1.6)]
    y = Y0 - .30
    while y < Y1 + .3:
        q = float(r.uniform(.14, .24)); slab(s, (2 * X + .6, q - .014, .026), (0, y + q / 2, H + .18), float(r.uniform(-.7, .7)), b2, tilt=(0, -1.75)); y += q
    lf = s.plain("dryleaf", "#8a7046", .9); V, F = [], []
    for _ in range(900):
        x, y = float(r.uniform(-X - .35, X + .35)), float(r.uniform(Y0 - .45, Y1 + .35)); a = float(r.normal(1.57, .5)); l = float(r.uniform(.35, .8)); z = H + .25 + (x + X) * .03 + float(r.uniform(0, .05)); e, f = math.cos(a) * l, math.sin(a) * l; n = len(V); V += [(x - f * .02, y + e * .02, z), (x + f * .02, y - e * .02, z), (x + e, y + f, z + float(r.uniform(-.06, .05)))]; F.append((n, n + 1, n + 2))
    s.mesh("roofleaves", V, F, lf)
    thatch(s, b)
    fr = s.pbr("rough_wood", 1.0, "#6f5a44", key="hutfr"); x0, x1 = -X + door[0], -X + door[1]
    for x in (x0 - .05, x1 + .05):
        slab(s, (.09, .13, 2.08), (x, Y0, 0), 0, fr, bevel=.008)
    slab(s, (x1 - x0 + .22, .13, .09), ((x0 + x1) / 2, Y0, 2.02), 0, fr, bevel=.008)
    # the door leaf is a thing of the film (k08_door: hinge at DOOR), so that it can open
    # inside: sand on the floor, one small mat, a nail with a water skin, an oil lamp on the ground
    s.box(-X, Y0, -.06, X, Y1, -.012, s.pbr("dirt_floor", 1.6, "#a9835a", key="hutfl", bump=.6)); mt = s.pbr("hessian_230", .30, "#f0bd72", key="mat8", bump=1.0); s.cloth(-.78, -.92, .78, .98, .004, mt, "back", 0, .006, 3); [s.box(-.78, yy, .012, .78, yy + .05, .016, s.plain("matline", "#7c3b26", .95)) for yy in (-.82, .82)]
    s.put("wooden_bucket_02", -1.55, 1.45, 0, h=.30)
    lathe(s, [(.001, 0), (.10, .01), (.15, .10), (.16, .18), (.10, .30), (.05, .34), (.055, .40), (.045, .41)], (1.52, 1.45, 0), s.pbr("clay_plaster", .5, "#b0673c", key="jar"), n=28, name="jar"); lampion(s, -1.32, 1.18, 0, "lamp")
    bg = s.pbr("rough_linen", .5, "#6e5a44", key="sack"); s.pillow(1.35, .55, -.02, .55, .40, .26, 20, bg, tilt=9)
    # tufts, a dead bush, stones outside
    scatter(s, "dry_branches_medium_01", [(-4.6, -6.6), (3.9, -5.9), (5.4, -10.2)], (.5, .9), seed=3, gz=lambda x, y: float(ground(np.array(x), np.array(y))), sink=.03)
    # light
    s.world("qwantani_sunset_puresky", .55, "sky", turn=150, seen=.9); s.lamp("sun", (0, 0, 0), 5.2, "#ffb26a", size=.7, kind="SUN", to=(.88, .30, -.30)); s.lamp("moon", (0, 0, 0), .42, "#9db9ff", size=.8, kind="SUN", to=(-.70, -.34, -.60)); s.lamp("glim", (.05, Y0 - .75, 1.05), 22, "#ffab58", size=.35, actors=False)      # by night the lamp of the hut shows from far: through the slits, and on the sand before the door
    for x, z0, z1 in ((.545, .08, 1.95), (-.445, .2, 1.9), (1.12, .3, 1.7), (-1.05, .15, 2.1), (-1.62, .5, 1.5)):
        s.glow(s.box(x - .014, Y0 - .036, z0, x + .014, Y0 - .032, z1, s.plain("none", "#000000")), "glim", "#40220c", 280)
    s.lamp("lamp", (-1.32, 1.18, .30), 16, "#ffb060", size=.03); s.lamp("gaps", (-X - 1.0, -.7, 1.9), 420, "#ffc48a", size=(4.6, 1.6), kind="AREA", to=(0, -.5, .7), actors=False)
    s.lamp("gaps", (0, -.5, H - .15), 26, "#ffcfa0", size=(2.4, 3.2), kind="AREA", to=(0, -.5, 0))
