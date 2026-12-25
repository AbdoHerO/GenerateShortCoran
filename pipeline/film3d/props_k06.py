"""Things and pictures of film k06 (Indiana about 1900): hats that sit on heads, a candle in its holder, coats, a dress, old suitcases, bundles of notes, coins, a money box; pinned board, advert, forms, portraits without a face, cut-out shapes for the shadow play; the height of the ground of the farm.
`python props_k06.py` (with bpy) writes the meshes to data/actors3d/lib; everything else needs no bpy."""
import math
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter

sys.path.insert(0, str(Path(__file__).parent))


# ------------------------------------------------------------------ the ground of prairie_farm and burnt_farm (kit_k06 takes it from here)
def hills(seed=1, amp=.25, wide=7.0):
    r = np.random.default_rng(seed); K = [(r.uniform(.5, 1.6) * 2 * np.pi / wide, r.uniform(0, 6.3), r.uniform(0, 6.3), r.uniform(.4, 1)) for _ in range(7)]
    return lambda x, y: sum(a * np.sin((np.asarray(x, float) * math.cos(d) + np.asarray(y, float) * math.sin(d)) * k + p) for k, d, p, a in K) * amp / 2.5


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


def G(x, y, d=.03):
    """(x, y, height of the ground) for a person or a thing on the farm."""
    p = PEN[0] < x < PEN[2] and PEN[1] < y < PEN[3]; return (x, y, float(pen_ground(x, y) if p else farm_ground(x, y)) + (d if p or abs(x - float(ROAD(y))) < 1.3 and y < 0 else 0.0))


# ------------------------------------------------------------------ meshes (run once)
def candle(s):
    from kit_k06 import lathe, pipes
    b = s.plain("brass", "#8a6a36", .35, .85); w = s.plain("wax", "#e2d6b8", .5); lathe(s, [(.001, 0), (.055, 0), (.062, .012), (.058, .014), (.050, .006), (.016, .008), (.016, .030), (.013, .032), (.001, .031)], (0, 0, 0), b, "a", 32); a = np.linspace(-1.9, 1.9, 13); pipes(s, [(np.stack([.060 + .020 + .020 * np.cos(a), 0 * a, .012 + .020 * np.sin(a)], -1), np.full(13, .0035))], b, "a", 8, "ear"); lathe(s, [(.0105, .028), (.0105, .150), (.008, .158), (.001, .156)], (0, 0, 0), w, "a", 18); pipes(s, [(np.array([(0, 0, .155), (.001, 0, .166)]), np.full(2, .0011))], s.plain("wick", "#1a1410", .9), "a", 5); lathe(s, [(.001, .160), (.0050, .166), (.0066, .176), (.0046, .190), (.0018, .204), (.0004, .212)], (0, 0, 0), s.plain("flamec", "#ffcf7a", .5), "a", 14)


def notes(s):
    """A bundle of old bank notes with its paper band (no real note: lines and an oval)."""
    p, e = s.plain("notepaper", "#a3a886", .8), s.plain("noteedge", "#c7c4a6", .9)
    for i in range(7):
        r = np.random.default_rng(i); a = r.uniform(-1.6, 1.6); q = s.box(-.092, -.038, .0034 * i, .092, .038, .0034 * i + .0031, e if i < 6 else p, "a", .0004); [setattr(o, "rotation_euler", (0, 0, math.radians(a))) for o in (q if isinstance(q, (list, tuple)) else [q])]
    g = s.plain("noteink", "#4d5a45", .8); z = .0239; [s.box(a, b, z, c, d, z + .0002, g, "a", 0) for a, b, c, d in ((-.084, -.031, .084, -.0295), (-.084, .0295, .084, .031), (-.084, -.031, -.0825, .031), (.0825, -.031, .084, .031), (-.072, -.004, -.030, .004), (.030, -.004, .072, .004), (-.072, .012, -.040, .015), (.040, .012, .072, .015))]; t = np.arange(20) * 2 * np.pi / 20; s.mesh("oval", [(.020 * math.cos(q), .024 * math.sin(q), z + .0003) for q in t], [tuple(range(20))], g, "a"); s.box(-.016, -.0395, -.0005, .016, .0395, .0250, s.plain("noteband", "#c9b48a", .8), "a", .0006)


def coins(s):
    from kit_k06 import lathe
    g, v = s.plain("coing", "#b08a3c", .30, .9), s.plain("coins", "#a9aaa6", .30, .9); r = np.random.default_rng(3)
    for x, y, n, m in ((0, 0, 9, g), (.036, .008, 6, g), (.014, -.036, 4, v), (-.036, -.010, 7, v)):
        [lathe(s, [(.001, 0), (.0150, 0), (.0155, .0006), (.0155, .0018), (.0150, .0022), (.0135, .0018), (.001, .0018)], (x + r.normal(0, .0009), y + r.normal(0, .0009), .0023 * i), m, "a", 26) for i in range(n)]
    [lathe(s, [(.001, 0), (.0150, 0), (.0155, .0006), (.0155, .0018), (.0150, .0022), (.0135, .0018), (.001, .0018)], (x, y, 0), m, "a", 26) for x, y, m in ((.075, -.03, g), (.060, .045, v), (-.075, .035, g), (-.066, -.055, g), (.10, .02, v))]


