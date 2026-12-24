"""The men of Nuh's story: more sprites in the manner of people.py (which stays as it is; its rules hold here too).

  <bpy python> -I pipeline/plates3d/people_nuh.py look|pose|build ...     the same words as people.py -> data/plates3d/people/<man>/<action>/

New movements, each one from the verses or the tafsir of the story:
  ears    a man puts his fingertips into his ears, his elbows out, his head bent and turned away (71:7)
  cover   a man in a cloak draws its edge across his face and holds it there (71:7: "they covered themselves with their clothes")
  talk    a chief speaks: one open hand at the height of the belt, small and calm (11:27, 11:32)
  sit     a simple man sits on the ground, seen from behind only (11:29: the believers; soft in the picture, never countable)
  listen  the same two men seen from the front, no face; they breathe and slowly turn the head: the people of Ibrahim who listen to him (6:76-79)
"""
import hashlib
import sys
import math
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import numpy as np  # noqa: E402

import lib3d  # noqa: E402
import people as P  # noqa: E402
from people import HC, HX, J, STAND, V, breath, cloth, collider, fresh, mix, rigid, ripple, rot, skin, sm, step, unit  # noqa: E402

P_ = P.P_


# ------------------------------------------------------------------ the movements
def _ear(s):
    """Hand at the ear: the fingertip points into it from outside and a little below; s: 1 left, -1 right (in head space)."""
    f = unit(V(-.80 * s, .16, .58)); n = V(-.10 * s, -.95, -.05); return f, n, V(.100 * s, -.002, 1.592) - f * .158


def a_ears(t, w):
    """Both hands go up, the forefingers into the ears; the head bends and turns away; he stays like this."""
    u, h = float(sm(0, .62, t)), float(sm(.15, 1.0, t)); s = math.sin(2 * math.pi * t / 3.2)
    p = P_(**{**mix(STAND, {**STAND, "che": V(9, 7, 0), "spi": V(5, 4, 0), "hed": V(24, 15, 4), "shL": V(-.012, -.012, .030), "shR": V(.012, -.012, .030), "pel": V(.010, .015, -.018)}, h)}); p["hed"] = p["hed"] + V(1.6 * s * h, .8 * s * h, 0); p["che"] = p["che"] + V(0, -.8 * s * h, 0)
    M = P.solve(p); R, H = M["head"]
    for g, k in ((1, "L"), (-1, "R")):
        f, n, q = _ear(g); f, n, q = R @ f, R @ n, R @ (q - J["head"]) + H; b = STAND; arc = math.sin(math.pi * u)
        p["c" + k] = V(1 - u); p["H" + k] = b["H" + k] * (1 - u) + q * u + V(.10 * g, -.13, 0) * arc; p["F" + k] = unit(b["F" + k] * (1 - u) + f * u + V(0, -.5, 0) * arc); p["N" + k] = unit(b["N" + k] * (1 - u) + n * u)
        p["P" + k] = unit(b["P" + k]) * (1 - u) + V(.92 * g, -.22, -.42) * u
    return p


def edge_at(t):
    """How far the cloak has been drawn across the face: 0 its edge hangs beside the right cheek, 1 it lies over the left cheek."""
    return float(sm(.35, 1.10, t))


def _span(e):
    """The free opening of the cloak around the face, in degrees from the front: (left side: from, to), (right side: from, to)."""
    return (36, 74), (34 - 112 * e, 72 - 118 * e)


def a_cover(t, w):
    """The right hand holds the edge of the cloak at the breast, goes up with it and across the face, and stays before the chin."""
    e = edge_at(t); a = float(sm(0, .55, t)); h = float(sm(.2, 1.15, t)); s = math.sin(2 * math.pi * t / 3.6)
    p = P_(**mix(STAND, {**STAND, "che": V(8, 6, 0), "spi": V(4, 3, 0), "hed": V(16, 15, 3), "pel": V(.006, .012, -.014)}, h)); p["che"] = p["che"] + V(0, -.8 * s * h, 0); p["hed"] = p["hed"] + V(0, .6 * s * h, 0)
    M = P.solve(p); R, H = M["head"]; low = V(-.085, -.205, 1.235)                                        # the hand at rest, holding the edge at the breast
    (_, _), (r0, r1) = _span(e); ph = -math.radians((r0 + r1) / 2 + 4); q = HC + V(math.sin(ph) * (HX[0] + .035), -math.cos(ph) * (HX[1] + .035), 1.525 - HC[2]); q = R @ (q - J["head"]) + H
    p["HR"] = low * (1 - a) + (q + V(-.050, -.030, -.100)) * a + V(-.02, -.05, 0) * math.sin(math.pi * a); p["cR"] = V(0); p["PR"] = V(-.80, -.05, -.75); p["FR"] = unit(V(.55, -.12, .75) * a + V(.80, -.15, .45) * (1 - a)); p["NR"] = unit(V(.35, .90, -.10)); return p


def a_wait(t, w):
    """At rest; a man in a cloak holds its edge at the breast."""
    return breath(a_cover(-1.0, w), t) if w.get("cloak") else P.a_stand(t, w)


