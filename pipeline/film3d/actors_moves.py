"""The movements of the actors: mesh2motion's clips on the common skeleton (made calmer where they stand like in a game), and our own
quiet ones -> data/actors3d/lib/moves.npz. All of it as turns from the common rest pose in model axes (docs/story_films/ENGINE.md)."""
import functools
import re

import numpy as np

from actors_base import ANIM, LIB, Rig, axq, matq, qinv, qmul, qnorm, qrot, slerp
from actors_body import common_rest, rig, unit

FPS = 24.0
X, Y, Z = np.eye(3)
BED = ("lie-back", "wake-up", "sit-in-bed")
sm = lambda a, b, x: (lambda u: u * u * (3 - 2 * u))(np.clip((np.asarray(x, float) - a) / (b - a), 0, 1))       # noqa: E731
FINGERS = ("index", "middle", "ring", "pinky")
# clips that stand with legs apart like in a game: they get a quiet stance (legs), those of ARMS hanging arms too, those of HANDS loose hands
STANCE = dict.fromkeys("idle-a idle-foldarms idle-lantern idle-shakeoff idle-subtle idle-talking idle-talkingphone idle-torch interact yes consume farm-watering".split())
ARMS = {"idle-a", "idle-subtle", "idle-shakeoff"}
HANDS = """walk walk-formal walk-backwards walk-cautious walk-female walk-happy walk-injured walk-large walk-relaxed walk-stealth drunk-walk strafe-left strafe-right idle-talking idle-listening
idle-a idle-subtle idle-shakeoff head-nod greeting reject turn-left-90 turn-left-180 turn-right-90 turn-right-180 dizzy knock sitting-talking""".split()
LOOPS = """angry clapping climb-ladder confused consume crawl crouch-idle crouch-walk dizzy driving drunk-walk farm-harvest farm-plantseed farm-watering fishing-reel fixing-kneeling greeting hammering
head-nod help-one-arm help-two-arms idle-a idle-foldarms idle-hurt idle-lantern idle-listening idle-rail idle-rail-call idle-shakeoff idle-subtle idle-talking idle-talkingphone idle-torch insult interact
jog knock ladder-idle mount-idle open-door pickup-table push reject rope-pull run-female run-stealth salute shiver shovel-dig sit-ground-crying sit-ground-idle sitting-idle sitting-talking sitting-writing
sleeping sprint strafe-left strafe-right swim-fwd swim-idle texting-walk tired-hunched tired-kneeling walk walk-backwards walk-carry walk-cautious walk-female walk-formal walk-happy walk-injured walk-large
walk-relaxed walk-stealth yes chop-wood mining chest-open""".split()
ONCE = "fishing-cast kneel laytoidle overhandthrow pick-up sitting-enter sitting-exit throw-ball turn-left-180 turn-left-90 turn-right-180 turn-right-90 jump-2".split()
GOING = "walk walk-backwards walk-carry walk-cautious walk-female walk-formal walk-happy walk-injured walk-large walk-relaxed walk-stealth drunk-walk texting-walk crouch-walk jog run-female run-stealth sprint crawl push".split()


@functools.lru_cache(None)
def source(): return Rig(ANIM / "human_skeleton.glb")


@functools.lru_cache(None)
def leg_length(): return float(rig().p[rig().index["pelvis"], 2])                   # what `p` is divided by: the height of the source's pelvis (as script.py does it)


def I(b): return rig().index[b]                                                     # noqa: E743


@functools.lru_cache(None)
def clip(name):
    """(q (F,65,4) turns from the common rest pose, p (F,3) way of the pelvis in metres of the source)."""
    q, p, _ = source().clip(ANIM / "human" / f"{name}.glb", FPS); q, p = q[:, 1:], p[:, 1:]; q = qnorm(qmul(q, qinv(qmul(common_rest(), rig().q))[None]))
    for f in range(1, len(q)): s = (q[f] * q[f - 1]).sum(-1) < 0; q[f][s] *= -1
    return q, p[:, 0] - rig().p[0]


def fk(q, p):
    """Places of the joints of the source skeleton (F,65,3)."""
    R = rig(); P = np.zeros(q.shape[:2] + (3,))
    for b in range(len(R.names)):
        a = R.parents[b]; P[:, b] = R.p[0] + p if a < 0 else P[:, a] + qrot(q[:, a], np.broadcast_to(R.p[b] - R.p[a], (len(q), 3)))
    return P


def walk_speed(q, p):
    """Metres a second on a man of 1.75 m so that the standing foot does not slide: how fast the lower foot goes backwards (his own way counted)."""
    P = fk(q, p); v = []
    for s in "lr":
        for j in ("ball_", "foot_"):
            z = P[:, I(j + s)]; low = z[:, 2] < np.percentile(z[:, 2], 30) + .012; d = np.diff(z[:, 1]) * FPS; ok = low[1:] & low[:-1]; v += list(d[ok])
    return float(np.median(v)) * 1.75 / 1.83 if v else 0.0


# ------------------------------------------------------------------ building poses
def frame(d, h):
    """Turn whose first axis is d and whose second lies in the plane of d and h."""
    d = unit(d); h = unit(h - d * (d * h).sum(-1, keepdims=True)); return np.stack([d, h, np.cross(d, h)], -1)


def turn(d0, h0, d1, h1):
    d1, h1 = np.asarray(d1, float), np.asarray(h1, float); F0 = frame(np.asarray(d0, float), np.asarray(h0, float)); return matq(frame(d1, h1) @ F0.T)


