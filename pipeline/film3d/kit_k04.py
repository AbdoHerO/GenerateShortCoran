"""Building blocks of film k04 (« ليلة في المقبرة »): oaks and bushes, tents, camp fire, clay walls, boats, Moroccan benches, a mirror that is a hole into a mirrored room.

Used by the places forest_camp, forest_fog, old_cemetery, house_upstairs, family_salon, cafe_upstairs, car_cabin, old_quarter, old_port, clay_house, clay_room, apartment_stairs.
Same rules as kit.py: the Set `s` first, metres, degrees, z up.
"""
from kit import *  # noqa: F401,F403
from kit import _rot


# ------------------------------------------------------------------ meshes
def fast(name, V, F, mat=None, smooth=False):
    """A mesh object from arrays (all faces with the same number of corners), not yet in the scene."""
    V, F = np.asarray(V, np.float32), np.asarray(F, np.int32); me = bpy.data.meshes.new(name); m, k = F.shape; me.vertices.add(len(V)); me.vertices.foreach_set("co", V.ravel()); me.loops.add(m * k); me.loops.foreach_set("vertex_index", F.ravel()); me.polygons.add(m)
    me.polygons.foreach_set("loop_start", np.arange(0, m * k, k, dtype=np.int32)); me.polygons.foreach_set("use_smooth", np.full(m, smooth)); me.update(calc_edges=True); me.validate()
    if mat:
        me.materials.append(mat)
    return bpy.data.objects.new(name, me)


def tubes(ways, n=8, seed=0, rough=.0):
    """Points and faces of many round branches: ways = [(points (k, 3), radii (k)), ...]."""
    r = np.random.default_rng(seed); P, F, o = [], [], 0; a = np.arange(n) * 2 * np.pi / n
    for pts, rad_ in ways:
        pts, rad_ = np.asarray(pts, float), np.asarray(rad_, float); d = np.gradient(pts, axis=0); d /= np.linalg.norm(d, axis=1)[:, None] + 1e-9; ref = np.where(np.abs(d[:, 2:3]) < .9, [[0, 0, 1.0]], [[1.0, 0, 0]]); u = np.cross(d, ref); u /= np.linalg.norm(u, axis=1)[:, None] + 1e-9; v = np.cross(d, u); k = len(pts)
        q = pts[:, None] + (u[:, None] * np.cos(a)[None, :, None] + v[:, None] * np.sin(a)[None, :, None]) * (rad_[:, None, None] * (1 + rough * r.normal(0, 1, (k, n, 1)))); P.append(q.reshape(-1, 3)); i = np.arange(k - 1)[:, None] * n + np.arange(n); j = np.arange(k - 1)[:, None] * n + (np.arange(n) + 1) % n
        F.append(np.stack([i, j, j + n, i + n], -1).reshape(-1, 4) + o); o += k * n
    return np.concatenate(P), np.concatenate(F)


def pipes(s, ways, mat, layer="back", n=8, name="pipe"):
    P, F = tubes(ways, n); return s.add(fast(name, P, F, mat, True), layer)


def leaf_mat(s, name, col, col2, trans=.35, rough=.6):
    """Leaves: every one a little different, light shines through."""
    if name in s._mats:
        return s._mats[name]
    import stage
    m = bpy.data.materials.new(name); N, L = stage.nodes(m); b = N["Principled BSDF"]; o = N["Material Output"]; g = N.new("ShaderNodeNewGeometry"); mx = N.new("ShaderNodeMix"); mx.data_type = "RGBA"; mx.inputs[6].default_value = (*stage.srgb(col), 1); mx.inputs[7].default_value = (*stage.srgb(col2), 1)
    L.new(g.outputs["Random Per Island"], mx.inputs[0]); L.new(mx.outputs[2], b.inputs["Base Color"]); b.inputs["Roughness"].default_value = rough; t = N.new("ShaderNodeBsdfTranslucent"); L.new(mx.outputs[2], t.inputs[0]); q = N.new("ShaderNodeMixShader"); q.inputs[0].default_value = trans; L.new(b.outputs[0], q.inputs[1]); L.new(t.outputs[0], q.inputs[2]); L.new(q.outputs[0], o.inputs[0]); s._mats[name] = m; return m


