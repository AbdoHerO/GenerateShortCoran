"""k07 « استأجرت قاتلي » (recording horror_hitman, fiction told by its « hero »). Times = seconds of the recording. The hired man is only seen from far, from behind, in the dark or behind glass; no weapon is ever in the picture, nobody is hit in the picture: the shots are heard, a flash on a wall, a hole in plaster."""
import importlib

from kit_k01 import fade_black, veil, watchcam
from pictures import *
from PIL import ImageFilter
from props_k07 import account, around, board, citymap, darkpage, dossier, dots, fixed, forsale, glasses, hole, orders, page, score, slip, split, target
from props_k08 import dust
from script import *
from texts import *
from voice import Cut

HOOK = [(1375.36, 1387.84), .45, (196.62, 203.56), 4.6]
P1 = [(41.62, 62.52), .12, (64.78, 117.48), .35, (145.3, 209.6), .30, (239.8, 274.05), 1.5, (285.62, 292.04), .15, (303.65, 313.46), .15, (318.66, 346.61), .10, (355.5, 366.5), .5, (374.46, 384.65), 1.0]
P2 = [(386.53, 391.58), .25, (425.8, 446.34), .3, (462.82, 482.9), .35, (515.9, 535.12), .35, (582.72, 609.06), .4, (623.3, 640.87), .2, (650.72, 665), .2, (672.74, 722.95), .5, (732.35, 741.88), .25, (757.38, 776.18), .25, (804.64, 814.36), .3, (852.48, 864), .35, (889.81, 892.7), 1.0]
P3 = [(905.88, 946.55), .3, (961.98, 998.26), .25, (1003.1, 1014.16), .25, (1024.02, 1031.5), .2, (1033.8, 1056.48), .15, (1059.56, 1085.73), .3, (1153.34, 1201.7), .2, (1201.76, 1220.3), .3, (1228.12, 1268.2), .2, (1269.05, 1274.75), .35, (1286.0, 1312.8), .3, (1343.69, 1421.64), .15, (1440.4, 1446.16), .35, (1457.78, 1542.08), .3, (1550.82, 1553.24), 1.0]
P4 = [(1668.33, 1675.12), .25, (1700.5, 1712.76), .15, (1714.35, 1740.15), .15, (1741.58, 1771.72), .15, (1778.1, 1782.06), .3, (1787.8, 1806.6), .3, (1817.6, 1824.55), .2, (1846.6, 1856.28), .25, (1862.88, 1897.76), .3, (1907.39, 1922.44), .2, (1934.5, 1955.5), .15, (1964.72, 1991.52), .2, (1993.7, 1999.1), .7, (2108.72, 2146.7), .6, (2186.08, 2196.81), .12, (2198.75, 2201.5), .3, (2235.39, 2262.05), 1.0]
P5 = [(2374.8, 2388.84), .3, (2400.1, 2412.8), .4, (2454.2, 2464.49), .4, (2480.0, 2495.11), .3, (2504.5, 2508.4), 1.0, (2516.08, 2518.2), .7, (2525.42, 2534.5), .3, (2541.35, 2547.06), .2, (2556.62, 2568.5), .4, (2592.08, 2606.44), .3, (2614.8, 2628.7), .3, (2632.01, 2638.82), 2.6, (2647.78, 2669.64), .2, (2677.64, 2684.85), .4, (2696.22, 2729.95), .3, (2737.66, 2745.75), .4, (2838.8, 2842.4), .2, (2855.6, 2860.56), .2, (2880.92, 2901.68), .2, (2908.35, 2951.8), .3,
      (2974.4, 2984.34), .6, (2992.74, 3010), .6, (3026.6, 3032), .4, (3072.8, 3098.8), .4, (3129.36, 3149.32), .4, (3162.88, 3178.75), .8, (3193.5, 3205.1), 3.2]
CUT = Cut(HOOK + P1 + P2 + P3 + P4 + P5, lead=1.2)


def S(x):
    """Second of the recording -> of the story (the last use); a second just before a piece = the beginning of the piece."""
    if not any(a <= x <= b for a, b, _ in CUT.map):
        x = min((a for a, b, _ in CUT.map if a > x), key=lambda a: a - x)
    return CUT.at(x, -1)


H = lambda x: CUT.at(x, 0)   # noqa: E731  (its place in the hook)


# ------------------------------------------------------------------ people
def who(name, **d):
    def f(at, face=0, do="idle-subtle", look=None, **k):
        return Actor(name, at=at, face=face, do=do, look=look, **{**d, **k})
    return f


NAVY = {"jacket": (1.7, 1.8, 2.2), "trousers": (1.3, 1.3, 1.3)}
me, him = who("man_jacket", id="me", tint=NAVY), who("man_suit", id="him", tint={"tie": (2.2, .5, .4)})
hood = who("man_hoodie_up", id="me")
boss, friend, clerk, host = who("man_suit2", id="boss"), who("man_shirt2", id="friend"), who("man_shirt4", id="clerk"), who("man_jacket3", id="host")
hostess, maid, farmer, child = who("woman_scarf", id="hostess"), who("woman_scarf2", id="maid", tint={"scarf": (.30, .42, .62), "scarf hem": (.30, .42, .62)}), who("man_jacket2", id="farmer"), who("girl", id="child")
teen1, teen2, cook1, cook2, cook3 = who("man_teen", id="t1", scale=.93), who("man_teen2", id="t2", scale=.92), who("man_shirt3", id="c1"), who("man_shirt", id="c2"), who("man_shirt4", id="c3")
cop, lady = who("man_police", id="cop"), who("woman_scarf3", id="lady")
N = lambda *a: [(k, 0, None, g) for k, g in a]   # noqa: E731

# ------------------------------------------------------------------ the light of the places
nsky, SIGN = (.012, .020, .045), flicker(1.0, .10, 1.7, 5)
PL = {
    "cafe": ("cafe_window", dict(bulbs=.6, sky=.85, day=.85), dict(fog=.15), N(("room", .6), ("crowd", .25), ("city", .35))),
    "cafeE": ("cafe_window", dict(bulbs=1.1, sky=(.42, .24, .20), day=(.30, .16, .12), win=(.5, .3, .22)), dict(fog=.2, expose=1.15), N(("room", .6), ("crowd", .2), ("city", .4))),
    "cafeN": ("cafe_window", dict(bulbs=1.2, sky=(.05, .07, .13), day=.05), dict(fog=.2, expose=1.2), N(("room", .6), ("city", .35), ("rain", .22))),
    "up": ("cafe_upstairs", dict(sky=(.34, .27, .33), sun=(.40, .20, .12), bulbs=.9), dict(haze=.010, haze_col=(.27, .20, .23)), N(("room", .5), ("crowd", .3))),
    "upD": ("cafe_upstairs", dict(sky=.60, sun=.16, bulbs=.6), dict(haze=.005, haze_col=(.58, .53, .47)), N(("room", .5), ("crowd", .3))),
    "off": ("office_grey", dict(panels=1, day=.55, screen=1, tube=0, blind=0, rlamp=0), dict(haze=.004, haze_col=(.20, .22, .24)), N(("hum", .45), ("room", .5), ("typing", .12))),
    "reg": ("office_grey", dict(panels=0, day=.3, screen=0, tube=.65, blind=1, rlamp=.7), dict(fog=.35), N(("hum", .3), ("room", .5), ("tick", .2))),
    "scr": ("office_grey", dict(panels=.05, day=.03, screen=0, tube=0, blind=0, rlamp=0), dict(aperture=.4, focus=1.17), N(("room", .4), ("servers", .22))),
    "home": ("kitchen_mail", dict(lamp=.62, moon=1.1, hall=.5, fill=.45), dict(fog=.3), N(("room", .55), ("night", .25))),
    "homeD": ("kitchen_mail", dict(lamp=.0, moon=1.8, hall=.35, fill=.14), dict(fog=.3, expose=1.5), N(("room", .45), ("night", .35))),
    "st": ("home_street", dict(sodium=1, window=1, win=1, porch=1, moon=1, city=1, day=0), dict(haze=.010, haze_col=(.012, .016, .030)), N(("night", .5), ("city", .25))),
    "stE": ("home_street", dict(sodium=1, window=1, win=1, porch=1, moon=1.2, city=1, day=.22), dict(haze=.007, haze_col=(.035, .045, .070)), N(("birds", .16), ("city", .35))),
    "stD": ("home_street", dict(sodium=0, window=.2, win=.1, porch=0, moon=0, city=0, day=1), dict(haze=.004, haze_col=(.30, .33, .36)), N(("birds", .3), ("city", .4))),
    "lot": ("hotel_lot", dict(neon=SIGN, neon2=1, sodium=1, lobby=.42, win=.8, room=.15, moon=1, city=1), dict(haze=.007, haze_col=(.020, .016, .030)), N(("city", .4), ("night", .3), ("hum", .12))),
    "lob": ("hotel_lobby", dict(ceil=.55, lamp=1, rack=1, neon=1, win=1, day=.0, moon=1), dict(fog=.3), N(("room", .5), ("tick", .25))),
    "lob2": ("hotel_lobby", dict(ceil=(.40, .55, .70), lamp=.6, rack=(.6, .9, 1.1), neon=.3, win=1, day=.0, moon=1.6), dict(fog=.3), N(("room", .5), ("hum", .25))),
    "taco": ("taco_lot", dict(bulbs=1, inside=1, neon=SIGN, neon2=1, sodium=.8, win=1, moon=1, city=1), dict(haze=.009, haze_col=(.016, .014, .022)), N(("night", .5), ("city", .2), ("hum", .15))),
    "kit": ("kitchen_run", dict(tubes=1, hood=1, red=1, night=1, **{"pass": 1}), dict(haze=.03, haze_col=(.10, .085, .07)), N(("fire", .35), ("room", .5), ("crowd", .3))),
    "al": ("alley_night", dict(inside=.7, wall=1, lampend=1, moon=1.2, cars=0), dict(fog=.5, expose=1.15), N(("city", .4), ("drips", .3))),
    "x": ("red_crossing", dict(red=1, amber=0, green=0, sodium=1, shop=1, win=1, neon=1, cars=.6, moon=1, city=1), dict(haze=.007, haze_col=(.030, .014, .018)), N(("city", .6), ("car", .25))),
    "xG": ("red_crossing", dict(red=0, amber=0, green=1, sodium=1, shop=1, win=1, neon=1, cars=.6, moon=1, city=1), dict(haze=.007, haze_col=(.012, .026, .022)), N(("city", .6), ("car", .4))),
    "xE": ("red_crossing", dict(red=1, amber=0, green=0, sodium=.8, shop=.4, win=.6, neon=.5, cars=.0, moon=2.2, city=1), dict(haze=.009, haze_col=(.030, .036, .055), expose=1.15), N(("city", .4), ("wind", .25))),
    "bkD": ("bank_edge", dict(bank=.10, atm=.7, sodium=0, porch=0, win=.15, city=0, fire=0, moon=0, sky=(.62, .70, .86), sun=(1.0, .80, .60), night=0), dict(haze=.0015, haze_col=(.30, .26, .24), expose=.80), N(("birds", .3), ("wind", .3), ("city", .2))),
    "bkE": ("bank_edge", dict(bank=.9, atm=1, sodium=.6, porch=.8, win=.7, city=.7, fire=0, moon=.4, sky=(.34, .28, .36), sun=(.30, .15, .10), night=.4), dict(haze=.006, haze_col=(.10, .075, .09)), N(("insects", .3), ("wind", .3), ("city", .2))),
    "bkN": ("bank_edge", dict(bank=1, atm=1, sodium=1, porch=.5, win=1, city=1, fire=0, moon=1, sky=0, sun=0, night=1), dict(haze=.010, haze_col=(.010, .015, .028)), N(("insects", .35), ("night", .4), ("forest", .3))),
    "fo": ("forest_fog", dict(sky=(.06, .10, .19), sun=0, moon=.9), dict(haze=.032, haze_col=(.020, .032, .056), expose=1.75, bounce=.42), N(("forest", .4), ("night", .4))),
    "room": ("hotel_room", dict(ceil=.18, lamp=1, table=.8, neon=flicker(.9, .3, 2.2), street=1, corridor=0), dict(fog=.35), N(("room", .55), ("city", .3))),
    "roomB": ("hotel_room", dict(ceil=.0, lamp=.50, table=.45, neon=flicker(1.0, .3, 2.2), street=2.0, corridor=0), dict(fog=.35, expose=1.3), N(("room", .5), ("city", .3), ("dread", .25))),
    "roomD": ("hotel_room", dict(ceil=.15, lamp=.15, table=.1, neon=0, street=(2.6, 2.4, 2.1), corridor=0), dict(fog=.45), N(("room", .55), ("birds", .2), ("city", .35))),
    "cor": ("corridor_hotel", dict(lamps=1, bad=failing(.7, 3), moon=1, room=0), dict(fog=.3), N(("room", .5), ("hum", .3))),
    "car": ("car_cabin", dict(day=(.010, .015, .03), sun=0, dash=1, moon=.7, **{"pass": lambda t: 1.1 * max(0, math.sin(t * 1.9 + 1)) ** 7}), dict(expose=1.25), N(("car", .75))),
    "park": ("car_cabin", dict(day=(.050, .066, .115), sun=0, dash=.42, moon=1.2, **{"pass": .10}), dict(expose=1.4), N(("room", .5), ("night", .4))),
    "tab": ("table_top", dict(lamp=1, cold=.6), {}, N(("room", .55))),
    "tabD": ("table_top", dict(lamp=.30, cold=1.1), dict(expose=1.15), N(("room", .4), ("dread", .3))),
    "rk": ("red_rocks", dict(sky=(.066, .078, .135), sun=0, moon=1.7, city=1, lamps=0), dict(haze=.0010, haze_col=(.034, .040, .075), expose=1.12), N(("wind", .55), ("insects", .2))),
    "rkE": ("red_rocks", dict(sky=(.42, .32, .36), sun=(.35, .18, .12), moon=.3, city=.8, lamps=0), dict(haze=.0012, haze_col=(.20, .13, .13)), N(("wind", .55), ("birds", .12))),
    "pk": ("park_fog", dict(lamp=1, moon=1), dict(haze=.030, haze_col=(.020, .026, .040)), N(("night", .5), ("wind", .35))),
}
shots = []


LONG = ("wind", "night", "fire", "car", "rain", "room", "crowd", "dread", "hum", "tension", "sea", "insects", "city", "train", "tv", "drips", "servers", "forest", "horse")   # sounds that go on: sound.py wants their end, this film writes their length


def sh(x, place, view, cam=None, act=(), snd=(), at=None, lv=None, bed=True, **k):
    """One shot: x = second of the recording where it begins (at = second of the film instead)."""
    s, L, d, b = PL[place]; d = {"aperture": .7, **d, **k}; act = list(act) if isinstance(act, (list, tuple)) else [act]
    if act and "focus" not in d:
        d["focus"] = act[0].id
    d["lamps"] = [(lambda l: (lambda t: {a: val(b, t) for a, b in (l(t) if callable(l) else l).items()}))(l) for l in d.get("lamps", ())]
    shots.append(Shot((S(x) - .2) if at is None else at, s, view, cam=cam or Cam(push=.3), actors=act, levels={**L, **(lv or {})}, sound=(list(b) if bed else []) + [(c[0], c[1], c[1] + c[2], *c[3:]) if c[0] in LONG and len(c) > 2 and c[2] is not None else c for c in snd], **d))


# ------------------------------------------------------------------ things and small helpers
flat = lambda n, x, y, z, rz, pic=None, **k: Thing(n, at=(x, y, z), rz=rz, tilt=(-90, 0), **({"pics": {"face": pic}} if pic else {}), **k)   # noqa: E731
PAINT = "paint8f979b"                                             # the part of k04_car that has the colour
DULL = {"chrome2": (.16, .16, .17), "plate": (.35, .35, .35)}
RUST, SAND, PALE = (.36, .13, .065), (.17, .17, .16), (.72, .70, .64)   # his car (his friend's old one), a car between, the woman's car
CAR = lambda at, rz=0, head=0, tail=0, tint=None, **k: Thing("k04_car", at=at, rz=rz, emit={"head": head, "tail": tail}, r=2.4, tint={**DULL, **(tint or {})}, **{"blob": ((0, 1.15, -.03, 1.35), (0, -1.15, -.03, 1.35)), **k})   # noqa: E731
TRUCK = lambda at, rz=0, head=0, tail=0, **k: Thing("k07_truck", at=at, rz=rz, emit={"head": head, "tail": tail}, r=3.0, tint={**DULL, "paint0d0e10": (2.4, 2.4, 2.6)}, **{"id": "truck", "blob": ((0, 1.6, -.03, 1.55), (0, 0, -.03, 1.5), (0, -1.6, -.03, 1.55)), **k})   # noqa: E731
go = lambda t0, t1, a, b: (lambda t: tuple(p + (q - p) * ease((t - t0) / (t1 - t0)) for p, q in zip(a, b)))   # noqa: E731  from a to b between two seconds
turn = lambda t0, t1, a, b: (lambda t: a + (b - a) * ease((t - t0) / (t1 - t0)))   # noqa: E731
CUP = lambda x, y, z=.755, n="paper_cup": Thing(n, at=(x, y, z), id=f"cup{x}{y}")   # noqa: E731
pc = lambda at, rz, pic, e=6.0, **k: Thing("notebook", at=at, rz=rz, pics={"face": pic}, emit={"face": e}, **k)   # noqa: E731
glow = lambda loc, col=(.62, .78, 1.0), e=2.6, size=.12, g="pcl": dict(kind="POINT", loc=loc, col=col, energy=e, size=size, group=g)   # noqa: E731
BLANK = fixed("grey", lambda: Image.new("RGB", (8, 8), (150, 166, 186)))
CARD = lambda pic, at, s, rz=0, tilt=(0, 0), **k: Thing("k07_card", at=at, rz=rz, tilt=tilt, s_=s, pics={"face": pic}, casts=False, soft=0.0, **k)   # noqa: E731
POST = lambda n: page(n, ["…"], t0=99, rate=0)   # noqa: E731


def scr(x, pic, cam=None, emit=5.0, snd=(), **k):
    """The screen of a computer in the dark fills the picture."""
    cam = cam or Cam(push=.05); cam.zoom = ((.84, .80) if k.get("over") else (.72, .68)) if cam.zoom == (1.0, 1.0) else cam.zoom; cam.aim = (0, 0 if k.get("over") else -.042) if cam.aim == (0, 0) else cam.aim
    sh(x, "scr", "dots", cam, snd=snd, pics=[Pic(pic, "main", emit=emit)] + list(k.pop("pics", [])), **k)


def cafe(x, place, view, pic=None, do="sit-desk-type", cam=None, snd=(), look=None, more=(), things=(), man=True, **k):
    """He sits in a café with his computer."""
    up = place.startswith("up"); at, tb = ((.10, 1.42), (.62, 1.42, .752)) if up else ((.10, 1.55), (.66, 1.55, .757)); T = [] if up else [Thing("dining_chair", at=(.08, 1.55, 0), rz=90, id="ch1"), Thing("dining_chair", at=(1.42, 1.55, 0), rz=-90, id="ch2")]
    sh(x, place, view, cam, ([me(at, 90, do, look=look)] if man else []) + list(more), snd, things=T + [pc(tb, -90, pic or POST("…"), 4.0, id="pc"), CUP(tb[0] + .10, tb[1] - .32, tb[2])] + list(things), lamps=[glow((tb[0] - .12, tb[1], tb[2] + .22), e=1.1)], **{**({} if man else dict(focus=(*tb[:2], tb[2] + .1))), **k})


def home(x, view, pic=BLANK, do="sit-desk-type", cam=None, snd=(), look=(.05, .4, .9), things=(), act=None, place="home", lit=1.0, **k):
    """At home in the evening: the computer on the kitchen table."""
    sh(x, place, view, cam, act if act is not None else me((.05, .93), 0, do, look=look), snd, things=[Thing("dining_chair", at=(.05, .95, 0), rz=0)] + ([pc((.05, .36, .753), 180, pic, 5.0, id="pc")] if pic else []) + list(things), lamps=[glow((.05, .52, .98), e=.75 * lit)] if pic else [], **k)


DRV, PAS, SC = (-.36, .26), (.36, .02), -.06


def ride(x, view="front", act=None, cam=None, snd=(), speed=11.0, e=2.4, kind="town", place="car", things=(), **k):
    """Inside the car by night; speed 0 = it stands."""
    act = [me(DRV, 180, "driving", lift=SC)] if act is None else act
    sh(x, place, view, cam or Cam(push=.10, truck=.05, hand=.7), act, snd, things=[around(view, speed, e, kind=kind, start=(x * 7.0) % 500)] + list(things), **{**dict(focus=(act[0].id if act and view != "back" else 2.6)), **k})


SQ = .0775


def chess(x, view="low", white=None, red=None, more=(), cam=None, snd=(), rz=0, place="tabD", lamp=None, **k):
    """The game on the table: white = he, red = the hunter. white / red = place on the board in squares from its middle, or a function of the time -> (x, y, lean)."""
    def P(n, q, i=0):
        f = q if callable(q) else (lambda t: (*q, 0.0)); a = math.radians(rz)
        def xy(t):                                                 # noqa: E306
            u, v = f(t)[0] * SQ, f(t)[1] * SQ; return u * math.cos(a) - v * math.sin(a), .04 + u * math.sin(a) + v * math.cos(a)
        return Thing(n, at=lambda t: (*xy(t), .004 + .024 * math.sin(math.radians(min(abs(f(t)[2]), 90)))), tilt=lambda t: (0, f(t)[2]), rz=rz, s_=1.25, id=f"{n}{i}")
    T = ([P("k07_pawn_white", white)] if white else []) + ([P("k07_pawn_red", red)] if red else []) + [P("k07_pawn_red", q, i + 1) for i, q in enumerate(more)]
    sh(x, place, view, cam or Cam(push=.08), (), snd, things=T, pics=[Pic(board(), at=(0, .04, .002), size=(.62, .62), tilt=(-90, 0), rz=rz)], lv=lamp or {}, **{**dict(focus=(0, .04, .05), aperture=.8), **k})