def a_talk(t, w):
    """He speaks: the right forearm comes up a little, the open palm turned up, and moves slowly with the words."""
    u = float(sm(0, .70, t)); c = .5 - .5 * math.cos(2 * math.pi * max(0, t - .70) / 2.6)
    A = dict(HR=V(-.265, -.305, 1.045), cR=V(.6), PR=V(-.55, .75, -.55), FR=V(-.10, -.98, .06), NR=V(.62, .10, .78), che=V(4, 2, -1), hed=V(-4, 1, -1), pel=V(-.004, -.004, -.007)); B = {**A, **dict(HR=V(-.330, -.285, 1.075), FR=V(-.34, -.92, .14), NR=V(.52, .22, .82), che=V(0, 3, -1.5), hed=V(3, 4, 1))}
    p = mix(P_(), mix(P_(**A), P_(**B), c), u); p["HR"] = p["HR"] + V(-.03, -.05, 0) * math.sin(math.pi * u); return breath(p, t, .6)


def a_point(t, w):
    """The right arm goes out and up to the side, the forefinger stretched, a little above the head; he looks along it and holds it."""
    u, h = float(sm(0, .75, t)), float(sm(.05, .80, t)); s = math.sin(2 * math.pi * max(0, t - .75) / 2.8); d = unit(V(-.74, -.50, .44)); sh = V(-.185, -.01, 1.395)
    A = dict(HR=sh + d * .535, cR=V(.7), PR=V(-.25, .55, -.80), FR=d, NR=unit(V(-.10, .55, .83)), che=V(-9, -2, -2), spi=V(-4, 0, 0), hed=V(-20, -7, 2), shR=V(-.012, -.010, .022), pel=V(.012, .004, -.008))
    p = mix(P_(), P_(**A), h); q = STAND["HR"] * (1 - u) + (A["HR"] + V(0, 0, .012 * s)) * u + V(-.05, -.16, 0) * math.sin(math.pi * u); p["HR"] = q; p["hed"] = p["hed"] + V(1.5 * s * h, 0, 0); return breath(p, t, .5)


def a_laugh(t, w):
    """He laughs with the body only: the head a little back, one hand at the belly, the shoulders go up and down; calm."""
    u = float(sm(0, .60, t)); x = max(0, t - .60); k = .5 - .5 * math.cos(2 * math.pi * x / .50); g = math.sin(math.pi * min(1, x / 1.25)) ** .7
    A = dict(HR=V(-.030, -.205 - .10 * (w["girth"] - 1), 1.075), cR=V(.9), PR=V(-.92, .10, -.45), FR=unit(V(.93, -.20, -.10)), NR=V(-.15, -.97, .10), che=V(3, -4, 0), spi=V(0, -3, 0), hed=V(6, -10, 2), pel=V(0, -.006, -.006))
    p = mix(P_(), P_(**A), u); up = V(0, -.004, .017 * k * g); p["shL"] = p["shL"] + up; p["shR"] = p["shR"] + up; p["che"] = p["che"] + V(0, 2.4 * k * g, 0); p["hed"] = p["hed"] + V(0, -1.8 * k * g, 0); p["HR"] = p["HR"] + V(-.03, -.07, 0) * math.sin(math.pi * u); return p


def a_sit(t, w):
    """On the ground, the legs crossed before him, the hands in his lap; only his breath and a small move of the head."""
    u = float(sm(-3.4, -1.6, t)); s = math.sin(2 * math.pi * t / 3.8)
    S = dict(pel=V(0, .02, -.775), pelR=V(0, 4, 0), spi=V(0, 9, 0), che=V(0, 6 - .9 * s, 0), hed=V(*w.get("look", (0, 0, 0))) * .8 + V(-5 + 12 * min(1, max(0, t / 1.9)), 4 + .8 * s, 0), HL=V(.17, -.30, .40), HR=V(-.17, -.30, .40), PL=V(.9, .35, .1), PR=V(-.9, .35, .1), FL=V(-.7, -.6, -.35), FR=V(.7, -.6, -.35), NL=V(-.3, 0, -.95), NR=V(.3, 0, -.95),
             AL=V(-.12, -.34, .10), AR=V(.12, -.30, .10), foL=V(58, 0, 0), foR=V(-58, 0, 0), shL=V(0, -.004, .004 * s), shR=V(0, -.004, .004 * s)); return mix(P_(), P_(**S), u)


def a_listen(t, w):
    """As a_sit, seen from the front (Ibrahim, Parts 1 and 2): he looks up a little at the one who speaks and slowly turns his head; he breathes. One man has
    both hands in his lap, the other (`knee`) sits a little more forward with his right hand on his knee."""
    q = min(1, max(0, t / 2.4)); s = math.sin(2 * math.pi * q); k = w.get("knee"); p = a_sit(-1.0, w); u = float(sm(-3.4, -1.6, t)); h = P.solve(p)["pelvis"][1]; look = V(*w.get("look", (0, 0, 0)))
    S = dict(che=V(0, (8 if k else 3) - 1.3 * s, 0), hed=look + V(-6 + 14 * q, -5 + .9 * s - 3 * q, 2 * q), shL=V(0, -.004, .005 * s), shR=V(0, -.004, .005 * s), cL=V(0), cR=V(0), HL=h + V(.055, -.265, .070), HR=h + V(-.060, -.242, .058), PL=V(.95, .20, -.15), PR=V(-.95, .20, -.15),
             FL=V(-.86, -.42, -.18), FR=V(.86, -.42, -.18), NL=V(-.10, -.30, -.95), NR=V(.10, -.30, -.95))
    if k:
        S.update(HR=h + V(-.300, -.200, .072), PR=V(-.70, .40, -.50), FR=unit(V(-.42, -.84, -.30)), NR=unit(V(-.05, -.32, -.94)), HL=h + V(.035, -.255, .062))
    return mix(a_sit(t, w), P_(**{**p, **S}), u)


