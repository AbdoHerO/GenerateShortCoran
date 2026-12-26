"""k08 « قصر الرمال » (recording r8, horror_kings). Times S(x) = seconds of the recording.
A dark tale in the manner of the Thousand and One Nights: a reporter, an old man among candles, a hut in the dunes that becomes a palace.
The jinn are never drawn: the palace is empty of beings but for the king and his guest; servants and guards are lamps that light by themselves, a black cat, a door that opens. No act of magic is shown: candles, smoke, hands that rest on the knees; no signs, no books of spells."""
import importlib
import math

import props_k08
from kit_k01 import bodycam, fade_black, veil
from pictures import *
from props_k04 import AHEAD, BEHIND, drive, flames
from props_k08 import article, dust, hand_over, money, notes, on_head, route, sandsea
from script import *
from texts import *
from voice import Cut

props_k08.things()
# left out: greeting and copyright, the words the old man mutters, his lesson on kinds and ranks of sorcerers with percentages of a country's people, two « sheikhs » with hints at politics, women of the palace, « Muslim and unbelieving jinn », war duties, travel by jinn,
# how the jinn live, marry and look, the learned jinn, « like and subscribe »
CUT = Cut([(194.08, 203.70), .5, (741.92, 746.25), 5.0,
           (32.50, 179.03), .5, (183.38, 238.92), .55, (260.62, 266.05), .45, (273.115, 399.60), .5, (423.45, 746.25), 1.5, (746.50, 751.97), 3.2, (754.92, 803.98), .6, (809.18, 866.53), .35, (868.93, 872.43), .35, (874.50, 877.41), .77, (881.85, 899.72), .8,
           (1054.12, 1058.68), .5, (1063.28, 1065.76), .4, (1069.44, 1079.62), .5, (1087.40, 1115.06), .5, (1118.32, 1127.72), .9, (1161.95, 1248.85)], lead=2.6)
H, S = CUT.at, (lambda x: CUT.at(x, -1))                         # H: in the hook (the sentences used twice), S: in the story
T0 = H(746.25) + .45                                             # title
at = lambda x, y: S(x) - S(y)   # noqa: E731

# ------------------------------------------------------------------ people
HERO, TECH, DRIVER, DOOR, OLD, BEDU, KING = "man_jacket2", "man_hoodie3", "man_shirt4", "man_thobe3", "man_old", "man_old3", "man_thobe"
RAGS = {"thobe": (.27, .20, .135), "placket": (.24, .18, .12), "collar": (.24, .18, .12), "thobe hem": (.20, .15, .10), "buttons": (.2, .16, .1), "trousers": (.3, .24, .18), "shoes": (.6, .5, .4)}
ROYAL = {"thobe": (.36, .030, .045), "placket": (1.05, .62, .16), "collar": (1.05, .62, .16), "thobe hem": (1.5, .85, .22), "buttons": (1.8, 1.2, .4), "trousers": (.30, .026, .042), "shoes": (3.0, 1.6, .5)}
who = lambda name, ident, **d: (lambda p, face=0, do="idle-subtle", **k: Actor(name, at=p, face=face, do=do, **{**dict(id=ident), **d, **k}))   # noqa: E731
hero, tech, driver, guard, sheikh, bedu = who(HERO, "hero"), who(TECH, "tech"), who(DRIVER, "driver"), who(DOOR, "guard", scale=1.10), who(OLD, "sheikh"), who(BEDU, "bedu")
young, king = who(KING, "king", tint=RAGS), who(KING, "king", tint=ROYAL)


def cat(p, face=0, do="sit", look=None, **k):
    """The black cat. The look of an animal is only a turn of its neck and head: a point, "camera", or [(t, point or None), ...] (the engine's own look knows people only)."""
    a = Actor("cat", at=p, face=face, do=do, kind="moves_cat", **{**dict(id="cat", scale=1.2, lift=-.015, tint={"body": (.42, .43, .48)}), **k}); L = look if isinstance(look, list) else [(0.0, look)]; a.eye = None

    def turn(t):
        w, tot = np.zeros(2), 0.0
        for d in (-.18, -.06, .06, .18):                           # a soft change from one point to the next
            pt = [q for tt, q in L if tt <= max(t + d, 0)]; pt = pt[-1] if pt else None; pt = a.eye if pt == "camera" else pt; tot += 1
            if pt is not None:
                pos, f = a.state(t)[2:]; q = np.array(pt, float) - pos - [0, 0, .28 * a.scale + a.lift]; y = (math.degrees(math.atan2(q[0], -q[1])) - f + 180) % 360 - 180; w += [np.clip(y, -75, 75), np.clip(math.degrees(math.atan2(q[2], math.hypot(q[0], q[1]))), -30, 40)]
        return w / tot
    a.bend = {"spine_5": lambda t: (-.35 * turn(t)[1], 0, .45 * turn(t)[0]), "head": lambda t: (-.55 * turn(t)[1], 0, .5 * turn(t)[0]), **a.bend}; return a


horse = lambda p, face=0, do="eating", i=1, **k: Actor("horse", at=p, face=face, do=do, kind="moves_horse", id=f"horse{i}", phase=i * 1.7, **k)   # noqa: E731
TURB = lambda: Thing("k08_turban", on=("bedu", "head", on_head(BEDU)), tint={"cloth8": (.75, .72, .66)}, id="turban")   # noqa: E731
CROWN = lambda: Thing("k08_crown", on=("king", "head", on_head(KING)), tint={"cloth8": (1.35, 1.2, .9)}, id="crown")   # noqa: E731
STIFF = {"clavicle_l": (0, -7, 0), "clavicle_r": (0, 9, 0), "spine_03": (5, 0, 0)}
HAND = lambda t0, t1=99, up=-44, fore=-40, out=10: {"upperarm_r": lambda t: tuple(v * ease((t - t0) / .6) * ease((t1 - t) / .7) for v in (up, 0, out)), "lowerarm_r": lambda t: (fore * ease((t - t0) / .6) * ease((t1 - t) / .7), 0, 0)}   # noqa: E731   he holds out his right hand: a greeting, « please come in »
PRESS = lambda t0: {"clavicle_r": lambda t: (0, 13 * ease((t - t0) / .25) + 1.2 * noise(t, 3, 5), 0), "spine_03": lambda t: (7 * ease((t - t0) / .3), 5 * ease((t - t0) / .3), 0)}   # noqa: E731   a weight that nobody sees falls on his shoulder

# ------------------------------------------------------------------ places with their usual light and sound
N = lambda *q: [(n, 0, None, g) for n, g in q]   # noqa: E731
CAN = flicker(1.0, .16, 5)
PL = {
    "lane": ("tin_lane", dict(sun=1.15, sky=1, hut=1), dict(expose=1.38), N(("crowd", .30), ("wind", .22))),
    "laneE": ("tin_lane", dict(sun=(1.15, .62, .30), sky=(.56, .43, .44), hut=1.6), dict(expose=1.2, haze=.006, haze_col=(.20, .13, .09)), N(("wind", .35), ("insects", .25))),
    "hut": ("tin_hut", dict(first=CAN, own=0, day=.40, glow=flicker(.55, .12, 4)), dict(fog=.8), N(("room", .5), ("fire", .16), ("dread", .30))),
    "hutE": ("tin_hut", dict(first=CAN, own=flicker(.45, .16, 4), day=(.40, .20, .09), glow=flicker(.7, .12, 4)), dict(fog=.8), N(("room", .5), ("fire", .16), ("dread", .30))),
    "edge": ("desert_edge", dict(sun=1, sky=1, dawn=0), dict(haze=.0012, haze_col=(.62, .52, .40), expose=1.22), N(("wind", .55))),
    "grey": ("desert_edge", dict(sun=0, sky=(.40, .45, .53), dawn=.30), dict(haze=.009, haze_col=(.27, .30, .34)), N(("wind", .55))),
    "dune": ("dune_hut", dict(sun=1, sky=1, moon=0, glim=0, lamp=1, gaps=1), dict(haze=.0016, haze_col=(.62, .40, .25)), N(("wind", .6))),
    "duneN": ("dune_hut", dict(sun=0, sky=(.024, .050, .125), moon=(4.4, 5.2, 6.4), glim=flicker(1.0, .15, 4), lamp=flicker(3.0, .15, 4), gaps=0), dict(haze=.0025, haze_col=(.012, .020, .045)), N(("wind", .55), ("night", .4))),
    "inside": ("dune_hut", dict(sun=.22, sky=.8, moon=0, glim=0, lamp=flicker(1.3, .14, 4), gaps=1.3), dict(expose=3.0, fog=.6), N(("room", .35), ("wind", .35))),
    "hall": ("palace_hall", dict(near=.62, mid=.62, far=.62, moon=.8), dict(fog=.35, fill=(.15, .115, .088)), N(("room", .55), ("drips", .16))),
    "garden": ("palace_garden", dict(moon=1, night=.9, lamps=.8, low=flicker(1.0, .10, 3)), dict(fill=(.085, .080, .080), haze=.0016, haze_col=(.02, .035, .07)), N(("night", .5), ("drips", .35), ("insects", .2))),
    "dining": ("palace_dining", dict(lamps=.62, candles=flicker(1.0, .12, 4), moon=.9), dict(fog=.3, fill=(.07, .055, .042)), N(("room", .5), ("fire", .12))),
    "silk": ("palace_bedroom", dict(lamps=.85, bed=.8, moon=1), dict(fog=.3, fill=(.06, .048, .040)), N(("room", .5), ("night", .3))),
    "flat": ("bedroom_medina_house", dict(moon=0, lamp=0, desk=.35, bulb=0, clock=.4, screen=0, dawn=(3.0, 2.8, 2.5)), dict(fog=.25, bounce=.15, pics=[Pic(lambda t: ("day", lambda: Image.new("RGB", (8, 8), (206, 214, 222))), at=(.65, 2.45, 1.7), size=(3.6, 3.0), emit=3.0)]), N(("room", .5), ("city", .3))),
    "flatN": ("bedroom_medina_house", dict(moon=1.2, lamp=1, desk=0, bulb=0, clock=1, screen=0, dawn=0), dict(fog=.3, bounce=.15), N(("room", .5), ("insects", .3))),
    "write": ("bedroom_medina_house", dict(moon=1, lamp=.35, desk=.6, bulb=0, clock=1, screen=.45, dawn=0), dict(fog=.3, bounce=.15), N(("room", .5), ("city", .2))),
    "hotel": ("hotel_room", dict(ceil=.25, lamp=1, table=.6, neon=flicker(.7, .2, 2.2), street=1, corridor=0), dict(fog=.35), N(("room", .55), ("city", .4))),
    "tab": ("table_top", dict(lamp=1, cold=.6), {}, N(("room", .6))),
    "carD": ("car_cabin", dict(day=1, sun=.8, dash=.2, moon=0, **{"pass": 0}), {}, N(("car", .8))),
    "carS": ("car_cabin", dict(day=(1.0, .86, .66), sun=(1.1, .85, .55), dash=.2, moon=0, **{"pass": 0}), {}, N(("car", .7), ("wind", .25))),
    "carG": ("car_cabin", dict(day=(.80, .50, .34), sun=(1.3, .62, .28), dash=.4, moon=0, **{"pass": 0}), {}, N(("car", .7), ("wind", .25))),
    "carE": ("car_cabin", dict(day=(.42, .36, .40), sun=(.7, .32, .16), dash=.7, moon=0, **{"pass": 0}), {}, N(("car", .8))),
    "carM": ("car_cabin", dict(day=(.40, .45, .52), sun=0, dash=0, moon=0, **{"pass": 0}), {}, N(("wind", .5))),
}
DEEP = {"tin_hut": 4.0, "tin_lane": 12.0, "dune_hut": 30.0, "palace_hall": 14.0, "palace_garden": 16.0, "palace_dining": 8.0, "palace_bedroom": 5.0, "bedroom_medina_house": 3.5, "car_cabin": 2.5, "hotel_room": 4.0, "table_top": 1.0, "desert_edge": 40.0}


