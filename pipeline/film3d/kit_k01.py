"""Helpers of film k01 (ten very short stories): the pictures on the props (each story opens with a prop that carries its number and name), the painting, the faces that are all the same, and what lies over the picture (body camera, watch camera, old film).
`python kit_k01.py` writes the two meshes of the film to data/actors3d/lib: k01_cloth (the sheet over the mirror), k01_trunk (one trunk too many)."""
import functools
import math
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter

sys.path.insert(0, str(Path(__file__).parent))
from pictures import font, glow, paper, put, same  # noqa: E402

NAMES = {1: "كاميرا الشرطي", 2: "الهامس", 3: "القبو", 4: "الضيف", 5: "الرجل المبتسم", 6: "ماما", 7: "الضحية", 8: "الشرير", 9: "الشكل البشري", 10: "٣ أبيات"}
NUM = dict(zip(range(1, 11), "١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩ ١٠".split()))
INK, RED = (34, 28, 34), (170, 34, 26)


# ------------------------------------------------------------------ the two meshes
def make():
    import props

    def tri(P, uv, n, k, flip=False):
        i = np.arange(k - 1)[:, None] * n + np.arange(n - 1); a = np.stack([i, i + 1, i + n + 1], -1).reshape(-1, 3); b = np.stack([i, i + n + 1, i + n], -1).reshape(-1, 3); I = np.concatenate([a, b]); I = I[:, ::-1] if flip else I
        N = np.zeros_like(P); f = np.cross(P[I[:, 1]] - P[I[:, 0]], P[I[:, 2]] - P[I[:, 0]]); [np.add.at(N, I[:, q], f) for q in range(3)]; N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9); return dict(pos=P, nrm=N, uv=uv, idx=I)
    # a sheet that hangs from its upper edge (z = 0) over a frame 1.1 wide, 2.2 m long, its front towards -y
    n, k = 120, 90; r = np.random.default_rng(4); u = np.linspace(-1, 1, n); v = np.linspace(0, 1, k); U, V = np.meshgrid(u, v); fold = .024 * np.sin(U * 9 + 1.2 * np.sin(V * 2.1)) * (.25 + .75 * V) + .013 * np.sin(U * 21 + 2 + V * 1.7) * V + .006 * np.sin(U * 47 + V * 5) * V
    swag = .05 * np.exp(-((V - .10) / .07) ** 2) * np.cos(U * 1.5); X = U * (.585 + .035 * V + .02 * np.sin(V * 7) * V); hem = .05 * np.sin(U * 5 + 1) + .035 * np.cos(U * 11); Z = -V * (2.20 + hem) - .012 * np.cos(U * 14) * (V < .2); Y = -fold - .035 - swag * .35 - .05 * V ** 3
    side = np.clip((np.abs(U) - .93) / .07, 0, 1); Y = Y + side * .05; P = np.stack([X, Y, Z], -1).reshape(-1, 3); uv = np.stack([U * .5 + .5, 1 - V], -1).reshape(-1, 2); a = tri(P, uv, n, k, True); b = tri(P + [0, .004, 0], uv, n, k)
    if a["nrm"][:, 1].mean() > 0:
        a, b = b, a
    props.write("k01_cloth", [dict(name="cloth", col=(.60, .57, .50), rough=.92, **a), dict(name="back", col=(.45, .42, .37), rough=.95, **b)])
    # a straight thin trunk without one branch
    k, n = 40, 14; t = np.linspace(0, 1, k); A = np.linspace(0, 2 * np.pi, n); R = .095 * (1 - .45 * t) + .05 * np.exp(-t * 60); cx = .05 * np.sin(t * 5) * t; P = np.stack([cx[:, None] + R[:, None] * np.cos(A) * (1 + .08 * np.sin(A * 3 + t[:, None] * 9)), R[:, None] * np.sin(A) * (1 + .06 * np.cos(A * 5 + t[:, None] * 14)), np.repeat((t * 7.2 - .1)[:, None], n, 1)], -1).reshape(-1, 3)
    q = tri(P, np.zeros((len(P), 2)), n, k); c = P - np.stack([np.repeat(cx, n), np.zeros(len(P)), P[:, 2]], -1)
    if (q["nrm"] * c).sum(1).mean() < 0:
        q = tri(P, np.zeros((len(P), 2)), n, k, True)
    props.write("k01_trunk", [dict(name="bark", col=(.10, .085, .070), rough=.95, **q)])


# ------------------------------------------------------------------ small help
def still(key, fn):
    """A picture that never changes, drawn when it is first needed."""
    f = functools.lru_cache(None)(fn); return lambda t: (("k01", key), f)


def steps(*k):
    """Pictures by time: steps((0, a), (3.2, b)): each a picture function."""
    def f(t):
        return [p for a, p in k if a <= t or a == k[0][0]][-1](t)
    return f


def wave(d, x0, x1, y, seed, col, w=3, amp=7, step=9):
    """A line of handwriting nobody can read."""
    r = np.random.default_rng(seed); x = x0; P = []
    while x < x1:
        if r.random() < .13:
            len(P) > 2 and d.line(P, fill=col, width=w, joint="curve"); P = []; x += r.uniform(12, 26); continue
        P.append((x, y + r.normal(0, amp))); x += r.uniform(step * .5, step * 1.4)
    len(P) > 2 and d.line(P, fill=col, width=w, joint="curve")


def crayon(im, P, col, w=9, seed=1, passes=3):
    """A wax crayon line: several grainy passes."""
    r = np.random.default_rng(seed); m = Image.new("L", im.size); d = ImageDraw.Draw(m)
    for _ in range(passes):
        d.line([(x + r.normal(0, w * .35), y + r.normal(0, w * .35)) for x, y in P], fill=190, width=w, joint="curve")
    g = np.asarray(m).astype("f4") * (r.random((im.size[1], im.size[0])) > .28); m = Image.fromarray(g.astype("u1")).filter(ImageFilter.GaussianBlur(.8)); im.paste(col, (0, 0), m); return im


