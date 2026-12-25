"""Building blocks of film k06 (« سر مزرعة لابورت »): America and Norway about 1900. Weather boards, shingle roofs, sash windows, a veranda, rail fences, a barn, oil lamps, iron stoves, coats on hooks.

Used by the places prairie_farm, burnt_farm, farm_kitchen, farm_upstairs, prairie_station, norway_fjord, ship_deck_fog, chicago_candy_shop, case_office_1900, courthouse_1908, shadow_sheet.
Same rules as kit.py: the Set `s` first, metres, degrees, z up. A wall goes from p to q with its face on the left of the way.
"""
from kit_k04 import *  # noqa: F401,F403
from kit_k04 import _rot


def basis(p, q):
    """Along the wall, out of its face, its length."""
    p, q = np.array(p, float), np.array(q, float); L = float(np.hypot(*(q - p))); d = (q - p) / L; return p, d, np.array([-d[1], d[0]]), L


def free(L, holes, z0, z1):
    """The pieces of 0..L that no hole [(from, to, low, high)] cuts between z0 and z1."""
    out, a = [], 0.0
    for b, c, lo, hi in sorted(holes):
        if hi > z0 + 1e-3 and lo < z1 - 1e-3:
            if b - a > .02:
                out.append((a, b))
            a = max(a, c)
    return out + ([(a, L)] if L - a > .02 else [])


# ------------------------------------------------------------------ wooden houses
def boards(s, p, q, h, mat, holes=(), z0=0.0, pitch=.15, layer="back", top=None, inner=True):
    """Weather boards that lie over each other; top(z) = the piece (from, to) of the wall that is left at height z (a gable)."""
    p, d, n, L = basis(p, q); V, F = [], []
    for k in range(int(math.ceil((h - z0) / pitch))):
        a0 = z0 + k * pitch; a1 = min(a0 + pitch, h); T = top((a0 + a1) / 2) if top else (0, L)
        for a, b in free(L, holes, a0, a1):
            a, b = max(a, T[0]), min(b, T[1])
            if b - a < .02:
                continue
            i = len(V); f = lambda u, o, z: (*(p + d * u + n * o), z)   # noqa: E731
            V += [f(a, .026, a0), f(b, .026, a0), f(b, .008, a1 + .01), f(a, .008, a1 + .01), f(a, 0, a0), f(b, 0, a0)]; F += [(i, i + 1, i + 2, i + 3), (i + 4, i + 5, i + 1, i)]
    s.add(fast("boards", V, F, mat), layer)
    if inner and not top:
        s.wall(tuple(p), tuple(p + d * L), h, mat, holes=list(holes), t=.14, layer=layer, z0=z0)


def shingles(s, o, u, v, n=None, w=.20, lay=.19, cols=("#3c3834", "#5a544c"), layer="back", seed=1, name="shingle", sag=0.0):
    """A roof side: corner o, u = along the eaves, v = up the slope; wooden shingles, every one a little different."""
    o, u, v = (np.array(q, float) for q in (o, u, v)); U, V_ = np.linalg.norm(u), np.linalg.norm(v); eu, ev = u / U, v / V_; en = np.cross(eu, ev); en = en if en[2] > 0 else -en; r = np.random.default_rng(seed); P, F = [], []
    for k in range(int(V_ / lay) + 1):
        a = -r.uniform(0, w); y0 = k * lay
        while a < U:
            c = w * r.uniform(.6, 1.35); x0, x1 = max(a, 0), min(a + c - .008, U); y1 = min(y0 + lay * 1.6, V_); j = r.uniform(-.012, .012)
            if x1 - x0 > .02 and y1 > y0 + .02:
                i = len(P); q = lambda x, y, z: o + eu * x + ev * y + en * z   # noqa: E731
                P += [q(x0, y0 + j, .030), q(x1, y0 + j, .030), q(x1, y1, .006), q(x0, y1, .006), q(x0, y0 + j, .012), q(x1, y0 + j, .012)]; F += [(i, i + 1, i + 2, i + 3), (i + 4, i + 5, i + 1, i)]
            a += c
    s.add(fast(name, P, F, leaf_mat(s, "roof" + cols[0], *cols, trans=0.0, rough=.92)), layer); s.mesh("roofbase", [o, o + u, o + u + v, o + v, o - en * .05, o + u - en * .05, o + u + v - en * .05, o + v - en * .05], [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)], s.plain("roofbase", "#2c2723", .95), layer)


def sash(s, p, q, a, z0, w=.95, h=1.5, group=None, col="#ffc27a", power=2.2, trim="#cfc8b8", layer="back", curtains=True, dark="#0a0e13", proud=.03, bars=2, seed=1):
    """An up-and-down window on the outside of a wall p..q, its left edge a metres along: boards round it, two sashes, a dark pane, or (group) a curtain with a lamp behind it."""
    p, d, n, _ = basis(p, q); ang = math.degrees(math.atan2(d[1], d[0])); m = s.plain("trim" + trim, trim, .55); T = lambda u, o, z: (*(p + d * (a + u) + n * (o + .031)), z)   # noqa: E731   in front of the boards
    def bar(u0, u1, zz0, zz1, o0, o1, mm=m, bv=.004):                 # noqa: E306
        c = T((u0 + u1) / 2, (o0 + o1) / 2, zz0); return slab(s, (u1 - u0, abs(o1 - o0), zz1 - zz0), c, ang, mm, layer, bv, "sash")
    bar(-.11, 0, z0 - .04, z0 + h + .02, -.03, .025); bar(w, w + .11, z0 - .04, z0 + h + .02, -.03, .025); bar(-.14, w + .14, z0 + h, z0 + h + .13, -.03, .04); bar(-.15, w + .15, z0 - .09, z0 - .04, -.03, .08)
    f = .042
    for zz0, zz1, o in ((z0, z0 + h / 2 + .02, .004), (z0 + h / 2 - .02, z0 + h, .018)):
        bar(0, f, zz0, zz1, o, o + .03); bar(w - f, w, zz0, zz1, o, o + .03); bar(0, w, zz0, zz0 + f, o, o + .03); bar(0, w, zz1 - f, zz1, o, o + .03)
        for i in range(1, bars):
            bar(w * i / bars - .011, w * i / bars + .011, zz0, zz1, o + .004, o + .024)
    if group:                                                      # the lamp-lit cloth, folds and a dark gap in the middle
        k = 60; u = np.linspace(0, 1, k); r = np.random.default_rng(seed); o1 = .002 + .004 * np.sin(u * 44 + r.uniform(0, 6)) + .0025 * np.sin(u * 91); P = [T(uu * w, oo, z) for z in (z0, z0 + h) for uu, oo in zip(u, o1)]; o = s.mesh("litcurtain", P, [(i, i + 1, k + i + 1, k + i) for i in range(k - 1)], None, layer, True); s.glow(o, group, col, power)
        return [T(0, .06, z0), T(w, .06, z0), T(w, .06, z0 + h), T(0, .06, z0 + h)]
    bar(0, w, z0, z0 + h, -.005, .001, s.plain("pane" + dark, dark, .08), 0)
    if curtains:
        cm = s.plain("paleC", "#6d675c", .9); r = np.random.default_rng(seed); e = r.uniform(.16, .3) * w
        for u0, u1 in ((f, e), (w - e, w - f)):
            bar(u0, u1, z0 + f, z0 + h - f, .001, .0035, cm, 0)


def post(s, x, y, z0, z1, mat, layer="back", w=.12, base=.17):
    """A turned veranda post: square foot, chamfered middle, square head."""
    lathe(s, [(w * .55, z0 + .55), (w * .62, z0 + .60), (w * .42, z0 + .68), (w * .46, (z0 + z1) / 2), (w * .40, z1 - .42), (w * .60, z1 - .34), (w * .55, z1 - .30)], (x, y, 0), mat, layer, 18, name="post"); s.box(x - w / 2, y - w / 2, z0, x + w / 2, y + w / 2, z0 + .56, mat, layer, .01); s.box(x - w / 2, y - w / 2, z1 - .32, x + w / 2, y + w / 2, z1, mat, layer, .01); s.box(x - base / 2, y - base / 2, z0, x + base / 2, y + base / 2, z0 + .10, mat, layer, .01)