def money_box(s):
    """A small wooden box, open, with a lid that leans back."""
    from kit_k06 import slab
    w, i = s.plain("mbox", "#5a3d28", .5), s.plain("mboxin", "#2a1c13", .8); [s.box(*q, w, "a", .003) for q in ((-.13, -.09, 0, .13, .09, .010), (-.13, -.09, 0, .13, -.080, .085), (-.13, .080, 0, .13, .09, .085), (-.13, -.09, 0, -.120, .09, .085), (.120, -.09, 0, .13, .09, .085))]; s.box(-.120, -.080, .010, .120, .080, .012, i, "a", 0); a = math.radians(108); P = lambda u, v: (u, .090 + v * math.cos(a), .085 + v * math.sin(a))   # noqa: E731
    s.mesh("lid", [P(-.13, 0), P(.13, 0), P(.13, .18), P(-.13, .18), *[(x, y + .010, z + .004) for x, y, z in (P(-.13, 0), P(.13, 0), P(.13, .18), P(-.13, .18))]], [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)], w, "a"); slab(s, (.03, .008, .03), (0, -.094, .045), 0, s.plain("brass", "#8a6a36", .35, .85), "a", .002)


def colours(name):
    """from_blender knows only plain colours: a material with a texture comes out light grey. Its own colour stands in its name (…rrggbb)."""
    import json
    import re
    import props
    f = props.LIB / f"{name}.npz"; z = dict(np.load(f)); P = json.loads(str(z["parts"]))
    for p in P:
        h = re.search(r"([0-9a-f]{6})$", p["name"])
        if h and min(p["col"]) > .79:
            p["col"] = [((int(h[1][i:i + 2], 16) / 255 + .055) / 1.055) ** 2.4 for i in (0, 2, 4)]
    z["parts"] = json.dumps(P); np.savez_compressed(f, **z)


def sign(text, size=(1600, 240), bg=(30, 48, 44), col=(206, 164, 86)):
    """A painted board with one word (shop, station)."""
    from pictures import font, put
    def mk():
        im = ImageChops.multiply(Image.new("RGB", size, bg), _im(*size, (255, 252, 244), 3, .9, 0)); d = ImageDraw.Draw(im); d.rectangle((14, 14, size[0] - 14, size[1] - 14), outline=tuple(int(v * .7) for v in col), width=5); put(d, (size[0] / 2, size[1] * .10), text, font("key", int(size[1] * .62)), col, "ma"); return im
    return lambda t: (f"sign{text}{size}", mk)


def gel(size=(840, 1184), seed=3):
    """A sheet from a laboratory: lanes with bands, some of them nearly gone."""
    def mk():
        W, H = size; r = np.random.default_rng(seed); a = np.full((H, W), 34.0); y = np.arange(H)[:, None]; x = np.arange(W)[None]
        for k in range(6):
            cx = 120 + k * 120; lane = np.clip(1 - np.abs(x - cx) / 40, 0, 1) ** .3
            for _ in range(9):
                a = a + lane * np.exp(-((y - r.uniform(150, H - 120)) / r.uniform(5, 11)) ** 2) * (r.uniform(120, 200) if k < 3 else r.uniform(8, 42))
        a = np.clip(a + r.normal(0, 5, a.shape), 0, 235); im = Image.fromarray(np.stack([a * .72, a * .92, a], -1).astype("u1")); m = Image.new("RGB", size, (226, 228, 230)); m.paste(im.crop((60, 100, W - 60, H - 90)), (60, 100)); return m
    return lambda t: ("gel", mk)


def crate(s):
    """A crate of boards that a man carries before him (origin = its middle)."""
    w = s.plain("crate", "#7d6445", .8); d = s.plain("crated", "#5e4a33", .85)
    for z in (-.13, -.035, .06):
        [s.box(*q, w, "a", .003) for q in ((-.24, -.17, z, .24, -.155, z + .085), (-.24, .155, z, .24, .17, z + .085), (-.24, -.17, z, -.225, .17, z + .085), (.225, -.17, z, .24, .17, z + .085))]
    [s.box(x - .02, y - .02, -.14, x + .02, y + .02, .15, d, "a", .003) for x in (-.21, .21) for y in (-.14, .14)]; s.box(-.23, -.16, -.13, .23, .16, -.115, d, "a", 0); s.cloth(-.22, -.15, .22, .15, .10, s.plain("sackc", "#a3906a", .95), "a", drop=0, wave=.05, seed=4)