class On(Cam):
    """A camera that puts somebody's head (or a point) at (fx, fy) of the picture: -1 .. 1 from the left / the bottom edge to the right / the top one. It never looks past the edge of the plate. follow = it goes with him when he walks."""

    def __init__(s, who, fx=0.0, fy=.25, follow=False, **k):
        super().__init__(**k); s.who, s.fx, s.fy, s.follow, s.deep, s.off = who, fx, fy, follow, 4.0, None

    def point(s, t):
        w = s.who
        if not hasattr(w, "state"):
            return np.array(w, float)
        if s.off is None:                                          # where the head is above the place he stands on, at the start
            lk, w.look = w.look, None; w.world(.05); w.look = lk; h = w.bone("head"); s.off = h[:3, 3] + [0, 0, .07 * w.scale if w.kind == "moves" else 0] - w.state(.05)[2]
        return (sum(w.state(max(t + q, 0))[2] for q in (-.5, -.25, 0, .25, .5)) / 5 if s.follow else w.state(.05)[2]) + s.off

    def at(s, pl, t, d, dist, seed):
        k = s.curve(t / (s.till or d)); a = np.array(s.start, float) + (np.array([s.truck, s.rise, s.push]) * k if s.move is None else np.array(s.move(t))); h = s.hand; z = s.zoom[0] + (s.zoom[1] - s.zoom[0]) * k; asp = 16 / 9
        P = s.point(t) - pl.p
        if s.leash < 1:                                            # see tear.py: a shorter way, a narrower lens
            b = a * s.leash; z = z * min(max(P @ pl.f - a[2], .3) / max(P @ pl.f - b[2], .3), 1.0); a = b
        a = a + np.array([noise(t, seed, .45) * .011, noise(t, seed + 1, .55) * .008, noise(t, seed + 2, .3) * .006]) * h; q = np.array([P @ pl.r, P @ pl.u, P @ pl.f]) - a; n = np.array([noise(t, seed + 3, .5), noise(t, seed + 4, .6)]) * .006 * h; T = []
        for i, (f, e) in enumerate(((s.fx + s.look[0] * k, asp), (s.fy + s.look[1] * k, 1.0))):
            half = pl.th * z * e; v = math.atan(q[i] / max(q[2], .2)) - math.atan(f * half) + n[i]; lim = pl.th * pl.over * e * .985; g = max(s.deep - a[2], .5); w = math.atan(half); lo, hi = math.atan(max((-lim * s.deep - a[i]) / g, -lim)) + w, math.atan(min((lim * s.deep - a[i]) / g, lim)) - w; T.append(math.tan(min(max(v, lo), hi) if lo < hi else (lo + hi) / 2))
        return pl.p + pl.r * a[0] + pl.u * a[1] + pl.f * a[2], pl.f + pl.r * T[0] + pl.u * T[1], 2 * math.degrees(math.atan(pl.th * z))


def AWAY(t):
    """The car of shot 99 leaves the tar and climbs over the sand: how far, how high."""
    y = -2.0 + 1.1 * max(t - .5, 0) + .55 * max(t - .5, 0) ** 2; x = .55 + .10 * max(t - .5, 0) + .09 * max(t - .5, 0) ** 2; g = importlib.import_module("sets.desert_edge").ground; return y, max(.03, float(g(np.array([[x - .7, x + .7]] * 2), np.array([[y - 1.2] * 2, [y + 1.2] * 2])).mean())) - .13 * ease((y - 1.4) / 1.5) if y > 1.4 else .03


shots = []


def sh(x, place, view, cam=None, act=(), snd=(), at=None, lv=None, bed=True, **k):
    """One shot: x = second of the recording where it begins (at = second of the film instead)."""
    s, L, d, b = PL[place]; d = {"aperture": .7, **d, **k}; act = list(act) if isinstance(act, (list, tuple)) else [act]
    if place == "inside" and view == "mat":                        # it looks at the gaps between the boards
        d["expose"] = 2.4; L = {**L, "gaps": .62, "sky": .6}
    if act and "focus" not in d:
        d["focus"] = act[0].id
    if place in ("flat", "flatN", "write"):                        # the clock and the screen of the room
        hh = 9 if place == "flat" else 23; d["pics"] = [Pic(clock_(hh, 12 + int(x) % 40), "clock", emit=3.0), Pic(d.pop("pc", None) or DARK, "laptop", emit=1.15 if "pc" in k else .2)] + list(d.get("pics", [])); d["things"] = ([Thing("wood_chair", at=(1.06, .88, 0), rz=90)] if view not in ("clock",) and not d.pop("nochair", False) else []) + list(d.get("things", []))
    d.pop("nochair", None); cam = cam or Cam(push=.3)
    for a in act:
        if a.name == "cat":                                        # where the lens is
            a.eye = np.array(importlib.import_module("sets." + s).SHOTS[view][0], float) + [0, 0, cam.start[1]]
    if not act and not isinstance(cam, On) and "dist" not in d and isinstance(d.get("focus"), (int, float)) and d["focus"] > 3:      # nobody there: the camera keeps looking at what is sharp (the engine would turn round a point 3 m away)
        d["dist"] = float(d["focus"]); cam.aim, cam.look = (tuple(v * d["dist"] / 3 for v in q) for q in (cam.aim, cam.look))
    if isinstance(cam, On):
        cam.deep = DEEP[s]; cam.who = next(a for a in act if a.id == cam.who) if isinstance(cam.who, str) else cam.who
    shots.append(Shot((S(x) - .2) if at is None else at, s, view, cam=cam, actors=act, levels={**L, **(lv or {})}, sound=(list(b) if bed else []) + list(snd), **d))


DARK = lambda t: ("blk", lambda: Image.new("RGB", (8, 8), (3, 3, 4)))   # noqa: E731


def clock_(h, m):
    """Red figures of a bedside clock; the points blink."""
    def f(t):
        on = int(t * 2) % 2 == 0
        def mk():                                                  # noqa: E306
            im = Image.new("RGB", (320, 128), (10, 2, 2)); d = ImageDraw.Draw(im); d.text((160, 64), f"{h:02d}{':' if on else ' '}{m:02d}", font=font("mono", 92), fill=(255, 52, 36), anchor="mm"); return im
        return (f"clk{h}{m}{on}", mk)
    return f


# ------------------------------------------------------------------ the car
DRV, PAS, RL, RR = (-.36, .26), (.36, .02), (-.38, -1.0), (.38, -1.0)
SC = -.06
CARD = lambda at, rz=180, **k: Thing("k04_car", at=at, rz=rz, r=2.4, blob=((0, 1.15, -.03, 1.35), (0, -1.15, -.03, 1.35)), **{**dict(emit={"head": 0, "tail": 0}), **k})   # noqa: E731


FACE = lambda who, fx=0.0, fy=.12, z=(.90, .80), push=.05, hand=.8, side=None: On(who, fx + (.14 if (who == "hero") == (side is None) else -.14), fy, start=((.17 if (who == "hero") == (side is None) else -.17), .0, -.02), push=push, zoom=z, hand=hand)   # noqa: E731   a face from the front: the camera goes over to his side (hero = driver unless side is given)
CATC = lambda z=(.80, .70), hand=.6: On("cat", .0, .05, start=(-.20, .03, -.20), push=.06, zoom=z, hand=hand)   # noqa: E731


def ride(x, place, land, view, cam=None, drv=None, pas=None, left=None, right=None, snd=(), speed=24.0, e=.75, things=(), more=(), **k):
    """Inside the car: who = (person, movement, look)."""
    P = []
    for w, at_, m in ((drv, DRV, "driving"), (pas, PAS, "sit-calm"), (left, RL, "sit-calm"), (right, RR, "sit-calm")):
        if w:
            f, mv, lk = (w if isinstance(w, tuple) else (w,)) + (None,) * (3 - len(w if isinstance(w, tuple) else (w,))); mv = mv or m; P.append(f((at_[0], at_[1] + (.28 if mv.startswith("sitting") else 0)), 180, mv, look=lk, lift=SC))
    q = AHEAD if view == "back" else BEHIND; pic = sandsea(land[4:], speed, q, start=x * 3.0) if land.startswith("sea:") else drive(land, speed, q, start=x * 3.0)
    O = [Thing("k04_ahead" if view == "back" else "k04_behind", at=(0, -.2, 0), pics={"face": pic}, emit={"face": e / 2.4}, casts=False, soft=0.0, r=9.0)]
    foc = k.pop("focus", None) or (cam.who if isinstance(cam, On) and isinstance(cam.who, str) else None) or (P[0].id if view != "back" and P else 2.2); sh(x, place, view, cam or Cam(push=.10, truck=.05, hand=.7), P + list(more), snd, things=O + list(things), focus=foc, **k)


# ------------------------------------------------------------------ things that come again
MAT_O, MAT_G = (0.0, 1.05), (0.0, -.62)                            # tin hut: the old man's mat, the visitor's
old = lambda do="sit-cross-legged", **k: sheikh(MAT_O, 0, do, **{**dict(look=(0, -.62, .95)), **k})   # noqa: E731
sat = lambda do="sit-cross-legged", **k: hero(MAT_G, 180, do, **{**dict(look=(0, 1.05, .95)), **k})   # noqa: E731
flat = lambda n, x, y, z=.002, rz=0.0, pic=None, part="face", **k: Thing(n, at=(x, y, z), tilt=(-90, 0), rz=rz, pics={part: pic} if pic else {}, **k)   # noqa: E731
sheet = lambda pic, x, y, w, h, rz=0.0, z=.002: Pic(pic, at=(x, y, z), size=(w, h), rz=rz, tilt=(-90, 0))   # noqa: E731
HINGE = (.52, -3.45, 0)
door = lambda a, b=None, t0=0.0, t1=1.0: Thing("k08_door", at=HINGE, rz=a if b is None else keys((t0, a), (t1, b)), id="leaf", tint={"dw635040": (.62, .60, .58), "dw7b6650": (.50, .50, .50), "dw6f5b47": (.42, .42, .43), "dcross": (.45, .45, .45)})   # noqa: E731   (0 = shut, 98 = open to the outside)
OPEN = 98.0


def table(x, pics=(), things=(), view="top", cam=None, snd=(), lamp=.9, cold=.6, **k):
    sh(x, "tab", view, cam or Cam(push=.05, truck=.03, hand=.3), snd=snd, lv=dict(lamp=lamp, cold=cold), pics=list(pics), things=list(things), **{**dict(focus=.70 if view == "top" else .82 if view == "flat" else .72, aperture=.6), **k})


def on_map(x, leg, snd=(), cam=None, **k):
    table(x, [Pic(route(.3, leg), at=(0, .02, .004), size=(1.02, .574), tilt=(-90, 0))], view="flat", cam=cam or Cam(push=.10, truck=.03), snd=snd, lamp=1.25, cold=1.0, **k)


def candles3(out=None):
    """Three candles on the old table; out = (seconds at which the first and the second go out)."""
    T = []
    for i, (x, y, h) in enumerate(((-.17, .06, .15), (.0, .13, .19), (.17, .05, .13))):
        gone = {0: out[0], 2: out[1]}.get(i, 1e9) if out else 1e9; T.append(Thing("k08_candle", at=(x, y, 0), s_=(1, 1, h / .2), id=f"wax{i}", r=.2)); T.append(Thing("k04_flame", at=(x, y, h + .004), rz=8, s_=.055, pics={"face": flames(3 + i, 12)}, emit={"face": 3.6}, casts=False, show=(lambda t, g=gone: t < g), id=f"fl{i}"))
    return T


def candle_lamps(out=None):
    L = []
    for i, (x, y, h) in enumerate(((-.17, .06, .15), (.0, .13, .19), (.17, .05, .13))):
        gone = {0: out[0], 2: out[1]}.get(i, 1e9) if out else 1e9; L.append(lambda t, x=x, y=y, h=h, g=gone, i=i: dict(kind="POINT", loc=(x, y, h + .05), col=(1.0, .62, .28), energy=1.1 * CAN(t + i) if t < g else 0.0, size=.04, group="cand"))
    return L


def waves(x, n, y0, dy, seed=1, faces=180, names=("woman_abaya", "woman_scarf2", "woman_abaya2", "man_old2", "woman_scarf", "woman_abaya3", "man_thobe2", "woman_scarf3")):
    """People who wait along a wall, one behind the other, each a little turned."""
    r = np.random.default_rng(seed); M = ("idle-subtle", "stand-calm", "idle-listening", "idle-foldarms", "stand-look-down", "idle-talking"); out = []
    for i in range(n):
        nm = names[i % len(names)]; out.append(Actor(nm, at=(x + float(r.uniform(-.10, .10)), y0 + dy * i + float(r.uniform(-.06, .06))), face=faces + float(r.uniform(-32, 32)), do="idle-subtle" if nm.startswith("woman") and i % 3 else M[i % 6], id=f"q{i}", phase=float(r.uniform(0, 9))))
    return out


def light_up(a=.4, step=.8, v=.62, rows=("near", "mid", "far"), dark=0.0):
    """The lamps of the palace burn one row after the other."""
    return {g: (lambda t, i=i: dark + (v - dark) * ease((t - a - i * step) / .5) * (1 + .25 * math.exp(-max(t - a - i * step, 0) * 3))) for i, g in enumerate(rows)}