# ------------------------------------------------------------------ trees
def oak(s, seed=1, h=7.0, spread=3.0, trunk=.19, leaves=16000, leaf=.10, cols=("#2f3b1f", "#5b6436"), bark="#8d7c69", first=.34, key="oak", bare=False):
    """A tree of our own (cork oak of the Moroccan forest): (objects, size) for s.put / scatter. bare=True: only its branches."""
    r = np.random.default_rng(seed); W, E = [], []; k = 9; z = np.linspace(-.25, h * .78, k); lean = r.normal(0, .035, 2); bend = np.cumsum(r.normal(0, .07, (k, 2)), 0); T = np.stack([lean[0] * z + bend[:, 0] - bend[0, 0], lean[1] * z + bend[:, 1] - bend[0, 1], z], -1); R = trunk * np.interp(z / h, [-.04, .02, .3, .78], [1.7, 1.15, .82, .22]); W.append((T, R)); nb = int(r.integers(7, 10)); a0 = r.uniform(0, 6.3)
    for i in range(nb):
        f = first + (.76 - first) * (i + r.uniform(-.2, .2)) / nb; p = np.array([np.interp(f * h, z, T[:, j]) for j in range(3)]); az = a0 + i * 2.4 + r.normal(0, .25); el = rad(r.uniform(18, 45) + 28 * i / nb); L = spread * (1.05 - .55 * i / nb) * r.uniform(.8, 1.1); q = np.linspace(0, 1, 7); d = np.array([math.cos(az) * math.cos(el), math.sin(az) * math.cos(el), math.sin(el)]); wob = np.cumsum(r.normal(0, .06, (7, 3)) * L / 3, 0); wob -= wob[0]; B = p + d * (q[:, None] * L) + wob + np.array([0, 0, .22 * L]) * (q ** 2)[:, None]; rb = np.interp(f * h, z, R) * .62; W.append((B, rb * (1 - .82 * q))); E.append((B[-1], 1.0))
        for j in range(int(r.integers(4, 7))):
            u = r.uniform(.3, .97); c = np.array([np.interp(u, q, B[:, a]) for a in range(3)]); a2 = az + r.choice([-1, 1]) * r.uniform(.5, 1.5); e2 = r.uniform(-.1, .9); l2 = L * r.uniform(.25, .5); d2 = np.array([math.cos(a2) * math.cos(e2), math.sin(a2) * math.cos(e2), math.sin(e2)]); v = np.linspace(0, 1, 5); w2 = np.cumsum(r.normal(0, .05, (5, 3)) * l2, 0); C = c + d2 * (v[:, None] * l2) + w2 - w2[0] + np.array([0, 0, .15 * l2]) * (v ** 2)[:, None]; W.append((C, rb * (1 - .82 * u) * .6 * (1 - .85 * v) + .004)); E.append((C[-1], .9)); E.append((C[2], .7))
            if bare or r.random() < .5:
                for _ in range(3 if bare else 1):
                    c3 = C[r.integers(1, 5)]; d3 = d2 + r.normal(0, .8, 3); d3 /= np.linalg.norm(d3); l3 = l2 * r.uniform(.3, .6); W.append((c3 + d3 * np.linspace(0, l3, 4)[:, None] + np.cumsum(r.normal(0, .03, (4, 3)), 0) * l3, np.linspace(.010, .003, 4)))
    P, F = tubes(W, 9, seed, .045); ob = [fast(f"{key}{seed}_wood", P, F, s.pbr("bark_brown_02", 1.1, bark, key="bark" + bark, bump=.9), True)]
    if not bare:
        C = np.array([e[0] for e in E]); K = np.array([e[1] for e in E]); i = r.choice(len(C), leaves, p=K / K.sum()); g = r.normal(0, 1, (leaves, 3)); g /= np.linalg.norm(g, axis=1)[:, None]; rr = r.uniform(.25, 1, leaves) ** .5; Q = C[i] + g * rr[:, None] * (np.array([.62, .62, .36]) * (spread / 3) * K[i][:, None]); n = g * .5 + np.array([0, 0, .6]) + r.normal(0, .5, (leaves, 3)); n /= np.linalg.norm(n, axis=1)[:, None]; t = np.cross(n, r.normal(0, 1, (leaves, 3))); t /= np.linalg.norm(t, axis=1)[:, None]; b = np.cross(n, t); ln = leaf * r.uniform(.7, 1.35, leaves)[:, None]
        V = np.stack([Q - t * ln * .5, Q - b * ln * .26 - n * ln * .06, Q + t * ln * .5, Q + b * ln * .26 - n * ln * .06], 1).reshape(-1, 3); ob.append(fast(f"{key}{seed}_leaves", V, np.arange(leaves * 4).reshape(-1, 4), leaf_mat(s, "leaf" + cols[0] + cols[1], *cols)))
    return ob, np.array([2 * spread, 2 * spread, h])


def bush(s, seed=1, h=.9, w=.8, leaves=5000, leaf=.05, cols=("#2c3820", "#56603a"), key="bush"):
    r = np.random.default_rng(seed); W, E = [], []
    for i in range(14):
        a, e = r.uniform(0, 6.3), r.uniform(.5, 1.45); L = r.uniform(.6, 1.0) * math.hypot(w * math.cos(e), h * math.sin(e)); v = np.linspace(0, 1, 5); d = np.array([math.cos(a) * math.cos(e), math.sin(a) * math.cos(e), math.sin(e)]); P = d * (v[:, None] * L) + np.cumsum(r.normal(0, .03, (5, 3)), 0); W.append((P, .012 * (1 - .8 * v) + .002)); E += [P[2], P[3], P[4]]
    P, F = tubes(W, 5, seed); C = np.array(E); i = r.integers(0, len(C), leaves); g = r.normal(0, 1, (leaves, 3)); g /= np.linalg.norm(g, axis=1)[:, None]; Q = C[i] + g * (r.uniform(0, 1, leaves) ** .5)[:, None] * np.array([.2, .2, .15]) * w; Q[:, 2] = np.maximum(Q[:, 2], .02); n = g + r.normal(0, .6, (leaves, 3)) + [0, 0, .5]; n /= np.linalg.norm(n, axis=1)[:, None]; t = np.cross(n, r.normal(0, 1, (leaves, 3))); t /= np.linalg.norm(t, axis=1)[:, None]; b = np.cross(n, t); ln = leaf * r.uniform(.7, 1.3, leaves)[:, None]; V = np.stack([Q - t * ln * .5, Q - b * ln * .24, Q + t * ln * .5, Q + b * ln * .24], 1).reshape(-1, 3)
    return [fast(f"{key}{seed}_w", P, F, s.plain("twig", "#4a3b2c", .9), True), fast(f"{key}{seed}_l", V, np.arange(leaves * 4).reshape(-1, 4), leaf_mat(s, "leaf" + cols[0] + cols[1], *cols))], np.array([2 * w, 2 * w, h])


def spots(seed, n, box, gap, ok=lambda x, y: True, tries=60):
    """n points at least `gap` apart inside box = (x0, y0, x1, y1) where ok(x, y)."""
    r = np.random.default_rng(seed); out = []
    for _ in range(n * tries):
        x, y = r.uniform(box[0], box[2]), r.uniform(box[1], box[3])
        if ok(x, y) and all((x - a) ** 2 + (y - b) ** 2 > gap * gap for a, b in out):
            out.append((x, y))
            if len(out) >= n:
                break
    return out


