"""k04 « ليلة في المقبرة » (recording horror_cemetery). Times = seconds of the recording. No private name on any picture; the girl of the fog is only seen from behind, far, before the teller learns what she is; after that only her voice, empty places, a door, footprints."""
from pictures import *
from props_k04 import AHEAD, BEHIND, drive, flames, footprints, friends, moon_clouds, stain
from script import *
from texts import *
from voice import Cut

HOOK = [(421.1, 428.4), .5, (510.05, 519.35), .6, (1205.6, 1209.9), 4.6]
CUT = Cut(HOOK + [(33.3, 246.2), (247.35, 409.75), 1.5, (420.95, 807.35), (814.55, 900.95), (906.5, 1283.77), (1285.55, 1392.2), (1453.4, 1454.98), (1459.5, 1469.15), .3, (1496.1, 1499.65), (1502.8, 1668.6), 1.0,
                  (1670.9, 1716.8), (1723.3, 1756.35), 2.6, (1761.9, 1781.95)], lead=1.6)
S = lambda x: CUT.at(x, 1)   # noqa: E731  (a piece used twice: its place in the story, not in the hook)
H = lambda x: CUT.at(x, 0)   # noqa: E731

# ------------------------------------------------------------------ people
RED = {"hoodie": (1.05, .20, .17), "pocket": (7, 1.3, 1.0), "hood": (7, 1.3, 1.0), "hood lining": (5, .9, .7), "hoodie hem": (1.5, .28, .22)}


def who(name, **d):
    def f(at, face=0, do="idle-subtle", look=None, **k):
        return Actor(name, at=at, face=face, do=do, look=look, **{**d, **k})
    return f


hero, winter, A_, B_ = who("man_teen", id="hero"), who("man_hoodie2", id="hero", tint=RED), who("man_shirt", id="a"), who("man_shirt2", id="b")
guide, cousin, faqih, mother, father = who("man_jacket2", id="guide"), who("man_thobe2", id="cousin"), who("man_old", id="faqih"), who("woman_scarf2", id="mother"), who("man_thobe3", id="father")
girl, thief1, thief2, waiter = who("woman_abaya3", id="girl"), who("man_hoodie", id="t1"), who("man_hoodie3", id="t2"), who("man_shirt3", id="waiter")
PHONE = {"hand_r": "phone"}
N = lambda *a: [(k, 0, None, g) for k, g in a]   # noqa: E731