def boot(s):
    """A child's ankle boot of brown leather (its toe towards -y)."""
    m, d = s.plain("bootl", "#3d2a1e", .55), s.plain("boots", "#1c1512", .8); n = 28; a = np.linspace(0, 2 * np.pi, n, endpoint=False); V = []; F = []
    prof = [(0.0, -.062, .100, .036), (.012, -.062, .102, .038), (.030, -.056, .094, .038), (.045, -.042, .078, .036), (.058, -.022, .056, .034), (.072, -.004, .038, .032), (.100, .002, .033, .031), (.135, .003, .034, .033), (.160, .003, .036, .035), (.160, .003, .031, .030), (.120, .003, .029, .028)]
    for z, cy, ly, lx in prof:
        V += [(lx * np.sign(np.cos(q)) * abs(np.cos(q)) ** .85, cy + ly * np.sin(q), z + .010) for q in a]
    k = len(prof); F = [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for j in range(k - 1) for i in range(n)]; s.mesh("boot", V, F, m, "a", True)
    S = [(.039 * np.sign(np.cos(q)) * abs(np.cos(q)) ** .8, -.062 + .106 * np.sin(q), z) for z in (0, .012) for q in a]; s.mesh("sole", S, [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)] + [tuple(range(n - 1, -1, -1)), tuple(range(n, 2 * n))], d, "a")
    [s.box(-.016, y - .003, z, .016, y + .003, z + .004, d, "a", 0) for y, z in ((-.090, .066), (-.074, .078), (-.058, .088))]


def china_cup(s):
    """A small china cup with coffee on its saucer."""
    from kit_k06 import lathe, pipes
    c, k = s.plain("chinaw", "#cfc7b4", .22), s.plain("coffee", "#1d100a", .15)
    lathe(s, [(.001, .004), (.030, .004), (.040, .005), (.070, .015), (.072, .017), (.040, .008), (.001, .007)], (0, 0, 0), c, "a", 36); lathe(s, [(.001, .008), (.022, .008), (.024, .014), (.036, .030), (.041, .052), (.042, .066), (.040, .066), (.038, .050), (.030, .028), (.001, .020)], (0, 0, 0), c, "a", 36); lathe(s, [(.001, .054), (.0385, .054)], (0, 0, 0), k, "a", 30)
    a = np.linspace(-1.5, 1.5, 12); pipes(s, [(np.stack([.036 + .024 * np.cos(a), 0 * a, .038 + .018 * np.sin(a)], -1), np.full(12, .0032))], c, "a")


def blanket(s):
    """A wool blanket with a turned-down sheet over somebody who lies on his back: from the waist to the feet (origin: the middle of the body, on the mattress)."""
    r = np.random.default_rng(5); nx, ny = 60, 70; X = np.linspace(-.60, .60, nx); Y = np.linspace(-1.14, .0, ny); H = np.interp(Y, [-1.13, -1.08, -.98, -.90, -.75, -.48, -.2, 0], [.03, .38, .47, .42, .32, .36, .31, .28]); W = np.full(ny, .37); q = r.uniform(0, 6, 8)
    def z(x, j):
        y = Y[j]; b = H[j] * np.exp(-(abs(x) / W[j]) ** 4.0) + .035 + .008 * np.sin(9 * y + 7 * x + q[0]) + .006 * np.sin(17 * x - 5 * y + q[1]) + .010 * np.sin(4 * y + 13 * x + q[2]) * (abs(x) > .2); return b - (max(abs(x) - .53, 0) * 3.6)
    V = [(min(max(x, -.56), .56), Y[j], z(x, j)) for j in range(ny) for x in X]; F = [(j * nx + i, j * nx + i + 1, (j + 1) * nx + i + 1, (j + 1) * nx + i) for j in range(ny - 1) for i in range(nx - 1)]; cut = int(ny * .87); I = (nx - 1)
    s.mesh("blanket", V, F[:cut * I], s.plain("wool", "#5a3630", .95), "a", True); s.mesh("sheet", [(x, y, h + .006) for x, y, h in V], F[cut * I:], s.plain("linen", "#c6bfae", .9), "a", True)


def clock_hands(h, mi):
    """The marks and hands of a wall clock of radius 1 that looks towards -y (kit_k06.clock lost them behind its dial in the first places that were baked)."""
    def build(s):
        k = s.plain("hand", "#15120f", .5)
        def bar(a, r0, r1, w, y, n):
            c, q = math.cos(a), math.sin(a); P = [(u * w, v) for u, v in ((-.5, r0), (.5, r0), (.5, r1), (-.5, r1))]; V = [(u * c + v * q, y0, -u * q + v * c) for y0 in (y, y - .01) for u, v in P]
            s.mesh(n, V, [(4, 5, 6, 7), (0, 3, 2, 1), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], k, "a")
        [bar(i * math.pi / 6, .92 - (.17 if i % 3 == 0 else .09), .92, .045 if i % 3 == 0 else .03, 0, f"m{i}") for i in range(12)]; bar(math.radians((h % 12 + mi / 60) * 30), -.08, .50, .075, -.012, "hour"); bar(math.radians(mi * 6), -.12, .78, .045, -.024, "minute")
    return build


