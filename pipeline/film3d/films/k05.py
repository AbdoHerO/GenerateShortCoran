"""k05 « الكتاب في القبو » (recording horror_book, fiction from Wattpad, told by the reader of the channel). Times = seconds of the recording. One house, two eyes: first Mohamed's (warm lamp, deep blue, close, the camera a little behind him), after 1173 Sultan's (the servant boy of fifteen: cooler, clearer, wide and still, doors and windows seen from outside).
Nothing that is not a man is ever in the picture: only lamps that swing, dust, a chain, a chair that rocks by itself, corners that are only dark. The dead are never shown. No sign, circle or readable spell; the pages are blurred. The writer's name stands in data/film3d/credits.json (not in the repo)."""
import importlib
import json

from pictures import *
from props_k04 import flames
from props_k05 import chapter, cover, house, key, leaf, sheet, sky, soot, spread
from props_k08 import dust
from script import *
from texts import *
from voice import Cut

try:
    CREDIT = json.loads((ROOT / "data/film3d/credits.json").read_text(encoding="utf-8"))["k05"]["line"]
except Exception:   # noqa: BLE001
    CREDIT = "قصة من واتباد"

HOOK = [(780.72, 785.72), .05, (797.76, 811.32), 4.65]
GREET = [(20.75, 25.99), .9]
ONE = [(30.94, 42.28), .09, (47.08, 82.73), .45, (88.34, 108.54), .1, (114.36, 125.14), .24, (133.04, 145.08), .9, (170.96, 252.64), .1, (258.56, 293.6), .7, (316.04, 333.3), .4, (343.95, 361.68), .25, (367.16, 390.22), .1, (394.02, 399.16), .8, (416.4, 423.24), .35, (431.66, 446.14), .2, (450.4, 466.4), .35, (480.4, 484.16), .7,
       (521.56, 526.52), .1, (529.87, 539.62), .05, (544.08, 552.05), .51, (559.88, 575.2), .6, (607.34, 637.2), .3, (640.84, 656.8), .4, (665.4, 699.2), .86, (726.56, 732.18), .07, (737.12, 748.36), .4, (756.36, 760.88), .8, (780.72, 816.50), .03, (820.0, 824.42), .7, (838.36, 852.88), .3, (868.3, 872.5), .2, (873.3, 887.68), .4, (896.86, 910.36), .6,
       (913.88, 920.7), .2, (924.3, 932.74), .42, (936.02, 946.46), .3, (954.52, 960.28), .82, (965.42, 970.9), .12, (974.04, 978.88), .52, (1003.3, 1008.5), .3, (1015.84, 1021.95), .4, (1029.12, 1045.9), .4, (1057.44, 1087.5), .4, (1091.16, 1108.42), .13, (1110.96, 1119.3), .4, (1134.08, 1143.88), .4, (1165.8, 1173.4), 2.2]
TWO = [(1174.36, 1201.7), .2, (1205.5, 1230.74), .6, (1238.05, 1255.24), .26, (1260.4, 1362.2), .3, (1366.0, 1370.14), .9, (1390.46, 1412.24), .3, (1418.04, 1433.14), .2, (1435.28, 1439.05), .7, (1447.34, 1475.96), .5, (1479.3, 1495.05), .2, (1501.54, 1505.68), .2, (1515.28, 1543.5), .6, (1573.72, 1621.3)]
CUT = Cut(HOOK + GREET + ONE + TWO, lead=1.0)
TAIL = 18.0


def S(x):
    """Second of the recording -> of the story (the last use); a second just before a piece = the beginning of the piece."""
    if not any(a <= x <= b for a, b, _ in CUT.map):
        x = min((a for a, b, _ in CUT.map if a > x), key=lambda a: a - x)
    return CUT.at(x, -1)


H = lambda x: CUT.at(x, 0)   # noqa: E731  (its place in the hook)
R = lambda x0, x: S(x) - S(x0) + .2   # noqa: E731  seconds from the beginning of the shot sh(x0 ...) to the word at x


# ------------------------------------------------------------------ people
def who(name, **d):
    def f(at, face=0, do="idle-subtle", look=None, **k):
        return Actor(name, at=at, face=face, do=do, look=look, **{**d, **k})
    return f


OCHRE = {"shirt": (3.3, 1.45, .42), "trousers": (2.2, 1.7, 1.4), "hair": (3.8, 3.2, 2.8)}                                    # Mohamed: a warm brown jumper
PALE = {"shirt": (1.75, 7.4, 7.6), "trousers": (.95, .52, .24), "shoes": (.35, .25, .18)}            # Sultan: a plain light shirt, brown trousers
me, boy, pupil = who("man_teen2", id="me", tint=OCHRE), who("man_teen", id="boy", tint=PALE, scale=.89), who("man_shirt", id="me", scale=.95)
uncle, cop, cop2, guest, guest2, doctor = who("man_old", id="uncle"), who("man_police", id="cop"), who("man_police2", id="cop2"), who("man_thobe", id="guest"), who("man_jacket", id="guest2"), who("man_suit", id="doc", tint={"suit": (9, 9, 9), "jacket": (9, 9, 9)})
N = lambda *a: [(k, 0, None, g) for k, g in a]   # noqa: E731
LIGHT = {"hand_r": "torch"}


class Bearer(Actor):
    """A person who holds something before the body with both hands, whatever the legs do: the arms of the walk with a load, quite still. `lets` = the second at which the hands let go (the arms sink in .5 s)."""

    def state(s, t):
        q, p, pos, f = super().state(t); k = 1.0 if s.lets is None else 1 - ease((t - s.lets - .15) / .55)
        if k > 0:
            c = Moves.at(Moves.get("walk-carry", "moves"), .65)[0]; q = q.copy(); q[ARMS] = qmix(q[ARMS], c[ARMS], k)
        return q, p, pos, f


class Climber(Actor):
    """A person who goes up a wall from the second `t0`: up (climb-ladder), squats on its top (y, z of `top`), jumps down behind it."""

    def state(s, t):
        q, p, pos, f = super().state(min(t, s.t0)); x = t - s.t0
        if x > 0:
            at = lambda mv, u: Moves.at(Moves.get(mv, "moves"), u)   # noqa: E731
            u, g = at("climb-ladder", x * 1.25), at("crouch-idle", .4); k, j = ease(x / .3), ease((x - 1.35) / .45); q, p = qmix(q, u[0], k), p + (u[1] - p) * k; q, p = qmix(q, g[0], j), p + (g[1] - p) * j
            y, z = s.top; up = ease(x / 1.5) * (z - .95); over = ease((x - 1.3) / .5); fall = max(x - 2.05, 0.0); pos = np.array([pos[0], pos[1] + (y - pos[1]) * over + 1.5 * fall, up + (z - (z - .95)) * over - 4.9 * fall ** 2]); f = 180 + (f - 180) * (1 - k)
        return q, p, pos, f


def climb(a, t0, top):
    a.__class__ = Climber; a.t0, a.top = t0, top; return a


ARMS = list(range(4, 52))                                        # from the left collar bone to the right thumb


LOW = {"upperarm_l": (24, 0, 0), "upperarm_r": (24, 0, 0)}         # the hands lower: from below, the tray does not cover the head


def bear(a, lets=None):
    a.__class__ = Bearer; a.lets = lets; return a


class Borne(Thing):
    """The thing on the hands of a Bearer, level: in the middle between the two hands, `off` = metres (forward, up). With `drop` = (second, place, seconds of the fall): it leaves the hands and falls there."""

    def __init__(s, name, who, off=(.09, .03), drop=None, shake=0.0, **k):
        super().__init__(name, **k); s.who, s.off, s.drop, s.shake = who, off, drop, shake

    def matrix(s, t, actors):
        a = actors[s.who]; T = t if s.drop is None else min(t, s.drop[0])
        if T < t:
            a.world(T)
        X = a.X; fw = -X[:3, 1] / np.linalg.norm(X[:3, 1]); at = (a.bone("hand_l")[:3, 3] + a.bone("hand_r")[:3, 3]) / 2 + fw * s.off[0] + np.array([0, 0, s.off[1]]); rz = math.degrees(math.atan2(X[1, 0], X[0, 0])); tilt = (0, 0)
        if T < t:
            a.world(t); u = min((t - T) / s.drop[2], 1.0); to = np.array(s.drop[1], float); at = np.array([*(at + (to - at) * min(u * 1.6, 1))[:2], at[2] + (to[2] - at[2]) * u * u]); rz += 50 * u; tilt = (-22 * u, 16 * u)
        elif s.shake:
            tilt = (s.shake * noise(t, 5, 9), s.shake * noise(t, 8, 8)); at = at + np.array([0, 0, .004 * s.shake / 2 * noise(t, 2, 9)])
        return place(at, rz, tilt)

# ------------------------------------------------------------------ the light of the places: Mohamed's nights are warm and blue, Sultan's are clear and cool
NIGHT, DAWN, DAYSKY = (.030, .050, .115), (.62, .46, .50), (1.5, 1.6, 1.75)
B0 = dict(moon=1, lamp=0, desk=0, bulb=0, clock=.35, screen=0, dawn=0)
G0 = dict(sky=NIGHT, moon=1, sun=0, salon=.8, kitchen=.6, room=.8, hall=.9, cellar=.9, lantern=0, street=1, fire=0)
C0 = dict(bulb=flicker(1, .05), stair=.45, cold=1.0, day=0, hand=.55)
PL = {
    "bed": ("bedroom_medina_house", {**B0, "lamp": 1}, dict(fog=.3, bounce=.17, expose=1.25), N(("room", .5), ("insects", .25))),
    "desk": ("bedroom_medina_house", {**B0, "desk": 1}, dict(fog=.3, bounce=.17, expose=1.3), N(("room", .5), ("insects", .25))),
    "pc": ("bedroom_medina_house", {**B0, "desk": .35, "screen": .45}, dict(fog=.3, bounce=.17, expose=1.35), N(("room", .5), ("hum", .15))),
    "bedX": ("bedroom_medina_house", {**B0, "moon": 1.9}, dict(fog=.3, bounce=.2, expose=1.6), N(("room", .4), ("dread", .35))),
    "bedD": ("bedroom_medina_house", {**B0, "moon": 0, "dawn": (2.8, 2.7, 2.5)}, dict(fog=.3, bounce=.08), N(("room", .5), ("birds", .2))),
    "up": ("house_upstairs", dict(day=(.012, .02, .045), hall=.85, bath=.5, lamp=.8, moon=1), {}, N(("room", .5), ("night", .3))),
    "upX": ("house_upstairs", dict(day=(.05, .08, .18), hall=0, bath=0, lamp=0, moon=1.5), dict(expose=1.6, bounce=.25), N(("room", .4), ("dread", .4))),
    "upD": ("house_upstairs", dict(day=1, hall=.10, bath=.4, lamp=0, moon=0), {}, N(("room", .5), ("birds", .2))),
    "sal": ("salon_moroccan", dict(sun=(.02, .034, .07), sky=(.07, .11, .22), lamp=flicker(2.2, .05)), dict(fog=.25), N(("room", .6), ("insects", .2))),
    "salD": ("salon_moroccan", dict(sun=.8, sky=1, lamp=.3), dict(fog=.25), N(("room", .6), ("birds", .15))),
    "salE": ("salon_moroccan", dict(sun=(.85, .36, .14), sky=(.34, .28, .34), lamp=.5), dict(fog=.25), N(("room", .6),)),
    "kit": ("kitchen_mail", dict(lamp=.8, fill=.6, moon=.9, hall=.6), dict(fog=.3), N(("room", .55), ("hum", .12))),
    "kitD": ("kitchen_mail", dict(lamp=.25, fill=1.0, moon=(3.2, 3.6, 4.2), hall=.8), dict(fog=.3), N(("room", .55), ("birds", .2))),
    "st": ("cellar_stair", dict(hall=1, bulb=.9, cold=.8, torch=0), dict(fog=.2, expose=1.15), N(("room", .5), ("drips", .25))),
    "stT": ("cellar_stair", dict(hall=.0, bulb=.0, cold=1.3, torch=0), dict(fog=.25, expose=1.5), N(("room", .4), ("drips", .35), ("dread", .2))),
    "cel": ("cellar_chest", C0, dict(fog=.2, expose=1.15), N(("room", .5), ("drips", .25))),
    "celD": ("cellar_chest", {**C0, "cold": 0, "day": 1.0, "stair": .7}, dict(fog=.2, expose=1.15), N(("room", .5), ("drips", .2))),
    "celX": ("cellar_chest", {**C0, "bulb": 0, "stair": .05, "cold": 2.2, "hand": 0}, dict(fog=.25, expose=1.75, bounce=.25), N(("room", .35), ("dread", .55), ("drips", .2))),
    "celT": ("cellar_chest", {**C0, "bulb": 0, "stair": .25, "cold": 1.7, "hand": 0}, dict(fog=.22, expose=1.5, bounce=.2), N(("room", .4), ("drips", .35), ("dread", .2))),
    "gar": ("garden_house", G0, dict(haze=.006, haze_col=(.010, .016, .034)), N(("night", .5), ("insects", .4))),
    "garX": ("garden_house", {**G0, "salon": 0, "kitchen": 0, "room": 0, "hall": 0, "cellar": 0, "moon": 1.5}, dict(haze=.008, haze_col=(.012, .020, .042), expose=1.35), N(("night", .5), ("wind", .3))),
    "garD": ("garden_house", {**G0, "sky": DAYSKY, "moon": 0, "sun": (1.0, 1.05, 1.15), "salon": .1, "kitchen": .1, "room": .1, "hall": .2, "cellar": .12, "street": 0}, dict(haze=.0015, haze_col=(.36, .40, .44)), N(("birds", .4), ("wind", .25))),
    "garE": ("garden_house", {**G0, "sky": DAWN, "moon": 0, "sun": (.75, .50, .38), "salon": .05, "kitchen": 0, "room": 0, "hall": 0, "cellar": 0, "street": .3}, dict(haze=.008, haze_col=(.20, .15, .16)), N(("birds", .35), ("wind", .25))),
    "pol": ("police_room", dict(lamp=1, corridor=1, glass=1), dict(fog=.35), N(("room", .5), ("hum", .45))),
    "doc": ("doctor_office_medina", dict(day=.8, sky=1, lamp=.6, box=1), dict(fog=.2), N(("room", .6), ("rain", .2))),
    "sha": ("shadow_sheet", dict(sheet=fire(.9, 4), cold=0, red=0, low=0), dict(aperture=.3, focus=5.0, expose=.95), N(("room", .5), ("dread", .3))),
    "tab": ("table_top", dict(lamp=1, cold=.6), dict(aperture=.8), N(("room", .55),)),
    "tabC": ("table_top", dict(lamp=.45, cold=1.2), dict(aperture=.8, expose=1.1), N(("room", .5),)),
}
GREY = dict(sat=.45)
shots = []


def sh(x, place, view, cam=None, act=(), snd=(), at=None, lv=None, bed=True, **k):
    """One shot: x = second of the recording where it begins (at = second of the film instead)."""
    s, L, d, b = PL[place]; d = {"aperture": .7, **d, **k}; act = list(act) if isinstance(act, (list, tuple)) else [act]; T, P = list(d.pop("things", ())), list(d.pop("pics", ()))
    if act and "focus" not in d:
        d["focus"] = act[0].id
    if s == "bedroom_medina_house":                                     # the chair at the desk, the night behind the window, the clock and the laptop
        if d.pop("chair", True):
            T.append(Thing("wood_chair", at=(1.06, .88, 0), rz=90, id="dchair"))
        P += [Pic(d.pop("ck", clock(10, 20) if place == "bedD" else clock(23, 40)), "clock", emit=2.0), Pic(d.pop("screen", OFF), "laptop", emit=1.15 if L.get("screen") else .2)]
        P.append(Pic(sky((196, 208, 220), (236, 226, 208), "day") if place == "bedD" else sky((9, 15, 34), (20, 32, 66), "night"), at=(.65, 3.4, 1.7), size=(5, 3.4), emit=2.0 if place == "bedD" else .9))
    if s == "house_upstairs" and view in ("bed", "stairs"):
        P.append(Pic(sky((190, 204, 220), (232, 226, 214), "dayu") if place == "upD" else sky((9, 15, 34), (22, 34, 70), "nightu"), at=(-6.75, -2.2, 1.6) if view == "bed" else (0, -9.5, 1.2), size=(5, 3.6), rz=90 if view == "bed" else 180, emit=2.0 if place == "upD" else .8))
    if s == "garden_house" and view != "wall" and d.get("lan", True) is not False:
        T.append(LANTERN((lv or {}).get("lantern", L["lantern"]), d.get("lan", True)))
    if s == "cellar_chest" and d.pop("lamp", True):
        T.append(LAMP((lv or {}).get("bulb", L["bulb"]), d.pop("swing", 0)))
    [d.pop(q, None) for q in ("chair", "ck", "screen", "lamp", "swing", "lan")]
    for q in d.get("lamps", ()):                                        # a torch belongs to the person who carries it
        if hasattr(q, "who"):
            q.one = act[q.who]; d["bounce"] = .008     # the engine gives every body a share of the lamps, also from behind: keep it small for a torch
    shots.append(Shot((S(x) - .2) if at is None else at, s, view, cam=cam or Cam(push=.3), actors=act, things=T, pics=P, levels={**L, **(lv or {})}, sound=(list(b) if bed else []) + list(snd), **d))


# ------------------------------------------------------------------ things that come again
to = lambda a, b: math.degrees(math.atan2(b[0] - a[0], a[1] - b[1]))   # noqa: E731  the facing from a towards b
OFF = lambda t: ("blk", lambda: Image.new("RGB", (8, 8), (3, 3, 4)))   # noqa: E731
CHEST, CRZ = (-3.18, 2.62), 38
HOOKP, SEAT, READ, DESK, BED, BEDS = (-.35, 1.02, 2.46), (-.35, .50), (-.35, .98, .745), (1.06, .88), (-1.38, 1.0), (-.98, .62)
FIREP, TWOP, TB = (-4.70, -8.10), (-.75, -7.35), (1.30, -6.78, .95)
go = lambda t0, t1, a, b: (lambda t: tuple(p + (q - p) * ease((t - t0) / (t1 - t0)) for p, q in zip(a, b)))   # noqa: E731
turn = lambda t0, t1, a, b: (lambda t: a + (b - a) * ease((t - t0) / (t1 - t0)))   # noqa: E731
at_ = lambda t0, a, b: (lambda t: a if t < t0 else b)   # noqa: E731


