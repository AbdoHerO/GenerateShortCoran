"""The men who sit round the lamp and listen to Ibrahim (6:76-79), seen from the front: living men, never figures of one clay.

  <bpy python> -I pipeline/plates3d/people_sit.py look|build ...     the same words as people.py -> data/plates3d/people/hearer<n>/<action>/

Why not people_nuh.py `listen` any more (lead, 24 Dec): face, hands and robe had one colour, the hands lay folded in the lap and all sat upright with crossed legs: in a
story about people who worship idols such a man reads as a statue. So here: skin, robe, belt or coat and head cloth of different colours, no hands in the middle, no
symmetry, a foot in its sandal under the hem. Three postures, two men each (their own clothes, the same cloth simulation of the same build):
  knee    one knee raised, the forearm on it, the other hand on the thigh
  lean    he leans on one hand beside him, the other lies on the half raised knee
  hands   both hands on his knees, bent forward a little and turned to his neighbour
Actions (people3d.js): stand  at rest, sitting: he breathes and slowly turns the head;  stir  he turns to his neighbour, one hand comes up, open, and goes back (when they are answered).
Faceless adult men as always; three of the six have a short beard (hair round the jaw, the face stays empty).
Build all six: one simulation of 2 minutes for each build, then about 20 small drawings a man."""
import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import numpy as np  # noqa: E402

import lib3d  # noqa: E402
import people as P  # noqa: E402
import people_nuh as N  # noqa: E402
from people import V, mix, rigid, rot, skin, sm, unit  # noqa: E402

_cloth, Base = N._cloth, N.Man

# ------------------------------------------------------------------ the postures (metres, he looks to -y, his left is +x; the seat is at the origin)
# legs: lines under the cloth (from, to, how wide); foot: ankle and where the toes point (degrees to his left) of a foot that shows under the hem
SEAT = [(V(0, .05, .165), V(0, -.02, .165), .175)]
SIT = {
    "knee": dict(legs=SEAT + [(V(.10, 0, .17), V(.215, -.245, .490), .090), (V(.215, -.245, .490), V(.215, -.385, .11), .076), (V(-.10, 0, .165), V(-.345, -.195, .165), .120), (V(-.345, -.195, .155), V(-.03, -.345, .105), .092)],
                 foot={"L": (V(.215, -.390, .080), 14)}, yaw=-36,
                 pose=dict(pel=V(0, .02, -.775), pelR=V(0, -4, 0), spi=V(0, 12, 0), che=V(-6, 9, 3), hed=V(4, -8, -3), HL=V(.165, -.345, .548), PL=V(.80, .35, -.60), FL=V(-.42, -.66, -.62), NL=V(-.25, .70, -.66), HR=V(-.285, -.215, .262), PR=V(-.80, .35, -.10), FR=V(.36, -.86, -.32), NR=V(.05, -.32, -.94)),
                 stir=dict(HL=V(.200, -.395, .600), FL=V(-.30, -.86, .30), NL=V(-.55, .10, .82), che=V(4, 7, 2), hed=V(26, -5, -2)), hand="L"),
    "lean": dict(legs=SEAT + [(V(.10, 0, .17), V(.255, -.215, .345), .100), (V(.255, -.215, .345), V(.215, -.425, .105), .085), (V(-.10, 0, .165), V(-.330, -.215, .165), .120), (V(-.330, -.215, .155), V(-.01, -.330, .105), .092)],
                 foot={"L": (V(.215, -.425, .080), 20)}, yaw=-24,
                 pose=dict(pel=V(0, .02, -.775), pelR=V(0, -6, -3), spi=V(0, 2, -8), che=V(8, 4, -7), hed=V(-4, -4, 10), HR=V(-.480, .085, .105), PR=V(-.35, .90, .10), FR=V(-.62, -.72, -.30), NR=V(-.05, -.32, -.94), HL=V(.245, -.270, .412), PL=V(.85, .40, -.45), FL=V(-.12, -.72, -.68), NL=V(-.10, .60, -.78)),
                 stir=dict(HL=V(.190, -.360, .520), FL=V(-.22, -.90, .26), NL=V(-.50, .12, .86), che=V(2, 6, -5), hed=V(-26, -2, 8)), hand="L"),
    "hands": dict(legs=SEAT + [(V(.10, 0, .17), V(.340, -.205, .225), .118), (V(.340, -.205, .215), V(.05, -.390, .110), .092), (V(-.10, 0, .17), V(-.300, -.230, .285), .108), (V(-.300, -.230, .280), V(-.215, -.415, .105), .088)],
                  foot={"R": (V(-.215, -.415, .080), -12)}, yaw=-50,
                  pose=dict(pel=V(0, .02, -.775), pelR=V(0, 0, 0), spi=V(6, 13, 0), che=V(9, 13, -2), hed=V(10, -14, 3), HL=V(.335, -.255, .312), PL=V(.75, .55, -.45), FL=V(-.15, -.80, -.58), NL=V(-.10, .56, -.82), HR=V(-.290, -.285, .372), PR=V(-.75, .55, -.45), FR=V(.20, -.78, -.60), NR=V(.10, .58, -.80)),
                  stir=dict(HR=V(-.285, -.345, .445), FR=V(.16, -.94, .18), NR=V(.58, .10, .80), che=V(2, 9, -1), hed=V(30, -9, 2)), hand="R"),
}