def two_bones(a, t, l1, l2, pole):
    """Middle joint between a and t (reached as far as the lengths allow), bent towards the pole."""
    d = t - a; n = np.linalg.norm(d, axis=-1, keepdims=True); u = d / np.maximum(n, 1e-9); n = np.clip(n, abs(l1 - l2) + .02, (l1 + l2) * .9985); c = (l1 * l1 + n * n - l2 * l2) / (2 * n)
    k = pole - u * (pole * u).sum(-1, keepdims=True); k = unit(k); return a + u * c + k * np.sqrt(np.maximum(0, l1 * l1 - c * c)), a + u * n


def length(a, b): return float(np.linalg.norm(rig().p[I(b)] - rig().p[I(a)]))


def children(b): return [i for i, p in enumerate(rig().parents) if p == b]


def set_arm(q, p, s, wrist, pole, hand=None):
    """Brings the wrist of side s ('l', 'r') to a place (F,3) in the space of the source skeleton; hand: its turn (F,4) or None (goes on straight from the forearm)."""
    P = fk(q, p); u, f, h = I("upperarm_" + s), I("lowerarm_" + s), I("hand_" + s); F = len(q); wrist = np.broadcast_to(np.asarray(wrist, float), (F, 3)); pole = np.broadcast_to(np.asarray(pole, float), (F, 3)); R = rig()
    e, w = two_bones(P[:, u], wrist, length("upperarm_" + s, "lowerarm_" + s), length("lowerarm_" + s, "hand_" + s), pole); d1, d2 = unit(e - P[:, u]), unit(w - e); c = common_rest(); old = q[:, h].copy()
    a1, a2 = qrot(c[u], unit(R.p[f] - R.p[u])), qrot(c[f], unit(R.p[h] - R.p[f])); front = np.array([0, -1.0, 0]); hinge = np.cross(d1, d2); q[:, u] = turn(a1, np.cross(a1, front), d1, hinge); q[:, f] = turn(a2, np.cross(a2, front), d2, hinge)
    if hand is None: hand = q[:, f].copy()
    hand = np.broadcast_to(np.asarray(hand, float), (F, 4)).copy(); d = qmul(hand, qinv(q[:, f])); d = np.where(d[:, 3:] < 0, -d, d); tw = 2 * np.degrees(np.arctan2((d[:, :3] * d2).sum(1), d[:, 3])); q[:, f] = qmul(axq_many(d2, tw * .55), q[:, f])
    k = qmul(hand, qinv(old)); q[:, h] = hand
    for b in range(len(R.names)):
        if b != h and R.names[b].endswith("_" + s) and R.names[b].split("_")[0] in FINGERS + ("thumb",): q[:, b] = qmul(k, q[:, b])
    return q


def axq_many(axis, deg):
    h = np.radians(deg)[:, None] / 2; return np.concatenate([axis * np.sin(h), np.cos(h)], 1)


def set_legs(q, p, foot_l, foot_r, yaw_l=9.0, yaw_r=-9.0, knee=(0, -1.0, 0), pitch=(0, 0)):
    """The legs by the places of the ankles (as offsets from their rest places) with flat feet."""
    P = fk(q, p); F = len(q); R = rig()
    for s, o, yaw, pt in (("l", foot_l, yaw_l, pitch[0]), ("r", foot_r, yaw_r, pitch[1])):
        a, b, c = I("thigh_" + s), I("calf_" + s), I("foot_" + s); t = np.broadcast_to(R.p[c] + np.asarray(o, float), (F, 3)); k = qrot(axq(Z, yaw * .8), np.asarray(knee, float)); e, w = two_bones(P[:, a], t, length("thigh_" + s, "calf_" + s), length("calf_" + s, "foot_" + s), np.broadcast_to(k, (F, 3)))
        q[:, a] = turn(unit(R.p[b] - R.p[a]), [0, -1, 0], unit(e - P[:, a]), np.broadcast_to(k, (F, 3))); q[:, b] = turn(unit(R.p[c] - R.p[b]), [0, -1, 0], unit(w - e), np.broadcast_to(k, (F, 3)))
        q[:, c] = qmul(axq(Z, yaw), axq(X, pt)); q[:, I("ball_" + s)] = axq(Z, yaw); q[:, I("ball_leaf_" + s)] = axq(Z, yaw)
    return q


def fingers(q, s, curl=(16, 24, 14), thumb=(6, 10, 10), spread=3.0, more=None):
    """Loose fingers of one hand, as turns from the hand. more: extra curl of every finger (F, 4) in degrees."""
    h = I("hand_" + s); sg = 1 if s == "l" else -1; f0 = (1.0, 1.15, 1.3, 1.45)
    for k, f in enumerate(FINGERS):
        g = q[:, h]; g = qmul(g, axq(Z, sg * spread * (1.2 - k) * .8))
        for i in (1, 2, 3):
            a = curl[i - 1] * f0[k] + (0 if more is None else more[:, k] * (.9 if i == 1 else .5)); g = qmul(g, axq(Y, sg * np.broadcast_to(np.asarray(a, float), (len(q),)))); q[:, I(f"{f}_0{i}_{s}")] = g
        q[:, I(f"{f}_04_leaf_{s}")] = g
    g = q[:, h]
    for i in (1, 2, 3): g = qmul(g, qmul(axq(Z, sg * thumb[i - 1]), axq(X, 7.0))); q[:, I(f"thumb_0{i}_{s}")] = g
    q[:, I(f"thumb_04_leaf_{s}")] = g; return q