def rail(s, a, b, z, mat, layer="back", h=.78, gap=.115):
    """A veranda rail between two points with turned bars."""
    a, b = np.array(a, float), np.array(b, float); L = np.hypot(*(b - a)); d = (b - a) / L; ang = math.degrees(math.atan2(d[1], d[0])); c = (a + b) / 2; slab(s, (L, .075, .05), (*c, z + h), ang, mat, layer, .01, "rail"); slab(s, (L, .05, .045), (*c, z + .12), ang, mat, layer, .008, "rail"); n = max(2, int(L / gap))
    pipes(s, [(np.array([(*(a + d * L * (i + .5) / n), z + zz) for zz in (.13, .28, .40, .55, h)]), np.array([.013, .019, .011, .018, .012])) for i in range(n)], mat, layer, 8, "baluster")


def plank_floor(s, x0, y0, x1, y1, z, mat, layer="back", w=.14, axis="y", t=.035, seed=1):
    """Loose boards beside each other (veranda, pier, deck, platform); axis = the way they lie."""
    r = np.random.default_rng(seed); a0, a1 = (x0, x1) if axis == "y" else (y0, y1); n = int((a1 - a0) / w); V, F = [], []
    for i in range(n):
        u0, u1 = a0 + i * w + .004, a0 + (i + 1) * w - .004; zz = z + r.uniform(-.004, .004); e0, e1 = r.uniform(-.02, .02, 2); b0, b1 = (y0 + e0, y1 + e1) if axis == "y" else (x0 + e0, x1 + e1); k = len(V)
        Q = [(u0, b0), (u1, b0), (u1, b1), (u0, b1)] if axis == "y" else [(b0, u0), (b1, u0), (b1, u1), (b0, u1)]; V += [(*c, zz) for c in Q] + [(*c, zz - t) for c in Q]; F += [(k, k + 1, k + 2, k + 3), (k + 7, k + 6, k + 5, k + 4)] + [(k + j, k + 4 + j, k + 4 + (j + 1) % 4, k + (j + 1) % 4) for j in range(4)]
    s.add(fast("planks", V, F, mat), layer)


def fence(s, pts, gz, mat, layer="back", h=1.15, step=2.4, rails=3, seed=1, lean=4, missing=0.0):
    """A split-rail farm fence along points on uneven ground; old: posts lean, a rail may hang."""
    r = np.random.default_rng(seed); P = np.array(pts, float); D = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; n = max(1, int(round(D[-1] / step))); Q = [np.array([np.interp(t, D, P[:, 0]), np.interp(t, D, P[:, 1])]) for t in np.linspace(0, D[-1], n + 1)]; Q = [np.array([*q, float(gz(*q))]) for q in Q]; ways = []; top = []
    for q in Q:
        k = np.array([r.normal(0, lean), r.normal(0, lean)]) / 100; w = r.uniform(.05, .068); a = r.uniform(0, 90); slab(s, (w * 2, w * 1.8, h + .25 + r.uniform(-.05, .08)), (q[0], q[1], q[2] - .25), a, mat, layer, .012, "fpost", (math.degrees(k[0]), math.degrees(k[1]))); top.append(q + [k[1] * h, -k[0] * h, 0])
    for i in range(len(Q) - 1):
        for j in range(rails):
            if r.random() < missing:
                continue
            z = h * (.24 + .66 * j / max(rails - 1, 1)); a, b = Q[i] * (1 - z / h) + top[i] * (z / h), Q[i + 1] * (1 - z / h) + top[i + 1] * (z / h); a[2] = Q[i][2] + z + r.normal(0, .02); b[2] = Q[i + 1][2] + z + r.normal(0, .02); t = np.linspace(-.03, 1.03, 6)[:, None]; ways.append((a + (b - a) * t + r.normal(0, .010, (6, 3)) - [0, 0, .02] * np.sin(t * np.pi), np.full(6, r.uniform(.034, .046))))
    P, F = tubes(ways, 6, seed, .10); s.add(fast("frail", P, F, mat, True), layer)


def gable_house(s, x0, y0, x1, y1, z0, h, rise, mat, trim, ridge="x", over=.35, roof=("#3c3834", "#5a544c"), holes=None, layer="back", seed=1, front_layer=None):
    """Four boarded walls and a shingled gable roof. holes = {"s"|"n"|"e"|"w": [...]} along the wall seen from outside, from its left end."""
    holes = holes or {}; C = {"s": ((x0, y0), (x1, y0)), "e": ((x1, y0), (x1, y1)), "n": ((x1, y1), (x0, y1)), "w": ((x0, y1), (x0, y0))}
    for k, (l, r_) in C.items():                                    # seen from outside: l = left end; the face looks out when the way goes from right to left
        L = math.hypot(r_[0] - l[0], r_[1] - l[1]); boards(s, r_, l, z0 + h, mat, [(L - b, L - a, c, d) for a, b, c, d in holes.get(k, [])], z0, layer=layer)
        for c in (l, r_):
            slab(s, (.13, .13, h), (*c, z0), 0, trim, layer, .01, "corner")
        if (ridge == "x") == (k in "ew"):
            boards(s, r_, l, z0 + h + rise, mat, [], z0 + h, layer=layer, top=lambda z, L=L: (L * (z - z0 - h) / rise / 2, L - L * (z - z0 - h) / rise / 2)); p, d, n, _ = basis(r_, l); s.mesh("gable", [(*(p + d * u - n * .01), z) for u, z in ((0, z0 + h), (L, z0 + h), (L / 2, z0 + h + rise))], [(0, 1, 2)], mat, layer)
    X0, Y0, X1, Y1 = x0 - over, y0 - over, x1 + over, y1 + over
    if ridge == "x":
        W = (y1 - y0) / 2; k = rise / W; e = z0 + h - over * k; ym = (y0 + y1) / 2; top = rise + over * k
        shingles(s, (X0, Y0, e), (X1 - X0, 0, 0), (0, ym - Y0, top), cols=roof, layer=layer, seed=seed); shingles(s, (X0, Y1, e), (X1 - X0, 0, 0), (0, ym - Y1, top), cols=roof, layer=layer, seed=seed + 1); s.box(X0, ym - .07, e + top - .02, X1, ym + .07, e + top + .05, trim, layer, .02)
        for x in (X0, X1):
            for y in (Y0, Y1):
                bargeboard(s, (x, y, e), (x, ym, e + top), trim, layer)
        for y in (Y0, Y1):
            s.box(X0, y - .03, e - .14, X1, y + .03, e + .02, trim, layer, .006)
    else:
        W = (x1 - x0) / 2; k = rise / W; e = z0 + h - over * k; xm = (x0 + x1) / 2; top = rise + over * k
        shingles(s, (X0, Y0, e), (0, Y1 - Y0, 0), (xm - X0, 0, top), cols=roof, layer=layer, seed=seed); shingles(s, (X1, Y0, e), (0, Y1 - Y0, 0), (xm - X1, 0, top), cols=roof, layer=layer, seed=seed + 1); s.box(xm - .07, Y0, e + top - .02, xm + .07, Y1, e + top + .05, trim, layer, .02)
        for y in (Y0, Y1):
            for x in (X0, X1):
                bargeboard(s, (x, y, e), (xm, y, e + top), trim, layer)
        for x in (X0, X1):
            s.box(x - .03, Y0, e - .14, x + .03, Y1, e + .02, trim, layer, .006)
    return e, top