def hills(seed=1, amp=.25, wide=7.0, flat=None):
    """z = f(x, y) of soft ground; flat = (x, y, radius) stays level."""
    r = np.random.default_rng(seed); K = [(r.uniform(.5, 1.6) * 2 * np.pi / wide, r.uniform(0, 6.3), r.uniform(0, 6.3), r.uniform(.4, 1)) for _ in range(7)]
    def f(x, y):                                                   # noqa: E306
        x, y = np.asarray(x, float), np.asarray(y, float); z = sum(a * np.sin((x * math.cos(d) + y * math.sin(d)) * k + p) for k, d, p, a in K) * amp / 2.5
        for q in (flat or []):
            z = z * np.clip((np.hypot(x - q[0], y - q[1]) - q[2]) / 3.0, 0, 1)
        return z
    return f


def wood(s, pts, trees, gz, layer="back", seed=1, scale=(.85, 1.25), tilt=3, sink=.05):
    """Trees (a list of models) spread over points."""
    r = np.random.default_rng(seed)
    for x, y in pts:
        s.put(trees[r.integers(len(trees))], x, y, float(gz(x, y)) - sink, rz=r.uniform(0, 360), s=r.uniform(*scale), layer=layer, tilt=(r.uniform(-tilt, tilt), r.uniform(-tilt, tilt)))


def moon_disc(s, at, size, group="moon", power=2.0, col="#e6ecff"):
    n = 40; a = np.arange(n) * 2 * np.pi / n; at = np.array(at, float); d = at / np.linalg.norm(at); u = np.cross(d, [0, 0, 1]); u /= np.linalg.norm(u); v = np.cross(u, d); P = at + (np.cos(a)[:, None] * u + np.sin(a)[:, None] * v) * size; o = s.mesh("moon", P, [tuple(range(n))], None); s.glow(o, group, col, power); o.visible_diffuse = o.visible_glossy = o.visible_shadow = False; return o


def tufts(s, pts, gz, layer="back", seed=1, h=(.12, .38), n=46, w=.16, cols=("#8a7a4e", "#5f6638"), name="grass"):
    """Dry grass: a tuft of bent blades at every point, all in one mesh."""
    r = np.random.default_rng(seed); P = np.repeat(np.array([(x, y, float(gz(x, y))) for x, y in pts]), n, 0); m = len(P); H = np.repeat(r.uniform(*h, len(pts)), n) * r.uniform(.45, 1.15, m); a, q = r.uniform(0, 6.283, m), w * r.uniform(0, 1, m) ** .7; B = P + np.stack([np.cos(a) * q, np.sin(a) * q, 0 * q - .015], -1); d = a + r.normal(0, .7, m); D = np.stack([np.cos(d), np.sin(d), 0 * d], -1) * (H * r.uniform(.12, .75, m))[:, None]; T = np.stack([-np.sin(d), np.cos(d), 0 * d], -1) * r.uniform(.0022, .0048, m)[:, None]; Z = np.array([0, 0, 1.0]); V = []
    for k in (0, .5, 1.0):
        c = B + D * k * k + Z * (H * (k - .18 * k * k))[:, None]; f = 1 - .85 * k; V += [c - T * f, c + T * f]
    V = np.stack(V, 1).reshape(-1, 3); i = np.arange(m)[:, None] * 6; return s.add(fast(name, V, np.concatenate([i + [0, 1, 3, 2], i + [2, 3, 5, 4]]), leaf_mat(s, "grass" + cols[0] + cols[1], *cols, trans=.3)), layer)


# ------------------------------------------------------------------ camp
def tent(s, x, y, rz, col="#5d6b3a", layer="mid", w=1.25, d=1.15, h=1.35, gz=0.0, door=True, glow=None, seed=1):
    """A dome tent, its door towards -y before turning; glow = (group, energy): a lamp inside."""
    import stage
    n, k = 300, 90; U, V = np.meshgrid(np.linspace(0, 2 * np.pi, n + 1), np.linspace(0, 1, k), indexing="ij"); sq = (np.abs(np.cos(U)) ** 3.2 + np.abs(np.sin(U)) ** 3.2) ** (-1 / 3.2); rr = np.cos(V * np.pi / 2) ** .62 * sq * (1 - .05 * np.abs(np.cos(2 * U)) * np.sin(np.pi * V)); r = np.random.default_rng(seed); Z = h * np.sin(V * np.pi / 2) ** .92 + .008 * np.sin(U * 31 + V * 9) * np.sin(np.pi * V); P = np.stack([np.cos(U) * w * rr, np.sin(U) * d * rr, Z], -1)
    i = np.arange(n)[:, None] * k + np.arange(k - 1); F = np.stack([i, i + k, i + k + 1, i + 1], -1).reshape(-1, 4); uc = (U[:-1, :-1] + U[1:, 1:]) / 2; vc = (V[:-1, :-1] + V[1:, 1:]) / 2; off = np.abs((uc - 1.5 * np.pi)); hole = (off < .40 * np.sqrt(np.clip(1 - (vc / .62) ** 2.2, 0, 1))) & (vc < .62) if door else np.zeros_like(uc, bool); key = "tent" + col
    if key not in s._mats:
        m = bpy.data.materials.new(key); N, L = stage.nodes(m); b = N["Principled BSDF"]; b.inputs["Base Color"].default_value = (*stage.srgb(col), 1); b.inputs["Roughness"].default_value = .55; t = N.new("ShaderNodeBsdfTranslucent"); t.inputs[0].default_value = (*stage.srgb(col), 1); q = N.new("ShaderNodeMixShader"); q.inputs[0].default_value = .5; L.new(b.outputs[0], q.inputs[1]); L.new(t.outputs[0], q.inputs[2]); L.new(q.outputs[0], N["Material Output"].inputs[0]); s._mats[key] = m
    s.add(fast("tent", _rot(P.reshape(-1, 3), rz, (x, y, gz)), F[~hole.ravel()], s._mats[key], True), layer); pole = s.plain("pole", "#b9bdc0", .35, .5)
    ways = [(_rot(np.stack([np.cos(a) * w * f(q) * 1.012, np.sin(a) * d * f(q) * 1.012, h * np.sin(q * np.pi / 2) ** .92 * 1.012], -1), rz, (x, y, gz)), np.full(20, .008)) for a in np.arange(4) * np.pi / 2 + np.pi / 4 for q in [np.linspace(0, 1, 20)] for f in [lambda q, a=a: np.cos(q * np.pi / 2) ** .62 * (abs(math.cos(a)) ** 3.2 + abs(math.sin(a)) ** 3.2) ** (-1 / 3.2)]]
    for a in np.arange(4) * np.pi / 2 + np.pi / 4:                 # ropes and pegs
        e = _rot([[math.cos(a) * w * 1.75, math.sin(a) * d * 1.75, .02], [math.cos(a) * w * .86, math.sin(a) * d * .86, h * .62]], rz, (x, y, gz)); ways.append((e, [.003, .003]))
    pipes(s, ways, pole, layer, 6, "poles"); fl = _rot([(-w, -d, .03), (w, -d, .03), (w, d, .03), (-w, d, .03)], rz, (x, y, gz)); s.mesh("tentfloor", fl, [(0, 1, 2, 3)], s.plain("tarp", "#39424a", .7), layer)
    s.pillow(*_rot([[-.3, .35, 0]], rz, (x, y, 0))[0][:2], gz + .05, 1.5, .62, .2, rz=rz + 80, mat=s.pbr("cotton_jersey", .7, "#7a3d2c", key="sleep1"), layer=layer); s.pillow(*_rot([[.42, .35, 0]], rz, (x, y, 0))[0][:2], gz + .05, 1.5, .62, .2, rz=rz + 97, mat=s.pbr("cotton_jersey", .7, "#2f4c66", key="sleep2"), layer=layer)
    if glow:
        q = _rot([[0, .1, .78]], rz, (x, y, gz))[0]; s.lamp(glow[0], tuple(q), glow[1], "#ffb066", size=.06)


