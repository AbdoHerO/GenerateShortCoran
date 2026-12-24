"""The animals of the story films as sprites: one simple, calm walk for each kind, in the light of a grey day (Nuh, Part 4: the pairs on the ramp).

  <bpy python> -I pipeline/plates3d/herd.py look <out> [kind:view[:phase] ...]        quick single pictures
  <bpy python> -I pipeline/plates3d/herd.py draft|build [kind ...]                    all drawings -> data/plates3d/[_lo/]herd/<kind>/<view>/NN.png, meta.json

Kinds: what lives in the land of the story, nothing rare: sheep, goats, cattle, camels, partridges; each a male and a female (m, f). No act of theirs is told:
they walk, nothing more. A view is the place of the lens of one shot, so the sprite is seen as the shot sees it ("up": from behind and the side, "by": beside
them, at the height of the boards). They walk on a slope (nuh_yard_ramp.py); their own soft shadow on the boards is in the picture. Drawn by herd3d.js.
Animal space: metres, x forward, y left, z up from the boards.
"""
import json
import math
import shutil
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import numpy as np  # noqa: E402

import lib3d  # noqa: E402
import people as P  # noqa: E402
from lib3d import attr, bpy, fbm, nodes, srgb  # noqa: E402
from people import V, limb, loft, mesh_ob, pipe, sm, union, unit  # noqa: E402

ROOT = P.ROOT
SLOPE = 19.1                                                                    # degrees, nuh_yard_ramp.py
N = 16                                                                          # drawings of one full step (24 in the close view `by`)
# yaw: 0 = it walks away from the lens, 90 = to the right; dist, eye: how far the lens is and how high above the place where it walks; ppm: pixels of a metre
# down: a standing animal, its neck bent down by so many degrees (it grazes; Part 7), n drawings of a slow loop; sun: where the light goes (right, away, up), power
VIEWS = {"up": dict(yaw=37, dist=14.0, eye=-1.9, ppm=230), "by": dict(yaw=90, dist=3.5, eye=.38, ppm=430)}
_far = dict(dist=45.0, eye=2.6, ppm=120, slope=0, sun=(.55, .50, -.46), power=5.2, n=12)
VIEWS |= {"graze": dict(yaw=76, down=1, **_far), "grazel": dict(yaw=-68, down=1, **_far), "stand": dict(yaw=118, down=0, **_far)}
SHOWN = dict(camel_m=("up",), camel_f=("up", "stand"), cattle_m=("up", "graze"), cattle_f=("up", "by", "grazel"), sheep_f=("up", "by", "graze", "grazel"), sheep_m=("up", "by", "stand"), goat_f=("up", "by", "graze"))      # only what the films show; the others: up, by
GRAZE = dict(sheep=74, goat=78, cattle=66, camel=60)


# ------------------------------------------------------------------ the kinds
# body: rings along the back (x, height of the middle, half width, half height). neck: (points, radii) or, for a deep neck, (points, half heights, half widths).
# head: from the poll to the nose. face: its true outline from the side, (along the head, top, bottom, half width), all in lengths of the head. legs: rest joints (x, y, z)
FACES = dict(                                                                   # a deep cheek, a soft bend of the nose line, a short deep muzzle; cattle: a flat front and a square, broad muzzle
    sheep=[(-.10, .10, -.04, .10), (0, .170, -.13, .165), (.14, .215, -.245, .215), (.28, .225, -.300, .235), (.42, .226, -.285, .200), (.56, .218, -.245, .160), (.70, .196, -.212, .138), (.82, .164, -.205, .132), (.91, .128, -.198, .124), (.97, .080, -.165, .104), (1.0, .030, -.125, .07)],
    cattle=[(-.08, .10, -.04, .10), (0, .165, -.12, .165), (.13, .195, -.255, .210), (.27, .195, -.325, .228), (.42, .182, -.305, .190), (.56, .172, -.250, .152), (.70, .168, -.222, .142), (.82, .170, -.226, .160), (.92, .152, -.222, .170), (.985, .105, -.185, .150), (1.02, .04, -.12, .10)])
rows = lambda *q: [(x, (a + b) / 2, w, (a - b) / 2) for x, a, b, w in q]           # a body from its lines: x, back, belly, half width


def quad(w, hind, fore, r, st, lift=.070, pace=False, T=1.3, flex=44, thin=.14):
    """hind: hip, stifle, hock, fetlock, toe; fore: shoulder, elbow, knee, fetlock, toe. r: radii at these joints. st: stride (m), T: its time (s). flex: how far the knee bends (degrees); thin: how slim the cannon is."""
    return dict(w=w, hind=hind, fore=fore, r=r, stride=st, lift=lift, ph=(0, .10, .50, .60) if pace else (0, .25, .50, .75), T=T, flex=flex, thin=thin)


SHEEP = dict(
    quad(.74, [(-.30, .10, .54), (-.21, .115, .40), (-.375, .10, .245), (-.345, .10, .075), (-.315, .10, .012)], [(.285, .080, .50), (.21, .095, .39), (.225, .10, .215), (.225, .10, .072), (.255, .10, .012)], ((.12, .085, .029, .0195, .024), (.080, .054, .027, .0195, .024)), .62, lift=.050, flex=18, T=1.12),
    body=[(-.47, .57, .05, .06), (-.44, .57, .13, .14), (-.34, .56, .19, .19), (-.15, .54, .222, .212), (.05, .53, .222, .212), (.22, .54, .20, .205), (.33, .56, .165, .18), (.41, .58, .10, .12), (.45, .59, .03, .04)],
    neck=([(.24, .60), (.36, .68), (.450, .765)], (.155, .125, .080)), head=((.474, .812), (.700, .655)), hr=(.076, .068, .048, .038), look="sheep", ear=(.112, .062, -.88, .30), tail=("fat", (-.485, .47), .105, .15),
    wool=.020, coat=("#d8c8a8", "#b39c78"), face="#5a3a26", legc="#8a6a4c", hoof="#2e241d")