def make():
    import kit_k06 as k
    from props_k04 import from_blender
    from_blender("k06_candle", candle, {"flamec": ("flame", 24.0)}); from_blender("k06_notes", notes); from_blender("k06_coins", coins); from_blender("k06_moneybox", money_box); from_blender("k06_crate", crate); from_blender("k06_boot", boot); from_blender("k06_cup", china_cup); from_blender("k06_blanket", blanket)
    for n, kind, col, kk in (("k06_bowler", "bowler", "#1f1c1b", 1.03), ("k06_hat", "wide", "#4a3d30", 1.03), ("k06_hat_grey", "bowler", "#5a564e", 1.03), ("k06_straw", "straw", "#b59a62", 1.03)):
        from_blender(n, lambda s, kind=kind, col=col, kk=kk: k.hat(s, 0, 0, 0, 0, col, kind, "a", k=kk))
    for n, col, L, w, sd in (("k06_coat", "#2f2b2a", 1.05, .46, 3), ("k06_coat_brown", "#5a4332", 1.0, .44, 6), ("k06_coat_small", "#4a383a", .62, .30, 8), ("k06_dress", "#7a6a62", 1.28, .44, 12)):
        from_blender(n, lambda s, col=col, L=L, w=w, sd=sd: k.coat(s, 0, 0, 0, 0, col, L, w, "a", sd))
    for n, col, a, h, d, sd in (("k06_case", "#6b4a2f", .62, .42, .19, 1), ("k06_case_dark", "#33261f", .70, .46, .22, 2), ("k06_case_tan", "#94714a", .54, .36, .17, 3), ("k06_case_green", "#46503f", .60, .40, .19, 4)):
        from_blender(n, lambda s, col=col, a=a, h=h, d=d, sd=sd: k.suitcase(s, 0, 0, 0, 0, a, h, d, col, "a", False, sd))
    [from_blender(f"k06_hands_{h}", clock_hands(h, mi)) for h, mi in ((11, 5), (10, 20), (9, 42))]
    from_blender("k06_case_h", lambda s: k.suitcase(s, 0, 0, -.462, 0, .60, .40, .18, "#5e4230", "a", False, 5))      # its handle at the origin: for a hand
    [colours(f"k06_{n}") for n in ("case_h", "bowler", "hat", "hat_grey", "straw", "coat", "coat_brown", "coat_small", "dress", "case", "case_dark", "case_tan", "case_green")]
    for n in ("bowler", "hat", "hat_grey", "straw", "candle", "coat", "coat_small", "dress", "case", "case_dark", "notes", "coins", "moneybox"):
        import json
        import props
        z = np.load(props.LIB / f"k06_{n}.npz"); print(n, z["pos"].min(0).round(3), z["pos"].max(0).round(3), len(z["pos"]), [p["name"] for p in json.loads(str(z["parts"]))])


# ------------------------------------------------------------------ worn and carried
def on_head(name, up=.0, back=5.0, fwd=0.0):
    """The matrix that puts a hat on the head of a person of the library (rest pose: the hat level, its brim just above the ears)."""
    import engine as eg
    z = np.load(eg.LIB / f"{name}.npz"); import json
    i = json.loads(str(z["bones"])).index("head"); R = z["rest"][i].astype(float); m = ((z["joints"] == i) * z["weights"]).sum(1) > .6; q = z["pos"][m]; top = q[:, 2].max(); X = np.eye(4); a = math.radians(back); X[1:3, 1:3] = [[math.cos(a), -math.sin(a)], [math.sin(a), math.cos(a)]]; b = q[(q[:, 2] > top - .100) & (q[:, 2] < top - .055)]
    y0, y1 = b[:, 1].min(), b[:, 1].max(); X[:3, :3] = X[:3, :3] @ np.diag([max(1, (np.abs(b[:, 0]).max() + .004) / .0886), max(1, ((y1 - y0) / 2 + .006) / .103), 1])      # wide and long enough for this head: no forehead through the band
    X[:3, 3] = (0, (y0 + y1) / 2 - fwd, top - .100 + up); return np.linalg.inv(R) @ X


# ------------------------------------------------------------------ pictures
def _im(*a, **k):
    from pictures import paper
    return paper(*a, **k).copy()


def bust(d, box, seed, woman=False, hat=False, tone=(92, 78, 62)):
    """A portrait without a face: only the outline of a person."""
    x0, y0, x1, y1 = box; w, h = x1 - x0, y1 - y0; cx = (x0 + x1) / 2; r = np.random.default_rng(seed); k = r.uniform(.94, 1.06); dk = tuple(int(v * .62) for v in tone)
    d.pieslice((cx - .42 * w * k, y0 + .60 * h, cx + .42 * w * k, y1 + .55 * h), 180, 360, fill=dk); d.rectangle((cx - .085 * w, y0 + .48 * h, cx + .085 * w, y0 + .68 * h), fill=tuple(int(v * 1.18) for v in tone))
    if woman:
        d.ellipse((cx - .235 * w, y0 + .15 * h, cx + .235 * w, y0 + .66 * h), fill=tuple(int(v * .82) for v in tone)); d.polygon([(cx - .22 * w, y0 + .45 * h), (cx + .22 * w, y0 + .45 * h), (cx + .32 * w, y0 + .74 * h), (cx - .32 * w, y0 + .74 * h)], fill=tuple(int(v * .82) for v in tone))
    d.ellipse((cx - .155 * w, y0 + .21 * h, cx + .155 * w, y0 + .57 * h), fill=tuple(int(v * 1.30) for v in tone))
    if hat:
        d.rounded_rectangle((cx - .15 * w, y0 + .10 * h, cx + .15 * w, y0 + .29 * h), int(.08 * w), fill=dk); d.ellipse((cx - .25 * w, y0 + .255 * h, cx + .25 * w, y0 + .31 * h), fill=dk)
    elif not woman:
        d.pieslice((cx - .165 * w, y0 + .185 * h, cx + .165 * w, y0 + .52 * h), 180, 360, fill=dk)