def hang(q, s, out=8.0, fwd=4.0, flex=15.0, turn_in=14.0, follow=.35, swing=0.0):
    """An arm that hangs loosely; it follows the trunk only partly."""
    sg = 1 if s == "l" else -1; F = len(q); base = slerp(np.tile([0, 0, 0, 1.0], (F, 1)), q[:, I("spine_03")], np.full(F, follow)); u = qmul(base, qmul(axq(X, np.full(F, fwd) + swing), axq(Y, sg * (90 - out)))); u = qmul(u, axq(X, turn_in * .3))
    lo = qmul(u, qmul(axq(Z, -sg * flex), axq(X, turn_in * .4))); q[:, I("upperarm_" + s)] = u; q[:, I("lowerarm_" + s)] = lo; q[:, I("hand_" + s)] = qmul(lo, qmul(axq(X, turn_in * .3), axq(Y, sg * 6.0))); return fingers(q, s)


def carry(q, b, d):
    """Turns bone b and everything on it by d (F,4) in model axes."""
    R = rig(); on = {b}
    for i in range(len(R.names)):
        if R.parents[i] in on: on.add(i)
    for i in on: q[:, i] = qmul(d, q[:, i])
    return q


def trunk(q, lean=0.0, yaw=0.0, side=0.0, neck=0.0, head=0.0, head_yaw=0.0, head_side=0.0, shoulders=0.0):
    """Bends the back forward (degrees, shared by the three spine bones), turns it, then neck and head; every value a number or (F,)."""
    F = len(q); a = lambda v: np.broadcast_to(np.asarray(v, float), (F,))                                    # noqa: E731
    for b, k in (("spine_01", .30), ("spine_02", .35), ("spine_03", .35)): carry(q, I(b), qmul(axq(Z, a(yaw) * k), qmul(axq(X, a(lean) * k), axq(Y, a(side) * k))))
    carry(q, I("neck_01"), qmul(axq(Z, a(head_yaw) * .4), axq(X, a(neck)))); carry(q, I("head"), qmul(axq(Z, a(head_yaw) * .6), qmul(axq(X, a(head)), axq(Y, a(head_side)))))
    if np.any(shoulders): carry(q, I("clavicle_l"), axq(Y, -a(shoulders))); carry(q, I("clavicle_r"), axq(Y, a(shoulders)))
    return q


def rest(F): return np.tile([0, 0, 0, 1.0], (F, 65, 1)), np.zeros((F, 3))


def wave(F, n=1, ph=0.0): return np.sin(2 * np.pi * (n * np.arange(F) / (F - 1) + ph))            # closed: the last frame is the first


def breathe(q, k=1.0, n=1):
    F = len(q); b = wave(F, n); return trunk(q, lean=-.9 * k * b, neck=.5 * k * b, head=.2 * k * b, shoulders=.8 * k * (b * .5 + .5))


def stance(q, p, name="", yaw=0.0):
    """A quiet stance instead of the legs of a clip: weight a little on one leg, the feet about a foot apart. The trunk keeps its movement."""
    F = len(q); r = np.random.default_rng(sum(map(ord, name)) + 5); side = 1 if r.random() < .5 else -1; P = q[:, 0].copy(); q[:, 0] = slerp(np.tile([0, 0, 0, 1.0], (F, 1)), P, np.full(F, .25)); q[:, 0] = qmul(axq(Y, np.full(F, side * 1.6)), q[:, 0])
    p = np.stack([side * .014 + .006 * wave(F), -.004 + .003 * wave(F, 1, .3), np.full(F, -.012)], 1); w = r.uniform(.012, .035); st = r.uniform(.01, .05)
    return set_legs(q, p, (w, st if side > 0 else -st, 0), (-w, -st if side > 0 else st, 0), r.uniform(8, 14), -r.uniform(8, 14)), p


def on_thighs(q, p, along=.52, up=.092):
    """Sitting: both hands rest on the thighs, palms down, wherever the clip left them (many of its hands sink into thicker legs)."""
    P = fk(q, p)
    for s, g in (("l", 1), ("r", -1)):
        a, k = P[:, I("thigh_" + s)], P[:, I("calf_" + s)]; d = unit(k - a); n = np.array([0, 0, 1.0]) - d * d[:, 2:]; n = unit(n); w = a + (k - a) * along + n * up + [g * .012, 0, 0]; side = np.array([-g * .22, 0, 0])
        h = turn([g, 0, 0], [0, 0, -1], d + side - n * .10, -n); set_arm(q, p, s, w, (g * .6, .55, -.5), h); fingers(q, s, (12, 18, 12), (4, 6, 6), 3)
    return q


def phone(q, p):
    """The right hand holds a phone at the ear, the left arm hangs."""
    P = fk(q, p); hd = q[:, I("head")]; c = P[:, I("head")]; w = c + qrot(hd, np.array([-.118, -.075, -.045])); f = qrot(hd, unit(np.array([.10, .42, .90]))); palm = qrot(hd, unit(np.array([1.0, .25, -.05])))
    set_arm(q, p, "r", w, (-.75, -.15, -.9), turn([-1, 0, 0], [0, 0, -1], f, palm)); fingers(q, "r", (34, 36, 20), (12, 10, 10), 0); hang(q, "l", flex=17); return q


def cautious(q, p):
    """Careful, not like a burglar in a cartoon: straighter back, arms nearly hanging."""
    trunk(q, lean=-11, neck=-1, head=5)
    for s in "lr":
        a = q.copy(); hang(a, s, out=11, fwd=7, flex=30, follow=.6)
        for b in range(65):
            if rig().names[b].endswith("_" + s) and rig().names[b].split("_")[0] in FINGERS + ("thumb", "upperarm", "lowerarm", "hand"): q[:, b] = slerp(q[:, b], np.where((a[:, b] * q[:, b]).sum(1, keepdims=True) < 0, -a[:, b], a[:, b]), np.full(len(q), .72))
    return q