GOAT = dict(
    quad(.76, [(-.31, .085, .57), (-.22, .10, .42), (-.385, .085, .265), (-.355, .085, .078), (-.325, .085, .012)], [(.275, .066, .53), (.20, .080, .41), (.215, .085, .230), (.215, .085, .075), (.245, .085, .012)], ((.095, .070, .029, .021, .025), (.066, .048, .028, .021, .025)), .66, T=1.08),
    body=[(-.46, .62, .04, .05), (-.43, .61, .10, .12), (-.33, .59, .142, .165), (-.15, .565, .168, .185), (.05, .555, .166, .188), (.22, .57, .148, .180), (.33, .59, .115, .150), (.40, .61, .07, .09), (.43, .62, .02, .03)],
    neck=([(.27, .64), (.38, .78), (.455, .90)], (.115, .085, .062)), head=((.445, .935), (.67, .815)), hr=(.062, .056, .038, .030), ear=(.150, .036, -.95), tail=("up", (-.45, .68), .030, .13),
    wool=.007, coat=("#33261e", "#1f1713"), face="#2a1e18", legc="#2b2019", hoof="#211a16")
CATTLE = dict(
    quad(1.32, [(-.57, .165, 1.02), (-.40, .20, .75), (-.690, .155, .500), (-.625, .155, .145), (-.575, .155, .024)], [(.50, .13, .92), (.39, .160, .70), (.415, .150, .405), (.415, .150, .140), (.47, .150, .024)], ((.20, .140, .063, .044, .052), (.150, .108, .060, .043, .052)), 1.12, lift=.050, flex=18, thin=.24, T=1.55),
    body=rows((-.845, 1.21, 1.02, .04), (-.80, 1.262, .90, .13), (-.70, 1.298, .80, .205), (-.52, 1.312, .735, .268), (-.30, 1.300, .660, .292), (-.05, 1.292, .590, .335), (.20, 1.294, .560, .332), (.42, 1.318, .560, .285), (.58, 1.322, .590, .232), (.70, 1.285, .650, .168), (.785, 1.20, .74, .09), (.815, 1.10, .85, .03)),
    neck=([(.46, 1.02), (.70, 1.115), (.88, 1.200), (1.050, 1.275)], (.32, .250, .170, .100), (.21, .160, .118, .088)), head=((1.085, 1.345), (1.462, .985)), hr=(.125, .115, .090, .082), look="cattle", ear=(.200, .125, -.46, .42), tail=("tuft", (-.80, 1.245), .030, .90),
    lap=[(1.095, 1.135, .035), (.95, .975, .080), (.82, .800, .115), (.715, .670, .120), (.60, .595, .090), (.47, .565, .045)],
    mass=[((-.615, .150, .960), (.205, .100, .290)), ((-.635, .160, .735), (.120, .072, .190)), ((.490, .150, .960), (.175, .085, .290))],
    wool=.003, coat=("#80583d", "#62422d"), face="#6d4931", legc="#6b4a34", hoof="#2b221c", light="#b89a78")
CAMEL = dict(
    quad(1.85, [(-.55, .15, 1.42), (-.40, .17, 1.08), (-.66, .145, .690), (-.60, .145, .170), (-.53, .145, .035)], [(.46, .11, 1.27), (.36, .14, 1.04), (.38, .145, .610), (.38, .145, .165), (.455, .145, .035)], ((.20, .130, .062, .045, .070), (.125, .088, .062, .045, .070)), 1.45, lift=.10, pace=True, T=1.90),
    body=[(-.78, 1.52, .05, .07), (-.73, 1.48, .15, .18), (-.56, 1.46, .225, .255), (-.25, 1.43, .295, .330), (.08, 1.39, .310, .365), (.34, 1.37, .270, .370), (.55, 1.38, .195, .315), (.69, 1.40, .11, .18), (.74, 1.41, .03, .05)],
    neck=([(.50, 1.46), (.78, 1.43), (1.04, 1.52), (1.24, 1.74), (1.36, 2.00)], (.250, .195, .158, .132, .116)), head=((1.325, 2.060), (1.80, 1.930)), hr=(.122, .112, .078, .078), ear=(.095, .040, .55), tail=("long", (-.77, 1.58), .028, .46),
    hump=(((-.10, 1.66), (.50, .215, .25)), ((-.12, 1.80), (.27, .145, .225))), wool=.012, coat=("#bd9562", "#94703f"), face="#ab8350", legc="#a98253", hoof="#6b5236")
PARTRIDGE = dict(
    w=.24, hind=[(-.005, .034, .128), (.026, .036, .104), (-.022, .034, .062), (.004, .034, .012), (.034, .034, .004)], fore=None, r=((.026, .018, .0065, .0055, .0050), None), stride=.20, lift=.030, ph=(0, None, .50, None), T=.62,
    body=[(-.170, .132, .010, .008), (-.140, .136, .034, .020), (-.095, .140, .056, .046), (-.03, .142, .072, .064), (.035, .150, .072, .066), (.085, .166, .054, .052), (.115, .180, .034, .036), (.13, .188, .012, .014)],
    neck=([(.080, .179), (.108, .219), (.122, .249)], (.042, .028, .023)), head=((.114, .258), (.158, .249)), hr=(.024, .022, .010, .005), ear=None, tail=None,
    wool=.0015, coat=("#a58c6e", "#7f7365"), face="#c9b28e", legc="#8f4c3b", hoof="#8f4c3b")
KINDS = {}
for _n, _b, _m, _f in (("sheep", SHEEP, dict(horn="ram", size=1.06), dict(size=.97, coat=("#d2bf9c", "#a98f69"))), ("goat", GOAT, dict(horn="long", beard=1, size=1.06), dict(horn="short", size=.96, coat=("#4a3324", "#2f2018"), face="#3a281d", legc="#3d2a1e")),
                       ("cattle", CATTLE, dict(horn="bull", size=1.05, hump=(((.50, 1.285), (.25, .11, .105)), ((.78, 1.29), (.20, .085, .10))), coat=("#4a3527", "#33241b"), face="#35261d", legc="#3a2a20", light="#a58c70"), dict(horn="cow", size=.98)), ("camel", CAMEL, dict(size=1.04), dict(size=.97, coat=("#c7a473", "#9f7c4c"))), ("partridge", PARTRIDGE, dict(size=1.05), dict(size=.95))):
    KINDS[_n + "_m"] = {**_b, **_m}; KINDS[_n + "_f"] = {**_b, **_f}