def clock(h=2, m=59, jump=None):
    """The red figures beside the bed; jump = minutes that run away each second."""
    def f(t):
        q = h * 60 + m + (int(t * 5) * jump if jump else 0); a, b = q // 60 % 24, q % 60; dot = int(t + .5) % 2 if not jump else 1

        def mk():
            im = Image.new("RGB", (600, 224), (8, 2, 2)); d = ImageDraw.Draw(im); fo = font("mono", 190); [d.text((x, 0), s, font=fo, fill=(255, 52, 30)) for x, s in ((36, f"{a:02d}"), (336, f"{b:02d}"))]; dot and [d.rectangle((288, y, 310, y + 24), fill=(255, 52, 30)) for y in (72, 140)]; return glow(im, 9, .5)
        return (f"k05ck{a}:{b}{dot}", mk)
    return f


def LAMP(level, swing=0):
    """The hanging lamp of the cellar: its bulb burns as the group « bulb » does; swing = degrees (number or function)."""
    f = lambda t: float(val(level, t)) if not isinstance(val(level, t), (tuple, list)) else 1.0   # noqa: E731
    return Thing("k05_lamp", at=HOOKP, tilt=lambda t: (val(swing, t) * math.sin(t * 3.7), val(swing, t) * .7 * math.sin(t * 3.7 + 1.1)), emit={"face": lambda t: 34 * f(t)}, tint={"face": (1.0, .78, .46)}, casts=False, id="lamp")


def LANTERN(level, how=True):
    """The lantern on the garden table (how = True), lying on the grass ("down"), or a function of the time -> (at, tilt)."""
    f = lambda t: float(val(level, t)); LL = (.378, -6.944, 1.092); D = ((-.02, -7.42, .075), (92, 0))   # noqa: E731
    g = how if callable(how) else (lambda t: D if how == "down" else (LL, (0, 0)))
    return Thing("lantern", at=lambda t: g(t)[0], tilt=lambda t: g(t)[1], rz=20, emit={"wooden_lantern_01_glass": lambda t: 5.0 * f(t)}, tint={"wooden_lantern_01_glass": (1.0, .74, .40)}, casts=False, id="lantern")


def chest(op=0, books=0, chain=False, cloth=False, at=CHEST, rz=CRZ, z=0.0):
    """The iron chest: op = degrees the lid stands open (number or function), books = how full."""
    a = math.radians(rz); hinge = (at[0] - .31 * math.sin(a), at[1] + .31 * math.cos(a), z + .52); T = [Thing("k05_box", at=(*at, z), rz=rz, id="box"), Thing("k05_lid", at=hinge, rz=rz, tilt=(lambda t: (-val(op, t), 0)), id="lid")]
    if books:
        T.append(Thing("k05_tomes", at=(*at, z + .06 + (.10 if books > 1 else 0)), rz=rz, id="tomes"))
    if books > 1:
        T.append(Thing("k05_tomes", at=(at[0] + .02, at[1] + .02, z + .02), rz=rz + 180, id="tomes2"))
    return T + ([Thing("k05_chain", at=(*at, z), rz=rz, id="chain")] if chain else []) + ([Thing("k05_cloth", at=(*at, z), rz=rz, id="cloth")] if cloth else [])


CHAIR = lambda x, y, rz, n="wood_chair", **k: Thing(n, at=(x, y, 0), rz=rz, id=f"ch{x}{y}", **k)   # noqa: E731
RCH = lambda: CHAIR(SEAT[0], SEAT[1] - .04, 180)   # noqa: E731  the chair at the table of the cellar
OPEN = lambda at=READ, rz=180, id="open": Thing("k03_open", at=at, rz=rz, id=id)   # noqa: E731
SHUT = lambda x, y, z, rz=0, id="shut": Thing("k03_book", at=(x, y, z + .036), rz=rz, tilt=(-90, 0), id=id)   # noqa: E731
def PAGES(times, at=READ, seed=9, w=.21, h=.33, dur=.6):
    """Pages of the open book that turn by themselves at these seconds, from the left to the right as in an Arabic book."""
    def one(t0, i):
        f = lambda t: math.radians(-84 + 168 * ease((t - t0) / dur))   # noqa: E731
        return Thing("k04_card", at=lambda t: (at[0] + w / 2 * math.sin(f(t)), at[1] + .015, at[2] + .035 + w / 2 * math.cos(f(t))), rz=90, tilt=lambda t: (math.degrees(f(t)), 0), s_=(h, 1, w), pics={"face": leaf(seed + i, False, False, True)}, show=lambda t: t0 < t < t0 + dur, id=f"page{i}{t0}")
    return [one(t0, i) for i, t0 in enumerate(times)]



ROCK = lambda a=0: Thing("k05_rock", at=(3.24, 2.24, 0), rz=-48, tilt=lambda t: (val(a, t) * math.sin(t * 2.6), 0), id="rock")   # noqa: E731
CARD = lambda pic, x, y, w, h, rz=0, z=.006, id=None, **k: Thing("k04_card", at=(x, y, z), rz=rz, tilt=(-90, 0), s_=(w, 1, h), pics={"face": pic}, id=id or f"card{x}{y}{z}", **k)   # noqa: E731
ROOM = lambda a=168, b=None, t0=0, t1=1: Thing("door", at=(-1.13, -2.05, 0), rz=a if b is None else keys((t0, a), (t1, b)), id="droom", tint={"wood": (.8, .62, .5), "panel": (.8, .62, .5)})   # noqa: E731  (90 closed, 168 open)
BATH = lambda a=0, b=None, t0=0, t1=1: Thing("door", at=(-.43, 3.13, 0), rz=a if b is None else keys((t0, a), (t1, b)), id="dbath", tint={"wood": (.8, .62, .5), "panel": (.8, .62, .5)})   # noqa: E731  (0 closed, 82 open)
CDOOR = lambda a=0, b=None, t0=0, t1=1: Thing("door", at=(-.46, .08, 0), rz=a if b is None else keys((t0, a), (t1, b)), id="dcel", tint={"wood": (.62, .5, .42), "panel": (.62, .5, .42)})   # noqa: E731  (0 closed, -88 open towards the corridor)
under = lambda e=3.0: Pic(lambda t: ("k05under", lambda: Image.new("RGB", (8, 8), (255, 196, 120))), at=(-1.10, -1.62, .007), size=(.84, .016), rz=90, tilt=(-90, 0), emit=e)   # noqa: E731  light under the door of his room
FL = lambda at, k=1.0, e=3.2, n=3, wide=.26, face=-40: [Thing("k04_flame", at=(at[0] + wide * (i - (n - 1) / 2) * math.cos(i * 1.7 + .4), at[1] + .5 * wide * (i - (n - 1) / 2) * math.sin(i * 1.3 + .8), at[2]), rz=face + (12, -14, 20, -8, 5)[i % 5], s_=k * (1.0, .82, .9, .72, .8)[i % 5], pics={"face": flames(1 + 2 * i)}, emit={"face": e}, casts=False, id=f"fl{at[0]}{i}") for i in range(n)]   # noqa: E731
beam = lambda loc, to, e=900, col=(.86, .93, 1.0), a=34: (lambda t: (lambda p, q: dict(kind="SPOT", loc=p, dir=tuple(np.subtract(q, p) / np.linalg.norm(np.subtract(q, p))), angle=a, blend=.6, col=col, energy=val(e, t), size=.03, group="beam"))(val(loc, t), val(to, t)))   # noqa: E731  the light of a torch


def TORCH(aim, e=160, a=40, who=0):
    """The light of the torch that person number who of the shot carries: it goes with him, starts .6 m in front of him at the height of the hand, and shines at the point aim."""
    def f(t):
        x = f.one.state(t)[2]; p, q = np.array([x[0], x[1], x[2] + 1.05], float), np.array(val(aim, t), float); d = q - p; d /= np.linalg.norm(d); return dict(kind="SPOT", loc=tuple(p + d * .6), dir=tuple(d), angle=a, blend=.6, col=(.90, .94, 1.0), energy=val(e, t), size=.03, group="beam")
    f.who = who; return f



TBEAM = lambda p, q, e=40, a=50: beam(p, q, e, a=a)   # noqa: E731
FILL = lambda at, e=6, col=(.62, .76, 1.0): dict(kind="POINT", loc=at, col=col, energy=e, size=.35, group="fill5")   # noqa: E731  a little light on a person, as from the wall
BACK = lambda *k, e=8: (lambda t, y=keys(*[(a, b) for a, b, c in k]), z=keys(*[(a, c) for a, b, c in k]): FILL((.10, y(t) - .75, z(t) + 1.1), e, (1.0, .80, .56)))   # noqa: E731  a weak lamp that goes down the steps behind a person: the dark hair stays readable on the dark floor
orange = lambda loc, e=120, s=9: (lambda t: dict(kind="POINT", loc=loc, col=(1.0, .45, .14), energy=e * fire(1, s)(t), size=.25, group="glowf"))   # noqa: E731
blue = lambda loc, e=700: (lambda t: dict(kind="POINT", loc=loc, col=(.20, .36, 1.0), energy=e * max(0, math.sin(t * 6.2)) ** 6, size=.3, group="police"))   # noqa: E731  the blue lamp of the police car behind the wall
shake = lambda x, y, z, k=.004, s=0, slide=(0, 0), t0=0, t1=1: (lambda t: (x + slide[0] * ease((t - t0) / (t1 - t0)) + k * math.sin(t * 47 + s) * (t > t0), y + slide[1] * ease((t - t0) / (t1 - t0)) + k * math.sin(t * 39 + s * 2) * (t > t0), z + k * .8 * abs(math.sin(t * 53 + s)) * (t > t0)))   # noqa: E731
TRAY = lambda a="boy", **k: Borne("k05_tray", a, id="tray", **k)   # noqa: E731
HOLD = {"hand_r": ("k03_book", "book")}


def rubble(kind="room"):
    """The furniture broken and thrown about."""
    C, L = lambda x, y, rz, t=(90, 0), z=.20: Thing("wood_chair", at=(x, y, z), rz=rz, tilt=t, id=f"r{x}{y}"), lambda n, x, y, z, rz, t=(0, 0), **k: Thing(n, at=(x, y, z), rz=rz, tilt=t, id=f"{n}{x}{y}", **k)   # noqa: E731
    if kind == "room":
        return [C(.55, .05, 40), L("k05_drawer", -.15, -.62, .16, 24, (62, 0)), L("k05_drawer", .95, -.55, .02, -30), SHUT(.25, -.35, 0, 30, "b1"), SHUT(-.45, .10, 0, 100, "b2"), SHUT(.62, -.85, .0, -20, "b3"), OPEN((.18, .55, .01), 60, "b4"), OPEN((-.55, -.55, .01), 200, "b5"), L("k05_heap", -.10, .28, .01, 30), L("k05_shards", .40, -.15, .004, 0, s_=1.8), L("k05_frame", -.72, -.30, .02, 60, (88, 0)), L("k05_pot", .98, .22, .15, 0, (96, 0))]
    return [C(.45, -.35, 70), Thing("dining_chair", at=(1.25, .25, .22), rz=150, tilt=(92, 0), id="rd"), L("k05_pot", -.20, -.55, .15, 40, (94, 0)), L("k05_shards", .10, -.75, .014, 0, s_=2.2), L("k05_shards", -1.15, -.35, .014, 50, s_=1.7), L("k05_heap", .85, -.95, .012, 80), L("k05_frame", 1.25, -.75, .02, 20, (88, 0)), L("k05_stool", -1.30, -.85, .16, 20, (84, 0)), L("k05_drawer", 1.65, -.55, .16, 65, (60, 0))]


def cel(x, view, act=(), cam=None, snd=(), place="cel", things=(), box=0, book=True, **k):
    """In the cellar: the chair at the table, the open book, the chest in its corner."""
    sh(x, place, view, cam, act, snd, things=[RCH(), *([OPEN()] if book else []), ROCK(k.pop("rock", 0)), *chest(box, *k.pop("full", (0,)))] + list(things), **k)


def tab(x, view="top", things=(), cam=None, snd=(), place="tab", **k):
    sh(x, place, view, cam or Cam(push=.06, truck=.03), (), snd, things=list(things), focus=k.pop("focus", (0, .02, .01)), **k)


def draw(x, pic, cam=None, snd=(), over=(), **k):
    """A drawing on old paper fills the picture."""
    sh(x, "tab", "flat", cam or Cam(push=.10), (), snd, lv=dict(lamp=.5, cold=.7), aperture=.4, focus=(0, .02, .004), pics=[Pic(pic, at=(0, .02, .004), size=(1.02, .574), tilt=(-90, 0), emit=k.pop("emit", 1.7))], over=over, **k)


reader = lambda look=(-.35, 1.0, .78), do="sit-desk-read", **k: me(SEAT, 180, do, look=look, **k)   # noqa: E731
opener = lambda do="chest-open", look=(-3.2, 2.6, .5), p=(-2.70, 2.00), a=me, **k: a(p, 218, do, look=look, **k)   # noqa: E731

# ================================================================== the hook: he throws the books away, and they are back
H0, H1 = H(780.72), H(797.76)
sh(0, "gar", "gate", Cam(start=(.05, 0, .2), push=.45, hand=.7), bear(me((-1.75, -11.55), 0, [(0, "walk", {"to": (-1.12, -12.20), "rate": .62}), (1.35, "stand-calm", {"face": 63})], look=(-.62, -12.45, 1.0), bend={"spine_01": lambda t: (9 * ease((t - 1.7) / .9) * (1 - ease((t - 3.3) / .9)), 0, 0), "upperarm_l": lambda t: (-22 * ease((t - 1.6) / .9), 0, 0), "upperarm_r": lambda t: (-22 * ease((t - 1.6) / .9), 0, 0)}), lets=2.75), at=0, lamps=[FILL((.6, -10.6, 2.0), 34)], things=[Borne("k05_pile", "me", drop=(2.75, (-.62, -12.45, .25), .5), id="pile")], lv=dict(room=0), snd=[("steps_gravel", .1, 1.4, .5), ("cloth", 2.6, None, .5), ("low_hit", 3.2, None, .7)], over=[note("قصة خيالية · إعادة تمثيل بالرسوم المتحركة", .8, 5.4)], focus="me")
cel(0, "chest", opener([(0, "crouch-idle")]), Cam(start=(.02, 0, .1), push=.35, hand=.7), [("door", .3, 1.4, .8), ("dread", 0, None, .5)], at=H1 - .25, box=turn(.5, 2.0, 0, 104), full=(2,), book=False)
cel(0, "chest", (), Cam(start=(-.42, .32, 1.30), push=.22, zoom=(.62, .54), aim=(.02, -.02), hand=.5), [("low_hit", .15, None, .9), ("silence", .0, .2, .6)], at=H(800.55), box=104, full=(2,), book=False, focus=(-3.18, 2.62, .4), lv=dict(hand=1.5))
cel(0, "side", opener("crouch-idle", (-3.1, 2.6, .5)), Cam(push=.2, hand=.6), [("heartbeat", .3, 3.4, .6)], at=H(804.55), box=104, full=(2,), book=False)
cel(0, "foot", opener([(0, "crouch-idle"), (1.3, "stand-calm")], None), Cam(start=(-.1, 0, .5), push=.45, hand=.4, zoom=(.80, .72)), [("riser", .2, 3.2, .7), ("breath", .8, 2.4, .5)], at=H(807.75), box=104, full=(2,), swing=keys((0, 0), (2.5, 9)), lv=dict(bulb=lambda t: flicker(1, .1, 5)(t) if t < 2.9 else .06), book=False)
TT = H(811.24)
sh(0, "gar", "front", Cam(push=.5, hand=.15), (), [("low_hit", .15, None, .9), ("wind", .2, None, .4)], at=TT + .05, lv=dict(salon=0, kitchen=0, room=0, hall=.10, cellar=failing(1.3, 4)), focus=9.0, aperture=.3, over=[title("الكتاب في القبو", "قصة رعب", .35, 4.55)])
tab(20.82, "low", [SHUT(.02, .06, 0, 24), Thing("oil_lamp", at=(-.30, .30, 0), id="ol")], Cam(push=.14, truck=.10), [("paper", .4, 1.0, .4), ("fire", 0, None, .12)], lv=dict(lamp=flicker(.9, .10)), aperture=1.2, focus=.72, over=[word(CREDIT, .5, 5.7, .5, .82, 50, "key", (236, 218, 184))])