def camp_fire(s, x=0, y=0, gz=0.0, layer="mid", group="fire", power=150):
    """Ring of stones, burnt logs, embers and the light of the flames (the flames themselves are things of the film)."""
    r = np.random.default_rng(4); m = s.pbr("rock_face_03", .7, "#8f8578", key="firestone", bump=.8); em = []
    for i in range(13):
        a = i * 2 * np.pi / 13 + r.normal(0, .05); q = s.pillow(x + .43 * math.cos(a), y + .43 * math.sin(a), gz - .02, r.uniform(.17, .25), r.uniform(.14, .19), r.uniform(.12, .18), rz=math.degrees(a) + 90 + r.uniform(-20, 20), mat=m, layer=layer)
    s.box(x - .001, y - .001, gz, x, y, gz + .001, m, layer); lw = s.pbr("bark_brown_02", .5, "#2a201a", key="burnt")
    for i in range(6):
        a = i * 1.05 + .3; p = np.array([[x + .34 * math.cos(a), y + .34 * math.sin(a), gz + .06], [x + .02 * math.cos(a + 1), y + .02 * math.sin(a + 1), gz + .27]]); pipes(s, [(np.linspace(p[0], p[1], 5), np.array([.036, .034, .03, .028, .022]))], lw, layer, 8, "log")
    n = 26; U, V = np.meshgrid(np.linspace(0, 1, n), np.linspace(0, 2 * np.pi, n + 1), indexing="ij"); Z = .07 * (1 - U ** 2) + r.normal(0, .007, U.shape); P = np.stack([x + U * .33 * np.cos(V), y + U * .33 * np.sin(V), gz + Z], -1); i = np.arange(n - 1)[:, None] * (n + 1) + np.arange(n); F = np.stack([i, i + n + 1, i + n + 2, i + 1], -1).reshape(-1, 4); s.add(fast("ash", P.reshape(-1, 3), F, s.plain("ash", "#1b1715", .95), True), layer)
    for _ in range(46):
        a, q = r.uniform(0, 6.3), .27 * r.uniform(0, 1) ** .6; c = r.uniform(.012, .034); em.append(slab(s, (c * 1.6, c, c), (x + q * math.cos(a), y + q * math.sin(a), gz + .06 * (1 - (q / .33) ** 2) + .004), r.uniform(0, 180), None, layer, 0, "ember", (r.uniform(-30, 30), r.uniform(-30, 30))))
    s.glow(em, group, "#ff5a1c", 9); s.lamp(group, (x, y, gz + .36), power, "#ff9a50", size=.16)


# ------------------------------------------------------------------ rooms of Morocco
def bench(s, x0, y0, x1, y1, side="n", layer="back", cols=("#7a2b22", "#c9a25a"), h=.42, n=4, seed=1, cloth="quatrefoil_jacquard_fabric"):
    """A long Moroccan seat along a wall (side = where its back is): wooden base, thick mattress, a row of cushions."""
    base = s.pbr("rough_wood", 1.0, "#6b4529", key="benchwood", rough=.4); s.box(x0, y0, 0, x1, y1, .20, base, layer, .01); m = s.pbr(cloth, .55, cols[0], key="seat" + cols[0]); q = s.box(x0, y0, .20, x1, y1, h, m, layer, .045); r = np.random.default_rng(seed); alt = s.pbr(cloth, .45, cols[1], key="cush" + cols[1]); L = (x1 - x0) if side in "ns" else (y1 - y0)
    s.box(x0 + .01, y0 + .01, .165, x1 - .01, y1 - .01, .20, s.plain("gold", "#a8803a", .35, .7), layer)
    for i in range(n):
        c = (i + .5) / n * L; w = min(L / n * .92, .72); mm = m if i % 2 else alt; j = r.uniform(-4, 4)
        if side in "ns":
            y = y1 - .13 if side == "n" else y0 + .13; p = s.pillow(x0 + c, y, h + .13, w, .44, .17, rz=j, mat=mm, layer=layer, tilt=78 if side == "n" else -78)
        else:
            x = x0 + .13 if side == "w" else x1 - .13; p = s.pillow(x, y0 + c, h + .13, w, .44, .17, rz=(-90 if side == "e" else 90) + j, mat=mm, layer=layer, tilt=78)
    return q