# Only what the villagers and sailors of people.py do not have: 11 actions. The rest of the crowd are villagers in other cloth colours; a second
# man is the mirrored drawing of the first (yn_town.js: mirrored). Few drawings (people3d.js melts one into the next), and only as large as needed.
P.ACTIONS["stand"] = {**P.ACTIONS["stand"], "pose": a_wait}
P.ACTIONS.update({
    "ears": dict(pose=a_ears, lead=3.0, t=[1.0 * i / 10 for i in range(11)] + [1.4, 1.85, 2.3, 2.75], fps=10, loop=[10, 14], mode="pingpong", swing=1.7, yaw=-30),
    "cover": dict(pose=a_cover, lead=3.0, t=[1.2 * i / 13 for i in range(14)] + [1.65, 2.1, 2.55, 3.0], fps=13 / 1.2, loop=[13, 17], mode="pingpong", swing=1.8, yaw=-30),
    "talk": dict(pose=a_talk, lead=3.0, t=[.70 * i / 7 for i in range(7)] + P.swing(.70, 1.3, 6), fps=7 / .70, loop=[7, 13], mode="pingpong", swing=1.3, yaw=-30),
    "point": dict(pose=a_point, lead=3.0, t=[.80 * i / 8 for i in range(8)] + P.swing(.80, 1.4, 3), fps=8 / .80, loop=[8, 11], mode="pingpong", swing=1.4, yaw=-30),
    "laugh": dict(pose=a_laugh, lead=3.0, t=[.60 * i / 6 for i in range(6)] + P.swing(.60, 1.25, 14), fps=6 / .60, loop=[6, 20], mode="pingpong", swing=1.25, yaw=-30),
    "sit": dict(pose=a_sit, lead=4.0, t=[1.9 * i / 4 for i in range(5)], fps=2.1, loop=[0, 4], mode="pingpong", swing=2.6, yaw=-205),
    "listen": dict(pose=a_listen, lead=4.0, t=[.4 * i for i in range(7)], fps=2.5, loop=[0, 6], mode="pingpong", swing=2.9, yaw=-34),                          # Ibrahim, Parts 1 and 2: the same men seen from the front
})
MEN = {
    # Nuh's people: undyed and earth-dyed wool, shorter and plainer than the villagers
    "settler2": dict(does=("ears",), tall=.975, girth=1.10, skin="#93694f", seed=83, base="#6f5340", trim="#b99667", hem=.20, flare=.256, cuff=.078, sash=dict(col="#a5713f"), head=dict(wound="#b59a72", end=152, tail=.10)),
    # in a cloak: a wide cloth over the head and the shoulders under a wound turban, which stays in sight when the cloth is before the face: a man at
    # every moment; one hand holds the edge at the breast. Plain grey-brown wool, so that the cloth is not taken for long hair or a veil; no woven stripe: it would lie across his chest
    "cloak1": dict(does=("cover",), cloak=True, tall=1.03, girth=1.10, skin="#a67d64", seed=97, base="#7a4f36", trim="#c7a676", hem=.18, flare=.250, cuff=.072, sash=dict(col="#33251c"), turban=dict(wound="#54382a", end=150, tail=.0), head=dict(cloth="#94866a", side=.80, back=.98)),
    # the chiefs: long robes of finer cloth with broad woven borders, a coat, a fuller wound cloth
    "elder1": dict(does=("stand", "talk", "turn", "point"), tall=1.03, girth=1.13, skin="#a67d64", seed=101, base="#cbb48c", trim="#7a4230", trim_w=.045, hem=.085, flare=.275, cuff=.098, coat=dict(col="#6c382b", trim="#b88f54"), head=dict(wound="#dcc79e", end=-152, tail=.16)),
    "elder2": dict(does=("stand", "turn", "laugh"), tall=1.00, girth=1.17, skin="#93694f", seed=113, base="#a4572f", trim="#e2c68a", trim_w=.050, hem=.085, flare=.272, cuff=.100, sash=dict(col="#e0bd78"), head=dict(wound="#7a4a30", end=150, tail=.15)),
    # simple men who sit with their backs to us
    "seated1": dict(does=("sit", "listen"), tall=1.00, girth=1.05, skin="#a37a60", seed=131, base="#b39a74", trim="#8a7050", hem=.16, flare=.26, cuff=.074, look=(3, 0, 2), sash=dict(col="#5a3626"), head=dict(wound="#e2d3b2", end=160, tail=.10)),
    "seated2": dict(does=("sit", "listen"), tall=.97, girth=1.10, skin="#93694f", seed=139, base="#8a6a4a", trim="#6a4e36", hem=.16, flare=.26, cuff=.074, look=(-7, 4, -4), knee=True, sash=dict(col="#c9a769"), head=dict(cap="#d9c79c")),
    # the same man in a wound cloth, for Ibrahim's people (Parts 1 and 2), who wear no round cap; only his back
    "seated3": dict(does=("sit",), tall=.98, girth=1.08, skin="#93694f", seed=139, base="#8a6a4a", trim="#6a4e36", hem=.16, flare=.26, cuff=.074, look=(-7, 4, -4), sash=dict(col="#c9a769"), head=dict(wound="#a98d62", end=-162, tail=.13)),
}
P.MEN.update(MEN)