# ================================================================== one: Mohamed
sh(30.94, "desk", "front", Cam(start=(.15, 0, -.12), push=.14, hand=.4), me(DESK, 90, "sit-desk-read", look=(1.4, .85, .78)), things=[OPEN((1.40, .86, .785), 90)], snd=[("paper", 1.2, .8, .4)], over=[label("محمد", "18 سنة", .8, 4.4)])
sh(38.4, "desk", "window", Cam(start=(.12, .06, -.12), push=.12, hand=.3, zoom=(.92, .84), aim=(.24, .04)), me((.80, .66), 90, "stand-look-down", look=(1.6, .75, .9), hold=HOLD), snd=[("cloth", .3, None, .3), ("paper", 1.2, .8, .3)], chair=False)
sh(47.08, "bed", "bed", Cam(start=(0, .30, -.1), push=.22, hand=.4, aim=(0, .30)), me(BED, 0, "sit-in-bed", lift=.455, look=(-1.3, .5, .9)), things=[OPEN((-1.32, .52, .66), 180), Thing("k03_cover_low", at=(-1.38, 1.0, .50))], snd=[("paper", 1.4, .8, .5), ("tick", 0, 4, .25)])
tab(52.75, "top", [CARD(cover("عالم الجن"), 0, .02, .27, .384, -5, .03)], Cam(push=.10, zoom=(.92, .80), hand=.3), [("low_hit", .7, None, .5)], focus=(0, .02, .03), lv=dict(lamp=flicker(.95, .08)))
sh(55.0, "bed", "pillow", Cam(start=(.10, .20, -.15), push=.25, hand=.5, aim=(0, .20)), me(BED, 0, "sit-in-bed", lift=.455, look=(-1.3, .5, .85)), things=[OPEN((-1.32, .52, .66), 180), Thing("k03_cover_low", at=(-1.38, 1.0, .50))], snd=[("paper", .4, .8, .6)], over=[dust(24, 3, a=.3)])
tab(60.1, "top", [CARD(spread(3, True), 0, .02, .62, .41, 3)], Cam(start=(.06, .10, .10), rise=-.14, push=.14, zoom=(.86, .60), hand=.4, aim=(0, .10)), [("paper", .2, .9, .5), ("dread", 1.5, None, .4)])
tab(65.8, "top", [CARD(leaf(4, True, False), 0, .10, .42, .58, -4)], Cam(start=(.05, -.06, .15), truck=-.12, zoom=(.62, .52), hand=.4), [("reverse", 1.2, 2.2, .35)], lv=dict(lamp=flicker(.9, .16)), focus=(0, -.10, .01))
sh(73.3, "bed", "pillow", Cam(start=(.16, .16, -.35), push=.14, hand=.5, aim=(.24, .16)), me(BEDS, 78, "sit-calm", lift=.05, look=[(0, (-.45, .62, .75)), (3.0, (.4, .1, 1.3))]), things=[OPEN((-.60, .62, .63), 90)], snd=[("heartbeat", .4, 4.6, .4)], lv=dict(lamp=flicker(1, .14)))
sh(78.2, "bed", "wide", Cam(start=(-.15, .0, .6), push=.55, hand=.4), me(BEDS, 90, "sit-calm", lift=.05, lean=8, look=(-.55, .6, .75)), things=[OPEN((-.60, .62, .63), 90)], snd=[("riser", .8, 3.6, .6)])
sh(88.34, "bed", "bed", Cam(start=(-.05, .22, -.25), push=.2, hand=.6, aim=(0, .22)), me(BEDS, 90, [(0, "sit-calm")], lift=.05, look=[(0, (-.5, .6, .7)), (R(88.34, 91.6), (.5, -.9, 1.5))]), lv=dict(lamp=lambda t: flicker(1, .2)(t) if t < R(88.34, 91.3) else 0.0, moon=keys((0, 1), (R(88.34, 91.3), 1), (R(88.34, 92.4), 2.0))), expose=1.4, snd=[("power_down", R(88.34, 91.2), 1.2, .9), ("silence", R(88.34, 91.6), 1.4, .6)])
sh(93.5, "bedX", "door", Cam(start=(.10, .10, -.30), push=.25, hand=.8, aim=(0, .10)), me((-.55, -.10), 0, [(0, "look-over-shoulder")], look=[(0, (.9, -1.8, 1.3)), (2.4, (-2.2, -.6, 1.2))]), snd=[("breath", .2, 3, .5)])
sh(98.4, "bedX", "window", Cam(start=(.05, .10, -.18), push=.10, hand=.5, zoom=(.90, .82), aim=(.20, .10)), me((.30, .55), 200, [(0, "stand-look-down"), (2.2, "stand-calm")], look=[(0, (.65, 2.2, 1.6)), (2.4, (-1.0, 1.0, 1.1))]), snd=[("wind", 0, None, .25)])
sh(102.75, "upX", "landing", Cam(start=(.05, 0, .1), push=.45, hand=1.0), me((-.75, -1.70), 100, [(0, "hold-flashlight"), (.7, "walk-flashlight", (.0, -.7)), (2.3, "walk-flashlight", (.05, 1.1))], look=(.1, 3.0, 1.2), hold={"hand_r": ("phone", "phone")}), things=[ROOM(168), BATH(20)], lamps=[TORCH((0, 3.4, .9), 420, 46), FILL((.45, -2.6, 2.1), 5, (1.0, .82, .62))], snd=[("steps_wood", .8, 4, .4)])
sh(114.36, "upX", "stairs", Cam(start=(.02, .16, -.22), push=.25, hand=.6, aim=(0, .16)), me((-.05, -1.9), 180, [(0, "stand-calm")], look=[(0, (-.6, -1.5, 1.5)), (R(114.36, 117), (0, 1.0, 2.2))], hold={"hand_r": ("phone", "phone")}), things=[ROOM(168)], lv=dict(hall=lambda t: 0 if t < R(114.36, 116.9) else (.35 if t < R(114.36, 117.15) else .95), lamp=at_(R(114.36, 116.9), 0, .8)), expose=1.9, snd=[("power_up", R(114.36, 116.8), 1.0, .7), ("switch", R(114.36, 116.8), None, .5)])
sh(118.5, "up", "landing", Cam(start=(-.05, 0, .0), push=.5, hand=1.3), me((.0, 1.6), 0, [(0, "jog", (-.18, -.75))], look=(-1.2, -1.9, 1.3)), things=[ROOM(168), BATH(82)], snd=[("run", 0, 2.0, .7), ("breath", .4, 2, .5)])
sh(121.2, "up", "bed", Cam(start=(.10, 0, 0), truck=-.35, push=.45, hand=1.3), (), snd=[("silence", .4, 1.6, .5), ("low_hit", 1.6, None, .5), ("breath", .1, 2, .5)], lv=dict(lamp=.9), focus=3.4)
sh(133.04, "bed", "window", Cam(start=(-.05, 0, .1), push=.35, hand=.9), me((-.30, -.80), 160, [(0, "jog", (.52, 1.30)), (1.5, "lean-window")], look=(.7, 3, .8)), snd=[("run", 0, 1.2, .6), ("cloth", 1.6, None, .5)], lv=dict(lamp=.6))
sh(136.8, "gar", "above", Cam(push=0, hand=.15, aim=(-.55, .1), zoom=(.86, .78)), (), lv=dict(lantern=lambda t: flicker(1.1, .25, 3)(t) if t < R(136.8, 139.7) else 0.0, salon=.3, hall=.3), snd=[("wind", 0, None, .4), ("low_hit", R(136.8, 139.5), None, .8)], focus=9.0, aperture=.25)
sh(139.9, "bed", "window", Cam(start=(.30, .32, .95), push=.20, zoom=(.78, .70), hand=.5, aim=(0, .32)), me((.52, 1.36), 176, "lean-window", look=(.7, 3, .6)), lv=dict(lamp=.35, moon=1.6), snd=[("heartbeat", .1, 4, .7), ("silence", 0, None, .4)], expose=1.4)
sh(143.3, "garX", "table", Cam(start=(0, 0, .3), push=-.3, rise=.15, hand=.15), (), lv=dict(room=lambda t: .9 if t < 1.6 else 0.0, moon=1.2), snd=[("dread", 0, None, .5), ("switch", 1.5, None, .4)], focus=9.0, aperture=.25)

sh(170.96, "bed", "door", Cam(push=.35, hand=1.2), me((1.00, -2.6), 180, [(0, "jog", (.55, -.75)), (.95, "stand-calm", {"face": 10})], look=[(1.0, (1.2, -2, 1.2))]), things=[Thing("door", at=(1.62, -2.04, 0), rz=keys((.7, 268), (1.2, 180)), id="dr", tint={"wood": (.8, .62, .5), "panel": (.8, .62, .5)})], lv=dict(lamp=.6, bulb=.25), snd=[("run", 0, .9, .8), ("door_slam", 1.15, None, .8), ("breath", 1.4, 2, .7)])
sh(174.0, "bedX", "bed", Cam(start=(.05, .10, -.18), push=.25, hand=.4, aim=(0, .10)), me(BEDS, 90, "sit-bed-edge", lift=.05, lean=10, look=(-.2, .5, .1)), snd=[("silence", .5, 3, .4)], lv=dict(lamp=.10))
sh(179.6, "bedX", "pillow", Cam(start=(.18, .12, -.30), push=.15, hand=.5, aim=(.26, .12)), me(BEDS, 70, "sit-phone-read", lift=.05, look=(-.65, .55, .9), hold={"hand_r": ("phone", "sit-phone")}), lamps=[dict(kind="POINT", loc=(-.62, .50, 1.0), col=(.62, .78, 1.0), energy=1.6, size=.08, group="ph")], snd=[("beep", .8, None, .3), ("cloth", .2, None, .3)])
sh(183.4, "bedX", "wide", Cam(start=(0, .08, -.10), push=.40, hand=.25, aim=(0, .12)), me((-.25, .25), 205, "stand-calm", look=(-.6, 1.8, 1.3), hold={"hand_r": ("phone", "phone")}), snd=[("silence", .2, 2.0, .9), ("reverse", 1.8, 2.2, .6)], lv=dict(lamp=keys((0, .4), (1.6, .05))))
sh(187.6, "bedX", "cupboard", Cam(start=(.1, 0, -.1), push=.65, hand=.15), (), expose=2.0, lv=dict(moon=keys((0, 1.6), (3.6, .55)), lamp=.03), snd=[("low_hit", .1, None, .7), ("dread", 0, None, .5)], focus=3.0, over=[word("أنت من تسبب...", .35, 3.6, .5, .80, 84, "key", (236, 226, 208))])
sh(191.6, "bedX", "cupboard", Cam(start=(.0, .05, .20), push=.35, hand=.4), me((-.45, -.85), 172, "stand-calm", look=(.6, 2.2, 1.35)), expose=1.8, lv=dict(moon=1.5), snd=[("heartbeat", 0, 4.6, .8)])
sh(196.5, "bedX", "clock", Cam(push=.16), (), ck=clock(23, 48), snd=[("tick", 0, None, .6), ("breath", .8, 2.6, .5)], focus=(-.67, 1.61, .56))
sh(200.4, "bedX", "window", Cam(start=(0, .02, 0), push=.10, hand=.2, zoom=(.92, .74), aim=(.18, .05)), me((.35, 1.0), 178, [(0, "stand-calm"), (R(200.4, 206.4), "stand-calm", {"face": 325})], look=[(0, (.6, 2.4, 1.3)), (R(200.4, 206.7), (-.7, -2, 1.3))]), snd=[("tick", 0, 5, .4), ("riser", 2.6, 3.4, .5)], ck=clock(23, 57))
sh(207.9, "bedX", "door", Cam(start=(0, .10, -.18), push=.18, hand=.7, aim=(0, .10)), me((.0, -.55), 5, "stand-calm", look=[(0, (.9, -2, 1.3)), (1.4, (-1.2, -1.2, 1.1))]), lv=dict(bulb=.10), snd=[("breath", .2, 2.0, .6)])
sh(210.6, "bed", "wide", Cam(start=(-.20, .10, .85), push=.15, zoom=(.88, .84), hand=.5, aim=(0, .10)), me(BEDS, 60, "sit-phone-read", lift=.05, look=(-.2, -.4, 1.2), hold={"hand_r": ("phone", "sit-phone")}), lv=dict(lamp=.55), snd=[("beep", .3, None, .3), ("beep", .9, None, .3)], ck=clock(23, 59))
sh(214.3, "garX", "gate", Cam(push=.35, hand=.7), [cop((-1.9, -11.9), 130, [(0, "walk-flashlight", (.55, -9.9))], look=(1.1, -6.7, .8), hold=LIGHT), cop2((-2.75, -12.1), 140, [(0, "walk-flashlight", (-.55, -9.6))], look=(1.1, -6.7, .8), hold=LIGHT)], lamps=[blue((-6, -14.6, 3.2), 130), TORCH((1.2, -6.8, .8), 1000)], lv=dict(street=1.2), snd=[("steps_gravel", 0, 4, .6), ("city", 0, None, .2)], grade=GREY)
sh(218.6, "garX", "front", Cam(start=(.1, 0, .4), push=.35, hand=.5), [cop((-3.3, -3.5), 55, [(0, "stand-calm")], look=(1.1, -6.7, .7), hold=LIGHT)], lamps=[blue((-6, -11, 3.6), 700)], lv=dict(hall=.8, salon=.4), snd=[("silence", .3, 2.4, .6), ("low_hit", .4, None, .6)], grade=GREY, over=[dust(18, 5, (150, 180, 255), .25)])
sh(223.4, "garX", "front", Cam(start=(-.05, 0, .1), push=.3, hand=.6), [me((.1, -1.0), -40, [(0, "walk", (-2.6, -3.9))], look=(-4, -6, .2)), cop((1.35, -1.15), -40, [(.0, "walk", (-1.0, -3.75))], look=(-4, -5.4, 1.3))], lamps=[blue((-6, -11, 3.6), 700)], lv=dict(hall=.9), snd=[("steps_gravel", 0, 4, .6)], grade=GREY, focus="me")
sh(228.5, "st", "down", Cam(start=(0, 0, .1), push=.4, hand=.7), me((.0, .5, -.4), 180, [(0, "walk-carry", (.02, 2.9, -2.1))], look=(0, 4.5, -2)), lamps=[FILL((.05, -1.1, 2.0), 26, (1.0, .80, .56)), BACK((0, .44, .52), (2.1, 1.72, -.40), (3.6, 2.68, -.98), (4.1, 2.87, -1.08))], snd=[("steps_wood", 0, 4, .7), ("breath", .2, 3, .4)], lv=dict(hall=1.0, bulb=1.4))
cel(232.7, "chest", opener([(0, "crouch-idle"), (4.2, "stand-look-down")]), Cam(start=(.05, 0, .15), push=.25, hand=.6), [("cloth", .6, None, .5), ("door", 4.0, 1.2, .8), ("low_hit", 4.9, None, .6)], box=turn(3.9, 4.9, 104, 0), full=(2,), book=False)
sh(238.7, "pol", "two", Cam(start=(.06, 0, -.05), push=.08, hand=.1, zoom=(1.0, .93), aim=(.06, 0)), [me((-.72, 0), 90, "sit-calm", look=(-.1, 0, .75)), cop((.74, 0), -90, "sitting-talking", look=(-.7, 0, 1.15))], snd=[("chair", .1, .8, .4)], grade=GREY, focus="me")
sh(243.4, "pol", "boy", Cam(start=(.03, 0, 0), push=.08, hand=.2, zoom=(1.0, .93), aim=(.04, 0)), [me((-.72, 0), 90, "sit-calm", look=[(0, (.6, 0, 1.2)), (3.0, (-.2, .1, .75))]), cop((.74, 0), -90, "sitting-idle", look=(-.7, 0, 1.15))], snd=[("tick", 0, None, .35)], grade=GREY, focus="me")
sh(248.6, "desk", "desk", Cam(push=.3, hand=.3), me(DESK, 90, "sitting-writing", look=(1.4, .8, .78)), things=[CARD(sheet("exam", [("مراجعة", 90, .10, "key", 60)], seed=31), 1.42, .86, .21, .297, 86, .776), SHUT(1.42, .50, .775, 80)], snd=[("paper", .4, .8, .4)], grade=dict(sat=.6))
sh(258.56, "pol", "two", Cam(start=(.02, 0, -.03), truck=.05, push=.03, hand=.15, zoom=(.86, .80), aim=(.10, -.05)), [cop((.74, 0), -90, "sitting-talking", look=(-.7, 0, 1.15)), me((-.72, 0), 90, "sit-calm", look=(.1, 0, .75))], snd=[("dread", 0, None, .3)], grade=GREY, focus="cop")
sh(263.2, "pol", "boy", Cam(start=(0, 0, 0), push=.08, hand=.2, zoom=(.62, .55), aim=(.02, .02)), [me((-.72, 0), 90, "sit-calm", look=[(0, (.5, 0, 1.1)), (2.0, (.2, -.6, .7))])], snd=[("heartbeat", .2, 3, .4), ("tick", 0, None, .3)], grade=GREY)
tab(266.6, "top", [CARD(sheet("case", [("محضر أقوال", 84, .09, "key", 50), ("لا دليل", 118, .50, "key", 34)], stamp="أُخلي سبيله", seed=22), .0, .02, .36, .49, -4), Thing("photo", at=(.27, .16, .008), rz=20, tilt=(-90, 0), pics={"face": lambda t: ("k05dk", lambda: Image.new("RGB", (60, 40), (52, 56, 62)))}, id="ph")], Cam(start=(0, .05, .05), push=.12, zoom=(.95, .82), hand=.25), [("paper", .2, .8, .5), ("switch", 2.4, None, .5)], place="tabC", grade=GREY)
sh(271.5, "garX", "wall", Cam(push=.35, hand=.3), me((-1.5, -14.3), -95, [(0, "walk", (-2.4, -13.9)), (2.6, "stand-calm", {"face": 178})], look=(-2.5, -11, 1.4)), snd=[("steps", 0, 2.4, .5), ("wind", 0, None, .4), ("dread", 1.4, None, .4)], lv=dict(sky=(.10, .12, .19), street=.9), expose=1.3)
sh(276.1, "salD", "wide", Cam(start=(-.30, 0, 0), push=.25, hand=.15, aim=(-.45, 0)), [uncle((-1.93, .20), 90, "sitting-talking", lift=-.05, look=(-.1, 1.3, 1.1)), me((-1.93, -.62), 90, "sit-calm", lift=-.05, look=(-.6, -.1, .4)), guest((-.12, 1.42), 0, "sitting-idle", lift=-.05, look=(-1.8, .3, 1.1))], snd=[("glass", 1.2, None, .25)], focus="uncle", grade=dict(sat=.7))
sh(281.9, "salD", "tea", Cam(start=(-.15, 0, .1), truck=.35, push=.1), [guest2((-1.10, 1.42), 0, "sit-calm", lift=-.05, look=(-.7, .2, .4))], snd=[("tick", 0, None, .35)], grade=dict(sat=.7), focus="guest2")
W1, W2 = who("man_thobe2", id="w1"), who("man_jacket2", id="w2")
sh(287.0, "sha", "sheet", Cam(push=.2, zoom=(1.0, .96), aim=(.05, -.16)), [W1((-.45, -.85), 80, "idle-talking", look=(.5, -.8, 1.5)), W2((.50, -.95), -80, "stand-calm", look=(-.4, -.8, 1.6)), who("man_old2", id="w3")((1.12, -.65), -85, "stand-calm", look=(.3, -.8, 1.5))], snd=[("crowd", 0, None, .30), ("reverse", 3.6, 2.2, .4)], focus="w1", over=[word("منزل مسكون؟", 1.6, 4.6, .5, .15, 84, "key", (32, 14, 8), (255, 214, 150))])