def bargeboard(s, a, b, mat, layer="back", w=.18, t=.045):
    """A board along the slope of a gable, from a (low) to b (high)."""
    a, b = np.array(a, float), np.array(b, float); d = b - a; o = np.array([0, 1.0, 0]) if abs(d[1]) < 1e-6 else np.array([1.0, 0, 0]); P = [q + o * k * t / 2 + np.array([0, 0, z]) for q in (a, b) for k in (-1, 1) for z in (-w, .05)]; s.mesh("barge", P, [(0, 1, 3, 2), (6, 7, 5, 4), (0, 4, 5, 1), (2, 3, 7, 6), (1, 5, 7, 3), (0, 2, 6, 4)], mat, layer)


def chimney(s, x, y, z0, z1, layer="back", w=.62, tint="#8a6a5c"):
    m = s.pbr("brick_wall_10", 1.5, tint, key="chim" + tint); s.box(x - w / 2, y - w / 2, z0, x + w / 2, y + w / 2, z1, m, layer, .01); s.box(x - w / 2 - .06, y - w / 2 - .06, z1 - .24, x + w / 2 + .06, y + w / 2 + .06, z1 - .12, m, layer, .01); s.box(x - w * .32, y - w * .32, z1, x + w * .32, y + w * .32, z1 + .02, s.plain("soot", "#0c0b0b", .95), layer)


def panel_door(s, x, y, z0=0.0, w=.92, h=2.06, rz=0.0, col="#5a4030", layer="back", glass=None, hinge=-1, t=.045):
    """A door with panels, its hinge at x (hinge -1: left, 1: right end), turned by rz; glass = (group, colour, strength) for a lit pane."""
    m = s.pbr("rough_wood", 1.1, col, key="pdoor" + col, rough=.5); T = lambda q: tuple(_rot([q], rz, (x, y, z0))[0]); c = -hinge * w / 2   # noqa: E731
    slab(s, (w, t, h), T((c, 0, 0)), rz, m, layer, .005, "door")
    for zz, hh in ((.22, .62), (.98, .88)):
        for u in (-w * .225, w * .225):
            for sg in (-1, 1):
                if glass and zz > .9:
                    continue
                slab(s, (w * .33, .012, hh), T((c + u, sg * (t / 2 + .001), zz)), rz, s.pbr("rough_wood", 1.0, col, key="pdoor2" + col, rough=.45, gain=.72), layer, .012, "panel")
    if glass:
        o = slab(s, (w * .70, .012, .92), T((c, -t / 2 - .002, .98)), rz, None, layer, 0, "doorglass"); s.glow(o, glass[0], glass[1], glass[2])
    k = s.plain("brassk", "#8d6a34", .3, .9)
    for sg in (-1, 1):
        lathe(s, [(.001, .055), (.022, .05), (.027, .035), (.018, .018), (.010, .010), (.010, 0)], (0, 0, 0), k, layer, 16)
        o = s.layers[layer][-1]; o.location = T((c - hinge * -1 * -1 * 0 + (-hinge) * (w / 2 - .07), sg * t / 2, 1.0)); o.rotation_euler = (rad(90 if sg < 0 else -90), 0, rad(rz))


# ------------------------------------------------------------------ things of a house about 1900
def oil_lamp(s, x, y, z, group, power=30.0, layer="back", h=.42, col="#ffb469", shade=None, body="#7a5a2c"):
    """A paraffin lamp: brass foot, glass bowl, burner, flame, chimney; shade = colour of a glass shade."""
    b = s.plain("lbrass" + body, body, .35, .75); k = h / .42; lathe(s, [(.001, 0), (.062, 0), (.066, .012), (.034, .03), (.018, .06), (.030, .085), (.056, .11), (.062, .145), (.050, .175), (.022, .19), (.024, .215), (.034, .225), (.030, .24)], (x, y, z), b, layer, 28); g = s.layers[layer][-1]; g.scale = (k,) * 3
    f = lathe(s, [(.001, .245), (.010, .255), (.011, .275), (.005, .30), (.0008, .318)], (x, y, z), None, layer, 12); f.scale = (k,) * 3; s.glow(f, group, "#ffd39a", 26); c = lathe(s, [(.026, .235), (.036, .27), (.036, .30), (.024, .345), (.020, .42)], (x, y, z), s.glass("lglass", (1, .97, .92)), layer, 24); c.scale = (k,) * 3
    if shade:
        o = lathe(s, [(.125, .27), (.11, .33), (.045, .385)], (x, y, z), None, layer, 36); o.scale = (k,) * 3; s.glow(o, group, shade, 3.2)
    s.lamp(group, (x, y, z + .285 * k), power, col, size=.045)


def hung_lamp(s, x, y, z, group, power=60.0, layer="back", top=2.6, col="#ffb469", shade="#cfd8c0"):
    """An oil lamp that hangs from the ceiling with a wide tin shade (z = the flame)."""
    b = s.plain("lbrass#7a5a2c", "#7a5a2c", .35, .75); lathe(s, [(.012, -.17), (.055, -.16), (.075, -.12), (.070, -.08), (.030, -.05), (.026, -.02)], (x, y, z), b, layer, 28); f = lathe(s, [(.001, -.02), (.010, -.01), (.011, .012), (.004, .04), (.0008, .052)], (x, y, z), None, layer, 12); s.glow(f, group, "#ffd39a", 26)
    lathe(s, [(.028, -.02), (.034, .02), (.022, .10), (.020, .17)], (x, y, z), s.glass("lglass", (1, .97, .92)), layer, 24); o = lathe(s, [(.235, .10), (.20, .135), (.06, .21), (.028, .22)], (x, y, z), s.plain("tinsh", shade, .4), layer, 40); m = o.modifiers.new("s", "SOLIDIFY"); m.thickness = .004
    W = [(np.array([(x + .20 * math.cos(a), y + .20 * math.sin(a), z + .13), (x + .02 * math.cos(a), y + .02 * math.sin(a), z + .46)]), np.full(2, .003)) for a in (0, 2.1, 4.2)] + [(np.array([(x + .075 * math.cos(a), y + .075 * math.sin(a), z - .10), (x + .20 * math.cos(a), y + .20 * math.sin(a), z + .125)]), np.full(2, .0035)) for a in (0, 2.1, 4.2)] + [(np.array([(x, y, z + .45), (x, y, top)]), np.full(2, .005))]; pipes(s, W, b, layer, 6, "chain"); s.lamp(group, (x, y, z + .02), power, col, size=.05)