# ================================================================== the hook
sh(0, "dune", "path", On("cat", .12, -.10, start=(-.2, -.35, 2.4), push=.9, zoom=(.66, .60), hand=.2), [cat((-.30, -7.2), 20, [(0, "sit"), (1.3, "idle-alert")], look="camera")], at=0.0, snd=[("low_hit", .25, None, .6), ("cat", 1.35, None, .45)], things=[door(OPEN)], lv=dict(sun=.75, sky=.8))
sh(0, "hut", "hero", On("hero", -.05, .20, push=.34, zoom=(.80, .70), hand=.35), [sat(bend=PRESS(1.6), look=[(0, (0, 1.05, .95)), (2.6, (.1, .4, .7))])], at=H(194.08) - .30, snd=[("dread", 0, None, .6), ("low_hit", 1.55, None, .8), ("breath", 1.9, 1.6, .6)], lv=dict(day=.10))
sh(0, "hut", "wide", On("hero", -.42, .30, push=.25, zoom=(.72, .66), hand=.6), [sat(bend=PRESS(-1), look=[(0, (.1, .4, .7)), (.35, (1.2, -2.3, 1.5))]), old(look=(0, -.62, .95))], at=H(197.9), snd=[("dread", 0, None, .6), ("heartbeat", .3, None, .7)], lv=dict(day=.10))
sh(0, "hut", "hero", On("hero", .10, .15, push=.16, zoom=(.48, .43), hand=.8), [sat(bend=PRESS(-1), look=[(0, (-1.3, -2.2, 1.5)), (1.2, (.1, .6, .6))])], at=H(200.75), snd=[("heartbeat", 0, None, .8), ("riser", 1.4, 2.0, .5)], lv=dict(first=keys((0, 1), (3.0, .35)), day=.05))
GO = lambda t0, lamp=(0, 0): {"upperarm_r": lambda t: (-62 * ease((t - t0) / 1.0), 0, 14 * ease((t - t0) / 1.0)), "lowerarm_r": lambda t: (-34 * ease((t - t0) / 1.0), 0, 0)}   # noqa: E731   he lifts his hand towards our eyes
sh(0, "inside", "match", Cam(push=.10, hand=.35), [young((.02, .35), 0, [(0, "stand-calm"), (.5, "walk-relaxed", (.02, -1.72))], look="camera", bend=GO(2.1))], at=H(741.92) - .25, over=[hand_over(2.55, 3.85)], snd=[("heartbeat", .8, None, .6), ("whoosh", 2.7, None, .5)], lv=dict(lamp=flicker(1.6, .14, 4)), focus="king")
sh(0, "duneN", "far", Cam(push=2.2, rise=.4, aim=(-.42, .26), zoom=(.90, .88), hand=.12), at=T0 - .25, snd=[("low_hit", .05, None, .9)], things=[door(0)], focus=40.0, aperture=.2, expose=1.5)

# ================================================================== the paper in Rabat
sh(32.50, "flat", "desk", Cam(push=.35, truck=.05), [hero((1.06, .88), 90, "sit-desk-type", look=(1.7, .86, .95))], pc=article("الدجل والشعوذة", .8, 9, body=5), lv=dict(screen=.25), snd=[("typing", .4, 4.2, .5), ("birds", .5, 5, .3)])
CLIPS = [newspaper("بيوت الوهم", "من يدفع ثمن الخرافة؟", name="", seed=11), newspaper("ذهب ماله ولم يعد", "حكايات من صدّقوا الوعود", name="", seed=14), newspaper("طوابير أمام الباب", "تحقيق", name="", seed=17)]
table(38.42, [sheet(CLIPS[0], -.17, .03, .27, .354, 5), sheet(CLIPS[1], .13, .05, .27, .354, -7, .004), sheet(CLIPS[2], .02, -.16, .25, .33, 11, .006)], cam=Cam(start=(-.05, 0, 0), truck=.10, push=.06, hand=.3), snd=[("paper", .2, .9, .6)])
sh(41.05, "flat", "front", On("hero", -.10, .30, push=.16, zoom=(.92, .86)), [hero((1.06, .88), 90, "sit-desk-read", look=[(0, (2.1, .84, .95)), (2.6, (2.0, .45, .95)), (4.4, (2.1, .95, .95))])], pc=DARK, things=[flat("letter", 1.40, .84, .775, 84)], snd=[("paper", .5, .8, .4), ("tick", .4, 5, .25)])
table(47.12, [sheet(notes("عناوين", ["- عنوان في سلا", "- عنوان في القنيطرة", "عنوان في الدار البيضاء"], -.3, 17, ring=3), 0, .0, .38, .50, -4)], cam=Cam(start=(.03, .05, .12), push=.05, look=(0, -.03), hand=.3), snd=[("paper", .1, .5, .4), ("tick", .4, 5, .25)])
sh(53.97, "lane", "door", Cam(push=.45, hand=.2), waves(-.35, 3, 7.0, -.8, 2, 172), snd=[("tension", 0, None, .35)], lv=dict(sun=.55, sky=.6), haze=.02, haze_col=(.34, .30, .24), focus="q0")
sh(58.33, "flat", "wide", Cam(push=.35, aim=(.10, 0)), [hero((.05, .30), 110, [(0, "interact"), (2.0, "idle-talking")], look=(.95, .1, 1.5)), tech((.98, .02), -70, "idle-listening", look=(.05, .3, 1.5)), driver((.95, -.95), -45, "idle-foldarms", look=(.05, .3, 1.5))], things=[Thing("suitcase", at=(.42, -.55, 0), rz=25)], snd=[("cloth", .3, None, .5), ("steps", .8, 1.0, .3)])
table(63.80, [sheet(notes("المعدات", ["كاميرا صغيرة", "ميكروفون", "بطارية"], .2, 13, seed=8), .10, .04, .30, .39, -6)], [Thing("button", at=(-.07, -.035, .012), tilt=(-90, 0), s_=1.6), flat("phone", -.24, .03, .008, 8, phone("متصلة", who="الكاميرا", t0=2.2, time_="07:10"), emit={"face": 2.2})], cam=Cam(start=(-.05, .02, .12), push=.09, truck=.03, hand=.3), snd=[("beep", 2.3, None, .4), ("tick", .3, 2.5, .25)])
sh(70.52, "flat", "wide", Cam(push=.10, truck=.06, start=(-.1, -.1, .4), zoom=(.92, .92), hand=1.2), [hero((-.15, .35), 60, "idle-talking", look="camera"), tech((.55, .95), 30, "phone-read", look=(.4, .4, 1.1))], over=[bodycam(3, glitch=[(.0, .22), (2.7, 2.85)])], snd=[("glitch", 0, .25, .4), ("beep", .1, None, .3)])
ride(74.22, "carD", "bare", "front", Cam(push=.10, truck=.10, hand=.8), drv=(driver, "driving", (-.3, 3.0, 1.1)), pas=(hero, "sit-calm", [(0, (-.3, .3, 1.15)), (3.0, (.1, 4, 1.1))]), left=(tech, "sit-phone-read", None), speed=20, snd=[("engine_start", .1, None, .5)], focus="driver")

# ================================================================== the road to the huts
on_map(81.36, (True, False), snd=[("paper", .1, .6, .4), ("car", 0, None, .25)])
ride(85.05, "carD", "bare", "back", Cam(push=.14, hand=.8), drv=driver, pas=(hero, "sit-calm", [(0, (.1, 4, 1.1)), (2.0, (2.2, 2.4, 1.0))]), left=(tech, "sit-calm", (.1, 4, 1.1)), speed=16)
sh(89.30, "lane", "car", Cam(truck=.5, push=.4, hand=.3), [hero((-.15, -10.3), 20, [(0, "walk-relaxed", (-1.5, -11.7)), (1.9, "idle-subtle")], look=(-3, -6, 1.6)), tech((2.75, -10.7), -100, "interact"), driver((.55, -12.5), 200, "stand-hands-pockets")], things=[CARD((1.35, -11.1, 0), 105)], snd=[("door_slam", .15, None, .5), ("dog", 1.6, None, .25)], focus="hero")
sh(92.02, "lane", "lane", On("hero", -.15, .30, push=.20, zoom=(.66, .60), hand=.35), [hero((-.42, -4.35), 60, "stand-calm", look=(.25, -4.2, 1.2)), tech((.40, -4.18), -100, "interact", look=(-.42, -4.35, 1.40))], snd=[("cloth", .4, None, .5), ("beep", 2.3, None, .35)])
sh(95.22, "lane", "lane", Cam(move=lambda t: (.10 * math.sin(t * 3.4), .018 * math.sin(t * 6.8), .1 + .40 * t), zoom=(.94, .80), hand=1.6), waves(-1.0, 4, 3.4, .95, 3), over=[bodycam(12, glitch=[(3.4, 3.6)])], snd=[("steps", 0, None, .55), ("breath", .8, 2.5, .3)], focus=9.0, aperture=.2)
sh(99.77, "lane", "door", Cam(push=.60, hand=.2), [guard((1.34, 7.45), 10, "idle-foldarms", look=(-.6, 5.5, 1.5)), *waves(-.15, 3, 6.9, -.85, 5)], snd=[("tension", 0, None, .35)], focus="guard")
sh(103.65, "lane", "queue", Cam(truck=-.35, push=.15, rise=.10, hand=.25), [hero((-.05, -.4), 180, [(0, "walk-relaxed", (.20, 4.4))], look=[(0, (-1.8, 2, 1.6)), (2.2, (1.7, 5, 1.5))])], snd=[("steps", .1, None, .4), ("cloth", 1.2, None, .25)])
sh(108.50, "lane", "door", Cam(truck=.40, push=.25, start=(-.1, .05, -.2), hand=.3), [*waves(-.12, 6, 7.15, -.70, 9, 172), guard((1.32, 7.42), -20, "idle-listening", look=(-.2, 6.6, 1.5))], snd=[("crowd", 0, None, .55)], focus="q1")
sh(116.15, "lane", "door", On("guard", .10, .45, start=(.12, -.22, .08), rise=.10, push=.14, zoom=(.56, .49), hand=.3), [guard((1.00, 7.35), -15, [(0, "idle-foldarms"), (3.6, "idle-talking")], look=[(0, "camera"), (3.4, (-.6, 6.2, 1.4))]), *waves(-.45, 2, 7.0, -.8, 11)], snd=[("low_hit", .15, None, .45)])
sh(122.70, "lane", "door", On((.70, 7.0, 1.30), .0, .05, push=.45, zoom=(.76, .46), hand=.35), [hero((-.30, 5.35), 160, [(0, "walk-relaxed", (.36, 6.80)), (1.95, "stand-calm", {"face": 128, "turn": .5})], bend=HAND(2.0, 6.0), look=(1.10, 7.4, 1.6), hold={"hand_r": "note"}), guard((1.12, 7.36), -48, "idle-listening", bend=HAND(2.6, 5.6), look=[(0, (.3, 6.7, 1.5)), (3.6, (.7, 7.0, 1.0)), (5.6, (.3, 6.7, 1.6))])], snd=[("steps", .1, 1.5, .5), ("paper", 4.2, .6, .6)], focus="hero")
sh(129.95, "lane", "queue", Cam(push=-.10, truck=.20, hand=.25), [hero((-1.05, 4.35), 95, [(0, "stand-look-down"), (1.7, "idle-subtle")], look=[(0, (-.4, 4.1, .2)), (1.8, (.8, 7.6, 1.6))]), *waves(-.70, 3, 2.7, -1.1, 15, 178)], snd=[("tick", .2, 2.2, .4)], lv=dict(sun=keys((0, 1.0), (2.8, .62))), focus="hero")
sh(132.95, "lane", "door", On("guard", .10, .35, start=(.08, -.10, .06), push=.12, zoom=(.63, .56), hand=.3), [guard((1.18, 7.40), -30, [(0, "idle-talking"), (3.4, "stand-calm")], bend=HAND(3.6), look=(-.3, 4.6, 1.5))], snd=[("crowd", 0, .8, .4), ("cloth", 3.9, None, .5)], lv=dict(sun=.62))
sh(138.35, "lane", "queue", On("hero", .10, .25, follow=True, push=-.10, zoom=(.80, .56), hand=.4), [hero((-.10, 3.6), 180, [(0, "walk-relaxed", (.42, 5.75)), (3.4, "stand-calm")], look=[(0, (.6, 8, 1.4)), (4.5, (1.6, 7.4, 1.7))]), *waves(-.95, 2, 2.6, -1.2, 15, 178)], snd=[("steps", .1, 3.0, .5), ("dread", 3.5, None, .5), ("low_hit", 4.5, None, .5)], lv=dict(sun=.62))
sh(146.50, "lane", "car", On("driver", -.10, .30, push=.6, zoom=(.66, .58), hand=.3), [driver((.05, -12.95), -35, "stand-hands-pockets", look=[(0, (-6, -8, 1.4)), (2.6, "camera")]), tech((2.55, -10.45), -100, "idle-talkingphone")], things=[CARD((1.35, -11.1, 0), 105)], lv=dict(sun=.62), snd=[("tension", 0, None, .4)])