sh(316.04, "salE", "west", Cam(start=(0, 0, -.1), push=.35), me((-1.93, .20), 90, "sit-calm", lift=-.05, look=(-.7, .1, .4)), lv=dict(sun=(lambda t: tuple(a + (b - a) * ease(t / 4.5) for a, b in zip((.85, .36, .14), (.02, .034, .07)))), lamp=.35), expose=1.2, snd=[("tick", 0, None, .5), ("wind", 1, None, .2)], join="dip.6")
draw(321.0, house(lit=("room", "kitchen"), man=("room", .62), boy=lambda t: ("kitchen", .30 + .28 * ease(t / 3.4))), Cam(push=.16, truck=.03), [("paper", .1, .8, .4), ("tick", 0, None, .3)], over=[word("محمد", .7, 5.4, .305, .30, 44, "key", (252, 234, 198)), word("سلطان", 1.5, 5.4, .705, .53, 44, "key", (44, 24, 12))])
sh(327.0, "up", "landing", Cam(start=(.0, 0, .1), push=.35, hand=.3), me((.05, 1.9), 0, [(0, "walk", {"to": (-.05, -.6), "rate": .62}), (4.6, "walk", (-1.5, -1.65))], look=(-.6, -1.6, 1.2)), things=[ROOM(168), BATH(0)], lv=dict(hall=.35, lamp=.7), snd=[("steps_wood", 0, 4.4, .45), ("tick", 0, None, .3)], over=[label("منتصف الليل", "", .5, 4.2)])
COVER = [Thing("k03_cover", at=(-1.38, .93, .535), id="blanket")]
sh(343.95, "bedX", "bed", Cam(push=.25, hand=.15), me(BED, 0, "sleeping", lift=.475, bend={"neck_01": (22, 0, 0), "head": (24, 0, 0)}, tint={"shoes": (.03, .03, .03)}), things=COVER, lv=dict(lamp=.05), snd=[("breath", .4, 3, .35)])
sh(347.4, "bedX", "pillow", Cam(start=(.16, .02, .25), push=.38, truck=-.08, hand=.25), me(BED, 0, "sleeping", lift=.475, bend={"neck_01": (22, 0, 0), "head": (24, 0, 0)}, tint={"shoes": (.03, .03, .03)}), things=COVER, lv=dict(moon=lambda t: 1.7 + .35 * math.sin(t * .9)), snd=[("silence", .1, 2.2, .7), ("reverse", 2.0, 2.0, .4)], over=[word("لماذا أنت حزين؟", R(347.4, 350.8), R(347.4, 354.6), .5, .16, 76, "key", (226, 224, 226))])
sh(354.2, "garX", "above", Cam(push=0, hand=.15, aim=(-.45, .1), zoom=(.90, .78)), (), lv=dict(moon=1.5, lantern=failing(.28, 6)), things=[Thing("wood_chair", at=(-.75, -5.75, .20), rz=40, tilt=(90, 0), id="fallen")], snd=[("wind", 0, None, .5), ("dread", 0, None, .4)], focus=9.0, aperture=.25)
sh(358.8, "bedX", "clock", Cam(start=(.02, .02, 0), push=.16, hand=.3), (), snd=[("low_hit", .4, None, .5), ("tick", 0, None, .4)], ck=clock(0, 13), focus=(-.67, 1.61, .56))
sh(367.16, "bedX", "wide", Cam(start=(-.18, .10, .80), push=.20, zoom=(.90, .86), hand=.3, aim=(0, .10)), me(BEDS, 80, [(0, "sit-bed-edge"), (2.8, "sit-calm")], lift=.05, look=[(0, (-.3, .5, .3)), (3.0, (.4, .1, 1.3))]), snd=[("breath", .3, 2.4, .4)], lv=dict(lamp=.12), ck=clock(0, 15))
sh(373.0, "up", "mirror", Cam(start=(.06, .02, .1), push=.30, hand=.25), [me((.84, 4.62), 90, "stand-calm", look=(1.5, 4.68, 1.5)), who("man_teen2", id="mme", tint=OCHRE, phase=.4)((2.16, 4.62), -90, "stand-calm", look=(1.5, 4.68, 1.5))], lv=dict(bath=flicker(.5, .18), hall=0), snd=[("hum", 0, None, .3), ("low_hit", 1.0, None, .4)], focus="mme", grade=dict(sat=.75))
tab(377.6, "low", [Thing("k05_frame", at=(.03, .10, 0), rz=-12, tilt=lambda t: (90 * ease((t - 2.6) / .7) ** 2, 0), id="fr")], Cam(push=.10, truck=.08, hand=.3), [("cloth", 2.3, None, .4), ("knock", 3.25, .3, .6), ("low_hit", 3.3, None, .5)], lv=dict(lamp=.8), aperture=1.0, focus=.74)


def search(done=1.5):
    """A page that looks for a book: no name of a shop, the words he says."""
    def f(t):
        k = min(int(max(t, 0) * 9), 24); r = t > done; key_ = f"k05se{k}{r}"

        def mk():
            im = Image.new("RGB", (1200, 760), (16, 18, 24)); d = ImageDraw.Draw(im); d.rectangle((0, 0, 1200, 66), fill=(28, 31, 40)); [d.ellipse((24 + 34 * i, 24, 42 + 34 * i, 42), fill=c) for i, c in enumerate(((190, 74, 66), (196, 154, 62), (78, 150, 88)))]; d.rounded_rectangle((90, 110, 1110, 196), 40, fill=(38, 42, 54)); put(d, (1060, 153), "عالم الجن الجزء الثاني"[:k], font("text", 44), (230, 226, 216), "rm")
            if r:
                for i in range(3):
                    y = 240 + i * 168; c = i == 0; d.rounded_rectangle((90, y, 1110, y + 146), 16, fill=(52, 44, 34) if c else (26, 29, 37), outline=(206, 156, 82) if c else None, width=3); d.rectangle((980, y + 18, 1080, y + 128), fill=(74, 36, 22) if c else (44, 48, 58)); put(d, (950, y + 46), "عالم الجن · الجزء الثاني" if c else "غير متوفر", font("key", 38), (240, 214, 168) if c else (112, 116, 128), "rm"); [d.rounded_rectangle((950 - w, y + 88 + 22 * j, 950, y + 98 + 22 * j), 5, fill=(96, 88, 78) if c else (56, 60, 70)) for j, w in enumerate((520, 360))]
                    c and put(d, (330, y + 100), "طلب", font("key", 36), (255, 232, 190), "mm")
            return im
        return (key_, mk)
    return f


sh(382.3, "pc", "desk", Cam(push=.35, hand=.4), me(DESK, 90, "sit-desk-type", look=(1.7, .86, .95)), screen=search(1.8), snd=[("typing", .6, 3.0, .5), ("chair", .1, .7, .3)], ck=clock(0, 31))
sh(386.6, "pc", "desk", Cam(start=(.32, -.06, 1.05), push=.35, zoom=(.62, .50), hand=.3), (), chair=False, screen=search(.8), things=[Thing("notebook", at=(1.465, .86, .779), rz=-90, s_=1.12, pics={"face": search(.8)}, emit={"face": 11.0}, id="nb")], lv=dict(screen=.22, desk=.6), snd=[("typing", 0, .8, .4), ("beep", .9, None, .3)], focus=(1.66, .86, .90))
sh(394.02, "pc", "window", Cam(start=(.10, 0, .1), push=.12, zoom=(.88, .78), aim=(.26, 0)), me(DESK, 90, [(0, "sit-desk-type"), (2.6, "sit-calm")], look=(1.7, .86, .95)), screen=search(-9), ck=clock(0, 40, 6), snd=[("typing", 0, 1.6, .4), ("tick", 0, None, .5)])
tab(416.4, "top", [Thing("envelope", at=(0, .02, .012), rz=6, tilt=(-90, 0), s_=2.3, id="parcel"), Thing("k03_book", at=(.0, .02, .03), rz=6, tilt=(-90, 0), id="inb", show=lambda t: False), Thing("letter", at=(.24, -.10, .004), rz=-20, tilt=(-90, 0), id="lt")], Cam(start=(0, 0, 0), push=.10, hand=.4), [("paper", .5, 1.2, .6)], place="tabC")
sh(419.7, "st", "down", Cam(start=(0, 0, 0), push=.6, hand=1.4), me((.0, .3, -.3), 180, [(0, "jog", {"to": (.05, 3.3, -2.38), "rate": .75}), (1.25, "jog", (.35, 5.6, -2.47))], look=(0, 4.5, -2), hold={"hand_r": ("k03_book", "book")}), lamps=[FILL((.05, -1.1, 2.0), 26, (1.0, .80, .56)), BACK((0, .29, .65), (1.25, 3.2, -1.30), (2.1, 5.0, -1.45))], snd=[("run", 0, 2.6, .9), ("breath", .3, 2.4, .5)], things=[CDOOR(-88)])
cel(431.66, "read", reader(), Cam(push=.28, hand=.4), [("paper", .3, 1.6, .6), ("chair", .0, .6, .4)])
tab(436.0, "top", [CARD(cover("عالم الجن", "الجزء الثاني", 12), 0, .02, .27, .384, 4, .03)], Cam(push=.12, zoom=(.92, .78), hand=.3), [("low_hit", .3, None, .5)], focus=(0, .02, .03))
tab(440.9, "top", [CARD(spread(8), 0, .02, .62, .41, -2)], Cam(start=(-.08, .02, .1), truck=.16, push=.12, zoom=(.8, .62), hand=.45), [("paper", .2, 1.4, .5), ("reverse", 2.4, 2.4, .4)], lv=dict(lamp=flicker(.9, .18)))
cel(450.4, "back", reader(), Cam(start=(.35, -.10, .9), push=.35, hand=.35, aim=(0, -.10)), [("paper", .5, .8, .5)])
tab(454.7, "low", [CARD(leaf(14), .05, .08, .30, .42, 18, .010, casts=False), SHUT(-.30, .26, 0, 40), Thing("oil_lamp", at=(-.42, .10, 0), id="ol")], Cam(push=.12, truck=.12, hand=.3), [("paper", .3, .8, .4), ("fire", 0, None, .10)], lv=dict(lamp=flicker(.95, .12)), aperture=1.1, focus=.72, over=[word("نسخة نادرة", .9, 4.6, .5, .84, 72, "key", (238, 218, 178))])
cel(460.4, "back", reader(look=[(0, (-.35, 1.0, .78)), (R(460.4, 463.2), (-1.5, 2.2, 1.4))]), Cam(start=(.62, -.24, 1.95), push=.50, hand=.5, aim=(0, -.24)), [("riser", 1.0, 3.6, .6), ("heartbeat", 2.5, 3, .6)], swing=keys((2.4, 0), (5, 5)))
cel(480.4, "corner", reader(), Cam(start=(-.10, -.14, -.1), push=.35, aim=(0, -.14)), [("low_hit", 1.6, None, .8), ("dread", 0, None, .5)], lv=dict(bulb=keys((0, 1), (2.6, .8), (4.0, .10))))

cel(521.56, "back", reader(do=[(0, "sit-desk-read"), (2.4, "sit-calm")], look=[(0, (-.35, 1.0, .78)), (2.3, (3.2, -3.0, 1.6))]), Cam(push=.25, hand=.4), [("steps_wood", 1.8, 3.0, .6), ("door", 1.5, 1.0, .5)], lv=dict(stair=keys((0, .15), (1.5, .15), (2.6, 1.3))))
sh(529.87, "st", "up", Cam(start=(0, 0, .3), push=.35, hand=.4), [bear(boy((.0, -.42, 0), 180, "stand-calm", look=(0, 3, -1), bend=LOW)), me((.12, 2.9, -2.2), 0, [(0, "walk", (.10, 1.25, -.95))], look=(0, -.4, 1.2))], things=[CDOOR(-88), TRAY()], snd=[("steps_wood", 0, 2.6, .6), ("glass", .6, None, .3)], lv=dict(hall=1.3), focus="boy")
sh(533.4, "st", "down", Cam(start=(.15, 0, -.15), push=.15, hand=.4), [me((.05, 1.10, -.95), 0, "stand-calm", look=(.1, -.6, 1.3))], things=[CDOOR(-88)], snd=[("silence", 0, 1.0, .3), ("low_hit", R(533.4, 537.4), None, .5)], lv=dict(hall=.8), focus="me")
sh(544.08, "st", "down", Cam(start=(.10, 0, .1), push=.1, hand=.3), me((.05, 1.10, -.95), 0, [(0, "stand-calm"), (1.2, "walk", (.05, 3.3, -2.35))], look=[(0, (.1, -.6, 1.3)), (1.2, (0, 4, -1.8))]), things=[CDOOR(-88)], lamps=[FILL((.05, -1.1, 2.0), 26, (1.0, .80, .56)), BACK((1.2, 1.11, .09), (2.0, 1.66, -.30), (3.2, 2.54, -.84))], snd=[("steps_wood", 1.3, 2.4, .6)])
sh(547.3, "st", "up", Cam(start=(0, .05, .4), push=.25, hand=.3, zoom=(.68, .62), aim=(0, .12)), bear(boy((.0, -.42, 0), 180, "stand-calm", look=(0, 3, -1.4), bend={**LOW, "spine_02": lambda t: (1.3 * noise(t, 3, 7), .9 * noise(t, 9, 8), 0)})), things=[CDOOR(-88, -20, 2.6, 4.2), TRAY(shake=5)], snd=[("glass", .4, None, .4), ("glass", 1.5, None, .4), ("glass", 2.4, None, .3), ("breath", .2, 3, .5), ("door", 2.7, 1.4, .5)], lv=dict(hall=1.3, bulb=.4))

sh(559.88, "upD", "stairs", Cam(start=(0, .14, -.3), push=.35, hand=1.1, aim=(0, .14)), pupil((.15, .4), 0, [(0, "jog", (.02, -3.2))], look=(0, -5, .6)), things=[ROOM(168)], snd=[("run", 0, 2.2, .7), ("keys", .3, None, .4)])
sh(562.6, "st", "down", Cam(push=.45, hand=1.3), pupil((.0, .25, -.3), 180, [(0, "jog", {"to": (.05, 3.3, -2.38), "rate": .75}), (1.25, "jog", (.35, 5.6, -2.47))], look=(0, 5, -2)), things=[CDOOR(-88)], lamps=[FILL((.05, -1.1, 2.0), 26, (1.0, .80, .56)), BACK((0, .24, .67), (1.25, 3.2, -1.30), (2.1, 5.0, -1.45))], snd=[("run", 0, 3.0, .8)], lv=dict(hall=1.3))
cel(566.3, "foot", pupil((1.30, -1.45), 215, [(0, "walk", (-.45, -.35)), (1.7, "walk", (-2.4, 1.65))], look=(-3.2, 2.6, .5)), Cam(start=(-.1, 0, 0), push=.45, hand=.5), [("steps", 0, 4.6, .6), ("door_slam", .1, None, .5)], place="celD", lamps=[FILL((3.15, -2.75, 2.25), 60, (1.0, .80, .56))], book=False)
cel(571.2, "side", opener("crouch-idle", a=pupil), Cam(push=.25, hand=.5), [("door", 1.6, 1.6, .8), ("cloth", .7, None, .4)], place="celD", box=turn(1.4, 2.9, 0, 104), full=(2,), book=False, lv=dict(hand=.6))

# ------------------------------------------------------------------ the lamp goes out
LF = lambda t: flicker(1, .10, 9)(t) * (.18 if .9 < t % 2.3 < 1.15 or 1.5 < t % 2.3 < 1.6 else 1)   # noqa: E731
cel(607.34, "read", pupil(SEAT, 180, "sit-desk-read", look=[(0, (-.35, 1.0, .78)), (R(607.34, 610.4), HOOKP)]), Cam(start=(0, 0, .1), push=.22, hand=.35), [("hum", 0, None, .4), ("switch", 1.0, None, .4), ("switch", 3.3, None, .4)], lv=dict(bulb=LF), swing=2.5)
cel(613.5, "corner", (), Cam(start=(.10, -.12, .25), push=.30, hand=.7, aim=(0, -.42)), [("chair", .6, 1.6, .7), ("glass", 1.0, None, .5), ("glass", 2.2, None, .4), ("keys", 1.6, None, .3), ("tension", 0, None, .4)], lv=dict(bulb=LF), swing=3, focus=2.6,
    things=[Thing("k05_stool", at=shake(.55, .05, 0, .004, 1, (.62, .35), 1.0, 3.6), rz=lambda t: 40 * ease((t - 1) / 2.6), id="s1"), Thing("k05_tins", at=shake(.10, -.20, 0, .004, 2, (.12, .05), .4, 5), rz=20, id="tn"), Thing("k06_crate", at=shake(1.35, .75, .15, .003, 3, (-.25, .1), 1.6, 5), rz=30, id="cr"), Thing("k05_pot", at=shake(-.35, .15, 0, .003, 4, (.3, -.1), 1.2, 4.4), id="po")])
