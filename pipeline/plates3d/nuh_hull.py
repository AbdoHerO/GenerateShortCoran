"""The ship of Nuh, peace be upon him (Parts 3-7): one model, in the three states of its building (11:37-38) and finished (54:13).

What the sources tell is only this: a ship of planks and nails (54:13, Al-Muyassar), that he built it, and that he, those with him and the pairs
were carried in it. So: planks, ribs, nails, a deck, nothing else. No mast, sail, oar, rudder, flag, name, paint, carving, house or window. Its shape and size
are not known: a plain hull, both ends alike, and EVERY picture cuts it by the frame. It must never look like ship3d.py (the trading ship).

    import nuh_hull
    nuh_hull.hull(s, x, y, heading, state="keel" | "ribs" | "planks" | "whole", z=0.0, near="ship", far="ship")
  x, y, z    middle of the keel and the height of its underside; heading: degrees, 0 = the bow to +x, 90 = to +y
  near, far  layers of its port half and its starboard half (two layers when the camera looks through the ribs)
  Returns nothing: everything is added to the layers.
    world(lx, ly, lz, x, y, heading, z)      ship coordinates (forward, to port, up from the underside of the keel) -> world
    deck_z(lx)                               height of the deck; the lights stand on it
Ship coordinates in metres. Nothing here may be shown whole, and no number of it is ever told.
"""
import math

import numpy as np
from mathutils import Matrix

import ship3d as sh
from lib3d import bpy, srgb

KEEL, B, H = 0.62, 5.9, 7.4                                                    # height of the keel timber, half the beam, the side amidships above the keel
V = [0, .035, .085, .145, .21, .28, .355, .43, .505, .58, .655, .73, .805, .87, .935, 1.0]      # the planks, from the keel up
FR = np.linspace(-.955, .955, 47)                                              # the ribs
UP = {"planks": 9}                                                             # how many planks are already on
SH = {}


def zs(u):
    return KEEL + H + 1.25 * np.abs(u) ** 2.6


def X(u, v):
    return u * (19.0 + 3.2 * np.asarray(v, float) ** .85)


def shell(u, v):
    u, v = np.broadcast_arrays(np.asarray(u, float), np.asarray(v, float))
    w = np.clip(1 - np.abs(u) ** 3.3, 0, 1) ** .74
    return np.stack([X(u, v), B * np.clip(1 - (1 - v) ** 2.7, 0, 1) ** .56 * w, KEEL + (zs(u) - KEEL) * v], -1)


def normal(u, v):
    e = 1e-3; u, v = np.broadcast_arrays(np.asarray(u, float), np.asarray(v, float))
    a = shell(np.clip(u + e, -.999, .999), v) - shell(np.clip(u - e, -.999, .999), v); b = shell(u, np.clip(v + e, .006, 1)) - shell(u, np.clip(v - e, .003, 1))
    n = np.cross(b, a); n = n / np.maximum(np.linalg.norm(n, axis=-1, keepdims=True), 1e-9)
    return n * np.where(n[..., 1:2] < 0, -1, 1)


def deck_z(x):
    return KEEL + H - 1.15 + .55 * np.abs(np.asarray(x, float) / 21.0) ** 2.6


_U = np.linspace(-.999, .999, 401)


def deck_half(x):
    v = (deck_z(X(_U, .85)) - KEEL) / (zs(_U) - KEEL); p = shell(_U, v); return np.interp(x, p[:, 0], p[:, 1], left=0, right=0)


def _matrix(x, y, heading, z):
    return Matrix.Translation((x, y, z)) @ Matrix.Rotation(math.radians(heading), 4, "Z")


def world(lx, ly, lz, x, y, heading, z=0.0):
    a = math.radians(heading); return (x + lx * math.cos(a) - ly * math.sin(a), y + lx * math.sin(a) + ly * math.cos(a), z + lz)