def round_table(s, x, y, r=.52, h=.44, layer="table", col="#8a5a34", legs=True):
    n = 48; a = np.arange(n) * 2 * np.pi / n; P = np.array([(x + q * math.cos(t), y + q * math.sin(t), z) for q, z in ((r - .02, h - .05), (r, h - .045), (r, h - .008), (r - .01, h)) for t in a]); F = [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for j in range(3) for i in range(n)]; m = s.pbr("rough_wood", .9, col, key="rt" + col, rough=.3); s.mesh("rtop", P, F + [], m, layer, smooth=False); s.mesh("rtop2", P[3 * n:], [tuple(range(n))], m, layer); s.mesh("rtop3", P[:n], [tuple(range(n - 1, -1, -1))], m, layer)
    if legs:
        for t in (.8, 2.37, 3.94, 5.5):
            slab(s, (.05, .05, h - .05), (x + (r - .12) * math.cos(t), y + (r - .12) * math.sin(t), 0), math.degrees(t), m, layer, .006)


def glass_tea(s, x, y, z, layer="table", tea=True, h=.09):
    n = 20; a = np.arange(n) * 2 * np.pi / n; prof = [(.024, 0), (.026, h * .5), (.030, h)]; P = np.array([(x + q * math.cos(t), y + q * math.sin(t), z + zz) for q, zz in prof for t in a]); F = [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for j in range(2) for i in range(n)]; s.mesh("glass", P, F, s.glass(), layer, smooth=True)
    if tea:
        Q = np.array([(x + q * math.cos(t), y + q * math.sin(t), z + zz) for q, zz in ((.0225, .004), (.0265, h * .72)) for t in a]); s.mesh("tea", Q, [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)] + [tuple(range(n, 2 * n))], s.plain("tea", "#9a5a1c", .15), layer, smooth=True)


def plate(s, x, y, z, r=.11, layer="table", col="#d9d4c8", food=None, seed=1):
    n = 32; a = np.arange(n) * 2 * np.pi / n; P = np.array([(x + q * math.cos(t), y + q * math.sin(t), z + zz) for q, zz in ((r * .55, .002), (r * .7, .006), (r, .018), (r * .98, .021), (r * .68, .011)) for t in a]); F = [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for j in range(4) for i in range(n)] + [tuple(range(4 * n, 5 * n))]; s.mesh("plate", P, F, s.plain("china" + col, col, .25), layer, smooth=True); g = np.random.default_rng(seed)
    if food == "bread":
        for i in range(3):
            s.pillow(x + g.uniform(-.025, .025), y + g.uniform(-.025, .025), z + .012 + i * .022, r * 1.35, r * 1.3, .035, rz=g.uniform(0, 90), mat=s.pbr("dirt_floor", .3, "#e0ab66", key="bread", bump=.2), layer=layer)
    elif food:
        for i in range(12):
            t, q = g.uniform(0, 6.3), r * .45 * g.uniform(0, 1) ** .5; s.pillow(x + q * math.cos(t), y + q * math.sin(t), z + .010, .026, .022, .022, rz=g.uniform(0, 90), mat=s.plain("food" + food, food, .4), layer=layer)


def arch(s, x, y, w=1.1, h=2.35, spring=1.55, t=.16, axis="x", mat=None, layer="back", top=2.7, wide=None):
    """A wall piece with a pointed arch door (its hole w wide, h high), its middle at x, y; it fills up to `top` and `wide`."""
    wide = wide or w + .5; n = 18; a = np.linspace(0, 1, n); L = [(-w / 2, 0), (-w / 2, spring)] + [(-w / 2 * math.cos(q * np.pi / 2) ** .85, spring + (h - spring) * math.sin(q * np.pi / 2) ** .9) for q in a[1:]]; I = L + [(-p, z) for p, z in L[-2::-1]]; O = [(-wide / 2 if p < 0 else wide / 2, z) if z < spring else ((-wide / 2 + (p + w / 2) / w * wide), top) for p, z in I]; O[0] = (-wide / 2, 0); O[-1] = (wide / 2, 0); m = len(I); P = []
    for d in (-t / 2, t / 2):
        for p, z in I + O:
            P.append((x + p, y + d, z) if axis == "x" else (x + d, y + p, z))
    F = []
    for i in range(m - 1):
        F += [(i, i + 1, m + i + 1, m + i), (2 * m + i + 1, 2 * m + i, 3 * m + i, 3 * m + i + 1), (i + 1, i, 2 * m + i, 2 * m + i + 1)]
    return s.mesh("arch", P, F, mat, layer)


# ------------------------------------------------------------------ outside
def road_line(s, f, x, y0, y1, w=.12, dash=3.0, gap=4.5, layer="back", col="#c9c4b4"):
    y = y0
    while y < y1:
        q = np.linspace(y, min(y + dash, y1), 5); P = [(x(v) + d, v, float(f(x(v) + d, v)) + .012) for v in q for d in (-w / 2, w / 2)]; s.mesh("line", P, [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(4)], s.plain("line" + col, col, .6), layer); y += dash + gap