def closed(q, p, blend=5):
    """Makes the last frame of a loop equal to the first."""
    gap = np.degrees(2 * np.arccos(np.clip(np.abs((q[0] * q[-1]).sum(-1)), 0, 1))).max(); step = np.degrees(2 * np.arccos(np.clip(np.abs((q[1:] * q[:-1]).sum(-1)), 0, 1))).max()
    if gap > max(4, .6 * step) and gap < 2.2 * step + 4: return np.concatenate([q, q[:1]]), np.concatenate([p, p[:1]])       # the clip stops one frame before its start
    n = min(blend, len(q) - 1); k = np.arange(1, n + 1) / n; dq = qmul(q[0], qinv(q[-1])); dq = np.where(dq[:, 3:] < 0, -dq, dq); q, p = q.copy(), p.copy(); e = p[0] - p[-1]; one = np.tile([0, 0, 0, 1.0], (65, 1))
    for i, u in enumerate(k): j = len(q) - n + i; q[j] = qmul(slerp(one, dq, np.full(65, u)), q[j]); p[j] = p[j] + e * u
    return q, p


# ------------------------------------------------------------------ our own quiet movements
def standing(F, name, **k):
    q, p = rest(F); q, p = stance(q, p, name); trunk(q, lean=2, neck=3, head=-3)
    for s in "lr": hang(q, s, **k)
    return q, p