# ================================================================== among the candles
sh(152.10, "lane", "door", Cam(move=lambda t: (.10 + .10 * t + .02 * math.sin(t * 7), .02 * math.sin(t * 7), .2 + .50 * t), aim=(.10, .0), zoom=(.80, .60), hand=1.8), over=[bodycam(96, glitch=[(.9, 1.1), (1.5, 2.4)], lost=2.2)], snd=[("steps", 0, 2.2, .5), ("glitch", 1.0, 1.3, .5), ("power_down", 2.15, None, .4)], lv=dict(sun=.62, hut=1.8), focus=3.0, aperture=.3)
sh(155.15, "hut", "wide", Cam(truck=-.30, push=.22, hand=.25), [old(look="camera")], snd=[("low_hit", .1, None, .5)], focus="sheikh")
sh(158.18, "hut", "candles", Cam(truck=.12, push=.08, hand=.25), [old()], snd=[("fire", 0, None, .2)], focus=1.75, aperture=1.0)
sh(161.15, "hut", "wide", Cam(push=.22, zoom=(.98, .92)), [hero((.02, -2.1), 180, [(0, "walk-cautious", (.02, -1.15)), (2.6, "greeting"), (4.4, "stand-calm")], look=(0, 1.05, .9)), old(look=(0, -1.1, 1.5), bend={"lowerarm_r": lambda t: (-34 * ease((t - 3.2) / .6) * ease((5.4 - t) / .7), 0, 0)})], snd=[("steps", .1, 2.2, .35), ("cloth", .1, None, .4)], focus="sheikh")
sh(167.10, "hut", "hero", On("hero", .15, .15, push=.20, zoom=(.92, .86)), [sat()], snd=[("cloth", .1, None, .3)])
sh(171.55, "hut", "wide", On("sheikh", .28, .22, push=.20, truck=.06, zoom=(.80, .74)), [old(), sat()], focus="sheikh")
sh(174.88, "hut", "sheikh", On("sheikh", -.05, .18, push=.28, zoom=(.70, .58), hand=.2), [old(look=[(0, (0, -.62, .95)), (1.2, (0, .2, .1))], bend={"spine_02": lambda t: (3.5 * math.sin(t * 1.9), 0, 0)})], snd=[("tension", 0, None, .5), ("riser", 2.2, 2.2, .4)], lv=dict(first=flicker(1.0, .35, 8)))
sh(183.45, "hut", "wide", Cam(push=.40, truck=-.10, hand=.25), [old(look=(0, .2, .1)), sat(look=[(0, (0, 1, .9)), (1.4, (-2.4, 1.0, .5)), (2.7, (1.0, 2.4, .5)), (4.6, (0, 1.05, .95))])], lv=dict(own=lambda t: CAN(t) * ease((t - .9) / 1.6), glow=lambda t: .5 + .35 * ease((t - .9) / 1.6), day=.35), snd=[("fire", .8, None, .35), ("whoosh", .8, None, .35), ("low_hit", .9, None, .5)], focus="sheikh")
PL["hut"][1].update(own=flicker(.8, .16, 4), glow=flicker(.75, .12, 4), day=.25)      # from here on all the candles burn
sh(190.35, "hut", "hero", On("hero", -.06, .18, push=.30, zoom=(.86, .74), hand=.3), [sat(bend=PRESS(3.95), look=[(0, (-2.2, 1.2, .5)), (1.6, (0, 1.05, .95)), (4.6, (.1, .4, .7))])], snd=[("silence", 1.6, 2.2, 1.0), ("low_hit", 3.9, None, .9), ("breath", 4.3, 1.8, .6)])
sh(197.42, "hut", "wide", On("hero", -.42, .30, push=.25, zoom=(.72, .66), hand=.6), [sat(bend=PRESS(-1), look=[(0, (.1, .4, .7)), (.3, (1.2, -2.3, 1.5))]), old()], snd=[("heartbeat", .3, None, .7)])
sh(200.62, "hut", "hero", On("hero", .10, .15, push=.16, zoom=(.50, .45), hand=.8), [sat(bend=PRESS(-1), look=[(0, (-1.3, -2.2, 1.5)), (1.6, (1.2, -2.2, 1.3)), (2.9, (.1, .6, .6))])], snd=[("heartbeat", 0, None, .8), ("dread", 0, None, .5)])
sh(204.75, "hut", "sheikh", On("sheikh", .05, .16, push=.30, zoom=(.78, .62)), [old(look="camera")], snd=[("low_hit", .2, None, .4)])
sh(211.52, "hut", "wide", Cam(truck=-.35, push=.05, zoom=(1.0, .96)), [old(), sat(bend=PRESS(-1))], lv=dict(first=.55, own=lambda t: .75 * (.7 + .5 * noise(t, 4, 1.5))), snd=[("dread", 0, None, .6), ("steps", 1.6, 1.4, .10)], focus="sheikh")
sh(215.25, "hut", "hero", On("hero", .0, .30, push=.10, zoom=(.60, .54), hand=.4), [sat(look=[(0, (0, 1.05, .95)), (2.6, (.0, -.2, .5))], bend={**PRESS(-1), "lowerarm_l": lambda t: (-58 * ease((t - 2.5) / .6), 0, 0), "upperarm_l": lambda t: (-14 * ease((t - 2.5) / .6), 0, 0)})], snd=[("beep", 2.5, None, .3)])
sh(219.95, "hut", "sheikh", On("sheikh", -.12, .20, push=.16, zoom=(.92, .84)), [old(bend={"lowerarm_r": lambda t: (-40 * ease((t - .3) / .5) * ease((2.6 - t) / .6), 0, 0), "lowerarm_l": lambda t: (-40 * ease((t - .3) / .5) * ease((2.6 - t) / .6), 0, 0)})])
sh(223.25, "hut", "hero", On("hero", .02, .04, push=.14, zoom=(.42, .36), hand=.9), [sat(bend=PRESS(-1), look=[(0, (0, 1.05, .95)), (2.0, (-.4, .3, .3)), (5.0, (0, 1.05, .95))])], snd=[("heartbeat", 0, None, 1.0), ("breath", .8, 2.2, .7), ("breath", 4.6, 2.0, .6)])
sh(231.15, "hut", "sheikh", On("sheikh", .10, .20, push=.36, zoom=(.98, .74)), [old(bend={"lowerarm_r": lambda t: (-46 * ease((t - .4) / .6) * ease((3.6 - t) / .8), 0, 0), "upperarm_r": lambda t: (-18 * ease((t - .4) / .6) * ease((3.6 - t) / .8), 0, 0)}, look=[(0, (0, -.62, .95)), (4.4, "camera")])], snd=[("low_hit", 4.9, None, .4)])
OUT3 = (at(273.30, 260.62), at(274.05, 260.62) + .25)
sh(260.62, "tab", "low", Cam(push=.13, truck=.05, start=(.02, .03, -.05), hand=.2), snd=[("fire", 0, None, .25), ("dread", 0, None, .4), ("breath", OUT3[0] - .15, .5, .5), ("breath", OUT3[1] - .15, .5, .5)], things=candles3(OUT3), lamps=candle_lamps(OUT3), lv=dict(lamp=.05, cold=.35), focus=(0, .13, .22), aperture=.8)
sh(275.45, "duneN", "far", Cam(push=2.6, hand=.12, zoom=(.90, .84)), things=[door(0)], snd=[("wind", 0, None, .5)], focus=40.0, aperture=.2, expose=1.5)
sh(278.12, "hut", "wide", On("sheikh", .25, .25, start=(-.2, .05, .2), push=.22, zoom=(.76, .70)), [old(), sat(bend=PRESS(-1))], focus="sheikh")
sh(283.55, "hut", "hero", On("hero", .0, .12, push=.18, zoom=(.62, .52), hand=.7), [sat(bend=PRESS(-1), look=[(0, (0, 1.05, .95)), (2.4, (.2, .3, .3))])], snd=[("heartbeat", 0, None, .7)])
sh(288.42, "hut", "sheikh", On("sheikh", -.05, .16, push=.12, zoom=(.70, .62), hand=.2), [old(look=[(0, (0, -.62, .95)), (1.6, (-.15, -1.8, 1.7))], bend={"lowerarm_r": lambda t: (-52 * ease((t - 2.4) / .3), 0, 0)})], snd=[("silence", 1.9, .9, 1.0), ("low_hit", 2.85, None, .6)])
sh(292.35, "hut", "hero", On("hero", .0, .22, push=.18, zoom=(.84, .78), hand=.4), [sat(look=[(0, (0, 1.05, .95)), (1.6, (.6, -2.0, 1.2))], bend={"clavicle_r": lambda t: (0, 13 * (1 - ease((t - .75) / .2)), 0), "spine_03": lambda t: (7 - 13 * ease((t - .75) / .35), 0, 0)})], lv=dict(own=lambda t: CAN(t) * (.8 if t < .7 else .0), glow=lambda t: .75 if t < .7 else .45), snd=[("whoosh", .55, None, .6), ("breath", 1.0, 1.6, .8)])
sh(295.72, "hut", "wide", Cam(push=.20, truck=.10, start=(-.1, .0, -.1), hand=.6), [hero((0, -.55), 180, [(0, "stand-look-down"), (.7, "dizzy"), (1.7, "walk-cautious", (.35, -2.45))], look=[(0, (0, 1, .9)), (1.6, None)]), old(look=(0, -1.6, 1.3))], lv=dict(own=0, glow=.45), snd=[("steps", 1.8, None, .4), ("breath", .2, 3.0, .6), ("cloth", 4.2, None, .4)], focus="hero")
sh(301.05, "lane", "queue", Cam(push=.15, truck=-.12, zoom=(.90, .86), hand=.7), [hero((.55, 6.35), 0, [(0, "walk-cautious", (.10, 4.4)), (4.2, "walk-relaxed", (-.1, 1.0))], look=(0, -8, 1.0)), *waves(-1.02, 4, 4.2, -1.3, 21, 60)], snd=[("breath", 0, 2.5, .6), ("steps", .2, None, .45), ("crowd", 0, None, .3)], lv=dict(sun=.7), focus="hero")
table(306.45, things=[flat("phone", 0, .02, .006, -6, message("انقطعت الإشارة", t0=.4, size=(480, 1032), fs=58, col=(236, 80, 64), bg=(10, 12, 16), prompt=False), emit={"face": 3.2})], cam=Cam(push=.08, hand=.7, zoom=(.66, .58), aim=(0, .02)), snd=[("glitch", .1, .5, .5), ("beep", 1.3, None, .4), ("tension", 0, None, .4)], lamp=.5, cold=.9)
ride(311.15, "carE", "dusk", "back", Cam(push=.12, hand=.8), drv=driver, pas=(hero, "sit-calm", (2.0, 3.0, .9)), left=(tech, "sit-calm", (.3, .2, 1.2)), speed=20, snd=[("door_slam", .1, None, .5), ("engine_start", .3, None, .4)], e=.40)
ride(315.45, "carE", "dusk", "front", Cam(start=(-.09, 0, -.10), push=.08, truck=.02, zoom=(1.04, 1.02), hand=.7), drv=(driver, "driving", (-.3, 3, 1.1)), pas=(hero, "sit-calm", (1.6, 1.6, .8)), left=(tech, "sitting-talking", (.36, .0, 1.2)), e=.6, focus="hero")
ride(319.55, "carE", "dusk", "front", FACE("hero", .1, .12, (.95, .84), side="passenger"), pas=(hero, "sit-calm", [(0, (1.8, 1.2, .7)), (5.0, (.4, 3, 1.0))]), drv=(driver, "driving", None), right=(tech, "sit-calm", [(0, (.2, .4, 1.2)), (4.2, (3, 1, 1))]), e=.6, focus="hero", snd=[("heartbeat", .5, 3.5, .3)])
sh(327.35, "flatN", "door", Cam(push=.20, hand=.3), [hero((.62, -1.45), 160, [(0, "stand-calm"), (1.0, "walk-cautious", (.10, .2))], look=(-.6, 1.5, .4))], nochair=True, snd=[("door", .1, None, .5), ("steps", 1.1, 3.0, .35)], focus="hero")
sh(333.65, "flatN", "bed", Cam(push=.22, hand=.25), [hero((-.98, .62), 75, "sit-bed-edge", look=(.4, .6, .1))], nochair=True, snd=[("tick", .4, 3.5, .35), ("breath", 1.2, 1.8, .35)], lv=dict(lamp=.6), focus="hero")
sh(337.85, "flat", "window", Cam(push=.10, zoom=(.90, .82), hand=.25), [hero((.15, .95), 160, "stand-hands-pockets", look=(.7, 3, 2.0))], nochair=True, snd=[("birds", .2, 4, .4)], focus="hero")
table(341.98, [sheet(notes("ما رأيته أمس", ["شموع تشتعل وحدها", "يد على كتفي", "ولا أحد خلفي", "- خدعة؟"], -.6, 24), 0, .0, .38, .50, 4)], cam=Cam(start=(0, .04, .13), push=.05, look=(0, -.04), hand=.3), snd=[("tick", .2, 4, .25), ("paper", .1, .4, .3)])
sh(346.65, "flat", "front", On("hero", -.05, .20, push=.20, zoom=(.72, .66)), [hero((1.06, .88), 90, "sit-calm", look=[(0, (1.4, .84, .8)), (1.5, (1.9, 1.6, 1.4))])], pc=DARK, snd=[("chair", .3, None, .3)])
table(350.35, [sheet(notes("السؤال الجديد", ["من هو الشيخ الثالث؟", "أين يعيش؟"], .1, 17, ring=1, seed=9), 0, .0, .38, .50, -5)], cam=Cam(start=(.02, .07, .16), push=.06, hand=.3), snd=[("tick", .2, 4, .25), ("tension", 0, None, .35)])

