"""The language of the film scripts (pipeline/film3d/films/<id>.py): shots, camera, actors, things, light, pictures, texts. See docs/story_films/ENGINE.md.

    from script import *
    FILM = dict(id="k02", audio="...", duration=..., shots=[
        Shot(0.0, "hacker_room", "desk", cam=Cam(push=.25, look=(0, .02)), focus="hero", aperture=1.2, levels={"screen": flicker(1, .15), "lamp": 0, "moon": 1},
             actors=[Actor("man_hoodie", at=(0, 1.1), face=180, do="sit-desk-type", id="hero")]), ...])
Times inside a shot count from its start. Numbers: metres, degrees, seconds. Everything is a pure function of the time (no randomness without a seed).
"""
import json
import math
from pathlib import Path

import numpy as np

import engine as eg

ROOT = eg.ROOT
rad = math.radians


# ------------------------------------------------------------------ curves
def ease(x):
    x = min(max(x, 0.0), 1.0); return x * x * x * (x * (6 * x - 15) + 10)


def soft(x):
    """Starts gently and never quite stops: for camera moves that last the whole shot."""
    x = min(max(x, 0.0), 1.0); return .75 * x + .25 * ease(x)


def noise(t, seed=0, hz=1.0):
    """Smooth random curve about -1..1."""
    x = t * hz + seed * 17.31; i = math.floor(x); f = x - i; f = f * f * (3 - 2 * f); h = lambda n: math.sin(n * 127.1 + seed * 311.7) * 43758.5453 % 1.0 * 2 - 1   # noqa: E731
    return h(i) * (1 - f) + h(i + 1) * f


def keys(*k):
    """Value over time from (time, value) points, eased between them: keys((0, 0), (2, 1))."""
    def f(t):
        if t <= k[0][0]:
            return k[0][1]
        for (a, va), (b, vb) in zip(k[:-1], k[1:]):
            if t < b:
                return va + (vb - va) * ease((t - a) / max(b - a, 1e-6))
        return k[-1][1]
    return f


def flicker(v=1.0, amount=.2, hz=9, seed=1):
    return lambda t: v * (1 - amount * (.5 + .5 * noise(t, seed, hz)) * (.6 + .4 * noise(t, seed + 5, hz * .23)))


def failing(v=1.0, seed=1, hz=5):
    """A lamp that is dying: mostly on, dips and short blackouts."""
    return lambda t: v * (1.0 if noise(t, seed, hz) > -.35 else .12 + .3 * max(noise(t, seed + 3, hz * 5), 0))


def fire(v=1.0, seed=1):
    return lambda t: v * (.82 + .13 * noise(t, seed, 7) + .1 * noise(t, seed + 9, 2.3))


def tv(v=1.0, seed=1):
    return lambda t: v * (.75 + .3 * noise(math.floor(t * 1.1 + noise(t, seed, .4)) * 3.7, seed, 1.0) + .05 * noise(t, seed, 14))


def lightning(*times, v=1.0):
    def f(t):
        s = 0.0
        for q in times:
            d = t - q; s += 0 if d < 0 else math.exp(-d * 9) + .8 * (math.exp(-(d - .16) * 7) if d > .16 else 0)
        return v * s
    return f


def val(x, t):
    return x(t) if callable(x) else x


# ------------------------------------------------------------------ turns
def qmul(a, b):
    ax, ay, az, aw = np.moveaxis(np.asarray(a), -1, 0); bx, by, bz, bw = np.moveaxis(np.asarray(b), -1, 0)
    return np.stack([aw * bx + ax * bw + ay * bz - az * by, aw * by - ax * bz + ay * bw + az * bx, aw * bz + ax * by - ay * bx + az * bw, aw * bw - ax * bx - ay * by - az * bz], -1)


def qaxis(ax, deg):
    a = np.asarray(ax, float); a = a / max(np.linalg.norm(a), 1e-9); s = math.sin(rad(deg) / 2); return np.array([*(a * s), math.cos(rad(deg) / 2)])