LEGS = [(V(.10, .0, .165), V(.345, -.185, .185), .125), (V(.345, -.185, .170), V(.03, -.350, .115), .100), (V(0, .04, .16), V(0, -.02, .16), .17), (V(0, -.10, .140), V(0, -.26, .125), .13)]
LEGS += [(a * V(-1, 1, 1), b * V(-1, 1, 1), k) for a, b, k in LEGS[:2]]                               # crossed legs: thigh, shin, the hips, and the cloth stretched between the thighs


def lap(x, y):
    """How high the cloth lies over the folded legs at this place of the ground."""
    q = np.stack([x, y], -1); H = 0
    for a, b, k in LEGS:
        d = (b - a)[:2]; u = np.clip(((q - a[:2]) @ d) / max(d @ d, 1e-9), 0, 1); H = H + ((a[2] + (b[2] - a[2]) * u) * np.exp(-(np.linalg.norm(q - a[:2] - u[..., None] * d, axis=-1) / k) ** 2.6)) ** 5
    return H ** .2


def on_lap(rs, w):
    """From the hips down the cloth of a sitting man lies over his crossed legs (lap) and ends on the ground all round in loose folds, so that nobody looks
    in under it. Each point keeps its bearing and its way down from the cut of the robe."""
    R = P.robe(w); v0 = R["v"]; z0 = v0[:, 2]; arm = np.maximum(P.on_arm(v0, 1), P.on_arm(v0, -1)) > .04; hip, hem = .93, w["hem"]; on = np.nonzero((z0 < hip) & ~arm)[0]; ring = np.nonzero((np.abs(z0 - hip) < .022) & ~arm)[0]; sd = w["seed"]
    a = np.arctan2(v0[on, 1], v0[on, 0]); s = np.clip((hip - z0[on]) / (hip - hem), 0, 1) ** .85; ar = np.arctan2(v0[ring, 1], v0[ring, 0]); near = lambda x, y, k: np.exp(-((np.angle(np.exp(1j * (x - y))) / k) ** 2)); rs = np.array(rs, float)
    front = sm(.45, -.35, np.sin(a)); knee = near(a, math.radians(-27), .42) + near(a, math.radians(-153), .42)
    hemr = (.300 + .165 * front + .075 * knee + .035 * near(a, 0, .5) + .035 * near(a, math.pi, .5)) * (1 + .035 * np.sin(5 * a + sd) + .026 * np.sin(8 * a + 2.3 * sd) + .014 * np.sin(15 * a + sd))                            # where the hem lies: never a clean circle
    fold = .0065 * np.sin(12 * a + sd + 2.6 * s) + .0075 * np.sin(21 * a + 2 * sd - 3 * s) + .0045 * np.sin(34 * a + 3 * sd + 2 * s)
    for r in rs:
        W = near(a[:, None], ar[None], .07); W /= np.maximum(W.sum(1, keepdims=True), 1e-9); top = W @ r[ring]; c = r[ring][:, :2].mean(0); q = top[:, :2] - c; r0 = np.linalg.norm(q, axis=1); d = q / np.maximum(r0, 1e-6)[:, None]; k = sm(0, .45, s)[:, None]; d = d * (1 - k) + np.stack([np.cos(a), np.sin(a)], -1) * k; d /= np.linalg.norm(d, axis=1, keepdims=True)      # the pleats of the belt end before the hem
        rr = r0 + (np.maximum(hemr, r0 + .03) - r0) * s + 1.1 * fold * sm(.30, .75, s); xy = c + d * rr[:, None]; k = sm(0, .22, s); h = lap(*(xy - c + V(0, .02)).T)
        z = top[:, 2] * (1 - k) + (h + fold * (.35 + .65 * sm(.02, .12, h))) * k * (1 - sm(.86, 1.0, s)); r[on, :2] = xy; r[on, 2] = np.maximum(z, .007 + .006 * (1 + np.sin(13 * a + sd)) * sm(.55, .9, s))
    return rs