# ------------------------------------------------------------------ the light of the places
nightsky = (.012, .022, .05)
PL = {
    "campD": ("forest_camp", dict(sky=1, sun=1, fire=.0, tent=0, moon=0), dict(haze=.005, haze_col=(.30, .35, .40)), N(("forest", .6), ("wind", .3))),
    "campE": ("forest_camp", dict(sky=(.40, .33, .36), sun=(.9, .55, .35), fire=fire(.35), tent=.5, moon=0), dict(haze=.010, haze_col=(.22, .15, .12)), N(("forest", .5), ("fire", .4))),
    "campN": ("forest_camp", dict(sky=nightsky, sun=0, fire=fire(1.0), tent=1, moon=.28), dict(haze=.012, haze_col=(.006, .010, .02)), N(("fire", .7), ("insects", .45), ("night", .4))),
    "fogD": ("forest_fog", dict(sky=(.85, .88, .92), sun=1.0, moon=0), dict(haze=.006, haze_col=(.34, .36, .36)), N(("forest", .6), ("wind", .3))),
    "fogM": ("forest_fog", dict(sky=(.7, .75, .8), sun=.35, moon=0), dict(haze=.045, haze_col=(.30, .33, .36)), N(("wind", .6))),
    "fogF": ("forest_fog", dict(sky=(.55, .60, .66), sun=.15, moon=0), dict(haze=.085, haze_col=(.22, .25, .29)), N(("wind", .6), ("dread", .3))),
    "fogE": ("forest_fog", dict(sky=(.20, .26, .34), sun=0, moon=.15), dict(haze=.085, haze_col=(.075, .098, .135)), N(("wind", .55), ("dread", .45))),
    "fogN": ("forest_fog", dict(sky=(.08, .12, .18), sun=0, moon=.30), dict(haze=.075, haze_col=(.024, .038, .062)), N(("night", .5), ("dread", .45))),
    "cemD": ("old_cemetery", dict(sky=(.6, .6, .65), sun=.8, moon=0, lamp=0), dict(haze=.035, haze_col=(.30, .27, .24)), N(("wind", .6), ("dread", .3))),
    "cemN": ("old_cemetery", dict(sky=(.07, .10, .15), sun=0, moon=.6, lamp=0), dict(haze=.032, haze_col=(.012, .020, .034)), N(("wind", .55), ("dread", .5))),
    "cemS": ("old_cemetery", dict(sky=(.55, .42, .40), sun=(1.1, .7, .45), moon=0, lamp=0), dict(haze=.020, haze_col=(.26, .16, .11)), N(("wind", .6), ("tension", .3))),
    "homeD": ("house_upstairs", dict(day=1, hall=.12, bath=.5, lamp=.0, moon=0), {}, N(("room", .6))),
    "homeN": ("house_upstairs", dict(day=(.012, .02, .045), hall=0, bath=0, lamp=1, moon=1), {}, N(("room", .5), ("night", .45))),
    "homeDark": ("house_upstairs", dict(day=(.012, .02, .045), hall=0, bath=0, lamp=0, moon=1.5), {}, N(("room", .45), ("dread", .45))),
    "salD": ("family_salon", dict(day=1, sun=1, lamp=.15, hall=.3, moon=0, tv=0), {}, N(("room", .6))),
    "salN": ("family_salon", dict(day=(.01, .018, .04), sun=0, lamp=1, hall=.4, moon=.6, tv=0), {}, N(("room", .6), ("night", .3))),
    "cafD": ("cafe_upstairs", dict(sky=.9, sun=.9, bulbs=.25), {}, N(("crowd", .45), ("room", .4))),
    "cafE": ("cafe_upstairs", dict(sky=(.20, .19, .27), sun=(.30, .16, .10), bulbs=1), {}, N(("crowd", .35), ("room", .4), ("sea", .25))),
    "rabat": ("cafe_window", dict(sky=1, day=1, bulbs=.8), {}, N(("crowd", .5), ("room", .4))),
    "carD": ("car_cabin", dict(day=1, sun=.8, dash=.2, moon=0, **{"pass": 0}), {}, N(("car", .8))),
    "carN": ("car_cabin", dict(day=(.010, .015, .03), sun=0, dash=1, moon=.6, **{"pass": lambda t: .9 * max(0, math.sin(t * 1.35 + 1)) ** 9}), {}, N(("car", .8))),
    "qD": ("old_quarter", dict(sky=.9, sun=1, moon=0, lamp=0, window=0, street=0), {}, N(("city", .5))),
    "qE": ("old_quarter", dict(sky=(.24, .22, .32), sun=(.10, .06, .05), moon=0, lamp=1, window=1, street=1), dict(haze=.008, haze_col=(.05, .045, .07)), N(("city", .4), ("wind", .3))),
    "qN": ("old_quarter", dict(sky=(.02, .03, .06), sun=0, moon=.5, lamp=1, window=1, street=1), dict(haze=.010, haze_col=(.010, .014, .028)), N(("city", .3), ("night", .5))),
    "portD": ("old_port", dict(sky=1, sun=(1.0, 1.1, 1.25), moon=0, lamp=0, beacon=0), {}, N(("sea", .7))),
    "portE": ("old_port", dict(sky=(.7, .55, .60), sun=.75, moon=0, lamp=.7, beacon=flicker(1, .8, .5)), dict(haze=.004, haze_col=(.26, .16, .14)), N(("sea", .7), ("wind", .4))),
    "clayD": ("clay_house", dict(sky=1, sun=1, moon=0, window=0), dict(haze=.0025, haze_col=(.40, .38, .34)), N(("wind", .7))),
    "clayE": ("clay_house", dict(sky=(.42, .32, .36), sun=(.5, .28, .18), moon=0, window=.7), dict(haze=.005, haze_col=(.20, .13, .12)), N(("wind", .7))),
    "clayN": ("clay_house", dict(sky=(.014, .024, .055), sun=0, moon=.55, window=1), dict(haze=.008, haze_col=(.006, .010, .022)), N(("wind", .6), ("insects", .35))),
    "roomD": ("clay_room", dict(day=.8, sun=1, lamp=.7, ember=flicker(1, .4, 3), moon=0), dict(fog=.6), N(("room", .55), ("wind", .25))),
    "roomN": ("clay_room", dict(day=(.012, .02, .045), sun=0, lamp=flicker(1, .12, 5), ember=1, moon=1), dict(fog=.3), N(("room", .5), ("night", .45), ("wind", .3))),
    "flats": ("apartment_stairs", dict(hall=1, flat=1, moon=1), dict(fog=.35), N(("room", .5), ("dread", .3))),
    "roadD": ("mountain_road", dict(sky=1, sun=1, moon=0), dict(haze=.004, haze_col=(.32, .33, .34)), N(("wind", .5))),
    "roadE": ("mountain_road", dict(sky=(.45, .36, .40), sun=(.8, .45, .3), moon=0), dict(haze=.008, haze_col=(.20, .14, .13)), N(("wind", .5))),
    "roadN": ("mountain_road", dict(sky=(.03, .045, .085), sun=0, moon=.6), dict(haze=.016, haze_col=(.010, .015, .028)), N(("wind", .55), ("dread", .45))),
    "tab": ("table_top", dict(lamp=1, cold=.6), {}, N(("room", .6))),
}
shots = []