def tabl(x, things, view="top", cam=None, snd=(), place="tab", act=(), **k):
    sh(x, place, view, cam or Cam(push=.06), act, snd, things=things, **{**dict(focus=(0, .03, .01), aperture=.8), **k})


def flash(*T, v=1.0):
    """Short flashes of light far away (heard shots)."""
    return lambda t: v * max([math.exp(-(t - a) / .045) if t >= a else 0.0 for a in T])


BEACON = lambda loc, e=900: [dict(kind="POINT", loc=loc, col=(1.0, .10, .08), energy=lambda t: e * max(0, math.sin(t * 7.0)) ** 3, size=.4, group="copr"), dict(kind="POINT", loc=(loc[0] + .8, loc[1], loc[2]), col=(.12, .25, 1.0), energy=lambda t: e * max(0, math.sin(t * 7.0 + 3.14)) ** 3, size=.4, group="copb")]   # noqa: E731  the lamps of the police
EMBER = lambda at, rz=0, s=.03: Pic(fixed("ember", lambda: Image.new("RGB", (8, 8), (255, 96, 40))), at=at, rz=rz, size=(s, s), emit=lambda t: 6 + 10 * max(0, math.sin(t * .9)) ** 6)   # noqa: E731  the end of his cigarette
# ================================================================== the hook: the red light
OUT = lambda k: Pic(fixed(f"sky{k}", lambda: Image.new("RGB", (8, 8), {"d": (212, 220, 228), "e": (150, 104, 92), "n": (30, 44, 84)}[k])), at=(0, 0, 0))   # noqa: E731
MINE = lambda at=(-3.5, -2.9, 0), head=0, tail=1.4: CAR(at, 180, head, tail, id="mine", tint={PAINT: RUST})   # noqa: E731
MID = lambda head=.8: CAR((0, -3.1, 0), 180, head, 1.2, id="mid", tint={PAINT: SAND})   # noqa: E731
ROLL = lambda a, b, v=26.0: (lambda t: (3.5, -3.6 - v * (1 - ease((t - a) / (b - a))), 0))   # noqa: E731  the black pickup rolls up in the third lane
CROSS = lambda head=.8, at=(3.5, -3.6, 0): [MINE(), MID(head), TRUCK(at, 180, head, 1.0)]   # noqa: E731
sh(0, "x", "signal", Cam(start=(.0, .0, .2), push=.5, hand=.2), at=0.0, things=[MINE(), MID()], snd=[("horn", 1.3, None, .35), ("dread", 0, None, .6), ("low_hit", .7, None, .5)], focus=9.0, lv=dict(red=keys((0, 0), (.7, 0), (.78, 1.25))))
sh(0, "x", "front", Cam(start=(.10, .05, .35), push=.45, hand=.35), at=H(1378.35) - .2, things=CROSS(at=ROLL(-.6, 3.0, 22)), snd=[("car", 0, 2.8, .7), ("brakes", 2.2, .8, .4), ("dread", 0, None, .7), ("low_hit", 3.0, None, .5)], focus=8.5)
sh(0, "park", "front", Cam(start=(.17, .0, -.14), push=.12, hand=.6, aim=(.07, 0), zoom=(.80, .74)), [me(DRV, 180, [(0, "driving")], lift=SC, look=[(0, (.9, .3, 1.0)), (1.2, (.1, 1.2, 1.0)), (3.0, (.9, .2, 1.0))], lean=14)], at=H(1382.9) - .2, things=[around("front", 0, 3.0, seed=7)], lv={"pass": (1.7, .06, .05), "dash": (1.1, .30, .25)}, snd=[("heartbeat", 0, 5, .9), ("breath", .4, 3.6, .6), ("silence", .2, 1.0, .5)], focus="me")
chess(0, "low", white=(-1.5, -.5), red=lambda t: (3.5 - 2.0 * ease((t - 4.0) / .7), .5, 0), cam=Cam(start=(.03, -.01, .05), push=.10), at=H(196.62) - .15, lamp=dict(lamp=keys((0, .08), (1.6, .55))), snd=[("silence", 0, .8, .8), ("knock", 4.55, .35, .8), ("low_hit", 4.7, None, .8)])
TI = H(203.5)
sh(0, "x", "over", Cam(start=(.0, .0, .0), push=.7, hand=.06), at=TI + .15, things=[MINE((-3.5, -11.0, 0), .5)], focus=9.0, lv=dict(sodium=.45, shop=.35, win=.5, neon=.4, red=.8), snd=[("dread", 0, None, .8), ("riser", 2.2, 2.4, .5)], join="dip.5", expose=.8)

# ================================================================== the first post
D0 = S(41.62)
IF_KILLED = page("الرسالة الأولى", ["إذا قُتلت، فأريد أن", "يعلم شخص ما بذلك."], t0=.5, rate=13, who="مجهول")
cafe(41.4, "cafe", "wide", IF_KILLED, cam=Cam(push=.5, truck=.12), snd=[("typing", .4, 5, .4), ("bell_shop", 1.2, None, .25)], join="dip.6")
scr(46.3, IF_KILLED, cam=Cam(start=(0, 0, .02), push=.07), snd=[("typing", .2, 3.4, .7)])
cafe(51.4, "cafe", "window", do=[(0, "sit-calm")], look=[(0, (.66, 1.5, .9)), (.9, (2.0, 4.0, 1.3)), (3.4, (.66, 1.5, .9))], cam=Cam(start=(.02, 0, .10), push=.22), snd=[("rain", 0, None, .25)], more=[him((3.0, 5.4), -90, [(0, "walk-formal", (-2.6, 5.5))])])
cafe(56.3, "cafe", "table", do=[(0, "sit-desk-type")], look=[(0, (.66, 1.5, .9)), (2.4, (1.6, -.6, 1.2))], cam=Cam(start=(.05, .02, .55), push=.30), snd=[("typing", .1, 2.2, .5), ("cloth", 2.6, None, .3)])
chess(64.75, "top", white=lambda t: (-1.5 + ease((t - 3.6) / .7), -1.5, 0), red=lambda t: (-1.5, 2.5 - 1.0 * ease((t - 4.9) / .6), 0), cam=Cam(start=(0, -.02, .02), push=.10), place="tab", lamp=dict(lamp=.8, cold=.8), snd=[("knock", 4.1, .3, .6), ("knock", 5.4, .3, .8), ("dread", 3.0, None, .4)])
SEAT, OCH = (0, -.52), Thing("office_chair", at=(0, -.50, 0), rz=180)


def office(x, view, do="sit-desk-type", cam=None, pic=None, look=(0, .3, 1.05), more=(), things=(), snd=(), at_=SEAT, face=180, **k):
    sh(x, "off", view, cam, [me(at_, face, do, look=look, lift=.02 if at_ == SEAT else 0)] + list(more), snd, things=[OCH] + list(things), pics=[Pic(pic or orders(), "main", emit=3.0)] + list(k.pop("pics", [])), **k)


office(71.25, "wide", cam=Cam(start=(0, 0, -.1), push=.8), snd=[("tick", 0, None, .4), ("phone", 2.6, 1.6, .2)], more=[boss((2.9, 3.1), -120, [(0, "walk-formal", (-1.0, .92))])])
sh(77.4, "scr", "dots", Cam(start=(.0, .0, .02), push=.12, truck=.02, zoom=(.72, .60), aim=(0, -.045)), snd=[("tick", 0, None, .6), ("hum", 0, None, .4)], pics=[Pic(dots(), "main", emit=5.0)])
office(82.0, "desk", [(0, "sit-calm")], cam=Cam(start=(.02, .0, -.05), push=.14), look=[(0, (0, .3, 1.05)), (2.2, (-1.4, 1.2, .9)), (4.4, (0, .3, .9))], snd=[("breath", 1.4, 2.2, .5), ("tick", 0, None, .4)])
office(88.0, "over", cam=Cam(start=(-.03, 0, 0), push=.22, truck=.10), snd=[("typing", .2, 6, .5), ("tick", 0, None, .5)])
office(94.9, "aisle", [(0, "sitting-writing")], cam=Cam(start=(-.05, .0, .5), push=.35), snd=[("paper", .6, .8, .4), ("paper", 3.4, .8, .4), ("steps", 1.0, 4.0, .4)], more=[boss((-3.9, -1.95), 90, [(0, "walk-formal", (.5, -2.05))])], look=(0, -.1, .8))
office(101.7, "wide", [(0, "sit-calm")], cam=Cam(push=.12, zoom=(.78, .70), aim=(.35, .10)), snd=[("switch", 1.2, None, .5), ("switch", 2.7, None, .5), ("power_down", 2.8, 1.4, .3)], lv=dict(panels=lambda t: 1.0 if t < 1.2 else .55 if t < 2.7 else .20, day=keys((0, .5), (3, .10))), expose=1.25)
home(107.0, "wide", None, "sit-calm", cam=Cam(push=.35, truck=.10), snd=[("tick", 0, None, .6), ("drips", 0, None, .3)], look=(.05, .2, .75), things=[CUP(.22, .40, .753, "cup")], lv=dict(lamp=.7))
home(112.8, "table", None, [(0, "sit-calm")], cam=Cam(start=(.10, .02, .50), push=.22), snd=[("breath", .6, 1.6, .4)], look=[(0, (.05, .2, .75)), (1.5, (-.9, -2.2, 1.7))], things=[CUP(.22, .40, .753, "cup")], lv=dict(lamp=.36))

# ---- at home: the idea
home(145.25, "table", cam=Cam(start=(-.05, .0, .1), push=.30, truck=-.06), snd=[("typing", .4, 3.4, .5)])