def boat(s, x, y, z, rz, L=5.2, B=1.75, D=.82, cols=("#1f5fa8", "#e8e4d8", "#b23a2a"), layer="back", tilt=(0, 0), seed=1):
    """A Moroccan fishing boat: blue planks, a white band, a red one, benches, oars."""
    n, k = 40, 15; u = np.linspace(-1, 1, n); v = np.linspace(-1, 1, k); U, V = np.meshgrid(u, v, indexing="ij"); wid = B / 2 * (1 - np.abs(U) ** 2.6 * np.where(U > 0, 1.0, .55)); sheer = D * (1 + .38 * U ** 2 * np.where(U > 0, 1.5, .8)); a = np.abs(V); Y = np.sign(V) * wid * a ** .62; Zq = sheer * a ** 1.9 + .12 * (U ** 4) * D; X = U * L / 2 + .16 * L * .5 * np.where(U > 0, U ** 3, 0) * a; P = np.stack([X, Y, Zq], -1).reshape(-1, 3); i = np.arange(n - 1)[:, None] * k + np.arange(k - 1); F = np.stack([i, i + 1, i + k + 1, i + k], -1).reshape(-1, 4); j = np.tile(np.arange(k - 1), n - 1); band = np.where((j == 0) | (j == k - 2), 1, np.where((j == 1) | (j == k - 3), 2, 0))
    def tr(P):                                                     # noqa: E306
        P = np.asarray(P, float); a, b = rad(tilt[0]), rad(tilt[1]); P = np.stack([P[:, 0], P[:, 1] * math.cos(a) - P[:, 2] * math.sin(a), P[:, 1] * math.sin(a) + P[:, 2] * math.cos(a)], -1); P = np.stack([P[:, 0] * math.cos(b) + P[:, 2] * math.sin(b), P[:, 1], -P[:, 0] * math.sin(b) + P[:, 2] * math.cos(b)], -1); return _rot(P, rz, (x, y, z))
    for b in range(3):
        o = fast("hull", tr(P), F[band == b], s.pbr("rough_wood", 1.3, cols[b], key="boat" + cols[b], gain=1.5, rough=.5), True); m = o.modifiers.new("s", "SOLIDIFY"); m.thickness = .035; s.add(o, layer)
    wd = s.pbr("rough_wood", .8, "#b08a5c", key="boatwood"); e = [(np.stack([X[:, q], Y[:, q], Zq[:, q]], -1), np.full(n, .032)) for q in (0, k - 1)]; pipes(s, [(tr(p), r_) for p, r_ in e], s.pbr("rough_wood", .8, cols[1], key="rim" + cols[1], gain=1.4), layer, 6, "rim")
    for t in (-.5, 0, .45):
        ww = B / 2 * (1 - abs(t) ** 2.6) * .9; q = tr([(t * L / 2 - .13, -ww, D * .72), (t * L / 2 + .13, -ww, D * .72), (t * L / 2 + .13, ww, D * .72), (t * L / 2 - .13, ww, D * .72), (t * L / 2 - .13, -ww, D * .67), (t * L / 2 + .13, -ww, D * .67), (t * L / 2 + .13, ww, D * .67), (t * L / 2 - .13, ww, D * .67)]); s.mesh("thwart", q, [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (2, 6, 7, 3), (1, 5, 6, 2), (3, 7, 4, 0)], wd, layer)
    pipes(s, [(tr(np.linspace((-L * .36, sg * B * .14, D * .80), (L * .34, sg * B * .2, D * .84), 6)), np.full(6, .022)) for sg in (-1, 1)], wd, layer, 6, "oar")


def heap(s, x, y, z, w, d, h, mat, layer="back", seed=1, n=60):
    """A heap (nets, sand, cloth)."""
    r = np.random.default_rng(seed); u = np.linspace(-1, 1, n); U, V = np.meshgrid(u, u, indexing="ij"); q = np.clip(1 - U ** 2 - V ** 2, 0, 1) ** .6; Z = q * h
    for _ in range(12):
        a, k, p = r.uniform(0, 3.14), r.uniform(5, 16), r.uniform(0, 6.3); Z += q * .055 * h * np.sin((U * math.cos(a) + V * math.sin(a)) * k + p + np.sin(V * 5 + p))
    P = np.stack([x + U * w / 2, y + V * d / 2, z + Z - .01], -1).reshape(-1, 3); i = np.arange(n - 1)[:, None] * n + np.arange(n - 1); s.add(fast("heap", P, np.stack([i, i + n, i + n + 1, i + 1], -1).reshape(-1, 4), mat, True), layer)


# ------------------------------------------------------------------ the mirror: a hole in the wall and the same room once more behind it
def mirror_world(s, plane, keep=lambda o: True, layer="mirror"):
    """Copies everything that stands in front of the wall x = plane to the other side of it (as a mirror shows it), lamps too. Call it at the end of build()."""
    from mathutils import Matrix
    M = Matrix.Translation((2 * plane, 0, 0)) @ Matrix.Scale(-1, 4, (1, 0, 0)); bpy.context.view_layer.update()
    for o in [o for obs in list(s.layers.values()) for o in obs]:
        if keep(o):
            low = {"floor": -.004, "ceiling": .004}.get(o.name.split(".")[0], 0); c = o.copy(); s.add(c, layer); c.matrix_world = Matrix.Translation((0, 0, low)) @ M @ o.matrix_world   # never in one plane with the real floor: it would shine through in black spots
            if o.lightgroup:
                c.lightgroup = o.lightgroup
    for l in list(s.lights):
        if l["loc"][0] < plane and l["kind"] in ("POINT", "SPOT", "AREA") and keep(l["o"]):
            c = l["o"].copy(); s.sc.collection.objects.link(c); c.matrix_world = M @ l["o"].matrix_world; c.lightgroup = l["group"]