cel(618.6, "foot", pupil(SEAT, 180, "sit-desk-read", look=(-.35, 1.0, .78)), Cam(start=(-.2, .08, .6), push=.35, roll=(0, 2.5), hand=.8, zoom=(.70, .60), aim=(0, .10)), [("riser", .4, 4.6, .8), ("glass", 1.0, None, .4)], lv=dict(bulb=LF), swing=keys((0, 4), (4, 20)), things=[Thing("k05_tins", at=shake(-1.2, .1, 0, .005, 2, (.2, .1), 0, 5), rz=20, id="tn"), Thing("k05_stool", at=shake(.9, .3, 0, .005, 1, (-.3, .3), 0, 4), id="s1")])
TB1 = R(624.2, 627.2)
cel(624.2, "read", pupil(SEAT, 180, [(0, "sit-desk-read"), (TB1, "sit-calm")], look=[(0, (-.35, 1.0, .78)), (TB1, HOOKP)]), Cam(start=(0, 0, .08), push=.15, hand=1.2, aim=(0, .10)), [("glass", TB1 - .05, None, 1.0), ("power_down", TB1, 1.0, .8), ("silence", TB1 + .5, 2.0, .8)], lv=dict(bulb=lambda t: 1.0 + 1.6 * ease((t - TB1 + .5) / .45) if t < TB1 else 0.0, cold=keys((0, 1), (TB1, 1), (TB1 + 1.2, 2.2)), stair=.06), swing=keys((0, 14), (TB1, 14), (TB1 + 2, 5)), expose=1.45, things=[Thing("k05_shards", at=(-.30, 1.02, .748), show=lambda t: t > TB1 + .2, id="sh")])
cel(629.3, "back", pupil(SEAT, 180, "sit-calm", look=(-.6, 3, 1.0)), Cam(start=(.10, 0, .1), push=.45, hand=.2), [("reverse", .2, 2.4, .5), ("wind", .4, None, .4), ("drips", 0, None, .4)], place="celX", swing=2)
cel(633.6, "corner", (), Cam(start=(0, 0, .2), push=.25, zoom=(.85, .55), aim=(.05, -.10), hand=.25), [("chair", .8, .5, .5), ("chair", 2.0, .5, .5), ("chair", 3.2, .5, .5), ("riser", .5, 3.2, .5)], place="celX", rock=keys((.3, 0), (1.4, 7)), swing=1, book=False, focus=(3.0, 2.5, .6), lamps=[FILL((2.1, 1.5, 1.9), 26)], expose=2.2, lv=dict(cold=2.6, stair=.9))
cel(640.84, "foot", pupil(SEAT, 180, "sit-calm", look=(-.4, 3, 1.0)), Cam(start=(-.5, 0, 1.6), push=1.5, hand=.35), [("steps", 1.0, 3.4, .35), ("heartbeat", 0, None, .7)], place="celX")
sh(645.6, "garD", "front", Cam(push=.3), boy((-1.6, -2.6), 70, [(0, "interact"), (3.2, "walk-relaxed", (.6, -2.4))], look=[(0, (-1.0, -3.0, .1)), (3.4, (1.5, -2, 1.0))]), snd=[("birds", 0, None, .4), ("silence", 0, .3, .5)], over=[label("سلطان", "يعمل في البيت", .6, 4.2)])
cel(650.7, "back", pupil(SEAT, 180, "shiver", look=(-.35, 1.3, .9)), Cam(start=(.55, -.02, 1.6), push=.45, hand=.6), [("steps", .2, 1.0, .5), ("steps", 1.7, 1.0, .6), ("steps", 3.2, 1.6, .7), ("breath", .3, 5, .6)], place="celX")
cel(665.4, "over", pupil(SEAT, 180, "sit-calm", look=(-.35, 1.4, .8)), Cam(start=(0, 0, .0), push=.35, hand=.4), [("heartbeat", 0, None, .8), ("breath", 1.6, 3, .5)], place="celX")
cel(669.9, "read", pupil(SEAT, 180, "sit-calm", look=(-.35, 1.4, .7)), Cam(start=(-.10, 0, .10), push=.15, hand=.4, zoom=(.92, .86), aim=(-.02, .08)), [("breath", .8, 2, .8), ("breath", 3.0, 2, .8), ("dread", 0, None, .5)], place="celX", lv=dict(cold=keys((0, 2.2), (4.6, 1.5))))
cel(674.8, "back", pupil(SEAT, 180, "sit-calm", look=(-.35, 1.5, .85), bend={"neck_01": lambda t: (6 * ease((t - .6) / .4), 0, 7 * ease((t - .6) / .4))}), Cam(start=(.66, -.02, 2.35), push=.30, hand=.35), [("low_hit", .5, None, .9), ("silence", .9, 2.0, .8)], place="celX", lv=dict(stair=.0))
cel(679.6, "corner", pupil(SEAT, 180, "sit-calm", look=(-.35, 1.5, .85)), Cam(start=(-.30, .05, .5), push=.2, truck=.12, hand=.4), [("cloth", .6, None, .5), ("heartbeat", 0, None, .8)], place="celX", focus="me", rock=0)
cel(686.0, "over", pupil(SEAT, 180, "sit-calm", look=(-.35, 1.5, .85)), Cam(start=(.08, 0, .15), push=.15, hand=.3, zoom=(.78, .72), aim=(.10, .02)), [("reverse", .2, 3.0, .5), ("dread", 0, None, .6)], place="celX", over=[word("مرحبا بك في عالمنا", R(686.0, 690.4), R(686.0, 694.4), .76, .60, 78, "key", (222, 226, 236))])
cel(693.9, "read", (), Cam(start=(-.05, 0, .85), push=.12, zoom=(.80, .72), aim=(-.06, -.36), hand=.3), [("paper", .5, .7, .6), ("paper", 1.7, .7, .6), ("paper", 2.7, .7, .5), ("low_hit", 4.2, None, .6)], place="celX", things=PAGES((.5, 1.7, 2.7, 3.2, 3.6)), focus=(-.35, .98, .77), expose=1.9)

sh(726.6, "up", "mirror", Cam(start=(.08, .02, .12), push=.26, hand=.4), [pupil((.84, 4.62), 90, "stand-look-down", look=(1.35, 4.68, .95)), who("man_shirt", id="mme", scale=.95, phase=.4)((2.16, 4.62), -90, "stand-look-down", look=(1.65, 4.68, .95))], lv=dict(bath=flicker(.7, .15), hall=0), snd=[("splash", .2, 2.0, .5), ("breath", 1.0, 3, .5)], focus="mme", join="dip.6")
SITP = (-.45, -.95)                                                    # on the floor against the cupboard
sh(737.12, "bedX", "cupboard", Cam(start=(0, -.12, .1), push=.35, hand=.3, aim=(0, -.12)), pupil(SITP, 168, "sit-ground-crying", look=None), lv=dict(moon=2.2, lamp=.08), snd=[("breath", .2, 4, .4), ("wind", 0, None, .25)])
sh(742.2, "bedX", "door", Cam(start=(.40, -.22, -.1), push=.35, hand=.3, aim=(.42, -.25)), pupil(SITP, 168, "sit-ground-idle", look=(.5, 1.6, 1.5)), lv=dict(moon=2.2), snd=[("silence", 1.0, 3, .3)])
sh(756.36, "desk", "front", Cam(start=(.14, .02, -.10), push=.14, hand=.4), pupil(DESK, 90, "sit-calm", look=(1.4, .86, .8)), things=[OPEN((1.40, .86, .785), 90)], lv=dict(desk=flicker(.6, .12)), snd=[("paper", 1.2, .9, .5), ("dread", 0, None, .4)])

# ------------------------------------------------------------------ the books come back
sh(780.72, "gar", "front", Cam(start=(0, 0, .1), push=.35, hand=.7), bear(me((.2, -1.1), -50, [(0, "walk-carry", (-1.9, -4.3))], look=(-3, -6, .8))), things=[Borne("k05_pile", "me", id="cp")], lv=dict(room=0, salon=.5), snd=[("steps_gravel", 0, 3, .6)])
sh(783.6, "gar", "gate", Cam(start=(0, 0, 0), push=.15, hand=.6, zoom=(.80, .74), aim=(-.05, -.30)), bear(me((-1.12, -12.20), 63, "stand-calm", look=(-.62, -12.45, .9), bend={"spine_01": lambda t: (9 * ease((t - .1) / .7) * (1 - ease((t - 1.3) / .8)), 0, 0), "upperarm_l": lambda t: (-22 * ease((t + .6) / .9), 0, 0), "upperarm_r": lambda t: (-22 * ease((t + .6) / .9), 0, 0)}), lets=.8), things=[Borne("k05_pile", "me", drop=(.8, (-.62, -12.45, .25), .5), id="pile")], snd=[("cloth", .6, None, .5), ("knock", 1.2, .5, .6), ("low_hit", 1.2, None, .5)], lv=dict(room=0), lamps=[FILL((.6, -10.6, 2.0), 34)])
sh(786.4, "bed", "window", Cam(start=(.15, .05, -.08), push=.25, hand=.4), me((.15, -.10), 90, [(0, "walk", (.82, .62)), (1.3, "interact", {"face": 95})], look=(1.45, .75, .8)), things=[SHUT(1.42, .72, .775, 80)], chair=False, lv=dict(bulb=.2), snd=[("steps", 0, 1.2, .4), ("knock", 1.9, .3, .4)])
cel(791.0, "foot", me((1.40, -1.55), 215, [(0, "walk", {"to": (-.40, -.40), "rate": .85}), (2.2, "walk", {"to": (-2.35, 1.6), "rate": .9})], look=(-3.2, 2.6, .5)), Cam(start=(0, 0, 0), push=.35, hand=.6), [("steps", 0, 5.4, .6)], lamps=[FILL((3.15, -2.75, 2.25), 60, (1.0, .80, .56))], book=False)
cel(797.76, "side", opener([(0, "crouch-idle")]), Cam(start=(0, 0, .1), push=.3, hand=.6), [("door", .3, 1.6, .8)], box=turn(.5, 2.1, 0, 104), full=(2,), book=False, lv=dict(hand=.5))
cel(801.0, "chest", (), Cam(start=(-.30, .40, 1.40), push=.15, truck=.10, zoom=(.60, .54), aim=(.02, -.02), hand=.4), [("low_hit", .3, None, .9), ("dread", 0, None, .4)], box=104, full=(2,), book=False, focus=(-3.18, 2.62, .4), lv=dict(hand=1.5))
cel(804.5, "chest", opener("crouch-idle"), Cam(start=(.05, 0, .2), push=.35, hand=.7), [("heartbeat", .2, 5, .6)], box=104, full=(2,), book=False)
sh(810.6, "kit", "wide", Cam(start=(-.12, 0, 0), push=.3), boy((-.55, 1.22), 180, "interact", look=(-.6, 1.8, .9)), snd=[("splash", .2, 3.4, .3), ("glass", 1.2, None, .3)])
cel(814.6, "back", me((-1.15, .65), 226, [(0, "stand-calm"), (1.7, "stand-calm", {"face": 150})], look=[(0, (-2.6, 2.4, .5)), (1.6, (2.5, 2.6, 1.2))]), Cam(start=(.0, 0, .3), push=.25, hand=.5), [("riser", 2.6, 4.0, .6), ("hum", 0, None, .3)], box=104, full=(2,), book=False, lv=dict(bulb=flicker(.9, .2)))

cel(838.36, "corner", me((.45, .65), 150, "stand-calm", look=[(0, (.1, 2.2, .9)), (3.0, (3.0, 2.6, 1.2))]), Cam(start=(-.05, 0, .1), push=.35, hand=.4), [("silence", .4, 1.6, .6), ("low_hit", 1.6, None, .6)], lv=dict(bulb=flicker(.75, .2)), book=False)
cel(844.6, "corner", (), Cam(start=(.05, 0, .25), push=.25, zoom=(.78, .40), aim=(.05, -.10), hand=.2), [("chair", 1.0, .5, .5), ("chair", 2.3, .5, .5), ("chair", 3.6, .5, .5), ("chair", 5.0, .5, .5), ("riser", 2.0, 5.6, .7)], lamps=[FILL((2.1, 1.5, 1.9), 34)], expose=1.7, lv=dict(cold=2.6, stair=.9, bulb=lambda t: .55 * flicker(1, .3, 4)(t) * (1 - .8 * ease((t - 2) / 5))), rock=keys((.4, 0), (1.6, 6), (7, 11)), book=False, focus=(3.0, 2.5, .6))
cel(868.3, "back", me((-.85, .20), 112, [(0, "stand-calm"), (1.6, "crouch-idle")], look=(3.0, 2.6, 1.2)), Cam(start=(.2, 0, .4), push=.35, roll=(0, -3), hand=1.3), [("glass", .3, None, .6), ("whoosh", .2, 1.0, .6), ("silence", 2.8, 1.2, .9)], lv=dict(bulb=lambda t: flicker(1, .7, 14)(t) if t < 3.0 else .9), swing=keys((0, 6), (.5, 26), (3.0, 24), (4.2, 4)), book=False)
sh(873.3, "st", "up", Cam(start=(0, 0, .2), push=.4, hand=1.4), me((.05, 3.0, -2.2), 0, [(0, "jog", (.03, .35, -.4))], look=(0, -1, 1.2)), things=[CDOOR(-88)], lv=dict(hall=lambda t: tuple(k * fire(1.2, 5)(t) for k in (1.6, .62, .20)) if t > 1.2 else (1, 1, 1)), snd=[("run", 0, 2.4, .9), ("cry", 2.4, 1.0, .5)], focus="me")
KF = lambda k=1.0: FL((-.9, 1.95, .92), 1.05 * k, 3.4, 5, .30) + FL((.25, 1.95, .92), .8 * k, 3.0, 3, .30) + FL((-1.7, 1.7, .05), .7 * k, 2.8, 3, .3)   # noqa: E731
sh(880.2, "kit", "wide", Cam(start=(-.05, 0, .1), push=.3, hand=1.3), [boy((.95, -.10), 222, "stand-calm", look=(-.7, 1.9, 1.2)), me((2.75, 1.45), -100, [(0, "idle-subtle"), (.9, "jog", (1.40, 1.0)), (1.9, "stand-calm", {"face": 240})], look=(-.7, 1.9, 1.2))], things=KF(), lv=dict(lamp=.25, fill=lambda t: tuple(k * fire(1.5, 6)(t) for k in (1.9, .72, .22)), hall=.6), lamps=[orange((-.6, 1.4, 1.5), 60)], fog=.6, snd=[("fire", 0, None, .9), ("cry", .1, 1.0, .4), ("run", .9, 1, .6)], focus="boy", over=[soot(30, 3, .6, .12)])
sh(884.6, "gar", "front", Cam(start=(0, 0, .0), push=-.3, hand=1.1), [me((.05, -.5), -45, [(0, "jog", (-3.1, -2.4))], look=(-4, -6, 1)), boy((.75, -.3), -45, [(.35, "jog", (-2.5, -3.9))], look=(-4, -6, 1))], lv=dict(kitchen=lambda t: tuple(k * fire(4.5, 7)(t) for k in (1.6, .60, .16)), hall=(1.3, .7, .3), salon=.3, room=0), things=FL((4.0, .45, 1.25), 1.15, 3.2, 3, .3, face=-50), snd=[("fire", 0, None, .7), ("run", .1, 2.4, .8), ("glass", 1.0, None, .6)], lamps=[orange((4.0, -.7, 1.8), 260)], focus="me", over=[soot(26, 8, .5, .10)])
sh(896.86, "gar", "rev", Cam(start=(.05, 0, .1), push=.25, hand=.4, aim=(0, .30)), [boy((-.12, -7.62), -60, "idle-talking", look=(-1.25, -8.25, 1.6)), cop((-1.25, -8.25), 119, "stand-calm", look=(-.15, -7.6, 1.35))], lamps=[blue((-6, -12, 3.6), 900)], lv=dict(lantern=.9, kitchen=0, room=0), snd=[("wind", 0, None, .3)], focus="boy")
sh(902.4, "gar", "rev", Cam(start=(.02, .12, 2.0), push=.2, hand=.3, aim=(.05, .36)), [boy((-.12, -7.62), -60, [(0, "stand-calm"), (2.0, "stand-look-down")], look=[(0, (-1.25, -8.25, 1.6)), (2.0, (-1.9, -8.2, .8))])], lamps=[blue((-6, -12, 3.6), 900)], lv=dict(lantern=1, kitchen=0, room=0), snd=[("breath", .4, 2, .3)])
sh(906.2, "kit", "wide", Cam(push=.35, hand=.4), boy((2.4, 1.45), -95, [(0, "walk", (1.25, 1.0)), (1.8, "stand-calm", {"face": 235})], look=(-.6, 1.9, 1.0)), things=[Thing("k04_flame", at=(-.9 + .45 * i, 1.95, .92), rz=-40 + (12, -14, 6)[i % 3], s_=lambda t, i=i: (.02 + (1.1 - .15 * i) * ease((t - 1.75 - .06 * i) / .25)), pics={"face": flames(1 + 2 * i)}, emit={"face": 3.4}, casts=False, show=lambda t: t > 1.75, id=f"kf{i}") for i in range(4)], lv=dict(lamp=lambda t: .8 if t < 1.75 else .2, fill=lambda t: (.6, .6, .6) if t < 1.75 else tuple(k * fire(1.8, 6)(t) for k in (1.9, .72, .22))), snd=[("steps", 0, 1.5, .4), ("whoosh", 1.65, .8, .9), ("fire", 1.8, None, .9)], focus="boy")
sh(913.88, "garX", "table", Cam(push=.4, hand=.2), [me((-1.1, -8.4), 175, [(0, "walk", (-.1, -4.0))], look=(0, 0, 1.4)), boy((-.35, -8.7), 175, [(0, "walk", (.6, -4.4))], look=(0, 0, 1.2))], lv=dict(hall=.9, salon=.35, moon=1.1), snd=[("steps_gravel", 0, 5.4, .5), ("insects", 0, None, .3)], focus="me")
sh(924.3, "up", "stairs", Cam(start=(0, .14, -.25), push=.3, hand=.4, aim=(0, .14)), me((.0, -2.7), 178, [(0, "walk", {"to": (-.10, -1.55), "rate": .7}), (2.6, "stand-look-down")], look=(-.1, .4, .7)), things=[ROOM(168)], lv=dict(hall=flicker(.6, .12)), snd=[("steps_wood", 0, 2.6, .5)])
sh(929.6, "up", "landing", Cam(start=(.0, 0, .15), push=.35, hand=.3), me((-.10, .7), 0, [(0, "walk", (-.45, -.95)), (1.4, "walk", (-1.75, -1.60))], look=(-1.4, -2.6, 1.2)), things=[ROOM(168, 92, 2.2, 3.2), BATH(0)], lv=dict(hall=flicker(.45, .2)), snd=[("steps_wood", 0, 2.0, .4), ("door", 2.2, 1.0, .5)])