# ================================================================== back to the old man, alone
ride(356.05, "carE", "dusk", "back", Cam(push=.14, hand=.7), drv=hero, speed=26, e=.62, snd=[("engine_start", .1, None, .5)])
ride(361.25, "carE", "dusk", "front", FACE("hero", -.12, .14, (.98, .82), .06, .7), drv=(hero, "driving", [(0, (-.3, 3, 1.1)), (4.6, (-.1, 3, 1.35)), (6.0, (-.3, 3, 1.1))]), e=.55, snd=[("tension", 3.5, None, .35)])
sh(368.85, "laneE", "lane", Cam(push=.70, hand=.35), [hero((.10, -3.6), 180, [(0, "walk-relaxed", (.35, .4))], look=(.6, 8, 1.4)), guard((1.34, 7.45), 0, "idle-foldarms", look=(0, 0, 1.4))], snd=[("steps", 0, None, .5), ("dog", 1.8, None, .2)], focus="hero")
sh(372.95, "laneE", "door", On("guard", .22, .32, start=(.05, -.10, .1), push=.25, zoom=(.80, .74), hand=.3), [guard((1.30, 7.40), -35, "stand-calm", bend=HAND(2.1), look=(.35, 6.0, 1.6)), hero((-.12, 6.0), 150, "stand-calm", look=(1.3, 7.4, 1.75))], snd=[("cloth", 3.2, None, .4)])
sh(379.65, "hutE", "wide", Cam(push=.28, truck=-.12), [hero((.02, -2.1), 180, [(0, "walk-cautious", (.02, -1.2)), (3.0, "stand-calm")], look=(0, 1.05, .9)), old(look=(0, -1.1, 1.4), bend={"lowerarm_r": lambda t: (-38 * ease((t - 4.0) / .5), 0, 0)})], snd=[("steps", .1, 2.4, .35), ("cloth", .1, None, .4)], focus="sheikh")
sh(385.45, "hutE", "hero", On("hero", .0, .28, push=.14, zoom=(.66, .60), hand=.5), [sat(look=[(0, (0, 1.05, .95)), (1.0, (0, -.2, .3)), (3.2, (0, 1.05, .95))])], snd=[("heartbeat", .2, 3.0, .45), ("breath", 2.6, 1.2, .5)])
sh(389.35, "hutE", "wide", On("sheikh", .28, .22, push=.24, truck=.05, zoom=(.80, .72)), [old(), sat()], focus="sheikh")
sh(395.95, "hutE", "sheikh", On("sheikh", .0, .14, push=.20, zoom=(.66, .58), hand=.25), [old(look="camera", bend={"spine_03": lambda t: (2.2 * math.sin(t * 9) * ease((1.8 - t) / .6), 0, 0)})])
sh(423.48, "hutE", "hero", On("hero", -.10, .16, push=.22, zoom=(.80, .72)), [sat()])
sh(427.98, "hutE", "candles", Cam(truck=-.12, push=.10, start=(.06, .04, .0), hand=.25), [old(bend={"neck_01": lambda t: (0, 0, 9 * math.sin(t * 4.2) * ease((t - 3.2) / .4) * ease((5.4 - t) / .5))})], focus=2.0, aperture=.9, snd=[("fire", 0, None, .25)])
sh(433.65, "hutE", "wide", Cam(push=.35, hand=.5, zoom=(.92, .84)), [old(look=[(0, (0, -.6, .95)), (.35, (0, .3, 3.0))], bend={"spine_02": lambda t: (-9 * ease((t - .3) / .3) + 3 * math.sin(t * 7) * ease((t - 1.6) / .5), 0, 0)}), sat(look=(0, 1.05, 1.1), bend=STIFF)], lv=dict(first=lambda t: 1.0 if t < .35 else .16 + .10 * noise(t, 2, 9), own=lambda t: .45 if t < .35 else .05, glow=lambda t: .7 if t < .35 else .16, day=.25), snd=[("whoosh", .2, None, .7), ("low_hit", .35, None, .9), ("dread", .4, None, .8), ("riser", 2.6, 2.4, .5)], expose=1.5, focus="sheikh")
sh(438.75, "hutE", "sheikh", On("sheikh", .0, .16, push=.20, zoom=(.72, .62), hand=.25), [old(look="camera")], lv=dict(first=lambda t: .16 + .84 * ease((t - .1) / .9), own=lambda t: .45 * ease((t - .4) / .9), glow=lambda t: .7 * ease(t / 1.0)), snd=[("fire", 0, None, .25)])
sh(443.85, "dune", "path", Cam(push=.8, zoom=(.86, .80), hand=.15), things=[door(OPEN)], lv=dict(sun=(.55, .45, .38), sky=(.5, .5, .55)), haze=.014, haze_col=(.36, .29, .23), over=[veil((236, 224, 200), .55, .46)], snd=[("whoosh", 0, None, .3)], focus=11.0, aperture=.3)
sh(447.25, "hutE", "wide", On("sheikh", .10, .20, start=(-.2, .0, .3), push=.20, zoom=(.72, .66)), [sat(), old(bend={"lowerarm_r": lambda t: (-60 * ease((t - .4) / .4), 0, 0), "upperarm_r": lambda t: (-26 * ease((t - .4) / .4), 0, 0)})], snd=[("low_hit", 3.3, None, .4)], focus="sheikh")
table(451.45, [sheet(notes("طريق الكوخ", ["الاتجاه:  . . . . . .", "المكان:  . . . . . . . .", "لا أستطيع أن أكتبه"], .0, 18, seed=12), 0, .0, .38, .50, 4)], cam=Cam(start=(0, .06, .14), push=.06, hand=.3), snd=[("tick", .3, 3.5, .25)])
sh(456.05, "laneE", "queue", Cam(push=.10, truck=.10, zoom=(.92, .88), hand=.4), [hero((.55, 6.5), 0, [(0, "walk-relaxed", (.05, 1.2))], look=[(0, (0, -6, 1.2)), (3.0, (-.4, 2, .1))])], snd=[("steps", 0, None, .5), ("cloth", .1, None, .3)], focus="hero")
sh(461.15, "laneE", "car", On("hero", .10, .30, follow=True, push=.45, zoom=(.80, .70), hand=.3), [hero((-2.3, -11.4), 20, [(0, "walk-relaxed", (-.35, -13.0)), (3.1, "stand-look-down", {"face": 135, "turn": .7})], look=(1.3, -11.2, 1.0))], things=[CARD((1.35, -11.1, 0), 105)], snd=[("steps", 0, 2.8, .45), ("tension", 0, None, .35)])
ride(465.65, "carE", "dusk", "front", FACE("hero", -.10, .10, (.84, .72), .05, .3), drv=(hero, "driving", [(0, (-.3, 1.0, .9)), (2.2, (-.2, 3, 1.3))]), speed=0.0, e=.35, bed=False, snd=[("wind", 0, None, .4), ("engine_start", 3.6, None, .5)])
sh(470.65, "hotel", "beds", Cam(truck=-.30, push=.25, hand=.25), [hero((-.35, .10), 150, [(0, "walk-relaxed", (-.05, 1.25)), (2.0, "stand-hands-pockets")], look=(.4, 3, 1.3))], snd=[("door", .1, None, .35), ("cloth", 1.0, None, .3)], focus="hero")
on_map(475.12, (False, True), snd=[("paper", .1, .6, .4), ("tension", 0, None, .3)], cam=Cam(push=.16, truck=.05, look=(.04, -.03)))

# ================================================================== the road into the desert
ride(482.12, "carD", "bare", "back", Cam(push=.16, hand=.7), drv=hero, speed=27, lv=dict(day=(.95, .88, .82), sun=(1.0, .8, .6)), snd=[("engine_start", .1, None, .4)])
ride(486.10, "carS", "bare", "front", Cam(push=.14, truck=-.08, hand=.8), drv=(hero, "driving", [(0, (-.3, 3, 1.1)), (3.4, (-1.6, 1.6, 1.0)), (4.8, (-.3, 3, 1.1))]), speed=28, lv=dict(day=lambda t: (1.0, .90 - .02 * t, .80 - .03 * t), sun=lambda t: .7 + .08 * t), snd=[("wind", 2, None, .3)])
sh(494.15, "edge", "high", Cam(push=.9, zoom=(1.0, .94), hand=.15), things=[CARD(lambda t: (.55, -17 + 15.0 * ease(t / 4.9), .03), 180)], snd=[("car", 0, 4.6, .5), ("brakes", 4.0, None, .30)], focus=18.0, aperture=.15)
sh(499.85, "edge", "tracks", Cam(push=.30, aim=(.16, .0), hand=.2), things=[CARD((.55, -2.0, .03), 180)], snd=[("wind", 0, None, .4)], focus=14.0, aperture=.2)
ride(506.05, "carS", "sea:noon", "back", Cam(push=.20, zoom=(1.0, .92), hand=.35), drv=(hero, "sit-calm", [(0, (-1.5, 6, 1.1)), (2.2, (2.0, 6, 1.1))]), speed=0.0, bed=False, snd=[("wind", 0, None, .6), ("tick", .3, 4.5, .3)])
sh(511.75, "edge", "side", Cam(push=.30, truck=.20, zoom=(1.0, .94), hand=.25), things=[CARD((-.55, -1.9, .03), 180)], snd=[("tension", 0, None, .35)], focus=5.0, aperture=.4)
ride(516.75, "carS", "sea:noon", "front", FACE("hero", -.10, .08, (.82, .62), .06, .25), drv=(hero, "driving", (-.2, 3, 1.1)), speed=0.0, bed=False, snd=[("wind", 0, None, .3), ("silence", 2.0, 1.8, 1.0)])
KN = at(520.75, 520.55) + .15
ride(520.55, "carS", "sea:noon", "back", On((-.62, .5, 1.24), -.05, .05, push=.10, start=(-.20, .07, .02), zoom=(.80, .74), hand=1.0), drv=(hero, "sit-calm", [(0, (-.2, 3, 1.1)), (KN + .15, (-1.4, .7, 1.25))]), more=[bedu((-1.10, .62), 104, [(0, "knock"), (2.4, "stand-calm")], look=(-.36, .2, 1.1), lift=-.34, lean=14)], things=[TURB()], speed=0.0, bed=False, snd=[("wind", 0, None, .5), ("knock", KN, None, 1.0), ("low_hit", KN, None, .8), ("breath", KN + .3, 1.2, .7)])
sh(526.55, "edge", "window", On("bedu", -.22, .30, push=.25, truck=.12, zoom=(.98, .90), hand=.25), [bedu((-1.72, -1.52), 82, "stand-calm", look=(-.9, -1.75, 1.15))], things=[CARD((-.42, -1.95, .03), 180), TURB()], snd=[("cloth", .4, None, .25)])
ride(531.75, "carS", "sea:noon", "front", FACE("hero", -.10, .12, (.92, .80), .05, .35), drv=(hero, "driving", [(0, (-1.4, .4, 1.25)), (4.6, (-.4, 3, 1.1)), (5.4, (-1.4, .4, 1.25))]), speed=0.0, bed=False, snd=[("wind", 0, None, .55), ("glass", .1, .2, .12)])
sh(537.70, "edge", "window", On("bedu", -.12, .16, start=(.0, .02, .3), push=.20, zoom=(.62, .54), hand=.25), [bedu((-1.72, -1.52), 75, "idle-talking", look=[(0, (-.9, -1.75, 1.15)), (2.0, (6, 9, 1.6)), (3.6, (-.9, -1.75, 1.15))])], things=[CARD((-.42, -1.95, .03), 180), TURB()])
ride(542.75, "carS", "sea:noon", "back", On((-.62, .5, 1.24), -.10, .05, push=.12, start=(-.18, .07, .08), zoom=(.76, .70), hand=.35), drv=(hero, "sit-calm", [(0, (-1.4, .7, 1.25)), (2.2, (.4, 6, 1.1)), (3.4, (-1.4, .7, 1.25))]), more=[bedu((-1.10, .62), 104, "idle-listening", look=(-.36, .2, 1.1), lift=-.34, lean=12)], things=[TURB()], speed=0.0, bed=False, snd=[("wind", 0, None, .5)])
sh(547.55, "edge", "side", Cam(push=.10, truck=-.25, hand=.25), [bedu((-1.75, -.9), 180, [(0, "stand-calm"), (1.2, "walk-relaxed", (-1.2, 1.15)), (3.7, "walk-relaxed", (.62, 1.0)), (5.9, "walk-relaxed", (.72, -.9))], look=None)], things=[CARD((-.55, -1.9, .03), 180), TURB()], snd=[("steps_gravel", 1.2, None, .4)], focus="bedu")