# ------------------------------------------------------------------ parts (side: 1 port, -1 starboard)
def _keel(m, rg):
    for a, b in ((-19.2, -7.1), (-7.0, 6.2), (6.3, 19.2)):                     # three lengths, scarfed
        sh.beam(m, [(q, 0, KEEL / 2 - .02) for q in np.linspace(a, b, 8)], (0, 1, 0), (0, 0, 1), .44, KEEL, span=14)
    for e in (-1, 1):                                                           # the posts at both ends
        v = np.linspace(.0, 1.045, 16); p = np.stack([X(e, np.minimum(v, 1)) + e * (.16 + .5 * np.maximum(v - 1, 0)), 0 * v, KEEL * .5 + (zs(1.0) - KEEL * .5) * v], -1); t = np.gradient(p, axis=0); t /= np.linalg.norm(t, axis=1, keepdims=True); n = np.stack([t[:, 2], 0 * v, -t[:, 0]], -1)
        sh.beam(m, p, (0, 1, 0), n, .40, .58 - .10 * v, span=10)
        q = np.linspace(0, 1, 7); sh.beam(m, np.stack([e * (19.45 - 3.3 * q), 0 * q, KEEL + .16 + 1.45 * (1 - q) ** 2.2], -1), (0, 1, 0), (0, 0, 1), .34, .40 * (1 - .4 * q), span=6)      # the knee inside


def _ribs(m, side, rg, ids=None):
    """Curved timbers from the keel to the top, each of three pieces laid side by side; they follow the shell from inside."""
    for i, u in enumerate(FR):
        if ids is not None and i not in ids:
            continue
        for j, (a, b, o) in enumerate(((.0, .46, 0), (.34, .80, 1), (.66, 1.0 + .015 * rg.random(), 0))):
            v = np.linspace(a, min(b, 1.0), 12); uu = u + (.0085 if o else 0); P = shell(np.full(12, uu), v); N = normal(np.full(12, uu), np.maximum(v, .01)); P = P - N * .19; P[:, 1] = np.maximum(P[:, 1], .0); t = np.gradient(P, axis=0); t /= np.linalg.norm(t, axis=1, keepdims=True); w = np.cross(N, t)
            q = np.array([1, side, 1]); sh.beam(m, P * q, w * q, N * q, .20, .34 - .08 * v, span=6)
        if (ids is None or i in ids) and abs(u) < .74:
            P = shell(u, .012); y = min(1.6, .8 * float(shell(u, .08)[1])); sh.beam(m, [(X(u, 0) + .20, side * k * y, KEEL + .16 + .10 * k ** 2) for k in (0, .33, .66, 1)], (1, 0, 0), (0, 0, 1), .20, .30, span=5)      # the floor timber


def _batten(m, side, v0, w=.16, u0=-.985, u1=.985):
    """A long flexible board that holds the ribs in their places."""
    u = np.linspace(u0, u1, 46); v = np.full(46, v0); P = shell(u, v); N = normal(u, v); q = np.array([1, side, 1]); t = np.gradient(P, axis=0); t /= np.linalg.norm(t, axis=1, keepdims=True)
    sh.beam(m, (P + N * .035) * q, np.cross(N, t) * q, N * q, w, .07, span=16)


