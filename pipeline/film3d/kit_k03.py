"""Moroccan building blocks for the places and things of film k03 (and any other film that plays in Morocco): zellige, carved plaster and cedar, arches, lattices, low sofas, brass lamps, leather books, doors.

Surfaces are drawn here (nothing downloaded): textures("k03_zellige") writes data/plates3d/_assets/k03_*_{diff,rough,disp}.jpg, then s.pbr("k03_zellige", .5) finds them like any other surface.
Things (a closed old book, an open one, a lorry, a heap of sand, a carved door, a stick, a shoe, a glass) are written once to data/actors3d/lib by things().
"""
import json
import math
from pathlib import Path

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
ASSETS, LIB = ROOT / "data/plates3d/_assets", ROOT / "data/actors3d/lib"
rad = math.radians


# ------------------------------------------------------------------ surfaces
def _star(cx, cy, r, a0=0.0, n=8, k=.7654):
    """An eight-pointed star (two squares laid over each other)."""
    return [(cx + (r if i % 2 == 0 else r * k) * math.cos(rad(a0 + 360 * i / (2 * n))), cy + (r if i % 2 == 0 else r * k) * math.sin(rad(a0 + 360 * i / (2 * n)))) for i in range(2 * n)]


def _hand(c, r, k=.10):
    q = 1 + r.normal(0, k); return tuple(int(min(max(v * q + r.normal(0, 3), 0), 255)) for v in c)


def _zellige(cols, cells=4, n=2048, seed=1, wear=.12):
    """Stars and crosses, cut by hand: every piece has its own shade, the joints are fine and pale."""
    S = 2; N = n * S; p = N // cells; r = np.random.default_rng(seed); star, inner, core, cross, dot, joint = cols; im = Image.new("RGB", (N, N), joint); d = ImageDraw.Draw(im); H = Image.new("L", (N, N), 60); h = ImageDraw.Draw(H); C = {}; g = p * .012
    def every(cx, cy, f):
        for dx in (-N, 0, N):
            for dy in (-N, 0, N):
                if -p < cx + dx < N + p and -p < cy + dy < N + p:
                    f(cx + dx, cy + dy)
    for i in range(cells):
        for j in range(cells):
            cx, cy = (i + .5) * p, (j + .5) * p; q = [_hand(cross, r) for _ in range(5)]
            def crossf(x, y, q=q):                                 # the cross between four stars: four arms and a square
                a = p * .5; t = p * .2071
                for k in range(4):
                    w = rad(90 * k); co, si = math.cos(w), math.sin(w); P = [(t * .98, 0), (t * 1.06, -t * .0), (a * .56, -t * .70), (a * .985 - g, 0), (a * .56, t * .70)]; P = [(t * .55, 0), (a * .5858, -(a * .4142 - g * 1.2)), (a - g * 2.2, 0), (a * .5858, a * .4142 - g * 1.2)]; P = [(x + u * co - v * si, y + u * si + v * co) for u, v in P]; d.polygon(P, fill=q[k]); h.polygon(P, fill=205)
                b = p * .115; P = [(x + b, y), (x, y + b), (x - b, y), (x, y - b)]; d.polygon(P, fill=joint); b -= g; P = [(x + b, y), (x, y + b), (x - b, y), (x, y - b)]; d.polygon(P, fill=_hand(dot, r, .03)); h.polygon(P, fill=200)
            every(cx + p / 2, cy + p / 2, crossf)
    for i in range(cells):
        for j in range(cells):
            cx, cy = (i + .5) * p, (j + .5) * p; s1 = [_hand(star, r) for _ in range(8)]; s2, s3 = _hand(inner, r, .05), _hand(core, r)
            def starf(x, y, s1=s1, s2=s2, s3=s3):
                R = p * .5 - g; d.polygon(_star(x, y, p * .5 + g, 0), fill=joint); O, I = _star(x, y, R), _star(x, y, R * .66)
                for k in range(8):
                    P = [O[2 * k - 1], O[2 * k], O[2 * k + 1], I[2 * k + 1], I[2 * k], I[2 * k - 1]]; d.polygon(P, fill=s1[k]); h.polygon(P, fill=205); d.line([O[2 * k + 1], I[2 * k + 1]], fill=joint, width=max(int(g * .9), 1)); h.line([O[2 * k + 1], I[2 * k + 1]], fill=70, width=max(int(g * .9), 1))
                d.polygon(_star(x, y, R * .66), fill=joint); d.polygon(_star(x, y, R * .63), fill=s2); h.polygon(_star(x, y, R * .63), fill=215); d.polygon(_star(x, y, R * .34, 22.5), fill=joint); d.polygon(_star(x, y, R * .31, 22.5), fill=s3); h.polygon(_star(x, y, R * .31, 22.5), fill=200)
            every(cx, cy, starf)
    im, H = im.resize((n, n), Image.LANCZOS), H.resize((n, n), Image.LANCZOS); return _aged(im, H, r, wear, (.16, .55))


def _noise(n, k, r):
    a = r.random((k, k)); return np.asarray(Image.fromarray(np.tile(a, (3, 3)).astype("f4")).resize((3 * n, 3 * n), Image.BICUBIC))[n:2 * n, n:2 * n]


def _aged(im, H, r, wear, rough):
    n = im.size[0]; a = np.asarray(im).astype("f4"); w = (_noise(n, 8, r) * .5 + _noise(n, 40, r) * .3 + _noise(n, 160, r) * .2)[..., None]; a = a * (1 - wear * 2 * (w - .35)) + 6 * wear * r.normal(0, 1, a.shape); h = np.asarray(H).astype("f4") + 14 * _noise(n, 130, r); ro = np.where(np.asarray(H) > 140, rough[0] + .22 * w[..., 0], rough[1] + .2) * 255
    return [Image.fromarray(x.clip(0, 255).astype("u1")) for x in (a, ro, h)]


def _carved(col, dark, n=1536, cells=2, seed=2, lines=((.5, .030), (.36, .022), (.2, .018)), gloss=.75, grain=0.0):
    """Carved work: bands of stars that cross each other, deep ground (plaster or cedar)."""
    S = 2; N = n * S; p = N // cells; H = Image.new("L", (N, N), 0); d = ImageDraw.Draw(H); r = np.random.default_rng(seed)
    for i in range(-1, cells + 1):
        for j in range(-1, cells + 1):
            for ox, oy in ((0, 0), (.5, .5)):
                x, y = (i + .5 + ox) * p, (j + .5 + oy) * p
                for q, w in lines:
                    for a in (0, 22.5):
                        P = _star(x, y, p * q, a, 8, .7654); d.line(P + [P[0], P[1]], fill=255, width=int(p * w), joint="curve")
                d.polygon(_star(x, y, p * .085), fill=235)
                for k in range(8):
                    a = rad(k * 45 + 22.5); u, v = x + p * .27 * math.cos(a), y + p * .27 * math.sin(a); e = p * .030; d.ellipse((u - e, v - e, u + e, v + e), fill=190)
    H = H.resize((n, n), Image.LANCZOS); b = H.filter(ImageFilter.GaussianBlur(n / 420)); deep = np.asarray(H.filter(ImageFilter.GaussianBlur(n / 130))).astype("f4") / 255; h = np.asarray(b).astype("f4"); k = (.35 * deep + .65 * h / 255)[..., None]; c = np.array(dark, "f4") * (1 - k) + np.array(col, "f4") * k; w = (_noise(n, 6, r) * .6 + _noise(n, 60, r) * .4)[..., None]; c = c * (.86 + .26 * w)
    if grain:
        g = np.asarray(Image.fromarray((r.random((n, 24)) * 255).astype("u1")).resize((n, n), Image.BICUBIC)).astype("f4")[..., None] / 255; c = c * (1 - grain + 2 * grain * g)
    return [Image.fromarray(np.clip(x, 0, 255).astype("u1")) for x in (c, np.full((n, n), gloss * 255) - 30 * k[..., 0], h)]


def _brocade(ground, motif, thin, n=1024, seed=3):
    """The cloth of a Moroccan sofa: broad bands with a shining pattern, thin gold lines."""
    r = np.random.default_rng(seed); im = Image.new("RGB", (n, n), ground); d = ImageDraw.Draw(im); H = Image.new("L", (n, n), 90); h = ImageDraw.Draw(H); b = n // 4
    for i in range(4):
        x = i * b
        if i % 2:
            d.rectangle((x, 0, x + b, n), fill=tuple(int(v * .62) for v in ground))
        for q in (8, b - 12):
            d.rectangle((x + q, 0, x + q + 5, n), fill=thin); h.rectangle((x + q, 0, x + q + 5, n), fill=200)
        for j in range(8):
            y = (j + .5) * n / 8; k = motif if i % 2 == 0 else thin; R = b * (.30 if i % 2 == 0 else .20); P = _star(x + b / 2, y, R, 0); d.polygon(P, fill=k); h.polygon(P, fill=210); d.polygon(_star(x + b / 2, y, R * .62, 22.5), fill=ground); d.polygon(_star(x + b / 2, y, R * .30, 0), fill=thin); [d.ellipse((x + b / 2 - 5 + u, y + n / 16 - 5, x + b / 2 + 5 + u, y + n / 16 + 5), fill=thin) for u in (-b * .2, 0, b * .2)]
    a = np.asarray(im).astype("f4"); t = (np.indices((n, n)).sum(0) % 4 < 2)[..., None]; a = a * (.90 + .14 * t) * (.92 + .16 * _noise(n, 24, r)[..., None]); return [Image.fromarray(x.clip(0, 255).astype("u1")) for x in (a, np.full((n, n), 175.0) - .35 * np.asarray(H), np.asarray(H) + 18.0 * t[..., 0])]