# ================================================================== the bedouin and the cat
LAP = (.38, .33, .67)


def two(x, cam, place="carS", land="sea:noon", h="driving", hl=(-.3, 3, 1.1), b="sit-calm", bl=None, c="sit", cl=None, cface=180, snd=(), speed=8.0, bend=None, **k):
    """Both in the car from the front, the cat on the bedouin's knees."""
    ride(x, place, land, "front", cam, drv=(hero, h, hl), more=[bedu(PAS, 180, b, look=bl, lift=SC, bend=bend or {}), cat(LAP, cface, c, look=cl, scale=1.0)], things=[TURB()], speed=speed, snd=snd, **k)


GOLD = dict(place="carG", land="sea:gold")
two(556.05, Cam(push=.08, start=(.0, .0, -.10), hand=.35), h="sit-calm", hl=(.4, .2, .9), bl=(-.3, .3, 1.1), cl=(-.36, .3, 1.1), speed=0.0, bed=False, snd=[("wind", 0, None, .4), ("door_slam", .5, None, .5), ("cat", 2.6, None, .5)], focus="bedu")
two(560.35, CATC((.86, .72), .35), h="sit-calm", cl="camera", speed=0.0, bed=False, snd=[("wind", 0, None, .4), ("cat", .6, None, .5), ("low_hit", .2, None, .3), ("engine_start", 4.6, None, .4)])
sh(565.95, "edge", "tracks", Cam(push=.25, rise=.06, aim=(.16, .0), hand=.2), things=[CARD(lambda t: (.55 + .10 * max(t - .5, 0) + .09 * max(t - .5, 0) ** 2, *AWAY(t)), lambda t: 180 - 13 * ease((t - .5) / 3.0))], snd=[("car", .3, None, .6)], focus=12.0, aperture=.2)
ride(571.15, "carS", "sea:noon", "back", Cam(push=.14, hand=1.0), drv=hero, pas=(bedu, "sit-calm", (1.5, 8, 1.1)), things=[TURB()], speed=8.0)
shots[-1].actors[1].bend = {"upperarm_r": lambda t: (-58 * ease((t - .5) / .5) * ease((2.6 - t) / .5), 0, 0), "lowerarm_r": lambda t: (-12 * ease((t - .5) / .5) * ease((2.6 - t) / .5), 0, 0)}
two(579.05, FACE("hero", .05, .14, (.96, .80), .06, .9), hl=[(0, (.4, .2, 1.2)), (1.4, (-.3, 3, 1.1)), (4.0, (.4, .2, 1.2))], bl=(.4, 4, 1.1), focus="hero")
ride(584.85, "carG", "sea:gold", "back", Cam(push=.10, truck=.08, start=(-.04, .02, .05), zoom=(.92, .86), hand=1.0), drv=hero, pas=(bedu, "sit-calm", [(0, (.5, 8, 1.1)), (3.4, (-.36, .6, 1.2))]), things=[TURB()], speed=8.0)
two(590.85, FACE("bedu", .0, .12, (.98, .88), .05, .9), bl=[(0, (-.36, .3, 1.2)), (2.4, (.4, 4, 1.1))], cl=(.0, 3, 1.0), focus="bedu", **GOLD)
two(596.05, Cam(push=.08, start=(.03, .0, -.08), truck=-.05, hand=.9), hl=(.4, .3, 1.2), bl=(.4, 4, 1.1), focus="hero", **GOLD)
two(601.85, FACE("bedu", .02, .10, (.88, .72), .06, .8), bl=(-.36, .3, 1.2), cl=(.0, 3, 1.0), focus="bedu", snd=[("low_hit", 1.9, None, .5)], **GOLD)
two(606.85, CATC((.84, .70)), cl=[(0, (.0, 3, 1.0)), (.55, (.36, .02, 1.35))], bl=[(0, (-.36, .3, 1.2)), (1.4, (.40, .3, .7))], snd=[("silence", .3, 1.2, .8), ("cat", .75, None, .6), ("low_hit", .55, None, .6)], **GOLD)
two(610.05, FACE("bedu", -.02, .10, (.74, .66), .04, 1.1), bl=[(0, (.40, .3, .7)), (1.2, (1.2, 2, 1.0)), (2.4, (.40, .3, .7))], bend=STIFF, focus="bedu", snd=[("breath", .2, 2.4, .7), ("heartbeat", 0, None, .4)], **GOLD)
two(613.45, Cam(push=.10, start=(-.02, .0, -.08), truck=.04, hand=.9), hl=(.4, .3, 1.2), bl=[(0, (.4, 4, 1.1)), (2.0, (-.36, .3, 1.2))], focus="bedu", **GOLD)
ride(619.35, "carG", "sea:gold", "back", Cam(push=.14, truck=-.05, hand=.9), drv=hero, pas=(bedu, "sit-calm", (.5, 8, 1.1)), things=[TURB()], speed=9.0)
sh(625.65, "dune", "far", Cam(truck=1.8, push=1.2, hand=.15), snd=[("car", 0, 4.5, .35), ("brakes", 4.7, None, .2)], things=[door(0)], focus=40.0, aperture=.12)

# ================================================================== the hut
sh(631.65, "dune", "path", Cam(push=1.6, hand=.2), things=[door(0)], snd=[("wind", 0, None, .4), ("car", 0, 4.0, .3), ("brakes", 3.8, None, .25)], focus=10.0, aperture=.3)
sh(637.75, "dune", "far", Cam(push=2.4, zoom=(.62, .54), aim=(-.4, -.15), hand=.15), things=[door(0)], snd=[("low_hit", 1.6, None, .5)], focus=44.0, aperture=.12)
sh(641.15, "dune", "path", Cam(push=.40, hand=.25), [hero((1.15, -10.4), 170, [(0, "walk-relaxed", (.85, -9.2)), (1.7, "stand-calm")], look=(0, -3.4, 1.4)), bedu((-.35, -9.9), 178, "stand-calm", look=(0, -3.4, 1.4))], things=[door(0), TURB()], snd=[("door_slam", .1, None, .4), ("steps_gravel", .1, 1.6, .4)], focus="hero")
sh(645.45, "edge", "road", On("hero", .20, .30, push=.25, truck=.15, zoom=(.86, .80), hand=.5), [hero((-.75, 1.2), 200, [(0, "stand-calm"), (1.1, "stand-calm", {"face": 60, "turn": .9}), (2.8, "stand-calm", {"face": -40, "turn": .9})], look=[(0, (0, 8, 1.4)), (.7, (2.0, 1.4, 1.4)), (2.6, (-3, -4, 1.2))])], things=[CARD((.75, -3.4, .03), 180)], snd=[("silence", 1.0, 2.2, 1.0), ("low_hit", 1.5, None, .5)], lv=dict(sun=(1.0, .72, .48)))
sh(649.85, "dune", "path", On("cat", .05, -.12, start=(-.3, -.72, 2.9), push=.40, zoom=(.62, .56), hand=.25), [cat((-.32, -8.0), 25, [(0, "sit"), (2.4, "idle-alert")], look="camera")], things=[door(0)], snd=[("cat", 2.3, None, .55), ("dread", 0, None, .3)])
sh(653.95, "dune", "path", On((-.2, -6.2, .8), .0, .10, start=(-.2, -.45, 1.6), push=.40, zoom=(.74, .66), hand=.25), [cat((-.32, -8.0), 180, [(0, "walk", (-.10, -6.75)), (4.6, "idle-alert", {"face": 60, "turn": .8})], look=[(0, None), (4.7, "camera")])], things=[door(0)], snd=[("tension", 0, None, .35), ("cat", 4.9, None, .4)], focus="cat")
sh(659.90, "dune", "door", Cam(push=.25, zoom=(.96, .88), hand=.25), [hero((-.65, -7.0), 175, [(0, "walk-cautious", (.02, -4.18)), (6.2, "knock")], look=(.05, -3.4, 1.4)), cat((-.20, -5.35), 175, [(0, "walk", (-.62, -4.0)), (4.6, "sit", {"face": 60, "turn": .5})])], things=[door(0)], snd=[("steps_gravel", 0, 5.6, .35), ("knock", 6.65, None, .8)], focus="hero")
sh(667.75, "dune", "door", Cam(push=.18, zoom=(.84, .78), aim=(.10, .06), hand=.25), [young((.08, -3.02), 0, [(0, "stand-calm"), (1.7, "idle-subtle")], look=(-.2, -4.7, 1.5)), hero((-.42, -4.62), 160, "stand-calm", look=(.05, -3.1, 1.5))], things=[door(0, OPEN, .15, 1.6)], snd=[("door", .15, None, .7)], lv=dict(lamp=flicker(2.2, .14, 4)), focus="king")
sh(671.95, "dune", "door", On("king", .05, .30, start=(.3, .0, 1.35), push=.18, zoom=(.66, .56), hand=.25), [young((.08, -3.05), -12, "idle-subtle", look=(-.5, -4.7, 1.5))], things=[door(OPEN)], lv=dict(lamp=flicker(2.2, .14, 4)))
sh(678.15, "dune", "door", Cam(push=.15, zoom=(.90, .86), aim=(.05, .03), hand=.25), [young((.10, -3.08), -20, "idle-subtle", bend=HAND(.3, 3.4), look=(-.42, -4.6, 1.5)), hero((-.42, -4.62), 160, "stand-calm", look=(.05, -3.1, 1.5))], things=[door(OPEN)], lv=dict(lamp=flicker(2.2, .14, 4)), focus="king", snd=[("low_hit", 1.4, None, .35)])
sh(683.05, "inside", "match", On((.0, .2, 1.45), .0, .22, push=.30, zoom=(.72, .62), hand=.25), [young((.32, .55), -28, [(0, "stand-calm"), (4.6, "head-nod"), (6.4, "idle-subtle")], look=(-.45, -.35, 1.55)), hero((-.48, -.30), 145, "idle-talking", look=(.3, .55, 1.5))], snd=[("steps_wood", .1, 1.0, .3)], focus="king")
sh(691.15, "inside", "mat", On("hero", .0, .25, push=.20, zoom=(.62, .55), hand=.35), [hero((-.75, -.35), 120, "idle-subtle", look=(.1, .6, 1.5))])
sh(695.45, "inside", "mat", On("fancy", .0, .35, push=.35, zoom=(.90, .80), hand=.25), [Actor("man_old2", at=(-.28, .62), face=20, do="stand-look-down", id="fancy", tint={"djellaba": (.05, .06, .09), "hood": (.05, .06, .09), "hood lining": (.04, .05, .08)}, lean=16)], lv=dict(sun=0, sky=(.08, .12, .22), gaps=.05, lamp=flicker(.8, .3, 5)), over=[veil((6, 8, 14), .9, .30)], snd=[("whoosh", 0, None, .4), ("dread", 0, None, .5)])
sh(700.15, "inside", "match", On("king", .18, .35, push=.24, zoom=(.80, .70), hand=.35), [young((.30, .55), -20, "idle-talking", look=(-.45, -.55, 1.5)), hero((-.55, -.55), 150, "confused", look=(.3, .55, 1.5))])
sh(706.75, "inside", "mat", On((-.35, .2, 1.45), .0, .28, push=.20, zoom=(.84, .78), hand=.3), [hero((-.75, -.35), 120, "yes", look=(.05, .75, 1.5)), young((.05, .75), -40, [(0, "stand-calm"), (3.4, "idle-talking")], look=(-.7, -.35, 1.5))], focus="king")
sh(714.65, "inside", "match", Cam(push=.35, rise=-.25, look=(0, -.35), hand=.2), [young((-.95, 1.25), -20, "stand-calm", look=(0, -2.5, 1.4))], over=[dust(50, 4, (255, 206, 150), .45)], snd=[("steps_wood", .1, 1.6, .35), ("cloth", 3.5, None, .25)], focus=3.2)
SIT_K, SIT_H = (-.10, .62), (-.35, -.52)
sat8 = lambda do="sit-cross-legged", **k: hero(SIT_H, 168, do, **{**dict(look=(*SIT_K, .95)), **k})   # noqa: E731
ksat = lambda do="sit-cross-legged", **k: young(SIT_K, 0, do, **{**dict(look=(*SIT_H, .95)), **k})   # noqa: E731
sh(721.95, "inside", "mat", On((-.22, .05, .72), .0, .10, push=.20, hand=.25), [ksat(bend={"lowerarm_r": lambda t: (-42 * ease((t - .3) / .5) * ease((2.6 - t) / .6), 0, 0)}), sat8()], focus="king", snd=[("cloth", 1.8, None, .3)])
sh(726.55, "inside", "match", On("king", .05, .16, push=.28, zoom=(.62, .54), hand=.25), [ksat(look="camera")])
sh(730.75, "inside", "mat", On("hero", .05, .20, push=.24, zoom=(.72, .62), hand=.3), [sat8(look=[(0, (*SIT_K, .95)), (4.0, (.2, 1.6, 1.5)), (6.0, (*SIT_K, .95))]), ksat()])
sh(738.25, "inside", "match", On("king", .0, .10, push=.24, zoom=(.44, .36), hand=.25), [ksat(look="camera")], snd=[("low_hit", 1.5, None, .4)])
sh(741.95, "inside", "match", Cam(push=.08, hand=.25), [young((.02, .55), 0, [(0, "stand-calm"), (.45, "walk-relaxed", (.02, -1.78))], look="camera", bend=GO(2.1))], over=[hand_over(2.5, 3.9)], snd=[("heartbeat", .6, None, .5), ("silence", 3.9, 1.6, 1.0)], lv=dict(lamp=flicker(1.6, .14, 4)), focus="king")