def _planks(m, h, side, rg, upto, ragged=False):
    """The shell: planks end to end on the ribs, two nails in every rib. ragged: the last ones on are short."""
    for k in range(upto):
        cut = [-.992] + [float(FR[i]) for i in range(len(FR)) if (i + 4 * k) % 9 == 3] + [.992]; cut = [c for j, c in enumerate(cut) if j in (0, len(cut) - 1) or (abs(c - cut[0]) > .07 and abs(c - cut[-1]) > .07)]
        for a, b in zip(cut[:-1], cut[1:]):
            if ragged and k >= upto - 3 and rg.random() < (.30, .55, .80)[k - upto + 3]:
                continue
            n = max(6, int((b - a) * 34)); u = np.linspace(a + .0009, b - .0009, n); g = .012 / (H * (V[k + 1] - V[k]) + .01); lo, hi = V[k] + (V[k + 1] - V[k]) * g, V[k + 1] - (V[k + 1] - V[k]) * g * .4
            s5 = np.array([0, .06, .5, .94, 1.0]); v = lo + (hi - lo) * s5[None]; P = shell(u[:, None], v); N = normal(u[:, None], np.maximum(v, .01)); lift = rg.normal(0, .006); q = np.array([1, side, 1]); wd = float(np.linalg.norm(P[n // 2, 0] - P[n // 2, -1]))
            P2, N2 = (P + N * lift) * q, N * q
            if side < 0:
                P2, N2 = P2[:, ::-1], N2[:, ::-1]
            sh.patch(m[int(rg.choice(3, p=(.5, .28, .22)))], P2, N2, .085, wd, span=7.5)
            f = [c for c in FR if a + .004 < c < b - .004] + [a + .006, b - .006]
            for c in f:
                vv = np.array([lo + (hi - lo) * .24, lo + (hi - lo) * .76]) + rg.normal(0, .0012, 2); p = shell(np.full(2, c), vv); nn = normal(np.full(2, c), np.maximum(vv, .01)); _heads(h, (p + nn * (.086 + lift)) * q, nn * q, rg)


def _seams(m, side, upto):
    """The joints between the planks are filled: a dark strip in each of them, so that no light comes through the side."""
    for k in range(1, upto):
        u = np.linspace(-.985, .985, 60); v = np.full(60, V[k] + .003 / H); P = shell(u, v); N = normal(u, v); q = np.array([1, side, 1]); t = np.gradient(P, axis=0); t /= np.linalg.norm(t, axis=1, keepdims=True); sh.beam(m, (P + N * .030) * q, np.cross(N, t) * q, N * q, .060, .030, span=16, tone=.5)


def _heads(m, P, N, rg, r=.036):
    """Hammered nail heads, a little domed, no two alike."""
    a = np.linspace(0, 2 * math.pi, 8, endpoint=False)
    for p, n in zip(P, N):
        e = np.cross(n, (0, 0, 1)); e /= max(np.linalg.norm(e), 1e-6); f = np.cross(n, e); k = r * rg.uniform(.85, 1.15) * (1 + .10 * rg.normal(0, 1, 8)); ring = lambda q, o: p + n * o + q * k[:, None] * (np.cos(a)[:, None] * e + np.sin(a)[:, None] * f)      # noqa: E731
        i = np.arange(8); j = np.roll(i, -1); Q = np.concatenate([ring(1.0, -.004), ring(.92, .010), ring(.45, .017)]); F = np.concatenate([np.stack([i, j, j + 8, i + 8], -1), np.stack([i + 8, j + 8, j + 16, i + 16], -1), [[16, 17, 18, 19], [16, 19, 20, 21], [16, 21, 22, 23]]])
        m.add(Q, F, np.full((24, 2), .5), rg.uniform(0, 1))


def _wale(m, side):
    """Two thicker planks along the side and the rail on top: only carpentry, no colour."""
    q = np.array([1, side, 1])
    for v0, w, t in ((.60, .34, .15), (.955, .30, .13)):
        u = np.linspace(-.985, .985, 60); P = shell(u, np.full(60, v0)); N = normal(u, np.full(60, v0)); d = np.gradient(P, axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True); sh.beam(m, (P + N * (.08 + t / 2)) * q, np.cross(N, d) * q, N * q, w, t, span=16)
    u = np.linspace(-.99, .99, 60); P = shell(u, np.ones(60)); P[:, 2] += .07; d = np.gradient(P, axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True); o = np.cross(d, (0, 0, 1)); o /= np.linalg.norm(o, axis=1, keepdims=True); sh.beam(m, P * q, o * q, (0, 0, 1), .46, .14, span=16)


def _deck(m, side, rg):
    """Planks fore and aft, a low bulwark with its inner stanchions."""
    w = .34
    for k in range(int(B / w) + 1):
        y = (k + .5) * w; xs_ = np.linspace(-21.5, 21.5, 87); ok = deck_half(xs_) - .20 > y - w / 2
        if not ok.any():
            continue
        a, b = xs_[ok][0], xs_[ok][-1]; c = [a]; [c.append(float(q)) for q in np.sort(rg.uniform(a + 2, b - 2, max(0, int((b - a) / 8)))) if q - c[-1] > 2]; c.append(b)
        for p, q in zip(c[:-1], c[1:]):
            x = np.linspace(p + .004, q - .004, max(4, int((q - p) / 1.6))); sh.beam(m, np.stack([x, np.full(len(x), side * y), deck_z(x) - .04 + rg.normal(0, .003)], -1), (0, 1, 0), (0, 0, 1), w - .012, .08, span=9)
    for u in FR[2:-2:2]:                                                         # the ribs rise above the deck and carry the rail
        v = np.linspace(.80, 1.0, 4); P = shell(np.full(4, u), v); N = normal(np.full(4, u), v); t = np.gradient(P, axis=0); t /= np.linalg.norm(t, axis=1, keepdims=True); q = np.array([1, side, 1]); sh.beam(m, (P - N * .17) * q, np.cross(N, t) * q, N * q, .20, .24, span=4)


def _hatch(m, rg):
    """The way down: an opening with a plain raised edge, its boards laid over it."""
    z = float(deck_z(-6)) + .0; x0, x1, h = -8.2, -4.4, 1.25
    for y in (-h, h):
        sh.beam(m, [(x0 - .1, y, z + .16), (x1 + .1, y, z + .16)], (0, 1, 0), (0, 0, 1), .16, .42)
    for x in (x0, x1):
        sh.beam(m, [(x, -h - .08, z + .16), (x, h + .08, z + .16)], (1, 0, 0), (0, 0, 1), .16, .42)
    for i, x in enumerate(np.arange(x0 + .2, x1, .36)):
        sh.beam(m, [(x + .17, -h - .12, z + .41 + rg.normal(0, .004)), (x + .17, h + .12, z + .41)], (1, 0, 0), (0, 0, 1), .34, .07)


def _shores(m, state, rg, heights=(.52, .72)):
    """Blocks under the keel and leaning timbers that hold the hull upright on the ground (the ground is at -0.5)."""
    for x in np.arange(-18, 18.1, 3.0):
        for k in range(2):
            sh.beam(m, [(x + rg.normal(0, .05), -.62, -.13 - .25 * k), (x + rg.normal(0, .05), .62, -.13 - .25 * k)] if k == 0 else [(x - .55, 0, -.38), (x + .55, 0, -.38)], (1, 0, 0) if k == 0 else (0, 1, 0), (0, 0, 1), .30, .25, span=5)
    if state == "keel":
        for e in (-1, 1):
            for y in (-1, 1):
                p = np.array([X(e, .55), 0, 4.6]); g = np.array([e * 17.6, y * 3.3, -.5]); sh.spar(m, g, p + [0, y * .14, 0], .105, .080)
        return
    for x in np.arange(-15, 15.1, 7.5):
        for y in (-1, 1):
            u = x / 21.0; v0 = heights[int(abs(x)) % 2]; p = shell(u, v0); n = normal(u, v0); p = p + n * .20; g = np.array([p[0] + rg.normal(0, .25), p[1] + 2.5 + .5 * rg.random(), -.5]); sh.spar(m, g * [1, y, 1], p * [1, y, 1], .115, .085)


def hull(s, x, y, heading, state="whole", z=0.0, near="ship", far=None, shores=True, wet=False, seed=5, cut=None, poles=None):
    """poles: a layer of their own for the shores, drawn after the hull: in one layer with the inside of the far wall their edges are torn and the sky shines through."""
    rg = np.random.default_rng(seed); sh.rng = np.random.default_rng(seed + 60); M = _matrix(x, y, heading, z); far = far or near
    kinds = [sh.wood(f"nh_new{i}", tint=c, lo=.66, hi=1.16, wet=wet) for i, c in enumerate(((1.66, 1.52, 1.24), (1.46, 1.30, 1.03), (1.84, 1.74, 1.50)))]; new = kinds[0]; rib = sh.wood("nh_rib", tint=(1.50, 1.30, 1.02), lo=.68, hi=1.10, wet=wet); nail = sh.plain("nh_nail", srgb("#2c2724"), .55); pole = sh.wood("nh_pole", tint=(1.24, 1.10, .92), lo=.65, hi=1.0)
    b = nail.node_tree.nodes["Principled BSDF"]; b.inputs["Metallic"].default_value = .55
    m = sh.Mesh(); _keel(m, rg); s.add(m.object("nh_keel", rib, M), near)
    if shores:
        prop = sh.Mesh(); _shores(prop, state, rg)
    for side, layer in ((1, near), (-1, far)):
        r = sh.Mesh()
        if state == "keel":
            _ribs(r, side, rg, ids=set(range(20, 27)))                            # the first ribs stand in the middle
        else:
            _ribs(r, side, rg)
        s.add(r.object(f"nh_ribs{side}", rib, M), layer)
        if state in ("ribs", "planks"):
            t = sh.Mesh()
            for v0 in ((.20, .42, .64, .86) if state == "ribs" else (.86,)):
                _batten(t, side, v0)
            s.add(t.object(f"nh_batten{side}", new, M), layer)
        if state in ("planks", "whole"):
            p, h = [sh.Mesh() for _ in kinds], sh.Mesh(); _planks(p, h, side, rg, len(V) - 1 if state == "whole" else UP["planks"], state == "planks"); [s.add(q.object(f"nh_planks{side}{i}", k, M), layer) for i, (q, k) in enumerate(zip(p, kinds))]; s.add(h.object(f"nh_nails{side}", nail, M), layer)
        if state == "whole":
            d = sh.Mesh(); _wale(d, side); _deck(d, side, rg); s.add(d.object(f"nh_deck{side}", new, M), layer)
    if state == "whole":
        d = sh.Mesh(); _hatch(d, rg); s.add(d.object("nh_hatch", new, M), near)
    if state in ("planks", "whole"):
        keep, sh.rng = sh.rng, np.random.default_rng(1); dark = sh.plain("nh_seam", srgb("#1c1612"), .95)      # its own dice: the wood of everything else stays as it was
        for side, layer in ((1, near), (-1, far)):
            d = sh.Mesh(); _seams(d, side, len(V) - 1 if state == "whole" else UP["planks"] - 3); s.add(d.object(f"nh_seam{side}", dark, M), layer)
        sh.rng = keep
    if shores:
        s.add(prop.object("nh_shores", pole, M), poles or near)                    # last: what is drawn last lies softly on what is behind it


def outside(PX, PY, x, y, heading, zw):
    """Metres outside the hull at the height zw above its underside (numpy): the foam line, the hole in the sea."""
    a = math.radians(heading); dx, dy = PX - x, PY - y; lx, ly = dx * math.cos(a) + dy * math.sin(a), -dx * math.sin(a) + dy * math.cos(a)
    v = np.clip((zw - KEEL) / (zs(_U) - KEEL), 0, 1); p = shell(_U, v); hb = np.interp(lx, p[:, 0], p[:, 1], left=0, right=0); end = p[-1, 0]
    return np.where(np.abs(lx) > end, np.hypot(np.abs(lx) - end, ly), np.abs(ly) - hb)


_ = bpy