def _at(w, stir=0.0, breath_=0.0, look=0.0):
    """The seated pose: `stir` 0..1 towards the answer, `breath_` -1..1, `look` degrees of the head to his left."""
    S = SIT[w["sit"]]; p = P.P_(**{**dict(cL=V(0), cR=V(0), AL=V(-.12, -.34, .10), AR=V(.12, -.30, .10), foL=V(58, 0, 0), foR=V(-58, 0, 0), shL=V(0), shR=V(0)), **S["pose"]})
    q = {k: v.copy() for k, v in p.items()}
    if stir:
        for k, v in S["stir"].items():
            a, b = p[k], np.asarray(v, float); q[k] = unit(unit(a) * (1 - stir) + unit(b) * stir) if k[0] in "FN" else a * (1 - stir) + b * stir
    q["che"] = q["che"] + V(0, -1.2 * breath_, 0); q["hed"] = q["hed"] + V(look, .8 * breath_, 0); q["shL"] = q["shL"] + V(0, -.004, .005 * breath_); q["shR"] = q["shR"] + V(0, -.004, .005 * breath_)
    return q


def a_rest(t, w):
    """He sits down before the first drawing (for the cloth); then he breathes and slowly turns the head to and fro."""
    u = float(sm(-3.4, -1.6, t)); q = min(1.0, max(0.0, t / 2.4)); a, b = w.get("turn", (-8, 9)); s = math.sin(2 * math.pi * q)
    return mix(P.P_(), _at(w, 0, s, a + (b - a) * q), u) if u < 1 else _at(w, 0, s, a + (b - a) * q)


def a_stir(t, w):
    """They are answered: he turns to his neighbour, the hand comes up a little, open, and moves with a word he does not say aloud."""
    u = float(sm(0, .95, t)); c = .5 - .5 * math.cos(2 * math.pi * max(0.0, t - .95) / 2.8); a, _ = w.get("turn", (-8, 9)); p = _at(w, u * (1 - .16 * c), math.sin(2 * math.pi * t / 3.4) * .6, a * (1 - u) + 5 * c * u)
    k = "H" + SIT[w["sit"]]["hand"]; p[k] = p[k] + V(0, -.030, .012) * math.sin(math.pi * u); return p


P.ACTIONS["stand"] = dict(pose=a_rest, lead=4.0, t=[2.4 * i / 7 for i in range(8)], fps=2.9, loop=[0, 7], mode="pingpong", swing=3.1, yaw=-36)
P.ACTIONS["stir"] = dict(pose=a_stir, lead=4.0, t=[.95 * i / 8 for i in range(8)] + P.swing(.95, 1.4, 3), fps=8 / .95, loop=[8, 11], mode="pingpong", swing=1.4, yaw=-36)