def tilt_text(im, xy, s, f, col, a=0, op=255):
    w, h = im.size; q = Image.new("L", (w, h)); put(ImageDraw.Draw(q), xy, s, f, op, "mm"); q = q.rotate(a, Image.BICUBIC, center=xy); im.paste(col, (0, 0), q); return im


def num(d, xy, s, size, col, fnt="title"):
    """A number whose ink sits exactly on the point xy."""
    f = font(fnt, size); b = d.textbbox((0, 0), s, font=f, direction="rtl", language="ar"); d.text((xy[0] - (b[0] + b[2]) / 2, xy[1] - (b[1] + b[3]) / 2), s, font=f, fill=col, direction="rtl", language="ar")


# ------------------------------------------------------------------ the props with number and name
def card(i):
    """The ten cards of the opening: dark board, a thin gold line, number and name."""
    def mk():
        w, h = 600, 400; a = np.asarray(paper(w, h, (30, 32, 42), 40 + i, .3, 0)); im = Image.fromarray(a); d = ImageDraw.Draw(im); g = (198, 158, 88); d.rounded_rectangle((16, 16, w - 17, h - 17), 12, outline=g, width=3); d.rounded_rectangle((26, 26, w - 27, h - 27), 8, outline=(110, 88, 52), width=1); num(d, (w / 2, 160), NUM[i], 260, (240, 226, 196)); put(d, (w / 2, 316), NAMES[i], font("key", 50), g, "mm"); return im
    return still(("card", i), mk)


def house_plate():
    """An enamel plate beside the door of the first house."""
    def mk():
        w, h = 440, 330; im = Image.new("RGB", (w, h), (24, 52, 104)); d = ImageDraw.Draw(im); d.rounded_rectangle((12, 12, w - 13, h - 13), 20, outline=(232, 232, 226), width=9); num(d, (w / 2, h / 2), NUM[1], 420, (238, 238, 230)); a = np.asarray(im).astype("f4"); r = np.random.default_rng(3); y, x = np.mgrid[0:h, 0:w]
        for _ in range(9):                                        # rust where the enamel broke off
            cx, cy, q = r.choice([r.uniform(0, 40), r.uniform(w - 40, w)]), r.uniform(0, h), r.uniform(6, 20); m = np.exp(-(((x - cx) ** 2 + (y - cy) ** 2) / q ** 2) ** 2)[..., None]; a = a * (1 - m) + np.array([74, 38, 22]) * m
        return Image.fromarray((a * (.82 + .18 * (1 - y / h))[..., None]).clip(0, 255).astype("u1"))
    return still("plate1", mk)


def discharge():
    """The paper from the hospital: a grey folder with a label; the sheet says « إذن خروج »."""
    def mk():
        w, h = 840, 1184; im = paper(w, h, (206, 212, 208), 12, .25, 1); d = ImageDraw.Draw(im); b = (44, 74, 96); d.rectangle((60, 60, w - 60, 66), fill=b); put(d, (w - 70, 92), "إذن خروج", font("key", 84), b, "ra"); put(d, (w - 70, 214), "من المستشفى", font("text", 46), (90, 106, 116), "ra")
        for i in range(9):
            y = 470 + i * 62; d.line((70, y + 22, w - 70, y + 22), fill=(168, 178, 178), width=2); wave(d, w - 70 - (560 if i % 3 else 660), w - 80, y, 60 + i, (62, 66, 84), 3, 6)
        d.rounded_rectangle((70, 92, 300, 322), 16, outline=b, width=5); num(d, (185, 207), NUM[2], 280, b); tilt_text(im, (w * .52, 372), NAMES[2], font("title", 116), INK, 3)
        s = Image.new("L", (w, h)); q = ImageDraw.Draw(s); q.ellipse((120, 960, 330, 1170), outline=210, width=8); q.ellipse((142, 982, 308, 1148), outline=170, width=3); q.line((170, 1066, 280, 1066), fill=190, width=7); im.paste((120, 40, 60), (0, 0), ImageChops.multiply(s, Image.fromarray((np.random.default_rng(2).random((h, w)) * 120 + 135).astype("u1")))); return im
    return still("discharge", mk)


def cellar_plate():
    """A brass plate on the cellar door."""
    def mk():
        w, h = 620, 330; r = np.random.default_rng(8); y, x = np.mgrid[0:h, 0:w]; a = (np.ones((h, w)) * .60 + r.normal(0, .03, (h, 1)) + .16 * np.exp(-((x - y * .8 - 210) / 70.) ** 2))[..., None] * np.array([206, 160, 88]); im = Image.fromarray(a.clip(0, 255).astype("u1")); d = ImageDraw.Draw(im); d.rectangle((10, 10, w - 11, h - 11), outline=(60, 42, 20), width=5); [d.ellipse((x_ - 9, y_ - 9, x_ + 9, y_ + 9), fill=(58, 42, 22)) for x_ in (34, w - 35) for y_ in (34, h - 35)]
        num(d, (w * .80, h / 2), NUM[3], 300, (40, 28, 14)); put(d, (w * .36, h / 2), NAMES[3], font("title", 118), (40, 28, 14), "mm"); return im
    return still("plate3", mk)


def _anchor(d, x, y, k, suit=(34, 40, 58), skin=(196, 150, 118), hair=(28, 22, 20)):
    """A news reader without a face."""
    d.polygon([(x - 150 * k, y + 250 * k), (x - 128 * k, y + 96 * k), (x - 46 * k, y + 62 * k), (x + 46 * k, y + 62 * k), (x + 128 * k, y + 96 * k), (x + 150 * k, y + 250 * k)], fill=suit); d.polygon([(x - 34 * k, y + 60 * k), (x + 34 * k, y + 60 * k), (x, y + 190 * k)], fill=(226, 228, 232)); d.polygon([(x - 10 * k, y + 84 * k), (x + 10 * k, y + 84 * k), (x + 14 * k, y + 180 * k), (x, y + 200 * k), (x - 14 * k, y + 180 * k)], fill=(120, 30, 34))
    d.rectangle((x - 24 * k, y + 30 * k, x + 24 * k, y + 74 * k), fill=tuple(int(c * .82) for c in skin)); d.ellipse((x - 56 * k, y - 82 * k, x + 56 * k, y + 56 * k), fill=skin); d.chord((x - 62 * k, y - 94 * k, x + 62 * k, y + 42 * k), 190, 350, fill=hair)