def own():
    o = {}; m = lambda sec: int(sec * FPS) + 1                                       # noqa: E731
    down = {"l": turn([1, 0, 0], [0, 0, -1], [0, -1, 0], [0, 0, -1]), "r": turn([-1, 0, 0], [0, 0, -1], [0, -1, 0], [0, 0, -1])}          # fingers forward, palm down
    q, p = standing(m(5), "stand-calm"); breathe(q); carry(q, I("head"), axq(Z, 4 * wave(m(5), 1, .1))); o["stand-calm"] = (q, p, 1)
    q, p = standing(m(5), "stand-look-down"); trunk(q, lean=7, neck=16 + wave(m(5)), head=17, shoulders=-2); breathe(q); [hang(q, s, fwd=1) for s in "lr"]; o["stand-look-down"] = (q, p, 1)
    F = m(5); q, p = standing(F, "stand-hands-pockets"); trunk(q, lean=3, neck=4); breathe(q); carry(q, I("head"), axq(Z, 5 * wave(F, 1, .2)))
    for s, g in (("l", 1), ("r", -1)):
        h = turn([g, 0, 0], [0, 0, -1], [-g * .22, -.24, -1], [-g * 1.0, .25, .2]); set_arm(q, p, s, np.stack([p[:, 0] + g * .170, p[:, 1] + .052, .968 + p[:, 2]], 1), (g * .7, .75, -.1), h); fingers(q, s, (10, 12, 8), (-14, 4, 4), 0)
    o["stand-hands-pockets"] = (q, p, 1)
    F = m(3); t = np.clip(np.arange(F) / FPS / 1.1, 0, 1); t = t * t * (3 - 2 * t); q, p = standing(F, "look-over-shoulder"); trunk(q, yaw=30 * t, lean=1, head_yaw=52 * t, neck=-2 * t, head_side=-3 * t); breathe(q, .6); q[:, 0] = qmul(axq(Z, 9 * t), q[:, 0]); q = set_legs(q, p, (.02, .02, 0), (-.02, -.02, 0), 11, -9)
    [hang(q, s, follow=.8) for s in "lr"]; o["look-over-shoulder"] = (q, p, 0)
    F = m(6); q, p = standing(F, "hold-flashlight"); yw = 9 * wave(F) + 4 * wave(F, 2, .2); trunk(q, lean=5, yaw=yw * .5 - 4, neck=4, head_yaw=yw * .7, head=3); breathe(q, .7); hang(q, "l", out=11, fwd=6, flex=24); a = np.radians(yw * 1.1)
    fw = np.stack([np.sin(a), -np.cos(a), -.10 + .05 * wave(F, 1, .35)], 1); fist = turn([-1, 0, 0], [0, 0, -1], fw * [1, 1, .4] + [.18, 0, .05], np.array([.93, .1, -.25])); set_arm(q, p, "r", np.array([-.155, -.36, 1.215]) + fw * [.10, .03, .25] + [0, 0, 0], (-.55, .35, -.9), fist); fingers(q, "r", (62, 78, 48), (18, 22, 24), 0); o["hold-flashlight"] = (q, p, 1)
    F = m(5); q, p = standing(F, "hold-letter"); trunk(q, lean=5, neck=15, head=16 + 1.5 * wave(F, 2), head_yaw=3 * wave(F)); breathe(q, .7)
    for s, g in (("l", 1), ("r", -1)): h = turn([g, 0, 0], [0, 0, -1], [-g * .42, -.62, .42], [-g * .50, .55, .55]); set_arm(q, p, s, np.stack([np.full(F, g * .125), np.full(F, -.285), 1.205 + .004 * wave(F)], 1), (g * .55, .25, -.9), h); fingers(q, s, (26, 34, 22), (24, 18, 14), 0)
    o["hold-letter"] = (q, p, 1)
    F = m(6); q, p = standing(F, "lean-window"); p[:, 0] = -.028 + .004 * wave(F); p[:, 1] = -.03; trunk(q, lean=8, side=-4, neck=4, head=2, head_yaw=-6 + 5 * wave(F, 1, .15)); q[:, 0] = qmul(axq(Y, -2.0), q[:, 0]); set_legs(q, p, (.035, .055, 0), (-.005, -.03, 0), 14, -7); breathe(q, .8); hang(q, "l", fwd=0)
    h = turn([-1, 0, 0], [0, 0, -1], [.12, -.12, 1], [0, -1, -.1]); set_arm(q, p, "r", (-.30, -.36, 1.50), (-.8, .25, -.6), h); fingers(q, "r", (8, 10, 8), (0, 2, 2), 5); o["lean-window"] = (q, p, 1)
    # sitting: a chair of 45 cm; the thighs level, the feet under the knees or a little in front
    sit = -.385

    def chair(F, fy=-.40, w=.03, back=0.0, yw=(8, -8)):
        q, p = rest(F); p[:, 2] = sit; q[:, 0] = axq(X, np.full(F, -back)); set_legs(q, p, (w, fy, 0), (-w, fy + .02, 0), *yw); return q, p
    top = rig().p[0][2] + sit                                                         # height of the pelvis
    F = m(5); q, p = chair(F, back=4); trunk(q, lean=4, neck=5, head=-1); breathe(q); carry(q, I("head"), axq(Z, 4 * wave(F, 1, .2)))
    for s, g in (("l", 1), ("r", -1)): h = turn([g, 0, 0], [0, 0, -1], [-g * .30, -1, -.12], [-g * .15, -.12, -1]); set_arm(q, p, s, (g * .135, -.235, top + .115), (g * .6, .55, -.5), h); fingers(q, s, (12, 18, 12), (4, 6, 6), 3)
    o["sit-calm"] = (q, p, 1)
    F = m(6); q, p = chair(F, -.38, back=0); trunk(q, lean=8, neck=5, head=2 + 1.2 * wave(F, 3)); breathe(q, .6, 2); r = np.random.default_rng(8)
    for s, g in (("l", 1), ("r", -1)):
        jx, jz = .010 * wave(F, 3, .1 * g) + .006 * wave(F, 5, .3), .004 * wave(F, 7, .2 * g); h = qmul(axq(Z, g * 16.0), down[s]); h = qmul(axq(X, 6.0 + 2 * wave(F, 5, .1 * g)), h); set_arm(q, p, s, np.stack([g * .125 + jx, np.full(F, -.365), top + .275 + jz], 1), (g * .55, .35, -.9), h)
        tap = np.zeros((F, 4))
        for k in range(4):
            for c in r.choice(np.arange(2, F - 3), 9 + (k < 2) * 4, replace=False): tap[:, k] += 17 * np.exp(-((np.arange(F) - c) / 1.3) ** 2)
        fingers(q, s, (20, 26, 14), (4, 8, 6), 5, tap); 
    o["sit-desk-type"] = (q, p, 1)
    F = m(6); q, p = chair(F, -.36); trunk(q, lean=16, neck=14, head=16 + 1.5 * wave(F, 1), head_yaw=5 * wave(F, 2)); breathe(q, .7)
    h = turn([1, 0, 0], [0, 0, -1], [-.75, -.65, .02], [.05, .02, -1]); set_arm(q, p, "l", (.20, -.33, top + .245), (.8, .2, -.6), h); fingers(q, "l", (14, 20, 12), (4, 6, 6), 4)
    sl = np.stack([-.155 + .035 * wave(F, 2, .25), -.36 + .012 * wave(F, 1), np.full(F, top + .245)], 1); h = turn([-1, 0, 0], [0, 0, -1], [.45, -.9, -.03], [-.03, .02, -1]); set_arm(q, p, "r", sl, (-.8, .25, -.6), h); fingers(q, "r", (16, 22, 14), (6, 8, 6), 3); o["sit-desk-read"] = (q, p, 1)
    F = m(6); q, p = chair(F, -.36, .07, yw=(14, -14)); trunk(q, lean=36 + 1.2 * wave(F), neck=10, head=10 + 1.5 * wave(F, 1, .2), shoulders=2); breathe(q, .8)
    for s, g in (("l", 1), ("r", -1)): h = turn([g, 0, 0], [0, 0, -1], [-g * .72, -.62, -.22], [-g * .62, .74, -.2]); set_arm(q, p, s, np.stack([np.full(F, g * .088), np.full(F, -.50), np.full(F, top + .050)], 1), (g * .95, .1, -.35), h); fingers(q, s, (34, 40, 20), (10, 14, 10), 0)
    o["sit-bed-edge"] = (q, p, 1)
    # a phone in the right hand, read standing and sitting
    grip = lambda q, s: fingers(q, s, (30, 40, 22), (26, 16, 12), 0)                                          # noqa: E731
    F = m(6); q, p = standing(F, "phone-read"); trunk(q, lean=4, neck=15, head=15 + 1.2 * wave(F, 2), head_yaw=-5); breathe(q, .7); hang(q, "l", flex=17); set_arm(q, p, "r", np.stack([np.full(F, -.115), np.full(F, -.275), 1.165 + .004 * wave(F)], 1), (-.5, .25, -.95), turn([-1, 0, 0], [0, 0, -1], [.42, -.62, .38], [.18, .50, .75])); grip(q, "r"); o["phone-read"] = (q, p, 1)
    F = m(6); q, p = chair(F, -.36, .05, 3); trunk(q, lean=15, neck=14, head=15 + 1.2 * wave(F, 2), head_yaw=-3); breathe(q, .7); set_arm(q, p, "r", np.stack([np.full(F, -.085), np.full(F, -.34), top + .225 + .003 * wave(F)], 1), (-.75, .25, -.8), turn([-1, 0, 0], [0, 0, -1], [.35, -.70, .30], [.18, .42, .80])); grip(q, "r")
    h = turn([1, 0, 0], [0, 0, -1], [-.45, -1, -.10], [-.25, -.05, -1]); set_arm(q, p, "l", (.130, -.250, top + .108), (.7, .5, -.5), h); fingers(q, "l", (14, 20, 12), (4, 6, 6), 3); o["sit-phone-read"] = (q, p, 1)
    # carrying a suitcase, walking with a torch, running away with looks back
    for n, src, first in (("walk-suitcase", "walk", None), ("stand-suitcase", None, None)):
        if src: q, p = (a.copy() for a in clip(src)); q, p = closed(q, p)
        else: q, p = standing(m(5), n); breathe(q)
        F = len(q); trunk(q, side=4, head_side=-3); fingers(q, "l"); hang(q, "r", out=10, fwd=1.5 * wave(F), flex=5, turn_in=4, follow=.1); fingers(q, "r", (62, 80, 45), (20, 24, 20), 0)
        if not src: hang(q, "l")
        o[n] = (q, p, 1)
    q, p = (a.copy() for a in clip("walk-cautious")); cautious(q, p); q, p = closed(q, p); q = np.concatenate([q[:-1], q[:-1], q]); p = np.concatenate([p[:-1], p[:-1], p]); F = len(q); yw = 10 * wave(F); trunk(q, yaw=yw * .4 - 4, head_yaw=yw); a = np.radians(yw * 1.2); P = fk(q, p)
    fw = np.stack([np.sin(a), -np.cos(a), -.12 + .06 * wave(F, 1, .35)], 1); fist = turn([-1, 0, 0], [0, 0, -1], fw * [1, 1, .4] + [.18, 0, .05], np.array([.93, .1, -.25])); set_arm(q, p, "r", P[:, I("spine_03")] + np.array([-.13, -.33, -.06]) + fw * [.10, .03, .2], (-.55, .35, -.9), fist); fingers(q, "r", (62, 78, 48), (18, 22, 24), 0); o["walk-flashlight"] = (q, p, 1)
    q, p = (a.copy() for a in clip("jog")); q, p = closed(q, p); n = 5; q = np.concatenate([q[:-1]] * n + [q[-1:]]); p = np.concatenate([p[:-1]] * n + [p[-1:]]); F = len(q); t = np.arange(F) / (F - 1); b = np.where(t < .62, np.clip((t - .30) / .08, 0, 1), np.clip((.70 - t) / .08, 0, 1)); b = b * b * (3 - 2 * b); trunk(q, yaw=-26 * b, head_yaw=-58 * b, lean=2 * b, head=-3 * b); o["run-look-back"] = (q, p, 1)
    # lying on the back: the mattress is the floor (z = 0), the head towards +y
    F = m(6); q, p = rest(F); b = wave(F); q[:] = axq(X, -90.0); p[:, 2] = -rig().p[0][2] + .118; p[:, 1] = -rig().p[0][1]
    for s, g in (("l", 1), ("r", -1)):
        for k, a in (("thigh_", 4.0), ("calf_", 4.0), ("foot_", 16.0)):
            for n in ((k + s,) if k != "foot_" else (k + s, "ball_" + s, "ball_leaf_" + s)): q[:, I(n)] = qmul(axq(Z, g * a * (1 if k != "foot_" else .0)), qmul(axq(Y, g * a) if k == "foot_" else axq(Y, 0.0), q[:, I(n)]))
        for n in ("foot_", "ball_", "ball_leaf_"): q[:, I(n + s)] = qmul(axq(X, 24.0), q[:, I(n + s)])
    carry(q, I("spine_02"), axq(X, 1.6 * b)); carry(q, I("spine_03"), axq(X, 3 - 2.4 * b)); carry(q, I("neck_01"), axq(X, 12 + .6 * b)); carry(q, I("head"), qmul(axq(Z, 6.0), axq(X, 4.0)))
    h = turn([1, 0, 0], [0, 0, -1], [.25, -1, -.05], [-.2, 0, -1]); set_arm(q, p, "l", (.30, .045, .075), (.9, .1, -.3), h); fingers(q, "l", (16, 22, 14), (4, 6, 6), 4)
    h = turn([-1, 0, 0], [0, 0, -1], [.95, -.25, -.05], [0, -.05, -1]); set_arm(q, p, "r", np.stack([np.full(F, -.12), np.full(F, .20), .262 + .009 * b], 1), (-.9, -.1, -.2), h); fingers(q, "r", (14, 18, 12), (4, 6, 6), 4); o["lie-back"] = (q, p, 1)
    # an armchair: leaning back, the arms on its arms (about 24 cm above the seat)
    F = m(6); q, p = chair(F, -.42, .05, 11, (12, -12)); trunk(q, lean=2, neck=7, head=3, head_yaw=4 * wave(F, 1, .1)); breathe(q)
    for s, g in (("l", 1), ("r", -1)): h = turn([g, 0, 0], [0, 0, -1], [-g * .12, -1, -.22], [-g * .10, .2, -1]); set_arm(q, p, s, (g * .285, -.225, top + .150), (g * .8, .75, -.5), h); fingers(q, s, (20, 26, 14), (4, 6, 6), 3)
    o["sit-armchair"] = (q, p, 1)
    # cross-legged on the floor or a carpet, the hands in the lap
    F = m(6); q, p = rest(F); p[:, 2] = -rig().p[0][2] + .115; q[:, 0] = axq(X, np.full(F, -4.0)); P = fk(q, p); R = rig()
    for s, g, fy in (("l", 1, -.40), ("r", -1, -.30)):
        a, b, c = I("thigh_" + s), I("calf_" + s), I("foot_" + s); e, w = two_bones(P[:, a], np.broadcast_to([-g * .13, fy, .075], (F, 3)), length("thigh_" + s, "calf_" + s), length("calf_" + s, "foot_" + s), np.broadcast_to([g * 1.0, -.55, .10], (F, 3))); kn = np.broadcast_to([g * .5, -.35, .8], (F, 3))
        q[:, a] = turn(unit(R.p[b] - R.p[a]), [0, -1, 0], unit(e - P[:, a]), kn); q[:, b] = turn(unit(R.p[c] - R.p[b]), [0, -1, 0], unit(w - e), kn); f = turn([0, -1, 0], [0, 0, -1], [-g * .80, -.45, -.12], [-g * .25, .45, -.75])
        for n in ("foot_", "ball_", "ball_leaf_"): q[:, I(n + s)] = f
    trunk(q, lean=9, neck=6, head=3 + wave(F, 1, .3), head_yaw=4 * wave(F, 1, .1)); breathe(q)
    for s, g in (("l", 1), ("r", -1)): h = turn([g, 0, 0], [0, 0, -1], [-g * .85, -.50, -.10], [-g * .15, .10, -1]); set_arm(q, p, s, (g * .135, -.215, .255 if g > 0 else .285), (g * .9, .4, -.3), h); fingers(q, s, (22, 28, 16), (6, 8, 6), 2)
    o["sit-cross-legged"] = (q, p, 1)
    # asleep on the left side, knees drawn up a little
    F = m(6); q, p = rest(F); b = wave(F); r = qmul(axq(Y, 84.0), axq(X, -90.0)); q[:] = r; p[:, 2] = -rig().p[0][2] + .19; p[:, 1] = -rig().p[0][1]
    for s, th, ca in (("l", 26.0, 40.0), ("r", 44.0, 62.0)):
        a = qmul(r, axq(X, -th)); q[:, I("thigh_" + s)] = a; q[:, I("calf_" + s)] = qmul(a, axq(X, ca))
        for n in ("foot_", "ball_", "ball_leaf_"): q[:, I(n + s)] = qmul(a, axq(X, ca + 22.0))
    loc = lambda k: qmul(qmul(r, axq(X, k)), qinv(r))                                                       # noqa: E731
    for n, k in (("spine_01", 6.0), ("spine_02", 7.0), ("spine_03", 6.0), ("neck_01", 9.0), ("head", 5.0)): carry(q, I(n), loc(np.full(F, k) - (1.6 * b if n == "spine_03" else 0)))
    carry(q, I("neck_01"), axq(Y, 9.0)); P = fk(q, p); hd = P[0, I("head")]
    set_arm(q, p, "l", hd + [.20, .05, -.085], (.8, -.6, -.1), turn([1, 0, 0], [0, 0, -1], [-.35, .9, .05], [0, .05, 1])); fingers(q, "l", (18, 24, 14), (4, 6, 6), 3)
    set_arm(q, p, "r", np.stack([np.full(F, P[0, I("spine_02"), 0] + .34), np.full(F, P[0, I("spine_02"), 1] + .02), .085 + .002 * b], 1), (.5, -.5, .8), turn([-1, 0, 0], [0, 0, -1], [.85, .30, -.10], [-.05, 0, -1])); fingers(q, "r", (18, 24, 14), (4, 6, 6), 4); o["lie-side"] = (q, p, 1)
    # waking up: from lie-back to sitting in the bed with the legs still on it, then sitting there; the mattress is the floor (z = 0)
    lb = o["lie-back"][0][:1]; F0 = m(5); base = o["lie-back"][1][0]

    def inbed(t, ts, bz):
        """t: how far the trunk is up (F,), ts: how much the back bends forward, bz: breathing."""
        F = len(t); q, p = rest(F); pel = -90 + 66 * t; q[:] = axq(X, pel)[:, None] if np.ndim(pel) else axq(X, pel); p[:] = base; kn = 16 * t
        for s, g in (("l", 1), ("r", -1)):
            th = qmul(axq(Z, np.full(F, g * 5.0)), axq(X, -90.0 - kn)); ca = qmul(axq(Z, np.full(F, g * 5.0)), axq(X, -90.0 + kn * 1.05)); ft = qmul(axq(Z, np.full(F, g * 12.0)), axq(X, -66.0 - 10 * t))
            for n, v in (("thigh_", th), ("calf_", ca), ("foot_", ft), ("ball_", ft), ("ball_leaf_", ft)): q[:, I(n + s)] = v
        trunk(q, lean=ts, neck=12 + bz * .5, head=4 + 2 * bz); return q, p
    F = F0; k = np.arange(F) / (F - 1); e = lambda a, b: sm(a, b, k)                                           # noqa: E731
    up = e(.30, .78); lift = e(.12, .32); q, p = inbed(up, 3 + 30 * up + 9 * lift * (1 - up), np.zeros(F)); carry(q, I("neck_01"), axq(X, 14 * lift * (1 - up))); carry(q, I("head"), axq(Z, 6 * (1 - lift) - 22 * np.exp(-((k - .93) / .05) ** 2)))
    mix = lambda a, b, u: np.asarray(a)[None] * (1 - u[:, None]) + np.asarray(b)[None] * u[:, None]        # noqa: E731
    u = e(.20, .40); wl = mix((.30, .045, .075), (.33, .20, .085), u); wr = mix((-.12, .20, .262), (-.33, .20, .085), u) + np.array([0, 0, .10]) * (np.sin(np.pi * u) ** 2)[:, None]; v = e(.76, .97); wl = wl * (1 - v)[:, None] + np.array([.135, -.27, .375]) * v[:, None]; wr = wr * (1 - v)[:, None] + np.array([-.135, -.29, .375]) * v[:, None]
    hl = [turn([1, 0, 0], [0, 0, -1], *z) for z in (([.25, -1, -.05], [-.2, 0, -1]), ([.35, -1, .10], [0, -.1, -1]), ([-.35, -1, -.25], [-.1, .2, -1]))]; hr = [turn([-1, 0, 0], [0, 0, -1], *z) for z in (([.95, -.25, -.05], [0, -.05, -1]), ([-.35, -1, .10], [0, -.1, -1]), ([.35, -1, -.25], [.1, .2, -1]))]
    three = lambda h: slerp(slerp(np.tile(h[0], (F, 1)), np.tile(h[1], (F, 1)), u), np.tile(h[2], (F, 1)), v)          # noqa: E731
    set_arm(q, p, "l", wl, (.9, .5, -.1), three(hl)); set_arm(q, p, "r", wr, (-.9, .5, -.1), three(hr)); fingers(q, "l", (14, 20, 12), (4, 6, 6), 4); fingers(q, "r", (14, 18, 12), (4, 6, 6), 4); o["wake-up"] = (q, p, 0); end = (q[-1:], p[-1:])
    F = m(6); q, p = inbed(np.ones(F), 33 + 1.2 * wave(F), 1.0 * wave(F, 1, .2)); carry(q, I("head"), axq(Z, 9 * wave(F, 1, .1))); set_arm(q, p, "l", (.135, -.27, .375), (.9, .5, -.1), hl[2]); set_arm(q, p, "r", (-.135, -.29, .375), (-.9, .5, -.1), hr[2]); fingers(q, "l", (14, 20, 12), (4, 6, 6), 4); fingers(q, "r", (14, 18, 12), (4, 6, 6), 4); o["sit-in-bed"] = (q, p, 1)
    return o