# ------------------------------------------------------------------ the men
KNEE = dict(sit="knee", tall=1.02, girth=1.08, seed=151, hem=.14, flare=.262, cuff=.070, turn=(-14, 8))
LEAN = dict(sit="lean", tall=.985, girth=1.12, seed=163, hem=.14, flare=.262, cuff=.076, turn=(-6, 14))
HANDS = dict(sit="hands", tall=1.00, girth=1.02, seed=179, hem=.14, flare=.258, cuff=.074, turn=(-10, 12))
does = ("stand", "stir")
MEN = {
    "hearer1": dict(KNEE, does=does, skin="#93694f", base="#d9cbab", trim="#7b3b2a", trim_w=.030, coat=dict(col="#74392a", trim="#c39a58"), head=dict(wound="#efe6d0", end=-152, tail=.13)),
    "hearer2": dict(LEAN, does=does, skin="#7f5a45", beard="#1f1611", base="#4f4a45", trim="#c9a768", trim_w=.028, sash=dict(col="#b8772f"), head=dict(wound="#c9b58c", end=150, tail=.12)),
    "hearer3": dict(HANDS, does=does, skin="#a37a60", base="#5f6a52", trim="#e2d3a8", trim_w=.028, sash=dict(col="#e3d3ac"), head=dict(cap="#f0e8d6")),
    "hearer4": dict(KNEE, does=does, skin="#7f5a45", base="#c2a05c", trim="#5b3325", trim_w=.028, sash=dict(col="#4a2c20"), head=dict(cap="#e6dabd")),
    "hearer5": dict(LEAN, does=does, skin="#9c745b", beard="#2b1c15", base="#cfc0a0", trim="#5c4030", trim_w=.030, coat=dict(col="#59503f", trim="#a98a58"), head=dict(wound="#8a4a30", end=-150, tail=.12)),
    "hearer6": dict(HANDS, does=does, skin="#a88068", beard="#3a2a20", base="#74302a", trim="#dcc088", trim_w=.030, sash=dict(col="#cdb27c"), head=dict(wound="#e2d6b8", end=152, tail=.13)),
}
P.MEN.update(MEN)


# ------------------------------------------------------------------ the cloth over the legs
G, SPAN = .0075, .72
_LAP = {}


def legs_height(sit, X, Y):
    """The top of hips, thighs and shins at each place of the ground (0 where there is nothing under the cloth)."""
    q = np.stack([X, Y], -1); H = 0
    for a, b, k in SIT[sit]["legs"]:
        d = (b - a)[:2]; u = np.clip(((q - a[:2]) @ d) / max(d @ d, 1e-9), 0, 1); H = H + ((a[2] + (b[2] - a[2]) * u) * np.exp(-(np.linalg.norm(q - a[:2] - u[..., None] * d, axis=-1) / k) ** 3.2)) ** 6
    return H ** (1 / 6)


def lap(sit):
    """The cloth as a stretched skin over the legs: it hangs free from a raised knee to the ground. -> (height field, hem radius for 720 bearings)"""
    if sit in _LAP:
        return _LAP[sit]
    g = np.arange(-SPAN, SPAN + G / 2, G); X, Y = np.meshgrid(g, g, indexing="ij"); H = legs_height(sit, X, Y); a = np.linspace(-np.pi, np.pi, 720, endpoint=False); r = np.linspace(.02, .66, 130)
    L = legs_height(sit, r[None] * np.cos(a)[:, None], r[None] * np.sin(a)[:, None]); far = np.array([r[np.nonzero(q > .055)[0][-1]] for q in L]); w = np.exp(-(np.arange(-60, 61) / 26) ** 2); w /= w.sum()
    big = np.array([np.roll(far, k) for k in range(-10, 11)]).max(0); hem = np.convolve(np.concatenate([big[-60:], big, big[:60]]), w, "valid") + .050
    R, A = np.hypot(X, Y), np.arctan2(Y, X); edge = np.interp(A.ravel(), np.r_[a, np.pi], np.r_[hem, hem[0]]).reshape(A.shape); inside = R < edge - .004; H = np.where(inside, H, 0); Z = H.copy()
    for _ in range(1500):
        M = (np.roll(Z, 1, 0) + np.roll(Z, -1, 0) + np.roll(Z, 1, 1) + np.roll(Z, -1, 1)) / 4 - .00042; Z = np.where(inside, np.maximum(H, M), 0)
    Z = np.maximum(Z, 0); _LAP[sit] = Z, H, hem; return _LAP[sit]


def sample(F, x, y):
    i, j = (np.clip((q + SPAN) / G, 0, F.shape[0] - 1.001) for q in (x, y)); a, b = i.astype(int), j.astype(int); u, v = i - a, j - b; return (F[a, b] * (1 - u) + F[a + 1, b] * u) * (1 - v) + (F[a, b + 1] * (1 - u) + F[a + 1, b + 1] * u) * v