# ================================================================== the palace: the same camera, the same man
P0 = S(746.50) - .35                                              # his hand goes away
sh(0, "hall", "match", Cam(push=1.15, rise=.10, hand=.12, curve=lambda x: ease(max(x - .12, 0) / .88)), [king((.55, .15), 0, "stand-calm", look="camera")], at=P0 - .15, things=[CROWN()], over=[hand_over(-2.0, -1.0, (.15, 1.35)), dust(70, 9, (255, 214, 140), .5)], lv={**light_up(1.6, 1.15, .66), "moon": .75}, snd=[("whoosh", .1, None, .5), ("fire", 1.6, None, .25), ("low_hit", 1.6, None, .45), ("low_hit", 2.75, None, .55), ("boom", 3.9, None, .55)], focus="king", fog=.5)
sh(755.00, "hall", "match", On("king", .06, .42, push=.30, rise=.15, start=(.2, -.2, .6), zoom=(.74, .62), hand=.2), [king((.55, .15), 0, [(0, "stand-look-down"), (2.4, "idle-subtle")], look=[(0, (.55, -.4, .5)), (2.6, "camera")])], things=[CROWN()], over=[dust(50, 12, (255, 214, 140), .5)], snd=[("cloth", .4, None, .5)])
sh(760.65, "hall", "guest", On("hero", -.12, .10, start=(-.10, -.10, .0), truck=.25, push=.25, rise=.05, hand=.3), [hero((-.10, 17.6), 178, [(0, "walk-cautious", (.05, 18.6)), (3.0, "look-over-shoulder")], look=[(0, (2, 22, 5)), (2.2, (-3, 20, 5))])], snd=[("steps", .1, 2.8, .35)])
sh(766.15, "hall", "match", On((-.10, -.2, 1.55), .0, .22, push=.30, zoom=(.84, .78), hand=.2), [king((.55, .15), -30, "idle-talking", look=(-.75, -.7, 1.55)), hero((-.75, -.55), 140, "stand-calm", look=[(0, (-2, 6, 4)), (1.2, (.5, .1, 1.55))])], things=[CROWN()], focus="king")
sh(771.35, "hall", "arcade", On((-4.7, 3.6, 1.55), .05, .22, push=.45, truck=.10, zoom=(.80, .70), hand=.3), [hero((-5.15, 3.15), 40, [(0, "idle-listening"), (3.3, "idle-talking")], look=[(0, (-4.3, 4, 1.6)), (5.2, (-2, 9, 5)), (7.4, (-4.3, 4, 1.6))]), king((-4.30, 4.05), -45, [(0, "idle-talking"), (3.2, "idle-listening")], look=(-5.15, 3.1, 1.5))], things=[CROWN()], focus="hero")
sh(780.05, "hall", "match", On("king", -.05, .22, push=.26, zoom=(.56, .48), start=(.2, .0, .5), hand=.2), [king((.55, .15), -10, "idle-talking", look="camera")], things=[CROWN()])
sh(786.45, "hall", "arcade", Cam(truck=.30, push=.70, hand=.3), [king((-4.75, 3.4), 180, [(0, "walk-formal", (-4.75, 9.4))]), hero((-5.55, 2.2), 180, [(0, "walk-relaxed", (-5.45, 7.4))], look=[(0, (-7, 6, 2.5)), (2.4, (-2, 9, 4.6))])], things=[CROWN()], snd=[("steps", 0, None, .4)], focus="hero")
sh(791.85, "garden", "water", Cam(push=.35, zoom=(1.0, .86), hand=.12), snd=[("low_hit", .1, None, .4), ("birds", 1.2, 1.6, .15)], focus=12.0, aperture=.2, over=[dust(40, 15, (190, 210, 255), .25)])
sh(795.85, "garden", "park", Cam(push=.35, truck=-.15, zoom=(.80, .68), hand=.15), [horse((3.4, 27.0, -.38), 250, "eating", 1), horse((-1.6, 30.5, -.50), 120, [(0, "walk", (2.2, 33.5, -.56))], 2), horse((-4.5, 25.0, -.49), 60, "idle", 3)], snd=[("horse", .8, None, .5)], focus="horse1", aperture=.3)
sh(799.85, "hall", "guest", Cam(push=.35, hand=.12), lv={**light_up(.5, .75, .62, ("far", "mid", "near"), .04), "moon": .9}, snd=[("fire", .5, None, .3), ("cloth", 1.4, None, .4), ("steps", 1.8, 2.0, .15), ("door", 3.0, None, .25)], focus=9.0, aperture=.25)

# ================================================================== the guard
CATP = (-5.75, 10.1)
sh(809.25, "hall", "gate", Cam(push=.45, hand=.2), [cat(CATP, 60, "sit", look=(-4.6, 7.6, 1.4)), king((-4.55, 8.2), 200, "stand-calm", look=(*CATP, .3)), hero((-5.35, 7.45), 175, "stand-calm", look=(-6.8, 11.5, 1.5))], things=[CROWN()], snd=[("steps", 0, .8, .4)], focus="cat")
sh(815.75, "hall", "gate", On("cat", .05, .05, start=(-.1, -.62, 1.6), push=.35, zoom=(.56, .48), hand=.2), [cat(CATP, 30, "sit", look=[(0, (-4.6, 8.0, 1.5)), (1.0, (-5.4, 9.4, .0)), (2.6, (-4.6, 8.0, 1.5))])], snd=[("cat", .5, None, .6), ("low_hit", .3, None, .4)])
sh(820.45, "hall", "gate", On((-5.1, 8.5, 1.55), .0, .20, push=.25, start=(.1, .0, -.1), zoom=(.92, .86), hand=.25), [king((-4.75, 8.9), 200, [(0, "head-nod"), (2.6, "idle-subtle")], look=[(0, (*CATP, .3)), (3.4, (-5.6, 8.0, 1.55))]), hero((-5.55, 8.0), 150, "stand-calm", look=[(0, (*CATP, .3)), (3.0, (-4.75, 8.9, 1.55))])], things=[CROWN()], focus="king")
sh(827.05, "hall", "arcade", On("hero", -.10, .22, push=.20, start=(.0, .0, .15), zoom=(.56, .50), hand=.25), [hero((-5.10, 3.6), 60, "reject", look=(-4.3, 4.3, 1.6)), king((-4.25, 4.35), -60, "idle-listening", look=(-5.1, 3.6, 1.5))], things=[CROWN()])
sh(830.75, "hall", "gate", On("cat", .0, .0, start=(-.1, -.72, 2.0), push=.50, zoom=(.46, .36), hand=.2), [cat(CATP, 20, "sit", look="camera")], snd=[("low_hit", 1.4, None, .5), ("cat", 5.6, None, .5)])
sh(838.55, "hall", "arcade", On("hero", .0, .14, push=.18, start=(.0, .0, .2), zoom=(.44, .38), hand=.4), [hero((-5.10, 3.6), 60, [(0, "stand-look-down"), (2.0, "idle-subtle")], look=(-4.3, 4.3, 1.6))])
two(843.45, FACE("bedu", .0, .02, (1.0, .92), .05, .6), bl=(.4, 4, 1.1), cl="camera", over=[veil((250, 214, 160), .55, .42)], snd=[("whoosh", 0, None, .35)], focus="cat", **GOLD)
sh(847.15, "hall", "throne", Cam(push=.35, hand=.2), [king((.15, 21.0), -20, "idle-talking", look=(-1.2, 19.4, 1.5)), hero((-1.15, 19.75), 165, "stand-calm", look=(.15, 21.0, 1.6))], things=[CROWN()], focus="king")
sh(854.15, "edge", "tracks", Cam(push=.60, zoom=(.86, .80), hand=.15), lv=dict(sun=0, sky=(.035, .055, .12), dawn=0), haze=.004, haze_col=(.010, .016, .036), snd=[("night", 0, None, .4)], focus=14.0, aperture=.2, expose=1.7, things=[CARD((.55, -2.0, .03), 180, emit={"head": 1.5, "tail": 1.2})])
FL8 = lightning(1.5, 3.1, 3.7, 5.6, v=1.0)
sh(858.65, "duneN", "far", Cam(push=2.0, truck=-1.0, zoom=(.82, .78), hand=.2), things=[door(0)], lv=dict(sky=lambda t: tuple(v * (1 + 7 * FL8(t)) for v in (.024, .050, .125)), moon=lambda t: tuple(v * (1 + 4 * FL8(t)) for v in (3.6, 4.4, 5.6)), glim=0, lamp=0), snd=[("dread", 0, None, .6), ("thunder", 1.8, None, .35), ("thunder", 4.1, None, .45), ("horse", 5.0, None, .15)], focus=60.0, aperture=.15, expose=1.5)
sh(868.95, "hall", "gate", On((-6.35, 12.4, .75), .0, .0, push=.45, start=(.0, -.2, .8), zoom=(.56, .48), hand=.2), [cat((-6.05, 11.75), 40, "idle-alert", look="camera")], snd=[("sting", .1, None, .25)], focus="cat")
sh(874.50, "duneN", "path", Cam(push=.90, zoom=(.90, .84), hand=.2), things=[door(OPEN)], lv=dict(lamp=flicker(1.4, .3, 6), sky=(.05, .08, .16)), snd=[("dread", 0, None, .6)], focus=9.0, aperture=.3, expose=1.6)
sh(881.90, "garden", "walk", Cam(push=.18, zoom=(.94, .86), aim=(.08, .0), hand=.15), [king((-2.35, -3.2), 172, [(0, "walk-formal", (-2.05, .6))], look=None), hero((-1.70, -3.75), 174, [(0, "walk-relaxed", (-1.45, .2))], look=(-2.2, 1.0, 1.6))], things=[CROWN()], snd=[("steps", 0, None, .35)], focus="hero")
sh(886.75, "garden", "water", On("king", -.12, .22, push=.25, start=(-.2, .0, .3), zoom=(.52, .44), hand=.2), [king((-1.75, -4.6), 20, [(0, "stand-calm"), (2.2, "idle-talking")], look=[(0, (-.4, -2, -.1)), (2.0, (-.9, -7, 1.5))])], things=[CROWN()], snd=[("low_hit", 3.2, None, .4)])
sh(892.85, "hall", "throne", On("king", .0, .12, push=.40, zoom=(.70, .54), hand=.15), [king((0, 23.18), 0, "sit-armchair", look=(-1.2, 19.8, 1.4), lift=.36)], things=[CROWN()], snd=[("cloth", .4, None, .4)])