def qmat(q):
    x, y, z, w = np.moveaxis(np.asarray(q), -1, 0); return np.stack([np.stack([1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)], -1), np.stack([2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)], -1), np.stack([2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)], -1)], -2)


def qmix(a, b, k):
    s = np.sign((a * b).sum(-1, keepdims=True)); s[s == 0] = 1; q = a * (1 - k) + b * s * k; return q / np.linalg.norm(q, axis=-1, keepdims=True)


def qfrom(a, b):
    """The turn that brings direction a to direction b."""
    a, b = a / np.linalg.norm(a), b / np.linalg.norm(b); q = np.array([*np.cross(a, b), 1 + a @ b]); return q / max(np.linalg.norm(q), 1e-9)


def place(at, rz=0.0, tilt=(0, 0), s=1.0):
    M = np.eye(4); M[:3, :3] = qmat(qmul(qaxis((0, 0, 1), rz), qmul(qaxis((1, 0, 0), tilt[0]), qaxis((0, 1, 0), tilt[1])))) * (np.asarray(s) if not np.isscalar(s) else s); M[:3, 3] = at; return M


# ------------------------------------------------------------------ camera
class Cam:
    """How the film camera leaves the place of the plate: metres along its own right, up and forward axes. `push` forward, `truck` right, `rise` up over the whole shot (soft curve), `start` = (right, up, forward) at the beginning;
    `look` = (right, up) metres the aim drifts at the distance of the focus; `zoom` (from, to) narrows the view; `hand` = how much the hand shakes; `roll` degrees from -> to; `move` = a function t -> (right, up, forward) in place of push/truck/rise.
    `leash` (set by tear.py --fix, films/<film>.leash.json): the part of the way the camera really goes, where the plate has no picture further on; the lens narrows instead, so that the people keep their size."""
    leash = 1.0

    def __init__(s, push=0.0, truck=0.0, rise=0.0, start=(0, 0, 0), look=(0, 0), aim=(0, 0), zoom=(1.0, 1.0), hand=.25, roll=(0, 0), move=None, curve=soft, till=None):
        s.push, s.truck, s.rise, s.start, s.look, s.aim, s.zoom, s.hand, s.roll, s.move, s.curve, s.till = push, truck, rise, start, look, aim, zoom, hand, roll, move, curve, till

    def at(s, pl, t, d, dist, seed):
        k = s.curve(t / (s.till or d)); a = np.array(s.start, float) + np.array([s.truck, s.rise, s.push]) * k if s.move is None else np.array(s.start, float) + np.array(s.move(t)); h = s.hand; near = 1.0
        if s.leash < 1:
            b = a * s.leash; near = min(max(dist - a[2], .3) / max(dist - b[2], .3), 1.0); a = b
        a = a + np.array([noise(t, seed, .45) * .011, noise(t, seed + 1, .55) * .008, noise(t, seed + 2, .3) * .006]) * h; aim = np.array(s.aim, float) + np.array(s.look) * k + np.array([noise(t, seed + 3, .5), noise(t, seed + 4, .6)]) * .006 * h * dist
        p = pl.p + pl.r * a[0] + pl.u * a[1] + pl.f * a[2]; tg = pl.p + pl.f * dist + pl.r * aim[0] + pl.u * aim[1]; z = (s.zoom[0] + (s.zoom[1] - s.zoom[0]) * k) * near; return p, tg - p, 2 * math.degrees(math.atan(pl.th * z))


def follow(cam, **k):
    return cam