def news(kind="reader"):
    """The television: number and name of the story as the channel, then the news; the band below keeps running."""
    @functools.lru_cache(None)
    def ground(kind):
        w, h = 1024, 586; y, x = np.mgrid[0:h, 0:w]; a = np.stack([14 + 26 * y / h + 22 * np.sin(x / 170) ** 2, 34 + 40 * y / h + 22 * np.sin(x / 170) ** 2, 82 + 70 * y / h + 30 * np.sin(x / 170) ** 2], -1); im = Image.fromarray(a.clip(0, 255).astype("u1")); d = ImageDraw.Draw(im)
        if kind == "wanted":                                       # a picture of nobody: an outline
            d.rectangle((590, 70, 900, 420), fill=(196, 198, 194)); d.ellipse((675, 130, 815, 306), fill=(30, 32, 38)); d.pieslice((610, 300, 880, 560), 180, 360, fill=(30, 32, 38)); d.rectangle((590, 420, 900, 586), fill=(26, 56, 110)); d.rectangle((590, 366, 900, 424), fill=(26, 56, 110)); put(d, (745, 392), "مطلوب", font("key", 50), (255, 214, 120), "mm"); _anchor(d, 300, 220, 1.0)
        else:
            d.rectangle((600, 90, 930, 330), fill=(20, 34, 70)); d.rectangle((600, 90, 930, 330), outline=(150, 176, 220), width=4); [d.line((610 + 40 * i, 320, 640 + 40 * i, 150 + 30 * math.sin(i)), fill=(60, 90, 150), width=3) for i in range(8)]; _anchor(d, 330, 210, 1.15)
        d.rectangle((0, 432, w, 512), fill=(150, 24, 26)); d.rectangle((w - 190, 424, w, 520), fill=(232, 232, 228)); put(d, (w - 95, 470), "عاجل", font("key", 58), (150, 24, 26), "mm"); put(d, (w - 214, 472), "هروب رجل خطير من الشرطة", font("key", 50), (255, 250, 240), "rm"); d.rectangle((0, 512, w, h), fill=(12, 18, 34)); return im

    def f(t):
        k = int(t * 8)
        def mk():                                                  # noqa: E306
            im = ground(kind).copy(); d = ImageDraw.Draw(im); r = np.random.default_rng(1); x = -((k * 14) % 260)
            while x < 1024:                                        # the running line: strokes, no words
                L = int(r.integers(30, 90)); d.rounded_rectangle((x, 540, x + L, 556), 6, fill=(128, 140, 166)); x += L + 18
            if kind == "channel":
                o = Image.new("RGB", im.size); q = ImageDraw.Draw(o); num(q, (930, 110), NUM[4], 250, (90, 255, 130)); put(q, (840, 116), NAMES[4], font("key", 100), (90, 255, 130), "rm"); im = ImageChops.lighter(im.point(lambda v: int(v * .72)), o)
            a = np.asarray(im).astype("f4"); a[::3] *= .86; return Image.fromarray(a.astype("u1"))
        return ("k01news", kind, k), mk
    return f


def museum_label():
    """The little card beside the painting."""
    def mk():
        w, h = 620, 400; im = paper(w, h, (232, 224, 204), 31, .3, 0); d = ImageDraw.Draw(im); num(d, (w - 100, 112), NUM[5], 250, RED); put(d, (w / 2, 290), NAMES[5], font("title", 104), INK, "mm"); d.line((60, 206, w - 60, 206), fill=(150, 130, 100), width=2); return im
    return still("label5", mk)


def child_drawing():
    """Wax crayons: a house, two sisters, a yellow door and only scribble in it."""
    def mk():
        w, h = 1100, 800; im = paper(w, h, (236, 232, 220), 21, .35, 1); C = functools.partial(crayon, im)
        C([(330, 640), (330, 300), (560, 130), (800, 300), (800, 640), (330, 640)], (170, 60, 44), 11, 1); C([(320, 304), (812, 304)], (170, 60, 44), 10, 2)
        for i in range(26):
            x = 512 + i * 4.6; C([(x, 634), (x + 3, 420)], (236, 178, 40), 9, 10 + i, 1)
        C([(505, 640), (505, 412), (636, 412), (636, 640)], (120, 70, 30), 9, 3); r = np.random.default_rng(5); C([(572 + r.normal(0, 20), 520 + r.normal(0, 46)) for _ in range(46)], (24, 22, 30), 8, 6, 2)
        for x, y, k, c, s in ((200, 640, 1.0, (60, 90, 170), 7), (120, 640, .66, (190, 60, 120), 9)):   # two girls with scarves
            C([(x - 44 * k, y), (x, y - 150 * k), (x + 44 * k, y), (x - 44 * k, y)], c, 10, s); C([(x + 34 * k * math.cos(a), y - 190 * k + 38 * k * math.sin(a)) for a in np.linspace(0, 6.6, 20)], c, 10, s + 1); C([(x + 24 * k, y - 96 * k), (x + 66 * k, y - 112 * k)], c, 8, s + 2)
        C([(60, 650), (1040, 652)], (70, 130, 60), 13, 20); C([(930 + 60 * math.cos(a), 170 + 60 * math.sin(a)) for a in np.linspace(0, 6.6, 24)], (90, 110, 170), 9, 22); tilt_text(im, (930, 330), NUM[6], font("title", 290), (60, 90, 170), -6, 225); tilt_text(im, (930, 520), NAMES[6], font("title", 150), (190, 60, 120), 5, 225); return im
    return still("drawing6", mk)