def stove(s, x, y, rz=0.0, layer="back", group="stove", top=2.6, w=1.05, d=.70, h=.80, power=14.0):
    """A cast-iron kitchen range on feet: fire door with a glow, oven door, rings, a high shelf, its pipe up to the ceiling. Its front looks towards -y before turning."""
    m, e, c = s.plain("castiron", "#17181a", .42, .55), s.plain("castiron2", "#232427", .35, .6), s.plain("nickel", "#8f9294", .25, .9); T = lambda q: tuple(_rot([q], rz, (x, y, 0))[0])   # noqa: E731
    def bx(x0, y0, z0, x1, y1, z1, mm=m, bv=.01):                   # noqa: E306
        return slab(s, (x1 - x0, y1 - y0, z1 - z0), T(((x0 + x1) / 2, (y0 + y1) / 2, z0)), rz, mm, layer, bv, "stove")
    bx(-w / 2, -d / 2, .16, w / 2, d / 2, h - .035); bx(-w / 2 - .035, -d / 2 - .04, h - .035, w / 2 + .035, d / 2 + .01, h, e, .012)
    for a in (-1, 1):
        for b in (-1, 1):
            q = T((a * (w / 2 - .07), b * (d / 2 - .07), 0)); lathe(s, [(.022, 0), (.034, .02), (.018, .06), (.030, .14), (.04, .17)], (0, 0, 0), m, layer, 12); s.layers[layer][-1].location = q
    bx(.02, -d / 2 - .018, .26, w / 2 - .05, -d / 2, .68, e); bx(.10, -d / 2 - .045, .60, w / 2 - .13, -d / 2 - .03, .62, c, .004); bx(-w / 2 + .05, -d / 2 - .018, .46, -.04, -d / 2, .68, e); bx(-w / 2 + .05, -d / 2 - .012, .22, -.04, -d / 2, .40, e)
    for i in range(5):                                             # the grate: the fire shines through its slits
        o = bx(-w / 2 + .10 + i * .066, -d / 2 - .0195, .53, -w / 2 + .135 + i * .066, -d / 2 - .017, .62, None, 0); s.glow(o, group, "#ff6a1e", 14)
    for u, v, r in ((-.27, -.14, .115), (-.27, .15, .10), (.05, -.14, .10), (.05, .15, .115)):
        lathe(s, [(r + .012, h), (r + .012, h + .004), (r, h + .005), (.03, h + .006), (.001, h + .006)], (0, 0, 0), e, layer, 30); s.layers[layer][-1].location = T((u, v, 0))
    bx(-w / 2, d / 2 - .06, h, w / 2, d / 2, h + .62, m); bx(-w / 2 - .03, d / 2 - .27, h + .50, w / 2 + .03, d / 2, h + .53, e); q0, q1 = T((-.27, d / 2 - .15, h + .52)), T((-.27, d / 2 - .15, top)); pipes(s, [(np.array([q0, q1]), np.full(2, .075))], m, layer, 24, "stovepipe"); lathe(s, [(.076, 0), (.088, .01), (.088, .05), (.076, .06)], (*q0[:2], 1.75), e, layer, 24)
    pipes(s, [(np.array([T((-w / 2 - .02, -d / 2 - .075, h - .07)), T((w / 2 + .02, -d / 2 - .075, h - .07))]), np.full(2, .012))], c, layer, 10, "towelrail"); s.lamp(group, T((-.30, -d / 2 - .22, .52)), power, "#ff7a30", size=.12)
    return T


def pot(s, x, y, z, r=.12, h=.16, col="#2b2d30", layer="back", lid=True, handle=True):
    m = s.plain("pot" + col, col, .3, .35); lathe(s, [(.001, 0), (r * .9, 0), (r, .02), (r, h), (r * 1.05, h + .006), (r * .97, h + .004)] + ([(r * .8, h + .02), (r * .2, h + .035), (.018, h + .037), (.022, h + .06), (.001, h + .066)] if lid else [(r * .95, h * .3), (.001, h * .28)]), (x, y, z), m, layer, 30)
    if handle:
        a = np.linspace(-.5, .5, 7) * np.pi; pipes(s, [(np.stack([x + sg * (r + .035 * np.cos(a)), y + .035 * np.sin(a), np.full(7, z + h * .75)], -1), np.full(7, .006)) for sg in (-1, 1)], m, layer, 6, "ear")


def coat(s, x, y, z, rz=0.0, col="#2e2a28", L=1.02, w=.46, layer="back", seed=1, sleeves=True, key="wool_boucle"):
    """A coat that hangs on a hook at (x, y, z), its back to the wall behind it (+y before turning)."""
    m = s.pbr(key, .35, col, key="coat" + col, rough=.95); r = np.random.default_rng(seed); n, k = 72, 40; a = np.arange(n) * 2 * np.pi / n; v = np.linspace(0, 1, k); W = np.interp(v, [0, .02, .07, .14, .3, .6, 1], [.05, .075, .20, w * .47, w * .45, w * .49, w * .56]); D = np.interp(v, [0, .02, .08, .2, .6, 1], [.035, .05, .06, .075, .085, .10]); ph = r.uniform(0, 6.3, 3); P = []
    for i in range(k):
        f = 1 + (.10 * v[i] ** .7) * (np.sin(a * 7 + ph[0] + 1.2 * v[i]) + .6 * np.sin(a * 12 + ph[1])) * (v[i] > .1); P.append(np.stack([W[i] * np.cos(a) * f + .02 * np.sin(v[i] * 4 + ph[2]), D[i] * np.sin(a) * f - D[i], np.full(n, -v[i] * L) + .02 * np.cos(a * 2) * v[i]], -1))
    P = np.concatenate(P); i = np.arange(k - 1)[:, None] * n + np.arange(n); j = np.arange(k - 1)[:, None] * n + (np.arange(n) + 1) % n; s.add(fast("coat", _rot(P, rz, (x, y, z)), np.stack([i, j, j + n, i + n], -1).reshape(-1, 4), m, True), layer)
    if sleeves:
        W = []
        for sg in (-1, 1):
            t = np.linspace(0, 1, 10); q = np.stack([sg * (w * .40 + .055 * np.sin(t * np.pi * .8) + .02 * t), -.085 - .02 * np.sin(t * 3), -.10 - t * .60], -1); W.append((_rot(q, rz, (x, y, z)), np.interp(t, [0, .1, .5, 1], [.055, .066, .058, .050])))
        P, F = tubes(W, 16, seed, .03); s.add(fast("sleeve", P, F, m, True), layer)
    c = [(-.10, -.045, -.035), (.0, -.105, -.19), (.10, -.045, -.035)]; pipes(s, [(_rot(np.array(c), rz, (x, y, z)), np.array([.022, .016, .022]))], m, layer, 8, "collar")


def hat(s, x, y, z, rz=0.0, col="#1c1a1a", kind="bowler", layer="back", tilt=(0, 0), k=1.0):
    """A felt hat: bowler, wide (country sheriff) or straw."""
    m = s.pbr("wool_boucle", .25, col, key="felt" + col, rough=.9, bump=.12) if kind != "straw" else s.pbr("riet_01", .22, col, key="straw" + col, rough=.8); band = s.plain("hatband", "#0d0c0c" if kind != "straw" else "#2a2320", .5)
    p, b, sx = {"bowler": ([(.143, .014), (.150, .010), (.150, .004), (.120, -.004), (.098, .002), (.100, .03), (.102, .06), (.096, .092), (.076, .118), (.042, .131), (.001, .135)], (.1015, .004, .034), .86), "wide": ([(.205, .012), (.212, .006), (.208, .000), (.150, -.006), (.100, .000), (.101, .04), (.094, .09), (.080, .112), (.045, .110), (.001, .100)], (.1025, .002, .030), .84), "straw": ([(.178, -.002), (.182, -.006), (.176, -.008), (.105, -.002), (.100, .0), (.099, .082), (.094, .088), (.001, .090)], (.1015, .002, .034), .86)}[kind]
    a = lathe(s, p, (0, 0, 0), m, layer, 48, sx, 1.0, "hat"); c = lathe(s, [(b[0], b[1]), (b[0] + .001, b[2])], (0, 0, 0), band, layer, 48, sx, 1.0, "band")
    for o in (a, c):
        o.location = (x, y, z); o.rotation_euler = (rad(tilt[0]), rad(tilt[1]), rad(rz)); o.scale = (k,) * 3


def hooks(s, x, y, n, step, z=1.72, rz=0.0, layer="back", col="#5a4030"):
    """A board with iron hooks on a wall; gives the places of the hooks."""
    T = lambda q: tuple(_rot([q], rz, (x, y, 0))[0]); slab(s, (n * step + .1, .022, .11), T((0, -.011, z)), rz, s.pbr("rough_wood", 1.0, col, key="hookb" + col, rough=.5), layer, .005); W, H = [], []   # noqa: E731
    for i in range(n):
        u = (i - (n - 1) / 2) * step; W.append((np.array([T((u, -.02, z + .05)), T((u, -.075, z + .045)), T((u, -.095, z + .075))]), np.array([.006, .006, .008]))); H.append(T((u, -.05, z + .03)))
    pipes(s, W, s.plain("ironh", "#1d1d1f", .45, .6), layer, 8, "hook"); return H


