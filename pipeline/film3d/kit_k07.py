"""Building blocks of film k07 (a man hires a killer against himself; Las Vegas by night): wet asphalt with puddles, neon tubes, street lamps, traffic lights, town cars, a black pickup, motel and shop fronts, a far skyline of lights.

Used by the places office_grey, registry_office, hotel_lobby, home_street, hotel_lot, taco_lot, kitchen_run, red_crossing, bank_edge, diner_neon. No letters and no real brand anywhere: signs are arrows, stars, squares.
Same rules as kit.py: the Set `s` first, metres, degrees, z up.
"""
from kit_k04 import *  # noqa: F401,F403
from kit_k04 import _rot, car, fast, pipes  # noqa: F401


def T(P, rz, at):
    return _rot(P, rz, at)


# ------------------------------------------------------------------ ground
def wet(s, name="wetroad", tint="#7b8088", size=3.4, water=.50, soft=.07, dry=.55, bump=.6):
    """Asphalt after rain: dark, with smooth puddles between rough places (water = how much of it, 0..1)."""
    if name in s._mats:
        return s._mats[name]
    import stage
    m = s.pbr("asphalt_02", size, tint, rough=dry, bump=bump, key=name); N, L = stage.nodes(m); b = N["Principled BSDF"]; g = N.new("ShaderNodeNewGeometry"); n = N.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = .55; n.inputs["Detail"].default_value = 6; n.inputs["Roughness"].default_value = .58; L.new(g.outputs["Position"], n.inputs[0])
    r = N.new("ShaderNodeMapRange"); r.inputs[1].default_value, r.inputs[2].default_value = 1 - water - soft, 1 - water + soft; L.new(n.outputs[0], r.inputs[0]); q = N.new("ShaderNodeMapRange"); q.inputs[3].default_value, q.inputs[4].default_value = dry * .72, .055; L.new(r.outputs[0], q.inputs[0]); L.new(q.outputs[0], b.inputs["Roughness"])
    for nd in N:                                                    # still water has no grain
        if nd.type == "BUMP":
            k = N.new("ShaderNodeMapRange"); k.inputs[3].default_value, k.inputs[4].default_value = bump, .02; L.new(r.outputs[0], k.inputs[0]); L.new(k.outputs[0], nd.inputs["Strength"])
    b.inputs["Specular IOR Level"].default_value = .7; return m


def lines(s, L, z=.004, w=.10, col="#b9b6aa", layer="back"):
    """Painted lines on the ground: [(x0, y0, x1, y1), ...]."""
    m = s.plain("paintline" + col, col, .7)
    for x0, y0, x1, y1 in L:
        d = math.hypot(x1 - x0, y1 - y0); slab(s, (d, w, .003), ((x0 + x1) / 2, (y0 + y1) / 2, z), math.degrees(math.atan2(y1 - y0, x1 - x0)), m, layer, name="line")


def kerb(s, x0, y0, x1, y1, h=.14, mat=None, layer="back"):
    s.box(x0, y0, -.2, x1, y1, h, mat or s.pbr("concrete_floor_painted", 2.6, "#8f8c86", key="pavem"), layer, .02, "pavement")


# ------------------------------------------------------------------ light
def neon(s, pts, group, col, k=9.0, r=.018, layer="back", closed=False):
    """A glowing tube along points."""
    P = [tuple(p) for p in pts] + ([tuple(pts[0])] if closed else []); P = np.array(P, float); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; n = max(int(d[-1] / .05), 8); u = np.linspace(0, d[-1], n); Q = np.stack([np.interp(u, d, P[:, i]) for i in range(3)], -1); o = pipes(s, [(Q, np.full(n, r))], None, layer, 8, "neon"); return s.glow(o if not isinstance(o, list) else o[0], group, col, k)


def arc(cx, cz, r, a0, a1, y, n=24, sx=1.0):
    a = np.radians(np.linspace(a0, a1, n)); return [(cx + r * sx * math.cos(t), y, cz + r * math.sin(t)) for t in a]