# ================================================================== questions
SEAT = (1.30, 19.88)
gsit = lambda do="sit-calm", **k: hero(SEAT, 192, do, **{**dict(look=(0, 23, 1.6)), **k})   # noqa: E731
kth = lambda do="sit-armchair", **k: king((0, 23.18), 0, do, **{**dict(look=(1.2, 19.9, 1.3), lift=.36), **k})   # noqa: E731
sh(1054.15, "hall", "guest", On("hero", -.05, .18, push=.40, zoom=(.62, .52), hand=.2), [gsit()], snd=[("silence", 4.3, .6, .6)])
sh(1063.35, "hall", "throne", On("king", .05, .16, start=(.0, .0, .0), push=.12, zoom=(.44, .34), hand=.15), [kth(look="camera")], things=[CROWN()], snd=[("low_hit", 1.2, None, .35)])
sh(1072.55, "hall", "throne", Cam(start=(-.10, .10, -.4), push=.40, truck=.20, hand=.2), [kth(), gsit()], things=[CROWN()], focus="king")
sh(1087.40, "garden", "lion", On((5.30, 3.5, 1.35), .0, .0, start=(.2, .02, .6), push=.55, zoom=(.62, .52), hand=.2), snd=[("low_hit", .2, None, .6)], focus=(5.30, 3.5, 1.35), aperture=.9)
sh(1092.30, "garden", "lion", On((4.0, 2.85, 1.5), .02, .22, push=.20, start=(-.02, .02, .04), zoom=(.76, .70), hand=.15), [hero((4.35, 2.05), 150, "yes", look=(3.95, 3.2, 1.6)), king((3.75, 3.35), -30, "idle-listening", look=(3.25, 2.1, 1.5))], things=[CROWN()], focus="hero")
sh(1095.85, "garden", "lion", On("king", .05, .24, push=.24, start=(.1, .05, .4), zoom=(.62, .56), hand=.2), [king((4.15, 3.15), -40, "idle-talking", look=(3.25, 2.1, 1.5))], things=[CROWN()])
sh(1101.15, "garden", "lion", On((3.75, 3.2, 1.05), .32, -.22, push=.10, start=(.0, .0, .06), zoom=(.84, .78), hand=.12), [hero((3.75, 2.05), 150, "sit-calm", look=[(0, (3.6, 4.5, 1.2)), (4.4, (5.3, 3.5, 1.3)), (6.4, (3.6, 4.5, 1.2))]), king((3.62, 4.55), 30, "sit-calm", look=(3.75, 2.05, 1.2))], things=[CROWN()], focus="hero")
sh(1109.60, "garden", "water", On((2.0, 1.1, 1.5), .10, .18, push=.40, rise=.10, start=(.1, -.1, .4), zoom=(.56, .48), hand=.15), [king((1.75, 1.6), -30, "idle-talking", look=(1.2, -2, 1.4)), hero((2.35, .75), 160, "idle-listening", look=(1.75, 1.6, 1.6))], things=[CROWN()], focus="king")
sh(1118.35, "hut", "hero", On("hero", .0, .15, push=.22, zoom=(.70, .62), hand=.6), [sat(bend=STIFF, look=(-.3, .6, .5))], lv=dict(own=.2, day=.1), over=[veil((250, 206, 150), .55, .42)], snd=[("whoosh", 0, None, .35), ("heartbeat", 0, None, .5)])
sh(1122.15, "hall", "arcade", On((-4.7, 3.6, 1.55), .0, .22, push=.45, start=(.0, .0, -.2), zoom=(.92, .84), hand=.2), [hero((-5.10, 3.3), 40, [(0, "stand-hands-pockets")], look=[(0, (-2, 9, 5)), (2.2, (-4.3, 4.1, 1.6))]), king((-4.25, 4.1), -45, "idle-talking", look=(-5.1, 3.3, 1.5))], things=[CROWN()], focus="hero")

# ================================================================== the table and the bed
sh(1162.05, "garden", "walk", Cam(push=.18, zoom=(.90, .84), aim=(.08, .0), hand=.15), [king((-2.40, -2.6), 176, [(0, "stand-calm"), (1.1, "walk-formal", (-2.2, .6))], bend=HAND(.1, 1.6)), hero((-1.55, -3.3), 176, [(0, "stand-calm"), (1.6, "walk-relaxed", (-1.5, -.8))], look=(-2.3, 0, 1.5))], things=[CROWN()], snd=[("steps", 1.2, None, .35)], focus="king")
sh(1165.25, "dining", "table", Cam(push=.14, zoom=(1.0, .78), aim=(.10, .02), hand=.15), lv=dict(lamps=lambda t: .10 + .52 * ease((t - .5) / .8), candles=lambda t: flicker(1.0, .12, 4)(t) * ease((t - 1.3) / .7)), snd=[("fire", .5, None, .3), ("low_hit", .5, None, .45)], focus=6.0, aperture=.3)
sh(1170.05, "dining", "dishes", Cam(truck=-.04, push=.04, zoom=(1.0, .82), hand=.12), focus=1.9, aperture=.7)
EAT, KHEAD = (-1.06, -2.62), (0, -4.30)
esit = lambda do="sit-calm", **k: hero(EAT, 90, do, **{**dict(look=(0, -4.2, 1.2)), **k})   # noqa: E731
khd = lambda do="sit-armchair", **k: king(KHEAD, 180, do, **{**dict(look=(-1.0, -2.6, 1.2)), **k})   # noqa: E731
sh(1176.55, "dining", "seats", Cam(push=.25, truck=-.10, hand=.2), [khd(bend={"lowerarm_r": lambda t: (-40 * ease((t - 2.6) / .5) * ease((5.5 - t) / .7), 0, 0)}), esit()], things=[CROWN()], snd=[("chair", .1, None, .4)], focus="king")
sh(1183.75, "dining", "seats", On("hero", -.12, .20, push=.0, start=(.0, .0, .0), zoom=(.50, .42), hand=.08), [esit(look=[(0, (0, -4.2, 1.2)), (1.6, (-.4, -2.5, .8))], bend={"upperarm_r": lambda t: (-20 * ease((t - 2.2) / .5), 0, 0), "lowerarm_r": lambda t: (-(35 + 45 * max(0, math.sin((t - 2.6) * 2.0))) * ease((t - 2.2) / .5), 0, 0)})], snd=[("glass", 2.4, .3, .15)])
sh(1189.75, "silk", "wide", Cam(push=.60, truck=-.20, hand=.2), [king((-.55, -2.35), 170, [(0, "walk-formal", (-.35, -1.35)), (1.7, "stand-calm")], bend=HAND(1.6), look=(0, 1.8, 1.0)), hero((.75, -2.75), 175, [(0, "walk-relaxed", (.95, -1.55)), (2.0, "stand-calm")], look=(0, 1.8, 1.0))], things=[CROWN()], lv=dict(lamps=lambda t: .12 + .73 * ease((t - .5) / .8), bed=lambda t: .1 + .7 * ease((t - 1.0) / .8)), snd=[("door", .05, None, .3), ("fire", .5, None, .25)], focus="king")
sh(1193.45, "silk", "bed", Cam(truck=-.22, push=.40, start=(.1, -.45, .1), look=(0, -.15), hand=.2), focus=2.0, aperture=.7)
sh(1197.55, "silk", "pillow", Cam(truck=.28, push=.10, start=(-.1, .0, -.1), hand=.2), focus=1.9, aperture=.8, snd=[("cloth", .5, None, .4)])
sh(1201.25, "silk", "wide", On((.3, -1.45, 1.5), .0, .22, push=.25, start=(-.1, .0, .1), zoom=(.80, .74), hand=.2), [king((-.35, -1.35), 60, "idle-talking", look=(.95, -1.5, 1.5)), hero((.95, -1.55), -70, "head-nod", look=(-.35, -1.35, 1.6))], things=[CROWN()], focus="king")
sh(1207.05, "silk", "bed", Cam(push=.25, hand=.2), [hero((-.42, 1.62), 0, "lie-back", lift=.72, look=(-.3, 1.2, 3.0))], lv=dict(lamps=.45, bed=.55), snd=[("cloth", .2, None, .5)], focus=(-.42, 1.9, .9))
sh(1212.45, "silk", "pillow", On("hero", -.12, .12, push=.06, zoom=(.58, .50), hand=.10), [hero((-.42, 1.62), 0, "lie-back", lift=.72)], lv=dict(lamps=lambda t: .45 * (1 - ease((t - .6) / 1.2)), bed=lambda t: .55 * (1 - .75 * ease((t - 1.2) / 1.2)), moon=1.3), snd=[("breath", .6, 3.0, .35)], focus=(-.42, 2.35, .85), over=[fade_black(3.25, 3.85)])

# ================================================================== the grey morning
ride(1216.35, "carM", "sea:noon", "front", FACE("hero", -.10, .10, (.76, .90), -.05, .15), drv=(hero, "driving", [(0, (-.5, .7, .4)), (2.4, (-.3, 3, 1.1))]), speed=0.0, e=.34, bed=False, fade=lambda t: ease(t / 1.1), lv=dict(day=lambda t: tuple(np.array([.80, .46, .25]) * (1 - ease((t - .9) / 1.6)) + np.array([.42, .47, .54]) * ease((t - .9) / 1.6))), snd=[("wind", .5, None, .5), ("breath", 1.9, 1.6, .7)])
shots[-1].actors[0].bend = {"neck_01": lambda t: (16 * (1 - ease((t - 2.1) / .6)), 0, 14 * (1 - ease((t - 2.1) / .6))), "spine_03": lambda t: (-5 * (1 - ease((t - 2.2) / .8)), 0, 0)}
sh(1219.75, "grey", "side", Cam(push=.35, truck=.20, hand=.2), things=[CARD((-.55, -2.0, .03), 180)], snd=[("wind", 0, None, .4)], focus=6.0, aperture=.3)
sh(1223.05, "grey", "tracks", Cam(push=.50, zoom=(.90, .85), hand=.25), [hero((1.75, .55), 172, [(0, "stand-calm"), (2.6, "stand-look-down")], look=[(0, (3, 30, 2)), (2.7, (1.8, 2.5, 0))])], things=[CARD((.35, -2.4, .03), 180)], snd=[("tension", 0, None, .25)], focus="hero")
ride(1228.85, "carM", "bare", "back", Cam(push=.12, hand=.7), drv=hero, speed=24, e=.36, bed=False, snd=[("engine_start", .0, None, .5), ("car", .5, None, .7)])
sh(1234.35, "write", "desk", Cam(push=.40, truck=.05, hand=.2), [hero((1.06, .88), 90, "sit-desk-type", look=(1.7, .86, .95))], pc=article("ليلة في قصر الرمال", .3, 9, body=9), snd=[("typing", .2, 4.4, .55)], focus="hero")
table(1239.25, [sheet(notes("الأدلة", ["- تسجيل", "- صورة", "- شاهد"], -.8, 14, seed=15), .06, .0, .34, .45, -5)], [Thing("button", at=(-.23, -.03, .012), tilt=(-90, 0), s_=1.6)], cam=Cam(start=(.0, .05, .14), push=.06, hand=.3), snd=[("tick", .1, 2.5, .25)], lamp=.7)
sh(1242.55, "write", "front", On("hero", -.05, .20, push=.25, zoom=(.74, .64), hand=.2), [hero((1.06, .88), 90, "sit-calm", look=[(0, (1.7, .86, .95)), (2.8, (1.1, 2.6, 1.6))])], pc=article("ليلة في قصر الرمال", -20, 9, body=9), snd=[("tick", .5, 5, .35)])
END = S(1248.85) + .5
sh(0, "duneN", "far", Cam(push=4.2, rise=.7, aim=(-.06, .32), zoom=(.90, .84), hand=.10), at=END, things=[door(0)], lv=dict(glim=lambda t: flicker(1.0, .15, 4)(t) * ease((t - 1.2) / 1.2)), snd=[("low_hit", 1.3, None, .5)], focus=44.0, aperture=.15, expose=1.5)

# ================================================================== words over the pictures
L_ = lambda a, b, x, n=4.2, side="right": label(a, b, S(x) + .1, S(x) + .1 + n, side)   # noqa: E731
OVER = [
    note("قصة خيالية كما رواها صاحبها  ·  إعادة تمثيل بالرسوم المتحركة", .5, 7.4), title("قصر الرمال", "قصص رعب", T0, T0 + 4.1),
    L_("الرباط", "شقة صحفي", 32.9), L_("صباح الاثنين", "الطريق إلى الدار البيضاء", 77.7, 3.4), L_("الدار البيضاء", "حي بيوت الصفيح", 89.5, 2.4), L_("بعد عشر دقائق", "", 130.0, 2.4), L_("اليوم التالي", "", 338.0, 3.4), L_("مساء اليوم نفسه", "وحده هذه المرة", 356.3, 4.0),
    L_("فندق في الدار البيضاء", "الليلة التي قبل السفر", 470.9, 3.6), L_("صباح اليوم التالي", "سبع ساعات إلى الجنوب", 482.4, 3.4), L_("آخر الأسفلت", "حافة الصحراء", 494.6), L_("بعد ساعتين بين الكثبان", "", 625.9, 4.2), L_("الصباح", "", 1219.9, 2.8), L_("الرباط", "بعد أيام", 1234.6, 3.8),
    brand(END, after=T0 + 5), end(END + 1.2, "هل كان حلما؟ اكتبوا رأيكم في التعليقات"),
]
FILM = dict(id="k08", audio="data/film3d/films/k08/voice.wav", clean="data/film3d/voice/kings.wav", cut=CUT, duration=CUT.duration + 15.5, shots=sorted(shots, key=lambda q: q.t), over=OVER, sound=[], grade={}, look={})