def portrait(seed=1, woman=False, hat=False, size=(600, 400), family=False):
    """An old photograph on card (for the thing `photo`)."""
    def mk():
        W, H = size; im = _im(W, H, (196, 176, 140), seed, .8, 0); d = ImageDraw.Draw(im); m = 26; d.rectangle((m, m, W - m, H - m), fill=(150, 132, 104)); g = Image.new("L", (W, H), 0); ImageDraw.Draw(g).ellipse((W * .08, -H * .1, W * .92, H * 1.1), fill=255); g = g.filter(ImageFilter.GaussianBlur(50)); im.paste(Image.new("RGB", (W, H), (176, 156, 124)), mask=ImageChops.multiply(g, Image.new("L", (W, H), 150)))
        lay = Image.new("RGBA", (W, H), (0, 0, 0, 0)); e = ImageDraw.Draw(lay)
        if family:
            bust(e, (W * .22, H * .10, W * .56, H - m), seed, False, False); bust(e, (W * .46, H * .16, W * .80, H - m), seed + 1, True)
        else:
            bust(e, (W * .28, H * .06, W * .72, H - m), seed, woman, hat)
        a = np.asarray(lay).copy(); a[: m + 2, :, 3] = 0; a[H - m:, :, 3] = 0; lay = Image.fromarray(a).filter(ImageFilter.GaussianBlur(1.6)); im = im.convert("RGBA"); im.alpha_composite(lay); im = im.convert("RGB"); return ImageChops.multiply(im, _im(W, H, (255, 250, 240), seed + 9, .8, 0))
    return lambda t: (f"port{seed}{woman}{hat}{family}{size}", mk)


def advert(lines, t0=99.0, size=(900, 1180), seed=11, mark=1.2):
    """A page of small adverts; one of them is framed and carries the words of the recording; from t0 a red pencil draws a ring round it."""
    from pictures import font, put, wrap
    def f(t):
        k = int(min(max((t - t0) / mark, 0), 1) * 24)
        def mk():                                                  # noqa: E306
            W, H = size; im = _im(W, H, (214, 202, 172), seed, .75, 1); d = ImageDraw.Draw(im); r = np.random.default_rng(seed); ink = (38, 34, 32); d.line((40, 60, W - 40, 60), fill=ink, width=4); put(d, (W / 2, 70), "إعلانات", font("key", 56), ink, "ma"); d.line((40, 158, W - 40, 158), fill=ink, width=2); cw = (W - 80 - 40) / 3; bx = (110, 420, W - 110, 420 + 96 * len(lines) + 70)
            for c in range(3):
                x = 40 + c * (cw + 20); y = 180
                while y < H - 60:
                    n = r.integers(3, 8)
                    for j in range(n):
                        if y < H - 60 and not (bx[1] - 34 < y < bx[3] + 20):
                            d.rectangle((x, y, x + cw * (r.uniform(.35, .8) if j == n - 1 else 1), y + 6), fill=(116, 107, 94))
                        y += 15
                    if y < H - 70 and not (bx[1] - 34 < y < bx[3] + 20):
                        d.line((x + cw * .2, y + 5, x + cw * .8, y + 5), fill=ink, width=2)
                    y += 20
            d.rectangle(bx, fill=(222, 211, 182), outline=ink, width=5); d.rectangle((bx[0] + 10, bx[1] + 10, bx[2] - 10, bx[3] - 10), outline=ink, width=2)
            for i, q in enumerate(lines):
                put(d, (W / 2, bx[1] + 36 + 96 * i), q, font("key", 62 if i == 0 else 52), ink, "ma")
            if k:
                cx, cy, a, b = W / 2, (bx[1] + bx[3]) / 2, (bx[2] - bx[0]) / 2 + 48, (bx[3] - bx[1]) / 2 + 40; P = [(cx + a * (1 + .02 * math.sin(3 * q)) * math.cos(q), cy + b * (1 + .03 * math.cos(2 * q)) * math.sin(q)) for q in np.linspace(-2.2, -2.2 + 6.6 * k / 24, 3 + 3 * k)]; d.line(P, fill=(168, 44, 34), width=9, joint="curve")
            return im
        return (f"adv{seed}{k}{len(lines)}", mk)
    return f