def street_lamp(s, x, y, rz=0, h=6.0, group="sodium", power=260, col="#ff9c46", layer="back", angle=130, arm=1.3):
    """A street lamp: a steel pole, an arm to its +x side (before turning), a flat head that glows underneath."""
    st = s.plain("k7post", "#33373a", .5, .6); P = T([(0, 0, 0), (0, 0, h - .5), (arm * .25, 0, h - .08), (arm, 0, h)], rz, (x, y, 0)); pipes(s, [(P, np.array([.075, .05, .042, .036]))], st, layer, 12, "lamp post"); slab(s, (.26, .26, .05), (x, y, 0), rz, st, layer, .01); q = T([(arm + .22, 0, h - .06)], rz, (x, y, 0))[0]; slab(s, (.58, .22, .09), tuple(q), rz, st, layer, .025); o = slab(s, (.42, .16, .015), tuple(q - [0, 0, .016]), rz, None, layer); s.glow(o, group, col, 55)
    if power:
        s.lamp(group, tuple(q - [0, 0, .06]), power, col, size=.18, kind="SPOT", to=(q[0], q[1], 0), angle=angle, blend=.85)
    return q


def signal_head(s, at, rz=0, layer="back", k=26.0, groups=("red", "amber", "green")):
    """Three lenses in a black box, looking towards -y before turning."""
    bk = s.plain("sigbox", "#0b0c0d", .6); x, y, z = at; slab(s, (.36, .22, 1.06), (x, y, z - .53), rz, bk, layer, .02); slab(s, (.60, .02, 1.30), tuple(T([(0, .10, -.65)], rz, at)[0]), rz, bk, layer)
    for i, (g, c) in enumerate(zip(groups, ("#ff1c12", "#ffa21a", "#22ff86"))):
        c0 = np.array([0, -.116, .34 - .34 * i]); a = np.linspace(0, 2 * np.pi, 25)[:-1]; o = s.mesh("lens", T([(.125 * math.cos(t), c0[1], c0[2] + .125 * math.sin(t)) for t in a], rz, at), [tuple(range(24))], None, layer); s.glow(o, g, c, k); m = s.mesh("lensoff", T([(.128 * math.cos(t), c0[1] + .003, c0[2] + .128 * math.sin(t)) for t in a], rz, at), [tuple(range(24))], s.plain("lensoff" + c, ("#2a0705", "#2a1a05", "#04240f")[i], .2), layer)   # noqa: F841
        h = np.radians(np.linspace(-20, 200, 14)); V = T([(.135 * math.cos(t), y0, c0[2] + .135 * math.sin(t)) for y0 in (-.11, -.32) for t in h], rz, at); s.mesh("hood", V, [(j, j + 1, j + 15, j + 14) for j in range(13)], bk, layer)


def gantry(s, x, y, rz=0, reach=7.0, h=5.7, heads=(3.4, 6.6), layer="back", lit=(700, 260, 420)):
    """A traffic light on an arm over the road (the arm goes to its +x side, the lenses look towards -y before turning); lit = watts of the red, amber and green light it throws on the road."""
    st = s.plain("k7post", "#33373a", .5, .6); P = T([(0, 0, 0), (0, 0, h - .3), (.35, 0, h), (reach, 0, h + .12)], rz, (x, y, 0)); pipes(s, [(P, np.array([.13, .10, .085, .05]))], st, layer, 12, "gantry"); slab(s, (.42, .42, .10), (x, y, 0), rz, st, layer, .02)
    for i, d in enumerate(heads):
        p = T([(d, -.12, h - .55)], rz, (x, y, 0))[0]; signal_head(s, tuple(p), rz, layer); f = T([(0, -1, 0)], rz, (0, 0, 0))[0]
        for g, c, e in zip(("red", "amber", "green"), ("#ff2016", "#ff9a20", "#30ff8c"), lit):
            q = p + f * .5; s.lamp(g, tuple(q), e, c, size=.25, kind="SPOT", to=tuple(q + f * 9 - np.array([0, 0, 4.6])), angle=118, blend=.9)
    signal_head(s, tuple(T([(0, -.20, 3.2)], rz, (x, y, 0))[0]), rz, layer)