LEGS = [("hind", 1, 0), ("fore", 1, 1), ("hind", -1, 2), ("fore", -1, 3)]          # left hind, left fore, right hind, right fore: the order of a walk


# ------------------------------------------------------------------ the walk
def leg_pose(k, kind, side, ph, lean, bz):
    """The joints of one leg at the phase ph (0..1), in animal space, and the pitch of the hoof (degrees, toe down)."""
    J = [V(*q) * V(1, side, 1) for q in k[kind]]; S, B = k["stride"], .64; d = S * B; u = ph % 1.0
    L = [float(np.linalg.norm(b - a)) for a, b in zip(J, J[1:])]
    if u < B:
        x, z, fl = d * (.5 - u / B), 0.0, 0.0; tip = 26 * float(sm(.78, 1.0, u / B))
    else:
        q = (u - B) / (1 - B); e = q * q * (3 - 2 * q); x = d * (e - .5) + .10 * d * math.sin(math.pi * q) * (1 - q); z = k["lift"] * k["w"] * math.sin(math.pi * q) ** 1.2 * (1.25 - .5 * q); fl = math.sin(math.pi * min(1, q * 1.12)) ** 1.1; tip = 26 + (62 - 26) * math.sin(math.pi * min(1, q * 1.7) / 2) if q < .45 else 62 * (1 - float(sm(.45, .95, q))) - 8 * float(sm(.80, 1, q))
    foot = J[4] + V(x, 0, z); a = math.radians(tip); pas = J[3] - J[4]; pas = V(pas[0] * math.cos(a) - pas[2] * -math.sin(a) * 1.0, pas[1], pas[2] * math.cos(a) - pas[0] * math.sin(a)); f = foot + pas      # the toe is the last to leave
    top = J[0] + V(lean, 0, bz); up = J[2] - J[3]; r0 = math.atan2(up[0], up[2])
    if kind == "fore":
        e = J[1] + V(lean + .18 * x, 0, bz); th = math.atan2(e[0] - f[0], e[2] - f[2]) + math.radians(k.get("flex", 44)) * fl
        top = top + V(.05 * x, 0, 0)
    else:
        t0 = math.atan2(J[0][0] - J[3][0], J[0][2] - J[3][2]); th = r0 + .72 * (math.atan2(top[0] - f[0], top[2] - f[2]) - t0) + math.radians(30) * fl
    kn = f + L[2] * V(math.sin(th), 0, math.cos(th)); mid, end = limb(top, kn, L[0], L[1], V(-1, 0, -.1) if kind == "fore" else V(1, 0, .1))
    return [top, mid, end, f, foot]


def bones(k):
    """name -> (a, b, radius) at rest; the point a is where it turns."""
    q = {"body": (V(k["body"][1][0], 0, k["body"][1][1]), V(k["body"][-3][0], 0, k["body"][-3][1]), max(b[2] for b in k["body"]))}
    p, r = k["neck"][:2]; q["neck"] = (V(p[0][0], 0, p[0][1]), V(p[-1][0], 0, p[-1][1]), r[1]); a, b = k["head"]; q["head"] = (V(a[0], 0, a[1]), V(b[0], 0, b[1]), k["hr"][0])
    for kind, side, i in LEGS:
        if k[kind]:
            J, r = [V(*c) * V(1, side, 1) for c in k[kind]], k["r"][0 if kind == "hind" else 1]
            for j in range(4):
                q[f"{kind}{side}{j}"] = (J[j], J[j + 1], r[j + 1] if j == 0 else (r[j] + r[j + 1]) / 2)
    return q


def turn(d0, d1):
    """The turn in the x-z plane that brings the direction d0 to d1."""
    a = math.atan2(d1[0], d1[2]) - math.atan2(d0[0], d0[2]); c, s = math.cos(a), math.sin(a); return np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]])


def pitch(a):
    """Nose up by a degrees."""
    c, s = math.cos(math.radians(a)), math.sin(math.radians(a)); return np.array([[c, 0, -s], [0, 1, 0], [s, 0, c]])


def still(k, ph, down):
    """It stands on its four feet; the neck hangs down to the grass (down = degrees; 0: the head is up) and moves a little."""
    Q = bones(k); M = {"body": (pitch(0), Q["body"][0])}; nod = math.sin(2 * math.pi * ph) + .5 * math.sin(4 * math.pi * ph + 1); a = -down + (3.2 if down else 1.6) * nod; at = Q["neck"][0]; Rn = pitch(a); M["neck"] = (Rn, at); M["head"] = (pitch((-34 if down else -4) + (5.0 if down else 2.0) * math.sin(4 * math.pi * ph)), Rn @ (Q["head"][0] - Q["neck"][0]) + at)
    for (kind, side, i), u in zip(LEGS, (.27, .36, .40, .29)):
        J = leg_pose(k, kind, side, u, 0, 0)
        for j in range(4):
            n = f"{kind}{side}{j}"; a, b, _ = Q[n]; M[n] = (turn(b - a, J[j + 1] - J[j]), J[j])
    return M


def pose(k, ph):
    """name -> (R, t): where every bone is at the phase ph of the step."""
    Q = bones(k); w = k["w"]; lean = .10 * w; bz = -.012 * w + .010 * w * math.cos(4 * math.pi * (ph + .06)); M = {"body": (pitch(-2.2 + .8 * math.sin(4 * math.pi * ph)), Q["body"][0] + V(lean, 0, bz))}
    R, t = M["body"]; nod = 2.6 * math.sin(4 * math.pi * ph + .9); at = R @ (Q["neck"][0] - Q["body"][0]) + t; Rn = pitch(-7 + nod); M["neck"] = (Rn, at); M["head"] = (pitch(-9 + .4 * nod), Rn @ (Q["head"][0] - Q["neck"][0]) + at)
    for kind, side, i in LEGS:
        if k[kind]:
            J = leg_pose(k, kind, side, ph + k["ph"][i], lean, bz)
            for j in range(4):
                n = f"{kind}{side}{j}"; a, b, _ = Q[n]; M[n] = (turn(b - a, J[j + 1] - J[j]), J[j])
    return M