def old_photo(extra=False, ring=False, name=False, seed=5):
    """A black and white photograph of a wood in fog; `extra`: one thin trunk more than before (never a figure); `ring`: a red pencil went round the place; `name`: number and name in red pencil."""
    def mk():
        w, h = 1080, 720; r = np.random.default_rng(seed); y, x = np.mgrid[0:h, 0:w]; sky = 168 + 34 * np.exp(-(((x - 610) / 330.) ** 2 + ((y - 300) / 240.) ** 2)); a = sky.astype("f4"); gy = 500 + 18 * np.sin(x / 190.); a = np.where(y > gy, 128 - (y - gy) * .22, a)
        im = Image.fromarray(a.clip(0, 255).astype("u1"))
        for depth, n, w0, c in ((0, 26, 7, 138), (1, 16, 13, 104), (2, 8, 24, 66), (3, 3, 52, 30)):
            q = Image.new("L", (w, h)); d = ImageDraw.Draw(q); px = r.uniform(0, w, n) if depth < 3 else np.array([60., 250., 1010.]); px = px[np.abs(px - 640) > (70 if depth else 34)]
            for p in px:
                b = r.uniform(-16, 16); foot = 505 + depth * 34 + r.uniform(-8, 8); k = w0 * r.uniform(.7, 1.3); d.polygon([(p - k / 2, foot), (p + k / 2, foot), (p + b + k * .32, 0), (p + b - k * .32, 0)], fill=255)
                for _ in range(int(4 + depth * 2)):
                    v = r.uniform(.05, .62); s = r.choice([-1, 1]); X, Y = p + b * (1 - v), foot * v; L = r.uniform(40, 130) * (.5 + depth * .3); d.line([(X, Y), (X + s * L * .6, Y - L * .35), (X + s * L, Y - L * .8)], fill=255, width=max(1, int(k * .22)))
            im.paste(c, (0, 0), q.filter(ImageFilter.GaussianBlur(1.6 - depth * .3 if depth < 3 else 3.0)))
        d = ImageDraw.Draw(im); d.polygon([(430, h), (640, h), (628, 505), (606, 505)], fill=150)
        if extra:
            q = Image.new("L", (w, h)); ImageDraw.Draw(q).polygon([(633, 545), (647, 545), (645, 96), (637, 96)], fill=255); im.paste(56, (0, 0), q.filter(ImageFilter.GaussianBlur(1.3)))
        g = np.asarray(im.filter(ImageFilter.GaussianBlur(.9))).astype("f4") + r.normal(0, 9, (h, w)); e = ((x / w - .5) ** 2 + (y / h - .5) ** 2) * 1.2; g = (g * (1 - e)).clip(0, 255); C = np.stack([g * 1.0, g * .965, g * .90], -1); C[(x < 34) | (x > w - 35) | (y < 34) | (y > h - (170 if name else 35))] = (222, 214, 196); im = Image.fromarray(C.astype("u1"))
        if ring:
            crayon(im, [(640 + 92 * math.cos(t), 320 + 250 * math.sin(t)) for t in np.linspace(-.4, 6.6, 40)], RED, 9, 3)
        if name:
            tilt_text(im, (930, 606), NUM[7], font("title", 200), RED, 3, 240); tilt_text(im, (660, 618), NAMES[7], font("title", 104), INK, 2, 240)
        return im
    return still(("photo", extra, ring, name, seed), mk)


def red_clock(h=23, m=47, step=None):
    """The red figures of the bedside clock (the picture of "clock" in the bedroom): h:m, one minute later at second `step`."""
    def f(t):
        q = h * 60 + m + (1 if step is not None and t >= step else 0); a, b, dot = q // 60 % 24, q % 60, int(t + .5) % 2

        def mk():
            im = Image.new("RGB", (600, 224), (8, 2, 2)); d = ImageDraw.Draw(im); fo = font("mono", 190); [d.text((x, 0), s, font=fo, fill=(255, 52, 30)) for x, s in ((36, f"{a:02d}"), (336, f"{b:02d}"))]
            if dot:
                [d.rectangle((288, y, 310, y + 24), fill=(255, 52, 30)) for y in (72, 140)]
            return glow(im, 9, .5)
        return f"k01clock{a}:{b}{dot}", mk
    return f


dark_screen = lambda t: ("k01dark", lambda: Image.new("RGB", (8, 8), (3, 3, 4)))   # noqa: E731


def diary():
    """A page of the sister: number, name, and the same dark scribble again and again."""
    def mk():
        w, h = 840, 1184; im = paper(w, h, (222, 212, 186), 17, .6, 0); d = ImageDraw.Draw(im); [d.line((50, 250 + 58 * i, w - 50, 250 + 58 * i), fill=(178, 176, 176), width=2) for i in range(16)]; d.line((w - 110, 40, w - 110, h - 40), fill=(196, 120, 110), width=2)
        num(d, (w - 200, 146), NUM[8], 230, RED); put(d, (w - 450, 150), NAMES[8], font("title", 140), INK, "mm"); r = np.random.default_rng(4)
        for i in range(5):
            wave(d, 90, w - 140, 296 + 58 * i, 80 + i, (50, 44, 60), 4, 8 + i * 1.5)
        for j, (cx, cy, q) in enumerate(((220, 720, 70), (460, 800, 96), (640, 700, 60), (300, 980, 120), (610, 1000, 104))):
            P = []; a = 0.0
            for i in range(150):
                a += r.uniform(.25, .7); k = q * (.15 + .85 * r.random() ** .6); P.append((cx + k * math.cos(a), cy + k * .8 * math.sin(a)))
            d.line(P, fill=(28, 24, 32), width=4, joint="curve")
        return im
    return still("diary8", mk)