# ------------------------------------------------------------------ cars
def town_car(s, x, y, rz=0, col="#7d2a24", layer="cars", tail=None, head=None, z=0.0, power=0, k=(9, 26)):
    """A parked or waiting car (its front towards -y before turning); tail / head = light groups of its lamps; power = watts of its headlights."""
    car(s, x, y, z, rz, col, layer)
    for sg in (-1, 1):
        for g, y0, z0, h, c, e in ((tail, 2.170, .60, .17, "#ff1a10", k[0]), (head, -2.180, .565, .14, "#fff0d0", k[1])):
            if g:
                o = slab(s, (.31, .008, h), tuple(T([(sg * .63, y0, z0)], rz, (x, y, z))[0]), rz, None, layer, 0, "lampglow"); s.glow(o, g, c, e)
        if head and power:
            q, w = T([(sg * .6, -2.25, .64), (sg * .7, -14, .1)], rz, (x, y, z)); s.lamp(head, tuple(q), power, "#ffe8c4", size=.06, kind="SPOT", to=tuple(w), angle=54, blend=.7)
    if tail:
        q, w = T([(0, 2.4, .7), (0, 5, .2)], rz, (x, y, z)); s.lamp(tail, tuple(q), 9, "#ff2a18", size=(1.4, .2), kind="AREA", to=tuple(w))