def sleeves(rs, MS, w):
    """The sleeve of a lifted arm slips off it in the cloth and runs straight from the shoulder to the wrist: every ring of the sleeve goes back round the bent arm; it still hangs as far as its width lets it."""
    v0 = P.robe(w)["v"]; out = np.array(rs, float); ln = w.get("sleeve", .553); T = np.linspace(.04, ln, 40)
    for s, k in ((1, "L"), (-1, "R")):
        t = P.on_arm(v0, s); on = np.nonzero(t > .04)[0]; tt = t[on]; W = np.exp(-((tt[:, None] - T) / .014) ** 2); W /= np.maximum(W.sum(0), 1e-9)
        own = v0[on]; ax0 = J["uarm" + k] + tt[:, None] * (P.ARM * V(s, 1, 1)); half = W.T @ np.linalg.norm(own - ax0, axis=1)                    # the width of the sleeve as it is cut
        for r, M in zip(out, MS):
            A, B, C = (M[n + k][1] for n in ("uarm", "farm", "hand")); d = unit(C - B); x = np.concatenate([[0], [.275], [.525], [.60]]); line = np.stack([np.interp(np.linspace(0, .6, 121), x, q) for q in np.stack([A, B, C, C + d * .075]).T], -1)
            line = np.pad(line, ((8, 8), (0, 0)), mode="reflect", reflect_type="odd"); line = np.stack([np.convolve(line[:, i], np.hanning(11) / np.hanning(11).sum(), "same") for i in range(3)], -1)[8:-8]; at = lambda u: np.stack([np.interp(u, np.linspace(0, .6, 121), line[:, i]) for i in range(3)], -1)
            c = W.T @ r[on]; off = at(T) - c; far = np.linalg.norm(off, axis=1); let = np.maximum(half - .050, .004); go = off * np.maximum(0, 1 - let / np.maximum(far, 1e-6))[:, None]
            go = np.stack([np.convolve(np.pad(go[:, i], 4, mode="edge"), np.hanning(9) / np.hanning(9).sum(), "valid")[:40] for i in range(3)], -1); r[on] += np.stack([np.interp(tt, T, go[:, i]) for i in range(3)], -1) * sm(.04, .14, tt)[:, None]
            a = at(tt); tan = at(tt + .01) - at(tt - .01); tan /= np.linalg.norm(tan, axis=1, keepdims=True); q = r[on] - a; along = np.sum(q * tan, 1, keepdims=True) * tan; q = q - along; n = np.linalg.norm(q, axis=1, keepdims=True); least = np.interp(tt, [.05, .275, .50], [.066, .056, .046])[:, None]
            one = np.linalg.norm(W.T @ (q / np.maximum(n, 1e-6)), axis=1); one = np.convolve(np.pad(sm(.30, .65, one), 4, mode="edge"), np.hanning(9) / np.hanning(9).sum(), "valid"); b = np.interp(tt, T, one)[:, None] * sm(.08, .16, tt)[:, None]
            u = sm(.23, .33, tt)[:, None]; cut = (own - ax0) @ M["uarm" + k][0].T * (1 - u) + (own - ax0) @ M["farm" + k][0].T * u; r[on] = r[on] * (1 - b) + (a + cut * .86) * b      # all of it on one side: the sleeve as it is cut
            q = r[on] - a; along = np.sum(q * tan, 1, keepdims=True) * tan; q = q - along; n = np.linalg.norm(q, axis=1, keepdims=True)
            r[on] = np.where((n < least) & (tt[:, None] > .10), a + along + q / np.maximum(n, 1e-6) * least, r[on])
    return out


def over(hs, rs, w, drawn=None, gap=.012, sink=.026):
    """The cloak lies on the robe: a point of it that the cloth left under the robe comes out again, and the robe goes in a little wherever the cloak lies over it."""
    from mathutils.bvhtree import BVHTree
    F = [tuple(int(k) for k in q) for q in P.robe(w)["f"]]; C = [tuple(int(k) for k in q) for q in cloak(w, 0.0)["f"]]; Q = np.array([(*q, q[-1])[:4] for q in F]); hs, rs = np.array(hs, float), np.array(rs, float)
    e = math.radians(P.ELEV); eye = rot(-P.ACTIONS["cover"]["yaw"]) @ V(0, -P.DIST * math.cos(e), P.DIST * math.sin(e)) + V(0, 0, .85)
    for h, r, deep in zip(hs, rs, [.13 * float(sm(.05, .45, x)) for x in (drawn or [0.0] * len(rs))]):
        nq = np.cross(r[Q[:, 2]] - r[Q[:, 0]], r[Q[:, 3]] - r[Q[:, 1]]); N = np.zeros_like(r); [np.add.at(N, Q[:, k], nq) for k in range(4)]; N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9)
        T = BVHTree.FromPolygons([tuple(v) for v in r], F); hit = [(k, *q[:3]) for k, v in enumerate(h) if (q := T.find_nearest(tuple(v), .07))[0] is not None]
        ix = np.array([q[0] for q in hit]); L = np.array([q[1] for q in hit]); n = np.array([N[list(F[q[3]])].mean(0) for q in hit]); mid = r[r[:, 2] > .9][:, :2].mean(0); body = np.abs(L[:, 0] - mid[0]) < .12
        sign = np.sign(np.median(np.sum((L[body, :2] - mid) * n[body, :2], 1))); n *= sign; N *= sign; g = np.sum((h[ix] - L) * n, 1); h[ix] += n * np.where(g < gap, gap - g, 0)[:, None]
        K = BVHTree.FromPolygons([tuple(v) for v in h], C); up = np.nonzero(r[:, 2] > .80)[0]; cov = np.array([K.ray_cast(tuple(r[k] - N[k] * .004), tuple(N[k]), .09)[0] is not None for k in up], bool); r[up[cov]] -= N[up[cov]] * sink
        # the lifted sleeve tears through the cloak: whatever of it the camera sees less than `deep` before the cloak goes straight back behind it
        if deep <= .004:
            continue
        go = np.zeros(len(r)); ray = r - eye; dist = np.linalg.norm(ray, axis=1); ray /= dist[:, None]
        for k in up:
            q = K.ray_cast(tuple(r[k] - ray[k] * .002), tuple(ray[k]), deep); go[k] = q[3] + .016 if q[0] is not None else 0
        E = np.concatenate([Q[:, [k, (k + 1) % 4]] for k in range(4)])
        for _ in range(2):                                                                          # and the ring around it, so that no torn edge stays before the cloak
            top = go.copy(); [np.maximum.at(top, E[:, i], .92 * go[E[:, 1 - i]]) for i in (0, 1)]; go = top
        r += ray * go[:, None]
    return rs, hs