# ------------------------------------------------------------------ things of a house
def lathe(s, prof, at, mat, layer="back", n=40, sx=1.0, sy=1.0, name="lathe", rz=0.0):
    """A turned thing: prof = [(radius, height), ...]; sx, sy make it oval."""
    a = np.arange(n) * 2 * np.pi / n; P = np.array([(q * math.cos(t) * sx, q * math.sin(t) * sy, z) for q, z in prof for t in a]); k = len(prof); i = np.arange(k - 1)[:, None] * n + np.arange(n); j = np.arange(k - 1)[:, None] * n + (np.arange(n) + 1) % n; return s.add(fast(name, _rot(P, rz, at), np.stack([i, j, j + n, i + n], -1).reshape(-1, 4), mat, True), layer)


def basin(s, x, y, layer="sink", h=.84, rz=0):
    """A wash basin on its foot, against a wall that stands at x + .24 (rz = 0: the tap is on the +x side)."""
    c = s.plain("ceramic", "#dcdad2", .12); m = s.plain("chrome", "#b9bdc2", .12, 1.0); lathe(s, [(.02, h - .13), (.10, h - .125), (.17, h - .08), (.205, h - .012), (.222, h), (.238, h - .004), (.24, h - .03), (.20, h - .13), (.10, h - .19), (.085, h - .24)], (x, y, 0), c, layer, 48, .98, 1.18, "bowl"); lathe(s, [(.115, 0), (.11, .02), (.075, .10), (.065, h - .30), (.09, h - .18)], (x + .05, y, 0), c, layer, 32, 1, 1, "foot")
    s.box(x + .13, y - .25, h - .06, x + .245, y + .25, h + .004, c, layer, .012); pipes(s, [(np.array([(x + .185, y, h), (x + .185, y, h + .10), (x + .165, y, h + .135), (x + .10, y, h + .14), (x + .055, y, h + .125), (x + .05, y, h + .105)]), np.array([.016, .013, .012, .011, .011, .011]))], m, layer, 12, "tap")
    for d in (-.10, .10):
        lathe(s, [(.012, 0), (.012, .03), (.026, .032), (.026, .052), (.001, .056)], (x + .185, y + d, h), m, layer, 16)


def tub(s, x0, y0, x1, y1, h=.55, layer="back"):
    c = s.plain("ceramic", "#dcdad2", .12); t = .07; s.box(x0, y0, 0, x1, y0 + t, h, c, layer, .015); s.box(x0, y1 - t, 0, x1, y1, h, c, layer, .015); s.box(x0, y0, 0, x0 + t, y1, h, c, layer, .015); s.box(x1 - t, y0, 0, x1, y1, h, c, layer, .015); s.box(x0, y0, 0, x1, y1, .14, c, layer)


def wall_lamp(s, at, group, power, col="#ffd9a8", layer="back", to=None, w=.36, axis="y"):
    x, y, z = at; o = slab(s, (.05, w, .06) if axis == "y" else (w, .05, .06), (x, y, z), 0, None, layer, .01, "tube"); s.glow(o, group, col, 14); s.lamp(group, (x - .10, y, z) if axis == "y" else (x, y - .10, z), power, col, size=(w, .08), kind="AREA", to=to or (x - 1, y, z - .5))


def table_lamp(s, x, y, z, group, power, col="#ffb673", layer="back", h=.36, shade="#d9b98a", r=.12, k=5):
    lathe(s, [(.001, 0), (.06, 0), (.062, .015), (.022, .04), (.018, h * .55)], (x, y, z), s.plain("lampfoot", "#5a3a26", .4), layer, 24); o = lathe(s, [(r, h * .5), (r * .72, h)], (x, y, z), None, layer, 32); s.glow(o, group, shade, k); s.lamp(group, (x, y, z + h * .62), power, col, size=.05)


def bed(s, x0, y0, x1, y1, head="n", cols=("#40586b", "#d8d4ca"), seed=2, layer="bed", frame="#5a3d28", rumple=.09):
    w = s.pbr("rough_wood", 1.2, frame, key="bedw" + frame, rough=.45); s.box(x0, y0, .12, x1, y1, .30, w, layer, .01); [slab(s, (.06, .06, .3), (a, b, 0), 0, w, layer) for a in (x0 + .05, x1 - .05) for b in (y0 + .05, y1 - .05)]; hy = (y1, y1 + .05) if head == "n" else (y0 - .05, y0); s.box(x0, hy[0], 0, x1, hy[1], .95, w, layer, .012)
    s.box(x0 + .02, y0 + .02, .30, x1 - .02, y1 - .02, .50, s.pbr("cotton_jersey", .8, cols[1], key="mat" + cols[1]), layer, .05); L = y1 - y0; a, b = (y0 - .02, y1 - L * .34) if head == "n" else (y0 + L * .34, y1 + .02); s.cloth(x0 - .02, a, x1 + .02, b, .545, s.pbr("cotton_jersey", .7, cols[0], key="bl" + cols[0]), layer, drop=.26, wave=rumple, seed=seed); s.pillow((x0 + x1) / 2, y1 - .24 if head == "n" else y0 + .24, .50, min(x1 - x0 - .12, .7), .42, .15, rz=4, mat=s.pbr("cotton_jersey", .8, "#e3dfd4", key="pw"), layer=layer)