# ------------------------------------------------------------------ the shapes
def ball(c, r, n=18):
    a = np.linspace(.04, math.pi - .04, n); return loft([(c[0], c[1], c[2] - r[2] * math.cos(q)) for q in a], [r[0] * math.sin(q) for q in a], [r[1] * math.sin(q) for q in a], (1, 0, 0), (0, 1, 0), 24)


def ring_loft(b):
    b = np.array(b); u = np.linspace(0, len(b) - 1, 44); i = np.arange(len(b)); from_ = lambda c: np.interp(u, i, b[:, c]); k = np.ones(5) / 5; sf = lambda q: np.concatenate([[q[0]], np.convolve(np.pad(q, 2, "edge"), k, "valid")[1:-1], [q[-1]]])      # noqa: E731
    x, z, w, h = (sf(from_(c)) for c in range(4)); return loft(np.stack([x, 0 * x, z], -1), w, h, (0, 1, 0), (0, 0, 1), 36)


def head(k):
    a, b = (V(q[0], 0, q[1]) for q in k["head"]); d = unit(b - a); u = unit(np.cross(d, V(0, 1, 0))); u = u if u[2] > 0 else -u; L = float(np.linalg.norm(b - a)); r = k["hr"]
    t = np.linspace(-.12, 1.02, 16); H = np.interp(t, (-.12, .08, .30, .62, .92, 1.02), (.35 * r[0], r[0], r[1] * 1.05, r[2] * 1.02, r[3], .45 * r[3])); B = np.interp(t, (-.12, .08, .30, .62, .92, 1.02), (.30 * r[0], .74 * r[0], .74 * r[1], .72 * r[2], .84 * r[3], .40 * r[3]))
    return [loft([a + d * L * q - u * (.02 * L * math.sin(q * 3)) for q in t], B, H, (0, 1, 0), u, 24)], a, d, u, L


def face(k):
    """A head with its true outline (FACES), brows, eyes, nostrils and the line of the mouth."""
    a, b = (V(q[0], 0, q[1]) for q in k["head"]); d = unit(b - a); u = unit(np.cross(d, V(0, 1, 0))); u = u if u[2] > 0 else -u; L = float(np.linalg.norm(b - a)); F = np.array(FACES[k["look"]]); cow = k["look"] == "cattle"
    t = np.linspace(F[0, 0], F[-1, 0], 60); sf = lambda c: np.convolve(np.pad(np.interp(t, F[:, 0], F[:, c]), 3, "edge"), np.ones(7) / 7, "valid"); hi, lo, w = sf(1), sf(2), sf(3); th = np.linspace(0, 2 * np.pi, 32, endpoint=False)      # noqa: E731
    n = 2.35; sq = (np.abs(np.cos(th)) ** n + np.abs(np.sin(th)) ** n) ** (-1 / n); parts = [loft([a + d * L * q + u * L * (x + y) / 2 for q, x, y in zip(t, hi, lo)], L * w[:, None] * sq * (1 + .10 * np.sin(th)), L * ((hi - lo) / 2)[:, None] * sq, (0, 1, 0), u, 32)]; hard = []
    at = lambda q, h, s, out=1.0: a + d * L * q + u * L * h + V(0, s * out * L * float(np.interp(q, t, w)) * max(0, 1 - abs((h - np.interp(q, t, hi) / 2 - np.interp(q, t, lo) / 2) / ((np.interp(q, t, hi) - np.interp(q, t, lo)) / 2)) ** n) ** (1 / n), 0)      # noqa: E731    a place on the skin
    for s in (1, -1):
        e = at(.35, .050 if cow else .085, s, .97); parts.append(ball(e + u * .040 * L - V(0, s * .020 * L, 0), (.085 * L, .040 * L, .038 * L))); parts.append(ball(e - u * .055 * L - V(0, s * .030 * L, 0), (.080 * L, .040 * L, .030 * L)))
        hard.append((ball(e + V(0, s * .004 * L, 0), ((.040 if cow else .042) * L,) * 3, 14), "head", "#120c09"))
        no = at(.945, .040 if cow else -.010, s, .90); hard.append((ball(no, ((.034 if cow else .026) * L, .020 * L, (.030 if cow else .016) * L), 10), "head", "#17100d"))
        q = np.linspace(.64 + .08 * cow, .985, 14); h = -.075 - .030 * cow - (.045 if cow else .045) * np.clip((q - .64) / .3, 0, 1) - .018 * np.sin(np.pi * np.clip((q - .64) / .34, 0, 1)); h = np.maximum(h, np.interp(q, t, lo) + .20 * (np.interp(q, t, hi) - np.interp(q, t, lo))); hard.append((pipe([at(x, y, s, 1.004) for x, y in zip(q, h)], np.interp(q, (.64, .70, 1), (.003, .010, .011)) * L, 8), "head", "#1d1410"))
    return parts, a, d, u, L, hard