# ------------------------------------------------------------------ the cloak
def cloak(w, e):
    """The cloak in the rest pose, drawn e (0..1) across the face: a cloth from the crown that falls over the shoulders to the hips."""
    h = w["head"]; nphi, nr = 168, 62; ph = np.linspace(-np.pi, np.pi, nphi, endpoint=False); ap = np.abs(ph); (l0, l1), (r0, r1) = _span(e); rd = np.radians
    front, side, back = .150, h["side"], h["back"]; lift = np.maximum(sm(rd(l0), rd(l1), ph), sm(rd(r0), rd(r1), -ph)); hemL = side + (back - side) * sm(rd(80), rd(150), ap); hemL = np.where(ap < rd(40), side - .04, hemL)
    L = front + (hemL - front) * lift; psi = np.linspace(0, np.pi / 2, 200); arc = np.concatenate([[0], np.cumsum(np.hypot(np.diff(np.sin(psi)) * .122, np.diff(np.cos(psi)) * HX[2]))]); s1 = arc[-1]
    fr = (np.linspace(0, 1, nr) ** 0.95)[1:]; s = fr[:, None] * L[None]; q = np.interp(np.minimum(s, s1), arc, psi); down = np.maximum(0, s - s1); rp = ripple(ph, w["seed"] + 9, 13) * .55 + ripple(ph, w["seed"] + 12, 6) * .75
    sh = sm(.10, .26, down); wide = .10 * np.sqrt(np.clip(down, 0, .12) / .12) * .0 + .155 * sh + .05 * sm(.3, .8, down); deep = .055 * sh + .07 * sm(.3, .8, down); amp = .0045 * sm(.02, .10, s) + .014 * sm(0, .25, down) + .012 * sm(.3, .7, down)
    fpart = np.cos(ph) > 0; face = np.where(fpart, .012 * np.cos(ph) ** 2, 0) * sm(.12, .18, s) * (1 - sm(.10, .20, down))                                                   # it stands a little off the face
    X = HC[0] + ((HX[0] + .004) * np.sin(q) + amp * rp + wide + face) * np.sin(ph); Y = HC[1] - ((HX[1] + .004) * np.sin(q) + amp * rp + deep + face) * np.cos(ph); Z = HC[2] + (HX[2] + .003) * np.cos(q) - down
    m = nr - 1; v = np.concatenate([np.stack([X, Y, Z], -1).reshape(-1, 3), [HC + V(0, 0, HX[2] + .003)]]); i = np.arange(m * nphi).reshape(m, nphi); j = np.roll(i, -1, 1)
    f = np.stack([i[:-1], i[1:], j[1:], j[:-1]], -1).reshape(-1, 4).tolist() + [[m * nphi, int(a), int(b)] for a, b in zip(i[0], j[0])]
    trim = np.abs(s - L[None] + .040) - .010; return dict(v=v, f=f, s=s, ph=ph, at={"trim": np.concatenate([trim.ravel(), [1]]), "u": (s * np.sin(ph)).ravel().tolist() + [0], "low": np.zeros(len(v))})


_cloth = P.simulate


def calm(rs, action):
    """While he holds the gesture his robe hangs still below the belt (the mean of the drawings of the hold) and does not go on swinging as in a wind."""
    i0, i1 = P.ACTIONS[action]["loop"]; rs = np.array(rs, float)
    if len(rs) <= i1:
        return rs
    m = rs[i0:i1 + 1].mean(0); w = .92 * sm(1.10, .80, rs[0][:, 2])[:, None]
    for i in range(i0 - 3, len(rs)):
        k = w * min(1, (i - i0 + 4) / 4); rs[i] = rs[i] * (1 - k) + m * k
    return rs


def rest_cloth(rs, MS, w):
    """A man who sits: the cloth of the first drawing goes with his breath and nothing else, so that no fold creeps from one drawing to the next."""
    R = P.robe(w); K = [skin(R["v"], R["W"], P.BB, M) for M in MS]; return np.array([rs[0] + k - K[0] for k in K])