def suitcase(s, x, y, z=0.0, rz=0.0, w=.62, h=.42, d=.19, col="#6b4a2f", layer="back", lying=False, seed=1):
    """A leather suitcase of about 1900: rounded box, straps, corners, a handle. Stands on its long side, or lies."""
    r = np.random.default_rng(seed); m = s.pbr("k03_leather_none" if False else "wool_boucle", .5, col, key="lea" + col, rough=.45, bump=.10); dk = s.plain("strap" + col, "#2c1c12", .5); br = s.plain("scbrass", "#8a6a36", .35, .85); o = []
    n0 = len(s.layers.get(layer, [])); s.box(-w / 2, -d / 2, 0, w / 2, d / 2, h, m, layer, .022, "case"); s.box(-w / 2 - .002, -.006, -.002, w / 2 + .002, .006, h + .002, dk, layer, .002, "seam")
    for u in (-w * .27, w * .27):
        s.box(u - .017, -d / 2 - .004, -.004, u + .017, d / 2 + .004, h + .004, dk, layer, .003, "strap"); s.box(u - .024, -d / 2 - .009, h * .62, u + .024, -d / 2 - .003, h * .62 + .05, br, layer, .002, "buckle")
    for u in (-1, 1):
        for zz in (0, h - .055):
            s.box(min(u * w / 2, u * (w / 2 - .055)) - .003 * (u < 0), -d / 2 - .003, zz - .003 * (zz == 0), max(u * w / 2, u * (w / 2 - .055)) + .003 * (u > 0), d / 2 + .003, zz + .055 + .003 * (zz > 0), dk, layer, .012, "corner")
    a = np.linspace(0, np.pi, 9); pipes(s, [(np.stack([.075 * np.cos(a), 0 * a, h + .002 + .042 * np.sin(a) ** .6], -1), np.interp(a, [0, 1.57, 3.14], [.007, .011, .007]))], dk, layer, 8, "handle"); from mathutils import Matrix
    M = Matrix.Translation((x, y, z + (d / 2 if lying else 0))) @ Matrix.Rotation(rad(rz), 4, "Z") @ (Matrix.Rotation(rad(-90), 4, "X") @ Matrix.Translation((0, 0, -h / 2)) if lying else Matrix.Identity(4))
    for q in s.layers[layer][n0:]:
        q.matrix_world = M @ q.matrix_world


def chair(s, x, y, rz=0.0, col="#6b4a30", layer="back", h=.92, seat=.45, z=0.0):
    """A plain wooden kitchen chair with turned bars; its sitter looks towards -y before turning."""
    m = s.pbr("rough_wood", .9, col, key="chw" + col, rough=.45); T = lambda q: _rot(np.atleast_2d(q), rz, (x, y, z)); W = []   # noqa: E731
    for u in (-.18, .18):
        W += [(T([(u, -.17, 0), (u * .94, -.16, seat)]), np.array([.014, .018])), (T([(u, .19, 0), (u * .95, .17, seat), (u * .98, .23, h)]), np.array([.014, .017, .012])), (T([(u, -.17, .20), (u, .185, .20)]), np.array([.009, .009]))]
    W += [(T([(-.18, -.165, .26), (.18, -.165, .26)]), np.array([.009, .009]))] + [(T([(u, .172, seat), (u * 1.03, .222, h - .04)]), np.array([.007, .007])) for u in (-.10, -.035, .035, .10)]; pipes(s, W, m, layer, 8, "chair"); slab(s, (.41, .40, .028), tuple(T((0, 0, seat))[0]), rz, m, layer, .010, "chairseat"); slab(s, (.42, .022, .085), tuple(T((0, .228, h - .05))[0]), rz, m, layer, .008, "chairtop", (0, 0))


def table(s, x, y, w, d, h=.75, rz=0.0, col="#7a583a", layer="table", drawer=False, legs=.06):
    m = s.pbr("wood_planks", 1.3, col, key="tb" + col, rough=.5); m2 = s.pbr("rough_wood", 1.0, col, key="tbl" + col, rough=.5); T = lambda q: tuple(_rot([q], rz, (x, y, 0))[0])   # noqa: E731
    slab(s, (w, d, .035), T((0, 0, h - .035)), rz, m, layer, .006, "tabletop"); slab(s, (w - .14, .022, .10), T((0, -d / 2 + .08, h - .135)), rz, m2, layer, .003); slab(s, (w - .14, .022, .10), T((0, d / 2 - .08, h - .135)), rz, m2, layer, .003); [slab(s, (.022, d - .16, .10), T((u, 0, h - .135)), rz, m2, layer, .003) for u in (-w / 2 + .08, w / 2 - .08)]
    for u in (-1, 1):
        for v in (-1, 1):
            q = T((u * (w / 2 - .08), v * (d / 2 - .08), 0)); lathe(s, [(legs * .32, 0), (legs * .42, .05), (legs * .36, .30), (legs * .5, .44), (legs * .38, .47), (legs * .5, .50), (legs * .5, h - .05)], (0, 0, 0), m2, layer, 14); s.layers[layer][-1].location = q
    if drawer:
        slab(s, (w * .34, .014, .075), T((0, -d / 2 + .062, h - .125)), rz, m2, layer, .004); lathe(s, [(.001, .03), (.014, .028), (.010, .010), (.006, 0)], (0, 0, 0), s.plain("brassk", "#8d6a34", .3, .9), layer, 12); o = s.layers[layer][-1]; o.location = T((0, -d / 2 + .055, h - .088)); o.rotation_euler = (rad(90), 0, rad(rz))


def cup(s, x, y, z, layer="table", col="#d8d2c2", saucer=True, drink="#2a160c", r=.040, h=.065, rz=0.0):
    """A coffee cup on its saucer."""
    m = s.plain("cupc" + col, col, .22)
    if saucer:
        lathe(s, [(.001, 0), (.045, 0), (.075, .012), (.074, .015), (.040, .006), (.001, .006)], (x, y, z), m, layer, 32)
    lathe(s, [(.001, .006), (r * .6, .006), (r * .7, .012), (r * .95, h * .5), (r, h), (r * .95, h), (r * .86, h * .5), (r * .5, .014), (.001, .014)], (x, y, z), m, layer, 32); lathe(s, [(r * .90, h * .80), (.001, h * .80)], (x, y, z), s.plain("coffee" + drink, drink, .12), layer, 28); a = np.linspace(-1.35, 1.35, 9); pipes(s, [(_rot(np.stack([r * .92 + .022 * np.cos(a), 0 * a, h * .55 + .020 * np.sin(a)], -1), rz, (x, y, z)), np.full(9, .0042))], m, layer, 8, "cuphandle")


def frame(s, at, w, h, rz=0.0, pic="#8b8478", col="#3a281c", layer="back", tilt=2):
    """A framed picture on a wall behind it (+y before turning); only a colour inside."""
    slab(s, (w, .022, h), at, rz, s.pbr("rough_wood", .8, col, key="frm" + col, rough=.4), layer, .006, "frame", (tilt, 0)); q = _rot([(0, -.013, .045)], rz, at)[0]; slab(s, (w - .09, .004, h - .09), tuple(q), rz, s.plain("mat" + pic, pic, .8), layer, 0, "picture", (tilt, 0))


def clock(s, x, y, z, r=.16, rz=0.0, layer="back", h=10, mi=10, col="#4a2f1c"):
    """A round wall clock; its face looks towards -y before turning."""
    from mathutils import Matrix
    n0 = len(s.layers.get(layer, [])); lathe(s, [(r * 1.0, .0), (r * 1.14, .0), (r * 1.16, .03), (r * 1.06, .045), (r, .035)], (0, 0, 0), s.pbr("rough_wood", .6, col, key="clk" + col, rough=.35), layer, 48); lathe(s, [(r * 1.02, .03), (.001, .03)], (0, 0, 0), s.plain("dial", "#d8cfb8", .5), layer, 48); k = s.plain("hand", "#15120f", .5)
    for i in range(12):
        a = i * math.pi / 6; slab(s, (.006, r * (.15 if i % 3 == 0 else .08), .002), (.84 * r * math.sin(a), .84 * r * math.cos(a), .031), -math.degrees(a), k, layer)
    for ang, L, w in (((h % 12 + mi / 60) * 30, r * .5, .011), (mi * 6, r * .76, .007)):
        a = rad(ang); slab(s, (w, L, .002), (math.sin(a) * L * .42, math.cos(a) * L * .42, .034), -ang, k, layer)
    M = Matrix.Translation((x, y, z)) @ Matrix.Rotation(rad(rz), 4, "Z") @ Matrix.Rotation(rad(90), 4, "X")
    for q in s.layers[layer][n0:]:
        q.matrix_world = M @ q.matrix_world