SHK = lambda k: (lambda x, y, z, s: (lambda t: (x + k(t) * .012 * math.sin(t * 41 + s), y + k(t) * .012 * math.sin(t * 37 + 2 * s), z + k(t) * .012 * abs(math.sin(t * 45 + s)))))   # noqa: E731
sh(936.02, "bedX", "wide", Cam(push=.3), me(BED, 0, "sleeping", lift=.475, bend={"neck_01": (22, 0, 0), "head": (24, 0, 0)}, tint={"shoes": (.03, .03, .03)}), things=COVER, lv=dict(lamp=.08), snd=[("breath", .4, 3, .35), ("tick", 0, None, .4)], ck=clock(1, 48))
KQ = lambda t: ease((t - .5) / .6)   # noqa: E731
sh(940.7, "bedX", "pillow", Cam(start=(.08, .10, -.12), push=.10, hand=2.6, aim=(0, .10)), me(BED, 0, [(0, "sleeping"), (.9, "wake-up")], lift=.455, look=[(1.6, (.5, -.6, 1.2))]), things=[Thing("k03_cover_low", at=SHK(KQ)(-1.38, 1.0, .50, 0), id="blanket")], lv=dict(moon=lambda t: 1.9 + .5 * KQ(t) * math.sin(t * 23), clock=.5), snd=[("knock", .5, 5.2, .9), ("chair", .7, 4.8, .8), ("riser", .3, 3, .5), ("glass", 1.8, None, .5)], ck=clock(1, 51))
sh(954.52, "bedX", "bed", Cam(start=(0, .16, -.22), push=.2, aim=(0, .16)), me(BEDS, 90, "sit-bed-edge", lift=.05, lean=8, look=[(0, (.3, -.4, .8)), (2.6, (.1, 1.2, .7))]), snd=[("silence", 0, 1.8, .8), ("breath", .5, 3, .6)], ck=clock(1, 52), over=[dust(46, 7, (180, 196, 230), .4, -.02)])
sh(965.42, "st", "up", Cam(start=(0, 0, .1), push=.3, hand=.5), me((.0, .1, -.1), 180, [(0, "walk", (.05, 3.4, -2.4))], look=(0, 5, -1.9), hold=HOLD), things=[CDOOR(-88)], lv=dict(hall=(1.3, 1.35, 1.5), bulb=.5), snd=[("steps_wood", 0, 5, .6)], join="dip.6")
cel(974.04, "read", reader(look=[(0, (-.35, 1.0, .78)), (R(974.04, 976.9), (-.35, 1.4, 1.1))], do=[(0, "sit-desk-read"), (R(974.04, 977.0), "sit-calm")]), Cam(start=(.02, 0, .05), push=.2, hand=.35), [("paper", .5, .9, .6), ("low_hit", R(974.04, 977.2), None, .5)], place="celD", lv=dict(bulb=.7))
sh(1003.3, "kitD", "wide", Cam(start=(-.15, 0, .40), push=.2, hand=.3), [me((1.12, 1.12), -88, "idle-talking", look=(-.3, 1.15, 1.3)), boy((-.32, 1.15), 88, "stand-calm", look=(1.1, 1.1, 1.5))], snd=[("glass", .2, None, .2)], focus="me")
sh(1015.84, "bedD", "window", Cam(start=(.18, .05, -.02), push=.12, hand=.3, zoom=(.74, .68), aim=(.35, .03)), me((.80, .66), 92, "interact", look=(1.45, .75, .85)), things=[Thing("k05_tins", at=(1.42, .72, .775), rz=-90, id="tins")], chair=False, snd=[("glass", .5, None, .4), ("knock", 1.4, .3, .4)])
sh(1019.0, "upD", "landing", Cam(start=(.0, 0, .3), push=.35), (), things=[ROOM(150, 90, .2, 1.3), BATH(0)], lv=dict(day=(.55, .6, .75)), snd=[("door_slam", 1.2, None, .6), ("keys", 1.8, None, .6)], focus=2.4)
sh(1029.12, "bedX", "wide", Cam(start=(0, .06, -.05), push=.2), me((-.25, .25), 175, "stand-calm", look=(.65, 2, 1.6)), lv=dict(dawn=lambda t: (1.5 * (.5 - .5 * math.cos(t * 2.6)) ** 3,) * 3, moon=lambda t: .5 + 1.5 * (.5 + .5 * math.cos(t * 2.6)), lamp=.2), ck=clock(2, 10, 41), snd=[("tick", 0, None, .7), ("riser", .5, 3.2, .5)], over=[word("الليلة 3", .4, 3.4, .22, .80, 64, "key", (226, 222, 214))])
sh(1032.7, "bedX", "cupboard", Cam(start=(0, -.12, .15), push=.25, hand=.4, aim=(0, -.12)), me(SITP, 165, "sit-ground-idle", look=(.7, 1.2, 1.0)), lv=dict(lamp=failing(.5, 5), dawn=lambda t: (1.0 * (.5 - .5 * math.cos(t * 2.6 + 1)) ** 3,) * 3), things=[Thing("k05_tins", at=(.15, -.75, 0), rz=30, id="tins")], snd=[("knock", 1.0, 1.0, .5), ("knock", 2.6, 1.0, .6), ("dread", 0, None, .5)], over=[word("الليلة 9", .4, 3.6, .76, .22, 64, "key", (226, 222, 214))])
sh(1036.6, "bedD", "bed", Cam(start=(0, .14, -.15), push=.2, aim=(0, .14)), me(BEDS, 90, "sit-bed-edge", lift=.05, look=(-.2, .4, .5)), lv=dict(dawn=lambda t: tuple(k * ease(t / 2.6) for k in (2.8, 2.6, 2.3))), snd=[("silence", .1, 1.4, .5)], over=[word("الليلة 14", .3, 2.9, .24, .30, 64, "key", (236, 230, 218))])
sh(1040.7, "desk", "front", Cam(start=(.16, 0, -.12), push=.14, hand=.4), me(DESK, 90, [(0, "sit-desk-read"), (R(1040.7, 1043.6), "sit-calm")], look=[(0, (1.4, .86, .78)), (R(1040.7, 1043.8), (1.75, .1, 1.3))]), things=[OPEN((1.40, .86, .785), 90)], lv=dict(desk=flicker(.8, .15)), snd=[("paper", .4, .9, .6), ("low_hit", R(1040.7, 1043.4), None, .6)])

# ------------------------------------------------------------------ the last night
sh(1057.44, "up", "landing", Cam(start=(0, 0, .1), push=.45, hand=.4), me((-.7, -1.5), 170, [(0, "walk", (.0, 2.4))], look=(.1, 4, 1.2)), things=[ROOM(168), BATH(82)], lv=dict(hall=.35, bath=1.0), snd=[("steps_wood", 0, 4.6, .5), ("splash", 1.8, None, .25)])
sh(1064.4, "up", "bath", Cam(start=(0, .05, 0), push=.35, hand=.2), (), lv=dict(bath=lambda t: flicker(.9, .1)(t) if t < 2.6 else failing(.8, 3)(t), hall=0), fog=.55, snd=[("splash", 0, None, .6), ("boom", 2.3, None, .8), ("knock", 2.9, .6, .8), ("glass", 3.4, None, .8), ("silence", 4.4, 1.0, .5)], focus=2.4)
sh(1069.6, "up", "landing", Cam(start=(.02, .02, .15), push=.35, hand=1.2), me((.0, 3.6), 0, [(0, "jog", (-.05, .2)), (1.5, "walk-cautious", (-.40, -.9))], look=(-1.2, -1.8, 1.0)), things=[BATH(82), ROOM(150, 166, 1.0, 2.0)], lv=dict(hall=flicker(.5, .3), bath=1), snd=[("run", 0, 1.4, .7), ("breath", .8, 3, .6), ("knock", .3, .5, .5)])
sh(1074.5, "bed", "wide", Cam(start=(.0, .05, -.1), push=.35, hand=1.1), (), things=rubble(), chair=False, lv=dict(lamp=0, bulb=lambda t: .55 * flicker(1, .35, 9)(t)), fog=.5, snd=[("low_hit", .1, None, .8), ("glass", .4, None, .4), ("breath", .3, 3, .6)], focus=2.4, over=[dust(60, 5, a=.6)])
sh(1078.7, "bed", "door", Cam(start=(0, 0, .15), push=.25, hand=.6), me((.60, -.95), 208, [(0, "stand-look-down"), (1.9, "stand-calm", {"face": 20})], look=[(0, (.0, .2, .2)), (2.3, (.9, -3, 1.3))]), things=rubble(), chair=False, lv=dict(lamp=0, bulb=lambda t: .45 * flicker(1, .3, 7)(t)), snd=[("breath", .2, 3, .6)])
sh(1082.6, "up", "bath", Cam(start=(0, 0, .15), push=.2, zoom=(.90, .80)), (), lv=dict(bath=.9, hall=0), fog=.9, snd=[("splash", 0, None, .8), ("breath", .8, 2.6, .3)], focus=2.2)
sh(1091.16, "sal", "door", Cam(start=(0, 0, .1), push=.25, hand=.8), me((2.95, -.95), -90, [(0, "walk", (1.75, -.85)), (1.6, "stand-calm")], look=(-.2, -.2, .4)), things=rubble("salon"), lv=dict(lamp=flicker(1.7, .3)), snd=[("steps", 0, 1.6, .5), ("glass", 1.8, None, .5), ("low_hit", 1.9, None, .6)], over=[dust(50, 9, a=.5)])
sh(1096.0, "sal", "wide", Cam(start=(-.1, 0, .1), push=.2, truck=.2, hand=1.0), me((.55, .15), 60, [(0, "dizzy")], look=None), things=rubble("salon"), lv=dict(lamp=flicker(1.6, .35)), snd=[("breath", .1, 3, .7)])
sh(1098.8, "up", "stairs", Cam(start=(0, .14, -.25), push=.4, hand=1.6, aim=(0, .14)), me((.05, .3), 0, [(0, "sprint", (.0, -3.6))], look=(0, -6, .5)), things=[ROOM(168), Thing("wood_chair", at=(.55, -1.7, .20), rz=20, tilt=(90, 0), id="rc"), Thing("k05_shards", at=(.2, -1.2, .004), s_=1.6, id="shx")], snd=[("run", 0, 2, .9)], lv=dict(hall=flicker(.7, .4)))
sh(1101.4, "gar", "front", Cam(start=(0, 0, .05), push=.25, hand=1.0), me((.0, .2), -35, [(0, "jog", (-.2, -1.6)), (1.0, "jog", (-2.7, -3.2))], look=(-3, -6, .6)), lv=dict(salon=flicker(.9, .3), kitchen=.2, room=flicker(.8, .4), lantern=.9), snd=[("door_slam", .1, None, .7), ("run", .2, 2.6, .8), ("breath", .6, 3, .5)])
BOYP, MX = (-.75, -7.05), (-1.35, -7.65)                             # the boy on the grass beside the table, the master beside him
SIT = lambda do="sit-ground-crying", look=None, **k: boy(BOYP, -45, do, look=look, **k)   # noqa: E731
BY = lambda look=(-.75, -7.05, .7), do="crouch-idle", **k: me(MX, 135, do, look=look, **k)   # noqa: E731
sh(1105.0, "gar", "table", Cam(start=(-.05, 0, .1), push=.6, hand=.6, aim=(0, -.35)), [SIT()], lv=dict(lantern=flicker(1, .1), room=flicker(.8, .4)), snd=[("cry", .3, 3, .35), ("steps_gravel", 1.6, 1.6, .5)])
sh(1110.96, "gar", "near", Cam(start=(0, 0, -.1), push=.25, hand=.4, aim=(0, .10)), [SIT(), me((-2.3, -7.9), 100, [(0, "walk", MX), (.9, "crouch-idle", {"face": 135})], look=(-.75, -7.05, .8))], lv=dict(lantern=flicker(1, .08)), snd=[("steps_gravel", 0, 1.0, .5), ("cloth", 1.3, None, .4)], focus="boy")
sh(1115.4, "gar", "rev", Cam(start=(.05, 0, .55), push=.25, hand=.35), [SIT(), BY()], lv=dict(lantern=flicker(1, .08)), snd=[("cry", .3, 2.6, .5), ("breath", 1, 3, .4)], focus="boy")
sh(1134.08, "gar", "near", Cam(start=(-.05, .02, .12), push=.15, hand=.3, zoom=(.82, .76), aim=(-.05, 0)), [BY(), SIT("sit-ground-idle", (-1.35, -7.65, .95))], lv=dict(lantern=flicker(1, .08)), snd=[("insects", 0, None, .4)], focus="me")
sh(1138.6, "gar", "rev", Cam(start=(-.30, -.06, 1.40), push=.22, hand=.35, aim=(-.26, 0)), [SIT("sit-ground-idle", [(0, (-1.35, -7.65, .95)), (2.6, (-1.9, -6.6, .3))])], lv=dict(lantern=flicker(1, .08)), snd=[("breath", .2, 3, .5)])
sh(1165.8, "gar", "near", Cam(start=(-.06, .02, .10), push=.15, hand=.3, zoom=(.82, .72), aim=(-.06, 0)), [BY([(0, (-.75, -7.05, .7)), (R(1165.8, 1170.4), (.4, -6.9, 1.0))]), SIT("sit-ground-idle", (-1.35, -7.65, .95))], lv=dict(lantern=lambda t: flicker(1, .08)(t) if t < R(1165.8, 1172.6) else failing(.8, 6)(t)), snd=[("dread", 2.0, None, .35)], focus="me", over=[word("ستكون آخر مرة", R(1165.8, 1169.6), R(1165.8, 1173.0), .30, .20, 76, "key", (240, 222, 190))])