def _simulate(man, action, times=None, tag=None):
    rs, hs, MS, PS = _cloth(man, action, times, tag)
    rs = calm(rs, action) if action in ("point", "ears", "talk") else rest_cloth(rs, MS, P.MEN[man]) if action in ("sit", "listen") else rs
    return (sleeves(rs, MS, P.MEN[man]) if action in ("ears", "cover", "point", "laugh", "talk") else rs), hs, MS, PS


def simulate(man, action, times=None, tag=None):
    """As in people.py; the cloak of a cloaked man falls on his clothed body while its edge is drawn (the cloth slides over the head)."""
    w = P.MEN[man]
    if "cloth" not in w["head"]:
        rs, hs, MS, PS = _simulate(man, action, times, tag); return (on_lap(sleeves(rs, MS, w) if action == "listen" and w.get("knee") else rs, w) if action in ("sit", "listen") else rs), hs, MS, PS
    ts = list(times if times is not None else P.ACTIONS[action]["t"]); fps = P.FPS; pre, lead = 20, 1.6; at = [pre + (t + lead) * fps for t in ts]; n = int(max(at)) + 2; T = [(k - pre) / fps - lead for k in range(n)]
    head = w["head"]; w["head"] = {"cap": "#8a6a48"}; rv, *_ = _simulate(man, action, T[pre:], f"{tag or action}_robe"); w["head"] = head                                  # the robe alone, at every moment
    rv = np.concatenate([np.repeat(rv[:1], pre, 0), rv]); rs = np.array([rv[int(x)] * (1 - x % 1) + rv[int(x) + 1] * (x % 1) for x in at]); pose = P.ACTIONS[action]["pose"]; PS = [pose(t, w) for t in ts]; MS = [P.solve(p) for p in PS]; DR = [edge_at(t) if action == "cover" else 0.0 for t in ts]
    f_ = P.SIM / f"{man}_{tag or action}_cloak.npz"; key = hashlib.md5(rs.round(4).tobytes() + str([ts, head]).encode() + Path(__file__).read_text().split("# " + "-" * 66 + " the cloak")[1].split("def look")[0].encode()).hexdigest()
    if f_.exists() and str((d := np.load(f_, allow_pickle=True))["key"]) == key:
        return *over(d["head"], rs, w, DR), MS, PS
    want = sorted({k for x in at for k in (int(x), int(x) + 1)})
    M = [P.solve(pose(max(t, -lead), w)) for t in T]; fresh(); R = P.robe(w); hv, hf = P.head_mesh(False); hW = P.weights(hv, ["neck", "head"], 7); hW[hv[:, 2] > 1.56] = (0, 1); bv, bf, bW = P.body(w)
    keep = R["v"][:, 2] > .55; use = np.nonzero(keep)[0]; inv = -np.ones(len(keep), int); inv[use] = np.arange(len(use)); fk = [[int(inv[i]) for i in q] for q in R["f"] if all(keep[i] for i in q)]
    a = P.animated("clothes", fk, list(rv[:, use])); collider(a, .010, 5); h = P.animated("skull", hf, [skin(hv, hW, ["neck", "head"], m) for m in M]); collider(h, .006, 5)
    E = [edge_at(t) if action == "cover" else 0.0 for t in T]; C = [cloak(w, e) for e in E]; base = [rigid(c["v"], "head", m) for c, m in zip(C, M)]; c = P.animated("cloak", C[0]["f"], base); s, ph = C[0]["s"], C[0]["ph"]
    dn = np.abs(ph); psi = s / .20; grip = .55 * np.exp(-((ph + math.radians(48)) / .20) ** 2)[None] * np.exp(-((np.linspace(0, 1, s.shape[0])[:, None] - .52) / .10) ** 2); pin = np.maximum(1 - sm(.55, .95, psi), grip); pin = np.concatenate([pin.ravel(), [1]]); del dn
    m = cloth(c, pin, mass=.22, bend=.10, stiff=10, air=1.6, q=6); m.settings.use_dynamic_mesh = True; hs = step([c], n, want)["cloak"]
    for q in P.SIM.glob(f"{P.os.getpid()}_*.pc2"):
        q.unlink()
    hs = np.array([hs[int(x)] * (1 - x % 1) + hs[int(x) + 1] * (x % 1) for x in at]); np.savez(f_, head=hs.astype(np.float32), key=key); print(f"{man} {action}: cloak {n} steps", flush=True); return *over(hs, rs, w, DR), MS, PS