def bare_trees(s, n=3, seed=31, h=(7, 10), bark="#6a5c4e"):
    """Bare trees of late autumn."""
    r = np.random.default_rng(seed); return [oak(s, seed + i, r.uniform(*h), r.uniform(2.4, 3.6), r.uniform(.15, .24), first=r.uniform(.24, .4), bare=True, bark=bark, key="bare") for i in range(n)]


def papers(s, x, y, z, n=4, rz=0.0, layer="table", seed=1, w=.21, d=.29, col="#cdbf9f", spread=.05):
    """Sheets of old paper lying a little crooked over each other."""
    r = np.random.default_rng(seed); m = s.plain("oldpap" + col, col, .9)
    for i in range(n):
        slab(s, (w, d, .0016), (x + r.normal(0, spread), y + r.normal(0, spread), z + .0018 * i), rz + r.normal(0, 12), m, layer, 0, "paper")


# ------------------------------------------------------------------ the farm: the same ground, fence, barn and trees for the house and for what is left of it
ROAD = lambda y: -1.6 + 2.2 * np.sin(np.asarray(y, float) * .11 + .6)   # noqa: E731   x of the way to the house at y
HOUSE = (-4.4, 0.0, 3.6, 7.6)                                      # x0, y0, x1, y1 of the main house; the kitchen wing stands east of it
WING = (3.6, 1.6, 7.8, 6.6)
BARN = (-20.0, 5.0, -11.0, 17.0)
PEN = (12.5, -5.0, 25.0, 9.0)                                      # the fenced piece of ground
_H = hills(23, .55, 13.0)


def farm_ground(x, y):
    x, y = np.asarray(x, float), np.asarray(y, float); d = np.abs(x - ROAD(y)); q = np.maximum(np.maximum(HOUSE[0] - 2.5 - x, x - WING[2] - 2.5), np.maximum(HOUSE[1] - 5.0 - y, y - HOUSE[3] - 2.5)); near = np.clip(np.maximum(q, 0) / 6, 0, 1); way = np.where(y < 0, np.clip((d - 1.0) / 2.5, 0, 1), 1); b = np.clip(np.maximum(np.maximum(BARN[0] - x, x - BARN[2]), np.maximum(BARN[1] - 2 - y, y - BARN[3])) / 4, 0, 1)
    z = _H(x, y) * near * np.maximum(way, .12) * b + 2.6 * np.clip((np.hypot(x, y - 8) - 42) / 50, 0, 1) ** 1.4; rut = .05 * np.exp(-((d - .62) / .16) ** 2) * (y < -1); return z - rut


def pen_ground(x, y):
    """The ploughed, uneven soil inside the pen."""
    r = np.random.default_rng(8); z = farm_ground(x, y) + .035 * np.sin(x * 9.0 + .5 * np.sin(y * 1.3)) * np.clip(np.sin(y * .7) + .8, 0, 1)
    for _ in range(26):
        a, b, w, h = r.uniform(PEN[0] + 1, PEN[2] - 1), r.uniform(PEN[1] + 1, PEN[3] - 1), r.uniform(.5, 1.1), r.uniform(.05, .20); z = z + h * np.exp(-((x - a) / w) ** 2 - ((y - b) / (w * .7)) ** 2)
    return z


def farm_land(s, seed=3, clear=(), pen=True, barn=True, trees=True):
    """Grass, the way, fences, bare trees, the barn and the pen; clear = [(x, y, radius)] stays free of trees and grass."""
    field(s, farm_ground, -70, 70, -44, 74, s.pbr("dry_ground_rocks", 3.4, "#8f8468", key="meadow", bump=.5), .5); r = np.random.default_rng(seed)
    ys = np.arange(-44, -.4, .35); n = 13; W = 1.35 + r.normal(0, .07, (len(ys), 2)); X = np.stack([ROAD(ys) - W[:, 0] + (W[:, 0] + W[:, 1]) * i / (n - 1) for i in range(n)], 1); Y = np.repeat(ys[:, None], n, 1); Z = farm_ground(X, Y) + .03; i = np.arange(len(ys) - 1)[:, None] * n + np.arange(n - 1); s.add(fast("way", np.stack([X, Y, Z], -1).reshape(-1, 3), np.stack([i, i + 1, i + n + 1, i + n], -1).reshape(-1, 4), s.pbr("brown_mud_leaves_01", 2.1, "#7d7060", key="way", bump=.9, rough=.55), True), "back")
    fw = s.pbr("weathered_planks", .9, "#a39a8c", key="fencew", bump=.6); g = lambda x, y: float(farm_ground(x, y))   # noqa: E731
    fence(s, [(float(ROAD(y)) - 3.2, y) for y in np.arange(-40, -10, 3)] + [(-24, -9.5)], g, fw, "mid", seed=2, missing=.05); fence(s, [(float(ROAD(y)) + 3.0, y) for y in np.arange(-40, -10, 3)] + [(9, -10.0), (12.5, -10)], g, fw, "mid", seed=3, missing=.05)
    if pen:
        x0, y0, x1, y1 = PEN; field(s, lambda x, y: pen_ground(x, y) + .02, x0, x1, y0, y1, s.pbr("excavated_soil_wall", 2.3, "#6e5b48", key="soil", bump=.9), .16, name="soil"); fence(s, [(x0, y0), (x1, y0), (x1, y1), (x0, y1), (x0, y0 + 2.4)], g, fw, "mid", 1.25, 2.1, 4, 6, 5)
    clr = list(clear) + [(x, y, 3.0) for x in np.arange(HOUSE[0], WING[2] + 1, 2) for y in np.arange(-3.5, 9, 2)]; ok = lambda x, y: all(math.hypot(x - a, y - b) > c for a, b, c in clr) and abs(x - float(ROAD(y))) > 2.2 * (y < 1) and not (PEN[0] - .3 < x < PEN[2] + .3 and PEN[1] - .3 < y < PEN[3] + .3) and not (BARN[0] - .5 < x < BARN[2] + .5 and BARN[1] - .5 < y < BARN[3] + .5)   # noqa: E731
    tufts(s, spots(seed, 1500, (-26, -36, 34, 26), .42, ok, 6), g, "back", seed, (.10, .42), 34, .20, ("#8d7d54", "#6a6440"))
    if trees:
        T = bare_trees(s, 4); wood(s, spots(seed + 1, 70, (-60, 22, 62, 66), 3.2, ok), T, g, "back", 5, (.9, 1.5)); wood(s, [(-9.5, -9.0), (11.5, -13.5), (-15.5, -17.5), (17.5, -20)], T, g, "mid", 7, (.8, 1.05)); wood(s, [(p[0], p[1]) for p in ((-30, 2), (-34, 12), (31, 14), (36, 2), (-28, -14), (33, -14))], T, g, "back", 9, (.9, 1.3)); s.put(T[1], 11.4, 12.4, g(11.4, 12.4) - .05, rz=70, s=1.15, layer="mid")
    if barn:
        x0, y0, x1, y1 = BARN; bm = s.pbr("weathered_brown_planks", 2.2, "#9a6a54", key="barnw", bump=.6); tr = s.pbr("weathered_planks", 1.4, "#b3a898", key="barntrim"); W = y1 - y0; zb = 0.0
        s.wall((x1, y1), (x1, y0), 3.6, bm, holes=[(4.4, 7.6, 0, 3.0)], z0=-.4); s.wall((x1, y0), (x0, y0), 3.6, bm, holes=[(3.9, 4.9, 1.3, 2.1)], z0=-.4); s.wall((x0, y0), (x0, y1), 3.6, bm, z0=-.4); s.wall((x0, y1), (x1, y1), 3.6, bm, z0=-.4)   # the big door looks east, to the yard
        xm = (x0 + x1) / 2
        for y, o in ((y0, -1), (y1, 1)):                             # a barn roof with a knee
            P = [(x0, y, 3.6), (x1, y, 3.6), (x1 - 1.5, y, 5.9), (xm, y, 7.1), (x0 + 1.5, y, 5.9)]; s.mesh("bgable", P, [(0, 1, 2, 3, 4) if o < 0 else (4, 3, 2, 1, 0)], bm); s.box(xm - .55, y - .03 + .0 * o, 4.3, xm + .55, y + .03, 5.5, tr, "back"); s.box(xm - .47, y - .05, 4.38, xm + .47, y + .05, 5.42, s.plain("bdark", "#0c0b0b", .95), "back")
        for a, b in (((x0 - .35, 3.25), (x0 + 1.5, 5.98)), ((x0 + 1.4, 5.95), (xm, 7.2))):
            shingles(s, (a[0], y0 - .4, a[1]), (0, W + .8, 0), (b[0] - a[0], 0, b[1] - a[1]), w=.26, lay=.24, seed=4); shingles(s, (x0 + x1 - a[0], y0 - .4, a[1]), (0, W + .8, 0), (a[0] - b[0], 0, b[1] - a[1]), w=.26, lay=.24, seed=5)
        s.box(x0 + .1, y0 + .1, -.3, x1 - .1, y1 - .1, .03, s.pbr("dirt_floor", 2, "#5a4c3c", key="barnfloor")); yd0, yd1 = y1 - 7.6, y1 - 4.4
        for yy, sg in ((yd0 - 1.55, 1), (yd1 + .0, 1)):              # two sliding door leaves, half open
            s.box(x1 + .02, yy, .05, x1 + .09, yy + 1.55, 3.0, bm, "back"); [s.box(x1 + .09, yy, z, x1 + .12, yy + 1.55, z + .13, tr, "back") for z in (.12, 1.45, 2.78)]
        s.box(x1 + .0, yd0 - 1.7, 3.02, x1 + .12, yd1 + 1.7, 3.12, s.plain("ironh", "#1d1d1f", .45, .6), "back")
        for y in (y0 + .02, y1 - .02):
            for x in (x0, x1):
                slab(s, (.18, .18, 4.0), (x, y, -.4), 0, tr, "back", .01)
        hay = s.pbr("riet_01", .9, "#c9a55c", key="hay", gain=1.2); [s.pillow(x0 + 3 + 1.4 * i, y1 - 3 + .4 * (i % 2), .02 + .5 * (i % 2), 1.5, 1.1, .62, rz=20 * i, mat=hay) for i in range(4)]