def shapes(k, ears):
    """The skin at rest, and hard parts (horns, eyes, hooves) with the bone that carries them."""
    parts = [ring_loft(k["body"])]; p, r, *wd = k["neck"]; q = np.linspace(0, 1, 14); i = np.linspace(0, 1, len(p)); parts.append(pipe([(np.interp(c, i, [a[0] for a in p]), 0, np.interp(c, i, [a[1] for a in p])) for c in q], [np.interp(c, i, r) for c in q], 24)) if not wd else None; hd, a, d, u, L, *hard = face(k) if k.get("look") else head(k); parts += hd; hard = hard[0] if hard else []
    if wd:                                                                                    # a neck deeper than it is wide
        P_ = np.array([(np.interp(c, i, [a_[0] for a_ in p]), 0, np.interp(c, i, [a_[1] for a_ in p])) for c in q]); T = unit(P_[-1] - P_[0]); parts.append(loft(P_, [np.interp(c, i, wd[0]) for c in q], [np.interp(c, i, r) for c in q], (0, 1, 0), unit(np.cross(T, V(0, 1, 0))), 32))
    if k.get("lap"):                                                                          # the loose skin under the throat
        l = np.array(k["lap"]); i = np.arange(len(l)); c = np.linspace(0, len(l) - 1, 26); C = np.stack([np.interp(c, i, l[:, 0]), 0 * c, np.interp(c, i, l[:, 1])], -1); T = np.gradient(C, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True); parts.append(loft(C, .024 + 0 * c, np.interp(c, i, l[:, 2]) * (1 + .06 * np.sin(c * 5)), (0, 1, 0), np.cross(T, V(0, 1, 0)), 20))
    if k.get("hump"):
        parts += [ball((x, 0, z), q) for (x, z), q in k["hump"]]
    if k["ear"]:
        le, we, an, bk = (*k["ear"], .20)[:4]
        for s in (1, -1):
            o = a + d * .10 * L + u * k["hr"][0] * (.42 if k.get("look") != "cattle" else .05) + V(0, s * k["hr"][0] * (.60 if k.get("look") != "cattle" else .72), 0); le = le * 1.30; e = unit(V(-bk, s * math.cos(an), math.sin(an))); ears.append((o, e * le, we)); n = unit(np.cross(e, V(1, 0, .2))); c = np.linspace(0, 1, 9); parts.append(loft([o + e * le * q for q in c], np.maximum(we * np.sin(np.pi * np.clip(.12 + .88 * c, 0, 1)) ** .7 * .55, .004), .010 + 0 * c, unit(np.cross(n, e)), n, 14))
            if not k.get("look"):
                hard.append((ball(a + d * .32 * L + u * k["hr"][0] * .30 + V(0, s * k["hr"][1] * .66, 0), (.0062 * (k["w"] / .74) ** .6 + .002,) * 3, 10), "head", "#120c09"))
    else:
        hard.append((pipe([a + d * L * .80, a + d * L * 1.22 - u * .004], (.0085, .0015), 10), "head", "#9c3b28"))
        for s in (1, -1):
            hard.append((ball(a + d * .22 * L + u * .004 + V(0, s * .0172, 0), (.0042,) * 3, 8), "head", "#17100c"))
    if k.get("beard"):
        parts.append(pipe([a + d * L * .74 - u * .03, a + d * L * .70 - u * .10, a + d * L * .62 - u * .16], (.020, .017, .005), 12))
    tl = k["tail"]
    if tl:
        (x, z), tw, h = tl[1:]
        if tl[0] == "tuft":
            pass
        elif tl[0] == "fat":
            parts.append(ball((x, 0, z), (.055, tw, h)))
        elif tl[0] == "up":
            parts.append(pipe([(x + .03, 0, z - .02), (x - .04, 0, z + .03), (x - .065, 0, z + h * .75)], (tw, tw * .8, .010), 14))
        else:
            parts.append(pipe([(x + .05, 0, z), (x - .03, 0, z - .03), (x - .07, 0, z - .25 * h), (x - .06, 0, z - .72 * h), (x - .045, 0, z - .86 * h), (x - .04, 0, z - h)], (tw * 1.2, tw, tw * .72, tw * .6, tw * 1.25, tw * .4), 14))
    for kind, side, _ in LEGS:
        if not k[kind]:
            continue
        J, r = np.array(k[kind]) * (1, side, 1), k["r"][0 if kind == "hind" else 1]; q = np.linspace(0, 3, 26); i = np.arange(4); c = np.stack([np.interp(q, i, J[:4, j]) for j in range(3)], -1); rr = np.interp(q, i, r[:4]) * (1 - .10 * np.sin(np.pi * np.clip(q - 1, 0, 1)) * (q < 2) - k.get("thin", .14) * np.sin(np.pi * np.clip(q - 2, 0, 1)))
        parts.append(pipe(c, rr, 18))
        for c, m in k.get("mass", ()) if kind == "hind" else ():
            parts.append(ball((c[0], c[1] * side, c[2]), m))
        if kind == "hind" and k["w"] > .4 and not k.get("mass"):
            parts.append(ball(J[0] * .66 + J[1] * .34 + V(-.015 * k["w"], -.045 * side * k["w"], 0), (.165 * k["w"], .070 * k["w"], .20 * k["w"])))
        if k["w"] > .4:                                                                          # a cloven hoof (the camel: a broad pad)
            f, t = J[3], J[4]; wd = r[4]
            parts.append(pipe([f, f * .45 + t * .55 + V(0, 0, .012 * k["w"])], (r[3], r[3] * 1.02), 14))
            for e in (-1, 1):
                b = t + V(0, e * wd * .46, 0); g = f * .40 + t * .60 + V(0, e * wd * .36, 0); hard.append((loft([g, g * .4 + b * .6, V(b[0] - .010, b[1], .004)], (wd * .70, wd * .92, wd * 1.02), (wd * .44, wd * .50, wd * .52), (1, 0, 0), (0, 1, 0), 14), f"{kind}{side}3", k["hoof"]))
        else:
            f, t = J[3], J[4]
            for e in (-.42, 0, .42):
                parts.append(pipe([f, f + V(.034 * math.cos(e), .034 * math.sin(e), -.008)], (.0046, .0028), 8))
    return parts, hard, (a, d, u, L)


def tuft(k):
    """The long tail: it hangs free behind the thighs and ends in long dark hair. Its own skin, so that no leg pulls it along."""
    (x, z), w, h = k["tail"][1:]; q = np.array([(.06, .012, 1.25), (-.035, -.012, 1.10), (-.075, -.12, .85), (-.082, -.33, .62), (-.078, -.58, .52), (-.074, -.68, .62), (-.070, -.76, 1.30), (-.066, -.86, 1.40), (-.062, -.95, .95), (-.060, -1.0, .30)]); i = np.linspace(0, len(q) - 1, 46); q = np.stack([np.convolve(np.pad(np.interp(i, np.arange(len(q)), c), 4, "edge"), np.ones(9) / 9, "valid") for c in q.T], -1); return union([pipe([(x + a, 0, z + b * h) for a, b, _ in q], q[:, 2] * w, 14)], .008, 3)