def pickup(s, x=0, y=0, z=0.0, rz=0.0, col="#0d0e10", layer="back", name="truck"):
    """A big black pickup, 5.5 m long; its front looks towards -y before turning. Lens names as in kit_k04.car (lens#fff.. in front, lens#7a.. behind)."""
    if "paint" + col not in s._mats:
        m = s.plain("paint" + col, col, .22, .2); b = m.node_tree.nodes["Principled BSDF"]; b.inputs["Coat Weight"].default_value = .8; b.inputs["Coat Roughness"].default_value = .05
    m, gl, bk, ch, rb = s._mats["paint" + col], s.plain("carglass", "#07090b", .05), s.plain("carblack", "#101113", .32), s.plain("chrome2", "#a9adb2", .2, .9), s.plain("tyre", "#131314", .32); at = (x, y, z); hw = lambda h: .985 if h < .62 else .985 - .03 * (h - .62) / .5 if h < 1.12 else .945 - (h - 1.12) * .30   # noqa: E731
    def ext(poly, bevel=.04, mat=m):                                 # noqa: E306   a side outline [(length, height)] pulled across the car
        n = len(poly); P = [(sg * hw(h), l, h) for sg in (-1, 1) for l, h in poly]; F = [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(i, n + i, n + (i + 1) % n, (i + 1) % n) for i in range(n)]; o = s.mesh(name, T(P, rz, at), F, mat, layer, smooth=True); v = o.modifiers.new("b", "BEVEL"); v.width = bevel; v.segments = 3; v.limit_method = "ANGLE"; v.angle_limit = rad(18); w = o.modifiers.new("w", "WEIGHTED_NORMAL"); w.keep_sharp = False
    ext([(-2.66, .46), (-2.74, .62), (-2.72, .98), (-2.58, 1.12), (-1.30, 1.20), (.95, 1.20), (.95, .46)], .05); ext([(.98, .52), (.98, 1.20), (2.70, 1.20), (2.74, .60), (2.66, .52)], .035); ext([(-1.36, 1.17), (-.62, 1.80), (-.36, 1.87), (.62, 1.87), (.80, 1.80), (.93, 1.17)], .05)
    bx = lambda x0, y0, z0, x1, y1, z1, mat, bv=.006: slab(s, (x1 - x0, y1 - y0, z1 - z0), tuple(T([((x0 + x1) / 2, (y0 + y1) / 2, z0)], rz, at)[0]), rz, mat, layer, bv)   # noqa: E731
    bx(-.80, 1.10, 1.02, .80, 2.60, 1.215, bk, 0); bx(-.95, 1.02, 1.19, -.80, 2.68, 1.235, bk, .01); bx(.80, 1.02, 1.19, .95, 2.68, 1.235, bk, .01)          # the open back
    for q in ([(-1.12, 1.235), (-.60, 1.70), (-.10, 1.77), (-.10, 1.235)], [(-.03, 1.235), (-.03, 1.77), (.60, 1.775), (.72, 1.70), (.78, 1.235)]):
        for sg in (-1, 1):
            s.mesh("glass_side", T([(sg * (hw(h) + .007), l, h) for l, h in q], rz, at), [(0, 1, 2, 3)], gl, layer)
    for a, b, c, d in (((-1.325, 1.205), (-.645, 1.785), .86, .74), ((.932, 1.235), (.812, 1.765), .84, .74)):
        n = np.array([a[1] - b[1], b[0] - a[0]]); n = n / np.hypot(*n) * .010 * (1 if a[0] < 0 else -1); n = n if (n[0] < 0) == (a[0] < 0) else -n; s.mesh("glass_fr", T([(-c, a[0] + n[0], a[1] + n[1]), (c, a[0] + n[0], a[1] + n[1]), (d, b[0] + n[0], b[1] + n[1]), (-d, b[0] + n[0], b[1] + n[1])], rz, at), [(0, 1, 2, 3)], gl, layer)
    bx(-1.0, -2.86, .44, 1.0, -2.68, .66, ch, .04); bx(-1.0, 2.70, .50, 1.0, 2.86, .68, ch, .04); bx(-.60, -2.765, .70, .60, -2.72, 1.02, bk); [bx(-.58, -2.775, .735 + i * .07, .58, -2.755, .755 + i * .07, ch, 0) for i in range(4)]; bx(-.26, 2.855, .54, .26, 2.872, .65, s.plain("plate", "#c9c7bd", .5)); bx(-.24, -2.875, .49, .24, -2.858, .60, s._mats["plate"])
    for sg in (-1, 1):
        for y0, y1, z0, z1, c, a, b in ((-2.775, -2.70, .74, .98, "#fff1d6", .63, .93), (2.70, 2.762, .74, 1.10, "#7a120c", .80, .955)):
            a, b = sorted((sg * a, sg * b)); bx(a, y0, z0, b, y1, z1, s.plain("lens" + c, c, .15), .012)
        bx(sg * 1.06 - .09, -1.08, 1.20, sg * 1.06 + .09, -.94, 1.42, bk, .03); [bx(sg * .985 - .014, l, 1.02, sg * .985 + .014, l + .17, 1.045, ch, .004) for l in (-.32, .52)]; [bx(sg * .978 - .006, l - .005, .52, sg * .978 + .006, l + .005, 1.20, bk, 0) for l in (-1.10, -.06, .84)]; bx(sg * 1.0 - .04, -1.25, .42, sg * 1.0 + .04, 1.0, .48, bk, .015)
        for l in (-1.78, 1.78):
            for q, d, mt, w in ((.47, .992, bk, .012), (.40, 1.007, rb, .27), (.22, 1.016, ch, .05), (.09, 1.032, bk, .03)):
                n = 30; a = np.arange(n) * 2 * np.pi / n; P = [(sg * (d - w * k), l + q * math.cos(t), max(.40 + q * math.sin(t), .40 if q == .47 else -9)) for k in (0, 1) for t in a]; s.mesh("wheel", T(P, rz, at), [tuple(range(n)) if sg > 0 else tuple(range(n - 1, -1, -1)), tuple(range(2 * n - 1, n - 1, -1)) if sg > 0 else tuple(range(n, 2 * n))] + [(i, n + i, n + (i + 1) % n, (i + 1) % n) for i in range(n)], mt, layer)
    bx(-.75, -2.4, .30, .75, 2.5, .48, bk, 0)                        # the dark underside