# ------------------------------------------------------------------ people
class Moves:
    d = None

    @classmethod
    def get(c, n, kind="moves"):
        if c.d is None:
            c.d = {}
        if kind not in c.d:
            c.d[kind] = np.load(eg.LIB / f"{kind}.npz"); c.c = getattr(c, "c", {})
        if (kind, n) not in c.c:
            z = c.d[kind]
            if f"{n}/q" not in z.files:
                raise KeyError(f"no movement {n!r}")
            c.c[kind, n] = dict(q=z[f"{n}/q"].astype(float), p=z[f"{n}/p"].astype(float), fps=float(z[f"{n}/fps"]), loop=bool(z[f"{n}/loop"]), speed=float(z[f"{n}/speed"]))
        return c.c[kind, n]

    @staticmethod
    def at(m, t):
        n = len(m["q"]); x = t * m["fps"]
        if n == 1:
            return m["q"][0], m["p"][0]
        if m["loop"]:
            x = x % n; i = int(x); j = (i + 1) % n
        else:
            x = min(max(x, 0), n - 1.001); i = int(x); j = i + 1
        return qmix(m["q"][i], m["q"][j], x - i), m["p"][i] * (1 - x + i) + m["p"][j] * (x - i)


class Actor:
    """do = a movement, or a list of (time, movement[, (x, y) to go to | {"face": deg, "rate": 1.0, "from": s}]). A movement with a place walks there and then the next line begins when its time comes.
    at (x, y) or (x, y, z); face: degrees (0 = towards -y, 90 = towards +x) ; look: point | "camera" (never the lens itself: a little beside it) | [(t, point or None), ...]; hold: {"hand_r": ("phone", grip name or None)}; lift: metres up (chair higher than the movement's)."""

    def __init__(s, name, at=(0, 0), face=0.0, do="idle-subtle", look=None, hold=None, id=None, lift=0.0, scale=1.0, phase=None, tint=None, rate=1.0, bend=None, kind="moves", soft=1.0, casts=True, lean=0.0, arms=None):
        s.name, s.p0, s.face, s.look, s.hold, s.id, s.lift, s.scale, s.tint, s.rate, s.bend, s.kind, s.soft, s.casts, s.lean, s.arms = name, at, face, look, hold or {}, id or name, lift, scale, tint or {}, rate, bend or {}, kind, soft, casts, lean, arms or {}
        s.do = [(0.0, do)] if isinstance(do, str) else [tuple(q) for q in do]; s.phase = (sum(map(ord, s.id)) % 13) * .37 if phase is None else phase; s.body = None

    def _plan(s):
        """[(t0, movement, from, to, facing before, facing after, seconds of the way)]"""
        if hasattr(s, "plan"):
            return s.plan
        P = np.array([*s.p0, 0.0][:3], float); F = float(s.face); out = []
        for q in s.do:
            t0, mv = q[0], q[1]; a = q[2] if len(q) > 2 else None; o = a if isinstance(a, dict) else {}; to = np.array([*a, P[2]][:3], float) if isinstance(a, (tuple, list)) else (np.array([*o["to"], P[2]][:3], float) if "to" in o else None); m = Moves.get(mv, s.kind); f1 = F; dur = 0.0
            if to is not None:
                d = to - P; L = np.hypot(d[0], d[1]); f1 = math.degrees(math.atan2(d[0], -d[1])); sp = max(m["speed"], .2) * s.scale * s.rate * o.get("rate", 1.0); dur = L / sp
            elif "face" in o:
                f1 = o["face"]; dur = o.get("turn", .8)
            f1 = F + (f1 - F + 180) % 360 - 180; out.append((t0, mv, P.copy(), to if to is not None else P.copy(), F, f1, dur, o)); P = to if to is not None else P; F = o.get("then", f1) if to is not None else f1
        s.plan = out; return out

    def state(s, t):
        """Turns of the bones, pelvis, place and facing at a time."""
        pl = s._plan(); k = max([i for i, q in enumerate(pl) if q[0] <= t], default=0)

        def one(i):
            t0, mv, a, b, f0, f1, dur, o = pl[i]; m = Moves.get(mv, s.kind); x = max(t - t0, 0.0); going = dur > 0 and np.linalg.norm(b - a) > 1e-3; sp = s.rate * o.get("rate", 1.0)
            q, p = Moves.at(m, (min(x, dur) if going else x) * sp + (s.phase if m["loop"] and not going else o.get("from", 0.0)))
            w = min(x / dur, 1.0) if going else 0.0; pos = a + (b - a) * w; tr = min(x / (.55 if going else max(dur, .01)), 1.0); return q, p, pos, f0 + (f1 - f0) * ease(tr), (going and x >= dur)
        q, p, pos, f, done = one(k)
        if done:                                                   # arrived before the next line: stands
            x = min((t - pl[k][0] - pl[k][6]) / .4, 1.0); m = Moves.get("idle-subtle", s.kind) if s.kind == "moves" else Moves.get("idle", s.kind); q1, p1 = Moves.at(m, t + s.phase); q, p = qmix(q, q1, ease(x)), p + (p1 - p) * ease(x)
        b = .45
        if k > 0 and t - pl[k][0] < b:
            q0, p0, pos0, f_0, _ = one(k - 1); e = ease((t - pl[k][0]) / b); q, p = qmix(q0, q, e), p0 + (p - p0) * e; f = f_0 + ((f - f_0 + 180) % 360 - 180) * e; pos = pos if pl[k][6] > 0 else pos0 + (pos - pos0) * e
        return q, p, pos, f

    def world(s, t, cam=None):
        m = s.body.m; B = m.bones; ix = {n: i for i, n in enumerate(B)}; q, p, pos, f = s.state(t); q = q.copy(); par = m.parents; X = place(pos + [0, 0, s.lift], f, s=s.scale)

        def turn(bone, dq):
            i = ix[bone]
            for j in range(len(B)):
                k = j
                while k >= 0 and k != i:
                    k = par[k]
                if k == i:
                    q[j] = qmul(dq, q[j])
        if "spine_03" in ix:
            b = math.sin(t * 1.55 + s.phase * 3) * .7; turn("spine_02", qaxis((1, 0, 0), b * .7 + s.lean)); turn("neck_01", qaxis((1, 0, 0), -b * .5 - s.lean * .6))
        for bone, r in s.bend.items():                              # extra turns: {"spine_02": (x, y, z degrees) or function}
            r = val(r, t)
            for ax, d in zip(np.eye(3), r):
                if d:
                    turn(bone, qaxis(ax, d))
        rest = m.rest[:, :3, 3]; leg = rest[ix["pelvis"]][2] if "pelvis" in ix else rest[:, 2].max()

        def joints():
            P = np.zeros((len(B), 3)); order = s.__dict__.setdefault("_ord", sorted(range(len(B)), key=lambda i: s._depth(par, i)))
            R = qmat(q)
            for i in order:
                P[i] = rest[i] if par[i] < 0 else P[par[i]] + R[par[i]] @ (rest[i] - rest[par[i]])
                if B[i] == "pelvis" or (par[i] < 0 and "pelvis" not in ix):
                    P[i] = P[i] + p * leg
            return P, R
        P, R = joints(); tg = s._look(t, cam)
        if tg is not None and "head" in ix:
            w, pt = tg; h = P[ix["head"]] + [0, 0, .1]; loc = np.linalg.inv(X) @ np.array([*pt, 1.0]); d = loc[:3] - h; body = R[ix["spine_03"]] @ np.array([0, -1.0, 0]); yb = math.degrees(math.atan2(body[0], -body[1])); yaw = (math.degrees(math.atan2(d[0], -d[1])) - yb + 180) % 360 - 180; pit = math.degrees(math.atan2(d[2], math.hypot(d[0], d[1])))
            yaw, pit = np.clip(yaw, -68, 68), np.clip(pit, -38, 32); a = rad(yaw + yb); want = np.array([math.sin(a) * math.cos(rad(pit)), -math.cos(a) * math.cos(rad(pit)), math.sin(rad(pit))]); cur = R[ix["head"]] @ np.array([0, -1.0, 0]); full = qfrom(cur, want); idq = np.array([0, 0, 0, 1.0])
            half = qmix(idq[None], full[None], .42 * w)[0]; turn("neck_01", half); cur2 = qmat(q[ix["head"]]) @ np.array([0, -1.0, 0]); turn("head", qmix(idq[None], qfrom(cur2, want)[None], w)[0]); P, R = joints()
        G = np.tile(np.eye(4), (len(B), 1, 1)); G[:, :3, :3] = R @ m.rest[:, :3, :3]; G[:, :3, 3] = P; s.G, s.X, s.ix = G, X, ix; return G, X

    @staticmethod
    def _depth(par, i):
        n = 0
        while par[i] >= 0:
            i = par[i]; n += 1
        return n

    def _look(s, t, cam):
        L = s.look
        if L is None:
            return None
        if not isinstance(L, list):
            L = [(0.0, L)]
        k = max([i for i, q in enumerate(L) if q[0] <= t], default=None)
        if k is None:
            return None
        pt = lambda v: None if v is None else np.array((cam[0] + np.array([0, 0, -.12])) if isinstance(v, str) else val(v, t), float)   # noqa: E731
        a, b = pt(L[k][1]), pt(L[k - 1][1]) if k else None; x = ease((t - L[k][0]) / .7) if k else 1.0
        if a is None:
            return None if b is None or x >= 1 else (1 - x, b)
        return (x, a) if k and b is None else (1.0, a if b is None else b + (a - b) * x)

    def bone(s, name):
        return s.X @ s.G[s.ix[name]]