# ================================================================== the page turns: the same story from the other side of the door
TC = S(1173.4)
tab(0, "top", [CARD(lambda t: (spread(17) if t < .45 else chapter("الحكاية من جديد", "بعيني سلطان"))(t), 0, .02, .66, .44, 0, id="book"), *PAGES((.45,), (0, .005, -.024), 17, .33, .44, .9)], Cam(start=(0, 0, 0), push=.10, zoom=(1.0, .84), aim=(-.30, .02)), [("paper", .4, 1.0, .9), ("silence", 1.4, 1.2, .6)], at=TC + .35, place="tabC", lv=dict(lamp=.75), focus=(-.12, .02, .01))
sh(1177.6, "garD", "table", Cam(push=.35), boy((-1.0, -7.9), 118, [(0, "stand-look-down"), (1.4, "interact")], look=(-.4, -7.4, .3)), things=[Thing("k05_pot", at=(-.45, -7.55, 0), id="po"), Thing("k05_pot", at=(-.15, -7.75, 0), s_=.8, id="po2")], snd=[("birds", 0, None, .4), ("steps_gravel", .4, 1.2, .3)], focus="boy", over=[label("سلطان", "15 سنة", R(1177.6, 1182.4), R(1177.6, 1185.8))])
sh(1183.6, "kitD", "table", Cam(push=.18, truck=.08), boy((.05, .95), 0, "sitting-writing", look=(.1, .40, .8)), things=[Thing("k05_tray", at=(.10, .34, .755), id="tray"), CHAIR(.05, .97, 0, "dining_chair")], snd=[("glass", .5, None, .4), ("splash", 1.4, .8, .2)])
sh(1186.7, "gar", "table", Cam(start=(-.1, -.15, .1), push=.4, aim=(0, .3)), boy((-.95, -7.5), 172, "stand-calm", look=(0, 0, 3.4)), lv=dict(sky=(.16, .17, .28), salon=0, kitchen=0, hall=.12, room=.5, cellar=.8, moon=.6), snd=[("wind", 0, None, .4)], focus="boy", expose=1.25)
tab(1190.7, "top", [CARD(sheet("closed", [("محضر", 84, .09, "key", 50), ("ظروف غامضة", 92, .47, "key", 40)], stamp="أُغلق الملف", seed=26), .0, .02, .36, .49, 5)], Cam(start=(0, .04, .05), push=.12, zoom=(.94, .80)), [("paper", .2, .8, .5), ("knock", 3.2, .3, .7)], place="tabC", grade=GREY)
sh(1196.6, "garD", "wall", Cam(push=.35), [uncle((-1.2, -14.3), -95, [(0, "walk", (-2.45, -13.85)), (2.6, "stand-calm", {"face": 170})], look=(-2.6, -11, 1.5)), boy((-.55, -14.45), -95, [(0, "walk", (-1.65, -14.2)), (2.6, "stand-calm", {"face": 170})], look=(-2.6, -10, 2.6), hold={"hand_r": ("suitcase", "suitcase")})], snd=[("steps", 0, 2.6, .5), ("keys", 3.0, None, .4), ("birds", 0, None, .3)], focus="boy")
sh(1205.5, "upD", "landing", Cam(push=.25), bear(boy((.10, 1.3), 0, [(0, "walk-carry", (.05, -.4)), (2.6, "stand-calm")], look=[(0, (0, -3, 1.2)), (2.7, (-1.2, -1.6, .8))])), things=[ROOM(90), BATH(0), TRAY()], lv=dict(day=(.75, .85, 1.05)), snd=[("steps_wood", 0, 2.4, .4), ("knock", 2.6, .8, .5), ("low_hit", 3.0, None, .3)])
sh(1210.9, "kitD", "wide", Cam(push=.25), boy((.05, .98), 0, [(0, "interact"), (1.8, "stand-calm")], look=[(0, (.1, .3, .8)), (1.8, (.6, .2, 2.5))]), things=[Thing("k05_tray", at=(.10, .34, .755), id="tray")], lv=dict(lamp=failing(.7, 2)), snd=[("knock", 1.5, 1.2, .4), ("glass", 1.8, None, .3)])
sh(1216.0, "gar", "front", Cam(push=.3), boy((-3.2, -1.9), 158, [(0, "stand-look-down"), (1.8, "crouch-idle")], look=(-2.35, 0, .3)), lv=dict(sky=(.20, .20, .30), cellar=flicker(1.5, .25), salon=0, kitchen=0, room=0, hall=.15, moon=.7), snd=[("hum", 0, None, .3), ("dread", 0, None, .3)], expose=1.25)
draw(1219.4, house(lit=lambda t: ("cellar",), man=("cellar", .52), boy=lambda t: ("hall", .5)), Cam(start=(-.06, -.10, .1), push=.06, zoom=(.92, .86), aim=(0, -.16)), [("tick", 0, None, .7)])
sh(1223.2, "kitD", "wide", Cam(start=(.0, -.12, -.1), push=.15, aim=(0, -.12)), [boy((-.95, -.50), 128, "stand-calm", look=(1.0, 1.1, 1.5)), me((1.0, 1.12), -52, "idle-talking", look=(-.9, -.4, 1.3))], snd=[("silence", .5, 2, .3)], focus="me")
sh(1227.4, "upD", "landing", Cam(push=.20), bear(boy((.15, 1.5), 0, [(0, "stand-calm"), (2.0, "stand-look-down")], look=(-1.1, -1.6, .9))), things=[ROOM(90), BATH(0), TRAY()], pics=[under(3.4)], lv=dict(day=(.22, .26, .40)), expose=1.35, snd=[("tick", 0, None, .4), ("knock", 1.6, .8, .3)], focus="boy", over=[word("أسبوعان", 1.0, 3.5, .80, .56, 70, "key", (232, 230, 224))])
sh(1238.05, "sal", "tea", Cam(start=(0, .20, -.35), push=.18, aim=(0, .20)), boy((-.62, 1.02), 0, "interact", look=(-.6, .3, .5)), snd=[("glass", .8, None, .3), ("silence", 1.8, 1.4, .6)], focus="boy", lv=dict(lamp=1.9))
FALL = lambda n, a, b, t0, rz=0, tilt=(90, 0), dz=.18, **k: Thing(n, at=lambda t: (lambda q: (a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, a[2] + (b[2] + dz - a[2]) * q ** 2 + .25 * math.sin(math.pi * q)))(ease((t - t0) / .45) if t > t0 else 0), rz=lambda t: rz + 50 * ease((t - t0) / .5), tilt=lambda t: (tilt[0] * ease((t - t0) / .4), tilt[1] * ease((t - t0) / .4)), id=f"f{n}{t0}", **k)   # noqa: E731
sh(1242.0, "sal", "wide", Cam(start=(0, 0, -.05), push=.15, hand=1.6), boy((-.45, .95), 60, [(0, "stand-calm"), (1.2, "crouch-idle")], look=(.6, -.4, .8)), things=[FALL("wood_chair", (.70, -.20, 0), (.45, -.35, 0), .7, 20), FALL("dining_chair", (1.35, .45, 0), (1.25, .25, 0), 1.5, 100), FALL("k05_pot", (.10, -.40, 0), (-.20, -.55, 0), 1.1, 0, dz=.12), FALL("k05_stool", (-1.20, -.60, 0), (-1.30, -.85, 0), 2.1, 0, (84, 0), .14), Thing("k05_shards", at=(.10, -.75, .014), s_=2.2, show=lambda t: t > 1.5, id="sh1"), Thing("k05_frame", at=lambda t: (1.25, -.75, .95 - .93 * ease((t - 1.8) / .35) ** 2), rz=20, tilt=lambda t: (88 * ease((t - 1.8) / .35), 0), show=lambda t: t > 1.8, id="fr")], lv=dict(lamp=lambda t: 1.9 * flicker(1, .5, 13)(t)), snd=[("knock", .6, .4, 1.0), ("glass", 1.5, None, .9), ("chair", 1.4, .5, .9), ("boom", 2.0, None, .8), ("riser", 0, 4, .5)], focus="boy", over=[dust(60, 4, a=.6)])
sh(1247.4, "sal", "door", Cam(start=(0, 0, .1), push=.2, hand=1.3), boy((.6, -.2), 100, [(0, "jog", (2.9, -.95))], look=(3.4, -1, 1.2)), things=rubble("salon"), lv=dict(lamp=lambda t: 1.6 * flicker(1, .5, 11)(t)), snd=[("run", .1, 1.8, .9), ("glass", .5, None, .6), ("knock", 1.0, .5, .8)], focus="boy")
sh(1249.8, "gar", "table", Cam(push=.3, hand=.3), boy((-.3, -1.2), 0, [(0, "jog", (-.75, -7.05)), (2.6, "sit-ground-idle", {"face": -45})], look=[(0, (-1, -9, .8)), (3.2, (-1.5, -8.2, .2))]), lv=dict(lantern=flicker(1, .06), salon=lambda t: flicker(.9, .7, 12)(t), room=lambda t: flicker(.9, .8, 9)(t)), snd=[("run", .1, 2.8, .7), ("breath", 2.4, 3, .6), ("knock", .4, 1.4, .3)], focus="boy")
# ------------------------------------------------------------------ what he saw in the garden
LAN = dict(lantern=flicker(1.05, .07), room=.6, salon=.5)
sh(1260.4, "gar", "front", Cam(start=(0, -.30, .0), push=.15, aim=(0, -.30)), me((.0, .1), -10, [(0, "walk-cautious", (-.2, -1.7)), (3.6, "jog", (-1.2, -5.4))], look=(-.8, -7, .6)), lv=dict(salon=.5, kitchen=.1, room=.5, hall=1.2), snd=[("door", .2, .8, .6), ("run", 3.6, 2, .6)])
sh(1266.9, "gar", "rev", Cam(start=(0, -.10, .0), push=.12, aim=(0, .12)), [SIT(), me((-1.75, -6.2), 0, [(0, "jog", MX), (.8, "crouch-idle", {"face": 135})], look=(-.75, -7.05, .7))], lv=LAN, snd=[("steps_gravel", 0, .8, .6), ("cloth", 1.1, None, .6), ("cry", 1.5, 2.6, .5)], focus="boy")
sh(1271.2, "gar", "table", Cam(start=(-.10, -.10, .9), push=.25, aim=(0, -.40)), [SIT(), me((-1.85, -7.12), 95, "crouch-idle", look=(-.75, -7.05, .7))], lv=LAN, snd=[("cry", .6, 3, .3)], focus="boy")
sh(1275.7, "st", "up", Cam(start=(0, .05, .3), push=.15, zoom=(.74, .70), aim=(0, .12)), bear(boy((.0, -.42, 0), 180, "stand-look-down", look=(0, 2.4, -1.2), bend=LOW)), things=[CDOOR(-88), TRAY()], lv=dict(hall=1.1, bulb=.3), snd=[("dread", 0, None, .3)], grade=dict(sat=.55), focus="boy")
sh(1279.3, "gar", "near", Cam(start=(.03, -.05, .2), push=.15, zoom=(.90, .84)), [SIT("sit-ground-idle", (-1.35, -7.65, .9)), BY()], lv=LAN, snd=[("insects", 0, None, .3)], focus="me")
sh(1284.0, "gar", "near", Cam(start=(-.10, 0, .20), push=.12, hand=.5, zoom=(.70, .62), aim=(-.50, 0)), BY([(0, (-.75, -7.05, .7)), (3.4, (.2, -5, 1.6))], phase=.6), lv=LAN, snd=[("breath", .2, 7.6, .9), ("heartbeat", 1.0, 6, .6)])
sh(1291.6, "gar", "above", Cam(push=0, zoom=(.92, .84)), [SIT("sit-ground-idle"), BY(None)], lv=dict(lantern=flicker(1.05, .07)), snd=[("wind", 0, None, .35)], focus=9.0, aperture=.25)
sh(1296.0, "gar", "rev", Cam(start=(-.05, -.10, .5), push=.3, aim=(0, -.10)), [SIT("sit-ground-idle", (-1.35, -7.65, .9)), BY()], lv=LAN, snd=[("insects", 0, None, .3)], focus="boy")
sh(1302.6, "gar", "near", Cam(start=(-.05, -.06, .10), push=.15, zoom=(.82, .74), aim=(0, -.06)), [BY(), SIT("sit-ground-idle", (-1.35, -7.65, .95))], lv=LAN, snd=[("silence", 3.0, 3, .3)], focus="me", over=[word("ستكون آخر مرة", R(1302.6, 1306.4), R(1302.6, 1310.6), .30, .20, 76, "key", (226, 230, 236))])
sh(1310.7, "gar", "rev", Cam(start=(-.10, .05, .70), push=.30, aim=(-.62, .10), zoom=(.70, .62)), (), lv=dict(lantern=keys((0, 1), (1.6, .55), (3.4, .85))), snd=[("silence", 0, 2.4, .7), ("wind", 1.4, None, .4)], focus=(.378, -6.944, .95))
sh(1314.3, "gar", "rev", Cam(start=(-.30, -.10, 1.55), push=.15, aim=(-.28, -.10)), SIT("sit-ground-idle", [(0, (-1.35, -7.65, .95)), (4.0, (-1.35, -7.65, 1.35))]), lv=dict(lantern=.9), snd=[("tension", 0, None, .4)])
sh(1319.8, "gar", "table", Cam(start=(-.10, -.05, .4), push=.3, hand=.5, aim=(0, -.12)), [me((-.55, -7.75), 150, [(0, "stand-calm"), (1.0, "idle-hurt")], look=(-.2, -7.2, .7)), SIT("sit-ground-idle", (-.55, -7.7, 1.3))], lv=dict(lantern=flicker(.9, .2)), snd=[("heartbeat", .2, None, 1.0), ("breath", .6, 3, .8), ("riser", .2, 4.6, .6)], focus="me")
sh(1325.0, "gar", "rev", Cam(start=(.10, .05, 1.2), push=.2, hand=.6, aim=(0, .42)), boy((-.95, -7.0), -20, [(0, "stand-calm"), (1.5, "shiver")], look=(-.6, -7.9, 1.0)), lv=dict(lantern=flicker(.8, .3)), snd=[("heartbeat", 0, 4.6, 1.0), ("breath", .3, 3, .6)])
LF1 = R(1330.0, 1332.5)
LFALL = lambda t: (lambda k: ((.378 - .40 * min(k * 1.3, 1), -6.944 - .476 * min(k * 1.3, 1), 1.092 - 1.017 * min(k * 1.25, 1) ** 2), (92 * min(k * 1.5, 1), 0)))(max(0.0, min((t - LF1 + .42) / .55, 1)))   # noqa: E731
sh(1330.0, "gar", "near", Cam(start=(.55, .02, .65), push=.25, hand=.4, aim=(.55, -.05)), (), lan=LFALL, lv=dict(lantern=lambda t: flicker(.8, .3)(t) if t < LF1 else 0.0, moon=1.1), snd=[("heartbeat", 0, 2.2, .9), ("glass", LF1 - .02, None, .8), ("low_hit", LF1, None, 1.0), ("silence", LF1 + .3, 2, 1.0)], focus=(.30, -6.98, .8))
sh(1333.9, "garX", "table", Cam(start=(0, -.1, .3), push=.25, aim=(0, -.1)), boy((-.95, -7.0), 178, "stand-look-down", look=(-.6, -5.6, .3)), lan="down", lv=dict(hall=.8, room=.3, moon=1.4), snd=[("wind", 0, None, .4), ("silence", 0, 2, .7)])
sh(1339.8, "garX", "above", Cam(push=0, zoom=(.84, .93)), SIT(), lan="down", lv=dict(moon=1.3, sky=(.05, .07, .14)), snd=[("cry", .3, 3, .3), ("wind", 0, None, .4)], focus=9.0, aperture=.25)
sh(1345.6, "garX", "near", Cam(start=(.05, -.05, .3), push=.3), boy(BOYP, 170, "sit-ground-idle", look=(-.4, -5.5, .6)), lan="down", lv=dict(moon=keys((0, 1.3), (3, .4)), sky=lambda t: tuple(a + (b - a) * ease(t / 3.6) for a, b in zip((.05, .07, .14), (.26, .23, .30))), hall=.2), snd=[("birds", 2.0, None, .2)])
sh(1349.2, "garD", "gate", Cam(push=.3), (), lv=dict(sun=.4, sky=(.9, .95, 1.05)), snd=[("wind", 0, None, .5)], grade=dict(sat=.6), focus=6.0, aperture=.3)
sh(1352.9, "doc", "desk", Cam(push=.25), [doctor((1.54, .55), -90, "sitting-writing", look=(.9, .6, .8)), uncle((-.16, .58), 90, "sit-calm", look=(1.4, .6, 1.1))], things=[Thing("office_chair", at=(1.54, .55, 0), rz=-90, id="oc"), CHAIR(-.12, .55, 90, "dining_chair")], snd=[("tick", 0, None, .35)], focus="doc", grade=dict(sat=.7))
tab(1356.2, "top", [CARD(sheet("death", [("تقرير طبي", 84, .09, "key", 50), ("نوبة قلبية", 124, .48, "key", 34)], seed=41), 0, .02, .36, .49, -3)], Cam(start=(0, .03, .05), push=.14, zoom=(.92, .74)), [("paper", .2, .8, .5), ("low_hit", 1.6, None, .4)], place="tabC", grade=dict(sat=.6))
sh(1366.0, "garD", "wall", Cam(push=.3), boy((-2.2, -13.95), 175, [(0, "stand-calm"), (2.4, "stand-look-down")], look=(-2.5, -8, 2.6)), lv=dict(sun=.3, sky=(.8, .85, 1.0)), snd=[("wind", 0, None, .4)], grade=dict(sat=.7))

# ------------------------------------------------------------------ over the wall, into the cellar
TL = lambda e=700: dict(hold=LIGHT)   # noqa: E731
sh(1390.46, "garX", "wall", Cam(start=(-.55, 0, 0), push=.3, hand=.3, aim=(-.70, .1)), climb(boy((-3.6, -14.6), -165, [(0, "walk", (-4.55, -13.72))], look=(-4.6, -13, 2.6)), 1.75, (-13.12, 2.45)), snd=[("steps", 0, 1.6, .5), ("cloth", 2.0, None, .6), ("breath", 2.2, 2, .5), ("dog", 1.0, None, .15)], lv=dict(street=1.2))
sh(1395.4, "garX", "gate", Cam(start=(0, 0, 0), push=.15, hand=.3, zoom=(.94, .90), aim=(.70, 0)), boy((-4.2, -12.3), 150, [(0, "crouch-idle"), (.9, "walk-flashlight", (-1.6, -9.8))], look=(0, -5, 1.2), hold=LIGHT), lamps=[TORCH((.5, -6, .4), at_(.8, 0, 900)), FILL((.8, -10.2, 2.2), 30)], snd=[("steps_gravel", .1, .3, .9), ("steps_gravel", 1.0, 2.6, .5)], over=[label("الثامنة مساء", "", .4, 3.4)])
sh(1398.7, "garX", "table", Cam(start=(0, -.1, .1), push=.35, aim=(0, -.1)), boy((-1.35, -8.0), 170, [(0, "walk-flashlight", (-.15, -2.4))], look=(0, 0, 1.4), hold=LIGHT), lamps=[TORCH((0, .2, 1.2), 1300), FILL((-2.6, -9.6, 2.3), 30)], snd=[("steps_gravel", 0, 4, .5), ("wind", 0, None, .3)])
sh(1402.6, "stT", "down", Cam(push=.35, hand=.35), boy((.05, .5, -.45), 180, [(0, "walk-flashlight", (.0, 3.2, -2.3))], look=(0, 5, -2.2), hold=LIGHT), things=[CDOOR(-88)], lv=dict(torch=flicker(.12, .06)), lamps=[TORCH((0, 5.6, -2.4), 520, 46), FILL((.1, -1.2, 1.9), 4.5)], snd=[("steps_wood", 0, 4, .5), ("door", 0, .8, .4)])
sh(1405.3, "celT", "foot", Cam(push=.3), boy((2.25, -1.45), 215, [(0, "walk-flashlight", {"to": (1.05, -.2), "rate": .7}), (3.6, "stand-calm")], look=[(0, (-1, 1, .8)), (3.4, (-3.2, 2.6, .8))], hold=LIGHT), things=[RCH(), ROCK(), *chest(0, cloth=True)], lamps=[TORCH(lambda t: (-1.5 - 1.5 * ease((t - 2) / 3), 1.2 + 1.2 * ease((t - 2) / 3), .7), 1100), FILL((3.3, -2.4, 2.1), 16)], snd=[("steps", 0, 3.6, .4), ("drips", 0, None, .4)])
sh(1418.04, "celT", "back", Cam(start=(0, 0, .2), push=.3), boy((.3, .2), 140, [(0, "walk-flashlight", (-1.75, 1.45))], look=(-3.1, 2.6, .5), hold=LIGHT), things=[RCH(), ROCK(), *chest(0, cloth=True)], lamps=[TORCH((-3.0, 2.5, .5), 330), FILL((-1.6, -.6, 2.0), 22)], snd=[("steps", 0, 3.4, .4)])
sh(1423.8, "celT", "chest", Cam(start=(0, 0, .0), push=.2), boy((-2.62, 1.92), 218, "fixing-kneeling", look=(-3.2, 2.6, .5)), things=[Thing("k05_cloth", at=go(1.5, 2.0, (*CHEST, 0), (-2.35, 2.85, -.02)), rz=turn(1.5, 2.0, CRZ, CRZ + 25), s_=lambda t: (1, 1, 1 - .75 * ease((t - 1.6) / .4)), show=lambda t: t < 2.0, id="cloth"), Thing("k05_heap", at=(-2.25, 2.95, 0), rz=30, show=lambda t: t >= 1.95, id="heap"), *chest(0, chain=True)], lamps=[TORCH((-3.18, 2.62, .35), 80, 62), FILL((-1.6, .6, 2.0), 14)], snd=[("cloth", 1.45, None, .9), ("whoosh", 1.5, .5, .4), ("low_hit", 2.1, None, .5)], over=[dust(50, 6, (220, 220, 220), .5)], focus="boy")
sh(1429.4, "celT", "chest", Cam(start=(-.34, .10, 1.42), push=.15, zoom=(.66, .56), aim=(.02, .0)), (), things=[Thing("k05_heap", at=(-2.25, 2.95, 0), rz=30, id="heap"), *chest(0, chain=True)], lamps=[TBEAM((-1.9, 1.3, 1.25), (-3.0, 2.38, .35), 34, 40)], snd=[("keys", .4, None, .6), ("keys", 1.4, None, .4)], focus=(-2.98, 2.36, .38))
sh(1435.28, "celT", "corner", Cam(push=.25), boy((1.1, .75), 60, [(0, "walk-flashlight", (2.35, 1.75)), (1.8, "hold-flashlight")], look=[(0, (3.9, 2.8, .8)), (2.4, (3.9, 1.1, 1.2))], hold=LIGHT), things=[RCH(), ROCK(keys((1.8, 0), (2.4, 3))), *chest(0, chain=True)], lamps=[TORCH(lambda t: (3.9, 2.8 - 1.5 * ease((t - 2.2) / 1.2), .8), 1000), FILL((.6, 1.6, 2.0), 14)], snd=[("steps", 0, 1.8, .4), ("chair", 2.1, .6, .4)], fog=.05)