# ------------------------------------------------------------------ the drawn man
class Man(P.Man):
    def __init__(self, man):
        old = P.head_cloth; P.head_cloth = lambda w: cloak(w, 0.0)                                      # the cloak instead of the plain head cloth
        super().__init__(man); P.head_cloth = old
        if "turban" in self.w:                                                                     # wound over the cloak: a little wider than on the bare head
            q = self.w["turban"]; (v, f), (v2, f2) = P.wound_cloth(dict(self.w, head=dict(q, tail=q["tail"] or .1))); wm = P.cloth_mat("wound", q["wound"], weave=6, tone=.11); big = V(1.11, 1.11, 1.06); flat = {"trim": np.ones(len(v)), "low": np.zeros(len(v))}
            self.put("wound", HC + (v - HC) * big + V(0, 0, .004), f, wm, at=flat)
            if q["tail"]:
                self.put("tail", HC + (v2 - HC) * big, f2, wm, at={"trim": np.ones(len(v2)), "low": np.zeros(len(v2))}, thick=.004)
        pv, pf = point_mesh()
        for k in "LR":                                                                              # more of the forearm than in people.py: the sleeve of a lifted arm slides back from the wrist
            P.bpy.data.objects.remove(self.o["fore" + k]); u = (.72, .60, .45, .30, .16, .06, 0)
            self.put("fore" + k, *P.pipe([J["farm" + k] * q + J["hand" + k] * (1 - q) for q in u], np.array([.010, .026, .032, .032, .030, .0288, .0285])), self.o["face"].data.materials[0])
        self.arm = {}                                                                              # and as short as in people.py where the arm hangs or the elbow bends: a long one pokes through the sleeve
        for k in "LR":
            v = self.rest["fore" + k]; ax = J["farm" + k] - J["hand" + k]; u = (v - J["hand" + k]) @ ax / (ax @ ax); self.arm[k] = (np.where(u[:, None] > .22, J["hand" + k] + ax * .20, v), v)
        for s, k in ((1, "L"), (-1, "R")):
            self.put(f"hand{k}_point", pv * V(s, 1, 1) + J["hand" + k], pf if s > 0 else [q[::-1] for q in pf], self.o["face"].data.materials[0])

    def shoot(self, path, size, crop=None, samples=14):
        super().shoot(path, size, crop, samples)

    def pose(self, action, rv, hs, M, p, t):
        for s in "LR":
            self.rest["fore" + s] = self.arm[s][int(action not in ("stand", "turn", "sit", "listen"))]
        super().pose(action, rv, hs, M, p, t); k = self.w["tall"]
        for s in "LR":
            kind = {"ears": "point" if t > .12 else "rest", "cover": "hold" if s == "R" else "rest", "talk": "open" if s == "R" and t > .15 else "rest", "point": "point" if s == "R" and t > .12 else "rest", "laugh": "open" if s == "R" and t > .15 else "rest"}.get(action) or ("hold" if "cloth" in self.w["head"] and s == "R" else None)
            for q in ("rest", "open", "grip", "hold", "point"):
                o = self.o[f"hand{s}_{q}"]; o.hide_render = q != kind if kind else (o.hide_render or q == "point")
                if q == kind:
                    self.move(f"hand{s}_{q}", rigid(self.rest[f"hand{s}_{q}"], "hand" + s, M) * k)
            for q in ("foot", "sole"):
                self.o[q + s].hide_render = action in ("sit", "listen")


def point_mesh():
    """The soft left hand of people.py with the forefinger stretched and the other fingers closed."""
    S = 1.10; p = [P.loft([V(0, 0, .035), V(0, 0, 0), V(0, 0, -.03), V(0, 0, -.062), V(0, 0, -.088)], [.024, .021, .019, .018, .015], [.027, .028, .038, .042, .040], V(1, 0, 0), V(0, 1, 0), 28)]
    for i, (y, ln, r) in enumerate(((-.030, .070, .0112), (-.0105, .078, .0116), (.0095, .073, .0112), (.0285, .058, .0100))):
        a, q = 0.0, V(0.002, y, -.082); pts = [q]
        for c, s in zip((4, 6, 4) if i == 0 else (78, 88, 60), (0.45, 0.31, 0.24)):
            for _ in range(3):
                a += math.radians(c) / 3; q = q + V(-math.sin(a), 0, -math.cos(a)) * ln * s / 3; pts.append(q)
        p.append(P.pipe(pts, r, 14))
    a = V(-.006, -.026, -.026); b = a + unit(V(-.70, -.30, -.60)) * .036; p.append(P.pipe([a, (a + b) / 2, b, b + unit(V(-.72, .40, -.50)) * .016, b + unit(V(-.72, .40, -.50)) * .030], np.array([.0155, .0145, .0125, .012, .0108]), 14))
    v, f = P.union(p, 0.0034, 7); return v * S, f


P.Man, P.simulate = Man, simulate

if __name__ == "__main__":
    lib3d.gate("plate" if sys.argv[1] in ("build", "redo") else "look"); P.SOURCE = "nuh1"; mode, rest = sys.argv[1], sys.argv[2:]
    if mode == "look":
        P.look(Path(rest[0]), rest[1:])
    elif mode == "pose":
        P.poses(Path(rest[0]), rest[1], rest[2:] or MEN[rest[1]]["does"])
    elif mode == "redo":                                                                            # redo man:[~]action:3,4 ...: single drawings, as in people.py
        for j in rest:
            man, a, fr = j.split(":"); P.PPM = 400 if a.strip("~") in ("ears", "cover") else 280; P.build(man, [a.strip("~")], a[0] == "~", [int(q) for q in fr.split(",")])
    else:
        for man in MEN:
            for mirror in (False, True):
                k = "~" if mirror else ""; acts = [a for a in MEN[man]["does"] if f"{man}:{k}{a}" in rest or man in rest]
                for a in acts:                                                                          # px per metre: the men with their fingers in their ears and the cloaked one stand near the lens
                    P.PPM = 400 if a in ("ears", "cover") else 280; P.build(man, [a], mirror)