def sh(x, place, view, cam=None, act=(), snd=(), at=None, lv=None, bed=True, **k):
    """One shot: x = second of the recording where it begins (at = second of the film instead)."""
    s, L, d, b = PL[place]; d = {"aperture": .7, **d, **k}; act = list(act) if isinstance(act, (list, tuple)) else [act]
    if act and "focus" not in d:
        d["focus"] = act[0].id
    shots.append(Shot((S(x) - .2) if at is None else at, s, view, cam=cam or Cam(push=.3), actors=act, levels={**L, **(lv or {})}, sound=(list(b) if bed else []) + list(snd), **d))


# ------------------------------------------------------------------ things that come again
FL = lambda k=1.0: [Thing("k04_flame", at=(0, .02, .05), rz=8, s_=k, pics={"face": flames(1)}, emit={"face": 3.4}, casts=False), Thing("k04_flame", at=(.05, -.03, .04), rz=68, s_=k * .8, pics={"face": flames(5)}, emit={"face": 3.0}, casts=False)]   # noqa: E731
LOW = lambda: [Thing("k04_flame", at=(0, 0, .04), rz=10, s_=.42, pics={"face": flames(3)}, emit={"face": 2.2}, casts=False)]   # noqa: E731
SEAT = -.07                                                       # the logs of the camp are lower than a chair
LOG = dict(a=(0, 1.72), b=(-1.70, .12), c=(1.70, .22), d=(-.55, 1.72))


def round_fire(h="sitting-talking", a="sit-calm", b="sit-calm", g="sit-calm", look="guide"):
    """The four round the fire: the teller and a friend on the far log, the other friend on the left one, the guide on the right one."""
    P = {"hero": (-.42, 1.92, 1.1), "a": (.45, 1.95, 1.1), "b": (-1.92, .15, 1.1), "guide": (1.70, .22, 1.12)}; t = lambda i: None if look is None or i == look else P[look]   # noqa: E731
    q = lambda m, x, y, f: (x, y + (.28 if m.startswith("sitting") and f == 0 else 0)) if f == 0 else (x + (.28 if f == -90 else -.28) * m.startswith("sitting"), y)   # noqa: E731
    return [hero(q(h, -.42, 1.72, 0), 0, h, lift=SEAT, look=t("hero")), A_(q(a, .45, 1.72, 0), 0, a, lift=SEAT, look=t("a")), B_(q(b, -1.72, .12, 90), 90, b, lift=SEAT, look=t("b")), guide(q(g, 1.72, .22, -90), -90, g, lift=SEAT, look=None if look == "guide" else t("guide"))]


def lid(name, at, closed, opened=None, t0=0.0, t1=1.0, tint=None):
    """A door leaf; opened = its other angle, moving from t0 to t1."""
    return Thing("door", at=at, rz=closed if opened is None else keys((t0, closed), (t1, opened)), id=name, tint=tint or {"wood": (.8, .62, .5), "panel": (.8, .62, .5)})