sh(1447.34, "celT", "back", Cam(start=(.05, 0, .25), push=.2), boy((-1.15, .65), 226, "stand-calm", look=[(0, (-3.0, 2.4, .5)), (1.8, (-3.4, .6, 1.1))], hold=LIGHT), things=[RCH(), ROCK(), *chest(0, chain=True)], lamps=[TORCH((-3.0, 2.5, .4), 330, 50), FILL((-1.9, -.4, 2.0), 20)], snd=[("drips", 0, None, .4)])
sh(1450.9, "garX", "front", Cam(push=.25), boy((-2.6, -4.2), 140, [(0, "stand-calm"), (1.6, "walk", (-.1, -.9))], look=(0, 0, 1.4)), lv=dict(hall=.7, moon=1.2), snd=[("steps_gravel", 1.6, 3, .5), ("wind", 0, None, .3)])
sh(1456.6, "salD", "door", Cam(push=.15), boy((2.9, -.95), -90, [(0, "walk-cautious", (1.55, -.75)), (2.2, "stand-calm")], look=(-.4, .0, .5)), lv=dict(sun=(.10, .13, .22), sky=(.22, .28, .42), lamp=.75), snd=[("steps", 0, 2, .4), ("silence", 2.0, 2, .5)])
sh(1460.4, "salD", "wide", Cam(start=(0, 0, -.05), push=.15), boy((.45, -.35), 200, "stand-calm", look=[(0, (-1.6, .4, .6)), (2.4, (1.2, .9, .6))]), things=[CHAIR(.70, -1.05, 20), Thing("dining_chair", at=(1.35, .45, 0), rz=100, id="dc"), Thing("k05_pot", at=(-1.45, -.75, 0), id="pt")], lv=dict(sun=(.10, .13, .22), sky=(.22, .28, .42), lamp=.9), snd=[("tick", 0, None, .7)], over=[word("وكأنني في حلم", 1.6, 4.4, .5, .84, 70, "key", (230, 232, 236))])
sh(1465.0, "bed", "wide", Cam(start=(.0, .05, -.1), push=.35), (), lv=dict(lamp=.8, moon=1.3), snd=[("tick", 0, None, .5), ("silence", .2, 1.5, .4)], ck=clock(20, 12), focus=2.6)
sh(1469.6, "bedX", "cupboard", Cam(start=(0, .02, .15), push=.3), boy((-.45, -.85), 165, "stand-calm", look=[(0, (.6, 2, 1.3)), (3.6, (1.4, .9, 1.0))]), snd=[("dread", 0, None, .5), ("low_hit", R(1469.6, 1474.6), None, .5)], ck=clock(20, 13))
# ------------------------------------------------------------------ the key, the book, the chest
sh(1479.3, "upX", "landing", Cam(push=.3), boy((.05, 1.2), 0, [(0, "walk-flashlight", (-.45, -1.35))], look=(-1.2, -1.7, 1.0), hold=LIGHT), things=[ROOM(90, 160, 2.6, 3.8), BATH(0)], lamps=[TORCH((-1.1, -2.2, .7), 420, 44), FILL((.4, -1.6, 2.1), 6)], snd=[("steps_wood", 0, 3.6, .4), ("door", 2.6, 1.2, .6)])
sh(1483.6, "bedX", "cupboard", Cam(push=.2), boy((-.35, -.85), -20, [(0, "interact"), (2.4, "look-over-shoulder")], look=[(0, (-.8, -1.7, .9))]), lamps=[TORCH((-.9, -1.75, .9), 260, 55)], snd=[("cloth", .3, None, .4), ("knock", 1.2, .3, .3)], lv=dict(bulb=.12))
tab(1488.0, "top", [CARD(cover("عالم الجن", "الجزء الثاني", 12), 0, .02, .27, .384, 4, .03)], Cam(start=(0, 0, .05), push=.12, zoom=(.90, .76)), [("low_hit", .5, None, .4), ("paper", 3.2, .8, .4)], place="tabC", focus=(0, .02, .03))
sh(1492.2, "bedX", "front", Cam(start=(.12, -.12, -.10), push=.14, aim=(0, -.12)), boy(DESK, 90, "sit-desk-read", look=(1.4, .86, .8)), things=[OPEN((1.40, .86, .785), 90)], lv=dict(desk=.45), snd=[("paper", 1.6, 1.4, .6), ("tick", 0, None, .3)])
sh(1501.54, "bedX", "window", Cam(start=(.12, .05, .2), push=.1, zoom=(.80, .74), aim=(.30, 0)), boy(DESK, 90, [(0, "sit-desk-read"), (2.6, "sit-calm")], look=(1.4, .86, .8)), things=[OPEN((1.40, .86, .785), 90)], lv=dict(desk=.5), snd=[("paper", .1, 2.4, .5)])
sh(1515.28, "bedX", "desk", Cam(push=.2), boy(DESK, 90, "sit-calm", look=[(0, (1.7, 1.2, 1.2)), (R(1515.28, 1517.2), (1.4, .55, .8))]), things=[Thing("k05_key", at=(1.36, .58, .778), rz=40, tint={"k5rust": (1.6, 1.3, 1.1)}, id="key")], lamps=[lambda t: dict(kind="POINT", loc=(1.30, .50, .92), col=(1.0, .72, .4), energy=1.1 * ease((t - 1.6) / .3) * (1 + .4 * math.sin(t * 5)), size=.02, group="gl")], lv=dict(desk=.35), snd=[("coins", R(1515.28, 1517.0), .5, .4)])
tab(1519.7, "low", [Thing("k05_key", at=(.02, .05, .0), rz=24, s_=1.35, id="key"), SHUT(-.24, .30, 0, 40)], Cam(push=.13, truck=.12), [("keys", .8, None, .5), ("tension", 0, None, .25)], place="tabC", aperture=1.3, focus=.66)
sh(1526.4, "stT", "up", Cam(push=.25), boy((.0, .2, -.15), 180, [(0, "walk-flashlight", (.05, 3.6, -2.45))], look=(0, 5, -1.9), hold=LIGHT), things=[CDOOR(-88)], lv=dict(hall=.7, torch=0), lamps=[TORCH((.1, 5.4, -2.3), 90, 40), FILL((.1, 5.2, -.6), 16)], fog=.08, snd=[("steps_wood", 0, 4, .5), ("keys", .6, None, .3)])
sh(1530.5, "celT", "chest", Cam(start=(.03, 0, .1), push=.25), boy((-2.62, 1.92), 218, "crouch-idle", look=(-3.2, 2.6, .5)), things=[Thing("k05_heap", at=(-2.25, 2.95, 0), rz=30, id="heap"), *chest(turn(1.9, 3.6, 0, 104), 2), Thing("k05_chain", at=(*CHEST, 0), rz=CRZ, show=lambda t: t < 1.4, id="chain")], lamps=[TORCH((-3.18, 2.62, .35), 80, 62), FILL((-1.6, .6, 2.0), 14)], snd=[("keys", .3, None, .7), ("low_hit", 1.3, None, .5), ("door", 1.9, 1.8, .8)])
sh(1535.4, "celT", "chest", Cam(start=(-.36, .36, 1.35), push=.15, zoom=(.60, .54), aim=(.02, -.02)), (), things=chest(104, 2), lamps=[TBEAM((-2.0, 1.4, 1.5), (-3.18, 2.62, .30), 40, 50)], snd=[("dread", 0, None, .4), ("low_hit", .2, None, .5)], focus=(-3.18, 2.62, .4))
sh(1539.0, "celT", "side", Cam(push=.2), boy((-2.62, 1.92), 218, [(0, "crouch-idle")], look=(-3.2, 2.6, .45)), things=chest(104, 2), lamps=[TBEAM((-2.55, 2.35, 1.25), (-3.18, 2.62, .30), 26, 70), FILL((-3.3, 1.2, 1.9), 8)], snd=[("breath", .4, 3, .4)])

sh(1573.72, "celT", "chest", Cam(start=(.10, -.30, -.10), push=.3, aim=(0, -.30)), boy((-2.42, 1.98), 40, "sit-ground-idle", look=(-1.2, .9, .8)), things=chest(104, 2), lamps=[TBEAM((-1.5, 1.0, 1.9), (-2.6, 2.2, .3), 38, 70)], snd=[("silence", .4, 3, .4)])
sh(1580.0, "celT", "corner", Cam(start=(0, 0, .2), push=.2, zoom=(.80, .52), aim=(.05, -.10)), (), things=[RCH(), ROCK(2)], lamps=[TBEAM((-1.5, -.5, 1.25), (3.05, 2.5, .55), 200, 26), FILL((2.1, 1.5, 1.9), 22)], snd=[("chair", .6, .5, .4), ("chair", 2.0, .5, .4), ("dread", 0, None, .5)], lv=dict(cold=2.2, stair=1.0), fog=.05, focus=(3.0, 2.5, .6))
sh(1583.2, "sha", "sheet", Cam(push=.2, zoom=(1.0, .94), aim=(0, -.16)), who("man_teen2", id="me")((.05, -.95), 70, "hold-letter", look=(.6, -1.0, 1.1), hold=HOLD), lv=dict(sheet=keys((0, 1), (4.0, 1), (5.8, .12)), low=.0, cold=keys((3.8, 0), (6.0, .5))), snd=[("fire", 0, None, .2), ("reverse", 3.2, 2.4, .5)], focus="me")
FB = lambda op=104, n=2: chest(op, n, at=FIREP, rz=-140, z=.03)   # noqa: E731
sh(1591.1, "garE", "fire", Cam(push=.35), boy((-5.02, -7.0), 16, [(0, "interact"), (2.8, "stand-look-down")], look=(-4.7, -8.1, .5)), things=FB() + [Thing("k05_pile2", at=(-3.7, -8.7, .02), rz=30, id="p2")], lv=dict(sky=(.30, .26, .34), sun=.0), snd=[("knock", .8, .4, .5), ("cloth", .4, None, .4)])
GF = lambda k=1.0, e=3.4, show=None: [Thing("k04_flame", at=(-4.70 - .766 * a + .643 * b, -8.10 - .643 * a - .766 * b, .30), rz=-38 + 13 * (-1) ** i, s_=(.60, .60, 1.25 * k * h), pics={"face": flames(1 + 2 * i)}, emit={"face": e}, casts=False, show=show, id=f"gf{i}") for i, (a, b, h) in enumerate(((-.36, .08, .85), (-.20, -.09, 1.1), (-.04, .07, 1.25), (.10, -.08, 1.0), (.24, .05, 1.15), (.38, -.04, .8)))]   # noqa: E731  the fire stays between the walls of the chest
sh(1596.1, "garE", "fire", Cam(start=(.08, -.05, .7), push=.35), boy((-5.02, -7.0), 16, "stand-calm", look=(-4.7, -8.1, .7)), things=FB() + GF(), lv=dict(fire=lambda t: ease(t / 1.2) * fire(1, 3)(t), sky=(.32, .27, .35), sun=.0), snd=[("whoosh", .1, .7, .8), ("fire", .2, None, .9)], over=[soot(40, 2, .7, .12)])
BK = R(1598.6, 1601.0)
BLK = lambda t: BK - .1 < t < BK + .85   # noqa: E731  the split second in which the fire has no light
sh(1598.6, "garE", "fire", Cam(start=(.14, -.10, 1.35), push=.4, aim=(0, -.10)), (), things=FB() + GF(1.1, show=lambda t: not BLK(t)), lv=dict(fire=lambda t: 0.0 if BLK(t) else fire(1, 3)(t), sky=lambda t: (.020, .034, .085) if BLK(t) else (.34, .28, .36), sun=0), snd=[("fire", 0, BK - .1, .9), ("reverse", BK - 1.1, 1.0, .7), ("silence", BK - .1, .95, 1.0), ("boom", BK - .1, None, .7), ("whoosh", BK + .8, .7, .8), ("fire", BK + .9, None, .9)], focus=(-4.7, -8.1, .6))
sh(1604.0, "garE", "fire", Cam(start=(-.05, .0, .3), push=.25, rise=.12), boy((-5.02, -7.0), 16, "stand-calm", look=(-4.7, -8.1, .7)), things=FB(104, 1) + GF(.75, 2.8), lv=dict(fire=fire(.75, 3), sky=(.44, .35, .42), sun=(.25, .15, .10)), snd=[("fire", 0, None, .6)], over=[soot(60, 5, .7, .14)])
sh(1608.0, "garE", "rev", Cam(start=(.05, 0, .5), push=.25, aim=(0, .35)), boy((-1.05, -7.25), -60, [(0, "phone-read"), (3.0, "stand-look-down")], look=[(0, (-1.35, -7.45, 1.05)), (3.2, (-4.7, -8.1, .3))], hold={"hand_r": ("phone", "phone")}), lv=dict(sky=(.52, .42, .48), sun=(.4, .25, .17)), snd=[("beep", .8, None, .2), ("fire", 0, None, .15)])
sh(1612.6, "garE", "above", Cam(push=0, zoom=(.90, .84), aim=(.5, .1)), boy((-3.3, -7.2), -57, "stand-calm", look=(-4.7, -8.1, .3)), things=FB(104, 0) + FL((-4.70, -8.10, .34), .45, 2.0, 3, .2, face=-28), lv=dict(fire=fire(.4, 3), sky=DAWN, sun=(.6, .4, .3)), snd=[("wind", 0, None, .3)], focus=9.0, aperture=.25, over=[soot(22, 9, .4, .08)])
sh(1617.7, "garE", "table", Cam(start=(0, -.1, .2), push=-.25, aim=(0, -.1)), boy((-1.3, -7.7), 0, [(0, "stand-calm"), (1.2, "walk-relaxed", (-3.5, -10.2))], look=[(0, (-1.2, -9, .9)), (2, (-3.4, -13, 1.2))]), lv=dict(sun=(.9, .6, .45)), snd=[("steps_gravel", 1.2, 3.6, .4)], focus="boy")
TE = CUT.duration + .4
sh(0, "celD", "corner", Cam(start=(0, 0, .2), push=.12, zoom=(.80, .60), aim=(.05, -.10)), (), at=TE, things=[RCH(), ROCK(lambda t: 5.0 * math.exp(-t * .9) * math.sin(t * 3.4))], lv=dict(bulb=0, day=1.5, cold=(1.5, 1.5, 1.4), stair=1.4, hand=0), lamps=[FILL((1.9, .9, 2.1), 34, (.92, .92, .88))], expose=1.7, snd=[("chair", .1, .5, .35), ("chair", 1.1, .5, .22), ("drips", 0, None, .4)], focus=(3.0, 2.5, .6))     # the cellar the morning after: the chair of the dark corner comes to rest
sh(0, "garE", "above", Cam(push=0, zoom=(.94, .88)), (), at=TE + 3.7, lv=dict(sky=(lambda t: tuple(k * (1 - .72 * ease(t / 7)) for k in DAWN)), sun=lambda t: tuple(k * (1 - .8 * ease(t / 7)) for k in (.6, .4, .3)), fire=fire(.10, 3)), focus=9.0, aperture=.5, snd=[("wind", 0, None, .4), ("fire", 0, 6, .12)], over=[end(1.2, "هل كنت ستفتح الصندوق؟ اكتبوا رأيكم"), soot(16, 4, .35, .06)])

shots.sort(key=lambda q: q.t)
FILM = dict(id="k05", audio="data/film3d/films/k05/voice.wav", clean="data/film3d/voice/book.wav", cut=CUT, duration=CUT.duration + TAIL, shots=shots, over=[brand(until=CUT.duration + .4)], sound=[])
# the cover: the open chest from the side, a warm light out of it on the one who looks in
FILM["cover"] = Shot(0, "cellar_chest", "side", cam=Cam(start=(0, 0, 0), hand=0, zoom=(.84, .84), aim=(.33, -.22)), actors=[opener("crouch-idle", p=(-2.62, 1.92), look=(-3.05, 2.35, .62))], things=chest(104, 2), levels={**PL["cel"][1], "bulb": .55, "hand": .4, "cold": 1.6}, aperture=.5, focus="me", lamps=[dict(kind="POINT", loc=(-3.08, 2.44, .66), col=(1.0, .72, .38), energy=20, size=.35, group="shot")], **PL["cel"][2])