def all_moves():
    """{name: (q, p metres of the source, loop, speed)}"""
    o = {}
    for n in LOOPS + ONCE:
        q, p = (a.copy() for a in clip(n))
        if n in STANCE: q, p = stance(q, p, n)
        if n in ARMS: trunk(q, lean=2, neck=2, head=-2); [hang(q, s, out=7 + 2 * (n == "idle-subtle"), flex=13 + 4 * (n == "idle-subtle"), swing=1.2 * wave(len(q), 1, .1 * (s == "l"))) for s in "lr"]
        elif n in HANDS: [fingers(q, s) for s in "lr"]
        if n == "idle-talkingphone": phone(q, p)
        if n == "walk-cautious": cautious(q, p)
        if n in ("sitting-idle",): trunk(q, lean=-6, neck=-1, head=2); on_thighs(q, p)
        if n in LOOPS: q, p = closed(q, p)
        o[n] = (q, p, int(n in LOOPS), abs(walk_speed(q, p)) if n in GOING else 0.0)
    for n, (q, p, l) in own().items(): o[n] = (*(closed(q, p) if l else (q, p)), l, abs(walk_speed(q, p)) if n.startswith(("walk", "run")) else 0.0)
    return o


def ground(actor, q, p, bones=None):
    """Lowest point of an actor's skin over the frames of a movement (metres), to set lying and sitting poses down and to check the feet."""
    from actors_look import leg, skin
    W = actor["weights"]; J = actor["joints"].astype(int); z = []; use = slice(None)
    if bones: b = [actor["bones"].index(x) for x in bones]; use = np.isin(np.take_along_axis(J, W.argmax(1)[:, None], 1)[:, 0], b)
    for f in range(0, len(q), max(1, len(q) // 12)): x, _, _ = skin(actor, q[f], p[f] / leg_length() * leg(actor)); z.append(x[use][:, 2].min())
    return np.array(z)


FREE = {"climb-ladder", "ladder-idle", "mount-idle", "swim-fwd", "swim-idle", "sleeping", "laytoidle", "crawl", *BED, "lie-side", "sit-cross-legged", "driving", "tired-kneeling", "kneel"}
FEET = [f"{b}_{s}" for b in ("foot", "ball", "ball_leaf") for s in "lr"]


def build(actor="man_shirt", check=True, only=None):
    from actors_look import leg, load
    A = load(actor); o = {}; ll = leg_length(); M = all_moves()
    low = ground(A, *M["lie-back"][:2]).min() + .015
    for n in BED: M[n][1][:, 2] -= low * ll / leg(A)
    for n in ("sleeping", "laytoidle", "lie-side", "sit-cross-legged"): M[n][1][:, 2] -= (ground(A, *M[n][:2]).min() + .008) * ll / leg(A)
    rows = []
    if only: o = {k: v for k, v in np.load(LIB / "moves.npz").items() if k.split("/")[0] in M}
    for n, (q, p, l, s) in sorted(M.items()):
        if only and n not in only: continue
        if check and n not in FREE: p = p.copy(); z = ground(A, q, p, FEET); p[:, 2] -= (z.min() + .004 if z.max() - z.min() > .02 else np.median(z) + .003) * ll / leg(A)
        if l and len(q) > 2: q, p = q[:-1], p[:-1]                                      # the engine goes from the last frame to the first by itself
        o[f"{n}/q"] = qnorm(q).astype("f4"); o[f"{n}/p"] = (p / ll).astype("f4"); o[f"{n}/fps"] = np.float32(FPS); o[f"{n}/loop"] = np.int32(l); o[f"{n}/speed"] = np.float32(s); z = ground(A, q, p, FEET) if check else np.zeros(1)
        rows.append((n, (len(q) - 1 + l) / FPS, l, s, z.min(), z.max()))
    np.savez(LIB / "moves.npz", **o); return rows