BATH = lambda a=0, b=None, t0=0, t1=1: lid("bath", (-.43, 3.13, 0), a, b, t0, t1)   # noqa: E731  (0 closed, 82 open into the bathroom)
ROOM = lambda a=168, b=None, t0=0, t1=1: lid("room", (-1.13, -2.05, 0), a, b, t0, t1)   # noqa: E731  (90 closed)
CHAIR = lambda x=-3.6, y=-.72, a=180: Thing("wood_chair", at=(x, y, 0), rz=a)   # noqa: E731
CAR = lambda at, rz=0, head=0, tail=0, **k: Thing("k04_car", at=at, rz=rz, emit={"head": head, "tail": tail}, r=2.4, **k)   # noqa: E731


def phone_shot(x, pic, view="top", lamp=.6, emit=1.0, snd=(), **k):
    a = -7 if int(x) % 2 else 7; sh(x, "tab", view, Cam(zoom=(.52, .44), aim=(0, .02), hand=.4) if view == "top" else Cam(push=.1), snd=snd, lv=dict(lamp=lamp, cold=.7), things=[Thing("phone", at=(0, .02, .006), tilt=(-90, 0), rz=a, pics={"face": pic}, emit={"face": emit})], focus=.62, **{"aperture": .9, **k})


def outside(kind, view, speed=24.0, e=.75, start=0.0):
    """The land round the car."""
    q = AHEAD if view == "back" else BEHIND; return [Thing("k04_ahead" if view == "back" else "k04_behind", at=(0, -.2, 0), pics={"face": drive(kind, speed, q, start=start)}, emit={"face": e / 2.4}, casts=False, soft=0.0, r=9.0)]


DRV, PAS, RL, RR, RM = (-.36, .26), (.36, .02), (-.38, -1.0), (.38, -1.0), (0, -1.0)
SC = -.06


def ride(x, kind, view, cam=None, driver=None, left=None, right=None, mid=None, passenger=None, snd=(), speed=24.0, e=.75, **k):
    """Inside the car: who = (person, movement, look)."""
    P = []
    for w, at, m in ((driver, DRV, "driving"), (passenger, PAS, "sit-calm"), (left, RL, "sit-calm"), (right, RR, "sit-calm"), (mid, RM, "sit-calm")):
        if w:
            f, mv, lk = (w if isinstance(w, tuple) else (w,)) + (None,) * (3 - len(w if isinstance(w, tuple) else (w,))); mv = mv or m; at = (at[0], at[1] + (.28 if mv.startswith("sitting") else 0)); P.append(f(at, 180, mv, look=lk, lift=SC))
    foc = k.pop("focus", None) or (P[-1].id if view != "back" else 2.2); night = kind == "night"
    sh(x, "carN" if night else "carD", view, cam or Cam(push=.10, truck=.05, hand=.7), P, snd, things=outside(kind, view, speed, e, start=x * 3.0), focus=foc, **k)


# ================================================================== the hook
sh(0, "cemD", "grave", Cam(push=.45, hand=.2), hero((.10, -.22), 100, [(0, "sleeping"), (5.4, "laytoidle")]), at=0.0, snd=[("breath", 2.5, 3.0, .5), ("birds", .4, 3.0, .35), ("low_hit", .3, None, .5)], lv=dict(sky=keys((0, .15), (4, .55))))
sh(0, "cemD", "wide", Cam(start=(.2, .3, 0), push=.8, hand=.2), hero((.10, -.22), 100, [(0, "sit-ground-idle")], look=[(0, (0, 3, .4)), (1.2, (-3, 2, .3))]), at=H(425.0) - .2, snd=[("riser", .2, 2.4, .5), ("heartbeat", .6, 3.0, .6)])
sh(0, "homeD", "sink", Cam(push=.10, truck=.05), winter((.88, 4.68), 90, "stand-look-down", look=(1.45, 4.68, 1.0)), at=H(510.05) - .35, snd=[("splash", .2, 1.6, .5), ("tick", 0, 4, .4)], lv=dict(day=.6, bath=flicker(.9, .1)), focus=1.0)
sh(0, "homeD", "mirror", Cam(push=.35, truck=.10, hand=.3), winter((.84, 4.68), 90, [(0, "idle-subtle"), (2.2, "stand-calm")], look=[(0, (1.5, 4.68, 1.45)), (3.4, (1.6, 4.68, 1.55))]), at=H(514.4) - .2, snd=[("riser", 1.4, 2.4, .6), ("low_hit", 3.6, None, .8), ("heartbeat", 1.0, 3.4, .5)], lv=dict(day=.5, bath=lambda t: flicker(.9, .1)(t) if t < 3.7 else failing(.8, 3)(t)), focus=2.2)
sh(0, "fogN", "path", Cam(push=1.4, hand=.6), winter((.35, 1.2), 180, [(0, "idle-subtle"), (.6, "look-over-shoulder")]), at=H(1205.6) - .55, snd=[("breath", .2, 3.6, .7), ("heartbeat", .3, 3.6, .6), ("riser", 1.8, 2.6, .7)], lv=dict(moon=.6))
TI = H(1209.9) + .1
sh(0, "cemN", "outside", Cam(push=.9, hand=.1), at=TI, snd=[("low_hit", .1, None, .9), ("wind", 0, None, .5)], haze=keys((0, .03), (4.6, .07)), expose=.75, join="dip.5")
shots[-1].at_silence = True