def form(head, sub="", rows=7, size=(840, 1184), seed=5, seal=(150, 44, 36), t0=None, col=(218, 206, 178)):
    """A printed form of the time: its name, lines nobody can read, a wax seal; with t0 a pen signs it."""
    from pictures import font, put, same
    def f(t):
        k = 24 if t0 is None else int(min(max((t - t0) / 1.4, 0), 1) * 24)
        def mk():                                                  # noqa: E306
            W, H = size; im = _im(W, H, col, seed, .6, 2); d = ImageDraw.Draw(im); r = np.random.default_rng(seed); ink = (44, 38, 40); d.rectangle((44, 44, W - 44, H - 44), outline=(96, 84, 66), width=5); d.rectangle((58, 58, W - 58, H - 58), outline=(96, 84, 66), width=2); put(d, (W / 2, 104), head, font("key", 96), ink, "ma"); sub and put(d, (W / 2, 226), sub, font("text", 52), ink, "ma"); d.line((W * .3, 318, W * .7, 318), fill=(96, 84, 66), width=3); y = 372
            for i in range(rows):
                x = 110
                while x < W - 150:
                    w = r.uniform(26, 92); q = np.linspace(x, min(x + w, W - 116), 14); d.line([(u, y + 13 * math.sin(u * .21 + i) * r.uniform(.4, 1)) for u in q], fill=(66, 58, 66), width=4); x += w + 20
                y += 74
            if k:
                q = np.linspace(0, 1, 60)[:max(2, int(60 * k / 24))]; d.line([(150 + 250 * u, H - 190 + 34 * math.sin(u * 23) * (1 - .6 * u) - 18 * u) for u in q], fill=(28, 30, 58), width=7, joint="curve")
            if seal:
                x, y = W - 220, H - 210; P = [(x + (74 + 7 * math.sin(5 * a + seed)) * math.cos(a), y + (74 + 7 * math.sin(5 * a + seed)) * math.sin(a)) for a in np.linspace(0, 6.283, 50)]; d.polygon(P, fill=seal); d.ellipse((x - 50, y - 50, x + 50, y + 50), outline=tuple(int(v * .62) for v in seal), width=7); d.line((x - 24, y + 20, x, y - 28, x + 24, y + 20), fill=tuple(int(v * .62) for v in seal), width=8)
            return im
        return (f"form{same((head, sub, seal, col, size))}{seed}{k}{rows}", mk)
    return f


def cover(seed=1, col=(208, 194, 162), back=False, bars=3):
    """An envelope with a stamp and an address nobody can read."""
    def mk():
        W, H = 900, 500; im = _im(W, H, col, seed, .45, 0); d = ImageDraw.Draw(im); r = np.random.default_rng(seed)
        if back:
            [d.line(q, fill=tuple(int(v * .55) for v in col), width=6) for q in (((0, 0), (W / 2, H * .62), (W, 0)), ((0, H), (W * .4, H * .5)), ((W, H), (W * .6, H * .5)))]
        else:
            d.rectangle((W - 170, 40, W - 50, 190), fill=((142, 58, 50), (54, 88, 124), (74, 104, 62))[seed % 3], outline=(228, 220, 200), width=8); [d.arc((W - 330 + 12 * k, 60 + 5 * k, W - 170 + 12 * k, 200 + 5 * k), 0, 360, fill=(70, 62, 66), width=4) for k in range(2)]
            for k in range(bars):
                q = np.linspace(280, 280 + r.uniform(240, 430), 30); d.line([(u, 270 + 66 * k + 11 * math.sin(u * .15 + k) * r.uniform(.4, 1)) for u in q], fill=(48, 44, 66), width=6)
        return im
    return lambda t: (f"cover{seed}{back}{col}", mk)


def leaf(day, month, year, size=(840, 1184), seed=7, red=True):
    """A leaf of a calendar."""
    from pictures import font, put
    def mk():
        W, H = size; im = _im(W, H, (224, 214, 190), seed, .5, 0); d = ImageDraw.Draw(im); d.rectangle((0, 0, W, 210), fill=(136, 42, 34) if red else (52, 60, 66)); put(d, (W / 2, 26), month, font("key", 118), (238, 228, 206), "ma"); d.text((W / 2, 300), str(day), font=font("latin", 520), fill=(44, 36, 34), anchor="ma"); d.text((W / 2, 930), str(year), font=font("latin", 130), fill=(44, 36, 34), anchor="ma"); [d.ellipse((x - 14, 14, x + 14, 42), fill=(30, 24, 22)) for x in (W * .3, W * .7)]; return im
    return lambda t: (f"leaf{day}{month}{year}", mk)