GRIPS = json.loads((Path(__file__).parent / "grips.json").read_text()) if (Path(__file__).parent / "grips.json").exists() else {}


class Thing:
    """A mesh of the library that is not part of the plate: a door, a phone, a car. at / rz / tilt may be functions of the time; `on` = (actor id, bone, matrix 4x4 | grip name) carries it; `pics` = {part: picture function or path}; `emit` = {part: strength}."""

    def __init__(s, name, at=(0, 0, 0), rz=0.0, tilt=(0, 0), s_=1.0, on=None, pics=None, emit=None, tint=None, show=None, casts=True, soft=1.0, id=None, r=None, blob=None):
        s.blob = blob                                              # dark places where it stands on the ground: [(x, y, z, radius)] of its own, two or three
        s.name, s.at, s.rz, s.tilt, s.s, s.on, s.pics, s.emit, s.tint, s.show, s.casts, s.soft, s.id, s.r = name, at, rz, tilt, s_, on, pics or {}, emit or {}, tint or {}, show, casts, soft, id or name, r; s.body = None

    def matrix(s, t, actors):
        if s.on:
            a, bone, g = s.on; g = np.array(GRIPS[g]) if isinstance(g, str) else g; return actors[a].bone(bone) @ g
        return place(val(s.at, t), val(s.rz, t), val(s.tilt, t), val(s.s, t))