def on_legs(rs, w):
    """From the hips down the robe lies on this skin and ends on the ground in loose folds; each point keeps its bearing and its way down along the cloth."""
    R = P.robe(w); v0 = R["v"]; z0 = v0[:, 2]; arm = np.maximum(P.on_arm(v0, 1), P.on_arm(v0, -1)) > .04; hip, hem = .93, w["hem"]; on = np.nonzero((z0 < hip) & ~arm)[0]; ring = np.nonzero((np.abs(z0 - hip) < .022) & ~arm)[0]; sd = w["seed"]; Z, H, hr = lap(w["sit"])
    a = np.arctan2(v0[on, 1], v0[on, 0]); s = np.clip((hip - z0[on]) / (hip - hem), 0, 1); ar = np.arctan2(v0[ring, 1], v0[ring, 0]); rs = np.array(rs, float); AB = np.linspace(-np.pi, np.pi, 720, endpoint=False)
    W = np.exp(-((np.angle(np.exp(1j * (a[:, None] - ar[None]))) / .07) ** 2)); W /= np.maximum(W.sum(1, keepdims=True), 1e-9); hemr = np.interp(a, np.r_[AB, np.pi], np.r_[hr, hr[0]]) * (1 + .022 * np.sin(5 * a + sd) + .018 * np.sin(8 * a + 2.3 * sd) + .012 * np.sin(15 * a + sd))
    knee = max(SIT[w["sit"]]["legs"], key=lambda q: q[1][2])[1]
    for r in rs:
        top = W @ r[ring]; c = r[ring][:, :2].mean(0) + V(0, .02)[:2] * 0; q = top[:, :2] - c; r0 = np.linalg.norm(q, axis=1); d = q / np.maximum(r0, 1e-6)[:, None]; k = sm(0, .40, s)[:, None]; d = d * (1 - k) + np.stack([np.cos(a), np.sin(a)], -1) * k; d /= np.linalg.norm(d, axis=1, keepdims=True)
        # the way along the cloth: up over a raised knee and down again, so that its points lie evenly on the steep side too
        T = np.linspace(0, 1, 90); rb = np.interp(AB, *(lambda o: (np.r_[ar[o] - 2 * np.pi, ar[o], ar[o] + 2 * np.pi], np.tile(np.linalg.norm(r[ring][o, :2] - c, axis=1), 3)))(np.argsort(ar))); he = np.maximum(hr, rb + .03); rr = rb[:, None] + (he - rb)[:, None] * T; zz = sample(Z, rr * np.cos(AB)[:, None], rr * np.sin(AB)[:, None])
        way = np.concatenate([np.zeros((720, 1)), np.cumsum(np.hypot(np.diff(rr, axis=1), np.diff(zz, axis=1)), 1)], 1); way /= way[:, -1:]; S = np.linspace(0, 1, 60); tab = np.array([np.interp(S, q_, T) for q_ in way]); tab = np.concatenate([tab, tab[:1]])
        fi = (a + np.pi) / (2 * np.pi) * 720; i0 = np.clip(fi.astype(int), 0, 719); fu = fi - i0; sj = s * 59; j0 = np.clip(sj.astype(int), 0, 58); ju = sj - j0; way_t = (tab[i0, j0] * (1 - ju) + tab[i0, j0 + 1] * ju) * (1 - fu) + (tab[i0 + 1, j0] * (1 - ju) + tab[i0 + 1, j0 + 1] * ju) * fu
        rad = r0 + (np.maximum(hemr, r0 + .03) - r0) * way_t; xy = c + d * rad[:, None]; h, solid = sample(Z, *(xy - c).T), sample(H, *(xy - c).T); free = sm(.004, .045, h - solid)
        ka = np.arctan2(xy[:, 1] - c[1] - knee[1], xy[:, 0] - c[0] - knee[0]); kd = np.hypot(xy[:, 0] - c[0] - knee[0], xy[:, 1] - c[1] - knee[1]); pull = np.sin(9 * ka + sd) * .6 + np.sin(14 * ka + 2 * sd) * .4                    # folds that run down from the raised knee
        fold = (.0055 * np.sin(12 * a + sd + 2.6 * s) + .0060 * np.sin(21 * a + 2 * sd - 3 * s) + .0035 * np.sin(34 * a + 3 * sd + 2 * s)) * (.35 + .65 * free) + .0100 * pull * free * sm(.05, .16, kd)
        k = sm(0, .22, s); fall = 1 - sm(.93, 1.0, way_t); xy = xy + d * (1.1 * fold * sm(.30, .70, s))[:, None]; z = top[:, 2] * (1 - k) + (h + .004 + fold * .55 * fall) * k
        r[on, :2] = xy; r[on, 2] = np.maximum(z, .007 + .006 * (1 + np.sin(13 * a + sd)) * sm(.55, .9, s))
    return rs