def horns(k, at):
    a, d, u, L = at; o, r = k.get("horn"), k["hr"][0]; q = np.linspace(0, 1, 26); out = []
    for s in (1, -1) if o else ():
        b = a + d * .02 * L + u * r * .72 + V(0, s * r * .36, 0); y = V(0, s, 0)
        if o == "ram":                                                                        # one turn beside the cheek
            t = 4.4 * q; R = .080 * (1 - .35 * q); c = b[None] + np.outer(R * np.sin(t) * -1.0, d) + np.outer(R * (1 - np.cos(t)) * -.9 + .045 * np.sin(np.pi * np.minimum(q * 2, 1)), u) + np.outer(.012 + .075 * q, y); w = .028 * (1 - .80 * q) * (1 + .045 * np.sin(q * 74))
        elif o in ("long", "short"):
            h = .20 if o == "long" else .11; c = b[None] + np.outer(h * .95 * np.sin(q * 1.75) * .72, u) + np.outer(-h * .95 * (1 - np.cos(q * 1.75)) * .80 - .10 * h * q, d) + np.outer(.34 * h * q ** 1.3, y); w = (.018 if o == "long" else .013) * (1 - .85 * q)
        else:
            h = .25 if o == "bull" else .205; c = b[None] - u * .02 + np.outer(h * .85 * np.sin(q * 1.45), y) + np.outer(h * .46 * q ** 2.0, V(0, 0, 1)) + np.outer(h * .14 * q ** 1.4, V(1, 0, 0)); w = (.042 if o == "bull" else .034) * (1 - .84 * q)
        out.append((pipe(c, np.maximum(w, .003), 14), "head", "#75654f" if o in ("bull", "cow") else "#5f5040"))
    return out