class Pic:
    """A flat picture in the place (screen, letter, map, poster): four corners from the set (`on` = its name) or centre + size + rz + tilt; img = function(t) -> (key, PIL image) or a file; emit = its brightness (0: it is lit by the lamps)."""

    def __init__(s, img, on=None, at=(0, 0, 0), size=(1, 1), rz=0.0, tilt=(0, 0), emit=0.0, casts=False, show=None, tint=(1, 1, 1)):
        s.img, s.on, s.at, s.size, s.rz, s.tilt, s.emit, s.casts, s.show, s.tint = img, on, at, size, rz, tilt, emit, casts, show, tint; s.id = f"pic{id(s)}"; s.body = None


class Shot:
    def __init__(s, t, set, plate, cam=None, actors=(), things=(), pics=(), levels=None, focus=None, aperture=.9, fog=0.0, haze=0.0, haze_col=(.0, .0, .0), grade=None, fade=None, join="cut", lamps=(), over=None, note="", **more):
        s.t, s.set, s.plate, s.cam, s.actors, s.things, s.pics, s.levels, s.focus, s.aperture, s.fog, s.haze, s.haze_col, s.grade, s.fade, s.join, s.lamps, s.over, s.note, s.more = t, set, plate, cam or Cam(), list(actors), list(things), list(pics), levels or {}, focus, aperture, fog, haze, haze_col, grade, fade, join, list(lamps), over, note, more