def _rug(ground=(122, 34, 26), n=(1024, 1536), seed=4):
    """A knotted rug of the Atlas: diamonds in cream, ochre and black on red, uneven knots."""
    W, H = n; r = np.random.default_rng(seed); im = Image.new("RGB", n, ground); d = ImageDraw.Draw(im); cr, oc, bl, gr = (214, 196, 160), (178, 116, 42), (32, 26, 26), (52, 74, 58)
    for k, (m, c) in enumerate(((0, bl), (26, oc), (44, ground), (70, cr), (84, bl))):
        d.rectangle((m, m, W - m, H - m), fill=c)
    d.rectangle((96, 96, W - 96, H - 96), fill=ground)
    for x in np.arange(130, W - 110, 66):
        for y in (118, H - 162):
            d.polygon([(x, y + 22), (x + 22, y), (x + 44, y + 22), (x + 22, y + 44)], fill=cr); d.polygon([(x + 11, y + 22), (x + 22, y + 11), (x + 33, y + 22), (x + 22, y + 33)], fill=bl)
    for i, y in enumerate((H * .27, H * .5, H * .73)):
        for q, c in ((250, bl), (232, cr), (196, ground), (168, oc), (140, bl), (118, gr if i % 2 else cr), (70, ground), (38, oc)):
            d.polygon([(W / 2 - q * 1.35, y), (W / 2, y - q * .70), (W / 2 + q * 1.35, y), (W / 2, y + q * .70)], fill=c)
        for sx in (-1, 1):
            for q, c in ((70, cr), (54, bl), (34, oc)):
                X = W / 2 + sx * 345; Y = y + 176; d.polygon([(X - q, Y), (X, Y - q), (X + q, Y), (X, Y + q)], fill=c) if i < 2 else None
    s = 3; a = np.asarray(im.resize((W // s, H // s), Image.BILINEAR)).astype("f4"); a = a * (1 + r.normal(0, .10, a.shape[:2] + (1,))) * (.86 + .24 * np.asarray(Image.fromarray((r.random((24, 1)) * 255).astype("u1")).resize((W // s, H // s), Image.BICUBIC))[..., None] / 255); a = np.kron(a, np.ones((s, s, 1)))[:H, :W]; return Image.fromarray(a.clip(0, 255).astype("u1")).filter(ImageFilter.GaussianBlur(.8))


def _leather(col=(70, 34, 20), n=(720, 1024), seed=7, frame=True):
    """The cover of the old book: worn leather with a stamped frame and a rosette, no word on it."""
    W, H = n; r = np.random.default_rng(seed); a = np.ones((H, W), "f4")
    for k, q in ((6, .30), (24, .20), (90, .16), (300, .10)):
        a += (np.asarray(Image.fromarray((r.random((k * H // W + 2, k + 2)) * 255).astype("u1")).resize((W, H), Image.BICUBIC)) / 255 - .5) * q * 2
    L = Image.new("L", n, 0); d = ImageDraw.Draw(L)
    if frame:
        for m, w in ((38, 7), (56, 3), (92, 3)):
            d.rectangle((m, m, W - m, H - m), outline=255, width=w)
        for R, w in ((190, 6), (150, 3), (110, 5), (60, 4)):
            for q in (0, 22.5):
                P = _star(W / 2, H / 2, R, q); d.line(P + P[:2], fill=235, width=w, joint="curve")
        for cx, cy in ((92, 92), (W - 92, 92), (92, H - 92), (W - 92, H - 92)):
            d.pieslice((cx - 110, cy - 110, cx + 110, cy + 110), 0, 360, outline=220, width=4); d.line(_star(cx, cy, 70, 0) + _star(cx, cy, 70, 0)[:1], fill=200, width=3)
    e = np.asarray(L.filter(ImageFilter.GaussianBlur(1.2))).astype("f4") / 255; s = np.asarray(ImageChops.offset(L, 2, 3).filter(ImageFilter.GaussianBlur(2))).astype("f4") / 255; y, x = np.mgrid[0:H, 0:W]; b = np.exp(-np.minimum(np.minimum(x, W - x) / W, np.minimum(y, H - y) / H) * 30); wear = (r.random((H // 6 + 1, W // 6 + 1)) > .5).astype("u1") * 255; wear = np.asarray(Image.fromarray(wear).resize((W, H), Image.BICUBIC).filter(ImageFilter.GaussianBlur(3))) / 255
    c = np.array(col, "f4") * a[..., None]; c = c * (1 - .55 * s[..., None]); gold = np.array((168, 124, 58), "f4"); k = (e * np.clip(wear * 1.5 - .35, 0, 1) * .75)[..., None]; c = c * (1 - k) + gold * k; c = c * (1 + .9 * (b * wear)[..., None]); return Image.fromarray(c.clip(0, 255).astype("u1"))


def _page(seed=3, n=(720, 1024)):
    """A page nobody can read: brown strokes out of focus, a stained border."""
    W, H = n; r = np.random.default_rng(seed); im = Image.new("RGB", n, (206, 184, 140)); d = ImageDraw.Draw(im); y = 90
    while y < H - 90:
        x = W - 80 - r.integers(0, 30)
        while x > 90 + (r.integers(0, 200) if r.random() < .15 else 0):
            w = r.integers(16, 74); c = (74, 50, 36) if r.random() < .93 else (138, 46, 32); d.line([(x, y + r.integers(-5, 6)), (x - w * .4, y + r.integers(-9, 10)), (x - w, y + r.integers(-4, 5))], fill=c, width=int(r.integers(5, 11)), joint="curve"); x -= w + r.integers(9, 18)
        y += 47
    im = im.filter(ImageFilter.GaussianBlur(5.5)); a = np.asarray(im).astype("f4"); Y, X = np.mgrid[0:H, 0:W]; e = np.minimum(np.minimum(X, W - X) / W, np.minimum(Y, H - Y) / H); s = np.asarray(Image.fromarray((r.random((14, 10)) * 255).astype("u1")).resize((W, H), Image.BICUBIC)).astype("f4") / 255; a = a * (1 - .5 * np.exp(-e * 16) * (.5 + s))[..., None] * (.86 + .22 * s)[..., None]; return Image.fromarray(a.clip(0, 255).astype("u1"))


SURFACES = {
    "k03_zellige": lambda: _zellige(((24, 62, 128), (226, 222, 206), (186, 128, 40), (18, 104, 88), (226, 222, 206), (206, 200, 184)), seed=1),
    "k03_zellige_green": lambda: _zellige(((22, 96, 66), (222, 216, 196), (172, 116, 38), (34, 34, 38), (222, 216, 196), (200, 194, 176)), seed=5),
    "k03_floor": lambda: _zellige(((168, 104, 70), (206, 190, 158), (44, 84, 76), (190, 172, 138), (120, 62, 42), (150, 138, 116)), seed=9, wear=.2),
    "k03_gebs": lambda: _carved((232, 220, 198), (120, 104, 84)),
    "k03_cedar": lambda: _carved((132, 82, 46), (38, 20, 11), seed=5, gloss=.62, grain=.16),
    "k03_brocade": lambda: _brocade((112, 26, 30), (172, 122, 58), (204, 172, 110)),
    "k03_brocade_blue": lambda: _brocade((26, 54, 82), (150, 128, 84), (200, 176, 124), seed=8),
}


def textures(*names):
    """Draws the missing surfaces (once) and gives back the first name."""
    for n in names:
        if not (ASSETS / f"{n}_diff.jpg").exists():
            for q, im in zip(("disp", "rough", "diff"), reversed(SURFACES[n]())) if False else zip(("diff", "rough", "disp"), SURFACES[n]()):
                im.save(ASSETS / f"{n}_{q}.jpg", quality=93)
    return names[0]


def flat(name, make):
    p = ASSETS / f"{name}.jpg"
    if not p.exists():
        make().convert("RGB").save(p, quality=92)
    return p


# ------------------------------------------------------------------ forms (inside Blender)
def lathe(s, prof, at, mat, layer="back", n=28, name="lathe", rz=0.0, squash=1.0):
    """A round thing from its outline [(radius, height), ...], from below to above."""
    a = np.linspace(0, 2 * np.pi, n + 1)[:-1]; P = np.array([(r * math.cos(q), r * math.sin(q) * squash, z) for r, z in prof for q in a]); F = [(i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j) for i in range(len(prof) - 1) for j in range(n)]; o = s.mesh(name, P, F, mat, layer, smooth=True); o.location = at; o.rotation_euler = (0, 0, rad(rz)); return o


def uvquad(s, c, mat, layer="back", name="cloth", nx=1, ny=1, lift=None):
    """A picture on a rectangle: corners c = below left, below right, above right, above left."""
    c = np.asarray(c, float); U, V = np.meshgrid(np.linspace(0, 1, nx + 1), np.linspace(0, 1, ny + 1), indexing="ij"); P = (c[0] * ((1 - U) * (1 - V))[..., None] + c[1] * (U * (1 - V))[..., None] + c[2] * (U * V)[..., None] + c[3] * ((1 - U) * V)[..., None])
    if lift is not None:
        P[..., 2] += lift(U, V)
    i = np.arange(nx)[:, None] * (ny + 1) + np.arange(ny); F = np.stack([i, i + ny + 1, i + ny + 2, i + 1], -1).reshape(-1, 4); o = s.mesh(name, P.reshape(-1, 3), F, mat, layer, smooth=True); uv = o.data.uv_layers.new(name="uv"); T = np.stack([U, V], -1).reshape(-1, 2); L = np.zeros(len(o.data.loops), int); o.data.loops.foreach_get("vertex_index", L); uv.data.foreach_set("uv", T[L].astype("f4").ravel()); return o


def rug(s, x, y, w=1.6, d=2.4, rz=0.0, z=.012, layer="back", seed=4, ground=(122, 34, 26)):
    p = flat(f"k03_rug{seed}", lambda: _rug(ground, seed=seed)); m = s.picture(p, f"rug{seed}", rough=.95); co, si = math.cos(rad(rz)), math.sin(rad(rz)); C = [(x + u * co - v * si, y + u * si + v * co, z) for u, v in ((-w / 2, -d / 2), (w / 2, -d / 2), (w / 2, d / 2), (-w / 2, d / 2))]; r = np.random.default_rng(seed); ph = r.uniform(0, 6, 4)
    return uvquad(s, C, m, layer, "rug", 40, 60, lambda U, V: .006 * np.sin(U * 9 + ph[0]) * np.sin(V * 7 + ph[1]) + .004 * np.sin(V * 23 + ph[2]) * (U > .8))


def arch_pts(w, h, over=1.10, n=22):
    """The line of a horseshoe opening from below left to below right: w wide between the posts, h high at its top."""
    R = w / 2 * over; b = math.asin(min((w / 2) / R, 1)); zc = h - R; dz = R * math.cos(b); a = np.linspace(math.pi + (math.pi / 2 - b), -(math.pi / 2 - b), n); return np.array([(-w / 2, 0.0), (-w / 2, zc - dz)] + [(R * math.cos(q), zc + R * math.sin(q)) for q in a] + [(w / 2, zc - dz), (w / 2, 0.0)]), zc


def arch(s, x, y, w, h, W, H, t=.32, axis="x", mat=None, trim=None, layer="back", over=1.10):
    """A piece of wall W x H (its middle at x, y; t thick) with a horseshoe door in it, and a raised band round the opening."""
    I, zc = arch_pts(w, h, over); n = len(I); O = []
    for u, v in I:
        if v <= zc:
            O.append((math.copysign(W / 2, u), v))
        else:
            k = min(W / 2 / max(abs(u), 1e-6), (H - zc) / max(v - zc, 1e-6)); O.append((u * k, zc + (v - zc) * k))
    O = np.array(O); c = [i for i in range(1, n) if (abs(O[i - 1][0]) >= W / 2 - 1e-6) != (abs(O[i][0]) >= W / 2 - 1e-6) and O[i][1] > zc]
    for i in c:                                                    # the corners of the wall
        j = i if abs(O[i][0]) < W / 2 - 1e-6 else i - 1; O[j] = (math.copysign(W / 2, O[j][0]), H)
    def wall(A, B, f0, f1, m, nm):
        P = [(*p, f0) for p in A] + [(*p, f0) for p in B] + [(*p, f1) for p in A] + [(*p, f1) for p in B]; k = len(A); F = []
        for i in range(k - 1):
            F += [(i, i + 1, k + i + 1, k + i), (2 * k + i + 1, 2 * k + i, 3 * k + i, 3 * k + i + 1), (i + 1, i, 2 * k + i, 2 * k + i + 1), (k + i, k + i + 1, 3 * k + i + 1, 3 * k + i)]
        V = [(x + a, y + f, z) if axis == "x" else (x + f, y + a, z) for a, z, f in P]; return s.mesh(nm, V, F, m, layer)
    wall(I, O, -t / 2, t / 2, mat, "arch")
    if trim:
        J = I.copy(); d = I - np.array([0, zc]); L = np.linalg.norm(d, axis=1); up = I[:, 1] > zc - w * .3; J[up] = I[up] + d[up] / L[up][:, None] * .13; J[~up, 0] += np.sign(J[~up, 0]) * .13
        for f0, f1 in ((-t / 2 - .02, -t / 2 + .0002), (t / 2 - .0002, t / 2 + .02)):
            wall(I, J, f0, f1, trim, "arch trim")


def column(s, x, y, h, mat, cap=None, r=.13, layer="back"):
    lathe(s, [(r * 1.5, 0), (r * 1.5, .10), (r * 1.15, .14), (r * 1.05, .20), (r, .24), (r * .94, h - .42), (r * 1.05, h - .40), (r * 1.05, h - .36), (r * .98, h - .34)], (x, y, 0), mat, layer, 24, "column")
    from kit import slab
    c = cap or mat; lathe(s, [(r * .98, h - .34), (r * 1.25, h - .22), (r * 1.7, h - .10), (r * 1.75, h - .06)], (x, y, 0), c, layer, 8, "capital", 22.5); slab(s, (r * 3.4, r * 3.4, .07), (x, y, h - .07), 0, c, layer, .008, "abacus")


def lattice(s, x0, x1, z0, z1, y, mat, axis="x", pitch=.085, w=.013, layer="back", frame=.05):
    """A turned wood lattice in a window: upright, lying and slanted bars that make small stars; the sun draws it on the floor."""
    from kit import slab
    def bar(a, b, th=w, dp=w):
        (u0, v0), (u1, v1) = a, b; L = math.hypot(u1 - u0, v1 - v0); an = math.degrees(math.atan2(v1 - v0, u1 - u0)); o = s.box(-L / 2, -dp / 2, -th / 2, L / 2, dp / 2, th / 2, mat, layer, 0, "lattice"); o.location = ((u0 + u1) / 2, y, (v0 + v1) / 2) if axis == "x" else (y, (u0 + u1) / 2, (v0 + v1) / 2); o.rotation_euler = (0, -rad(an), 0) if axis == "x" else (rad(an), 0, rad(90)) if False else (0, -rad(an), rad(90))
    for q in np.arange(x0 + pitch / 2, x1, pitch):
        bar((q, z0), (q, z1))
    for q in np.arange(z0 + pitch / 2, z1, pitch):
        bar((x0, q), (x1, q))
    W, H = x1 - x0, z1 - z0
    for q in np.arange(-H, W, pitch * 1.0):
        a, b = max(q, 0), min(q + H, W)
        if b - a > .02:
            bar((x0 + a, z0 + a - q), (x0 + b, z0 + b - q), w * .7, w * .6); bar((x0 + a, z1 - a + q), (x0 + b, z1 - b + q), w * .7, w * .6)
    for a, b in (((x0, z0), (x1, z0)), ((x0, z1), (x1, z1)), ((x0, z0), (x0, z1)), ((x1, z0), (x1, z1)), ((x0, (z0 + z1) / 2), (x1, (z0 + z1) / 2))):
        bar(a, b, frame, frame)


def dado(s, x0, y0, x1, y1, h=1.05, sides="nsew", tex="k03_zellige", size=.5, layer="back", holes=None, t=.02, band=True):
    """Zellige on the lower part of the walls of a room (inner faces at x0, y0, x1, y1), with a dark band and a narrow carved line above; holes = {"s": [(from, to)]} in x or y."""
    m = s.pbr(textures(tex), size, "#ffffff", bump=.25, key="dado" + tex); b = s.pbr(textures("k03_zellige_green"), .24, "#5a6a66", bump=.2, key="dadoband"); c = s.pbr(textures("k03_gebs"), .34, "#e6dac4", bump=.8, key="dadoline"); holes = holes or {}
    for k in sides:
        lo, hi = (x0, x1) if k in "ns" else (y0, y1); a = lo
        for p, q in sorted(holes.get(k, [])) + [(hi, hi)]:
            if p - a > .02:
                for z0, z1, tt, mm in ((0, .13, t + .006, b), (.13, h - .10, t, m), (h - .10, h, t + .006, b), *(((h, h + .11, t + .010, c),) if band else ())):
                    X = (a, y1 - tt, p, y1) if k == "n" else (a, y0, p, y0 + tt) if k == "s" else (x1 - tt, a, x1, p) if k == "e" else (x0, a, x0 + tt, p); s.box(X[0], X[1], z0, X[2], X[3], z1, mm, layer, 0, "dado")
            a = q


def frieze(s, x0, y0, x1, y1, z, h=.34, sides="nsew", layer="back", t=.03, size=.55):
    m = s.pbr(textures("k03_gebs"), size, "#efe4cf", bump=1.0, key="frieze"); e = s.plain("friezeedge", "#d8c8a8", .8)
    for k in sides:
        X = (x0, y1 - t, x1, y1) if k == "n" else (x0, y0, x1, y0 + t) if k == "s" else (x1 - t, y0, x1, y1) if k == "e" else (x0, y0, x0 + t, y1); s.box(X[0], X[1], z, X[2], X[3], z + h, m, layer, 0, "frieze"); g = .02
        for zz in (z - .03, z + h):
            s.box(X[0] - g * (k in "ew") * 0, X[1], zz, X[2], X[3], zz + .03, e, layer, 0, "frieze") if False else s.box(X[0] - (g if k == "e" else 0), X[1] - (g if k == "n" else 0), zz, X[2] + (g if k == "w" else 0), X[3] + (g if k == "s" else 0), zz + .03, e, layer, 0, "frieze")


def beams(s, x0, y0, x1, y1, z, n=9, axis="x", w=.09, h=.13, layer="back", col="#6b4428"):
    """A ceiling of cedar beams with boards above."""
    m = s.pbr("weathered_brown_planks", 1.4, col, key="beam" + col); b = s.pbr("dark_wooden_planks", 1.6, "#8c6244", key="boards"); s.box(x0, y0, z + h, x1, y1, z + h + .03, b, layer, 0, "boards")
    for i in range(n):
        q = (i + .5) / n; s.box(*((x0, y0 + (y1 - y0) * q - w / 2, z, x1, y0 + (y1 - y0) * q + w / 2, z + h) if axis == "x" else (x0 + (x1 - x0) * q - w / 2, y0, z, x0 + (x1 - x0) * q + w / 2, y1, z + h)), m, layer, .008, "beam")


def sofa(s, x, y, L, rz=0.0, d=.78, layer="back", tex="k03_brocade", seed=1, base="#5a3a24", cushions=None):
    """A low Moroccan bench sofa, its back edge along the wall at y (before turning), L long: wooden foot, thick mattress, a row of standing back cushions, small cushions."""
    from kit import _rot, slab
    r = np.random.default_rng(seed); m = s.pbr(textures(tex), .8, "#ffffff", bump=.3, key=tex + "s"); w = s.pbr(textures("k03_cedar"), .5, base if base != "#5a3a24" else "#c89a70", bump=.8, key="sofafoot"); T = lambda p: _rot([p], rz, (x, y, 0))[0]   # noqa: E731
    slab(s, (L, d - .05, .17), T((0, -d / 2 + .02, 0)), rz, w, layer, .01, "sofa foot"); slab(s, (L, d, .23), T((0, -d / 2, .17)), rz, m, layer, .06, "mattress"); n = max(int(round(L / .72)), 1); cw = L / n
    for i in range(n):
        p = T((-L / 2 + cw * (i + .5), -.13, .40)); o = s.pillow(p[0], p[1], p[2] + .10, cw * .98, .46, .20, rz=rz + r.uniform(-2, 2), mat=m, layer=layer, tilt=78 + r.uniform(-4, 3)); o.name = "back cushion"
    for u, c in cushions or ():
        p = T((u, -.33 + r.uniform(-.03, .03), .40)); o = s.pillow(p[0], p[1], p[2] + .09, .40, .40, .15, rz=rz + r.uniform(-14, 14), mat=s.pbr("rough_linen", .7, c, key="cu" + c), layer=layer, tilt=62 + r.uniform(-8, 8))


def lantern(s, x, y, z, group, power=20.0, col="#ffae5c", r=.15, h=.42, chain=None, layer="back", glass=("#ffb45a", "#ff8a3c", "#ffd08a"), light=True):
    """A hanging brass lantern with eight panes of coloured glass; z = its foot, chain = the height of the ceiling."""
    from kit import slab
    m = s.plain("brass", "#a8792e", .32, 1.0); lathe(s, [(0, -.05), (.02, -.045), (.03, -.02), (r * .75, 0), (r, .03)], (x, y, z), m, layer, 8, "lantern"); lathe(s, [(r * .98, h * .66), (r * 1.08, h * .68), (r * .8, h * .80), (r * .35, h * .93), (r * .16, h), (.012, h * 1.08)], (x, y, z), m, layer, 8, "lantern")
    for i in range(8):
        a, b = rad(45 * i), rad(45 * i + 45); P = [(x + r * .97 * math.cos(q), y + r * .97 * math.sin(q), zz) for q, zz in ((a, z + .03), (b, z + .03), (b, z + h * .66), (a, z + h * .66))]; o = s.mesh("pane", P, [(0, 1, 2, 3)], None, layer); o.data.materials.append(s.plain("pane", "#000000")); s.glow(o, group, glass[i % len(glass)], 5.0); q = P[0]; slab(s, (.012, .012, h * .64), (q[0], q[1], z + .03), 45 * i, m, layer)
        for zz in (z + h * .22, z + h * .45):
            c = (np.array(P[0]) + P[1]) / 2; slab(s, (.005, 2 * r * .97 * math.sin(rad(22.5)), .008), (c[0], c[1], zz), 45 * i + 22.5, m, layer)
    if chain:
        s.box(x - .006, y - .006, z + h * 1.05, x + .006, y + .006, chain, m, layer)
    if light:
        s.lamp(group, (x, y, z + h * .35), power, col, size=.12)


def tomes(s, x0, x1, y, z, rz=0.0, layer="back", seed=1, h=(.20, .32), d=.19, at=(0, 0), gap=(), dark=1.0):
    """A row of old leather books (backs towards -y), some leaning, bands and a gilt line on the backs; gap = [(from, to)] left free."""
    from kit import _rot, slab
    r = np.random.default_rng(seed); x = x0; pal = ("#4a2616", "#5d3018", "#38200f", "#6e4322", "#2c1a14", "#7a5630", "#4b1c18", "#3a3a22", "#7c6a48", "#22303a"); g = s.plain("gilt", "#a67c34", .38, .9); pg = s.plain("pageedge", "#b9a27a", .9)
    while x < x1 - .025:
        w = float(r.uniform(.024, .066)); hh = float(r.uniform(*h)); dd = d * float(r.uniform(.82, 1)); c = pal[r.integers(len(pal))]
        if any(a < x + w and x < b for a, b in gap):
            x = max(b for a, b in gap if a < x + w and x < b) + .002; continue
        lean = float(r.uniform(-1.5, 1.5)) if r.random() < .86 else float(r.choice((-1, 1)) * r.uniform(5, 11)); m = s.plain("tome" + c, c, float(r.uniform(.5, .72))); T = lambda p: _rot([p], rz, (*at, 0))[0]   # noqa: E731
        slab(s, (w * .95, dd, hh), T((x + w / 2, y + (d - dd) / 2, z)), rz, m, layer, min(w * .28, .011), "tome", (0, lean)); slab(s, (w * .72, dd * .9, .006), T((x + w / 2, y + (d - dd) / 2 + .008, z + hh - .003)), rz, pg, layer, 0, "pages", (0, lean))
        if abs(lean) < 3 and w > .034:
            for q in (.16, .80) if r.random() < .6 else (.14, .34, .70, .86):
                slab(s, (w * .97, .004, .005 if r.random() < .5 else .012), T((x + w / 2, y + (d - dd) / 2 - dd / 2 - .0005, z + hh * q)), rz, g if r.random() < .6 else m, layer, .001, "band")
        x += w + .0012


def pile(s, x, y, z, n=4, rz=0.0, layer="back", seed=1, w=.22, d=.30):
    """A pile of old books lying on each other; gives back the height of its top."""
    from kit import slab
    r = np.random.default_rng(seed); pal = ("#4a2616", "#6e4322", "#38200f", "#7a5630", "#4b1c18", "#3a3a22", "#22303a"); pg = s.plain("pageedge", "#b9a27a", .9)
    for i in range(n):
        t = float(r.uniform(.028, .062)); a = rz + float(r.uniform(-16, 16)); q = float(r.uniform(.8, 1.05)); c = pal[r.integers(len(pal))]; m = s.plain("tome" + c, c, .6); slab(s, (w * q, d * q, t), (x + r.uniform(-.02, .02), y + r.uniform(-.02, .02), z), a, m, layer, .006, "tome"); slab(s, (w * q * .965, d * q * 1.008, t * .66), (x, y, z + t * .17), a, pg, layer, .002, "pages"); z += t
    return z


def teapot(s, x, y, z, rz=0.0, k=1.0, layer="back"):
    """The silver teapot of the house."""
    m = s.plain("silver", "#c9c6bc", .22, 1.0); f = lambda *p: [(a * k, b * k) for a, b in p]; lathe(s, f((.045, 0), (.05, .008), (.04, .02), (.075, .05), (.088, .085), (.07, .125), (.045, .15), (.05, .158), (.03, .185), (.012, .20), (.014, .215), (0, .225)), (x, y, z), m, layer, 24, "teapot", rz); c, si = math.cos(rad(rz)), math.sin(rad(rz))
    def tube(P, R):
        for (p, q), r0 in zip(zip(P[:-1], P[1:]), R):
            p, q = np.array(p) * k, np.array(q) * k; L = np.linalg.norm(q - p); mid = (p + q) / 2; o = s.box(-L / 2 - .003, -r0 * k, -r0 * k, L / 2 + .003, r0 * k, r0 * k, m, layer, r0 * k * .8, "spout"); o.location = (x + mid[0] * c, y + mid[0] * si, z + mid[1]); o.rotation_euler = (0, -math.atan2(q[1] - p[1], q[0] - p[0]), rad(rz))
    tube([(.075, .06), (.115, .085), (.135, .13), (.165, .155)], [.013, .010, .008]); tube([(-.07, .13), (-.115, .14), (-.13, .10), (-.115, .06), (-.08, .05)], [.007] * 4)


def glasses(s, pts, z, layer="back", tea="#8a4a12"):
    for x, y in pts:
        lathe(s, [(.017, 0), (.020, .004), (.024, .055), (.0265, .082)], (x, y, z), s.glass("teaglass", (.92, .96, .94), .02), layer, 16, "glass"); lathe(s, [(0, .055), (.0225, .055), (.0195, .006), (0, .006)], (x, y, z), s.plain("tea", tea, .15), layer, 16, "tea")


def tray_table(s, x, y, layer="back", r=.42, h=.40, rz=0.0, seed=1, pot=True):
    """A low round table with a brass tray, teapot and glasses."""
    w = s.pbr("rough_wood", .9, "#6a4428", key="tray_w"); b = s.plain("brass", "#a8792e", .32, 1.0); lathe(s, [(0, h - .05), (r, h - .05), (r * 1.02, h - .03), (r, h), (0, h)], (x, y, 0), w, layer, 36, "table")
    for i in range(6):
        a = rad(60 * i + rz); o = s.box(-.02, -.02, 0, .02, .02, h - .05, w, layer, .004, "leg"); o.location = (x + r * .74 * math.cos(a), y + r * .74 * math.sin(a), 0); o.rotation_euler = (0, 0, a)
    lathe(s, [(r * .72, h - .16), (r * .76, h - .16), (r * .76, h - .05), (r * .72, h - .05)], (x, y, 0), s.pbr(textures("k03_cedar"), .3, "#e0b080", bump=.8, key="trayring"), layer, 24, "ring"); lathe(s, [(0, h + .003), (r * .72, h + .003), (r * .76, h + .022), (r * .79, h + .022), (r * .74, h), (0, h)], (x, y, 0), b, layer, 40, "tray")
    if pot:
        c, si = math.cos(rad(rz)), math.sin(rad(rz)); teapot(s, x - .06 * c, y - .06 * si, h + .004, rz, 1.0, layer); glasses(s, [(x + a * c - q * si, y + a * si + q * c) for a, q in ((.16, .06), (.12, -.12), (-.02, .19))], h + .004, layer)
    return h + .004


def carved_door(s, x, y, w, h, axis="x", layer="back", rz=0.0, leaf=2, ajar=(0, 0)):
    """A heavy cedar door with nails and rings, closed or ajar (degrees of the left and the right leaf)."""
    from kit import _rot, slab
    m = s.pbr(textures("k03_cedar"), .62, "#d0a078", bump=.9, key="door_c"); f = s.pbr("dark_wooden_planks", 1.2, "#6e4a30", key="door_f"); b = s.plain("brass", "#a8792e", .32, 1.0); base = 0 if axis == "x" else 90
    for k in range(leaf):
        L = w / leaf; hinge = -w / 2 if k == 0 else w / 2; sg = 1 if k == 0 else -1; hp = _rot([(hinge, 0, 0)], base, (x, y, 0))[0]; a = base + rz + sg * ajar[k] * -1; T = lambda p: _rot([p], a, hp)[0]   # noqa: E731
        slab(s, (L - .006, .05, h), T((sg * L / 2, 0, 0)), a, f, layer, .004, "door"); [slab(s, (L - .16, .066, z1 - z0), T((sg * L / 2, 0, z0)), a, m, layer, .008, "door panel") for z0, z1 in ((.14, h * .44), (h * .48, h - .14))]
        for z in np.linspace(.07, h - .07, 9):
            for u in (.05, L - .05):
                for q in (-1, 1):
                    o = s.pillow(0, 0, 0, .036, .036, .03, mat=b, layer=layer) if False else lathe(s, [(.017, 0), (.013, .009), (0, .013)], T((sg * u, q * .025, z)), b, layer, 8, "nail"); o.rotation_euler = (rad(90 if q < 0 else -90), 0, rad(a))
        for q in (-1, 1):
            t = np.linspace(0, 2 * np.pi, 17)[:-1]; P = [((.062 + .008 * math.cos(e)) * math.cos(c), .008 * math.sin(e), (.062 + .008 * math.cos(e)) * math.sin(c)) for c in t for e in np.linspace(0, 2 * np.pi, 7)[:-1]]; F = [(i * 6 + j, ((i + 1) % 16) * 6 + j, ((i + 1) % 16) * 6 + (j + 1) % 6, i * 6 + (j + 1) % 6) for i in range(16) for j in range(6)]; o = s.mesh("ring", P, F, b, layer, smooth=True); o.location = T((sg * (L - .16), q * .045, 1.12)); o.rotation_euler = (0, 0, rad(a))


def shoe(s, x, y, z, rz=0.0, col="#6a3d1f", layer="back", slipper=False, k=1.0, tilt=0.0, sole="#1c1714"):
    """A shoe (or a yellow slipper of leather): loft along its length, the tip at -y."""
    m, so = s.plain("shoe" + col, col, .45), s.plain("sole" + sole, sole, .8); V, F = _shoe(slipper); V = V * k; o = s.mesh("shoe", V, F, m, layer, smooth=True); o2 = s.mesh("sole", *(lambda v, f: (v * k, f))(*_sole(slipper)), so, layer)
    for q in (o, o2):
        q.location = (x, y, z); q.rotation_euler = (rad(tilt), 0, rad(rz))
    return o


OUT = [(-.145, .012), (-.14, .030), (-.12, .041), (-.08, .046), (-.03, .043), (.02, .036), (.07, .033), (.105, .034), (.13, .026), (.138, .010)]


def _shoe(slipper):
    top = [.022, .034, .040, .048, .066, .088, .072 if slipper else .098, .050 if slipper else .104, .036 if slipper else .102, .034 if slipper else .094]; P = []; n = 12
    for (y, w), h in zip(OUT, top):
        for i in range(n + 1):
            a = math.pi * i / n; e = max(math.sin(a), 0) ** .7; P.append((-w * math.cos(a) * (1 if a < 9 else 1), y + (.02 * (y < -.13) if slipper else 0), .012 + (h - .012) * e))
    F = [(i * (n + 1) + j, i * (n + 1) + j + 1, (i + 1) * (n + 1) + j + 1, (i + 1) * (n + 1) + j) for i in range(len(OUT) - 1) for j in range(n)]; F += [tuple(range(n, -1, -1)), tuple((len(OUT) - 1) * (n + 1) + j for j in range(n + 1))]; return np.array(P), F


def _sole(slipper):
    e = .003 if slipper else .006; t = .010 if slipper else .022; L = [(-(w + e), y) for y, w in OUT] + [(w + e, y) for y, w in reversed(OUT)]; n = len(L); return np.array([(x, y, 0) for x, y in L] + [(x, y, t) for x, y in L]), [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(i, n + i, n + (i + 1) % n, (i + 1) % n) for i in range(n)]


# ------------------------------------------------------------------ things that move or are held (written once to data/actors3d/lib)
def _tri(V, F, uv=None, **k):
    """Quads and polygons -> the format of props.write, with soft normals from the faces round a point."""
    V = np.asarray(V, float); I = [(f[0], f[i], f[i + 1]) for f in F for i in range(1, len(f) - 1)]; I = np.array(I); n = np.cross(V[I[:, 1]] - V[I[:, 0]], V[I[:, 2]] - V[I[:, 0]]); N = np.zeros_like(V); [np.add.at(N, I[:, j], n) for j in range(3)]; N /= np.maximum(np.linalg.norm(N, axis=1), 1e-9)[:, None]; return dict(pos=V, nrm=N, uv=np.zeros((len(V), 2)) if uv is None else np.asarray(uv, float), idx=I, **k)


def mark(s):
    return len(s.layers.get("back", []))


def beyond(s, n0, name="beyond"):
    """What was built since mark() stands outside a window or a door: a layer of its own, so that frames and curtains keep clean edges when the camera moves."""
    s.layers[name] = s.layers["back"][n0:]; del s.layers["back"][n0:]


def lighter(s, model, ratio, above=30000):
    """Heavy models (trees: a million faces, several GB while they are drawn) with fewer faces, for things that stand far away. Call it once before s.put."""
    import bpy
    for o in s.load(model)[0]:
        if o.type == "MESH" and len(o.data.polygons) > above:
            old = o.data; n = len(old.polygons); q = bpy.data.objects.new("thin", old); bpy.context.scene.collection.objects.link(q); m = q.modifiers.new("thin", "DECIMATE"); m.ratio = ratio; bpy.context.view_layer.update()
            o.data = bpy.data.meshes.new_from_object(q.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(q); print(model, n, "->", len(o.data.polygons), "faces")
            if not old.users:
                bpy.data.meshes.remove(old)


def _tex(name, make):
    p = LIB / f"{name}.jpg"
    if not p.exists():
        make().convert("RGB").save(p, quality=90)
    return p.name


def _moved(q, d, rz=0.0):
    c, s = math.cos(rad(rz)), math.sin(rad(rz)); R = np.array([[c, -s, 0], [s, c, 0], [0, 0, 1.0]]); return q | dict(pos=q["pos"] @ R.T + np.array(d, float), nrm=q["nrm"] @ R.T)


def _book(pr):
    """The closed book: 24 x 33 x 7 cm, standing like the other papers (x right, z up, thickness y)."""
    t = _tex("k03_leather", _leather); w, h, d = .12, .165, .036; P = [pr.box(-w, -d, -h, w, -d + .006, h, name="cover", tex=t, rough=.55, kind="leather"), pr.box(-w, d - .006, -h, w, d, h, name="cover back", tex=t, rough=.55, kind="leather"), pr.box(-w + .004, -d + .006, -h + .006, w - .006, d - .006, h - .006, name="paper", col=(.42, .32, .18), rough=.95, kind="thing")]
    a = np.linspace(math.pi / 2, 3 * math.pi / 2, 11); V = [(-w + .002 + .016 * math.cos(q), d * math.sin(q), z) for z in (-h, h) for q in a]; P.append(_tri(V, [(i, i + 1, 12 + i, 11 + i)[::-1] for i in range(10)], name="spine", col=(.055, .022, .012), rough=.55, kind="leather")); m = (.36, .22, .07)
    for z in (-.075, .075):
        P += [pr.box(w - .045, -d - .003, z - .011, w + .004, -d + .001, z + .011, name="strap", col=(.04, .016, .010), rough=.6, kind="leather"), pr.box(w + .001, -d - .003, z - .011, w + .005, d + .002, z + .011, name="strap", col=(.04, .016, .010), rough=.6, kind="leather"), pr.box(w - .050, -d - .0055, z - .014, w - .030, -d - .002, z + .014, name="clasp", col=m, rough=.3, kind="thing")]
    P += [_tri([(-w + .002 + (.0185) * math.cos(q), (d + .0015) * math.sin(q), z) for z in (zz - .006, zz + .006) for q in a], [(i, i + 1, 12 + i, 11 + i)[::-1] for i in range(10)], name="band", col=(.09, .04, .02), rough=.5, kind="leather") for zz in (-.11, -.04, .04, .11)]; pr.write("k03_book", P)


def _open(pr):
    """The open book, lying (z up, the reader at -y): blurred pages, small papers between them."""
    n = 16; P = [pr.box(-.255, -.168, 0, .255, .168, .008, name="cover", col=(.06, .024, .013), rough=.55, kind="leather")]
    for sg in (-1, 1):
        u = np.linspace(0, 1, n); z = .012 + .040 * np.sin(np.clip(u * 3.0, 0, math.pi / 2)) * (1 - .55 * u ** 1.6) - .012 * (u < .02); x = sg * (.004 + .236 * u); V = [(a, y, b) for a, b in zip(x, z) for y in (-.158, .158)]; F = [(2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1)[::sg] for i in range(n - 1)]; uv = [((q if sg > 0 else 1 - q), v) for q in u for v in (0, 1)]; P.append(_tri(V, F, uv, name=f"page{'l' if sg < 0 else 'r'}", tex=_tex(f"k03_page{'l' if sg < 0 else 'r'}", lambda sg=sg: _page(3 if sg < 0 else 4)), rough=.95, kind="thing"))
        for y in (-.158, .158):
            V = [(a, y, .008) for a in x] + [(a, y, b) for a, b in zip(x, z)]; P.append(_tri(V, [(i, i + 1, n + i + 1, n + i)[::(1 if (y < 0) == (sg > 0) else -1)] for i in range(n - 1)], name="edge", col=(.40, .30, .17), rough=.95, kind="thing"))
        P.append(pr.box(*sorted((x[-1], x[-1] - sg * .001))[:1], -.158, .008, sorted((x[-1], x[-1] - sg * .001))[1], .158, z[-1], name="edge", col=(.40, .30, .17), rough=.95, kind="thing"))
    for x, y, a, c in ((.13, .165, 6, (.62, .55, .40)), (-.10, .168, -9, (.58, .50, .34)), (-.17, .160, 4, (.60, .54, .42))):
        P.append(_moved(pr.box(-.022, -.03, 0, .022, .03, .0008, name="slip", col=c, rough=.9, kind="thing"), (x, y, .036), a))
    pr.write("k03_open", P)


def _paint(col, seed, n=512, boards=0):
    """Old lorry paint (srgb colour): dust that rises from below, rain streaks, scratches down to the rust; `boards` = planks that lie along the side."""
    r = np.random.default_rng(seed); yy, xx = np.mgrid[0:n, 0:n] / n; c = np.ones((n, n, 3), "f4") * np.array(col, "f4"); c *= (.80 + .28 * _noise(n, 7, r) + .10 * _noise(n, 90, r))[..., None]
    if boards:
        q = (yy * boards) % 1; c *= (np.where((q < .035) | (q > .965), .35, 1.0) * (.86 + .28 * r.random(boards))[(yy * boards).astype(int)] * (.90 + .2 * np.asarray(Image.fromarray(r.random((n, 9)).astype("f4")).resize((n, n), Image.BICUBIC))))[..., None]
    st = np.asarray(Image.fromarray(r.random((6, 120)).astype("f4")).resize((n, n), Image.BICUBIC)); c = c * (1 - .22 * np.clip(st - .55, 0, 1) * 2)[..., None]
    m = np.clip((_noise(n, 34, r) * .5 + _noise(n, 110, r) * .5 - .735) * 11, 0, 1)[..., None]; c = c * (1 - m) + np.array((72, 38, 22), "f4") * (.7 + .5 * _noise(n, 60, r))[..., None] * m
    d = (np.clip(yy - .45 + .35 * (_noise(n, 9, r) - .5), 0, 1) ** 1.2 * 1.15)[..., None]; d = np.clip(d, 0, .8); c = c * (1 - d) + np.array((128, 104, 78), "f4") * (.75 + .3 * _noise(n, 40, r))[..., None] * d; return Image.fromarray(c.clip(0, 255).astype("u1"))


def _lorry(pr):
    """An old tipper lorry loaded with sand, 7 m long, the front towards -y; its middle on the ground at 0."""
    BL, RD = _tex("k03_lorry_blue", lambda: _paint((44, 74, 92), 5)), _tex("k03_lorry_red", lambda: _paint((104, 44, 28), 9, boards=5)); D, G, S, C = (.016, .016, .018), (.012, .018, .024), (.46, .33, .18), (.16, .16, .155); P = []
    def b(*q, name, col=(1, 1, 1), rough=.55, bevel=.0, tex=None):
        x0, y0, z0, x1, y1, z1 = q; P.append(pr.box(min(x0, x1), y0, z0, max(x0, x1), y1, z1, bevel=bevel, name=name, col=col, rough=rough, kind="thing", **({"tex": tex} if tex else {})))
    def rod(pts, r, name="rod", col=D, rough=.6, n=8):
        P.append(pr.tube(pts, r if isinstance(r, (list, tuple)) else [r] * len(pts), n=n, name=name, col=col, rough=rough, kind="thing"))
    # the cab: body, roof, glass in dark frames, grille, bumper, a visor over the windscreen
    b(-1.15, -3.42, .78, 1.15, -1.78, 2.50, name="cab", tex=BL, bevel=.10); b(-1.08, -3.36, 2.44, 1.08, -1.84, 2.66, name="roof", tex=BL, bevel=.09); b(-1.10, -3.445, 1.62, 1.10, -3.36, 2.36, name="frame", col=D, rough=.8); b(-1.03, -3.465, 1.68, -.02, -3.40, 2.30, name="windscreen", col=G, rough=.12); b(.02, -3.465, 1.68, 1.03, -3.40, 2.30, name="windscreen", col=G, rough=.12)
    b(-1.10, -3.62, 2.36, 1.10, -3.34, 2.42, name="visor", col=(.05, .06, .07), rough=.7, bevel=.01); b(-1.20, -3.62, .50, 1.20, -3.40, .82, name="bumper", col=C, rough=.7, bevel=.03); b(-.78, -3.455, .94, .78, -3.40, 1.52, name="grille", col=D, rough=.8)
    for i in range(6):
        b(-.74, -3.485, .99 + i * .088, .74, -3.44, 1.025 + i * .088, name="bar", col=C, rough=.45)
    [rod([(u, -3.475, 1.70), (u + .22, -3.475, 1.98)], .008, "wiper") for u in (-.72, .22)]; [b(u - .05, -3.40, 2.64, u + .05, -3.30, 2.70, name="top lights", col=(.9, .45, .10)) for u in (-.75, 0, .75)]
    # chassis, tank, exhaust, the tipping bed with ribs and boards
    [b(x * .30, -3.3, .62, x * .44, 3.35, .86, name="chassis", col=D, rough=.8) for x in (-1, 1)]; [b(-.42, y, .64, .42, y + .12, .82, name="chassis", col=D, rough=.8) for y in (-1.2, .2, 2.0, 3.2)]; b(-1.20, -1.62, 1.02, 1.20, 3.50, 1.14, name="bed", col=(.05, .03, .025), rough=.85); [b(-1.16, y, .92, 1.16, y + .10, 1.03, name="beam", col=D, rough=.8) for y in np.arange(-1.4, 3.4, .8)]
    b(-1.24, -1.66, 1.02, 1.24, -1.58, 2.46, name="front board", tex=RD); b(-1.24, 3.44, 1.02, 1.24, 3.52, 2.02, name="back board", tex=RD); b(-1.10, -1.80, 2.40, 1.10, -1.58, 2.48, name="guard", col=(.07, .03, .02), rough=.8)
    for x in (-1, 1):
        b(x * 1.17, -1.6, 1.02, x * 1.23, 3.48, 2.02, name="side", tex=RD); b(x * 1.16, -1.62, 2.00, x * 1.27, 3.52, 2.07, name="rail", col=(.09, .035, .02), rough=.8); b(x * 1.16, -1.62, 1.00, x * 1.27, 3.52, 1.07, name="rail", col=(.09, .035, .02), rough=.8); [b(x * 1.22, y - .045, 1.0, x * 1.29, y + .045, 2.06, name="rib", col=(.10, .04, .025), rough=.8) for y in np.arange(-1.45, 3.5, .70)]
        # door: seams, glass, handle, mirror on its arms, step, headlight in a ring
        b(x * 1.12, -3.06, 1.62, x * 1.158, -2.12, 2.34, name="frame", col=D, rough=.8); b(x * 1.13, -3.01, 1.67, x * 1.166, -2.17, 2.29, name="side window", col=G, rough=.12); [b(x * 1.14, y, .96, x * 1.156, y + .014, 2.40, name="seam", col=D, rough=.9) for y in (-3.12, -2.06)]; b(x * 1.14, -3.12, .96, x * 1.156, -2.06, .975, name="seam", col=D, rough=.9); b(x * 1.15, -2.24, 1.44, x * 1.18, -2.12, 1.475, name="handle", col=C, rough=.35)
        rod([(x * 1.13, -3.30, 2.28), (x * 1.40, -3.40, 2.22), (x * 1.40, -3.40, 1.62), (x * 1.13, -3.30, 1.58)], .012, "arm"); b(x * 1.32, -3.43, 1.68, x * 1.48, -3.37, 2.14, name="mirror", col=D, rough=.5, bevel=.015); b(x * .92, -2.30, .42, x * 1.17, -1.95, .47, name="step", col=C, rough=.7)
        P.append(pr.tube([(x * .93, -3.38, 1.10), (x * .93, -3.49, 1.10)], [.16, .155], n=18, name="ring", col=C, rough=.35, kind="thing")); P.append(pr.tube([(x * .93, -3.48, 1.10), (x * .93, -3.505, 1.10), (x * .93, -3.512, 1.10)], [.13, .12, .0], n=18, name="lights", col=(1, .86, .62), rough=.2, kind="thing")); b(x * .80, 3.50, .86, x * 1.08, 3.55, .98, name="tail", col=(1, .05, .02)); b(x * .55, 3.36, .30, x * 1.12, 3.40, .84, name="flap", col=D, rough=.95)
        a = np.linspace(-.1, math.pi + .1, 9)
        for y, z in ((-2.65, .50), (1.35, .50), (2.50, .50)):
            P.append(pr.tube([(x * .80, y, z), (x * .82, y, z), (x * .90, y, z), (x * 1.08, y, z), (x * 1.15, y, z), (x * 1.16, y, z)], [.40, .475, .50, .50, .475, .40], n=26, name="wheel", col=(.02, .019, .018), rough=.95, kind="thing")); P.append(pr.tube([(x * 1.13, y, z), (x * 1.165, y, z), (x * 1.160, y, z), (x * 1.155, y, z)], [.31, .30, .24, .10], n=20, name="rim", col=(.055, .05, .045), rough=.7, kind="thing")); P.append(pr.tube([(x * 1.11, y, z), (x * 1.18, y, z), (x * 1.19, y, z)], [.10, .085, .0], n=12, name="hub", col=(.09, .08, .07), rough=.6, kind="thing"))
            P += [pr.tube([(x * 1.115, y + .175 * math.cos(q), z + .175 * math.sin(q)), (x * 1.145, y + .175 * math.cos(q), z + .175 * math.sin(q))], [.02, .017], n=6, name="nut", col=C, rough=.5, kind="thing") for q in np.linspace(0, 2 * math.pi, 9)[:-1]]
        for a0, a1 in zip(a[:-1], a[1:]):                               # the arch over the front wheel
            p, q = [np.array((-2.65 + .60 * math.cos(o), .52 + .58 * math.sin(o))) for o in (a0, a1)]; rod([(x * 1.02, *p), (x * 1.02, *q)], .035, "arch"); rod([(x * 1.14, *p), (x * 1.14, *q)], .030, "arch")
    P.append(pr.tube([(-.82, -1.30, .72), (-.82, -1.28, .72), (-.82, -.32, .72), (-.82, -.30, .72)], [.02, .24, .24, .02], n=20, name="tank", col=C, rough=.45, kind="thing")); rod([(.95, -1.72, .70), (.95, -1.72, 2.62), (.95, -1.66, 2.72)], [.045, .045, .042], "exhaust", (.10, .07, .05), .7, 12); b(.72, -1.35, .46, 1.12, -.55, .94, name="box", col=D, rough=.7, bevel=.02)
    n = 34; u, v = np.meshgrid(np.linspace(-1, 1, n), np.linspace(-1, 1, n), indexing="ij"); r = np.random.default_rng(3); z = 1.72 + (.50 + .14 * np.sin(v * 5.2 + 1) + .07 * np.sin(v * 11 + u * 3)) * np.sqrt(np.clip(1 - u ** 2, 0, 1)) * np.clip(1 - v ** 4, 0, 1) + r.normal(0, .014, u.shape); V = np.stack([u * 1.17, .95 + v * 2.48, z], -1).reshape(-1, 3); i = np.arange(n - 1)[:, None] * n + np.arange(n - 1); load = _tri(V, np.stack([i, i + n, i + n + 1, i + 1], -1).reshape(-1, 4), name="load", col=S, rough=.95, kind="cloth"); pr.write("k03_lorry", P + [load]); pr.write("k03_lorry_empty", P)


def _sand(pr):
    n = 60; u, v = np.meshgrid(np.linspace(-1, 1, n), np.linspace(-1, 1, n), indexing="ij"); r = np.random.default_rng(6); from scipy import ndimage as nd
    q = nd.gaussian_filter(r.normal(0, 1, (n, n)), 5) * 6; w = np.hypot(u * (1 + .25 * q), v * (1 - .2 * q)); z = np.clip(1.0 - w, 0, 1) ** 1.15 * 1.25 + .05 * np.clip(1 - w, 0, 1) * q + nd.gaussian_filter(r.normal(0, 1, (n, n)), 1) * .03 * (w < .95); V = np.stack([u * 2.6, v * 3.4, z - .03], -1).reshape(-1, 3); i = np.arange(n - 1)[:, None] * n + np.arange(n - 1); pr.write("k03_sand", [_tri(V, np.stack([i, i + n, i + n + 1, i + 1], -1).reshape(-1, 4), name="sand", col=(.46, .33, .18), rough=.95, kind="cloth")])


def _gate(pr):
    """One leaf of the carved street door (hinge at x = 0, 0.70 x 2.35 m)."""
    from kit_k03 import SURFACES
    t = _tex("k03_cedar_t", lambda: Image.fromarray((np.asarray(SURFACES["k03_cedar"]()[0]).astype("f4") * .95).astype("u1")).resize((1024, 1024))); D, m = (.10, .052, .026), (.40, .25, .08); P = [pr.box(0, -.028, 0, .70, .028, 2.35, name="wood", col=D, rough=.6, kind="thing")] + [pr.box(.08, -.036, a, .62, .036, c, name="panel", tex=t, col=(.9, .9, .9), rough=.6, kind="thing") for a, c in ((.14, 1.02), (1.14, 2.21))]
    P += [pr.tube([(u, s * .028, z), (u, s * .040, z), (u, s * .046, z)], [.018, .014, .004], n=8, name="nail", col=m, rough=.35, kind="thing") for z in np.linspace(.07, 2.28, 9) for u in (.04, .66) for s in (-1, 1)]; a = np.linspace(0, 2 * math.pi, 15); P += [pr.tube([(.58 + .06 * math.cos(q), s * .048, 1.08 + .06 * math.sin(q)) for q in a], [.007] * 15, n=6, name="ring", col=m, rough=.35, kind="thing") for s in (-1, 1)]; pr.write("k03_gate", P)


def _small(pr):
    pr.write("k03_stick", [pr.tube([(0, 0, .35), (0, 0, .33), (.004, 0, 0), (0, .004, -.3), (0, 0, -.42), (0, 0, -.44)], [.004, .016, .017, .021, .025, .008], n=10, name="wood", col=(.20, .11, .05), rough=.8, kind="thing")])
    up = _shoe(False); so = _sole(False); W, B = (.52, .50, .46), (.10, .14, .22); P = [_tri(*up, name="upper", col=B, rough=.7, kind="leather"), _tri(*so, name="sole", col=W, rough=.7, kind="thing")]; P += [pr.box(-.028, y - .003, z, .028, y + .003, z + .004, name="lace", col=(.7, .7, .66), rough=.9, kind="thing") for y, z in ((-.055, .058), (-.035, .067), (-.015, .078), (.005, .088))]; P.append(pr.box(-.040, -.139, .020, .034, -.112, .0245, name="tear", col=(.012, .010, .010), rough=1.0, kind="thing")); pr.write("k03_shoe", P)
    pr.write("k03_glass", [pr.tube([(0, 0, 0), (0, 0, .001), (0, 0, .058)], [0, .020, .024], n=16, name="tea", col=(.30, .13, .02), rough=.2, kind="thing"), pr.tube([(0, 0, .058), (0, 0, .085)], [.0245, .0262], n=16, name="glass", col=(.55, .58, .55), rough=.12, kind="thing")])
    n = 18; u, v = np.meshgrid(np.linspace(-1, 1, n), np.linspace(-1, 1, n), indexing="ij"); z = .010 + .008 * np.sin(u * 5 + v * 3) * np.cos(v * 4) + .006 * np.sin(u * 11); V = np.stack([u * .15 * (1 - .06 * v * v), v * .15, z], -1).reshape(-1, 3); i = np.arange(n - 1)[:, None] * n + np.arange(n - 1); F = np.stack([i, i + n, i + n + 1, i + 1], -1).reshape(-1, 4)
    pr.write("k03_cloth", [_tri(V, F, np.stack([(u + 1) / 2, (v + 1) / 2], -1).reshape(-1, 2), name="cloth", tex=_tex("k03_clotht", _stain), rough=.95, kind="cloth")])


def _stain(n=512, seed=4):
    """A handkerchief with a few dark brown spots."""
    r = np.random.default_rng(seed); im = Image.new("RGB", (n, n), (206, 200, 188)); d = ImageDraw.Draw(im); [d.line([(m, m), (n - m, m), (n - m, n - m), (m, n - m), (m, m)], fill=(150, 160, 176), width=3) for m in (30, 40)]; M = Image.new("L", (n, n), 0); e = ImageDraw.Draw(M)
    for x, y, q in ((.50, .52, .11), (.58, .60, .07), (.44, .62, .045), (.62, .45, .03), (.36, .47, .022), (.68, .68, .018)):
        e.ellipse(((x - q) * n, (y - q * .86) * n, (x + q) * n, (y + q * .86) * n), fill=230)
    a = np.asarray(M.filter(ImageFilter.GaussianBlur(9))).astype("f4") / 255; a = np.clip(a * (1.0 + .5 * (_noise(n, 30, r) - .5)), 0, 1)[..., None]; c = np.asarray(im).astype("f4") * (.93 + .1 * _noise(n, 60, r)[..., None]); return Image.fromarray((c * (1 - a) + np.array((66, 20, 14), "f4") * a).clip(0, 255).astype("u1"))


def _mike(pr):
    """A microphone on its stand, 1.5 m, the head turned to a speaker who stands at +y."""
    S, D = (.20, .21, .215), (.03, .03, .032); u = np.array([0, .62, .79]); q = np.array([0, 0, 1.40]); P = lambda d: tuple(q + u * d)   # noqa: E731
    pr.write("k03_mike", [pr.tube([(0, 0, 0), (0, 0, .001), (0, 0, .018), (0, 0, .034)], [0, .15, .15, .03], n=24, name="foot", col=D, rough=.6, kind="thing"), pr.tube([(0, 0, .03), (0, 0, .85), (0, 0, .86), (0, 0, 1.40)], [.013, .013, .009, .009], n=10, name="stand", col=S, rough=.35, kind="thing"), pr.tube([(0, 0, .83), (0, 0, .89)], [.02, .018], n=10, name="ring", col=D, rough=.5, kind="thing"),
                          pr.tube([P(-.03), P(.0), P(.11), P(.125)], [.010, .014, .018, .024], n=14, name="handle", col=D, rough=.45, kind="thing"), pr.tube([P(.125), P(.14), P(.165), P(.182), P(.187)], [.024, .028, .028, .016, .0], n=16, name="head", col=(.10, .10, .105), rough=.55, kind="thing")])


def _brown_hands(pr):
    """The hero with brown hands (the morning when the colour cannot be washed off): his skin split at the wrists."""
    z = dict(np.load(LIB / "man_hoodie.npz")); parts, bones = json.loads(str(z["parts"])), json.loads(str(z["bones"])); H = np.array([b.split("_")[0] in ("hand", "index", "middle", "ring", "pinky", "thumb") for b in bones]); w = (z["weights"] * H[z["joints"]]).sum(1); k = next(j for j, q in enumerate(parts) if q["name"] == "skin")
    q = parts[k]; F = z["idx"][q["first"]:q["first"] + q["count"]]; m = w[F].mean(1) > .5; z["idx"] = z["idx"].copy(); z["idx"][q["first"]:q["first"] + q["count"]] = np.concatenate([F[~m], F[m]]); n = int((~m).sum()); parts[k:k + 1] = [{**q, "count": n}, {**q, "name": "hands", "first": q["first"] + n, "count": int(m.sum()), "col": [.17, .068, .030]}]
    z["parts"] = json.dumps(parts); np.savez_compressed(LIB / "k03_hero_hands.npz", **z); print("k03_hero_hands", int(m.sum()), "faces of the hands")


def _cover(pr, name="k03_cover", top=.33, seed=5):
    """The red wool blanket of the bed over somebody who lies on his back, from the chest (or the waist) to the feet, hanging over the free side (+x). Origin: the middle of the body, on the mattress."""
    r = np.random.default_rng(seed); q = r.uniform(0, 6, 8); nx, ny = 132, int((top + 1.16) / .0125); X, Y = np.linspace(-.62, .86, nx), np.linspace(-1.16, top, ny); x, y = np.meshgrid(X, Y)
    H = np.interp(y, [-1.16, -1.10, -1.0, -.90, -.72, -.45, -.15, .05, .25, .45], [.06, .30, .36, .32, .21, .22, .22, .225, .215, .17]); W = np.interp(y, [-1.1, -.5, 0, .4], [.27, .29, .34, .40])
    z = H * np.exp(-(np.abs(x) / W) ** 3.4) + .035 + .012 * np.sin(8 * y + 6 * x + q[0]) + .008 * np.sin(15 * x - 6 * y + q[1]) + .016 * np.sin(5 * y + 11 * x + q[2]) * (np.abs(x) > .22) + .020 * np.exp(-((x + .05 * np.sin(5 * y)) / .05) ** 2) * (y < -.2) * -1
    z = z + .014 * np.exp(-((y - top + .02) / .03) ** 2); edge = np.maximum(x - .53, 0); px = np.where(x > .53, .53 + .035 * np.sin(np.clip(edge / .33, 0, 1) * 1.6) + .012 * np.sin(14 * y + q[3]) * np.clip(edge / .2, 0, 1), np.maximum(x, -.55)); z = z - edge * 1.15 - np.maximum(-.53 - x, 0) * 2.0; P = np.stack([px, y, z], -1)
    gy, gx = np.gradient(P, axis=0), np.gradient(P, axis=1); N = np.cross(gx, gy); N /= np.linalg.norm(N, axis=-1, keepdims=True) + 1e-9; P, N = P.reshape(-1, 3), N.reshape(-1, 3); i, j = np.meshgrid(np.arange(nx - 1), np.arange(ny - 1)); a = (j * nx + i); F = np.stack([a, a + 1, a + nx + 1, a, a + nx + 1, a + nx], -1); s = lambda k: np.isin(k % 12, (0, 1, 2, 5))   # noqa: E731
    K = s(i).astype(int) + s(j).astype(int); C = [(.062, .010, .009), (.020, .006, .007), (.007, .004, .006)]; out = []
    for k in range(3):
        f = F[K == k].reshape(-1); out.append(dict(name=f"wool{k}", pos=P[f], nrm=N[f], uv=np.zeros((len(f), 2)), idx=np.arange(len(f)).reshape(-1, 3), col=C[k], rough=.95, kind="cloth"))
    pr.write(name, out)


THINGS = {"k03_book": _book, "k03_open": _open, "k03_lorry": _lorry, "k03_sand": _sand, "k03_gate": _gate, "k03_stick": _small, "k03_hero_hands": _brown_hands, "k03_mike": _mike, "k03_cover": _cover, "k03_cover_low": lambda pr: _cover(pr, "k03_cover_low", .02, 9)}


def things(force=False):
    import props as pr
    for n, f in THINGS.items():
        if force or not (LIB / f"{n}.npz").exists():
            f(pr)


if __name__ == "__main__":
    import sys
    textures(*SURFACES) if len(sys.argv) < 2 else None; things(True)