# ================================================================== now, and who tells it
D0 = S(33.3) - .5
sh(0, "homeN", "desk", Cam(push=.35, truck=.10), winter((-3.6, -.72), 180, "sit-desk-read"), at=D0, snd=[("tick", .4, 5, .4)], things=[CHAIR()], join="dip.7")
sh(36.2, "homeN", "bed", Cam(push=.30, rise=.05), winter((-4.88, -2.75), 90, "sit-bed-edge", lift=.02), snd=[("dog", 1.2, 1.5, .25)])
sh(39.3, "homeN", "landing", Cam(push=.35), [mother((.05, -.95), 65, "idle-talking", look=(.5, -1.0, 1.6)), father((.62, -.80), -70, "idle-foldarms", look=(0, -1, 1.5))], things=[ROOM(100), BATH()], lv=dict(hall=.7, lamp=.8))
sh(42.6, "tab", "low", Cam(push=.10, truck=.06), snd=[("paper", .4, 1.0, .5), ("reverse", 1.4, 1.8, .4)], things=[Thing("photo", at=(.02, .04, .003), tilt=(-90, 0), rz=8, s_=2.0, pics={"face": friends()}), Thing("phone", at=(-.22, .13, .006), tilt=(-90, 0), rz=-30)], focus=.72, aperture=1.4)
sh(46.0, "homeD", "desk", Cam(start=(.25, .0, .2), push=.25, truck=-.08), hero((-3.6, -.72), 180, "sit-desk-type"), snd=[("birds", .3, 5, .5), ("paper", 1.2, .8, .4)], things=[CHAIR()], join="dip.5", lv=dict(lamp=.2))
sh(52.7, "salD", "wide", Cam(push=.35, truck=.10), [hero((.55, -.35), 120, "hold-letter", hold={"hand_l": "letter"}, look=(1.4, .0, 1.5)), mother((1.35, -.05), -110, [(0, "greeting"), (2.2, "yes")], look=(.55, -.35, 1.5)), father((1.55, -.85), -70, "idle-foldarms", look=(.55, -.35, 1.5))], snd=[("birds", .3, 4, .4)])
sh(57.2, "homeD", "bed", Cam(push=.25, truck=-.10), hero((-5.4, -3.15), 180, "lie-back", lift=.44, look=(-4.5, -2, 2.6)), snd=[("cloth", .3, .8, .5), ("birds", .4, 3, .4)])
sh(61.1, "cafD", "table", Cam(push=.35, truck=.08), [hero((.10, 1.42), 90, "sit-calm", look=(1.6, 1.4, 1.2)), A_((1.60, 1.42), -90, "sitting-talking", look=(.1, 1.4, 1.2)), B_((.85, .68), 180, "sit-calm")], snd=[("cup", .5, None, .0)] if False else [("glass", .6, None, .3)], focus="hero")
sh(67.2, "portD", "quay", Cam(push=.6), [hero((-.10, .4), 0, [(0, "walk-relaxed", (-.35, -5.6))]), A_((.62, .9), 0, [(0, "walk", (.45, -5.4))], look=(-.2, -3, 1.5)), B_((-.85, .8), 0, [(0, "walk-relaxed", (-1.1, -5.6))])], snd=[("birds", .3, 5, .6), ("steps", .2, 5, .5)], focus="hero")
sh(74.2, "cafD", "wide", Cam(push=.45, truck=-.12), [hero((.10, 1.42), 90, "sitting-talking", look=(1.6, 1.4, 1.2)), A_((1.60, 1.42), -90, "sit-calm", look=(.1, 1.4, 1.2)), B_((.85, .68), 180, "sitting-idle", look=(.1, 1.4, 1.2)), waiter((-1.2, -.2), 60, [(0, "walk-relaxed", (2.0, .4))])], snd=[("glass", 1.0, None, .3)])
MA = [(-6.84, 34.02, "الرباط"), (-6.45, 34.12, "غابة المعمورة")]
MAP = lambda t0=.3, step=.5, pts=(), links=(), lon=-7.4, lat=33.4, span=6.4: [Pic(world(lon=lon, lat=lat, span=span, points=list(pts), links=list(links), t0=t0, step=step, fs=44), at=(0, .02, .004), size=(1.02, .574), tilt=(-90, 0), emit=1.9)]   # noqa: E731
sh(81.1, "tab", "flat", Cam(push=.12, truck=.05), snd=[("paper", .2, 1.0, .5)], lv=dict(lamp=.6, cold=.8), pics=MAP(pts=[(-8.50, 33.25, "الجديدة")], t0=.5), focus=.82, aperture=.5)
sh(85.2, "campD", "lake", Cam(push=1.0, truck=.35), snd=[("birds", .2, 5, .7)], focus=9.0, aperture=.4)
sh(90.6, "tab", "flat", Cam(start=(.05, .02, .10), push=.14), snd=[("paper", .2, .8, .4), ("beep", 1.0, None, .15)], lv=dict(lamp=.6, cold=.8), pics=MAP(pts=[(-8.50, 33.25, "الجديدة"), (-6.84, 34.02, None), (-6.30, 34.12, "غابة المعمورة")], links=[(0, 2)], t0=-.3, step=.8), focus=.72, aperture=.5)
sh(97.2, "cafD", "table", Cam(start=(.30, .05, .55), push=.18, truck=-.06), [hero((.10, 1.42), 90, "sit-calm", look=(.85, 1.4, .8)), A_((1.60, 1.42), -90, "sitting-idle", look=(.85, 1.4, .8)), B_((.85, .68), 180, "sitting-talking")], snd=[("coins", .8, 1.2, .5), ("paper", 2.4, .8, .4)])
sh(102.2, "qD", "home", Cam(push=.5), [father((-1.35, -9.65), 60, "idle-talking", look=(-.5, -9.9, 1.5)), A_((-.55, -10.05), -120, [(0, "greeting"), (2.4, "yes")], look=(-1.3, -9.7, 1.5)), hero((-3.3, -9.1), 100, "stand-hands-pockets", look=(-1, -9.8, 1.4))], snd=[("keys", 1.4, .8, .7), ("birds", .4, 4, .4)], focus="a")
sh(109.2, "qD", "lane", Cam(push=.5, truck=.12), [hero((-.25, 4.8), 0, [(0, "walk-carry", (.0, -3.6))]), A_((.55, 5.3), 0, [(0, "walk-relaxed", (.62, -3.2))]), B_((-.80, 5.7), 0, [(0, "walk-carry", (-.72, -3.0))])], snd=[("crowd", 0, None, .45), ("steps", .3, 5.6, .5)], focus="hero")
sh(116.2, "homeD", "bed", Cam(start=(.15, 0, .3), push=.25), hero((-3.7, -2.0), -60, [(0, "fixing-kneeling")], look=(-4.4, -1.8, .3)), snd=[("cloth", .3, 1.2, .6), ("cloth", 2.4, 1.0, .5)], lv=dict(day=(.55, .36, .30), lamp=.8))
sh(121.1, "homeD", "stairs", Cam(push=.45), [hero((-.45, -.6), 0, [(0, "walk-relaxed", (-.35, -2.4)), (2.4, "greeting")], look=(.2, -3.3, 1.5)), mother((.30, -3.45), 170, [(0, "idle-listening"), (2.2, "greeting")], look=(-.35, -2.4, 1.5))], snd=[("birds", .3, 5, .5), ("steps_wood", .2, 1.8, .4)], lv=dict(day=(1.0, .86, .66)), focus="mother")
sh(125.3, "salD", "wide", Cam(start=(.35, 0, .6), push=.3), [mother((.62, -.45), 75, "idle-talking", look=(1.3, -.4, 1.55)), hero((1.30, -.35), -95, [(0, "idle-listening"), (2.6, "yes")], look=(.6, -.45, 1.5))], snd=[("cloth", .3, .6, .4)], focus="mother")
sh(129.2, "qD", "home", Cam(start=(.8, -.1, 1.0), push=.4), [mother((-2.55, -7.95), 10, "idle-talking", look=(-1.0, -9.9, 1.4)), A_((-.95, -9.85), -170, [(0, "yes")], look=(-2.5, -8, 1.5)), hero((-2.2, -8.9), 30, [(0, "walk-relaxed", (-1.7, -9.8))])], snd=[("birds", .3, 4, .4), ("engine_start", 2.2, 1.8, .5)], focus="mother")
ride(133.2, "day", "front", driver=A_, passenger=(hero, "sit-calm", (.1, -.9, 1.1)), right=(B_, "sitting-enter", None), snd=[("door_slam", .4, None, .6)], focus="hero")
ride(138.1, "day", "back", Cam(push=.14, hand=.8), driver=(A_, None, None), passenger=(hero, "sitting-talking", (-.4, .3, 1.1)), snd=[("horn", 2.0, .4, .15)], speed=26)
sh(143.2, "roadD", "road", Cam(push=.6, hand=.4), snd=[("birds", .2, 3, .4), ("whoosh", 2.9, 1.2, .5), ("car", .4, 4.6, .8)], things=[CAR(lambda t: (float(-3.9 + 5.4 * max(0, 1 - t / 3.2) ** 1.8 * -1.0 + 2.2), 46 - 15.0 * t, .06), 4)], focus=14.0, aperture=.35)
ride(147.2, "day", "rear", Cam(push=.12, truck=.06, hand=.7), passenger=None, driver=None, right=(B_, "sitting-talking", (-.2, 0, 1.1)), speed=25)
ride(152.1, "day", "front", Cam(start=(-.10, .02, .22), push=.10, hand=.7), driver=A_, passenger=(hero, "sit-phone-read", None), right=(B_, "sit-calm", (.3, 0, 1.0)), speed=25, focus="hero")
sh(156.3, "rabat", "wide", Cam(push=.45, truck=.10), [hero((.10, 1.55), 90, "sit-calm"), A_((1.40, 1.55), -90, "sitting-talking"), waiter((-2.6, -.4), 60, [(0, "walk-relaxed", (-.35, 1.0))])], snd=[("glass", 1.0, None, .3), ("rain", 0, .1, .01)] if False else [("glass", 1.0, None, .3)], things=[Thing("dining_chair", at=(.02, 1.55, 0), rz=90), Thing("dining_chair", at=(1.48, 1.55, 0), rz=-90), Thing("dining_chair", at=(.75, .72, 0), rz=180)], focus=4.0)
sh(162.2, "rabat", "table", Cam(push=.25, truck=.08), [hero((.10, 1.55), 90, "sit-calm", look=(.75, 1.5, .8)), A_((1.40, 1.55), -90, "sitting-idle", look=(.1, 1.5, 1.2)), B_((.75, .80), 180, "sitting-talking")], snd=[("glass", .5, None, .35)], things=[Thing("dining_chair", at=(.02, 1.55, 0), rz=90), Thing("dining_chair", at=(1.48, 1.55, 0), rz=-90), Thing("dining_chair", at=(.75, .72, 0), rz=180), Thing("cup", at=(.55, 1.55, .75)), Thing("cup", at=(.95, 1.62, .75)), Thing("cup", at=(.72, 1.32, .75))], focus="hero")
sh(165.5, "fogD", "facing", Cam(push=.6), [A_((.15, 1.9), 120, "idle-talking", look=(1.0, 1.3, 1.5)), hero((-.45, 1.2), 100, "stand-hands-pockets", look=(1.0, 1.3, 1.5)), B_((-.75, 2.4), 110, "idle-listening", look=(1, 1.3, 1.5)), who("man_shirt4", id="boss")((1.05, 1.15), -80, [(0, "yes"), (2.4, "idle-talking")], look=(.1, 1.9, 1.5))], snd=[("birds", .3, 6, .6), ("engine_start", 0, .1, 0)] if False else [("birds", .3, 6, .6)], things=[CAR((-.4, -4.6, .02), 172)], focus="a")
sh(172.3, "fogD", "path", Cam(push=.7, truck=.1), [who("man_shirt4", id="boss")((.75, -1.6), 140, [(0, "idle-talking"), (1.6, "help-one-arm")], look=(1.5, 5, 1.4)), hero((-.15, -2.0), 160, "idle-listening", look=(1.0, 4, 1.3)), A_((.05, -.9), 170, "stand-hands-pockets", look=(1.2, 5, 1.3))], snd=[("birds", .2, 5, .6)], focus="boss")
sh(178.2, "fogD", "tree", Cam(push=.25, truck=.08), hero((1.15, .25), -40, "idle-talkingphone", hold={}), snd=[("phone", .2, .8, .3), ("birds", .6, 3, .5)], things=[Thing("phone", on=("hero", "hand_r", "phone"))])
sh(181.3, "fogD", "path", Cam(start=(.2, 0, .8), push=.6), [guide((.95, 6.4), 0, [(0, "walk", (.55, 1.0)), (4.0, "greeting")], look=(-.2, -.6, 1.5)), hero((-.15, -.5), 170, [(0, "stand-calm"), (3.9, "greeting")], look=(.6, 2, 1.5)), A_((.62, -.9), 175, "stand-hands-pockets", look=(.6, 2, 1.5))], snd=[("birds", .2, 4, .5), ("steps_gravel", .3, 3.6, .5)], focus="guide")
sh(186.2, "fogD", "among", Cam(push=.4, truck=.15), [guide((-.9, 5.9), -40, "idle-talking", look=(-2.0, 5.2, 1.5)), hero((-2.0, 5.35), 60, "idle-foldarms", look=(-.9, 5.9, 1.5)), B_((-1.5, 6.9), 20, "stand-hands-pockets", look=(-.9, 5.9, 1.5))], snd=[("birds", .3, 4, .5)], focus="guide")
sh(190.2, "fogD", "facing", Cam(start=(.15, 0, .4), push=.5), [guide((.25, 3.6), 0, [(0, "walk", (.30, -2.6))]), hero((-.35, 4.5), 0, [(0, "walk-carry", (-.25, -1.6))]), A_((.55, 5.0), 0, [(0, "walk", (.62, -1.0))]), B_((.0, 5.6), 0, [(0, "walk-carry", (.1, -.6))])], snd=[("steps_gravel", .2, 4.6, .6), ("birds", .4, 4, .5)], focus="hero")
sh(195.2, "campD", "lake", Cam(start=(.3, .1, .6), push=.8), [hero((-12.6, -1.6), -110, "stand-hands-pockets", lift=.0), A_((-13.3, -.8), -100, [(0, "pick-up"), (2.2, "stand-calm")]), B_((-11.7, -2.2), -120, "idle-foldarms")], snd=[("birds", .3, 5, .7), ("splash", 2.2, 1.0, .4)], focus="hero")
sh(199.3, "campD", "fire", Cam(push=.35, truck=.10), round_fire("sit-calm", "sitting-idle", "sit-calm", "sitting-talking"), snd=[("birds", .3, 5, .5)], focus="guide")
sh(204.3, "fogD", "meadow", Cam(push=1.1), [guide((.7, 13.6), 180, [(0, "walk", (1.6, 19.5))]), hero((-.1, 12.6), 180, [(0, "walk-relaxed", (.7, 18.0))]), A_((.6, 12.2), 180, [(0, "walk", (1.5, 17.2))], look=(3, 22, 3)), B_((-.7, 12.0), 180, [(0, "walk-relaxed", (-.2, 17.0))])], snd=[("steps_gravel", .3, 5, .5), ("birds", .4, 5, .6)], focus="hero", haze=.012)