def _head(d, x, y, k, skin, hair, cloth, scarf=None):
    d.pieslice((x - 74 * k, y + 52 * k, x + 74 * k, y + 220 * k), 180, 360, fill=cloth); d.rectangle((x - 18 * k, y + 28 * k, x + 18 * k, y + 74 * k), fill=tuple(int(c * .84) for c in skin))
    if scarf:
        d.ellipse((x - 58 * k, y - 76 * k, x + 58 * k, y + 66 * k), fill=scarf); d.polygon([(x - 54 * k, y + 10 * k), (x + 54 * k, y + 10 * k), (x + 70 * k, y + 104 * k), (x - 70 * k, y + 104 * k)], fill=scarf); d.ellipse((x - 37 * k, y - 54 * k, x + 37 * k, y + 44 * k), fill=skin)
    else:
        d.ellipse((x - 47 * k, y - 66 * k, x + 47 * k, y + 50 * k), fill=skin); d.chord((x - 52 * k, y - 74 * k, x + 52 * k, y + 40 * k), 188, 352, fill=hair)


def same_faces(blank=True, name=True, rows=4, cols=6, filled=None):
    """A sheet of the town: the same face without a face in every box; one box waits. filled = seconds of a box after the other (None: all there)."""
    def f(t):
        n = rows * cols if filled is None else min(int(max(t, 0) / filled), rows * cols)
        def mk():                                                  # noqa: E306
            w, h = 1500, 1160; im = paper(w, h, (226, 230, 230), 51, .1, 0); d = ImageDraw.Draw(im); top = 200 if name else 40
            if name:
                num(d, (w - 110, 100), NUM[9], 210, (186, 44, 36)); put(d, (w - 200, 104), NAMES[9], font("key", 92), (60, 74, 84), "rm"); d.line((50, 186, w - 50, 186), fill=(130, 146, 152), width=4)
            bw, bh = (w - 100) / cols, (h - top - 40) / rows; miss = 1 * cols + 2
            for i in range(rows * cols):
                x, y = 50 + (i % cols) * bw, top + (i // cols) * bh; d.rectangle((x + 10, y + 8, x + bw - 10, y + bh - 8), fill=(204, 212, 214), outline=(150, 162, 166), width=2)
                if i == miss and blank:
                    d.rectangle((x + 10, y + 8, x + bw - 10, y + bh - 8), fill=(236, 236, 232), outline=(186, 44, 36), width=7); put(d, (x + bw / 2, y + bh / 2), "؟", font("title", 120), (186, 44, 36), "mm"); continue
                if i < n:
                    _head(d, x + bw / 2, y + bh * .40, bh / 232, (208, 176, 152), (52, 46, 44), (150, 162, 168))
            d.rectangle((0, h - 12, w, h), fill=(150, 162, 166)); return im
        return ("k01faces", blank, name, n), mk
    return f


def verses():
    """A folded old paper: number, name, and three lines of ink one cannot read."""
    def mk():
        w, h = 1000, 760; im = paper(w, h, (214, 188, 142), 71, .9, 1); d = ImageDraw.Draw(im); num(d, (w - 170, 146), NUM[10], 250, RED); put(d, (w - 520, 158), NAMES[10], font("title", 140), INK, "mm"); d.line((90, 270, w - 90, 270), fill=(120, 84, 50), width=3)
        for i in range(3):
            wave(d, 120 + 40 * i, w - 120 - 30 * i, 380 + i * 118, 90 + i, (52, 34, 30), 6, 13, 12); d.ellipse((w - 92, 372 + i * 118, w - 74, 390 + i * 118), fill=RED)
        return im
    return still("verses10", mk)


# ------------------------------------------------------------------ the painting
PW, PH = 784, 992


def _oil(im, seed=1, sizes=((46, 1500), (26, 3000), (13, 5200)), keep=None):
    """Brush strokes that follow the forms of a picture; keep = (box, number of finer strokes) for a detail."""
    r = np.random.default_rng(seed); a = np.asarray(im).astype("f4"); w, h = im.size; out = im.filter(ImageFilter.GaussianBlur(18)); d = ImageDraw.Draw(out); g = np.asarray(im.convert("L").filter(ImageFilter.GaussianBlur(7))).astype("f4"); gy, gx = np.gradient(g); L = [(s, n, (0, 0, w, h)) for s, n in sizes] + ([(keep[2], keep[1], keep[0])] if keep else [])
    for s, n, (x0, y0, x1, y1) in L:
        X, Y = r.uniform(x0, x1, n), r.uniform(y0, y1, n); T = r.normal(0, .35, n); K = r.normal(1, .065, (n, 1)) + r.normal(0, .02, (n, 3)); Q = r.uniform(.6, 1.5, n)
        for x, y, t, k, q in zip(X, Y, T, K, Q):
            i, j = min(int(y), h - 1), min(int(x), w - 1); m = math.hypot(gx[i, j], gy[i, j]); t += math.atan2(gx[i, j], -gy[i, j]) if m > .5 else .5 * math.sin(x / 90) + .3 * math.sin(y / 60); c = tuple(int(v) for v in (a[i, j] * k).clip(0, 255)); u, v = math.cos(t) * s * q, math.sin(t) * s * q; d.line((x - u, y - v, x + u, y + v), fill=c, width=max(2, int(s * .42)))
            d.line((x - u, y - v - s * .16, x + u, y + v - s * .16), fill=tuple(min(255, int(e * 1.10 + 4)) for e in c), width=max(1, int(s * .08)))
    return out


def _avenue():
    """An empty road between bare poplars in the last light."""
    y, x = np.mgrid[0:PH, 0:PW]; H = 560; v = np.clip(y / H, 0, 1)[..., None]; a = (1 - v) * np.array([54, 62, 84]) + v * np.array([206, 138, 84]); a += np.exp(-(((x - 400) / 210.) ** 2 + ((y - 520) / 120.) ** 2))[..., None] * np.array([48, 52, 30]); r = np.random.default_rng(3); q = Image.fromarray((r.random((9, 7)) * 255).astype("u1")).resize((PW, PH), Image.BICUBIC); a += ((np.asarray(q).astype("f4") / 255 - .5) * 44 * (y < H))[..., None]
    g = np.clip((y - H) / (PH - H), 0, 1)[..., None]; a = np.where((y >= H)[..., None], (1 - g) * np.array([98, 78, 56]) + g * np.array([40, 34, 34]), a); im = Image.fromarray(a.clip(0, 255).astype("u1")); d = ImageDraw.Draw(im); d.polygon([(388, H), (414, H), (690, PH), (96, PH)], fill=(150, 116, 82)); d.polygon([(396, H), (406, H), (470, PH), (330, PH)], fill=(176, 140, 98))
    d.polygon([(0, 470), (120, 500), (120, 566), (0, 580)], fill=(62, 46, 44)); d.polygon([(0, 470), (60, 420), (132, 500)], fill=(84, 48, 40)); d.rectangle((46, 520, 66, 544), fill=(232, 172, 84))
    for i in range(7):
        z = 1 / (1 + i * .62); s = 1.0 * z
        for sg in (-1, 1):
            X = 401 + sg * 392 * s * (1.02 if sg > 0 else .98); foot = H + 432 * s * .86; top = H - 640 * s; k = 24 * s; d.polygon([(X - k, foot), (X + k, foot), (X + k * .4, top), (X - k * .4, top)], fill=tuple(int(c * (.55 + .45 * (1 - s)) + 40 * (1 - s)) for c in (46, 36, 36)))
            for j in range(9):
                yy = foot - (foot - top) * (.35 + .07 * j); b = (90 - 5 * j) * s; [d.line((X, yy, X + q * b * .5, yy - b * .8, X + q * b * .62, yy - b * 1.5), fill=(58, 44, 44), width=max(1, int(6 * s))) for q in (-1, 1)]
    return im


def painting(stage=0):
    """0: the empty road. 1, 2, 3: a dark coat and a hat on it, each time some steps nearer (no face: only paint). 4: the road is empty again and the paint is wet where it stood."""
    def mk():
        im = _avenue(); d = ImageDraw.Draw(im); box = None
        if stage in (1, 2, 3):
            x, foot, H = {1: (404, 600, 62), 2: (408, 700, 186), 3: (404, 930, 520)}[stage]; k = H / 100; c = (24, 20, 26); P = [(-11, 0), (-13, -20), (-14, -40), (-16, -26), (-20, -30), (-19, -50), (-17, -68), (-13, -76), (-5, -80), (5, -80), (13, -76), (17, -68), (19, -50), (20, -30), (16, -26), (14, -40), (13, -20), (11, 0)]; d.polygon([(x + a * k, foot + b * k) for a, b in P], fill=c); d.ellipse((x - 6.2 * k, foot - 94 * k, x + 6.2 * k, foot - 77 * k), fill=(34, 28, 32)); d.ellipse((x - 13 * k, foot - 92.5 * k, x + 13 * k, foot - 87.5 * k), fill=c); d.polygon([(x - 7.4 * k, foot - 90 * k), (x - 6.6 * k, foot - 100 * k), (x + 6.6 * k, foot - 100 * k), (x + 7.4 * k, foot - 90 * k)], fill=c); d.polygon([(x - 11 * k, foot), (x + 11 * k, foot), (x + 40 * k, foot + 15 * k), (x + 18 * k, foot + 15 * k)], fill=(74, 58, 50)); d.line((x - 1 * k, foot - 74 * k, x - 2 * k, foot - 4 * k), fill=(48, 40, 46), width=max(1, int(1.4 * k))); box = ((x - 26 * k, foot - 110 * k, x + 26 * k, foot + 10 * k), {1: 160, 2: 700, 3: 2600}[stage])
        if stage == 4:
            r = np.random.default_rng(6)
            for i in range(26):                                    # dark paint that ran down
                X = r.uniform(330, 480); Y = r.uniform(830, 940); L = r.uniform(30, 150); d.line((X, Y, X + r.normal(0, 2), Y + L), fill=(30, 25, 30), width=int(r.uniform(3, 9)))
        return _oil(im, 7, keep=box and (tuple(max(0, min(v, m)) for v, m in zip(box[0], (PW, PH, PW, PH))), box[1], {1: 3, 2: 6, 3: 9}[stage]))
    return still(("painting", stage), mk)


# ------------------------------------------------------------------ over the finished picture
_K = {}


def _get(k, fn):
    if k not in _K:
        _K[k] = fn()
    return _K[k]


def _noise(t, seed, hz):
    from script import noise
    return noise(t, seed, hz)


def torch(dark=.90, r=.27, at=(.5, .52), sway=.05, seed=1, tint=(1, 3, 6), on=None):
    """The hand lamp of the one who films: the whole picture darkens except a soft round place that wanders. on = function of t (0..1: how much the dark is there)."""
    W, H = 2880, 1620
    def mk():                                                      # noqa: E306
        w, h = W // 6, H // 6; y, x = np.mgrid[0:h, 0:w]; q = np.hypot((x - w / 2) * 6, (y - h / 2) * 6) / 1080; ring = np.clip((q - r * .55) / (r * 1.35), 0, 1); a = dark * ring * ring * (3 - 2 * ring) ; a *= 1 - .06 * np.exp(-((q - r * .92) / .03) ** 2); im = np.zeros((h, w, 4), "u1"); im[..., :3] = tint; im[..., 3] = (a * 255).clip(0, 255); return Image.fromarray(im).resize((W, H), Image.BICUBIC)

    def f(E, t, d):
        a = at(t) if callable(at) else at; k = ("k01torch", dark, r, tint); x = (a[0] + sway * _noise(t, seed, .55) + sway * .25 * _noise(t, seed + 3, 1.7)) * E.w; y = (a[1] + sway * .8 * _noise(t, seed + 7, .6)) * E.h; E.text(k, _get(k, mk), int(x - W / 2), int(y - H / 2), 1.0 if on is None else on(t))
    return f


def _white(text, size, fnt="latin", col=(236, 240, 236), sh=140):
    f = font(fnt, size); d0 = ImageDraw.Draw(Image.new("L", (4, 4))); k = dict(direction="rtl", language="ar") if any("\u0600" <= c <= "\u06ff" for c in text) else {}; b = d0.textbbox((0, 0), text, font=f, **k); im = Image.new("RGBA", (b[2] - b[0] + 24, b[3] - b[1] + 24), (0, 0, 0, 0)); d = ImageDraw.Draw(im); d.text((14 - b[0], 14 - b[1]), text, font=f, fill=(0, 0, 0, sh), **k); d.text((11 - b[0], 11 - b[1]), text, font=f, fill=(*col, 235), **k); return im


def bodycam(start=0.0, glitch=(), lost=None, label=None):
    """The picture of a camera worn on the chest: round lens border, corner marks, a running time (from the start of the recording); glitch = [(from, to)]: torn lines; lost = second at which the signal ends."""
    def border():
        w, h = 480, 270; y, x = np.mgrid[0:h, 0:w]; q = np.hypot((x - w / 2) / (w * .60), (y - h / 2) / (h * .70)); a = np.clip((q - .80) / .24, 0, 1) ** 1.6; im = np.zeros((h, w, 4), "u1"); im[..., 3] = (a * 250).clip(0, 250); im = Image.fromarray(im).resize((1920, 1080), Image.BICUBIC); d = ImageDraw.Draw(im)
        for sx, sy in ((0, 0), (1, 0), (0, 1), (1, 1)):
            x, y = 150 + sx * 1620, 110 + sy * 860; a, b = (-1 if sx else 1), (-1 if sy else 1); d.line([(x, y + b * 60), (x, y), (x + a * 60, y)], fill=(230, 236, 232, 150), width=3)
        return im

    def bars(k):
        r = np.random.default_rng(k); im = Image.new("RGBA", (960, 540), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
        for _ in range(int(r.integers(6, 15))):
            y = int(r.integers(0, 530)); h = int(r.integers(2, 26)); x = int(r.integers(-200, 700)); c = [(210, 230, 230), (20, 26, 30), (60, 200, 190), (200, 60, 90)][int(r.integers(0, 4))]; d.rectangle((x, y, x + int(r.integers(200, 1100)), y + h), fill=(*c, int(r.integers(60, 190))))
        return im.resize((1920, 1080), Image.NEAREST)

    def f(E, t, d):
        if lost is not None and t >= lost:
            k = ("k01lost", int(t * 10) % 5); E.text(k, _get(k, lambda: Image.fromarray(np.dstack([np.random.default_rng(k[1]).integers(0, 46, (270, 480))] * 3 + [np.full((270, 480), 255)]).astype("u1")).resize((1920, 1080), Image.NEAREST)), 0, 0, 1.0); m = _get("k01sig", lambda: _white("انقطعت الإشارة", 66, "key")); E.text("k01sig", m, (E.w - m.width) // 2, (E.h - m.height) // 2, 1.0 if (t - lost) % 1 < .7 else .25)
        else:
            E.text("k01border", _get("k01border", border), 0, 0, 1.0)
            for a, b in glitch:
                if a <= t < b:
                    k = ("k01bars", int((t - a) * 14) % 8 + int(a * 10) % 7); E.text(k, _get(k, lambda: bars(k[1])), 0, 0, 1.0)
        s = int(start + t); tx = f"REC  {s // 3600:02d}:{s // 60 % 60:02d}:{s % 60:02d}"; k = ("k01time", tx); im = _get(k, lambda: _white(tx, 34)); E.text(k, im, 190, 128, 1.0)
        if t % 1 < .55:
            E.text("k01dot", _get("k01dot", lambda: _dot((226, 44, 36))), 156, 142, 1.0)
        if label:
            k = ("k01lab", label); im = _get(k, lambda: _white(label, 38, "key")); E.text(k, im, 1740 - im.width, 122, 1.0)
    return f


def _dot(c):
    im = Image.new("RGBA", (96, 96), (0, 0, 0, 0)); ImageDraw.Draw(im).ellipse((4, 4, 92, 92), fill=(*c, 255)); return im.resize((24, 24), Image.LANCZOS)


def watchcam(start=0.0, name="CAM 3"):
    """A watch camera under the ceiling: lines, a green breath, a running time."""
    def mk():
        a = np.zeros((1080, 1920, 4), "u1"); a[::3, :, 3] = 64; y, x = np.mgrid[0:1080, 0:1920]; q = np.hypot((x - 960) / 1100, (y - 540) / 640); a[..., 3] = np.maximum(a[..., 3], (np.clip(q - .62, 0, 1) * 330).clip(0, 225)); a[..., 1] = 14; return Image.fromarray(a)

    def f(E, t, d):
        E.text("k01watch", _get("k01watch", mk), 0, 0, 1.0); y = int((t * 210) % 1300) - 200; E.text("k01roll", _get("k01roll", lambda: Image.fromarray(np.dstack([np.full((150, 1920), v) for v in (170, 220, 190)] + [np.repeat((np.sin(np.linspace(0, np.pi, 150)) * 20)[:, None], 1920, 1)]).astype("u1"))), 0, y, 1.0); s = int(start + t); tx = f"{name}   {s // 3600:02d}:{s // 60 % 60:02d}:{s % 60:02d}"; k = ("k01wt", tx); E.text(k, _get(k, lambda: _white(tx, 34, col=(206, 236, 214))), 90, 940, 1.0)
    return f


def old_film(bars=True, seed=1, strength=1.0):
    """A small old film: a picture of 4:3 with round corners, dust and scratches that jump twelve times a second."""
    def frame():
        m = Image.new("L", (1920, 1080), 255); x0 = 228 if bars else 0; ImageDraw.Draw(m).rounded_rectangle((x0, 14, 1919 - x0, 1065), 54, fill=0); m = m.filter(ImageFilter.GaussianBlur(7)); im = Image.new("RGBA", (1920, 1080), (3, 3, 3, 0)); im.putalpha(m); return im

    def dust(k):
        r = np.random.default_rng(100 + seed * 31 + k); im = Image.new("RGBA", (1920, 1080), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
        for _ in range(int(r.integers(5, 14))):
            x, y, q = r.uniform(240, 1680), r.uniform(20, 1060), r.uniform(1, 4.5); c = (236, 230, 214, 150) if r.random() < .6 else (10, 10, 10, 170); d.ellipse((x - q, y - q, x + q * r.uniform(.6, 2.4), y + q), fill=c)
        for _ in range(int(r.integers(0, 3))):
            x = r.uniform(260, 1660); d.line((x, r.uniform(-10, 500), x + r.normal(0, 3), r.uniform(600, 1090)), fill=(232, 228, 214, int(r.uniform(28, 80))), width=1)
        if r.random() < .3:
            x, y = r.uniform(300, 1600), r.uniform(100, 900); d.line([(x + 14 * i, y + 26 * math.sin(i * .5 + x)) for i in range(10)], fill=(20, 18, 16, 170), width=2, joint="curve")
        return im

    def f(E, t, d):
        k = ("k01dust", seed, int(t * 12) % 9); E.text(k, _get(k, lambda: dust(k[2])), 0, 0, strength); E.text(("k01film", bars), _get(("k01film", bars), frame), 0, 0, 1.0)
    return f


def veil(col=(236, 240, 242), a=.55, inner=.52):
    """Too much light at the borders (a) or, with a dark colour, a soft night round the picture."""
    def mk():
        w, h = 480, 270; y, x = np.mgrid[0:h, 0:w]; q = np.hypot((x - w / 2) / (w * .62), (y - h / 2) / (h * .66)); im = np.zeros((h, w, 4), "u1"); im[..., :3] = col; im[..., 3] = (np.clip((q - inner) / (1.12 - inner), 0, 1) ** 1.5 * a * 255).clip(0, 255); return Image.fromarray(im).resize((1920, 1080), Image.BICUBIC)
    return lambda E, t, d: E.text(("k01veil", col, a, inner), _get(("k01veil", col, a, inner), mk), 0, 0, 1.0)


def weave(a=.16):
    """The threads of a painter's canvas laid over the whole picture."""
    def mk():
        y, x = np.mgrid[0:1080, 0:1920]; r = np.random.default_rng(2); u = np.sin(x * 2 * np.pi / 5 + r.normal(0, .5, (1080, 1))) * (np.sin(y * np.pi / 5) > 0) + np.sin(y * 2 * np.pi / 5 + r.normal(0, .5, (1, 1920))) * (np.sin(x * np.pi / 5) > 0); im = np.zeros((1080, 1920, 4), "u1"); im[..., :3] = np.where(u > 0, 255, 0)[..., None] * np.array([1, .93, .8]); im[..., 3] = (np.abs(u) * a * 120).clip(0, 255); return Image.fromarray(im)
    return lambda E, t, d: E.text(("k01weave", a), _get(("k01weave", a), mk), 0, 0, 1.0)


def fade_black(a, b):
    """The picture goes to black from a to b (seconds of the shot) and stays so."""
    return lambda E, t, d: t > a and E.text("k01black", _get("k01black", lambda: Image.new("RGBA", (64, 36), (2, 3, 5, 255)).resize((1920, 1080))), 0, 0, min((t - a) / max(b - a, .01), 1.0))


def shadow_curtain(cross=None, stand=None, col=(214, 168, 104)):
    """A drawn net curtain with the light of the street behind it; the shadow of a man in a hood goes past (cross = (from, to) seconds) or stands there (stand = second from which it grows sharp)."""
    @functools.lru_cache(None)
    def cloth():
        w, h = 560, 560; y, x = np.mgrid[0:h, 0:w]; f = .80 + .13 * np.sin(x / 13. + 1.3 * np.sin(y / 170.)) + .07 * np.sin(x / 5.1 + 2); g = np.exp(-(((x - 300) / 330.) ** 2 + ((y - 210) / 330.) ** 2)); a = (f * (.42 + .62 * g))[..., None] * np.array(col); bars = np.ones((h, w)); bars[:, 268:292] = .55; bars[:24] = .55; bars[-24:] = .55; bars[:, :20] = .55; bars[:, -20:] = .55; m = Image.fromarray((bars * 255).astype("u1")).filter(ImageFilter.GaussianBlur(5)); return a * (np.asarray(m) / 255.)[..., None]

    def f(t):
        k = int(t * 24)
        if cross:
            u = (t - cross[0]) / (cross[1] - cross[0]); x, s, b = -160 + 880 * u, 1.0, 9
        else:
            u = min(max((t - (stand or 0)) / 1.4, 0), 1); x, s, b = 330, 1.0 + .04 * u, 22 - 13 * u
        on = (0 <= u <= 1) if cross else t >= (stand if stand is not None else 1e9)
        def mk():                                                  # noqa: E306
            a = cloth()
            if on:
                m = Image.new("L", (560, 560)); d = ImageDraw.Draw(m); bob = 5 * math.sin(t * 7) if cross else 0; y0 = 150 + bob; q = 200 * s; d.ellipse((x - .30 * q, y0 - .06 * q, x + .30 * q, y0 + .72 * q), fill=255); d.polygon([(x - .27 * q, y0 + .40 * q), (x + .27 * q, y0 + .40 * q), (x + .66 * q, y0 + .98 * q), (x + .74 * q, 575), (x - .74 * q, 575), (x - .66 * q, y0 + .98 * q)], fill=255); m = np.asarray(m.filter(ImageFilter.GaussianBlur(b))) / 255.; a = a * (1 - .90 * m * (1 if cross else min(1, .25 + .75 * u)))[..., None]
            return Image.fromarray(a.clip(0, 255).astype("u1"))
        return ("k01curtain", same((cross, stand, col)), k if on else -1), mk
    return f


if __name__ == "__main__":
    make()