# ------------------------------------------------------------------ houses
def pane(s, x0, x1, z0, z1, y, group=None, col="#ffc890", k=2.0, bars=1, frame="#2c2f33", layer="back", curtain_=None, depth=.05, sash=True):
    """A window on a wall that looks towards -y (y = the wall): frame, dark or lit glass."""
    f = s.plain("pf" + frame, frame, .5); g = s.box(x0, y - .012, z0, x1, y - .006, z1, s.plain("panedark", "#0a0e14", .12), layer, 0, "pane")
    if group:
        s.glow(g, group, col, k)
    for a, b, c, d in ((x0 - .05, z0 - .05, x1 + .05, z0), (x0 - .05, z1, x1 + .05, z1 + .05), (x0 - .05, z0, x0, z1), (x1, z0, x1 + .05, z1), *[(x0 + (x1 - x0) * (i + 1) / (bars + 1) - .02, z0, x0 + (x1 - x0) * (i + 1) / (bars + 1) + .02, z1) for i in range(bars)], *(((x0, (z0 + z1) / 2 - .02, x1, (z0 + z1) / 2 + .02),) if sash else ())):
        s.box(a, y - depth, b, c, y, d, f, layer, 0, "pf")


def block(s, x0, x1, y, h, col, depth=9.0, rows=3, step=2.6, z0=1.0, group="win", lit=.2, seed=1, layer="back", w=1.15, wh=1.5, up=3.0, shop=None, cornice=True):
    """A town house that looks towards -y with rows of windows, a few of them lit; shop = colour of a lit shop front in the ground floor."""
    r = np.random.default_rng(seed); m = s.pbr("painted_plaster_wall", 3.0, col, key="blk" + col); s.box(x0, y, -.3, x1, y + depth, h, m, layer, 0, "block"); tr = s.plain("trim" + col, "#6b655c", .8)
    if cornice:
        s.box(x0 - .1, y - .22, h - .35, x1 + .1, y, h - .05, tr, layer); s.box(x0, y - .08, 3.3, x1, y, 3.5, tr, layer)
    n = max(int((x1 - x0 - .8) / step), 1); a = (x1 - x0 - n * step) / 2 + (step - w) / 2
    for j in range(rows):
        z = z0 + j * up
        if j == 0 and shop:
            pane(s, x0 + .5, x1 - 1.7, .5, 2.7, y, "shop", shop, 1.1, 3, layer=layer, sash=False); pane(s, x1 - 1.4, x1 - .5, .05, 2.7, y, "shop", shop, .8, 0, layer=layer, sash=False); continue
        if z + wh > h - .5:
            break
        for i in range(n):
            q = r.random(); pane(s, x0 + a + i * step, x0 + a + i * step + w, z, z + wh, y, group if q < lit else None, ("#ffc27c", "#ffdcaa", "#ffb060", "#cfe0ff")[int(r.integers(4))], float(r.uniform(.5, 2.0)), layer=layer)


def skyline(s, y=170, x0=-170, x1=170, n=46, seed=3, group="city", layer="back", hi=52, k=3.2):
    """The far town: dark towers with rows of small lights and coloured crowns (no letters)."""
    r = np.random.default_rng(seed); d = s.plain("tower", "#07090f", .9); V, F, C = [], [], {}; cols = ("#ffb866", "#ffd9a0", "#ff5a7a", "#5fb8ff", "#c07cff", "#ffe07a")
    for i in range(n):
        x = float(r.uniform(x0, x1)); w = float(r.uniform(7, 17)); h = float(r.uniform(9, hi) * (1 - .55 * abs(x / max(abs(x0), abs(x1))))); yy = y + float(r.uniform(-24, 30)); s.box(x - w / 2, yy, -3, x + w / 2, yy + 8, h, d, layer, 0, "tower"); c = cols[int(r.integers(6))]; Q = C.setdefault(c, []); kx, kz = int(w / 1.6), int(h / 2.6)
        for a in range(kx):
            for b in range(1, kz):
                if r.random() < .30:
                    u, v = x - w / 2 + .5 + a * 1.6, b * 2.6; Q.append((u, yy - .1, v, .55, .8))
        if r.random() < .55:
            C.setdefault(cols[int(r.integers(2, 6))], []).append((x - w / 2, yy - .15, h - 1.2, w, .8))
    for c, Q in C.items():
        V = np.array([p for u, yy, v, w, h in Q for p in ((u, yy, v), (u + w, yy, v), (u + w, yy, v + h), (u, yy, v + h))]); o = fast("lights", V, np.arange(len(V)).reshape(-1, 4)); s.add(o, layer); s.glow(o, group, c, k)