class Film:
    def __init__(s, E, mod):
        s.E, s.m = E, mod; F = mod.FILM; s.F = F; s.shots = F["shots"]; s.duration = float(F["duration"]); s.places = {}; s.warned = set()
        for i, q in enumerate(s.shots):
            q.i = q.more.get("seed", i); q.d = (s.shots[i + 1].t if i + 1 < len(s.shots) else s.duration) - q.t; assert q.d > 0, f"shot {i} at {q.t}"

    def place(s, q):
        k = (q.set, q.plate)
        if k not in s.places:
            if len(s.places) > 1:                                   # keep the memory small: the oldest place goes
                o = s.places.pop(next(iter(s.places)))
                for L in o.layers:
                    [x["A"].release() for x in (L, L["near"]) if x and x["A"]]
                for t in o.pics.get("tex", []):
                    t.release()
            s.places[k] = eg.Place(s.E, *k)
        return s.places[k]

    def moment(s, q, t):
        """The state of shot q at t seconds from its start."""
        E = s.E; pl = s.place(q); A = {a.id: a for a in q.actors}; bodies = []
        lv, mv = {}, []
        for g in pl.groups:
            v = q.levels.get(g, 1.0)
            if callable(v):
                mv.append(g)
            v = val(v, t); lv[g] = (v,) * 3 if np.isscalar(v) else tuple(v)
        for a in q.actors:
            a.body = a.body or eg.Body(E, a.name)
        foc = lambda: None   # noqa: E731
        dist0 = float(np.linalg.norm(np.array(q.actors[0].state(0)[2]) + [0, 0, 1.2] - pl.p)) if q.actors else 3.0; dist = q.more.get("dist") or (abs((np.array(q.actors[0].state(0)[2]) + [0, 0, 1.2] - pl.p) @ pl.f) if q.actors else 3.0)
        cam = q.cam.at(pl, t, q.d, max(dist, .5), q.i)
        for a in q.actors:
            G, X = a.world(t, cam); c = X[:3, 3] + [0, 0, .95 * a.scale]; feet = [a.bone(b)[:3, 3] for b in ("foot_l", "foot_r") if b in a.ix]; bl = [(*(f + [0, 0, -.07])[:3], .2 * a.scale) for f in feet if f[2] < pl.floor + .3]
            bodies.append(dict(body=a.body, bones=G, X=X, at=a.bone("spine_02")[:3, 3] if "spine_02" in a.ix else c, blobs=bl, tint=a.tint, soft=a.soft, casts=a.casts, r=1.05 * a.scale))
        T = list(q.things)
        for a in q.actors:
            for bone, h in a.hold.items():
                n, g = h if isinstance(h, tuple) else (h, h); key = (a.id, bone, n)
                th = s.__dict__.setdefault("_held", {}).setdefault((q.i, key), Thing(n, on=(a.id, bone, g or n))); T.append(th)
        for h in T:
            if h.show and not val(h.show, t):
                continue
            h.body = h.body or eg.Body(E, h.name); X = h.matrix(t, A); m = h.body.m; c = (X @ np.array([*(m.lo + m.hi) / 2, 1]))[:3]; b = dict(body=h.body, X=X, at=c, tint=h.tint, emit={k: val(v, t) for k, v in h.emit.items()}, soft=h.soft, casts=h.casts, r=h.r or float(np.linalg.norm((m.hi - m.lo) * np.linalg.norm(X[:3, 0]))) / 2)
            if h.pics:
                b["skins"] = {k: s.skin(v, t) for k, v in h.pics.items()}
            if h.blob:
                b["blobs"] = [(*(X @ np.array([*q[:3], 1.0]))[:3].tolist(), q[3]) for q in h.blob]
            bodies.append(b)
        for h in q.pics:
            if h.show and not val(h.show, t):
                continue
            h.body = h.body or eg.Body(E, "_quad")
            if h.on:
                c = np.array(pl.screens[h.on]); X = np.eye(4); X[:3, 0], X[:3, 2] = (c[1] - c[0]) * 1.02, (c[3] - c[0]) * 1.03; X[:3, 1] = -np.cross(X[:3, 0], X[:3, 2]) / max(np.linalg.norm(X[:3, 0]) * np.linalg.norm(X[:3, 2]), 1e-9); X[:3, 3] = c.mean(0) - X[:3, 1] * .003
            else:
                X = place(val(h.at, t), val(h.rz, t), val(h.tilt, t)); X[:3, 0] *= val(h.size, t)[0]; X[:3, 2] *= val(h.size, t)[1]
            bodies.append(dict(body=h.body, X=X, at=X[:3, 3], skins={"face": s.skin(h.img, t)}, emit={"face": val(h.emit, t) / pl.exposure}, casts=h.casts, tint={"face": h.tint}, r=.5))
        f = val(q.focus, t) if callable(q.focus) else q.focus
        if f is None or isinstance(f, str):
            a = A.get(f) or (q.actors[0] if q.actors else None); f = a.bone("head")[:3, 3] if a is not None and "head" in a.ix else (a.X[:3, 3] + [0, 0, .5] if a is not None else dist)
        if np.isscalar(f) and not callable(q.focus) and q.cam.move is None and s.F.get("focus_moves") is not True:          # a number = the distance at the start: what is sharp stays sharp when the camera pushes in
            c0 = q.cam.at(pl, 0.0, q.d, max(dist, .5), q.i); f = np.array(c0[0]) + np.array(c0[1]) / np.linalg.norm(c0[1]) * float(f)
        z = float(f) if np.isscalar(f) else float((np.array(f) - cam[0]) @ (cam[1] / np.linalg.norm(cam[1])))
        S = dict(t=q.t + t, place=pl, cam=cam, levels=lv, moving=mv, bodies=bodies, focus=max(z, .2), aperture=val(q.aperture, t), fog=val(q.fog, t), haze=val(q.haze, t), haze_col=q.haze_col, grade=q.grade or s.F.get("grade") or {}, exposure=pl.exposure * val(q.more.get("expose", 1.0), t), lamps=[val(l, t) for l in q.lamps], fade=val(q.fade, t) if q.fade is not None else 1.0)
        for k in ("bloom", "vignette", "grain", "fill", "bounce", "flash", "glow_from"):
            if k in q.more or k in s.F.get("look", {}):
                S[k] = val(q.more.get(k, s.F.get("look", {}).get(k)), t)
        return S

    def skin(s, v, t):
        c = s.__dict__.setdefault("_skins", {})
        if callable(v):
            key, im = v(t)
        else:
            key, im = str(v), None
        if key not in c:
            from PIL import Image
            im = im() if callable(im) else (im or Image.open(ROOT / v)); im = im.convert("RGBA").transpose(Image.FLIP_TOP_BOTTOM); x = s.E.gl.texture(im.size, 4, im.tobytes()); x.build_mipmaps(); import moderngl
            x.filter = (moderngl.LINEAR_MIPMAP_LINEAR, moderngl.LINEAR); x.anisotropy = 4.0
            if len(c) > 40:
                c.pop(next(iter(c))).release()
            c[key] = x
        else:
            c[key] = c.pop(key)                                   # used now = the last to go (a picture still in this frame must not be released)
        return c[key]

    def draw(s, t):
        i = max([k for k, q in enumerate(s.shots) if q.t <= t + 1e-6], default=0); q = s.shots[i]; S = s.moment(q, t - q.t); n = s.shots[i + 1] if i + 1 < len(s.shots) else None
        if q.join.startswith("dip"):                               # dip to black at the start of this shot: "dip.6"
            S["fade"] *= ease((t - q.t) / float(q.join[3:] or .6))
        if n is not None and n.join.startswith("dip"):
            S["fade"] *= ease((n.t - t) / float(n.join[3:] or .6))
        if t > s.duration - .8:
            S["fade"] *= ease((s.duration - t) / .8)
        s.E.picture(S)
        for f in ([q.over] if callable(q.over) else q.over or []):
            f(s.E, t - q.t, q.d)
        for f in s.F.get("over", []):                              # texts of the whole film: captions, title, brand
            f(s.E, t, s.duration)