def dream(kind):
    """Small photographs of the plain ideas: a beach, a new town, a new car."""
    def mk():
        W, H_ = 900, 600; y, x = np.mgrid[0:H_, 0:W]; k = y / H_
        if kind == "sea":
            a = np.where((k < .52)[..., None], np.array([120, 182, 214]) + (k * 130)[..., None], np.array([34, 122, 142]) + (k * 40)[..., None]); a = np.where((y > 430 + 40 * np.sin(x / 260))[..., None], np.array([226, 200, 152]), a); im = Image.fromarray(np.clip(a, 0, 255).astype("u1")); d = ImageDraw.Draw(im); d.ellipse((640, 70, 740, 170), fill=(255, 244, 206)); d.line((220, 520, 262, 210), fill=(98, 70, 48), width=20); [d.polygon([(262, 212), (262 + 170 * math.cos(q), 212 + 100 * math.sin(q) + 26), (262 + 90 * math.cos(q) - 6, 212 + 60 * math.sin(q) - 18)], fill=(40, 104, 62)) for q in np.linspace(-3.0, .9, 9)]; d.polygon([(600, 500), (800, 470), (820, 492), (624, 524)], fill=(206, 74, 58))
        elif kind == "town":
            a = np.array([236, 170, 120]) * (1 - .45 * k)[..., None] + np.array([70, 60, 120]) * (k * .5)[..., None]; im = Image.fromarray(np.clip(a, 0, 255).astype("u1")); d = ImageDraw.Draw(im); r = np.random.default_rng(4); [(d.rectangle((q, 560 - h, q + w, 600), fill=c), [d.rectangle((q + 9 + 18 * i, 570 - h + 24 * j, q + 17 + 18 * i, 582 - h + 24 * j), fill=(255, 224, 150)) for i in range(w // 18) for j in range(h // 24) if r.random() < .4]) for q, w, h, c in ((r.integers(0, 840), int(r.integers(60, 120)), int(r.integers(150, 430)), tuple(int(v) for v in r.integers(38, 84, 3))) for _ in range(16))]
        else:
            a = np.array([196, 202, 208]) * (1 - .3 * k)[..., None]; a = np.where((y > 420)[..., None], np.array([92, 94, 100]), a); im = Image.fromarray(np.clip(a, 0, 255).astype("u1")); d = ImageDraw.Draw(im); d.polygon([(120, 430), (140, 350), (270, 330), (360, 240), (590, 240), (690, 330), (800, 352), (806, 430)], fill=(178, 40, 34)); d.polygon([(300, 330), (376, 258), (470, 258), (470, 330)], fill=(206, 224, 236)); d.polygon([(486, 330), (486, 258), (580, 258), (650, 330)], fill=(206, 224, 236)); [(d.ellipse((q - 62, 372, q + 62, 496), fill=(24, 24, 26)), d.ellipse((q - 30, 404, q + 30, 464), fill=(186, 190, 194))) for q in (252, 676)]
        c = Image.new("RGB", (W + 60, H_ + 60), (238, 236, 228)); c.paste(im, (30, 30)); return c
    return fixed("dream" + kind, mk)


SWEEP = 99.0
IDEA = lambda k, x, y, rz, t0: Thing("photo", at=lambda t: (x + 1.2 * ease((t - SWEEP - .05 * abs(x)) / .5), y - .9 * (1 - ease((t - t0) / .5)), .003 + .0012 * "sea town car".split().index(k)), rz=lambda t: rz + 60 * ease((t - SWEEP) / .5), tilt=(-90, 0), s_=1.75, pics={"face": dream(k)}, id="id" + k)   # noqa: E731
IDEAS = lambda: [IDEA("sea", -.20, .05, 9, 2.7), IDEA("town", .02, .00, -6, 4.0), IDEA("car", .22, .06, 8, 6.4)]   # noqa: E731
tabl(151.0, IDEAS(), "top", Cam(start=(0, 0, -.02), push=.05), snd=[("paper", 2.7, .4, .6), ("paper", 4.0, .4, .6), ("paper", 6.4, .4, .6)], lv=dict(cold=.4))
tabl(160.2, [Thing("photo", at=(lambda x, y, z: (lambda t: (x + 1.2 * ease((t - 2.2 - .05 * abs(x)) / .5), y, z)))(x, y, z), rz=(lambda a: (lambda t: a + 60 * ease((t - 2.2) / .5)))(a), tilt=(-90, 0), s_=1.75, pics={"face": dream(k)}, id="ix" + k) for k, x, y, z, a in (("sea", -.20, .05, .003, 9), ("town", .02, 0, .0042, -6), ("car", .22, .06, .0054, 8))], "flat", Cam(start=(.02, 0, .06), push=.03), snd=[("whoosh", 2.1, .7, .8), ("paper", 2.2, .8, .9)], lv=dict(cold=.4))
def catalog(size=(1024, 580)):
    """A dark page that rolls: grey figures without faces, grey bars instead of words; a frame stops on one of them."""
    def f(t):
        n = int(t * 12)
        def mk():                                                  # noqa: E306
            W, H = size; im = Image.new("RGB", size, (9, 10, 13)); d = ImageDraw.Draw(im); up = 520 * float(ease(n / 12 / 3.4)); r = np.random.default_rng(8)
            for i in range(12):
                x, y = 60 + (i % 3) * 312, 70 + (i // 3) * 300 - up; c = (62, 66, 76) if i != 7 else (112, 118, 130); d.rounded_rectangle((x, y, x + 270, y + 250), 10, fill=(24, 26, 32)); d.ellipse((x + 100, y + 34, x + 170, y + 120), fill=c); d.pieslice((x + 50, y + 122, x + 220, y + 300), 180, 360, fill=c); d.rectangle((x, y + 190, x + 270, y + 250), fill=(30, 33, 40)); [d.rounded_rectangle((x + 24, y + 204 + q * 20, x + 24 + int(r.integers(80, 220)), y + 212 + q * 20), 4, fill=(74, 78, 88)) for q in (0, 1)]
                if i == 7 and n > 44:
                    d.rounded_rectangle((x - 8, y - 8, x + 278, y + 258), 14, outline=(255, 74, 52), width=5)
            return im
        return f"cat{n}", mk
    return f


home(163.9, "wide", BLANK, act=[me((1.15, -.35), -90, [(0, "walk-relaxed", (-1.0, -.55)), (2.9, "walk-relaxed", (.9, -.30))], look=[(0, None), (5.4, (.05, .3, .9))])], cam=Cam(start=(0, 0, .15), push=.2, truck=-.15, hand=.3), snd=[("steps_wood", .1, 5.6, .5)], focus="me", lv=dict(lamp=.65))
home(171.6, "table", BLANK, cam=Cam(start=(.16, .03, .62), push=.18), snd=[("typing", .2, 2.6, .6), ("dread", 2.0, None, .4)], lv=dict(lamp=keys((0, .8), (3, .35))), lit=1.5)
scr(177.35, darkpage("إن كانت لديك مشكلة…", "استأجر عامل تنظيف", t0=1.4), cam=Cam(start=(0, .0, .0), push=.14), snd=[("glitch", .3, .5, .4), ("low_hit", 3.2, None, .6), ("dread", 0, None, .6)])
home(186.15, "table", BLANK, [(0, "sit-calm")], cam=Cam(start=(-.10, .03, .85), push=.10, hand=.2), look=[(0, (.05, .4, .9)), (2.2, (.9, -1.6, 1.2))], snd=[("breath", .5, 1.4, .4)], lv=dict(lamp=.35), lit=1.7)
scr(189.6, catalog(), cam=Cam(start=(.03, .0, .06), push=.14, truck=.05), snd=[("typing", .1, 4.6, .6), ("tick", 0, None, .4)])
home(196.6, "wide", BLANK, [(0, "sit-calm")], cam=Cam(start=(.10, .02, 1.15), push=.20), look=[(0, (.05, .4, .9)), (1.6, (-1.2, -1.8, 1.5))], snd=[("tick", 0, None, .5), ("silence", 2.7, .5, .7)], lv=dict(lamp=.35), lit=1.4)
CATCH = lambda t: ease((t - 6.4) / .5)   # noqa: E731
chess(203.5, "top", white=lambda t: (-2.5 + sum(ease((t - a) / .35) for a in (.8, 2.0, 3.2)), .5 - (t > 2.0) * ease((t - 2.0) / .35), 82 * ease((t - 4.75) / .30)), red=lambda t: (-3.5 + sum(ease((t - a) / .35) for a in (1.4, 2.6, 3.8)) + .55 * ease((t - 4.5) / .3), .5 - ease((t - 2.6) / .35), 0), cam=Cam(start=(.02, .0, .10), push=.08), snd=[("knock", 1.0, .25, .5), ("knock", 1.6, .25, .6), ("knock", 2.2, .25, .5), ("knock", 2.8, .25, .6), ("knock", 3.4, .25, .5), ("knock", 4.0, .25, .6), ("low_hit", 4.8, None, .9)], place="tabD", lamp=dict(lamp=.6))


def hud(a="أنا", b="هو", t1=1.2):
    """A computer game over the picture: two names, hearts, points."""
    def f(E, t, d):
        n = int(max(t - t1, 0) * 7) * 50
        for i, (s, col, x) in enumerate(((a, (238, 242, 248), 1920 - 96), (b, (255, 84, 62), 96))):
            k = ("k07hud", s); im = _keep(k, lambda: img(s, "key", 58, col, pad=24)); E.text(k, im, x - im.width if i == 0 else x, 56, ease((t - .3) / .4))
            for j in range(3):
                q = ("k07heart", i); h = _keep(q, lambda: _heart(col)); on = not (i == 0 and j == 2 and t > 5.0 and int(t * 6) % 2); E.text((q, j), h, (x - 74 - j * 62) if i == 0 else (x + 18 + j * 62), 158, (1.0 if on else .15) * ease((t - .5 - .12 * j) / .3))
        k = ("k07pts", n); im = _keep(k, lambda: img(f"{n:05d}", "latin", 46, (255, 214, 120), pad=20)); E.text(k, im, (1920 - im.width) / 2, 60, ease((t - .3) / .4))
    return f


_K = {}


def _keep(k, fn):
    if k not in _K:
        _K[k] = fn()
    return _K[k]


def _heart(col):
    M = ("0110110", "1111111", "1111111", "0111110", "0011100", "0001000"); im = Image.new("RGBA", (7 * 7 + 6, 6 * 7 + 6)); d = ImageDraw.Draw(im); [d.rectangle((3 + i * 7, 3 + j * 7, 9 + i * 7, 9 + j * 7), fill=(*col, 255)) for j, r in enumerate(M) for i, c in enumerate(r) if c == "1"]; return im


home(239.8, "wide", BLANK, act=[me((2.5, .55), -90, [(0, "walk-happy", (1.05, .62)), (1.5, "idle-talking")], look=[(1.4, (.05, .4, .9))])], cam=Cam(start=(-.10, .0, .75), push=.18, truck=.10, hand=.3), snd=[("steps_wood", .1, 1.8, .5)], focus="me", lv=dict(lamp=.8))
scr(244.6, citymap("hunt", .6, 6.4), cam=Cam(start=(0, 0, 0), push=.10), snd=[("beep", .4, None, .4), ("beep", 1.6, None, .3), ("beep", 2.8, None, .3), ("beep", 4.0, None, .3)], over=[hud()], emit=4.2)
sh(251.3, "al", "long", Cam(push=.4, hand=.4), [me((.25, 1.2), 0, [(0, "walk-cautious", (.20, -1.6)), (3.0, "look-over-shoulder")], look=[(2.8, (.2, 6, 1.6))]), him((-1.15, 9.2), 0, [(0, "walk-formal", (-1.25, 4.4))])], snd=[("steps", .1, 5.6, .6), ("drips", 0, None, .4)], focus="me")
chess(257.9, "low", white=lambda t: (.0, -.5, -84 * ease((t - 1.5) / .45)), red=(.95, .5), cam=Cam(start=(.06, .0, .25), push=.10, truck=.02), snd=[("knock", 1.85, .4, .9), ("low_hit", 1.9, None, .7), ("silence", 2.6, 1.2, .6)], lamp=dict(lamp=keys((0, .5), (3.6, .22))))

# ---- the last day at the office
office(264.3, "wide", at_=(-5.3, -2.35), face=90, do=[(0, "walk-happy", (-1.0, -1.55)), (4.9, "stand-calm")], look=[(4.6, (2.0, -1.2, 1.5))], cam=Cam(start=(.0, 0, .10), push=.35), more=[boss((1.6, -1.75), -90, "idle-foldarms", look=(-3, -2, 1.5))], snd=[("door", .1, None, .5), ("steps", .3, 4.6, .7)], focus=5.2, pics=[])
R7 = np.random.default_rng(7)
SHEETS = [Thing("letter", at=(lambda q: (lambda t: (-.2 + q[0] * .8 + q[1] * (t - q[4]) * .5, -1.45 + q[2] * .5 + .10 * (t - q[4]), 1.05 + max(0, 2.4 * (t - q[4]) - 1.55 * (t - q[4]) ** 2 * (.35 if t - q[4] > .8 else 1)) if t > q[4] else -3.0)))(R7.uniform(-1, 1, 4).tolist() + [1.5 + .03 * i]), rz=(lambda a, b: (lambda t: a + b * t))(R7.uniform(0, 360), R7.uniform(-160, 160)), tilt=(lambda a, b: (lambda t: (a + b * t, 20 * math.sin(3 * t + a))))(R7.uniform(0, 360), R7.uniform(-200, 200)), id=f"sheet{i}") for i in range(16)]
office(270.9, "aisle", at_=(-.15, -1.25), face=60, do=[(0, "stand-look-down"), (1.1, "help-two-arms"), (2.8, "stand-hands-pockets")], cam=Cam(start=(.0, .02, .15), push=.35, hand=.5), look=[(0, (.1, -1.5, .9)), (1.2, (.2, -1.0, 2.6)), (3.4, (-1.9, -1.8, 1.5))], things=SHEETS, more=[boss((-1.55, -2.20), 115, [(0, "idle-foldarms"), (1.8, "angry")], look=(-.15, -1.25, 1.6))], snd=[("paper", 1.4, 1.2, 1.0), ("whoosh", 1.4, .6, .7), ("paper", 2.4, 2.0, .7)], focus="me")
sh(284.85, "stE", "house", Cam(start=(-.05, 0, .1), push=.35, truck=.15), [me((-2.4, 3.4), 90, [(0, "walk-happy", (5.2, 5.7))], look=[(3.4, (5.6, 9, 1.6))])], snd=[("steps", .1, 6.6, .5), ("birds", 1.0, 3, .3)], lv=dict(window=0), focus="me")
BUY = lambda t0, q: (lambda t: (q[0], q[1], q[2] if t > t0 else -2.0))   # noqa: E731
tabl(303.45, [Thing("camera", at=BUY(1.4, (-.21, .07, .003)), rz=24), Thing("camera", at=BUY(2.0, (-.06, .17, .003)), rz=-14, id="cam2"), Thing("k07_device", at=BUY(4.0, (.03, .02, .003)), rz=8, emit={"lamp": 0}), Thing("k07_tracker", at=BUY(6.2, (.20, .08, .003)), rz=-18, s_=1.2, emit={"lamp": lambda t: 14.0 * (math.sin(t * 6) > 0)}), Thing("k07_tracker", at=BUY(6.7, (.22, -.03, .003)), rz=14, s_=1.2, id="tr2", emit={"lamp": lambda t: 14.0 * (math.sin(t * 6 + 1) > 0)})], "low", Cam(start=(.03, .02, -.08), push=.10, truck=.05), snd=[("knock", 1.4, .25, .5), ("knock", 2.0, .25, .5), ("knock", 4.0, .25, .5), ("beep", 6.3, None, .5), ("beep", 6.8, None, .5)], focus=(.05, .06, .03))
home(318.0, "wide", target(), cam=Cam(start=(-.05, 0, .35), push=.30), snd=[("rain", 0, None, .3), ("typing", 1.6, 4.4, .6)], lv=dict(lamp=.5), lit=1.5)
scr(324.3, target(t0=1.0, rows=("كثير الحركة", "أريد أفضل قاتل لديكم")), cam=Cam(start=(.0, .0, .02), push=.16), snd=[("typing", .4, 5.6, .6), ("dread", 3, None, .5)])
home(333.7, "table", BLANK, [(0, "sit-calm")], cam=Cam(start=(.04, .0, .35), push=.22), look=[(0, (-1.0, -.6, 1.2)), (1.3, (.05, .4, .9))], snd=[("tick", 0, None, .5), ("beep", 1.0, None, .7), ("breath", 2.6, 1.6, .4)], lv=dict(lamp=.4), lit=1.6)
scr(342.1, message("لن تتوقف العملية\nلأي سبب.", t0=.7, rate=15, fs=88, col=(255, 96, 76)), cam=Cam(start=(0, 0, .08), push=.10), snd=[("typing", .5, 1.8, .4), ("low_hit", 2.8, None, .7)])
scr(355.3, target(t0=-20, rows=("كثير الحركة", "أريد أفضل قاتل لديكم"), stamp="تمّ الاتفاق"), cam=Cam(start=(-.02, .0, .04), push=.10), snd=[("switch", 1.0, None, .7), ("beep", 1.2, None, .5)])
sh(359.1, "al", "low", Cam(start=(0, .0, .1), push=.35, hand=.2), him((.55, 10.5), 0, [(0, "walk-formal", (.12, 2.6))]), snd=[("steps", .1, 6.6, .9), ("dread", 0, None, .8), ("low_hit", 5.4, None, .5)], lv=dict(lampend=1.6, wall=.5, inside=.4), focus="him")
cafe(373.75, "cafeE", "wide", cam=Cam(start=(.02, .02, .25), push=.30), snd=[("typing", .2, 2.0, .4)], look=[(0, (.66, 1.5, .9)), (2.8, (2.2, 4.2, 1.3))])
cafe(379.4, "cafeE", "window", man=False, more=[me((.48, 1.0), 0, [(0, "stand-look-down"), (1.4, "walk", (-1.6, -.55))]), him((1.9, 5.6), 0, "stand-hands-pockets", look=(.6, 1.4, 1.2))], cam=Cam(start=(.06, .02, .0), push=.25), snd=[("chair", .1, .8, .6), ("steps_wood", 1.4, 3, .5), ("bell_shop", 4.2, None, .4), ("dread", 2.6, None, .6)], lv=dict(sky=(.20, .15, .20), day=(.10, .07, .09)))
# ================================================================== the second post
cafe(386.4, "up", "table", cam=Cam(push=.30, truck=.08), do=[(0, "sit-calm"), (2.6, "sit-desk-type")], look=[(0, (2.6, -.6, 1.3)), (2.2, (.62, 1.42, .9))], snd=[("glass", .5, None, .3), ("typing", 2.8, 2.6, .5)], join="dip.6")
OLD = dict(tint={PAINT: RUST})
sh(425.7, "stE", "house", Cam(start=(.06, 0, .3), push=.30, truck=-.08), [me((1.9, 1.6), 60, [(0, "walk-relaxed", (2.9, 2.2)), (1.6, "idle-talking")], look=[(1.4, (4.3, 2.7, 1.5))]), friend((4.2, 2.6), -70, [(0, "stand-hands-pockets")], look=(2.9, 2.2, 1.5))], things=[CAR((4.8, .3, 0), 90, **OLD)], snd=[("steps", .1, 1.4, .4), ("birds", 1, 3, .3)], lv=dict(day=.34), focus="me")
sh(433.2, "stE", "low", Cam(start=(.02, .10, .25), push=.30), [me((-2.3, 1.95), 42, [(0, "interact"), (2.6, "idle-subtle")], look=(-1.35, .75, 1.5), hold={"hand_r": ("k06_notes", "note")}), friend((-1.35, .75), -138, [(0, "idle-subtle"), (4.6, "yes")], look=(-2.3, 1.95, 1.5))], things=[CAR((2.4, .1, 0), 86, **OLD)], snd=[("paper", .9, .8, .5)], lv=dict(day=.34), focus="friend")
sh(440.0, "stE", "door", Cam(start=(.02, .02, .05), push=.18), [me((4.65, 6.75, .12), 100, [(0, "stand-hands-pockets"), (3.0, "greeting")], look=(5.8, 7.0, 1.5)), friend((5.85, 6.95, .12), -80, [(0, "idle-talking")], look=(4.65, 6.75, 1.5))], snd=[("keys", 1.0, .7, .5)], lv=dict(day=.30), focus="friend")
sh(462.3, "st", "house", Cam(start=(.12, .0, .55), push=.40, hand=.2), [me((5.6, 8.0, .18), 0, [(0, "walk-suitcase", (5.3, 6.4, .12)), (1.9, "walk-suitcase", (2.2, 2.6))], hold={"hand_r": "suitcase"})], snd=[("door", .1, None, .5), ("steps_wood", .4, 1.6, .5), ("steps", 2.0, 4, .5)], lv=dict(day=.05), focus="me")
NOTE = letter("لتبدأ اللعبة", size=(1000, 700), fs=170, font_="hand", old=.15, top=.30, align="ma", t0=1.6, rate=9)
NOTED = letter("لتبدأ اللعبة", size=(1000, 700), fs=170, font_="hand", old=.15, top=.30, align="ma")
home(469.4, "top", None, "sitting-writing", cam=Cam(start=(0, 0, .15), push=.35, zoom=(1, .80)), snd=[("paper", .3, .6, .6), ("paper", 1.7, 1.6, .5), ("low_hit", 4.6, None, .5)], things=[flat("note", .02, .15, .752, 4, NOTE, s_=1.9)], lv=dict(lamp=.30, fill=.3), focus=(.02, .15, .755), look=(.02, .2, .75))
home(477.0, "wide", None, act=[me((1.35, .30), 90, [(0, "stand-look-down"), (2.1, "walk-relaxed", (3.4, 1.05))], look=[(0, (.05, .15, .75)), (2.0, None)])], cam=Cam(push=.30), snd=[("switch", 1.8, None, .7), ("steps_wood", 2.2, 2.4, .5), ("door", 4.3, None, .6)], things=[flat("note", .02, .15, .752, 4, NOTED, s_=1.9)], lv=dict(lamp=lambda t: .85 if t < 1.85 else 0.0, fill=lambda t: .45 if t < 1.85 else .10, moon=1.8), focus="me", expose=1.15)

# ---- the first night
W0 = (-9.6, -11.4)                                               # where his car stands, at the corner
sh(515.8, "st", "watch", Cam(start=(0, 0, -.1), push=.7), things=[CAR(go(0, 3.6, (-24, -8.6, 0), (-7.6, -9.4, 0)), 72, head=lambda t: 1.0 if t < 4.6 else 0.0, tail=lambda t: .9 if t < 4.6 else 0, **OLD)], snd=[("car", 0, 4.2, .7), ("brakes", 3.2, .8, .25), ("power_down", 4.6, .8, .2)], focus=20.0)
ride(524.2, "front", [me(PAS, 180, [(0, "sit-calm")], lift=SC, look=[(0, (.1, 3, 1.1)), (3.0, (1.6, .8, 1.0))])], Cam(start=(-.20, .0, -.16), push=.10, hand=.3, aim=(-.075, 0), zoom=(.80, .77)), speed=0, kind="home", place="park", snd=[("cloth", .4, None, .4), ("chair", .9, .4, .3)])
ride(529.6, "back", [me(PAS, 180, [(0, "sit-calm")], lift=SC, look=[(0, (.1, 4, 1.1)), (2.4, (-1.4, 4, 1.2))])], Cam(start=(.04, .0, .05), push=.14, hand=.3), speed=0, kind="home", place="park", snd=[("insects", 0, None, .4), ("tick", 0, None, .3)], focus="me")
TP = (3.4, -1.7, 0)                                              # where the black pickup stops, across from his house
sh(582.0, "st", "low", Cam(start=(0, 0, 0), push=.35), things=[TRUCK(go(.2, 7.4, (34, -1.5, 0), TP), -90, head=1.0, tail=.6)], snd=[("car", 1.2, 6.6, .8), ("dread", 2.0, None, .6), ("brakes", 6.4, .8, .3), ("low_hit", 7.4, None, .4)], focus=(4, -1.2, .9))
sh(592.5, "st", "watch", Cam(start=(.03, -.02, 8.6), push=.8, aim=(.30, -.16), hand=.7), things=[TRUCK(TP, -90, head=.5, tail=.5)], over=[glasses("22:04")], snd=[("breath", .6, 2.2, .5), ("camera", 2.6, None, .3)], focus=TP, dist=15.0)
sh(600.7, "st", "house", Cam(start=(0, 0, 0), push=.25), things=[TRUCK(lambda t: (TP[0] - 26 * ease(max(t - 5.6, 0) / 3.4) ** 2, TP[1], 0), -90, head=lambda t: .0 if t < 4.8 else 1.0, tail=lambda t: .0 if t < 4.8 else 1.0)], pics=[EMBER((2.95, -2.90, 1.40), s=.028)], snd=[("engine_start", 4.6, None, .6), ("car", 5.4, 3.2, .8)], focus=(4.6, 6.6, 1.2))
ride(622.8, "front", [me(PAS, 180, [(0, "sit-calm")], lift=SC, look=[(0, (.36, 2, .2)), (2.0, (-.6, 3, 1.1))], lean=8)], Cam(start=(-.19, .01, -.12), push=.08, hand=.4, aim=(-.075, 0), zoom=(.76, .72)), speed=0, kind="home", place="park", snd=[("car", .4, 3.6, .35), ("breath", 1.8, 1.4, .6)], lv={"pass": lambda t: .7 * math.exp(-((t - 2.6) / .9) ** 2)})
OFFL = 3.4
sh(628.9, "st", "house", Cam(start=(.0, -.02, .15), push=.25), [him((2.7, .1), -90, [(0, "stand-calm"), (4.2, "walk-formal", (.1, .9))], look=[(0, (5.6, 9, 1.6)), (4.2, None)])], things=[TRUCK(TP, -90, head=lambda t: 1.0 if t < OFFL else 0.0, tail=lambda t: .8 if t < OFFL else 0.0)], snd=[("power_down", OFFL, .8, .4), ("door", OFFL + .7, None, .6), ("dread", 2, None, .6)], focus="him")
sh(635.5, "st", "watch", Cam(start=(.0, .0, 9.6), push=.5, aim=(.05, -.14), hand=.8), [him((-.3, .3), -60, [(0, "stand-calm"), (2.2, "stand-hands-pockets")], look=[(0, (-8, -6, 1.5)), (2.8, (5.6, 9, 1.6))])], things=[TRUCK(TP, -90)], over=[glasses("04:06")], snd=[("breath", .4, 1.8, .5), ("heartbeat", 1.0, 3.6, .5)], focus="him", dist=16.0)
sh(650.6, "st", "low", Cam(start=(.0, .10, .10), push=.18), [him((2.4, 1.5), -90, [(0, "walk-formal", (-2.4, .75)), (5.6, "stand-calm")])], things=[TRUCK((6.4, -1.9, 0), -90)], snd=[("steps", .1, 5.4, .9), ("dread", 0, None, .6)], focus="him", expose=1.2)
ride(656.0, "front", [me(PAS, 180, "sit-calm", lift=SC, look=[(0, (-.5, 3, 1.1))])], Cam(start=(-.21, -.01, -.10), push=.08, hand=.3, aim=(-.075, 0), zoom=(.72, .68)), speed=0, kind="home", place="park", snd=[("breath", .6, 1.8, .6), ("cloth", 2.2, None, .3)], lv={"pass": .28})
sh(661.4, "st", "house", Cam(start=(-.05, .02, .9), push=.20), [him((4.6, 4.2), 175, [(0, "walk-formal", (5.55, 7.3, .12))])], snd=[("steps", .1, 3.4, .7)], focus="him")
sh(672.35, "st", "door", Cam(start=(.02, .0, .10), push=.18, hand=.2), [him((5.55, 7.9, .18), 180, [(0, "open-door"), (2.0, "stand-calm")])], snd=[("keys", .2, .6, .6), ("door", 1.3, None, .7), ("door", 2.7, None, .7)], lv=dict(porch=.6), focus="him")
tabl(676.0, [flat("note", .02, .03, .003, 5, letter("7 4 · K", size=(1000, 700), fs=230, font_="hand", old=.1, top=.28, align="ma", t0=1.2, rate=4), s_=2.6), CUP(-.24, .20, .002, "cup")], "top", Cam(start=(0, 0, .02), push=.05, hand=.5), snd=[("paper", 1.2, 1.6, .6), ("breath", .4, 1.4, .4)], place="tabD", lv=dict(lamp=.42))
home(680.4, "wide", None, act=[him((.10, 1.02), 0, [(0, "stand-look-down"), (1.6, "hold-letter")], look=(.05, .3, 1.0), hold={"hand_r": ("note", "note")})], place="homeD", cam=Cam(start=(.06, .02, .35), push=.25), snd=[("tick", 0, None, .6), ("paper", 1.3, .5, .6), ("dread", 0, None, .7)], lv=dict(moon=2.4), focus="him")
sh(686.6, "st", "door", Cam(start=(-.06, .02, .0), push=.12, hand=.2), [him((5.6, 8.35, .18), 0, [(0, "stand-calm"), (.8, "walk-formal", (5.75, 6.0, .12)), (4.2, "walk-formal", (7.6, 5.0, .12))], hold={"hand_l": ("note", None)}, look=[(3.2, (8.9, 5.3, 1.0))])], snd=[("door", .1, None, .6), ("steps_wood", .9, 1.6, .7), ("steps", 2.6, 4, .6)], lv=dict(porch=.8), focus="him")
sh(693.6, "st", "bin", Cam(start=(.0, .0, .1), push=.20), [him((8.45, 4.72, .12), 120, [(0, "stand-look-down"), (1.5, "interact"), (3.0, "walk-formal", (4.9, .2))], look=[(0, (8.9, 5.35, 1.1)), (3.0, None)])], things=[TRUCK(TP, -90, tail=lambda t: .0 if t < 7 else 1.0, head=lambda t: 0 if t < 7 else 1.0), Thing("note", on=("him", "hand_l", "note"), show=lambda t: t < 2.5, pics={"face": NOTED}, id="note_h"), Thing("note", at=lambda t: (8.93, 5.16 + .20 * ease((t - 2.5) / .55), 1.38 - .62 * ease((t - 2.5) / .6)), rz=lambda t: 40 * t, tilt=lambda t: (-60 + 40 * math.sin(5 * t), 0), show=lambda t: 2.5 <= t < 3.1, pics={"face": NOTED})], snd=[("paper", 2.45, .5, .7), ("steps", 3.0, 3.6, .7), ("engine_start", 7.0, None, .6)], focus="him")
sh(701.9, "st", "watch", Cam(start=(-.10, .02, 2.0), push=.9), [me((-6.6, -7.2), 120, [(0, "walk-cautious", (-3.6, -3.4)), (4.6, "walk", (5.0, 4.0))], look=[(1.0, (-14, -2, 1.4)), (3.6, (8.9, 5.3, .9))])], things=[CAR((-7.6, -9.4, 0), 72, **OLD)], snd=[("door", .2, None, .3), ("steps", .6, 7, .6), ("birds", 4, 3, .2)], lv=dict(day=.10, moon=1.6), focus="me")
sh(710.0, "st", "bin", Cam(start=(.02, .03, .35), push=.22, hand=.4), [me((8.35, 5.95, .12), 40, [(0, "stand-look-down"), (1.4, "hold-letter")], look=[(0, (8.9, 5.35, .9)), (1.8, (8.4, 5.4, 1.2))], hold={"hand_r": ("note", "note")})], snd=[("paper", 1.2, .8, .7), ("low_hit", 3.0, None, .5)], lv=dict(day=.14), focus="me")
sh(715.1, "st", "low", Cam(start=(.0, .30, .15), push=.25, hand=.5), [me((-.4, 1.9), -70, [(0, "walk-relaxed", (-2.1, 1.35)), (2.2, "clapping"), (4.4, "chest-open")], look=[(2.4, (-5, -.4, 1.3)), (4.6, (-9, -2, .8))])], snd=[("steps", 0, 2, .5), ("breath", 2.2, 3, .6), ("dog", 4.4, None, .3)], lv=dict(day=.16), focus="me")

# ---- the registry
RX = 30.0
RCH = [Thing("office_chair", at=(RX, 1.47, 0), rz=0, id="rc1"), Thing("wood_chair", at=(RX - .1, -.57, 0), rz=180, id="rc2")]
sh(732.3, "reg", "clerk", Cam(start=(0, .06, -.05), push=.12), [clerk((RX, 1.45), 0, "sit-desk-type", look=[(0, (RX + .6, .84, .95)), (3.4, (RX - .3, -1.4, 1.5))], lift=.02), me((RX - .75, -2.0), 180, [(0, "walk-relaxed", (RX - .52, -.62)), (2.4, "idle-subtle")], look=(RX, 1.4, 1.2))], things=RCH[:1], snd=[("door", .1, None, .5), ("steps_wood", .3, 2, .5), ("typing", .2, 3, .4)], focus="clerk")
sh(757.9, "reg", "visitor", Cam(start=(0, .10, .10), push=.20), [me((RX - .1, -.55), 180, [(0, "sitting-enter"), (1.7, "sit-calm")], look=(RX, 1.4, 1.2))], things=RCH, snd=[("chair", .2, .7, .6), ("tick", 0, None, .4)], pics=[Pic(orders(), "reg", emit=.9)], focus="me")
tabl(763.5, [Thing("note", at=lambda t: (.02, -.34 + .38 * ease((t - .4) / .9), .003), rz=-5, tilt=(-90, 0), s_=2.3, pics={"face": letter("7 4 · K", size=(1000, 700), fs=230, font_="hand", old=.1, top=.28, align="ma")}), flat("letter", -.30, .12, .002, 12, letter("....", fs=30)), CUP(.27, .20, .002, "cup")], "top", Cam(start=(.0, .0, .03), push=.04), snd=[("paper", .5, .9, .8)], lv=dict(lamp=.9, cold=.9))
sh(767.7, "reg", "clerk", Cam(start=(.10, .02, .55), push=.18), [clerk((RX, 1.45), 0, [(0, "sitting-idle"), (3.4, "sitting-talking")], look=[(0, (RX - .05, .8, .8)), (1.6, (RX - .1, -.5, 1.2))], lift=.02), me((RX - .1, -.55), 180, "sitting-talking", look=(RX, 1.4, 1.2))], things=RCH + [flat("note", RX - .02, .70, .763, 6, slip(), s_=1.0)], snd=[("paper", .8, .4, .4)], focus="clerk")
sh(804.5, "reg", "visitor", Cam(start=(.02, .14, .50), push=.16), [me((RX - .1, -.55), 180, "sit-calm", look=[(0, (RX, 1.4, 1.2)), (2.6, (RX + 1.6, 1.2, 1.5)), (4.0, (RX, .8, .9))])], things=RCH, snd=[("chair", 1.6, .7, .5), ("steps_wood", 2.2, 2.6, .5), ("tick", 0, None, .5)], pics=[Pic(orders(), "reg", emit=.9)], focus="me")
sh(809.4, "reg", "clerk", Cam(start=(-.05, .0, .25), push=.22), [clerk((RX + 1.9, 1.62), -90, [(0, "walk-relaxed", (RX + .35, 1.62)), (2.0, "interact")], look=[(0, None), (1.6, (RX - .1, -.5, 1.2))], hold={"hand_r": ("letter", "letter")}), me((RX - .1, -.55), 180, "sit-calm", look=(RX + .3, 1.5, 1.4))], things=RCH, snd=[("steps_wood", .1, 1.8, .5), ("paper", 2.2, .7, .6)], focus="clerk")
sh(851.7, "st", "bin", Cam(start=(-.10, .05, .9), push=.25), [him((4.2, .5), 60, "stand-hands-pockets", look=[(0, (12, 6, 1.6)), (3.4, "camera")])], things=[TRUCK(TP, -90, tail=.3)], snd=[("dread", 0, None, .7), ("low_hit", 4.6, None, .5)], over=[word("مايك", S(855.9), S(858.2), x=.70, y=.36, size=120, col=(255, 92, 70))], focus="him")
tabl(858.3, [flat("letter", 0, .035, .003, -4, dossier(t0=.4), s_=.95)], "top", Cam(zoom=(.80, .74), aim=(0, .01), hand=.3), snd=[("paper", .1, .8, .6), ("typing", .5, 2.4, .3)], lv=dict(lamp=.9, cold=.9))
cafe(889.8, "up", "wide", do=[(0, "sit-calm")], look=(2.7, -1.6, 1.2), cam=Cam(push=.25), snd=[("glass", .4, None, .3)])

# ================================================================== the third post
cafe(905.8, "cafeN", "table", cam=Cam(start=(-.02, .0, .0), push=.18), snd=[("typing", .2, 2.6, .5)], join="dip.6")
sh(909.1, "stE", "low", Cam(start=(-.06, .10, .5), push=.30), things=[TRUCK(TP, -90, head=0)], pics=[EMBER((2.28, -1.55, 1.42), rz=-90, s=.03)], snd=[("dread", 0, None, .5), ("birds", 1.0, 2.4, .25)], focus=(3, -1.5, 1.3))
ride(914.7, "front", [me(PAS, 180, [(0, "sit-calm")], lift=SC, look=[(0, (-.8, 3, 1.1)), (1.6, (.5, 2, .5)), (2.8, (-.8, 3, 1.1))])], Cam(start=(-.19, .01, -.14), push=.12, hand=.3, aim=(-.075, 0), zoom=(.78, .74)), speed=0, kind="home", place="park", snd=[("knock", 1.0, .2, .3), ("knock", 1.3, .2, .3), ("breath", 1.8, 1.4, .4)], lv=dict(day=(.10, .12, .18)))
sh(918.7, "lob", "wide", Cam(start=(0, 0, 0), push=.45), [me((1.9, -2.2), 150, [(0, "walk-relaxed", (.55, -.30)), (3.6, "stand-calm")], look=[(0, (.35, 1.7, 1.4))]), host((.35, 1.75), 0, [(0, "stand-look-down"), (2.6, "greeting"), (4.6, "idle-subtle")], look=[(0, (.3, .9, 1.1)), (2.2, (.4, -.4, 1.5))])], snd=[("bell_shop", .2, None, .6), ("steps_wood", .5, 3.0, .5)], focus="host")
sh(926.0, "lob", "counter", Cam(start=(0, 0, .05), push=.22), [host((.35, 1.75), 0, [(0, "idle-listening"), (3.4, "yes"), (5.0, "idle-talking")], look=(.30, -.05, 1.5)), me((.30, -.05), 180, "idle-talking", look=(.35, 1.75, 1.5))], snd=[("keys", 5.0, .8, .6)], focus="host")
sh(933.0, "lob", "hand", Cam(start=(0, 0, .02), push=.10, aim=(.12, -.10), zoom=(.80, .74)), [host((.35, 1.75), 0, "stand-look-down", look=(.3, .85, 1.1))], things=[Thing("k04_card", at=go(.6, 1.4, (.12, .10, 1.30), (.20, .74, 1.086)), tilt=(-90, 0), rz=10, s_=(.135, 1, .084), pics={"face": fixed("bankcard", lambda: _bank())}, casts=False, id="card"), Thing("envelope", at=go(3.6, 4.5, (.45, .05, 1.36), (.46, .78, 1.088)), tilt=(-90, 0), rz=-8, s_=1.15, id="env")], snd=[("switch", 1.4, None, .5), ("paper", 4.2, .7, .8)], focus=(.35, .80, 1.10))
sh(940.0, "lob", "guest", Cam(start=(0, 0, .05), push=.22), [me((.30, -.05), 180, [(0, "idle-talking"), (4.6, "yes")], look=(.35, 1.75, 1.5)), host((.35, 1.75), 0, "idle-listening", look=(.30, -.05, 1.5))], snd=[("rain", 0, None, .2)], focus="me")
ride(961.9, "back", [me(DRV, 180, "driving", lift=SC)], Cam(push=.12, hand=.8), speed=12, snd=[("rain", 0, None, .2)], focus=2.6)
sh(968.5, "lob2", "counter", Cam(start=(.10, .02, .35), push=.20), [hostess((.35, 1.75), 0, [(0, "idle-listening"), (4.2, "yes")], look=(.3, -.05, 1.5)), me((.30, -.05), 180, [(0, "interact"), (2.0, "idle-talking")], look=(.35, 1.75, 1.4), hold={"hand_r": ("envelope", "letter")})], snd=[("paper", .6, .7, .7)], focus="hostess")
sh(975.4, "lot", "yard", Cam(start=(0, 0, 0), push=.6), [me((4.4, 11.4), -150, [(0, "walk-suitcase", (3.4, 3.0))], hold={"hand_r": "suitcase"}, look=[(1.6, (2, 0, 4.8))])], snd=[("steps", .1, 5, .7), ("cloth", .4, None, .2)], focus="me")
R0 = 3.4                                                         # the floor of his room on the first floor
sh(980.6, "lot", "window", Cam(start=(0, 0, .0), push=.30), [me((-.62, -.95, R0), 180, [(0, "walk-cautious", (-.42, -.72, R0)), (1.4, "stand-calm")], look=(-2.5, 18, 1.0))], snd=[("cloth", .5, None, .6), ("dread", 1.0, None, .4)], focus=14.0)
scr(986.4, citymap("far", 99, 0, marks=((.28, .36, "الفندق الأول", 2.6), (.72, .60, "الفندق الثاني", 3.5), (.60, .28, "أنا", 4.4)), me=False, him=False), cam=Cam(start=(0, 0, .02), push=.10), emit=4.2, snd=[("beep", 2.6, None, .4), ("beep", 3.5, None, .4), ("beep", 4.4, None, .4)])


def _bank(red=False):
    """A bank card: no name, no number one can read."""
    im = Image.new("RGB", (860, 540), (34, 46, 74)); a = np.asarray(im, "f4"); y, x = np.mgrid[0:540, 0:860]; a = a + (np.sin((x + y * .7) / 90) * 9 + 14 * (1 - y / 540))[..., None]; im = Image.fromarray(np.clip(a, 0, 255).astype("u1")); d = ImageDraw.Draw(im); d.rounded_rectangle((70, 190, 190, 285), 14, fill=(206, 176, 104)); [d.line((70, 190 + 24 * i, 190, 190 + 24 * i), fill=(150, 122, 62), width=3) for i in (1, 2, 3)]; [d.rounded_rectangle((70 + i * 190, 340, 70 + i * 190 + 150, 372), 8, fill=(150, 160, 182)) for i in range(4)]; d.rounded_rectangle((70, 430, 360, 454), 8, fill=(120, 130, 152)); d.ellipse((690, 60, 790, 160), fill=(206, 74, 54)); return im


CARDT = lambda at, rz=8, s=2.6: Thing("k04_card", at=at, tilt=(-90, 0), rz=rz, s_=(.090 * s, 1, .056 * s), pics={"face": fixed("bankcard", _bank)}, casts=False, id="card")   # noqa: E731
RADAR = lambda t0: [dict(kind="POINT", loc=(.02, .05, .16), col=(1.0, .10, .05), energy=lambda t: 1.5 * math.exp(-((t - t0) % 1.8) / .45) * (t > t0), size=.05, group="radar")]   # noqa: E731  a red pulse: somebody sees that it was used


tabl(992.4, [CARDT((0, .03, .004))], "low", Cam(start=(0, 0, .05), push=.08), snd=[("beep", 1.4, None, .5), ("beep", 3.2, None, .5), ("dread", .6, None, .5)], lamps=RADAR(1.4), place="tabD", lv=dict(lamp=.4))
TRY, NEAR = (letter(q, size=(840, 1000), fs=f, font_="hand", old=.12, top=.34, align="ma", t0=a, rate=11) for q, f, a in (("حاول من جديد", 128, 3.9), ("اقتربت…\nلكنك لا زلت بعيدا", 104, .9)))
tabl(1003.0, [Thing("envelope", at=(-.20, .12, .003), rz=14, tilt=(-90, 0), s_=1.3), flat("letter", .06, .02, .005, -4, TRY, s_=(.95, 1, .80))], "top", Cam(start=(0, 0, 0), push=.10), snd=[("paper", .4, .8, .6), ("paper", 3.9, 1.0, .4)], lv=dict(lamp=.85))
tabl(1009.6, [Thing("envelope", at=(.24, .10, .003), rz=-18, tilt=(-90, 0), s_=1.3), flat("letter", -.04, .0, .005, 5, NEAR, s_=(1.05, 1, .88))], "flat", Cam(start=(0, 0, .12), push=.10), snd=[("paper", .1, .6, .6), ("paper", 1.0, 1.6, .4)], lv=dict(lamp=.8))
sh(1023.2, "lot", "window", Cam(start=(.10, -.05, .45), push=.12), [me((-.15, -.70, R0), 170, [(0, "interact"), (2.6, "stand-calm")], look=(.35, -.1, R0 + 1.2))], things=[Thing("camera", at=(.42, -.16, R0 + 1.02), rz=180, s_=1.2)], snd=[("switch", 1.6, None, .6), ("beep", 2.2, None, .5)], focus="me", lv=dict(room=.5))
SEE = lambda a, n="CAM 1": [watchcam(a, n)]   # noqa: E731
GREY_ = dict(grade=dict(punch=1.15, sat=.20, shadow=(.8, 1.10, .92), light=(.94, 1.05, .94)))
sh(1027.4, "lot", "tele", Cam(start=(0, 0, 0), zoom=(1.0, .97), hand=.0), over=SEE(79500), snd=[("beep", .2, None, .4), ("hum", 0, None, .4)], focus=15.0, **GREY_)
TK = (3.6, 13.4, 0)
sh(1033.8, "lot", "truck", Cam(start=(0, 0, 0), push=.25), things=[TRUCK(go(.6, 6.6, (3.6, -7, 0), TK), 180, head=1.0, tail=lambda t: .5 + .9 * (4.6 < t < 7.2))], snd=[("car", .6, 6.0, .8), ("brakes", 5.6, .8, .3), ("dread", 1.0, None, .6), ("low_hit", 6.8, None, .4)], focus=(3.6, 12.0, .8), lv=dict(neon=SIGN))
tabl(1042.0, [Thing("k07_tracker", at=(.0, .02, -.0085), rz=16, s_=2.2, emit={"lamp": lambda t: 18.0 * (math.sin(t * 5) > .2)})], "low", Cam(start=(0, 0, .02), push=.16, truck=.03), snd=[("beep", .5, None, .4), ("beep", 1.8, None, .4), ("beep", 3.0, None, .4), ("beep", 4.3, None, .4), ("beep", 5.6, None, .4)], place="tabD", focus=(0, .02, .04))
sh(1049.0, "lot", "window", Cam(start=(.0, .0, .25), push=.15, hand=.3, zoom=(.84, .80)), [me((-.95, -.80, R0), 175, "stand-calm", look=(3.6, 13, 1)), him((2.1, 12.0), 160, [(0, "stand-calm")], look=[(0, (-5, 22, 1.5)), (3.6, (0, 0, 4.6))])], things=[TRUCK(TK, 180)], snd=[("heartbeat", 2.0, 5, .5), ("dread", 0, None, .6)], focus=13.5)
BIKE = lambda n, at, rz, tilt=(0, 0): Thing(n, at=at, rz=rz, tilt=tilt, id=n)   # noqa: E731
sh(1059.0, "lot", "yard", Cam(start=(.15, .02, 1.6), push=.35), [teen1((1.9, 8.6), 60, [(0, "idle-talking")], look=(3.3, 9.0, 1.3)), teen2((3.4, 9.1), -100, [(0, "idle-subtle"), (3.0, "clapping")], look=(1.9, 8.6, 1.4))], things=[BIKE("k07_bike", (1.35, 8.3, 0), 150, (0, 4)), BIKE("k07_bike2", (4.05, 8.9, 0), 30, (0, -4)), TRUCK(TK, 180)], snd=[("crowd", .3, 4, .25), ("cloth", .3, None, .5)], focus="t1")
sh(1066.1, "lot", "door", Cam(start=(.25, 0, .15), push=.25, hand=.3), [me((-2.0, 16.4), 60, [(0, "jog", (-2.55, 17.7)), (.8, "idle-talking")], look=(-4.6, 18.9, 1.4)), teen1((-5.15, 18.75), 60, "idle-subtle", look=(-2.6, 17.7, 1.6)), teen2((-4.3, 19.3), 30, [(0, "idle-foldarms")], look=(-3.5, 17.4, 1.6))], things=[BIKE("k07_bike", (-6.0, 18.5, 0), 100, (0, 5))], snd=[("run", .0, .8, .5), ("coins", 5.6, None, .4)], lv=dict(lobby=.17), focus="t1")
sh(1073.5, "lot", "yard", Cam(start=(-.05, .02, 4.2), push=.25), [teen1((.6, 9.3), 60, [(0, "stand-calm"), (3.6, "yes")], look=[(0, (1.6, 9.9, 1.4)), (2.4, (.9, 8.1, 1.6))]), teen2((1.7, 9.8), -30, [(0, "stand-calm"), (4.2, "head-nod")], look=[(0, (.6, 9.3, 1.4)), (2.6, (.9, 8.1, 1.6))]), me((1.0, 8.0), 175, "idle-talking", look=(1.0, 9.5, 1.4))], things=[BIKE("k07_bike2", (2.5, 9.9, 0), 40, (0, -5))], snd=[("silence", .6, .6, .3)], focus="t1")
tabl(1079.4, [Thing("k07_tracker", at=lambda t: (-.06 + .10 * ease((t - 1.6) / .7), .03, .003), rz=lambda t: 10 + 60 * ease((t - 1.6) / .7), s_=2.2, emit={"lamp": lambda t: 18.0 * (math.sin(t * 5) > .2)}), Thing("k06_notes", at=(.18, .10, .003), rz=-20, tilt=(-90, 0), s_=1.0)], "top", Cam(start=(.02, 0, .10), push=.06), snd=[("knock", 1.7, .3, .4), ("beep", 2.6, None, .5), ("beep", 4.0, None, .5)], place="tab", lv=dict(lamp=.55, cold=1.1))

# ---- the tracker
CAMS = lambda t: (f"cams{int(t * 8)}", lambda: _cams(int(t * 8)))   # noqa: E731


def _cams(n):
    """Four small pictures of his cameras: dark places, a truck, moving lines."""
    im = Image.new("RGB", (1024, 640), (8, 12, 12)); d = ImageDraw.Draw(im); r = np.random.default_rng(n)
    for i, (x, y) in enumerate(((14, 14), (518, 14), (14, 326), (518, 326))):
        d.rectangle((x, y, x + 492, y + 300), fill=(26, 40, 38)); d.polygon([(x, y + 300), (x + 492, y + 300), (x + 330, y + 120), (x + 160, y + 120)], fill=(44, 62, 58)); d.rectangle((x + 40, y + 60, x + 140, y + 150), fill=(60, 84, 76))
        if i == 1:
            d.rectangle((x + 200, y + 150, x + 380, y + 214), fill=(8, 10, 10)); d.rectangle((x + 230, y + 118, x + 330, y + 152), fill=(12, 16, 16)); d.rectangle((x - 4, y - 4, x + 496, y + 304), outline=(255, 74, 52), width=5)
        [d.line((x, y + q, x + 492, y + q), fill=(38, 56, 52), width=2) for q in r.integers(0, 300, 5)]
    return im


def room(x, view, act, pic=None, place="room", cam=None, snd=(), chair=True, things=(), **k):
    sh(x, place, view, cam, act, snd, things=([Thing("wood_chair", at=(.34, 1.52, 0), rz=180, id="wc")] if chair else []) + ([pc((.34, 2.02, .76), 0, pic, 5.0, id="pc")] if pic else []) + list(things), **({"lamps": [glow((.34, 1.84, .98), e=2.0)]} if pic else {}), **k)


DESKM = lambda do="sit-desk-type", look=(.34, 2.0, .95): me((.34, 1.50), 180, do, look=look)   # noqa: E731
room(1152.8, "desk", [DESKM()], CAMS, cam=Cam(push=.25), snd=[("chair", .1, .5, .5), ("typing", .8, 1.6, .5), ("beep", 3.4, None, .5)])
sh(1158.7, "lot", "tele", Cam(start=(0, 0, .02), zoom=(.98, .95)), [him((2.05, 12.6), -30, [(0, "stand-calm"), (1.0, "walk-formal", (-.6, 17.4))]), teen1((8.2, 12.2), -90, [(0, "stand-calm"), (6.0, "walk-relaxed", (5.4, 12.0))])], things=[TRUCK(TK, 180)], over=SEE(81720), snd=[("steps", 1.0, 5, .4), ("hum", 0, None, .4)], focus="him", **GREY_)
sh(1166.3, "lot", "truck", Cam(start=(.05, .02, .15), push=.20), [teen1((1.55, 12.6), 100, [(0, "idle-hurt"), (3.0, "fixing-kneeling")], look=(2.6, 13.2, .5)), teen2((.2, 11.6), 160, [(0, "stand-calm")], look=[(0, (1.6, 12.6, 1)), (2.4, (-5, 22, 1.5)), (5.4, (1.6, 12.6, 1))])], things=[TRUCK(TK, 180), BIKE("k07_bike", (.75, 12.75, .16), 70, (0, 78)), Thing("k07_tracker", at=(2.42, 12.9, .36), rz=90, s_=1.3, emit={"lamp": lambda t: 20.0 * (t > 5.2 and math.sin(t * 6) > 0)})], snd=[("glass", .2, .3, .3), ("knock", .3, .4, .7), ("breath", 1.0, 1.2, .4), ("knock", 5.1, .25, .7), ("beep", 5.4, None, .6)], focus="t1")
sh(1174.4, "lot", "yard", Cam(start=(.02, 0, .1), push=.25), [teen1((1.0, 11.8), 0, [(0, "look-over-shoulder"), (.8, "sprint", (2.6, 2.0))]), teen2((-.2, 11.2), 0, [(0, "stand-calm"), (.6, "sprint", (.6, 1.0))])], things=[TRUCK(TK, 180)], snd=[("run", 0, 3.6, .7)], focus=(1.0, 11.8, 1.1))
sh(1178.0, "lot", "door", Cam(start=(0, 0, 0), push=.22), [him((-5.3, 20.6, .12), 0, [(0, "walk-formal", (-4.6, 18.6)), (2.4, "hold-letter"), (5.0, "interact"), (6.2, "walk-formal", (-1.6, 15.8))], look=[(2.2, (-4.5, 18.0, 1.2)), (5.0, None)], hold={"hand_r": ("letter", "letter")})], snd=[("door", .1, None, .5), ("steps", .3, 2, .6), ("paper", 2.4, .6, .6), ("paper", 5.2, .6, .7)], lv=dict(lobby=.17), focus="him")
sh(1185.4, "lot", "yard", Cam(start=(.05, .02, .7), push=.25), [him((.6, 10.2), 60, [(0, "idle-talkingphone"), (4.4, "walk-formal", (2.2, 12.4))], hold={"hand_r": "phone"}, look=[(0, (6, 4, 1.6))])], things=[TRUCK(lambda t: (3.6, 13.4 - 0 * t, 0), 180, tail=lambda t: 0 if t < 6.2 else 1.1)], snd=[("dread", 0, None, .5), ("door_slam", 6.0, None, .5), ("engine_start", 6.6, None, .6)], focus="him")
room(1193.6, "faces", [me((.40, -.35), 180, "stand-calm", look=[(0, (-.6, 3, 1.5)), (1.8, (.8, 3.4, 1.5))])], chair=False, cam=Cam(start=(0, .06, .0), push=.12), snd=[("car", 0, 2.4, .4), ("breath", 1.4, 1.2, .5)])
tabl(1197.6, [flat("letter", .0, .02, .003, 4, score([(-9, 0), (-8, 0), (1.3, 0)]), s_=1.0)], "top", Cam(zoom=(.86, .82), aim=(0, .02), hand=.3), snd=[("paper", 1.3, .4, .9)], lv=dict(lamp=.9))
room(1201.2, "desk", [DESKM("sit-desk-type")], citymap("hunt", 0, 30, me=False), cam=Cam(start=(.10, .02, .6), push=.14), snd=[("typing", .1, 2.0, .5)], lv=dict(ceil=.05))
scr(1205.6, citymap("hunt", .2, 5.0, me=False, marks=()), cam=Cam(start=(0, 0, .0), push=.10), emit=4.2, snd=[("beep", .4, None, .4), ("beep", 1.6, None, .4), ("beep", 2.8, None, .4), ("beep", 5.0, None, .6)])
ride(1212.3, "front", cam=Cam(start=(.16, .01, -.12), push=.10, hand=.8, aim=(.07, 0), zoom=(.84, .78)), speed=16, snd=[("engine_start", .1, None, .6)])

# ---- the trap
sh(1228.0, "taco", "lot", Cam(start=(0, 0, 0), push=.6, truck=.1), [me((-3.6, -2.8), 150, [(0, "walk-cautious", (-2.2, 1.6))], look=[(0, (4, -2, 1)), (3.0, (-9, 4, 1.2)), (5.6, (1.6, 9, 1.4))])], snd=[("steps", .1, 8, .6), ("dread", 3, None, .6)], focus="me")
ENV = lambda **k: Thing("envelope", at=(.72, 9.80, .20), rz=10, tilt=(-14, 0), s_=1.5, id="env", **k)   # noqa: E731
sh(1236.8, "taco", "door", Cam(start=(0, 0, .0), push=.25, hand=.3), [me((-.9, 7.4, .12), 150, [(0, "walk-cautious", (-.35, 9.05, .12)), (2.6, "stand-calm", {"face": 128})], look=[(0, (1.6, 10, 1.4)), (1.6, (.72, 9.8, .25))])], things=[ENV()], snd=[("steps", .1, 2.4, .6)], focus="me")
tabl(1241.0, [Thing("envelope", at=(-.16, .10, .003), rz=16, tilt=(-90, 0), s_=1.35), Thing("k07_tracker", at=lambda t: (-.10 + .16 * ease((t - 1.4) / .5), .08 - .08 * ease((t - 1.4) / .5), .004), rz=lambda t: 20 + 70 * ease((t - 1.4) / .5), s_=2.2, emit={"lamp": lambda t: 18.0 * (t > 1.4 and math.sin(t * 5) > .2)})], "top", Cam(start=(0, 0, .04), push=.07, hand=.5), snd=[("paper", .2, .9, .8), ("knock", 1.7, .3, .8), ("low_hit", 1.9, None, .9), ("beep", 3.0, None, .5), ("beep", 4.4, None, .5)], place="tabD", lv=dict(lamp=.42))
tabl(1248.0, [flat("letter", 0, .01, .003, -5, letter("حان دوري", size=(840, 900), fs=190, font_="hand", old=.1, top=.34, align="ma", col=(150, 26, 20)), s_=(1.05, 1, .76)), Thing("k07_tracker", at=(.24, .10, .0), rz=60, s_=1.8, emit={"lamp": lambda t: 18.0 * (math.sin(t * 5) > .2)})], "flat", Cam(start=(0, 0, .14), push=.14, hand=.6), snd=[("paper", .1, .7, .7), ("dread", 0, None, .9), ("reverse", 2.6, 1.6, .6)], place="tabD", lv=dict(lamp=.45))
SHOT = S(1258.85)                                                # the shot in the wall
sh(1252.2, "taco", "dark", Cam(start=(0, .0, .0), push=.25, hand=.3), [me((-1.25, 6.2), 160, [(0, "stand-calm")], look=[(0, (-1.0, 7.0, 1.2)), (1.4, (-6, -4, 1.3)), (3.4, (4, -6, 1.3))])], snd=[("silence", .6, 4.6, .8), ("heartbeat", 1.6, 4, .7), ("breath", 1.0, 2.6, .5)], focus="me")
T9 = SHOT - (S(1257.95) - .2)
sh(1257.95, "taco", "door", Cam(start=(-.05, .02, .12), push=.10, hand=.9), [me((.35, 9.05, .12), 170, [(0, "stand-look-down"), (T9 + .05, "crouch-idle", {"face": -80, "turn": .3}), (T9 + 4.6, "sprint", (-2.6, 7.6, .12))], look=[(0, (-4, 0, 1.4)), (T9 + .4, (-2.2, 10, 1.6)), (T9 + 1.9, (-6, 5, 1.6)), (T9 + 4.5, None)])], things=[CARD(hole(), (-.25, 9.982, 1.52), .16, show=lambda t: t > T9), ENV()], lamps=[dict(kind="POINT", loc=(-.25, 9.6, 1.55), col=(1.0, .72, .42), energy=lambda t: 60 * flash(T9)(t), size=.1, group="shot")], snd=[("gun", T9, None, .8), ("glass", T9 + .1, None, .4), ("silence", T9 + .5, 1.0, .5), ("breath", T9 + 1.4, 2.6, .8), ("run", T9 + 4.6, 1.4, .8)], focus=(.2, 9.4, 1.0))
sh(1264.8, "taco", "pillar", Cam(start=(0, 0, 0), push=.25, hand=.8), [me((-2.05, 7.75, .12), -160, [(0, "crouch-idle"), (4.6, "stand-calm")], look=[(0, (-1.6, 3, 1.2)), (2.4, (.5, 9.6, 1.4)), (5.2, (-3.2, 2.0, 1.2))])], snd=[("breath", .1, 6, .9), ("heartbeat", 0, 9, .8), ("dread", 0, None, .7)], focus="me")
sh(1285.9, "taco", "dark", Cam(start=(.02, .02, .9), push=.35, hand=.5), [him((-2.6, -2.6), 180, [(0, "walk-formal", (-1.75, 2.2))], look=(-1.6, 7, 1.4))], snd=[("steps", 0, 5.6, 1.0), ("dread", 0, None, 1.0), ("low_hit", .6, None, .6)], focus="him", lv=dict(sodium=.5), haze=.018)
sh(1291.5, "kit", "run", Cam(start=(0, 0, 0), push=.35, hand=1.2), [me((.12, -3.6), 180, [(0, "stand-calm"), (.7, "jog", {"to": (.05, 12.95), "rate": .86})]), cook1((-.62, 3.6), 90, [(0, "stand-look-down"), (2.4, "angry")], look=[(0, None), (2.0, (0, 9, 1.4))]), cook2((-.62, 7.2), 90, [(0, "stand-look-down"), (3.4, "insult")], look=[(3.1, (0, 12, 1.4))])], snd=[("run", .6, 4.8, 1.0), ("glass", 2.2, None, .8), ("crowd", 2.2, 3.6, .6)], focus="c1")
sh(1297.3, "kit", "back", Cam(start=(.25, .05, .1), push=-.2, hand=1.2), [me((.05, 2.4), 0 + 180, [(0, "sprint", (.55, 13.0))]), cook1((-.60, 3.2), 120, [(0, "angry")], look=(0, 7, 1.4)), cook3((.42, 5.6), 90, [(0, "reject")], look=(0, 5, 1.4)), cook2((-.62, 7.0), 60, "insult", look=(0, 6, 1.4))], snd=[("run", 0, 1.6, 1.0), ("glass", .4, None, .7), ("crowd", 0, 5, .8)], focus="c2")
sh(1302.3, "al", "long", Cam(start=(.0, 0, .2), push=-.5, hand=1.2), [me((.2, 9.0), 0, [(0, "run-look-back", (.0, -6.0))])], snd=[("door_slam", .0, None, .6), ("run", 0, 6, 1.0), ("breath", 0, 5.6, .8)], focus="me")
G2 = S(1310.95) - (S(1308.0) - .2)
sh(1308.0, "al", "low", Cam(start=(0, .05, .0), push=.2, hand=1.4), [me((-.1, 1.0), 180, [(0, "sprint", (.25, 10.5)), (G2 + .1, "run-stealth", (.8, 12.5))])], lamps=[dict(kind="POINT", loc=(1.3, 5.5, 1.6), col=(1.0, .74, .45), energy=lambda t: 160 * flash(G2)(t), size=.1, group="shot")], snd=[("run", 0, 4.4, 1.0), ("gun", G2, None, .7), ("cloth", G2 + .05, None, .8), ("breath", .2, 4, .8)], focus="me")
G3 = S(1349.2) - (S(1343.6) - .2)
sh(1343.6, "al", "window", Cam(start=(0, 0, .0), push=.15, hand=1.2), [me((1.0, 9.0), 0, [(0, "sprint", (.35, 1.0)), (1.8, "sprint", (.9, -7.5))]), him((.2, 16.5), 0, [(2.0, "walk-formal", (.1, 8.0))])], lamps=[dict(kind="POINT", loc=(1.0, 2.2, 1.9), col=(1.0, .74, .45), energy=lambda t: 130 * flash(G3)(t), size=.1, group="shot")], snd=[("run", 0, 3.0, 1.0), ("steps", 3.0, 5, .7), ("gun", G3, None, .7), ("glass", G3 + .1, None, .5), ("dog", 6.6, None, .4)], focus=(.6, 1.4, 1.5))
sh(1352.2, "taco", "lot", Cam(start=(.10, .02, .5), push=.2, hand=.9), [me((-1.5, 5.4), -30, [(0, "sprint", (-3.42, .35)), (1.15, "crouch-idle", {"face": -90}), (1.75, "sprint", {"to": (-3.42, -70), "rate": 500})])], things=[CAR(lambda t: (-4.6 + 0 * t, .4 - 15 * ease(max(t - 2.0, 0) / 2.4) ** 2, 0), 0, head=lambda t: 1.0 if t > 1.5 else 0.0, tail=lambda t: 1.0 if t > 1.5 else 0, **OLD)], snd=[("run", 0, .9, .9), ("door_slam", 1.0, None, .8), ("engine_start", 1.4, None, .8), ("car", 2.0, 3, .9)], focus=(-4, 1, 1))
ride(1356.8, "front", [me(DRV, 180, "driving", lift=SC, look=[(0, (0, 3, 1.1)), (1.0, (.2, -3, 1.2)), (3.2, (0, 3, 1.1))]), him((1.1, -8.4), 0 + 180, [(0, "jog", (.7, -7.2)), (.9, "stand-calm")], look=(3, 2, 1.4))], Cam(start=(.14, .01, -.14), push=.06, hand=1.1, aim=(.05, 0), zoom=(.88, .84)), speed=6, snd=[("breath", .3, 4, .8), ("heartbeat", 0, 7, .6)], focus="me")

# ---- the red light
RL = {"pass": (1.7, .06, .05), "dash": (1.1, .30, .25)}
sh(1364.6, "x", "signal", Cam(start=(-.05, .0, -.1), push=.6, hand=.3), things=[MID()] + [CAR(go(.2, 3.8, (-3.5, -26, 0), (-3.5, -2.9, 0)), 180, .6, lambda t: .6 + 1.2 * (t > 2.4), id="mine", tint={PAINT: RUST})], lv=dict(red=keys((0, 0), (3.5, 0), (3.6, 1.3)), amber=keys((0, 0), (2.2, 0), (2.25, 1), (3.5, 1), (3.55, 0))), snd=[("car", 0, 4, .8), ("brakes", 2.8, 1.0, .6), ("horn", 4.6, None, .3)], focus=9.0)
sh(1371.4, "x", "over", Cam(start=(.05, .02, .2), push=.3), things=CROSS(at=ROLL(.2, 3.4)), snd=[("car", .2, 3.2, .6), ("horn", 1.4, None, .3), ("brakes", 2.6, .8, .4), ("dread", 1.6, None, .7)], focus=9.0)
sh(1375.25, "x", "front", Cam(start=(-.10, .0, 1.3), push=.45, hand=.3), things=CROSS(), snd=[("dread", 0, None, .9), ("low_hit", .5, None, .6), ("heartbeat", .8, 4, .6)], focus=(3.2, -1.2, .9))
sh(1379.65, "x", "row", Cam(start=(0, .10, 1.6), push=.22, hand=.4), things=[MID(), TRUCK((3.5, -3.3, 0), 180, .8, 1.0)], pics=[EMBER((2.33, -2.55, 1.36), rz=-90, s=.05)], snd=[("heartbeat", 0, 4, .8), ("silence", 1.6, 2.0, .6)], focus=(2.3, -2.6, 1.2))
sh(1383.45, "park", "front", Cam(start=(.17, .0, -.10), push=.10, hand=.5, aim=(.11, 0), zoom=(.86, .80)), [me(DRV, 180, "driving", lift=SC, look=[(0, (.9, .3, 1.05)), (1.4, (.1, 1.4, .8)), (3.4, (.1, 3, 1.3))], lean=8)], things=[around("front", 0, 3.0, seed=7)], lv=RL, snd=[("heartbeat", 0, 5, 1.0), ("silence", .4, 1.4, .6), ("breath", 2.6, 1.6, .6)], focus="me")
sh(1387.84, "x", "wheel", Cam(start=(0, 0, 0), push=.25), things=[CAR(lambda t: (-3.5, -2.9 + 40 * ease(max(t - 1.6, 0) / 5.0) ** 2, 0), 180, .8, lambda t: 1.4 if t < 1.5 else .7, id="mine", tint={PAINT: RUST})] + CROSS()[1:], lv=dict(red=lambda t: 1.2 if t < 1.0 else 0, green=lambda t: 0 if t < 1.0 else 1.3), snd=[("silence", 0, .8, .6), ("engine_start", 1.2, None, .6), ("car", 1.8, 4.6, 1.0)], focus=6.0)
ride(1394.2, "front", [me(DRV, 180, "driving", lift=SC, look=[(0, (0, 3, 1.1)), (1.4, (.1, 2, 2.2)), (3.8, (0, 3, 1.1))])], Cam(start=(.16, .02, -.12), push=.10, hand=.9, aim=(.07, 0), zoom=(.80, .76)), speed=18, lv=dict(day=(.05, .066, .115)), snd=[("breath", .3, 3, .8), ("cloth", 2.0, None, .3)])
ride(1400.0, "back", cam=Cam(start=(.03, .02, .10), push=.20, hand=.8), speed=20, snd=[("city", 0, None, .3)], focus=2.6)
chess(1405.8, "low", white=lambda t: (-1.5 + ease((t - 6.8) / .7), .5, 0), red=(1.5, .5), cam=Cam(start=(-.03, .0, .12), push=.12, truck=.03), snd=[("tick", 0, None, .4), ("knock", 7.35, .3, .9)], lamp=dict(lamp=.55), place="tabD")
room(1415.0, "beds", [me((-1.42, -1.55), 90, "sit-bed-edge", look=[(0, (-.5, -1.4, .2)), (3.0, (.4, .6, 1.4))])], chair=False, place="roomB", cam=Cam(start=(-.05, .0, .05), push=.08, zoom=(.90, .84)), snd=[("breath", .8, 2.4, .6), ("tick", 0, None, .4)])
tabl(1440.3, [CARDT((.0, .03, .004), -8)], "flat", Cam(start=(.03, 0, .16), push=.12), snd=[("beep", .5, None, .5), ("beep", 2.3, None, .5), ("dread", 0, None, .6), ("low_hit", 3.6, None, .5)], lamps=RADAR(.4), place="tabD", lv=dict(lamp=.35))

# ---- the call
BED = (-2.0, -1.72)                                              # the left bed, his head towards -y
room(1457.7, "beds", [me(BED, 180, "lie-back", lift=.50, look=[(0, (-1.6, -1.4, 2.4)), (4.6, (-1.0, -1.5, .7))])], chair=False, place="roomB", cam=Cam(start=(-.05, -.02, .05), push=.08, zoom=(.86, .80), aim=(-.06, .0)), snd=[("phone", 4.1, 2.6, .8)], things=[Thing("phone", at=(-1.25, -1.45, .56), tilt=(-90, 0), rz=30, emit={"face": lambda t: 6.0 if t > 4.1 else 0}, pics={"face": BLANK})], lamps=[glow((-1.25, -1.45, .85), e=lambda t: 2.4 * (t > 4.1 and math.sin(t * 9) > -.4))])
CALL = lambda t0=0, over_=None: (lambda t: (f"call{int(t * 6) % 3 if over_ is None or t < over_ else 9}", lambda: _call(int(t * 6) % 3, over_ is not None and t > over_)))   # noqa: E731


def _call(n, done=False):
    """A telephone rings: an unknown number."""
    im = Image.new("RGB", (540, 1080), (12, 14, 20)); d = ImageDraw.Draw(im); put(d, (270, 150), "مكالمة واردة" if not done else "انتهت المكالمة", font("small", 44), (150, 158, 172), "ma"); put(d, (270, 230), "رقم مجهول", font("key", 78), (240, 242, 246), "ma"); d.ellipse((170, 400, 370, 600), fill=(48, 54, 66)); d.ellipse((235, 440, 305, 518), fill=(120, 126, 140)); d.pieslice((195, 524, 345, 680), 200, 340, fill=(120, 126, 140))
    if not done:
        [d.ellipse((x - 62 - 8 * (n == i), 850 - 62 - 8 * (n == i), x + 62 + 8 * (n == i), 850 + 62 + 8 * (n == i)), fill=c) for i, (x, c) in enumerate(((140, (206, 52, 42)), (400, (52, 176, 92))))]
    return im


FON = lambda pic, rz=6: Thing("phone", at=(0, .02, .006), tilt=(-90, 0), rz=rz, pics={"face": pic}, emit={"face": 4.5})   # noqa: E731
tabl(1464.7, [FON(CALL())], "top", Cam(zoom=(.42, .35), aim=(0, .035), hand=.5), snd=[("phone", 0, 4.6, .9)], place="tabD", focus=.70)
room(1469.8, "beds", [me((-1.0, -.45), 120, [(0, "idle-talkingphone")], look=(.6, 1, 1.4), hold={"hand_r": "phone"})], chair=False, place="roomB", cam=Cam(start=(.02, .02, .05), push=.05, zoom=(.81, .78)), snd=[("switch", .3, None, .5), ("dread", 1.6, None, .6)])


def killer_line(**k):
    """He speaks into his telephone, somewhere in the dark: the other half of the picture."""
    return Shot(0, "taco_lot", "pillar", cam=Cam(start=(.05, .0, .1), push=.10), actors=[him((-1.75, 8.25, .12), -75, "idle-talkingphone", look=(-5, 4, 1.5), hold={"hand_r": "phone"}, id="him2")], levels={**PL["taco"][1], "inside": .5}, aperture=.7, focus="him2", **{**PL["taco"][2], **k})


PHN = lambda do="idle-talkingphone", at=(-.35, .55), face=150, look=(-1.6, 3, 1.4), **k: me(at, face, do, look=look, hold={"hand_r": "phone"}, **k)   # noqa: E731
room(1474.3, "door", [PHN(at=(-.55, .25), face=10, look=(-2, 3, 1.4))], chair=False, place="roomB", cam=Cam(start=(-.55, .10, .30), push=.10), snd=[("dread", 0, None, .7)], over=[split(killer_line(), side="right")])
room(1480.3, "faces", [PHN(at=(.42, -.45), face=170, look=(-.3, 3, 1.5))], chair=False, place="roomB", cam=Cam(start=(0, .06, .12), push=.12), snd=[("breath", .6, 1.6, .5)], lv=dict(lamp=.6))
sh(1485.5, "taco", "pillar", Cam(start=(.0, .02, .75), push=.20), him((-1.95, 7.95, .12), -70, "idle-talkingphone", look=[(0, (-4, 4, 1.5)), (3.6, "camera")], hold={"hand_r": "phone"}), snd=[("dread", 0, None, .8), ("low_hit", 3.8, None, .4)], lv=dict(inside=.5), focus="him")
room(1491.8, "door", [PHN([(0, "idle-talkingphone")], at=(-.45, .30), face=20, look=[(0, (-2, 3, 1.4)), (2.4, (-1, 3, 2.2)), (4.6, (-2, 3, 1.4))])], chair=False, place="roomB", cam=Cam(start=(-.50, .10, .42), push=.08), snd=[("breath", .2, 1.6, .6), ("silence", 4.4, .8, .4)], over=[split(killer_line(), side="right")])
room(1501.5, "beds", [PHN([(0, "walk", (-.35, .55)), (2.2, "idle-talkingphone")], at=(-1.1, -.75), face=120, look=[(1.8, (2, 2, 1.4))])], chair=False, place="roomB", cam=Cam(start=(-.02, .04, .15), push=.12), snd=[("steps", .1, 1.8, .4)], lv=dict(lamp=.6))
room(1506.5, "desk", [me((.34, 1.50), 180, "sit-phone-read", look=(.2, 2.0, 1.0), hold={"hand_r": ("phone", "sit-phone")})], place="roomB", cam=Cam(start=(.06, .02, .45), push=.20), snd=[("tick", 0, None, .4)], lv=dict(lamp=.6))
sh(1511.5, "taco", "dark", Cam(start=(.02, .02, .9), push=.35), him((-1.55, 5.9), 165, "idle-talkingphone", look=[(0, (4, 2, 1.4)), (3.4, "camera")], hold={"hand_r": "phone"}), snd=[("silence", .1, 2.4, .8), ("dread", 2.4, None, .9), ("heartbeat", 0, 3, .6)], focus="him")
tabl(1518.5, [FON(CALL(over_=.5), -5)], "top", Cam(zoom=(.38, .36), aim=(0, .035), hand=.4), snd=[("power_down", .5, .6, .5), ("silence", 1.0, 1.4, .6)], place="tabD", focus=.70)
room(1522.25, "desk", [DESKM([(0, "sitting-writing")], look=(.45, 1.9, .8))], None, place="roomB", cam=Cam(start=(.05, .0, .15), push=.20), snd=[("paper", .6, .5, .5), ("paper", 3.0, 1.6, .4)], things=[flat("note", .42, 1.86, .765, 10, letter("....", fs=60))], lv=dict(lamp=.7, table=.6))
PH0 = (1.54, 10.8)                                               # where his telephone falls on the wet asphalt
PHZ = lambda t: 1.5 * (1 - (t / .45) ** 2) + .02 if t < .45 else .02 + .13 * abs(math.sin((t - .45) * 8)) * math.exp(-(t - .45) * 3.4)   # noqa: E731
sh(1529.3, "lot", "truck", Cam(start=(.0, -.20, .60), push=.12, hand=.3), things=[Thing("phone", at=lambda t: (PH0[0] - .35 * max(0, .9 - t), PH0[1], PHZ(t)), rz=lambda t: 40 + 260 * min(t, 1.0), tilt=lambda t: (-90 + 330 * max(0, .9 - t), 0), s_=2.0, emit={"face": lambda t: 6.0 if t < 1.6 else 6.0 * (math.sin(t * 40) > .3) if t < 2.2 else 0}, pics={"face": BLANK})], lamps=[glow((PH0[0], PH0[1], .30), e=lambda t: 1.2 if t < 1.6 else 0)], snd=[("glass", .45, None, .9), ("knock", .45, .3, .8), ("glitch", 1.6, .5, .5)], focus=(*PH0, .05))
sh(1532.4, "lot", "yard", Cam(start=(.02, .02, .3), push=.30, hand=.5), [me((5.6, 6.9), 150, [(0, "crouch-idle")], look=(3.6, 13, 1.1)), him((2.0, 13.6), 0, [(0, "stand-calm"), (5.4, "walk-formal", (-3.6, 18.8))], look=(-5, 22, 1.5))], things=[TRUCK(go(.2, 3.6, (12.0, 13.0, 0), TK), turn(.2, 3.0, 90, 180), head=lambda t: 1.0 if t < 4.4 else 0, tail=lambda t: .5 + .9 * (2.4 < t < 4.4) if t < 4.4 else 0)], snd=[("car", .1, 3.6, .8), ("brakes", 2.8, .8, .3), ("door", 4.8, None, .5), ("heartbeat", 2, 7, .6), ("steps", 5.4, 3.6, .5)], focus="me")
cafe(1550.6, "cafeN", "window", do="sit-calm", look=(2.0, 4.4, 1.3), cam=Cam(start=(-.04, .02, .15), push=.15), snd=[("glass", .3, None, .25)])
# ================================================================== the fourth post: the trap is his
cafe(1668.2, "upD", "table", do=[(0, "sit-calm"), (2.0, "sit-desk-type")], look=[(0, (.95, 1.5, .8)), (2.2, (.62, 1.42, .9))], cam=Cam(start=(.10, .02, .40), push=.18), snd=[("glass", .4, None, .3)], things=[Thing("k04_card", at=(.98, 1.62, .757), tilt=(-90, 0), rz=-70, s_=(.12, 1, .075), pics={"face": fixed("bankcard", _bank)}, casts=False, id="card")], join="dip.6")
tabl(1700.4, [Thing("k06_notes", at=(lambda x, y, t0: (lambda t: (x + .9 * ease((t - t0) / .5), y, .003)))(x, y, t0), rz=a, tilt=(-90, 0), s_=1.25, id=f"nt{i}") for i, (x, y, a, t0) in enumerate(((-.20, .10, 12, 99), (-.05, .02, -8, 3.0), (.10, .10, 20, 2.0), (.22, .0, -14, 1.0)))] + [Thing("k06_coins", at=(-.10, -.06, .003), id="coins")], "top", Cam(start=(0, 0, .02), push=.06), snd=[("paper", 1.0, .5, .5), ("paper", 2.0, .5, .5), ("paper", 3.0, .5, .5), ("coins", 4.4, .7, .4)], lv=dict(lamp=.8, cold=.9))
scr(1706.6, citymap("hunt", 2.4, 3.6, him=True, me=True), cam=Cam(start=(.02, 0, .05), push=.12), emit=4.2, snd=[("beep", .4, None, .4), ("beep", 2.4, None, .6), ("dread", 2.0, None, .6)])
cafe(1714.3, "upD", "wide", do=[(0, "sit-calm"), (3.9, "sitting-exit")], look=[(0, (.62, 1.42, .9)), (.8, (2.4, .4, 1.4))], cam=Cam(start=(.04, 0, .30), push=.25), snd=[("chair", 3.9, .7, .6)])
chess(1719.4, "top", white=lambda t: (-.5 + 2 * ease((t - 1.0) / .8), -2.5 + 4 * ease((t - 1.9) / .9), 0), red=(.5, .5), cam=Cam(start=(-.02, 0, .08), push=.08), snd=[("knock", 1.75, .3, .6), ("knock", 2.75, .3, .9)], place="tab", lamp=dict(lamp=.75), rz=8)
sh(1724.2, "bkD", "road", Cam(start=(0, 0, .0), push=.5), things=[CAR(go(0, 5.0, (-16, -1.7, 0), (-1.2, -1.7, 0)), 90, **OLD)], snd=[("car", 0, 5, .7)], focus=14.0)
sh(1730.4, "bkD", "trees", Cam(start=(0, 0, -.2), push=.5, truck=.2), [me((1.0, -3.4), 0, [(0, "walk-relaxed", (.15, -8.4))], look=[(2.4, (-3, -9, 2)), (4.0, None)])], snd=[("steps_gravel", .1, 5.6, .6), ("forest", 0, None, .4)], focus="me")
sh(1736.2, "bkD", "road", Cam(start=(.10, .02, .9), push=.4), [me((-6.8, -2.0), 160, [(0, "walk-relaxed", (-4.2, 2.4)), (4.0, "stand-hands-pockets")], look=[(0, (2, -10, 2)), (1.6, (1.6, 13, 1.6))])], snd=[("steps", 0, 4, .5), ("wind", 0, None, .3)], focus="me")
SALE = (-20.6, 4.9, 0)
SIGNF = lambda **k: CARD(forsale(), (-19.95, 3.62, .98), (.62, 1, .43), rz=28, tilt=(-28, 0), id="sale", **k)   # noqa: E731
FS = dict(tint={PAINT: (.16, .42, .36)})
sh(1741.45, "bkD", "yard", Cam(start=(0, 0, 0), push=.5), [me((-16.4, 1.7), -140, [(0, "walk-relaxed", (-17.8, 3.3)), (2.4, "stand-look-down")], look=[(2.0, (-19.9, 3.6, 1.0))])], things=[CAR(SALE, 115, **FS), SIGNF()], snd=[("steps_gravel", .1, 2.4, .5), ("dog", 4.0, None, .25)], focus="me")
FAM = lambda do="idle-subtle", lk=(-23.9, 6.5, 1.55): [farmer((-25.72, 7.42, .18), 62, do, look=lk), child((-26.28, 7.28, .18), 45, [(0, "stand-calm")], look=(-23.9, 6.5, 1.5), lean=4, scale=.80)]   # noqa: E731
sh(1748.7, "bkD", "porch", Cam(push=.30), [me((-23.9, 6.5), 244, [(0, "stand-calm")], look=(-25.72, 7.42, 1.75))] + FAM(), snd=[("knock", .3, .8, .7), ("door", 1.8, None, .6)], focus="farmer")
sh(1755.7, "bkD", "porch", Cam(push=.20, zoom=(.66, .58), aim=(-.75, -.12)), FAM("stand-calm"), snd=[("birds", .5, 4, .35)], focus="child")
sh(1763.0, "bkD", "porch", Cam(push=.20, zoom=(.86, .80), aim=(-.15, 0)), [me((-23.9, 6.5), 244, [(0, "idle-listening"), (3.0, "idle-talking")], look=(-25.72, 7.42, 1.75))] + FAM("idle-talking"), snd=[("wind", 0, None, .3)], focus="farmer")
sh(1778.1, "bkD", "porch", Cam(push=.15, zoom=(.95, 1.0)), [me((-23.9, 6.5), 244, [(0, "greeting"), (1.6, "walk-relaxed", (-20.4, 5.8))], look=[(0, (-25.72, 7.42, 1.75)), (1.6, None)])] + FAM("yes"), snd=[("steps_gravel", 1.6, 2.2, .5)], focus="me")
sh(1787.3, "bkE", "atm", Cam(start=(0, 0, 0), push=.25), [me((1.35, 12.1, .12), 170, [(0, "stand-look-down"), (3.6, "stand-calm")], look=[(0, (1.6, 13, 1.25)), (4.0, (-5, 6, 1.4)), (6.2, (1.6, 13, 1.25))])], snd=[("beep", .8, None, .5), ("beep", 1.5, None, .5), ("beep", 2.1, None, .5), ("tick", 3, None, .4)], focus="me")
sh(1796.0, "bkE", "atm", Cam(start=(.10, .03, 1.7), push=.15, hand=.3), [me((1.35, 12.1, .12), 160, [(0, "stand-calm"), (2.9, "interact")], look=[(0, (-.6, 9, 1.4)), (2.6, (1.6, 13, 1.25))])], snd=[("breath", .5, 2.2, .9), ("beep", 3.6, None, .6), ("silence", 2.6, .9, .6)], focus="me")
scr(1801.2, citymap("two", 1.6, 5.0), cam=Cam(start=(-.02, 0, .0), push=.12), emit=4.2, snd=[("beep", .3, None, .6), ("low_hit", 1.6, None, .6), ("beep", 2.6, None, .4), ("beep", 3.8, None, .4)])
sh(1817.5, "al", "low", Cam(start=(.0, .03, .0), push=.35), [me((.75, 7.6), 0, [(0, "stand-calm"), (1.2, "walk", (-.35, 1.0))], look=[(0, (.0, 9, 1)), (1.4, None)])], things=[CAR((-.15, 10.6, 0), 180, tail=lambda t: 1.0 if t < .8 else 0, **OLD)], snd=[("door_slam", .5, None, .6), ("steps", 1.3, 5, .7), ("keys", 2.4, .6, .3)], focus="me")
sh(1846.5, "bkN", "road", Cam(start=(.05, 0, .2), push=.5, hand=.3), [hood((2.4, 9.6), 0, [(0, "stand-calm"), (.7, "jog", (-4.6, .4))], look=[(0, (20, 2, 1.5)), (.7, None)])], snd=[("run", .7, 2.8, .6), ("dread", 0, None, .5)], focus="me")
sh(1851.5, "bkN", "trees", Cam(start=(.05, .0, .2), push=.4, hand=.2), [hood((1.5, -4.4), 0, [(0, "walk-stealth", (.72, -8.1)), (3.7, "stand-calm")], look=[(3.4, (1.6, 13, 1.4))])], snd=[("steps_gravel", .1, 3.4, .5), ("cloth", 3.7, None, .4)], focus="me")
sh(1862.4, "bkN", "trees", Cam(start=(.02, .02, .5), push=.25, hand=.2), [hood((.40, -8.3), 176, [(0, "stand-calm")], look=[(0, (1.6, 13, 1.4)), (2.6, (-5, 8, 1.4)), (4.4, (1.6, 13, 1.4))])], snd=[("tick", 0, None, .5), ("breath", 1.0, 2.2, .4)], focus="me")
WALKERS = lambda: [friend((-1.9, 10.4), 90, [(0, "walk-relaxed", (9, 10.0))]), who("woman_abaya2", id="w1")((5.2, 9.6), -90, [(0, "walk-female", (-6, 9.4))])]   # noqa: E731
sh(1868.0, "bkN", "atm", Cam(start=(-.10, .0, -.2), push=.25), WALKERS(), snd=[("steps", 0, 6, .5), ("tick", 0, None, .4)], focus="friend")
PK = (5.2, 7.4, 0)
sh(1874.3, "bkN", "road", Cam(start=(0, 0, .0), push=.4, hand=.2), things=[TRUCK(go(.4, 7.6, (34, 1.8, 0), (-3.0, 1.8, 0)), -90, head=1.0, tail=.6)], snd=[("car", .6, 7, .8), ("dread", 1.0, None, .8), ("low_hit", 4.8, None, .6)], focus=(3, 3, 1.0))
sh(1882.0, "bkN", "trees", Cam(start=(.0, .0, .9), push=.2, hand=.5), [hood((-.95, -8.3), 175, "crouch-idle", look=(5, 7, 1.2))], things=[TRUCK(go(0, 4.0, (-9, 2.2, 0), PK), turn(2.0, 4.0, 90, 150), head=lambda t: 1.0 if t < 4.6 else 0, tail=lambda t: .7 if t < 4.6 else 0)], snd=[("car", 0, 4, .5), ("brakes", 3.2, .7, .3), ("heartbeat", 1, 5, .5)], focus=(3.5, 6, 1.0))
sh(1887.0, "bkN", "atm", Cam(start=(0, 0, .15), push=.22), [him((4.6, 9.4), -160, [(0, "walk-formal", (1.9, 12.0, .12)), (3.6, "stand-look-down")], look=[(3.6, (1.6, 13, 1.2))], hold={"hand_r": ("k07_device", "book")})], snd=[("steps", 0, 3.4, .8), ("beep", 4.6, None, .5), ("beep", 5.4, None, .5), ("glitch", 6.0, .5, .4)], focus="him")
sh(1894.0, "bkN", "trees", Cam(start=(-.05, .02, .3), push=.12, hand=.5), [hood((-1.42, -8.5), 172, [(0, "stand-calm")], look=(1.6, 13, 1.4)), him((1.9, 11.9, .12), 170, "stand-look-down", look=(1.6, 13, 1.2))], things=[TRUCK(PK, 150)], snd=[("heartbeat", 0, 4, .9), ("silence", 1.6, 1.8, .7)], focus="him")
TY = 1.7
sh(1907.4, "bkN", "road", Cam(start=(.30, -.05, 4.2), push=.25, hand=.6), [him((3.0, 9.6), 100, [(0, "stand-look-down"), (TY + .15, "run-stealth", (6.6, 9.6)), (TY + .8, "crouch-idle")], look=[(0, (1.6, 13, 1.2)), (TY + .1, (1, -8, 1.2))])], things=[TRUCK(PK, 150, tilt=lambda t: (-1.6 * ease((t - TY) / .5), 1.2 * ease((t - TY) / .5)))], snd=[("silence", .4, 1.2, .8), ("gun", TY, None, .7), ("power_down", TY + .1, 1.2, .7), ("run", TY + .2, .7, .8), ("glass", TY + .15, None, .3)], focus=(4.5, 8.0, 1.0))
F1, F2 = 3.2, 4.0
sh(1912.5, "bkN", "trees", Cam(start=(-.05, -.08, .7), push=.15, hand=1.1), [hood((-.15, -8.3), 175, [(0, "stand-calm"), (F1, "walk-backwards", (-.62, -8.5))], look=(3, 9, 1.2)), him((3.2, 7.9), 0, [(0, "stand-calm")], look=(0, -8, 1.2))], things=[TRUCK(PK, 150)], lamps=[dict(kind="POINT", loc=(3.4, 7.2, 1.4), col=(1.0, .78, .5), energy=lambda t: 900 * flash(F1, F2, F2 + .7)(t), size=.1, group="shot"), dict(kind="POINT", loc=(.6, -7.0, 1.8), col=(1.0, .78, .5), energy=lambda t: 26 * flash(F1, F2, F2 + .7)(t), size=.1, group="shot2")], snd=[("gun", F1, None, .6), ("gun", F2, None, .6), ("gun", F2 + .7, None, .6), ("knock", F1 + .1, .3, .8), ("knock", F2 + .1, .3, .8), ("breath", 5.0, 3, .8), ("birds", F1 + .4, 2, .4)], focus="me")
sh(1934.3, "bkN", "road", Cam(start=(.10, .02, .9), push=.25, hand=.4), [him((3.4, 7.4), 90, [(0, "walk-formal", (4.3, 7.3))])], things=[TRUCK(lambda t: (5.4 - 4.0 * ease((t - 4.0) / 3.0), 6.6 - 1.4 * ease((t - 4.0) / 3.0), 0), lambda t: 90 - 90 * ease((t - 4.4) / 2.6), head=lambda t: 0 if t < 3 else 1.0, tail=lambda t: 0 if t < 3 else 1.2)], snd=[("steps", 0, 1.4, .7), ("door_slam", 1.6, None, .7), ("engine_start", 2.8, None, .8), ("car", 4, 3.6, .8)], focus=(4, 6.6, 1.1))
HL = lambda t: ease((t - 1.6) / .8)   # noqa: E731
sh(1941.7, "bkN", "trees", Cam(start=(.05, -.02, .25), push=.25, hand=.7), [hood((-.9, -8.9), 175, "stand-calm", look=(1.2, 4, 1.0))], things=[TRUCK((1.3, 5.0, 0), lambda t: 60 * (1 - HL(t)), head=1.0)], lamps=[dict(kind="SPOT", loc=(1.2, -.6, .95), dir=(-.10, -.99, .015), angle=70, blend=.7, col=(1.0, .93, .78), energy=lambda t: 2200 * HL(t), size=.10, group="beam")], snd=[("car", 0, 2.4, .5), ("switch", 2.1, None, .6), ("low_hit", 2.2, None, .8), ("dread", 2.4, None, .9), ("engine_start", 6.6, None, .5)], focus="me", haze=.022, lv=dict(bank=.7))
sh(1951.3, "bkN", "trees", Cam(start=(.0, -.12, .0), push=-.3, hand=1.4), things=[TRUCK(lambda t: (1.3 - 1.35 * ease(t / 3.0), 5.0 - 13.0 * ease(t / 4.2) ** 2, 0), -6, head=1.0)], lamps=[lambda t: dict(kind="SPOT", loc=(1.3 - 1.35 * ease(t / 3.0), -.6 - 13.0 * ease(t / 4.2) ** 2, .95), dir=(-.05, -.99, .015), angle=62, blend=.7, col=(1.0, .93, .78), energy=1200, size=.10, group="beam")], snd=[("car", 0, 4, 1.0), ("riser", .4, 3.6, .8), ("heartbeat", 0, 4, .8)], focus=lambda t: 14.0 - 9 * ease(t / 4), haze=.022, lv=dict(bank=.7))
GLOW = lambda f: dict(sun=lambda t: tuple(q * f(t) for q in (3.0, 1.05, .30)))   # noqa: E731  the light of a fire on the wood
sh(1964.3, "fo", "among", Cam(start=(0, 0, .1), push=.2, hand=1.6), [hood((-1.0, 6.4), 0, [(0, "sprint", (-2.4, 3.95)), (.62, "crouch-idle")], look=[(.9, (0, 9, 1))])], lamps=[lambda t: dict(kind="SPOT", loc=(4.0 - 2.4 * t, 10.0, .95), dir=(-.55, -.83, .0), angle=80, blend=.8, col=(1.0, .92, .76), energy=1300 * math.exp(-max(t - 1.9, 0) / .45), size=.1, group="beam")], lv=dict(sun=lambda t: tuple(q * 1.4 * math.exp(-((t - 1.1) / .8) ** 2) for q in (1.0, .92, .76))), snd=[("run", 0, .8, .9), ("car", 0, 3.6, 1.0), ("whoosh", .6, 1.0, .9), ("breath", 1.4, 4, .8), ("glass", 2.4, None, .5)], focus="me")
BOOM = S(1977.0) - (S(1970.0) - .2)
sh(1970.0, "fo", "path", Cam(start=(0, 0, 0), push=.4, hand=.7), things=[TRUCK(lambda t: (.9, 11 + 12 * ease(t / 4.0), .1), 178, tail=1.2, head=1.0)], lv=GLOW(lambda t: 0.0 if t < BOOM else 1.3 * math.exp(-(t - BOOM) / 1.1) + .30 * fire(1.0)(t)), lamps=[lambda t: dict(kind="POINT", loc=(1.2, 24, 2.2), col=(1.0, .46, .16), energy=(5200 * math.exp(-max(t - BOOM, 0) / 1.6) + 1500 * fire(1.0)(t)) if t > BOOM else 0.0, size=1.2, group="boom")], snd=[("car", 0, 3.4, .6), ("cloth", 3.0, None, .6), ("silence", BOOM - 1.4, 1.3, .8), ("boom", BOOM, None, 1.0), ("fire", BOOM + .4, None, .6), ("birds", BOOM + .8, 2.6, .4)], focus=12.0)
FL = lambda loc, e=900: [lambda t: dict(kind="POINT", loc=loc, col=(1.0, .46, .16), energy=e * fire(1.0, 3)(t), size=.8, group="boom")]   # noqa: E731
sh(1978.6, "fo", "tree", Cam(start=(0, 0, .1), push=.35, hand=.7), [hood((3.6, 5.8), 0, [(0, "run-stealth", (1.7, 2.0)), (.8, "walk-cautious", (1.35, 1.1)), (3.4, "look-over-shoulder")], look=[(1.4, (-5, 1, 1.4)), (3.0, (5, 0, 1.4))])], lamps=FL((3.4, 7.5, 1.8)), lv=GLOW(lambda t: .55 * fire(1.0, 3)(t)), snd=[("run", 0, .9, .7), ("fire", 0, None, .6), ("breath", 1.2, 4, .7), ("silence", 5.2, 1.0, .4)], focus="me")
sh(1986.5, "bkN", "atm", Cam(start=(-.05, .02, .35), push=.20, hand=.7), [hood((-.6, 9.6), 140, [(0, "run-stealth", (1.0, 11.7, .12)), (.9, "fixing-kneeling"), (3.6, "stand-look-down")], look=[(.8, (1.7, 12.1, .3))])], things=[Thing("k07_device", at=(1.75, 12.15, .125), rz=30, s_=1.5, emit={"lamp": lambda t: 16.0 * (math.sin(t * 6) > 0)}, show=lambda t: t < 2.9)], snd=[("run", 0, .9, .8), ("beep", .6, None, .4), ("cloth", 2.6, None, .5)], focus="me")
sh(1993.6, "bkN", "road", Cam(start=(-.06, .03, 1.2), push=.25, hand=.8), [hood((-5.0, .6), 60, [(0, "stand-calm"), (3.2, "sprint", (12.0, -2.4))], look=[(0, (30, 0, 2)), (3.2, None)])], lamps=BEACON((16, 1, 2.4), 2600), snd=[("reverse", .2, 1.4, .4), ("horn", 1.6, None, .3), ("run", 3.1, 2.6, .8)], focus="me", haze=.018)

# ---- somebody at the door
room(2108.35, "beds", [me(BED, 180, [(0, "lie-back"), (1.5, "wake-up")], lift=.50, look=[(1.9, (.2, -2.6, 1.3))])], chair=False, place="roomB", cam=Cam(start=(.0, .0, .0), push=.0, zoom=(.86, .78), hand=.25), snd=[("silence", 0, .5, .6), ("knock", .55, .8, 1.0), ("heartbeat", 1.6, 5, .8)], lv=dict(corridor=.8))
sh(2114.5, "cor", "door", Cam(start=(0, 0, .3), push=.25, hand=.3), snd=[("keys", .3, 1.6, .9), ("dread", 0, None, .8), ("switch", 2.8, None, .6)], act=[maid((.50, .45), 60, [(0, "stand-look-down")])], lv=dict(lamps=.22, bad=failing(.5, 5)), focus="maid")
room(2119.6, "beds", [me((-1.75, -.30), 32, [(0, "crouch-idle")], look=(.2, -2.7, 1.2))], chair=False, place="roomB", cam=Cam(start=(.0, .0, .0), push=.0, zoom=(.76, .70), hand=.25), snd=[("breath", 0, 2.4, .8), ("heartbeat", 0, 5, 1.0), ("keys", 1.0, .8, .6), ("silence", 3.6, 1.4, .7)], lv=dict(corridor=1.2, lamp=.12))
room(2125.1, "door", [maid((-.08, -3.30), 180, [(0, "stand-calm"), (1.0, "greeting")], look=(-.6, -1.2, 1.2))], chair=False, place="roomB", cam=Cam(start=(0, 0, .2), push=.25), snd=[("door", .0, 1.0, .8), ("bell_shop", .9, None, .2)], lv=dict(corridor=1.6, ceil=.2))
room(2129.0, "door", [me((-.55, -.7), 20, [(0, "crouch-idle"), (1.0, "stand-calm"), (6.0, "reject")], look=[(0, (-.6, -.9, .4)), (3.6, (.15, -3.3, 1.5))]), maid((-.08, -3.30), 180, [(0, "idle-subtle"), (8.4, "yes")], look=(-.55, -.7, 1.5))], chair=False, place="roomB", cam=Cam(start=(.10, .02, -.1), push=.20), snd=[("breath", .2, 3, .6), ("tick", 0, None, .4)], lv=dict(corridor=1.6, ceil=.25), focus="me")
room(2138.65, "beds", [me((-1.42, -1.55), 90, [(0, "sit-bed-edge")], look=[(0, (.2, -2.7, 1.3)), (2.6, (-.6, -1.5, .2))])], chair=False, place="roomB", cam=Cam(start=(-.04, .02, .05), push=.05, zoom=(.82, .77)), snd=[("door", .1, None, .7), ("breath", .8, 2.4, .8)], lv=dict(corridor=0))

# ---- he follows the hunter
CROWD = lambda: [friend((-2.0, 7.4), 90, [(0, "walk-relaxed", (5.2, 8.6))]), who("man_jacket2", id="p2")((5.6, 9.8), -90, [(0, "walk-relaxed", (-1.4, 10.6))]), who("woman_abaya2", id="p3")((3.6, 12.0), -60, [(0, "walk-female", (.4, 13.8))]), who("man_shirt4", id="p4")((-3.8, 12.6), 60, "idle-talking", look=(-3, 13.4, 1.5)), who("man_hoodie", id="p5")((-3.0, 13.5), -120, "idle-listening", look=(-3.8, 12.6, 1.5))]   # noqa: E731
sh(2185.4, "lot", "yard", Cam(start=(-.02, .0, 2.2), push=.35, hand=.3), [him((-.2, 12.4), -90, [(0, "stand-calm"), (3.6, "walk-formal", (-2.8, 16.2))], look=[(0, (-4, 18, 1.6)), (3.6, None)])] + CROWD(), snd=[("crowd", 0, None, .6), ("silence", 1.6, 2.0, .7), ("low_hit", 4.0, None, .8)], focus="him", lv=dict(neon2=1.6))
sh(2191.8, "lot", "door", Cam(start=(.05, 0, .1), push=.35, hand=.3), [him((-4.2, 17.6), 175, [(0, "walk-formal", (-5.2, 20.6, .12))]), me((-1.6, 15.7), 160, [(0, "stand-calm"), (2.4, "walk-cautious", (-2.4, 16.8))], look=(-5, 20, 1.4))], snd=[("steps", 0, 4, .7), ("dread", 0, None, .5), ("door", 4.8, None, .5)], lv=dict(lobby=.17), focus="him")
tabl(2235.6, [Thing("envelope", at=(-.10, .10, .003), rz=8, tilt=(-90, 0), s_=2.1), Thing("k07_device", at=lambda t: (.14 - .16 * ease((t - 2.0) / 1.0), -.04 + .12 * ease((t - 2.0) / 1.0), .004), rz=lambda t: 40 - 30 * ease((t - 2.0) / 1.0), s_=1.1, emit={"lamp": 0})], "low", Cam(start=(0, .0, .0), push=.12, truck=.03), snd=[("paper", .4, .8, .7), ("knock", 3.0, .3, .6), ("paper", 3.6, .9, .6)], lv=dict(lamp=.75, cold=.9), focus=(0, .04, .02))
RED_ = letter("وادي الصخور الحمراء\nالسادسة مساءً\nبعد يومين من الآن\nسأكون بانتظارك", size=(900, 1000), fs=92, font_="hand", old=.1, top=.16, align="ma", t0=.6, rate=11)
tabl(2242.6, [flat("letter", 0, .02, .003, 3, RED_, s_=(1.0, 1, .74))], "top", Cam(zoom=(.86, .78), aim=(0, .01), hand=.4), snd=[("paper", .2, 5.6, .45), ("dread", 1.0, None, .6)], lv=dict(lamp=.9))
sh(2250.0, "cor", "long", Cam(start=(0, 0, .0), push=.4), [me((.1, 6.4), 0, [(0, "walk-cautious", (.05, 3.6)), (3.4, "walk", (.45, -.4))], look=[(1.2, (.4, 9, 1.5)), (2.8, None)])], snd=[("bell_shop", .2, None, .4), ("steps_wood", .5, 7, .45), ("dread", 0, None, .6)], focus="me")
sh(2258.0, "cor", "door", Cam(start=(.05, .03, .12), push=.18, hand=.4), [me((.46, .55), 65, [(0, "interact"), (2.4, "walk-backwards", (.0, .35))], look=(1.0, .82, 1.4))], things=[Thing("envelope", at=(.985, .82, 1.42), rz=-90, tilt=(0, 4), s_=1.35, show=lambda t: t > .9)], snd=[("silence", 0, 3.4, .7), ("paper", .8, .6, .5), ("breath", 1.6, 1.4, .5)], focus="me")

# ================================================================== the fifth: the red rocks
HX, HY, HZ = -8.3, -11.2, 2.36
sh(2374.0, "rk", "far", Cam(start=(0, 0, .0), push=1.2), snd=[("dread", 0, None, .5), ("dog", 2.6, None, .15)], focus=30.0, join="dip.8", things=[CAR(go(0, 5.4, (22, -.2, 0), (4.0, -.9, 0)), -90, head=.8, **OLD)])
sh(2379.4, "rk", "track", Cam(start=(0, 0, .1), push=.35), [me((3.2, 2.6), -30, [(0, "stand-look-down"), (1.2, "walk", (.6, -1.2))], look=[(0, (4.6, 3.2, .8)), (1.4, None)])], things=[CAR((5.6, 3.6, .02), 210, **OLD)], snd=[("steps_gravel", 1.2, 4, .7), ("cloth", .2, None, .4)], focus="me")
sh(2384.5, "rk", "hide", Cam(start=(0, 0, -.1), push=.3), [me((-7.0, -8.4, .2), 200, [(0, "walk-cautious", (HX + .2, HY - .4, HZ))], look=[(2.0, (3, 0, 0))])], snd=[("steps_gravel", 0, 3.6, .7), ("breath", .6, 3, .5)], focus="me")
COMIC = lambda t: ("comic", lambda: _comic())   # noqa: E731


def _comic():
    """A page of a picture story: panels, no names."""
    im = paper(840, 1180, (236, 226, 200), 4, .2).copy(); d = ImageDraw.Draw(im); r = np.random.default_rng(6)
    for x0, y0, x1, y1, c in ((40, 40, 520, 400, (214, 88, 60)), (540, 40, 800, 400, (72, 120, 158)), (40, 420, 300, 780, (232, 186, 84)), (320, 420, 800, 780, (70, 78, 110)), (40, 800, 800, 1140, (150, 60, 60))):
        d.rectangle((x0, y0, x1, y1), fill=c, outline=(24, 22, 24), width=7); cx, cy = r.integers(x0 + 90, x1 - 90), y1 - 20; d.polygon([(cx - 60, cy), (cx + 60, cy), (cx + 36, cy - 170), (cx - 36, cy - 170)], fill=(28, 26, 32)); d.ellipse((cx - 36, cy - 244, cx + 36, cy - 166), fill=(28, 26, 32)); d.ellipse((x0 + 20, y0 + 16, x0 + 170, y0 + 88), fill=(246, 244, 236), outline=(24, 22, 24), width=4)
    return im


sh(2399.8, "rk", "hide", Cam(start=(.08, -.02, 1.6), push=.2, hand=.2), [me((HX, HY - .5, HZ), 170, [(0, "sit-ground-idle")], look=[(0, (HX + .3, HY + .3, HZ + .5)), (4.4, (3, 0, 0))])], snd=[("paper", 1.0, .6, .5), ("paper", 3.6, .6, .5), ("insects", 0, None, .3)], focus="me")
ARR = lambda t: go(.3, 6.2, (30, .3, 0), (3.4, .2, .02))(t)   # noqa: E731
SUV = lambda at=(3.4, .2, .02), rz=290, **k: TRUCK(at, rz, **k)   # noqa: E731
sh(2406.5, "rk", "track", Cam(start=(.05, .0, -.1), push=.3), things=[SUV(ARR, turn(4.6, 6.2, 270, 290), head=1.0, tail=.6)], snd=[("car", .8, 5.6, .8), ("dread", 1.0, None, .8)], focus=(4, .4, .9), over=[label("الثانية والنصف", "بعد منتصف الليل", S(2407.2), S(2411.4))])
sh(2454.1, "rk", "hide", Cam(start=(0, 0, .5), push=.4, hand=.3), [me((HX, HY - .1, HZ), 175, [(0, "crouch-idle")], look=(3, 0, 0)), him((3.0, -1.4), 0, [(0, "stand-calm"), (3.2, "stand-hands-pockets")], look=(-2, -4, 1.5))], things=[SUV(head=lambda t: 1.0 if t < 2.4 else 0.0)], lv=dict(lamps=lambda t: 1.0 if t < 2.4 else 0.0), snd=[("power_down", 2.4, .8, .4), ("door", 3.2, None, .4), ("heartbeat", 2.6, 4, .5)], focus=(2.6, -1, .6))
sh(2459.3, "rk", "track", Cam(start=(-.05, .02, .35), push=.25), [him((2.6, -1.5), -40, [(0, "walk-suitcase", (.8, -2.0)), (3.0, "stand-calm")], look=[(2.4, (-6, -9, 2.2))], hold={"hand_r": "suitcase"})], things=[SUV()], snd=[("steps_gravel", 0, 2.8, .8), ("dread", 0, None, .7)], focus="him")
GA = S(2485.6) - (S(2480.0) - .2)
sh(2479.9, "rk", "hide", Cam(start=(.03, -.03, 1.2), push=.25, hand=.4), [me((HX, HY - .1, HZ), 175, "crouch-idle", look=(3, 0, 0)), him((1.4, -1.9), -120, [(0, "stand-calm")], look=[(0, (8, 8, 1)), (4.0, (6, -6, 1))])], things=[SUV()], snd=[("silence", 2.6, 2.8, .8), ("breath", 1.4, 1.6, .5), ("gun", GA, None, .6), ("birds", GA + .3, 1.6, .5)], lamps=[dict(kind="POINT", loc=(HX + .9, HY + .9, HZ + .8), col=(1.0, .78, .5), energy=lambda t: 120 * flash(GA)(t), size=.1, group="shot")], focus=(1.8, -1.6, .8))
sh(2486.9, "rk", "track", Cam(start=(.02, .0, .2), push=.15, hand=1.0), [him((1.6, -1.8), -100, [(0, "stand-calm"), (.25, "run-stealth", (4.5, -1.15)), (.9, "crouch-idle")], look=[(0, (-6, -9, 2))])], things=[SUV()], snd=[("knock", .0, .4, 1.0), ("glass", .1, None, .5), ("steps_gravel", .4, 2, .8)], focus="him")
sh(2490.6, "rk", "edge", Cam(start=(.0, .0, .2), push=.2, hand=.9), [me((-4.4, 3.4, .05), 100, [(0, "run-stealth", (3.4, 6.2, .1))])], snd=[("run", 0, 2.4, .7), ("breath", .6, 3, .7)], focus="me")
sh(2504.3, "rk", "track", Cam(start=(.12, .03, .7), push=.12, hand=.4), [him((4.5, -1.15), -60, [(0, "crouch-idle")], look=[(0, (-6, -9, 2.4)), (1.8, (0, 8, 1.2))])], things=[SUV()], snd=[("breath", .2, 2, .6), ("heartbeat", 0, 4, .7)], focus="him")
sh(0, "rk", "far", Cam(start=(.05, .02, .5), push=.8), at=S(2508.2) + .1, things=[SUV()], lv=dict(sky=(.07, .08, .14)), lamps=[dict(kind="POINT", loc=(-3.5, 5.0, .9), col=(1.0, .78, .5), energy=lambda t: 1200 * flash(.45)(t), size=.1, group="shot")], snd=[("gun", .45, None, .8), ("silence", .9, 1.6, .8), ("birds", 1.0, 2.4, .5)], focus=20.0)
sh(2524.8, "rkE", "track", Cam(start=(-.02, .0, .0), push=.25), [me((-.5, -3.0), 120, [(0, "walk-cautious", (.60, -2.20)), (2.8, "stand-calm")], look=(3.5, -1.4, .7)), him((3.5, -1.40), 20, "sit-ground-idle", look=(.6, -2.2, 1.6))], things=[SUV()], snd=[("steps_gravel", 0, 2.8, .7), ("breath", 1.4, 3, .6)], focus="me", lv=dict(sky=(.16, .15, .22), sun=0, moon=.8))
sh(2529.5, "rkE", "track", Cam(start=(.30, -.04, .75), push=.20, zoom=(.90, .86)), [him((3.5, -1.40), 20, "sit-ground-idle", look=[(0, (3.6, -2.8, .3)), (1.0, (.6, -2.2, 1.6))]), me((.60, -2.20), 106, "stand-calm", look=(3.5, -1.4, .8))], things=[SUV()], snd=[("breath", .3, 2, .6), ("dread", 0, None, .5)], focus="him", lv=dict(sky=(.18, .16, .23), sun=0, moon=.8))
ride(2541.2, "back", [me(DRV, 180, "driving", lift=SC), him(PAS, 180, "sit-calm", lift=SC, look=(.5, 3, 1.0), lean=6)], Cam(push=.12, hand=.5), speed=8, kind="way", snd=[("door_slam", .2, None, .6)], lv=dict(day=(.24, .18, .20)), focus="him")
ride(2556.4, "front", [me(DRV, 180, "driving", lift=SC), him(PAS, 180, "sit-calm", lift=SC, look=[(0, (.5, 3, 1.0)), (3.0, (-.4, .8, 1.1))])], Cam(start=(0, 0, -.06), push=.08, hand=.7), speed=14, kind="way", snd=[("wind", 0, None, .3)], lv=dict(day=(.24, .18, .20)), focus="him")
BR = (2.4, 4.6, .02)                                             # the car at the brink
sh(2563.4, "rkE", "edge", Cam(start=(0, 0, 0), push=.4), things=[SUV(go(0, 4.6, (-2.4, -4.6, 0), BR), turn(1.0, 4.0, 150, 180), head=.8, tail=lambda t: .5 + 1.0 * (t > 3.2))], snd=[("car", 0, 4.6, .6), ("brakes", 4.0, .7, .3)], focus=(2, 4, 1))
DUSK = dict(day=(.40, .29, .29), moon=.6, **{"pass": (.10, .05, .03)})
ride(2591.6, "front", [him(PAS, 180, [(0, "sit-calm")], lift=SC, look=[(0, (.4, 4, 1.2)), (1.8, (-.4, .8, 1.15))]), me(DRV, 180, "sit-calm", lift=SC, look=[(0, (.36, .4, 1.1))])], Cam(start=(.075, .0, -.15), push=.03, hand=.2, zoom=(.94, .92)), speed=0, kind="way", place="park", lv=DUSK, snd=[("wind", 0, None, .4), ("silence", .2, 1.0, .5)], focus="him")
ride(2597.2, "front", [him(PAS, 180, [(0, "sit-calm")], lift=SC, look=[(0, (-.4, .8, 1.15)), (3.6, (.4, 4, 1.2))])], Cam(start=(-.19, .0, -.08), push=.10, hand=.2, aim=(-.075, 0), zoom=(.80, .77)), speed=0, kind="way", place="park", lv=DUSK, snd=[("wind", 0, None, .4)], focus="him")
chess(2602.45, "low", white=(-.8, .3), red=lambda t: (.8, .3, 0), cam=Cam(start=(.02, .0, .28), push=.10), place="tabD", lamp=dict(lamp=.45), snd=[("tick", 0, None, .4), ("low_hit", 2.0, None, .5)])
sh(2614.0, "rkE", "edge", Cam(start=(-.05, .02, 2.0), push=.3), [me((-.6, 4.4), 120, "stand-calm", look=(2.4, 4.6, 1.2))], things=[SUV(BR, 180)], snd=[("wind", 0, None, .4)], focus="me")
ride(2621.6, "front", [him(PAS, 180, [(0, "sit-calm")], lift=SC, look=[(0, (.4, 4, 1.2))])], Cam(start=(-.21, .01, -.10), push=.08, hand=.1, aim=(-.075, 0), zoom=(.74, .70)), speed=0, kind="way", place="park", lv=DUSK, snd=[("wind", 0, None, .5), ("tick", 0, None, .3)], focus="him")
FALL = lambda t: ease(max(t - 2.6, 0) / 3.4) ** 2   # noqa: E731
sh(2631.8, "rkE", "edge", Cam(start=(.04, .03, -.1), push=.25, hand=.2), [me((-2.4, 3.0), 120, "stand-calm", look=(2.6, 8, .8))], things=[SUV(lambda t: (2.4 + .3 * FALL(t), 4.6 + 9.0 * FALL(t), .02 - 9.0 * max(FALL(t) - .42, 0) ** 1.5), 180, tilt=lambda t: (24 * max(FALL(t) - .42, 0) / .58, 0), tail=1.0, head=.8, show=lambda t: FALL(t) < .985)], snd=[("engine_start", .6, None, .6), ("car", 2.4, 3.4, .9), ("silence", 5.8, 1.0, .9)], focus="me")
sh(0, "rkE", "far", Cam(start=(0, .02, .3), push=.5), [me((.6, 4.2), 180, "stand-calm", look=(1, 20, -6))], at=S(2638.7) + .25, lamps=[lambda t: dict(kind="POINT", loc=(2.4, 15.0, -7.0), col=(1.0, .46, .16), energy=0.0 if t < .7 else 42000 * math.exp(-(t - .7) / 1.1) + 7000 * fire(1.0, 5)(t), size=2.0, group="boom")], snd=[("boom", .7, None, .7), ("birds", 1.2, 2.4, .5), ("wind", 0, None, .4)], focus="me")
sh(2647.7, "rkE", "edge", Cam(start=(.10, .02, .9), push=.35), [me((1.2, 5.4), 200, [(0, "stand-calm"), (4.4, "walk", (-3.2, 2.0))], look=[(0, (3, 20, -4)), (4.4, None)])], lv=dict(sky=(.62, .50, .50), sun=(.8, .5, .36), city=.4), snd=[("birds", 1, 4, .4), ("steps_gravel", 4.4, 2.6, .5)], focus="me")

# ---- six days later
cafe(2654.8, "cafeN", "wide", cam=Cam(start=(.05, .02, .15), push=.35), look=[(0, (.66, 1.5, .9)), (3.0, (-2.6, .4, 1.2)), (5.0, (.66, 1.5, .9))], snd=[("rain", 0, None, .3), ("typing", .4, 2.2, .4)], join="dip.6")
chess(2661.8, "low", white=(-1.5, .5), red=(1.5, .5), more=[(2.5, 1.5), (2.5, -.5), (3.5, .5), (1.5, 2.5), (.5, 3.5), (3.5, 2.5)], cam=Cam(start=(0, .02, -.05), push=.14, truck=-.03), lamp=dict(lamp=keys((0, .15), (3.2, .5)), cold=1.2), snd=[("dread", 0, None, .9), ("low_hit", 3.0, None, .5)])
PEOPLE = lambda: [him((.35, .6), 175, "stand-calm", look=[(0, (6, 0, 1.6)), (3.0, "camera")], id="q1"), who("man_shirt4", id="q2")((1.9, -1.4), 170, "stand-hands-pockets", look=[(0, (-6, 0, 1.6)), (3.7, "camera")]), who("man_suit3", id="q3")((-1.5, -.9), 175, "stand-calm", look=[(0, (5, 4, 1.4)), (4.2, "camera")]), who("man_jacket2", id="q4")((-3.6, -2.2), 90, [(0, "walk-relaxed", (-.4, -3.0)), (4.3, "stand-calm")], look=[(4.4, "camera")])]   # noqa: E731
sh(2677.1, "x", "front", Cam(start=(.08, .10, .0), push=.40, hand=.3), PEOPLE(), snd=[("crowd", 0, None, .5), ("dread", 0, None, .7), ("silence", 3.0, 2.0, .6)], focus="q1", lv=dict(red=.7))
WAIT = lambda **k: CAR((-3.5, -2.9, 0), 180, .8, 1.3, id="mine", tint={PAINT: RUST}, **k)   # noqa: E731
sh(2695.6, "xE", "wheel", Cam(start=(-.02, .02, .15), push=.25), things=[WAIT()], snd=[("birds", 1, 3, .2), ("tick", 2, None, .3)], focus=5.0)
sh(2701.4, "xE", "signal", Cam(start=(.05, .02, .3), push=.3), things=[WAIT(), CAR(go(3.6, 6.8, (-26, 6.2, 0), (24, 6.2, 0)), 90, .8, .8, id="lady_car", tint={PAINT: PALE})], snd=[("car", 3.4, 3.4, .6)], focus=8.0)
CR = S(2716.6) - (S(2708.6) - .2)
sh(2708.6, "xE", "front", Cam(start=(-.05, .02, .2), push=.25, hand=.3), [], things=[WAIT(), CAR(lambda t: (18 - 17 * min(max(t - CR + 2.2, 0) / 2.2, 1), 7.0, 0) if t < CR else (1.0, 7.0, -60), -90, 1.0, .5, id="lady_car", tint={PAINT: PALE})], snd=[("car", 2.0, 5.6, .5), ("riser", CR - 2.6, 2.6, .7), ("brakes", CR - .8, .8, .9), ("glass", CR, None, 1.0), ("boom", CR, None, .7), ("silence", CR + .6, .9, .8)], focus=7.0, fade=lambda t: 1.0 if t < CR else max(0.0, 1 - (t - CR) / .10))
WRECK = CAR((1.4, 6.6, .92), 60, .7, .8, tilt=(0, 96), id="wreck", tint={PAINT: PALE})   # on its side
sh(2717.4, "xE", "over", Cam(start=(-.05, -.02, .5), push=.4), things=[WAIT(), CAR((-1.5, .8, .9), 70, .7, .8, tilt=(0, 96), id="wreck", tint={PAINT: PALE})], snd=[("glass", .4, 1.4, .5), ("horn", .3, 4, .35), ("power_down", 1.0, 1.6, .4)], focus=8.0, haze=.022)
sh(2724.7, "xE", "wheel", Cam(start=(.08, .03, .7), push=.35, hand=1.0), [me((-3.0, -1.4), 170, [(0, "sprint", (-1.8, 3.4)), (1.2, "crouch-idle")], look=(-1.2, 5.2, .9))], things=[WAIT(), CAR((-1.0, 5.6, .9), 80, .7, .8, tilt=(0, 96), id="wreck", tint={PAINT: PALE})], snd=[("run", 0, 1.3, .9), ("breath", 1.0, 3, .7), ("horn", 0, 4, .25)], focus="me", haze=.02)
sh(2737.4, "xE", "front", Cam(start=(.02, -.05, .8), push=.30, hand=.3), [me((-2.6, .1), 80, [(0, "jog", (-1.05, .45)), (.75, "idle-talking")], look=(.8, .7, 1.4)), who("woman_abaya2", id="lady")((.95, .75), -70, "idle-hurt", look=[(0, (.0, 2.4, .4)), (2.2, (-1.1, .4, 1.5))])], things=[CAR((2.7, -2.4, .9), 100, .5, .8, tilt=(0, 96), id="wreck", tint={PAINT: PALE})], lamps=BEACON((6, 6, 2.6), 300), snd=[("horn", 0, 2, .12), ("breath", 1.0, 2, .5), ("dread", 3.0, None, .6)], focus="me", haze=.018, lv=dict(red=.5))
sh(2838.2, "xE", "row", Cam(start=(.05, 0, .5), push=.25), [cop((2.6, -1.6), -100, [(0, "walk-formal", (-.6, -1.4))], look=(-5, -1, 1.5))], lamps=BEACON((6, 2, 2.6), 900), snd=[("steps", 0, 4, .9), ("silence", .2, 1.4, .4)], focus="cop", haze=.012)
TALK = [(-1.5, .2), (.0, .9)]                                    # he, the policeman
FAC = lambda a, b: math.degrees(math.atan2(b[0] - a[0], -(b[1] - a[1])))   # noqa: E731
MP, CP = TALK
MEP = lambda do="idle-listening", lk=None, f=None: me(MP, FAC(MP, CP) if f is None else f, do, look=lk or (*CP, 1.65))   # noqa: E731
COPP = lambda do="idle-talking", lk=None: cop(CP, FAC(CP, MP), do, look=lk or (*MP, 1.6))   # noqa: E731
sh(2855.2, "xE", "front", Cam(start=(.10, .02, .55), push=.18), [MEP("idle-talking"), COPP("idle-listening")], lamps=BEACON((6, 2, 2.6), 900), snd=[("paper", .8, .6, .4), ("crowd", 0, None, .15)], focus="me", lv=dict(red=.6))
sh(2880.3, "xE", "over", Cam(start=(.0, .0, .5), push=.35), [MEP("idle-talking"), COPP("stand-calm")], things=[WAIT()], lamps=BEACON((6, 2, 2.6), 900), snd=[("paper", 1.0, .6, .3)], focus="cop")
sh(2885.2, "xE", "wheel", Cam(start=(.03, .18, 1.0), push=.2), [cop((-1.2, .8), -20, [(0, "stand-calm")], look=(-3.8, -4, 1.7)), me((-2.6, -1.2), 160, [(0, "stand-calm"), (4.4, "walk", (-3.9, -3.6))], look=[(0, (-1.2, .8, 1.6)), (4.4, None)])], lamps=BEACON((6, 2, 2.6), 900), snd=[("silence", .4, 2.6, .5), ("steps", 4.5, 2, .7)], focus="cop")
sh(2892.2, "xE", "row", Cam(start=(-.02, .03, 1.1), push=.25), [me((-1.4, -1.6), -100, [(0, "walk", (-2.4, -1.8)), (1.2, "stand-calm"), (2.0, "look-over-shoulder")], look=[(3.0, (2, -1, 1.6))]), cop((1.7, -1.0), -100, "idle-talking", look=(-2.4, -1.8, 1.6))], lamps=BEACON((7, 2, 2.6), 900), snd=[("steps", 0, 1.2, .7), ("dread", 3.4, None, .5)], focus="me")
sh(2908.2, "xE", "front", Cam(start=(-.06, .0, .25), push=.25), [me((-1.0, 2.0), 0, [(0, "walk", (-1.5, 3.0)), (4.4, "stand-calm")]), cop((.4, -.6), 0, [(0, "stand-hands-pockets")], look=(-1.4, 3, 1.6))], lamps=BEACON((6, -4, 2.6), 900), snd=[("steps", 0, 4.4, .7), ("silence", 5.0, 1.0, .7)], focus="me")
sh(2914.6, "xE", "wheel", Cam(start=(.02, .30, 2.6), push=.35), [cop((-1.9, -.3), -30, [(0, "stand-hands-pockets")], look=[(0, (-6, -7, 1.6))])], lamps=BEACON((3, 5, 2.6), 900), snd=[("dread", 0, None, .9), ("low_hit", 3.4, None, .7)], focus="cop")
sh(2921.7, "xE", "row", Cam(start=(.10, .16, 2.4), push=.25, hand=.4), [me((-2.6, -1.7), -100, "stand-calm", look=[(0, (-7, -2, 1.4))])], lamps=BEACON((3, 2, 2.6), 700), snd=[("silence", 0, 1.6, .9), ("heartbeat", .6, 5, 1.0), ("breath", 2.0, 2, .7)], focus="me")
sh(2927.1, "xE", "front", Cam(start=(.02, .02, .5), push=.18, hand=.2), [me((-1.35, 2.9), 170, "stand-calm", look=[(0, (-1.5, 9, 1.4)), (3.2, (-.4, 6, 1.5))]), cop((.6, -.4), 160, "stand-hands-pockets", look=(-1.2, 3, 1.6))], lamps=BEACON((6, -4, 2.6), 900), snd=[("heartbeat", 0, 5, .6)], focus="me")
sh(2932.6, "xE", "wheel", Cam(start=(.05, .32, 3.1), push=.22), [cop((-1.9, -.3), -25, "idle-talking", look=(-6, -7, 1.6))], lamps=BEACON((3, 5, 2.6), 900), snd=[("dread", 0, None, .6)], focus="cop")
chess(2937.6, "low", white=(-.9, .5), red=lambda t: (1.0, .0, 84), cam=Cam(start=(-.04, 0, .20), push=.12), lamp=dict(lamp=.4, cold=1.2), snd=[("tick", 0, None, .5), ("low_hit", 1.2, None, .5)])
sh(2943.2, "xE", "over", Cam(start=(0, .0, .0), push=.5), [me((-2.4, -.6), -30, "stand-calm", look=(-6, -8, 1.4)), cop((-.4, 1.8), -40, [(0, "walk-formal", (-1.4, .6))], look=(-2.4, -.6, 1.6))], things=[WAIT()], lamps=BEACON((5, 4, 2.6), 900), snd=[("steps", 0, 1.8, .7), ("dread", 0, None, .9)], focus="me")
sh(2973.4, "xE", "row", Cam(start=(.02, .16, 2.1), push=.18, hand=.3), [me((-2.6, -1.7), -100, "stand-calm", look=(-7, -2, 1.4)), cop((-.8, -1.0), 90, [(0, "walk-formal", (6.0, -.4))])], lamps=BEACON((6, 2, 2.6), 700), snd=[("steps", 0, 5.4, .8), ("heartbeat", 0, 5, .7)], focus="me")
sh(2979.7, "xE", "over", Cam(start=(.0, .0, .7), push=-.4), [me((-2.4, -.6), -30, "stand-calm", look=(-6, -8, 1.4))], things=[WAIT(), CAR(lambda t: (3.4 + 22 * ease(max(t - 1.8, 0) / 4) ** 2, 3.0, 0), 90, 1.0, 1.0, id="pcar", tint={PAINT: (.5, .6, .9)})], snd=[("door_slam", .6, None, .9), ("engine_start", 1.2, None, .5), ("car", 1.9, 3, .5)], focus="me")

# ---- they are everywhere
def _mad(n, t):
    """The computer goes mad: windows open by themselves, torn lines."""
    im = Image.new("RGB", (1024, 640), (16, 18, 26)); d = ImageDraw.Draw(im); r = np.random.default_rng(5)
    for i in range(min(n, 12)):
        x, y = r.integers(-40, 760), r.integers(-20, 460); d.rectangle((x, y, x + 330, y + 210), fill=(214, 218, 224), outline=(60, 64, 74), width=3); d.rectangle((x, y, x + 330, y + 34), fill=(70, 96, 140) if i % 3 else (170, 52, 44)); [d.rounded_rectangle((x + 20, y + 60 + 32 * j, x + 20 + int(r.integers(90, 280)), y + 74 + 32 * j), 5, fill=(150, 156, 166)) for j in range(4)]
    a = np.asarray(im).copy(); q = np.random.default_rng(t)
    for _ in range(9 if t % 5 < 3 else 2):
        y = int(q.integers(0, 610)); a[y:y + int(q.integers(4, 30))] = np.roll(a[y:y + 1], int(q.integers(-160, 160)), 1)
    return Image.fromarray(a)


MAD = lambda t: (f"mad{int(t * 12)}", lambda: _mad(int(t * 1.8), int(t * 12)))   # noqa: E731
sky_out = lambda v="d": Pic(fixed(f"sky{v}", lambda: Image.new("RGB", (8, 8), {"d": (212, 220, 228), "n": (30, 44, 84)}[v])), at=(.75, 3.3, 1.7), size=(6, 4), rz=180, emit=2.4 if v == "d" else .5)   # noqa: E731
room(2992.2, "desk", [DESKM([(0, "sit-desk-type"), (3.2, "sit-calm")], look=[(0, (.34, 2, .95))])], MAD, place="roomD", cam=Cam(push=.30, hand=.3), snd=[("typing", .1, 1.4, .5), ("glitch", 2.4, .8, .7), ("glitch", 4.2, .6, .7), ("beep", 5.0, None, .5), ("beep", 5.3, None, .5)], join="dip.6")
scr(3001.0, message("نحن نراقبك.\nنحن في كل مكان.", t0=4.0, rate=10, fs=92, col=(255, 86, 66)), cam=Cam(start=(0, 0, .02), push=.14, hand=.3), snd=[("glitch", .2, .7, .8), ("silence", 2.6, 1.4, .7), ("typing", 4.0, 2.8, .5), ("dread", 3.6, None, .9)])
cafe(3026.2, "cafeN", "table", cam=Cam(start=(.05, .03, .75), push=.18), look=[(0, (.66, 1.5, .9)), (2.6, (1.8, 3.6, 1.2))], snd=[("typing", .2, 2.0, .4), ("rain", 0, None, .4)], join="dip.6")
sh(3072.7, "lot", "yard", Cam(start=(.10, .02, .9), push=.4, hand=.4), [me((6.2, 6.4), 110, [(0, "walk-relaxed", (3.2, 8.4)), (3.6, "stand-calm")], look=[(2.4, (-1.6, 15.6, 1.6))]), him((-1.4, 15.8), 10, "stand-calm", look=(3.2, 8.4, 1.6))], snd=[("steps", 0, 3.2, .7), ("silence", 3.4, 1.6, .7), ("low_hit", 3.8, None, .7)], focus="me")
room(3081.4, "door", [me((.1, -3.6), 180, [(0, "sprint", (.0, -1.0)), (.7, "walk-cautious", (-.5, .2))], look=[(1.4, (-1.6, 3, 1.5))])], chair=False, place="roomB", cam=Cam(start=(-.05, .0, .1), push=.1, hand=.9), snd=[("door_slam", .1, None, .9), ("run", 0, .6, .7), ("breath", .7, 3, .9)], lv=dict(corridor=lambda t: 1.2 if t < .7 else 0.0))
sh(3085.0, "lot", "window", Cam(start=(.03, .01, .55), push=.30, hand=.4), [me((-.75, -.85, R0), 170, [(0, "walk-cautious", (-.45, -.60, R0)), (.8, "stand-calm")], look=(1.4, 13, 1)), him((1.6, 14.2), 0, "stand-calm", look=(0, 0, 4.6))], snd=[("cloth", .6, None, .7), ("heartbeat", 1, 6, .8), ("silence", 3.2, 1.0, .5)], focus=14.0)
sh(3092.2, "lot", "tele", Cam(start=(-.02, .0, .3), zoom=(.86, .80), hand=.5), [him((1.9, 14.6), 0, [(0, "stand-calm"), (1.6, "idle-talkingphone"), (4.8, "walk-formal", (-2.0, 18.4))], look=[(0, (0, 0, 4.6)), (4.6, None)], hold={"hand_r": "phone"})], snd=[("dread", 0, None, .7), ("steps", 4.8, 1.8, .4)], focus="him")
room(3128.9, "beds", [me((-1.42, -1.55), 90, "sit-bed-edge", look=[(0, (-.6, -1.5, .2)), (3.4, (.6, .4, 1.5))])], chair=False, place="roomB", cam=Cam(start=(.02, .02, .05), push=.06, zoom=(.79, .73)), snd=[("tick", 0, None, .6), ("rain", 0, None, .3)])
MEMORY = dict(grade=dict(punch=1.05, sat=.35, shadow=(.92, 1.0, 1.10), light=(1.06, 1.02, .94)), bed=True)
WOMAN = lambda at, f, do, **k: lady(at, f, do, **k)   # noqa: E731
office(3134.5, "wide", cam=Cam(push=.10, zoom=(.90, .80), aim=(.1, .10)), more=[WOMAN((3.4, 2.95), -90, [(0, "walk-female", (-3.0, .95))], look=[(2.0, (0, -.5, 1.2))])], snd=[("reverse", 0, .6, .5), ("steps", .3, 6, .4)], focus="lady", expose=.85, lv=dict(panels=.7), **{k: v for k, v in MEMORY.items() if k != "bed"})
office(3141.7, "aisle", [(0, "sit-calm")], cam=Cam(start=(.0, .02, .5), push=.35), look=[(0, (0, .3, 1.05)), (1.4, (-.7, -2.1, 1.5)), (4.6, (.6, 1.2, 1.2))], more=[boss((-1.45, -1.40), 130, "idle-talking", look=(-.6, -2.2, 1.5)), WOMAN((-.62, -2.22), -50, [(0, "idle-listening"), (4.4, "stand-calm")], look=[(0, (-1.45, -1.40, 1.6)), (4.4, "camera")])], snd=[("low_hit", 4.6, None, .7), ("dread", 2.0, None, .6)], focus="me", **{k: v for k, v in MEMORY.items() if k != "bed"})
room(3162.9, "screens", [], page("", ["…"], t0=99, bg=(6, 6, 8)), chair=False, place="roomB", cam=Cam(start=(-.26, .02, .02), push=.14), snd=[("typing", .1, 2.4, .5), ("glitch", 3.6, .5, .7), ("silence", 4.4, 1.0, .6)], focus=(.34, 2.0, .9))
scr(3169.0, message("نحتاج للتحدث.\nغدا، العاشرة ليلا.\nتعال بمفردك.", t0=2.4, rate=8, fs=82, col=(236, 238, 242)), cam=Cam(start=(0, 0, .03), push=.18), snd=[("typing", 2.2, 5.6, .5), ("dread", 1.0, None, .8)])

# ---- the last appointment
sh(3193.4, "pk", "wide", Cam(start=(0, 0, 0), push=.8), [me((.25, -4.6), 180, [(0, "walk-relaxed", (.15, .4))])], snd=[("steps_gravel", 0, 5.6, .7), ("wind", 0, None, .3)], focus="me", join="dip.8", lv=dict(moon=1.3))
sh(3199.3, "pk", "bench", Cam(start=(0, .06, -.2), push=.22), [me((.75, 1.55), 150, [(0, "stand-calm")], look=[(0, (1.3, 2.3, .6)), (1.8, (0, 12, 1.4))])], snd=[("insects", 0, None, .3), ("tick", 0, None, .3)], focus="me")
LAST = S(3203.2) - .2
sh(3203.2, "pk", "wide", Cam(start=(.02, .02, .5), push=.45), [me((.15, .4), 180, "stand-calm", look=(-.2, 14, 1.5)), him((-.25, 12.6), 0, "stand-calm", look=(.1, 0, 1.5)), who("man_suit3", id="u2")((.75, 14.2), 0, "stand-calm", look=(.1, 0, 1.5), tint={"suit": (.35, .4, .6)}), who("man_suit", id="u3")((-1.0, 15.4), 0, "stand-calm", look=(.1, 0, 1.5))], snd=[("dread", 0, None, .8), ("low_hit", 2.0, None, .7), ("silence", 3.0, 1.8, .6)], focus=lambda t: 8.0 + 9.0 * ease((t - 1.0) / 1.6), lv=dict(moon=1.4))
END = S(3205.0) + 3.2
sh(0, "tabD", "low", Cam(start=(.0, .02, -.10), push=.20, truck=.04), at=END, things=[Thing("k07_pawn_white", at=(-.125, .07, .004), s_=1.25)], pics=[Pic(board(), at=(0, .04, .002), size=(.62, .62), tilt=(-90, 0))], lv=dict(lamp=keys((0, .5), (3, .35), (13, .22)), cold=.9), focus=(-.125, .07, .05), snd=[("tick", 0, None, .4), ("rain", 0, None, .25)], join="dip1.0")

A = lambda x: S(x)   # noqa: E731
FILM = dict(id="k07", audio="data/film3d/films/k07/voice.wav", clean="data/film3d/voice/hitman.wav", cut=CUT, duration=END + 13.9, shots=shots, over=[
    title("استأجرت قاتلي", "قصة خيالية مشوّقة", TI + .45, TI + 4.3), note("قصة خيالية كما رواها صاحبها · إعادة تمثيل بالرسوم المتحركة", D0 + .5, D0 + 6.8),
    label("الرسالة الأولى", "لاس فيغاس", S(56.6), S(61.6)), label("قبل أربعة أسابيع", "المكتب", S(71.8), S(76.6)), label("اليوم الأخير", "في العمل", S(264.8), S(268.8)),
    label("الرسالة الثانية", "مقهى آخر", S(386.9), S(391.4)), label("الحادية عشرة ليلا", "على بعد نصف ميل من بيتي", S(517.0), S(522.4)), label("العاشرة ليلا", "الليلة التالية", S(583.0), S(587.6)), label("صباح اليوم التالي", "مصلحة السيارات", S(733.0), S(737.6)),
    label("الرسالة الثالثة", "مقهى ثالث", S(906.0), S(908.9)), label("الفندق الأول", "", S(919.4), S(923.6)), label("الفندق الثاني", "", S(969.0), S(973.0)), label("بعد ساعتين", "", S(1034.6), S(1038.6)),
    label("الرسالة الرابعة", "بعد أسبوع", S(1668.6), S(1673.8)), label("الحادية عشرة ليلا", "", S(1875.2), S(1879.6)), label("وادي الصخور الحمراء", "قبل الموعد بليلة", S(2374.8), S(2379.2)), label("بعد ستة أيام", "", S(2655.6), S(2660.4)),
    label("الرسالة الأخيرة", "", S(3026.6), S(3031.6)), brand(until=1e9), end(END + 1.0)])
FILM["cover"] = Shot(0, "red_crossing", "front", cam=Cam(start=(-.02, .10, .2), hand=0, zoom=(.70, .70), aim=(-.22, .26)), actors=[him((-.30, 3.75), 172, "idle-talkingphone", look=(-1.3, 7.0, 1.55), hold={"hand_r": "phone"})], things=CROSS(), levels={**PL["x"][1], "shop": .55}, aperture=.55, focus="him", lamps=[dict(kind="POINT", loc=(-2.4, 5.2, 2.2), col=(1.0, .80, .62), energy=60, size=.4, group="shot")], **PL["x"][2])