# ------------------------------------------------------------------ one animal in the light of the shot
class Beast:
    def __init__(self, name, lo=False):
        self.k = k = KINDS[name]; self.name = name; z = k["size"]; P.fresh(); sc = self.sc = bpy.context.scene; s = type("S", (), {})(); s.sc, s.A = sc, P.ASSETS
        lib3d.Set.light(s, hdr="overcast_soil_puresky", turn=150, sun=1.5, sun_col=(.92, .95, .96), sun_dir=(.55, .60, -.70), sky_tint=(.88, .95, 1.0), seen=.62, fill=1.0, exposure=.30); self.sun = bpy.data.objects["sun"]; self.sun.data.angle = math.radians(40)
        env = next(q for q in sc.world.node_tree.nodes if q.type == "TEX_ENVIRONMENT").image; env.scale(1024, 512)
        sc.render.engine = "CYCLES"; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 4; sc.render.film_transparent = True; sc.render.use_persistent_data = True
        cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); sc.collection.objects.link(cam); sc.camera = self.cam = cam
        self.ears = []; parts, hard, at = shapes(k, self.ears); v, f = union(parts, max(.0032, (.0068 if k.get("look") else .0125) * k["w"] / .74) * (1.35 if lo else 1), (14 if k["look"] == "cattle" else 7) if k.get("look") else 5); Q = self.Q = bones(k); self.B = list(Q); self.f = f
        W = []                                                                                 # each leg moves only its own side and end
        for b in self.B:
            a, c, r = Q[b]; d = c - a; u = np.clip((v - a) @ d / (d @ d), 0, 1); e = (np.linalg.norm(v - a - u[:, None] * d, axis=1) / r + .08) ** -4.2
            if b[:4] in ("hind", "fore"):
                sd = int(b[4:-1]); mid = .5 * (k["hind"][0][0] + (k["fore"][0][0] if k["fore"] else k["hind"][0][0] + .5)); e = e * (v[:, 1] * sd > -.004 * k["w"]) * ((v[:, 0] < mid) == (b[:4] == "hind"))
            W.append(e)
        W = np.stack(W, 1); W[:, 0] *= 1.6; bare = 0 * v[:, 0]
        if k.get("look"):
            a, d, u, L = at; t = (v - a) @ d / L; h_ = (v - a) @ u / L; bare = sm(.02, .13, t + .10 * np.sin(h_ * 30) * .25) * (np.abs(h_) < .55) * (t < 1.3)
            for o, e, we in self.ears if k["look"] == "sheep" else ():
                q = np.clip((v - o) @ e / (e @ e), .10, 1); bare = np.maximum(bare, np.linalg.norm(v - o - q[:, None] * e, axis=1) < .62 * we)
        self.W = W / W.sum(1, keepdims=True)
        n = v - np.stack([np.clip(v[:, 0], k["body"][1][0], k["body"][-2][0]), 0 * v[:, 1], np.interp(v[:, 0], [q[0] for q in k["body"]], [q[1] for q in k["body"]])], -1); n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-6)
        F = 1 / k["w"]; ns = lambda a, o: fbm(v[:, 0] * a * F + o + v[:, 1] * a * F * .7, v[:, 2] * a * F + o * 2 - v[:, 1] * a * F * .6, 4)      # noqa: E731
        onb = self.W[:, 0] + .55 * self.W[:, 1] + sum(.8 * self.W[:, i] for i, b in enumerate(self.B) if b.endswith("0")); fluff = np.clip(onb, 0, 1) ** 1.5 * (1 - bare); self.v = v + n * (k["wool"] * fluff * (2.0 * ns(9, 3) - .55) + .4 * k["wool"] * fluff * (ns(26, 7) - .5))[:, None]
        # colours: the coat, darker below and in patches; the face; the legs
        c = lambda h: np.array(srgb(h)[:3]); g = np.clip((ns(3.2, 11) - .34) / .32, 0, 1)[:, None]; col = c(k["coat"][0]) * (1 - .75 * g) + c(k["coat"][1]) * .75 * g; ix = {b: i for i, b in enumerate(self.B)}
        hw = np.clip((self.W[:, ix["head"]] - .45) / .30, 0, 1)[:, None]; hw = np.maximum(hw * (0 if k.get("look") == "sheep" else 1), bare[:, None]); lw = np.clip((sum(self.W[:, i] for b, i in ix.items() if b[-1] in "123" and b[:4] in ("hind", "fore")) - .35) / .4, 0, 1)[:, None]; col = col * (1 - hw) + c(k["face"]) * hw; col = col * (1 - lw) + c(k["legc"]) * lw; col = col * (.86 + .30 * ns(14, 5))[:, None]
        if k.get("look"):                                                                          # the muzzle: cattle a dark pad in a pale ring, sheep a little darker
            a, d, u, L = at; t = (v - a) @ d / L; h_ = (v - a) @ u / L; put = lambda q, h: col * (1 - (q * (hw[:, 0] > .3))[:, None]) + c(h) * (q * (hw[:, 0] > .3))[:, None]      # noqa: E731
            if k["look"] == "cattle":
                col = put(.50 * sm(.70, .90, t), k["light"]); col = put(.92 * sm(.885, .925, t + .30 * np.minimum(h_ + .06, 0)), "#241b17")
            else:
                col = put(.70 * sm(.90, .97, t), "#33231c"); col = put(.30 * sm(.45, .10, t) * sm(-.02, .12, h_), k["coat"][1])
        if name.startswith("partridge"):                                                          # bars on its side
            bar = np.clip(np.sin((v[:, 0] * 1.0 + v[:, 2] * .35) * 260) * 2.2, 0, 1) * np.clip((np.abs(v[:, 1]) - .036) / .015, 0, 1) * (np.abs(v[:, 2] - .139) < .040) * (np.abs(v[:, 0] - .005) < .07); col = col * (1 - .75 * bar[:, None]) + c("#33261d") * .75 * bar[:, None]
        o = mesh_ob("skin", self.v, f); q = o.data.attributes.new("col", "FLOAT_COLOR", "POINT"); q.data.foreach_set("color", np.concatenate([col, 0 * col[:, :1] + 1], 1).astype(np.float32).ravel()); P.rest_uv(o, v * (.74 / k["w"])); o.data.materials.append(self.coat(k)); self.o = o; self.hard = []; self.tail = None
        if k["tail"] and k["tail"][0] == "tuft":
            tv, tf = tuft(k); g = sm(.42, .58, (k["tail"][1][1] - tv[:, 2]) / k["tail"][3])[:, None]; tc = c(k["coat"][1]) * (1 - g) + c("#1f1611") * g; ob = mesh_ob("tail", tv, tf); q = ob.data.attributes.new("col", "FLOAT_COLOR", "POINT"); q.data.foreach_set("color", np.concatenate([tc, 0 * tc[:, :1] + 1], 1).astype(np.float32).ravel()); P.rest_uv(ob, tv * (.74 / k["w"])); ob.data.materials.append(o.data.materials[0]); self.tail = (ob, tv, V(k["tail"][1][0], 0, k["tail"][1][1]))
        for vf, b, h in hard + horns(k, at):
            ob = mesh_ob("hard", *vf); m = bpy.data.materials.new("hard"); bs = nodes(m)[0]["Principled BSDF"]; bs.inputs["Base Color"].default_value = srgb(h); bs.inputs["Roughness"].default_value = .55 if h != "#120c09" else .2; ob.data.materials.append(m); self.hard.append((ob, vf[0], b))
        self.lean(SLOPE); fl = mesh_ob("boards", self.floor(), [[0, 1, 2, 3]]); m = bpy.data.materials.new("boards"); bs = nodes(m)[0]["Principled BSDF"]; bs.inputs["Base Color"].default_value = srgb("#a8733f"); bs.inputs["Roughness"].default_value = 1; fl.data.materials.append(m); fl.is_shadow_catcher = True; self.boards = fl

    def lean(self, deg):
        al = math.radians(deg); self.S = self.k["size"] * np.array([[math.cos(al), 0, -math.sin(al)], [0, 1, 0], [math.sin(al), 0, math.cos(al)]])

    def floor(self, w=1.25):
        return (np.array([(-3.5, -w, 0), (3.5, -w, 0), (3.5, w, 0), (-3.5, w, 0)]) @ self.S.T) / self.k["size"]

    def coat(self, k):
        m = bpy.data.materials.new("coat"); N_, L = nodes(m); b = N_["Principled BSDF"]; b.inputs["Roughness"].default_value = .82; b.inputs["Specular IOR Level"].default_value = .22; b.inputs["Sheen Weight"].default_value = .16; b.inputs["Sheen Roughness"].default_value = .5
        a = N_.new("ShaderNodeAttribute"); a.attribute_name = "col"; r = attr(N_, "rest"); woolly = k["wool"] > .015; mp = N_.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (1, 1, 1) if woolly else (.35, 1, 1); q = N_.new("ShaderNodeAttribute"); q.attribute_name = "rest"; L.new(q.outputs["Vector"], mp.inputs[0]); _ = r
        n = N_.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = 46 if woolly else 90; n.inputs["Detail"].default_value = 5; n.inputs["Roughness"].default_value = .6; L.new(mp.outputs[0], n.inputs[0]); mr = N_.new("ShaderNodeMapRange"); L.new(n.outputs["Fac"], mr.inputs[0]); mr.inputs[1].default_value, mr.inputs[2].default_value, mr.inputs[3].default_value, mr.inputs[4].default_value = .32, .70, .62, 1.22
        s = N_.new("ShaderNodeVectorMath"); s.operation = "SCALE"; L.new(a.outputs["Color"], s.inputs[0]); L.new(mr.outputs[0], s.inputs["Scale"]); L.new(s.outputs[0], b.inputs["Base Color"]); bp = N_.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = .75 if woolly else .40; bp.inputs["Distance"].default_value = .014 if woolly else .005; L.new(n.outputs["Fac"], bp.inputs["Height"]); L.new(bp.outputs[0], b.inputs["Normal"]); return m

    def step(self, ph):
        q = VIEWS[self.vw]; M = pose(self.k, ph) if "down" not in q else still(self.k, ph, GRAZE[self.name.split("_")[0]] * q["down"]); o = np.zeros_like(self.v)
        for i, b in enumerate(self.B):
            R, t = M[b]; o += self.W[:, i:i + 1] * ((self.v - self.Q[b][0]) @ R.T + t)
        put = lambda ob, v: (ob.data.vertices.foreach_set("co", (v @ self.S.T).astype(np.float32).ravel()), ob.data.update())      # noqa: E731
        put(self.o, o); self.now = [o @ self.S.T]
        if self.tail:
            ob, v, e = self.tail; R, t = M["body"]; q = ((v - e) @ pitch(3.5 * math.sin(2 * math.pi * ph) + 1).T + e - self.Q["body"][0]) @ R.T + t; put(ob, q); self.now.append(q @ self.S.T)
        for ob, v, b in self.hard:
            R, t = M[b]; q = (v - self.Q[b][0]) @ R.T + t; put(ob, q); self.now.append(q @ self.S.T)

    def view(self, vw, res=1.0):
        q = VIEWS[vw]; self.vw = vw; self.lean(q.get("slope", SLOPE)); self.boards.data.vertices.foreach_set("co", self.floor(1.25 if "slope" not in q else 3.0).astype(np.float32).ravel()); self.boards.data.update(); self.sun.data.energy = q.get("power", 1.5); self.sun.data.angle = math.radians(3 if "sun" in q else 40); a = math.radians(90 - q["yaw"]); c = V(-math.sin(math.radians(90 - q["yaw"])), 0, 0) * 0; f = V(math.cos(math.radians(q["yaw"])), math.sin(math.radians(q["yaw"])), 0); _ = a, c      # the lens looks along f; yaw 0: along the way of the animal, 90: it walks to the right
        p = -f * q["dist"] + V(0, 0, q["eye"]); r = unit(np.cross(f, V(0, 0, 1))); u = np.cross(r, f); self.cv = (p, f, r, u); self.ppm = q["ppm"] * res; self.dist = q["dist"]
        from mathutils import Matrix, Vector
        self.cam.matrix_world = Matrix(np.vstack([np.c_[r, u, -f, p], [0, 0, 0, 1]]).tolist()); g = math.degrees(math.atan2(f[1], f[0])) - 90; sd = P.rot(g) @ V(*q.get("sun", (.55, .60, -.70))); self.sun.rotation_euler = Vector(sd).to_track_quat("-Z", "Y").to_euler(); mp = next(n for n in self.sc.world.node_tree.nodes if n.type == "MAPPING"); mp.inputs["Rotation"].default_value = (0, 0, math.radians(150) - math.radians(g))

    def px(self, v):
        p, f, r, u = self.cv; d = np.asarray(v, float) - p; z = d @ f; return (d @ r) * self.ppm * self.dist / z, -(d @ u) * self.ppm * self.dist / z

    def shoot(self, path, box, samples):
        """box: x0, y0, x1, y1 in pixels from the place where it walks."""
        W = 2 * int(max(abs(box[0]), abs(box[2])) + 2); H = 2 * int(max(abs(box[1]), abs(box[3])) + 2); sc = self.sc; r = sc.render; r.resolution_x, r.resolution_y, r.resolution_percentage = W, H, 100; c = self.cam.data; c.sensor_fit = "HORIZONTAL"; c.angle = 2 * math.atan(W / 2 / self.ppm / self.dist)
        p, f, rr, u = self.cv; y0 = float((-p) @ u) * self.ppm; c.shift_y = y0 / W                                                    # the lens looks level: the foot point is moved to the middle
        r.use_border = r.use_crop_to_border = True; r.border_min_x, r.border_max_x, r.border_min_y, r.border_max_y = (box[0] + W / 2) / W, (box[2] + W / 2) / W, 1 - (box[3] + H / 2) / H, 1 - (box[1] + H / 2) / H; sc.cycles.samples = samples; r.image_settings.file_format = "PNG"; r.image_settings.color_mode = "RGBA"; r.filepath = str(path); bpy.ops.render.render(write_still=True)

    def frame(self, phs):
        b = [9e9, 9e9, -9e9, -9e9]
        for ph in phs:
            self.step(ph)
            for v in self.now:
                x, y = self.px(v); y = y - float((-self.cv[0]) @ self.cv[3]) * -self.ppm * 1.0 if False else y; b = [min(b[0], x.min()), min(b[1], y.min()), max(b[2], x.max()), max(b[3], y.max())]
        o = self.px(np.zeros((1, 3))); m = .16 * self.ppm * min(1, self.k["w"]); return [math.floor(b[0] - o[0][0] - m), math.floor(b[1] - o[1][0] - 8), math.ceil(b[2] - o[0][0] + m), math.ceil(b[3] - o[1][0] + m * .8)]