def pump(s, x, y, z=0.0, layer="mid"):
    """An iron yard pump on boards with its bucket."""
    m = s.plain("pumpi", "#23302a", .45, .5); s.box(x - .55, y - .55, z, x + .55, y + .55, z + .07, s.pbr("weathered_planks", .9, "#a39a8c", key="fencew"), layer, .01); lathe(s, [(.09, .07), (.075, .10), (.06, .16), (.055, .75), (.075, .78), (.08, .82), (.075, 1.0), (.09, 1.02), (.06, 1.09), (.015, 1.12), (.012, 1.2)], (x, y, z), m, layer, 24); a = np.linspace(0, 1, 8)
    pipes(s, [(np.stack([np.full(8, x), y - .06 - a * .20, z + .86 - .10 * a ** 3], -1), np.full(8, .026)), (np.array([(x, y, z + 1.17), (x + .02, y + .16, z + 1.22), (x + .04, y + .46, z + 1.02), (x + .05, y + .62, z + .78)]), np.array([.013, .014, .013, .016]))], m, layer, 10, "pump"); s.put("wooden_bucket_01", x, y - .33, z + .07, h=.30, layer=layer)


# ------------------------------------------------------------------ wallpaper of the time (drawn here, once)
def wallpaper(s, key, ground="#8d8468", motif="#6d6448", light="#a39a7c", size=1.0, kind="sprig"):
    """Printed paper: thin stripes and a small plant (sprig), or a dark damask (damask); a little stained and faded."""
    import stage
    from PIL import Image, ImageDraw, ImageFilter
    f = stage.A / f"k06_{key}_diff.jpg"
    if not f.exists():
        n = 1024; h = lambda c: tuple(int(c[i:i + 2], 16) for i in (1, 3, 5)); im = Image.new("RGB", (n, n), h(ground)); d = ImageDraw.Draw(im); c = 4; q = n // c   # noqa: E731
        for i in range(c * 2):
            x = i * q // 2; d.rectangle((x - 3, 0, x + 3, n), fill=h(light)); d.rectangle((x + 9, 0, x + 11, n), fill=h(motif))
        for i in range(c):
            for j in range(c):
                x, y = int((i + .5) * q), int((j + .25 + .5 * (i % 2)) * q) % n
                for yy in (y - n, y, y + n):
                    if kind == "damask":
                        for k in range(7):
                            r = q * (.34 - .045 * k); w = r * (.62 + .2 * math.sin(k * 2.1)); d.ellipse((x - w, yy - r, x + w, yy + r), outline=h(motif if k % 2 else light), width=5)
                    else:
                        d.line([(x, yy + q * .22), (x - 4, yy), (x + 3, yy - q * .20)], fill=h(motif), width=4)
                        for k, (u, v) in enumerate(((-.12, .10), (.12, .06), (-.11, -.03), (.12, -.08), (0, -.24))):
                            e = q * (.055 if k < 4 else .062); d.ellipse((x + u * q - e, yy + v * q - e * .75, x + u * q + e, yy + v * q + e * .75), fill=h(motif if k < 4 else light)); d.ellipse((x + u * q - e * .4, yy + v * q - e * .3, x + u * q + e * .4, yy + v * q + e * .3), fill=h(ground))
        r = np.random.default_rng(4); a = np.asarray(im.filter(ImageFilter.GaussianBlur(.8)), np.float32); N = sum(w * np.asarray(Image.fromarray(np.pad(r.normal(0, 1, (k, k)), ((0, 1), (0, 1)), "wrap").astype("f4")).resize((n, n), Image.BICUBIC)) for k, w in ((4, .07), (11, .05), (300, .025))); Image.fromarray(np.clip(a * (1 + N[..., None]), 0, 255).astype("u1")).save(f, quality=92)
    return s.pbr(f"k06_{key}", size, key="k06" + key, rough=.85, bump=0)


# ------------------------------------------------------------------ water, a railway coach
def water(s, x0, y0, x1, y1, z, step=.3, k=1.0, col="#0f2a33", rough=.07, layer="back"):
    """A sheet of small waves."""
    X, Y = np.meshgrid(np.arange(x0, x1 + step, step), np.arange(y0, y1 + step, step), indexing="ij"); Z = z + k * sum(a * np.sin((X * math.cos(d) + Y * math.sin(d)) * f + p) for a, f, d, p in ((.045, 1.1, .5, 0), (.030, 2.1, 1.3, 1), (.022, 3.4, -.4, 2), (.014, 5.6, .9, 3), (.010, 8.3, 2.0, 4), (.006, 12.5, .2, 5))); n, m = X.shape; i = np.arange(n - 1)[:, None] * m + np.arange(m - 1); s.add(fast("sea", np.stack([X, Y, Z], -1).reshape(-1, 3), np.stack([i, i + m, i + m + 1, i + 1], -1).reshape(-1, 4), s.plain("water" + col, col, rough), True), layer)