def simulate(man, action, times=None, tag=None):
    """One simulation for both actions and all drawings (he sits down, the cloth comes to rest); then it goes with his breath and his arms only."""
    w = P.MEN[man]; ts = list(times if times is not None else P.ACTIONS[action]["t"]); twin = sorted(k for k, q in MEN.items() if q["sit"] == w["sit"] and ("coat" in q) == ("coat" in w))[0]
    r0, _, M0, _ = _cloth(twin, "stand", [0.0], "seat"); PS = [P.ACTIONS[action]["pose"](t, w) for t in ts]; MS = [P.solve(p) for p in PS]; R = P.robe(w); K0 = skin(R["v"], R["W"], P.BB, M0[0])
    rs = np.array([r0[0] + skin(R["v"], R["W"], P.BB, M) - K0 for M in MS]); return on_legs(N.sleeves(rs, MS, w), w), None, MS, PS


# ------------------------------------------------------------------ the drawn man
class Man(Base):
    def __init__(self, man):
        super().__init__(man); (v, f), _ = P.foot_mesh(False); v = v * V(1, 1, 1); up = v[:, 2] > .004; v[up] = v[up] * V(.55, .55, 0) + V(0, .012 * .45, .004)
        for s, k in ((1, "L"), (-1, "R")):                                                          # no shin: it would stand up through the cloth
            m = self.o["foot" + k].data.materials[0]; P.bpy.data.objects.remove(self.o["foot" + k]); self.put("foot" + k, v * V(s, 1, 1) + P.J["foot" + k], f if s > 0 else [q[::-1] for q in f], m)
        if self.w.get("beard"):
            self.beard()

    def beard(self):
        """A short beard round the jaw: hair only, the face stays empty."""
        hv, hf = P.head_mesh(False); x, y, z = np.abs(hv[:, 0]), hv[:, 1], hv[:, 2]; top = np.interp(x, [0, .030, .055, .075, .090, .10], [1.520, 1.526, 1.548, 1.580, 1.620, 1.640]); m = sm(-.004, .010, top - z) * sm(.050, .020, y) * sm(1.462, 1.470, z); keep = m > .01
        F = [q for q in hf if all(keep[i] for i in q)]; use = np.unique(np.array([i for q in F for i in q])); idx = -np.ones(len(hv), int); idx[use] = np.arange(len(use)); d = hv - V(0, .0, 1.60); d /= np.linalg.norm(d, axis=1, keepdims=True); v = hv + d * (.0125 * m - .0015)[:, None] * (1 + .25 * np.sin(hv[:, :1] * 310) * np.sin(hv[:, 2:] * 170))
        self.put("beard", v[use], [[int(idx[i]) for i in q] for q in F], P.flat_mat("beard", self.w["beard"], .85))

    def pose(self, action, rv, hs, M, p, t):
        super().pose("listen", rv, hs, M, p, t); k = self.w["tall"]; S = SIT[self.w["sit"]]
        if "beard" in self.o:
            self.move("beard", rigid(self.rest["beard"], "head", M) * k)
        for s in "LR":
            kind = "open" if (action == "stir" and s == S["hand"] and t > .30) or (self.w["sit"] == "lean" and s == "R") else "rest"
            for q in ("rest", "open", "grip", "hold", "point"):
                o = self.o[f"hand{s}_{q}"]; o.hide_render = q != kind
                if q == kind:
                    self.move(f"hand{s}_{q}", rigid(self.rest[f"hand{s}_{q}"], "hand" + s, M) * k)
            show = s in S["foot"]
            for q in ("foot", "sole"):
                o = self.o[q + s]; o.hide_render = not show
                if show:
                    at, turn = S["foot"][s]; self.move(q + s, ((self.rest[q + s] - P.J["foot" + s]) @ rot(turn).T + at) * k)


P.Man, P.simulate = Man, simulate

if __name__ == "__main__":
    lib3d.gate("plate" if sys.argv[1] in ("build", "redo") else "look"); P.SOURCE = "sit1"; mode, rest = sys.argv[1], sys.argv[2:]
    if mode == "look":                                                                              # look <dir> man:action[:t[:yaw]] ...
        for q in rest[1:]:
            P.ACTIONS[q.split(":")[1]]["yaw"] = SIT[MEN[q.split(":")[0]]["sit"]]["yaw"]; P.look(Path(rest[0]), [q])
    else:                                                                                           # build man[:action] ...
        P.PPM = 300                                                               # they sit 7-12 m from the camera
        for man in MEN:
            for a in does:
                if man in rest or f"{man}:{a}" in rest:
                    P.ACTIONS[a]["yaw"] = SIT[MEN[man]["sit"]]["yaw"]; P.build(man, [a])