# ------------------------------------------------------------------ an old family car (a plain saloon of the nineties, no mark on it)
def car(s, x, y, z=0.0, rz=0.0, col="#8f979b", layer="car", lights=None, name="car"):
    """4.3 m long; its front looks towards -y before turning. lights = group of its lamps (they then shine)."""
    import stage
    if "paint" + col not in s._mats:
        m = s.plain("paint" + col, col, .28, .25); b = m.node_tree.nodes["Principled BSDF"]; b.inputs["Coat Weight"].default_value = .6; b.inputs["Coat Roughness"].default_value = .06
    m, gl, bk, ch, rb = s._mats["paint" + col], s.plain("carglass", "#07090b", .05), s.plain("carblack", "#101113", .55), s.plain("chrome2", "#a9adb2", .2, .9), s.plain("tyre", "#131314", .85); T = lambda P: _rot(P, rz, (x, y, z))   # noqa: E731
    def ext(poly, hw, mat, bevel=0.0, off=0.0):                     # side outline [(length, height)], half width at each point
        n = len(poly); P = [(sg * (hw(h) + off), l, h) for sg in (-1, 1) for l, h in poly]; F = [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(i, n + i, n + (i + 1) % n, (i + 1) % n) for i in range(n)]; o = s.mesh(name, T(P), F, mat, layer, smooth=bool(bevel))
        if bevel:
            v = o.modifiers.new("b", "BEVEL"); v.width = bevel; v.segments = 3; v.limit_method = "ANGLE"; v.angle_limit = rad(18); w = o.modifiers.new("w", "WEIGHTED_NORMAL"); w.keep_sharp = False
        return o
    wd = lambda h: .83 if h < .60 else .835 - .02 * (h - .60) / .35 if h < .95 else .815 - (h - .95) * .40   # noqa: E731
    ext([(-2.10, .30), (-2.16, .42), (-2.13, .66), (-2.02, .74), (-1.02, .90), (1.42, .94), (2.02, .93), (2.12, .86), (2.15, .50), (2.10, .30)], wd, m, .045); ext([(-1.08, .88), (-.34, 1.36), (-.10, 1.41), (.82, 1.42), (1.02, 1.38), (1.58, .93)], wd, m, .035)
    side = lambda l, h, o=.006: [(sg * (wd(h) + o), l, h) for sg in (-1, 1)]   # noqa: E731
    for q in ([(-.90, .955), (-.34, 1.32), (.02, 1.355), (.02, .955)], [(.09, .955), (.09, 1.355), (.78, 1.36), (.80, .955)], [(.86, .955), (.86, 1.345), (.98, 1.32), (1.38, .97)]):
        for i, sg in enumerate((0, 1)):
            P = [side(l, h)[sg] for l, h in q]; s.mesh("glass_side", T(P), [(0, 1, 2, 3)], gl, layer)
    for a, b, c, d in (((-1.045, .915), (-.365, 1.355), .74, .60), ((1.545, .965), (1.035, 1.375), .72, .60)):
        n = np.array([a[1] - b[1], b[0] - a[0]]); n = n / np.hypot(*n) * .008 * (1 if a[0] < 0 else -1); n = n if n[1] > 0 else -n; s.mesh("glass_fr", T([(-c, a[0] + n[0], a[1] + n[1]), (c, a[0] + n[0], a[1] + n[1]), (d, b[0] + n[0], b[1] + n[1]), (-d, b[0] + n[0], b[1] + n[1])]), [(0, 1, 2, 3)], gl, layer)
    def bx(x0, y0, z0, x1, y1, z1, mat, bv=.006):                    # noqa: E306
        slab(s, (x1 - x0, y1 - y0, z1 - z0), T([((x0 + x1) / 2, (y0 + y1) / 2, z0)])[0], rz, mat, layer, bv)
    bx(-.85, -2.22, .34, .85, -2.10, .50, bk, .03); bx(-.85, 2.10, .34, .85, 2.21, .50, bk, .03); bx(-.44, -2.165, .56, .44, -2.12, .70, bk); [bx(-.42, -2.172, .575 + i * .03, .42, -2.16, .585 + i * .03, ch, 0) for i in range(4)]; bx(-.26, 2.14, .60, .26, 2.165, .71, s.plain("plate", "#c9c7bd", .5)); bx(-.24, -2.235, .37, .24, -2.215, .47, s._mats["plate"])
    for sg in (-1, 1):
        a, b = sorted((sg * .47, sg * .79))
        for y0, y1, z0, z1, c, g in ((-2.175, -2.11, .56, .71, "#fff1d6", "h"), (2.11, 2.165, .60, .78, "#7a120c", "t")):
            o = slab(s, (b - a, y1 - y0, z1 - z0), T([((a + b) / 2, (y0 + y1) / 2, z0)])[0], rz, s.plain("lens" + c, c, .15), layer, .012)
            if lights:
                s.glow(o, lights, "#ffedc8" if g == "h" else "#ff2a18", 22 if g == "h" else 7)
        bx(sg * .84 - .05, -.92, .93, sg * .84 + .05, -.80, 1.03, m, .02); [bx(sg * .845 - .012, l, .80, sg * .845 + .012, l + .15, .825, bk, .004) for l in (-.18, .62)]; [bx(sg * .838 - .004, l - .004, .42, sg * .838 + .004, l + .004, .93, bk, 0) for l in (-.88, .055, .84)]; bx(sg * .84 - .010, -2.0, .52, sg * .84 + .010, 2.0, .56, bk, .004)
        for l in (-1.32, 1.30):
            for q, d, mt, w in ((.345, .838, bk, .012), (.305, .80, rb, .20), (.19, .86, ch, .06)):
                n = 28; a = np.arange(n) * 2 * np.pi / n; P = [(sg * (d - w * k), l + q * math.cos(t), .305 + q * math.sin(t)) for k in (0, 1) for t in a]; s.mesh("wheel", T(P), [tuple(range(n)) if sg > 0 else tuple(range(n - 1, -1, -1)), tuple(range(2 * n - 1, n - 1, -1)) if sg > 0 else tuple(range(n, 2 * n))] + [(i, n + i, n + (i + 1) % n, (i + 1) % n) for i in range(n)], mt, layer)
    if lights:
        for sg in (-1, 1):
            q = T([(sg * .6, -2.2, .64)])[0]; s.lamp(lights, tuple(q), 260, "#ffe2b0", size=.06, kind="SPOT", to=tuple(T([(sg * .75, -12, .2)])[0]), angle=52, blend=.7)