def board(stage=3, t0=.4, step=.5, seed=4, size=(1640, 1024)):
    """The pinned board of the case: a map, portraits without faces, years, papers; the red threads grow from t0. stage 1..4 = how much hangs there already."""
    from pictures import font, map_base, paper
    MEN = [(205, 250), (205, 520), (400, 800), (690, 850), (985, 850), (1270, 800), (1455, 520), (1455, 250)]; C = (820, 480); YEARS = [(430, 150, "1881"), (640, 120, "1884"), (1010, 120, "1900"), (1225, 150, "1902"), (1235, 610, "1908")]
    def f(t):
        n = 8 if stage >= 4 else (6 if stage == 3 else 3 if stage == 2 else 1); k = int(min(max((t - t0) / step, 0), n) * 5)
        def mk():                                                  # noqa: E306
            W, H = size; im = _im(W, H, (150, 116, 74), seed, .5, 0); g = np.asarray(im).astype(float); g *= (1 + .16 * (np.random.default_rng(2).random((H, W, 1)) - .5)); im = Image.fromarray(np.clip(g, 0, 255).astype("u1")); r = np.random.default_rng(seed); pins = []
            def pin(p, x, y, a, sh=9):                             # noqa: E306
                p = p.convert("RGBA").rotate(a, Image.BICUBIC, expand=True); s = Image.new("RGBA", p.size, (0, 0, 0, 0)); s.putalpha(p.split()[3].point(lambda v: int(v * .5))); s = s.filter(ImageFilter.GaussianBlur(5)); im.paste(Image.new("RGB", p.size, (30, 20, 12)), (int(x - p.width / 2 + sh), int(y - p.height / 2 + sh)), s.split()[3]); im.paste(p.convert("RGB"), (int(x - p.width / 2), int(y - p.height / 2)), p.split()[3]); pins.append((x, y - p.height / 2 + 20))
            m, _ = map_base(-87.2, 41.6, 9.5, (520, 330), "old", True); pin(m, C[0], C[1] - 10, -2)
            if stage >= 2:
                for i, (x, y) in enumerate(MEN[:n]):
                    q = Image.fromarray(np.asarray(portrait(20 + i, False, i % 2 == 0, (200, 230))(0)[1]())); pin(q, x, y, r.uniform(-6, 6))
            for x, y, s in YEARS[: 2 + stage]:
                p = paper(150, 80, (222, 210, 180), int(x), .4, 0).copy(); ImageDraw.Draw(p).text((75, 14), s, font=font("latin", 48), fill=(48, 34, 32), anchor="ma"); pin(p, x, y, r.uniform(-7, 7), 6)
            wo = Image.fromarray(np.asarray(portrait(9, True, False, (230, 270))(0)[1]())); pin(wo, C[0], 250, 2) if stage >= 2 else None
            for x, y, w, h in ((420, 420, 210, 250), (1235, 400, 220, 260)):
                p = paper(w, h, (214, 202, 172), int(x), .6, 1).copy(); d = ImageDraw.Draw(p); [d.rectangle((18, 24 + 17 * j, 18 + (w - 36) * (.6 if j % 5 == 4 else 1), 30 + 17 * j), fill=(112, 104, 92)) for j in range(int((h - 50) / 17))]; pin(p, x, y, r.uniform(-5, 5))
            d = ImageDraw.Draw(im)
            if stage >= 2:
                for i, (x, y) in enumerate(MEN[:n]):
                    q = min(max(k / 5 - i, 0), 1)
                    if q:
                        a, b = np.array([x, y - 90.0]), np.array([C[0] + 8, C[1] + 6.0]); e = a + (b - a) * q; sag = np.array([0, 16.0]); P = [tuple((1 - u) ** 2 * a + 2 * u * (1 - u) * ((a + e) / 2 + sag) + u * u * e) for u in np.linspace(0, 1, 16)]; d.line([(u + 4, v + 6) for u, v in P], fill=(60, 40, 26), width=4); d.line(P, fill=(178, 40, 32), width=6, joint="curve")
            for x, y in pins + [(C[0] + 8, C[1] + 6)]:
                d.ellipse((x - 9, y - 9 + 3, x + 13, y + 13 + 3), fill=(50, 32, 20)); d.ellipse((x - 10, y - 10, x + 10, y + 10), fill=(186, 44, 34)); d.ellipse((x - 5, y - 6, x + 1, y), fill=(236, 150, 130))
            return im
        return (f"board{stage}{seed}{k}", mk)
    return f