def bin_(s, x, y, z=0.0, h=1.02, col="#2f4a3c", layer="bin", rz=0, lid=False, fill=True):
    """A plastic bin on wheels, open (or with its lid)."""
    m, d = s.plain("bin" + col, col, .5), s.plain("binin", "#0c0d0c", .9); w0, w1, d0, d1 = .23, .29, .24, .33; at = (x, y, z); t = .018
    P = lambda a, b, zz, k=0: [(-a + k, -b + k, zz), (a - k, -b + k, zz), (a - k, b - k, zz), (-a + k, b - k, zz)]   # noqa: E731
    V = T(P(w0, d0, .04) + P(w1, d1, h) + P(w1, d1, h, t) + P(w0, d0, .16, t), rz, at); s.mesh("bin", V, [(3, 2, 1, 0)] + [(i, (i + 1) % 4, 4 + (i + 1) % 4, 4 + i) for i in range(4)] + [(4 + i, 4 + (i + 1) % 4, 8 + (i + 1) % 4, 8 + i) for i in range(4)] + [(8 + i, 8 + (i + 1) % 4, 12 + (i + 1) % 4, 12 + i) for i in range(4)] + [(12, 13, 14, 15)], m, layer)
    for sg in (-1, 1):
        slab(s, (.62, .045, .05), tuple(T([(0, sg * (d1 + .01), h - .05)], rz, at)[0]), rz, m, layer, .01); slab(s, (.05, .16, .16), tuple(T([(sg * .24, d0 - .02, 0)], rz, at)[0]), rz, d, layer, .04)
    if lid:
        slab(s, (.64, .74, .05), tuple(T([(0, 0, h)], rz, at)[0]), rz, m, layer, .02)
    elif fill:
        r = np.random.default_rng(3)
        for i in range(7):
            q = T([(r.uniform(-.15, .15), r.uniform(-.18, .18), h - .42 + r.uniform(-.05, .05))], rz, at)[0]; s.pillow(q[0], q[1], q[2], .30, .26, .16, rz=float(r.uniform(0, 180)), mat=s.plain("bag%d" % (i % 3), ("#15171a", "#c9c4b6", "#3a3f46")[i % 3], .35), layer=layer)


def palms(s, P, h=(6.5, 9.0), seed=1, layer="back"):
    from kit_k08 import palm
    r = np.random.default_rng(seed); [palm(s, x, y, 0, float(r.uniform(*h)), seed + i, layer, 20, 2.3) for i, (x, y) in enumerate(P)]


def chair(s, x, y, rz=0, z=0.0, layer="back", col="#2a2d31"):
    """A simple office chair as part of the place (one sits facing -y before turning)."""
    m, k = s.pbr("rough_linen", .5, col, key="k7ch" + col), s.plain("k7blk", "#131416", .5); at = (x, y, z); q = lambda *p: tuple(T([p], rz, at)[0])   # noqa: E731
    slab(s, (.48, .46, .07), q(0, 0, .43), rz, m, layer, .03); slab(s, (.44, .06, .52), q(0, .26, .56), rz, m, layer, .03, tilt=(-8, 0)); slab(s, (.05, .05, .36), q(0, 0, .08), rz, k, layer); [slab(s, (.56, .05, .035), q(0, 0, .055), rz + a, k, layer, .01) for a in (0, 72, 144)]