def coach(s, x0, x1, y, z, group="train", col="#4a2e24", layer="train", w=2.7, side=1):
    """A wooden railway coach of about 1905 along x, its middle at y, wheels on rails at height z; lit windows; side = which side (+1: +y) has the detail."""
    m = s.pbr("wood_planks", 1.0, col, key="coach" + col, rough=.4, gain=1.1); tr = s.plain("coachtrim", "#b09a5e", .45, .3); rf = s.plain("coachroof", "#26272a", .7); ir = s.plain("ironh", "#1d1d1f", .45, .6); f = z + 1.12; yy = y + side * w / 2; Y = lambda o: yy + side * o   # noqa: E731
    s.box(x0, y - w / 2, f, x1, y + w / 2, f + .95, m, layer, .01); s.box(x0, y - w / 2, f + 1.85, x1, y + w / 2, f + 2.35, m, layer, .01); n = int((x1 - x0 - .6) / 1.02); a = np.linspace(0, np.pi, 17)
    P = [(x, y + (w / 2 + .12) * math.cos(t), f + 2.33 + .42 * math.sin(t) ** .7) for x in (x0 - .5, x1 + .5) for t in a]; s.mesh("croof", P, [(i, i + 1, 17 + i + 1, 17 + i) for i in range(16)] + [tuple(range(16, -1, -1)), tuple(range(17, 34))], rf, layer, True); s.box(x0 + .3, y - .55, f + 2.70, x1 - .3, y + .55, f + 3.02, rf, layer, .03)
    for i in range(n + 1):
        x = x0 + .3 + i * (x1 - x0 - .6) / n; s.box(x - .11, y - w / 2, f + .95, x + .11, y + w / 2, f + 1.85, m, layer, .006)
        if i < n:
            xb = x0 + .3 + (i + 1) * (x1 - x0 - .6) / n; o = s.box(x + .11, min(Y(-.10), Y(-.09)), f + .95, xb - .11, max(Y(-.10), Y(-.09)), f + 1.85, None, layer); s.glow(o, group, "#ffc98a", 2.6); s.box(x + .10, min(Y(-.06), Y(-.02)), f + 1.52, xb - .10, max(Y(-.06), Y(-.02)), f + 1.56, m, layer); s.box(x + .10, min(Y(-.085), Y(-.075)), f + 1.60, xb - .10, max(Y(-.085), Y(-.075)), f + 1.85, s.plain("cblind", "#5a4a30", .9), layer); s.box(x + .14, min(Y(0), Y(.012)), f + .12, xb - .14, max(Y(0), Y(.012)), f + .72, tr, layer, .004); s.box(x + .17, min(Y(.004), Y(.016)), f + .15, xb - .17, max(Y(.004), Y(.016)), f + .69, m, layer, .004)
    s.box(x0, min(Y(-.01), Y(.03)), f + .82, x1, max(Y(-.01), Y(.03)), f + .88, tr, layer, .004); s.box(x0, min(Y(-.01), Y(.03)), f + 1.92, x1, max(Y(-.01), Y(.03)), f + 1.98, tr, layer, .004); s.box(x0 - .7, y - w / 2 + .1, f - .22, x1 + .7, y + w / 2 - .1, f, ir, layer, .02)
    for e, q in ((x0, -1), (x1, 1)):                                # the end platforms: door, two panes, rail, steps
        X = lambda o: e + q * o   # noqa: E731,B023
        def eb(o0, o1, a, b, c, d, mm, bv=.004):                     # noqa: E306
            return s.box(min(X(o0), X(o1)), a, c, max(X(o0), X(o1)), b, d, mm, layer, bv)
        eb(-.01, .02, y - .48, y + .48, f, f + 2.12, tr); eb(0, .035, y - .41, y + .41, f + .02, f + 2.04, m); o = eb(.030, .040, y - .26, y + .26, f + 1.05, f + 1.85, None, 0); s.glow(o, group, "#ffc98a", 2.2); eb(.034, .046, y - .28, y + .28, f + .20, f + .90, tr); eb(.040, .050, y - .25, y + .25, f + .23, f + .87, m)
        for sg in (-1, 1):
            eb(-.01, .02, y + sg * .90 - .27, y + sg * .90 + .27, f + .98, f + 1.88, tr); o = eb(.012, .025, y + sg * .90 - .22, y + sg * .90 + .22, f + 1.03, f + 1.83, None, 0); s.glow(o, group, "#ffc98a", 2.2); eb(-.01, .015, y + sg * .90 - .27, y + sg * .90 + .27, f + .15, f + .82, tr); eb(.0, .022, y + sg * .90 - .23, y + sg * .90 + .23, f + .19, f + .78, m)
        s.box(e + min(0, q * .75), y - w / 2 + .05, f - .02, e + max(0, q * .75), y + w / 2 - .05, f + .03, ir, layer); pipes(s, [(np.array([(e + q * .72, Y(-.1), f), (e + q * .72, Y(-.1), f + 1.05), (e + q * .72, y, f + 1.05)]), np.full(3, .018)), (np.array([(e + q * .72, Y(-.1), f + 1.05), (e + q * .72, Y(-.1), f + 2.4)]), np.full(2, .015)), (np.array([(e + q * .06, Y(.02), f + .1), (e + q * .06, Y(.06), f + .5), (e + q * .06, Y(.02), f + 1.3)]), np.full(3, .013))], tr, layer, 8, "crail"); [s.box(e + q * .38 - .28, min(Y(-.05 + .10 * i), Y(.18 + .10 * i)), f - .28 * (i + 1), e + q * .38 + .28, max(Y(-.05 + .10 * i), Y(.18 + .10 * i)), f - .28 * (i + 1) + .03, ir, layer, .004) for i in range(3)]
    for c in (x0 + 1.6, x1 - 1.6):
        for d in (-.62, .62):
            lathe(s, [(.001, -.06), (.40, -.06), (.46, -.04), (.46, .04), (.40, .06), (.001, .06)], (0, 0, 0), ir, layer, 32); o = s.layers[layer][-1]; o.location = (c + d, Y(-.62), z + .46); o.rotation_euler = (rad(90), 0, 0); lathe(s, [(.001, 0), (.08, .0), (.09, .08), (.05, .11), (.001, .12)], (0, 0, 0), tr, layer, 16); o = s.layers[layer][-1]; o.location = (c + d, Y(-.56), z + .46); o.rotation_euler = (rad(-90 * side), 0, 0)
        s.box(c - 1.0, min(Y(-.50), Y(-.42)), z + .40, c + 1.0, max(Y(-.50), Y(-.42)), z + .60, ir, layer, .01)


def track(s, x0, x1, y, z, layer="back"):
    """Sleepers, gravel and two rails along x."""
    g = s.pbr("gravel_floor_02", 1.8, "#8a8276", key="ballast", bump=.9); field(s, lambda X, Y: z - .22 + .16 * np.clip(1 - np.maximum(np.abs(Y - y) - 1.25, 0) / .7, 0, 1) + .012 * np.sin(X * 9) * np.sin(Y * 11), x0, x1, y - 2.2, y + 2.0, g, .16, layer, "ballast"); r = np.random.default_rng(2); w = s.pbr("weathered_brown_planks", 1.3, "#7a6655", key="sleeper", bump=.6); [slab(s, (.24, 2.5, .16), (x + r.normal(0, .02), y + r.normal(0, .03), z - .16), r.normal(0, 1.2), w, layer, .012, "sleeper") for x in np.arange(x0, x1, .62)]
    m = s.plain("railsteel", "#8c8f92", .22, .95); rs = s.plain("railrust", "#4a3226", .7, .4)
    for d in (-.72, .72):
        s.box(x0, y + d - .035, z + .10, x1, y + d + .035, z + .14, m, layer, .004); s.box(x0, y + d - .012, z + .02, x1, y + d + .012, z + .11, rs, layer); s.box(x0, y + d - .07, z - .002, x1, y + d + .07, z + .02, rs, layer)