def shape(kind, size=(1000, 1000)):
    """Black cut-outs for the shadow play (alpha = the shape): house, ship, train, bed, trees, candle, tomb-free ground, clock."""
    def mk():
        S = 2; W, H = size[0] * S, size[1] * S; m = Image.new("L", (W, H), 0); d = ImageDraw.Draw(m); X = lambda *q: [(a * W, b * H) for a, b in q]; L = lambda w, *q: d.line(X(*q), fill=255, width=int(w * W), joint="curve")   # noqa: E731
        if kind == "house":
            d.polygon(X((.20, 1), (.20, .46), (.44, .18), (.68, .46), (.68, 1)), fill=255); d.polygon(X((.15, .485), (.44, .135), (.73, .485), (.69, .50), (.44, .205), (.19, .50)), fill=255); d.rectangle((.68 * W, .62 * H, .92 * W, H), fill=255); d.polygon(X((.65, .63), (.70, .53), (.90, .53), (.95, .63)), fill=255); d.rectangle((.53 * W, .10 * H, .585 * W, .36 * H), fill=255)
            [d.rectangle((a * W, b * H, (a + .055) * W, (b + .095) * H), fill=0) for a, b in ((.32, .40), (.50, .40), (.28, .66), (.53, .66), (.76, .72), (.83, .72))]; [(L(.006, (a + .0275, b), (a + .0275, b + .095)), L(.006, (a, b + .05), (a + .055, b + .05))) for a, b in ((.32, .40), (.50, .40), (.28, .66), (.53, .66), (.76, .72), (.83, .72))]
        elif kind == "ship":
            d.polygon(X((.06, .70), (.95, .66), (.88, .84), (.14, .84)), fill=255); d.rectangle((.30 * W, .60 * H, .66 * W, .70 * H), fill=255); d.polygon(X((.45, .62), (.46, .40), (.54, .40), (.55, .62)), fill=255); [L(.010, (x, .70), (x + .01, .14)) for x in (.24, .74)]; [L(.004, (x + .01, .15), (a, .68)) for x, a in ((.24, .08), (.24, .44), (.74, .55), (.74, .93))]; [L(.006, (x - .09, y), (x + .11, y)) for x in (.24, .74) for y in (.26, .40)]
            r = np.random.default_rng(2); [d.ellipse(((.50 + .05 * i + r.uniform(-.02, .02) - .03 - .012 * i) * W, (.37 - .035 * i - .03) * H, (.50 + .05 * i + .03 + .012 * i) * W, (.37 - .035 * i + .04 + .006 * i) * H), fill=255) for i in range(8)]; [d.ellipse(((.35 + .06 * i) * W, .64 * H, (.372 + .06 * i) * W, .662 * H), fill=0) for i in range(5)]; d.polygon(X((0, .80), *[(u, .80 + .018 * math.sin(u * 40)) for u in np.linspace(0, 1, 60)], (1, 1), (0, 1)), fill=255)
        elif kind == "trees":
            r = np.random.default_rng(5)
            def br(x, y, a, l, w):                                 # noqa: E306
                x1, y1 = x + l * math.cos(a), y - l * math.sin(a); L(w, (x, y), (x1, y1))
                if l > .022:
                    [br(x1, y1, a + b, l * r.uniform(.66, .84), w * .66) for b in ((r.uniform(.2, .6)), -r.uniform(.2, .6))]
            br(.22, 1, 1.52, .20, .030); br(.78, 1, 1.66, .17, .026); d.polygon(X((0, .97), (1, .95), (1, 1), (0, 1)), fill=255)
        elif kind == "bed":
            d.rounded_rectangle((.04 * W, .58 * H, .96 * W, .66 * H), int(.02 * W), fill=255); [L(.018, (x, .34 + .10 * (x > .5)), (x, .98)) for x in (.05, .95)]; L(.014, (.95, .45), (.95, .62)); [L(.009, (x, .40), (x, .62)) for x in ()]; d.polygon(X((.05, .60), (.10, .52), (.30, .53), (.34, .60)), fill=255); d.rectangle((.05 * W, .64 * H, .95 * W, .70 * H), fill=255)
        elif kind == "table":
            d.rectangle((.06 * W, .52 * H, .94 * W, .57 * H), fill=255); [L(.030, (x, .56), (x + (.02 if x > .5 else -.02), 1)) for x in (.14, .86)]
        elif kind == "train":
            d.rectangle((.02 * W, .40 * H, .52 * W, .78 * H), fill=255); d.rectangle((0, .37 * H, .54 * W, .41 * H), fill=255); [d.rectangle(((.05 + .075 * i) * W, .47 * H, (.10 + .075 * i) * W, .59 * H), fill=0) for i in range(6)]; d.rectangle((.58 * W, .34 * H, .72 * W, .78 * H), fill=255); d.rectangle((.56 * W, .31 * H, .74 * W, .35 * H), fill=255); d.rectangle((.61 * W, .42 * H, .69 * W, .54 * H), fill=0); d.rounded_rectangle((.70 * W, .50 * H, .95 * W, .70 * H), int(.03 * W), fill=255); d.polygon(X((.86, .50), (.85, .32), (.93, .32), (.92, .50)), fill=255); d.polygon(X((.90, .82), (.95, .70), (1, .86), (.90, .86)), fill=255); [d.ellipse(((x - .035) * W, .76 * H, (x + .035) * W, .84 * H), fill=255) for x in (.08, .18, .37, .47, .61, .70, .79, .88)]; d.rectangle((0, .84 * H, W, .855 * H), fill=255)
            r = np.random.default_rng(4); [d.ellipse(((.87 - .055 * i - .04 - .006 * i) * W, (.27 - .012 * i - .035) * H, (.87 - .055 * i + .04 + .006 * i) * W, (.27 - .012 * i + .045 + .004 * i) * H), fill=255) for i in range(10)]
        # empty edges: a dark bottom edge would show as a line at the top
        m = m.resize(size, Image.LANCZOS); e = ImageDraw.Draw(m); [e.rectangle(b, fill=0) for b in ((0, size[1] - 5, size[0], size[1]), (0, 0, size[0], 3))]; im = Image.new("RGBA", size, (2, 2, 3, 0)); im.putalpha(m); return im
    return lambda t: (f"shape{kind}{size}", mk)


if __name__ == "__main__":
    make()