def build(kinds, lo):
    out = ROOT / "data/plates3d" / ("_lo/herd" if lo else "herd")
    for name in kinds or KINDS:
        B = None
        for vw in SHOWN.get(name, ("up", "by")):
            d = out / name / vw
            if (d / "meta.json").exists() and not (lo and kinds):              # a draft of a named kind is always drawn again
                continue
            t0 = time.time(); B = B or Beast(name, lo); shutil.rmtree(d, ignore_errors=True); d.mkdir(parents=True); B.view(vw, .5 if lo else 1); n = VIEWS[vw].get("n") or (24 if vw == "by" else 12 if lo else N); box = B.frame([i / n for i in range(n)])
            for i in range(n):
                B.step(i / n); B.shoot(d / f"{i:02d}.png", box, 5 if lo else 10)
            z = B.k["size"]; (d / "meta.json").write_text(json.dumps({"kind": name, "view": vw, "n": n, "T": B.k["T"] * z ** .5 if "down" not in VIEWS[vw] else 5.0, "stride": round(B.k["stride"] * z, 4) if "down" not in VIEWS[vw] else 0, "ppm": B.ppm, "w": box[2] - box[0], "h": box[3] - box[1], "foot": [-box[0], -box[1]], "tall": round(B.k["w"] * z, 3)})); print(name, vw, n, "drawings", box[2] - box[0], "x", box[3] - box[1], round(time.time() - t0), "s", flush=True)


def look(out, jobs):
    out.mkdir(parents=True, exist_ok=True); was = None
    for j in jobs or [f"{k}:by" for k in KINDS]:
        name, vw, *ph = j.split(":"); ph = [float(q) for q in ph] or [.1]
        if was is None or was.name != name:
            was = Beast(name)
        was.view(vw, .8 if vw == "by" else 1.4 if vw == "up" else 2.6); box = was.frame(ph)
        for q in ph:
            t0 = time.time(); was.step(q); was.shoot(out / f"herd_{name}_{vw}_{q}.png", box, 12); print(name, vw, q, box, round(time.time() - t0, 1), "s", flush=True)


if __name__ == "__main__":                    # wait for our turn, then run the file as it is by then
    import runpy
    lib3d.gate("plate" if sys.argv[1] == "build" else "look", 2.5); runpy.run_path(__file__, run_name="herd_now")
elif __name__ == "herd_now":
    look(Path(sys.argv[2]), sys.argv[3:]) if sys.argv[1] == "look" else build(sys.argv[2:], sys.argv[1] == "draft")
