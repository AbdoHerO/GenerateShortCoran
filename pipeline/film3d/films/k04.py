"""k04 « ليلة في المقبرة » (recording horror_cemetery). Times = seconds of the recording. No private name on any picture; the girl of the fog is only seen from behind, far, before the teller learns what she is; after that only her voice, empty places, a door, footprints."""
from pictures import *
from props_k04 import AHEAD, BEHIND, drive, flames, footprints, friends, stain
from script import *
from texts import *
from voice import Cut

HOOK = [(421.1, 428.4), .38, (509.93, 519.35), .6, (1205.6, 1209.9), 4.6]
CUT = Cut(HOOK + [(33.3, 246.26), -.06, (247.35, 409.8), 1.45, (420.95, 807.35), (814.55, 901.12), -.17, (906.5, 1283.78), -.06, (1285.5, 1392.2), (1453.4, 1455.04), -.06, (1459.5, 1469.15), .3, (1496.1, 1499.95), -.32, (1502.78, 1668.6), 1.0,
                  (1670.9, 1716.8), (1723.3, 1756.35), 2.6, (1761.9, 1782.5)], lead=1.6)
S = lambda x: CUT.at(x, 1)   # noqa: E731  (a piece used twice: its place in the story, not in the hook)
H = lambda x: CUT.at(x, 0)   # noqa: E731

# ------------------------------------------------------------------ people
RED = {"hoodie": (1.05, .20, .17), "pocket": (1.02, .19, .16), "hood": (1.05, .20, .17), "hood lining": (.80, .15, .13), "hoodie hem": (1.5, .28, .23)}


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
    "fogD": ("forest_fog", dict(sky=(.85, .88, .92), sun=1.0, moon=0), dict(haze=.006, haze_col=(.34, .36, .36), expose=1.2, bounce=.16), N(("forest", .6), ("wind", .3))),
    "fogM": ("forest_fog", dict(sky=(.7, .75, .8), sun=.35, moon=0), dict(haze=.026, haze_col=(.30, .33, .36), expose=1.15, bounce=.16), N(("wind", .6))),
    "fogF": ("forest_fog", dict(sky=(.55, .60, .66), sun=.15, moon=0), dict(haze=.046, haze_col=(.22, .25, .29)), N(("wind", .6), ("dread", .3))),
    "fogE": ("forest_fog", dict(sky=(.20, .26, .34), sun=0, moon=.75), dict(haze=.040, haze_col=(.075, .098, .135), expose=1.2, bounce=.5), N(("wind", .55), ("dread", .45))),
    "fogN": ("forest_fog", dict(sky=(.10, .15, .23), sun=0, moon=.95), dict(haze=.036, haze_col=(.030, .047, .076), expose=1.75, bounce=.9), N(("night", .5), ("dread", .45))),
    "cemD": ("old_cemetery", dict(sky=(.72, .72, .78), sun=1.5, moon=0, lamp=0), dict(haze=.022, haze_col=(.32, .29, .26)), N(("wind", .6), ("dread", .3))),
    "cemN": ("old_cemetery", dict(sky=(.15, .22, .33), sun=0, moon=1.5, lamp=0), dict(haze=.026, haze_col=(.020, .034, .058)), N(("wind", .55), ("dread", .5))),
    "cemS": ("old_cemetery", dict(sky=(.55, .42, .40), sun=(1.1, .7, .45), moon=0, lamp=0), dict(haze=.014, haze_col=(.26, .16, .11)), N(("wind", .6), ("tension", .3))),
    "homeD": ("house_upstairs", dict(day=1, hall=.12, bath=.5, lamp=.0, moon=0), {}, N(("room", .6))),
    "homeN": ("house_upstairs", dict(day=(.012, .02, .045), hall=0, bath=0, lamp=1, moon=1), {}, N(("room", .5), ("night", .45))),
    "homeDark": ("house_upstairs", dict(day=(.02, .035, .08), hall=0, bath=0, lamp=0, moon=1.5), {}, N(("room", .45), ("dread", .45))),
    "salD": ("family_salon", dict(day=1, sun=1, lamp=.15, hall=.3, moon=0, tv=0), {}, N(("room", .6))),
    "salN": ("family_salon", dict(day=(.01, .018, .04), sun=0, lamp=1, hall=.4, moon=.6, tv=0), {}, N(("room", .6), ("night", .3))),
    "cafD": ("cafe_upstairs", dict(sky=.9, sun=.9, bulbs=.25), {}, N(("crowd", .45), ("room", .4))),
    "cafE": ("cafe_upstairs", dict(sky=(.20, .19, .27), sun=(.30, .16, .10), bulbs=1), {}, N(("crowd", .35), ("room", .4), ("sea", .25))),
    "rabat": ("cafe_window", dict(sky=1, day=1, bulbs=.8), {}, N(("crowd", .5), ("room", .4))),
    "carD": ("car_cabin", dict(day=1, sun=.8, dash=.2, moon=0, **{"pass": 0}), {}, N(("car", .8))),
    "carN": ("car_cabin", dict(day=(.035, .052, .105), sun=0, dash=1.7, moon=1.8, **{"pass": lambda t: .9 * max(0, math.sin(t * 1.35 + 1)) ** 9}), {}, N(("car", .8))),
    "qD": ("old_quarter", dict(sky=.9, sun=1, moon=0, lamp=0, window=0, street=0), {}, N(("city", .5))),
    "qE": ("old_quarter", dict(sky=(.24, .22, .32), sun=(.10, .06, .05), moon=0, lamp=1, window=1, street=1), dict(haze=.008, haze_col=(.05, .045, .07)), N(("city", .4), ("wind", .3))),
    "qN": ("old_quarter", dict(sky=(.02, .03, .06), sun=0, moon=.5, lamp=1, window=1, street=1), dict(haze=.010, haze_col=(.010, .014, .028)), N(("city", .3), ("night", .5))),
    "portD": ("old_port", dict(sky=1, sun=(1.0, 1.1, 1.25), moon=0, lamp=0, beacon=0), {}, N(("sea", .7))),
    "portE": ("old_port", dict(sky=(.85, .67, .74), sun=.95, moon=0, lamp=.7, beacon=flicker(1, .8, .5)), dict(haze=.004, haze_col=(.26, .16, .14)), N(("sea", .7), ("wind", .4))),
    "clayD": ("clay_house", dict(sky=1, sun=1, moon=0, window=0), dict(haze=.0025, haze_col=(.40, .38, .34)), N(("wind", .7))),
    "clayE": ("clay_house", dict(sky=(.42, .32, .36), sun=(.5, .28, .18), moon=0, window=.7), dict(haze=.005, haze_col=(.20, .13, .12)), N(("wind", .7))),
    "clayN": ("clay_house", dict(sky=(.014, .024, .055), sun=0, moon=.55, window=1), dict(haze=.008, haze_col=(.006, .010, .022)), N(("wind", .6), ("insects", .35))),
    "roomD": ("clay_room", dict(day=.8, sun=1, lamp=.7, ember=flicker(1, .4, 3), moon=0), dict(fog=.6), N(("room", .55), ("wind", .25))),
    "roomN": ("clay_room", dict(day=(.04, .066, .15), sun=0, lamp=flicker(1, .12, 5), ember=1, moon=1.7), dict(fog=.3), N(("room", .5), ("night", .45), ("wind", .3))),
    "flats": ("apartment_stairs", dict(hall=1, flat=1, moon=1), dict(fog=.35), N(("room", .5), ("dread", .3))),
    "roadD": ("mountain_road", dict(sky=1, sun=1, moon=0), dict(haze=.004, haze_col=(.32, .33, .34)), N(("wind", .5))),
    "roadE": ("mountain_road", dict(sky=(.45, .36, .40), sun=(.8, .45, .3), moon=0), dict(haze=.008, haze_col=(.20, .14, .13)), N(("wind", .5))),
    "roadN": ("mountain_road", dict(sky=(.03, .045, .085), sun=0, moon=.6), dict(haze=.016, haze_col=(.010, .015, .028)), N(("wind", .55), ("dread", .45))),
    "tab": ("table_top", dict(lamp=1, cold=.6), {}, N(("room", .6))),
}
shots = []


def sky_at(place, day, view):
    """The sky behind the windows of the house (the plate shows a black hole there): as bright as the day of the shot, dark blue at night."""
    f = day if callable(day) else (lambda t: day); c = np.ones(3) * np.asarray(f(0.0), "f4") if place == "homeD" else np.array([.16, .27, .55]); m = float(c.max()); col = tuple(int(v) for v in np.array([214, 220, 226]) * c / m)
    at, rz = ((-6.75, -2.2, 1.6), 90) if view == "bed" else ((0, -9.5, 1.2), 180)
    return Pic(lambda t: ("out%d-%d-%d" % col, lambda: Image.new("RGB", (8, 8), col)), at=at, size=(5, 3.6), rz=rz, emit=(lambda t: 2.4 * float(np.max(f(t)))) if place == "homeD" else .32)


def sh(x, place, view, cam=None, act=(), snd=(), at=None, lv=None, bed=True, **k):
    """One shot: x = second of the recording where it begins (at = second of the film instead)."""
    s, L, d, b = PL[place]; d = {"aperture": .7, **d, **k}; act = list(act) if isinstance(act, (list, tuple)) else [act]
    if act and "focus" not in d:
        d["focus"] = act[0].id
    if place == "homeDark" and view in ("bed", "landing"):              # a night one can read on a telephone
        d.setdefault("expose", 1.6); d.setdefault("bounce", .25)
        lv = {**(lv or {}), "day": (.05, .08, .18)} if view == "landing" else lv
    if s == "house_upstairs" and view in ("bed", "stairs"):
        d["pics"] = list(d.get("pics", ())) + [sky_at(place, (lv or {}).get("day", 1.0), view)]
    if s == "family_salon":
        c = (206, 214, 222) if place == "salD" else (37, 61, 124); d["pics"] = list(d.get("pics", ())) + [Pic(lambda t: (f"sky{c}", lambda: Image.new("RGB", (8, 8), c)), at=(-3.5, -.2, 1.65), size=(4.6, 3.0), rz=90, emit=2.2 if place == "salD" else .32)]
    shots.append(Shot((S(x) - .2) if at is None else at, s, view, cam=cam or Cam(push=.3), actors=act, levels={**L, **(lv or {})}, sound=(list(b) if bed else []) + list(snd), **d))


# ------------------------------------------------------------------ things that come again
FL = lambda k=1.0: [Thing("k04_flame", at=(0, .02, .05), rz=8, s_=k * .78, pics={"face": flames(1)}, emit={"face": 3.4}, casts=False), Thing("k04_flame", at=(.05, -.03, .04), rz=68, s_=k * .62, pics={"face": flames(5)}, emit={"face": 3.0}, casts=False)]   # noqa: E731
LOW = lambda: [Thing("k04_flame", at=(0, 0, .04), rz=10, s_=.42, pics={"face": flames(3)}, emit={"face": 2.2}, casts=False)]   # noqa: E731
SEAT = -.07                                                       # the logs of the camp are lower than a chair
LOG = dict(a=(0, 1.72), b=(-1.70, .12), c=(1.70, .22), d=(-.55, 1.72))


def round_fire(h="sitting-talking", a="sit-calm", b="sit-calm", g="sit-calm", look="guide"):
    """The four round the fire: the teller and a friend on the far log, the other friend on the left one, the guide on the right one."""
    P = {"hero": (-.62, 1.92, 1.1), "a": (.40, 1.95, 1.1), "b": (-1.92, .15, 1.1), "guide": (1.70, .22, 1.12)}; t = lambda i: None if look is None or i == look else P[look]   # noqa: E731
    q = lambda m, x, y, f: (x, y + (.28 if m.startswith("sitting") and f == 0 else 0)) if f == 0 else (x + (.28 if f == -90 else -.28) * m.startswith("sitting"), y)   # noqa: E731
    return [hero(q(h, -.62, 1.72, 0), 0, h, lift=SEAT, look=t("hero")), A_(q(a, .40, 1.72, 0), 0, a, lift=SEAT, look=t("a")), B_(q(b, -1.72, .12, 90), 90, b, lift=SEAT, look=t("b")), guide(q(g, 1.72, .22, -90), -90, g, lift=SEAT, look=None if look == "guide" else t("guide"))]


def lid(name, at, closed, opened=None, t0=0.0, t1=1.0, tint=None):
    """A door leaf; opened = its other angle, moving from t0 to t1."""
    return Thing("door", at=at, rz=closed if opened is None else keys((t0, closed), (t1, opened)), id=name, tint=tint or {"wood": (.8, .62, .5), "panel": (.8, .62, .5)})


BATH = lambda a=0, b=None, t0=0, t1=1: lid("bath", (-.43, 3.13, 0), a, b, t0, t1)   # noqa: E731  (0 closed, 82 open into the bathroom)
ROOM = lambda a=168, b=None, t0=0, t1=1: lid("room", (-1.13, -2.05, 0), a, b, t0, t1)   # noqa: E731  (90 closed)
CHAIR = lambda x=-3.6, y=-.72, a=180: Thing("wood_chair", at=(x, y, 0), rz=a)   # noqa: E731
CAR = lambda at, rz=0, head=0, tail=0, **k: Thing("k04_car", at=at, rz=rz, emit={"head": head, "tail": tail}, r=2.4, **k)   # noqa: E731


def phone_shot(x, pic, view="top", lamp=.6, emit=4.5, snd=(), **k):
    a = -7 if int(x) % 2 else 7; sh(x, "tab", view, Cam(zoom=(.40, .33), aim=(0, .035), hand=.35) if view == "top" else Cam(push=.1), snd=snd, lv=dict(lamp=lamp, cold=.7), things=[Thing("phone", at=(0, .02, .006), tilt=(-90, 0), rz=a, pics={"face": pic}, emit={"face": emit})], focus=.70, **{"aperture": .9, **k})


def outside(kind, view, speed=24.0, e=.75, start=0.0):
    """The land round the car."""
    q = AHEAD if view == "back" else BEHIND; return [Thing("k04_ahead" if view == "back" else "k04_behind", at=(0, -.2, 0), pics={"face": drive(kind, speed, q, start=start)}, emit={"face": e / 2.4}, casts=False, soft=0.0, r=9.0)]


DRV, PAS = (-.36, .26), (.36, .02)
SC = -.06


def ride(x, kind, view, cam=None, driver=None, left=None, right=None, mid=None, passenger=None, snd=(), speed=24.0, e=.75, **k):
    """Inside the car: who = (person, movement, look)."""
    P = []; RL, RR, RM = ((-.38, -1.0), (.38, -1.0), (0, -1.0)) if not mid else ((-.53, -1.04), (.53, -1.04), (0, -.84))
    for w, at, m in ((driver, DRV, "driving"), (passenger, PAS, "sit-calm"), (left, RL, "sit-calm"), (right, RR, "sit-calm"), (mid, RM, "sit-calm")):
        if w:
            f, mv, lk = (w if isinstance(w, tuple) else (w,)) + (None,) * (3 - len(w if isinstance(w, tuple) else (w,))); mv = mv or m; at = (at[0], at[1] + (.28 if mv.startswith("sitting") else 0)); P.append(f(at, 180, mv, look=lk, lift=SC))
    foc = k.pop("focus", None) or (P[-1].id if view != "back" else 2.2); night = kind == "night"
    sh(x, "carN" if night else "carD", view, cam or Cam(push=.10, truck=.05, hand=.7), P, snd, things=outside(kind, view, speed, e, start=x * 3.0), focus=foc, **k)


# ================================================================== the hook
sh(0, "cemD", "grave", Cam(push=.45, hand=.2), hero((.10, -.22), 100, [(0, "sleeping"), (3.8, "wake-up")]), at=0.0, snd=[("breath", 2.5, 3.0, .5), ("birds", .4, 3.0, .35), ("low_hit", .3, None, .5)], lv=dict(sky=keys((0, .15), (4, .55))))
sh(0, "cemD", "wide", Cam(start=(.2, .3, 0), push=.8, hand=.2), hero((.10, -.22), 100, [(0, "sit-ground-idle")], look=[(0, (0, 3, .4)), (1.2, (-3, 2, .3))]), at=H(425.0) - .2, snd=[("riser", .2, 2.4, .5), ("heartbeat", .6, 3.0, .6)])
sh(0, "homeD", "sink", Cam(push=.10, truck=.05), winter((.88, 4.68), 90, "stand-look-down", look=(1.45, 4.68, 1.0)), at=H(510.05) - .35, snd=[("splash", .2, 1.6, .5), ("tick", 0, 4, .4)], lv=dict(day=.6, bath=flicker(.9, .1)), focus=1.0)
sh(0, "homeD", "mirror", Cam(push=.35, truck=.10, hand=.3), winter((.84, 4.94), 92, [(0, "idle-subtle"), (2.2, "stand-calm")], look=[(0, (1.5, 4.80, 1.45)), (3.4, (1.6, 4.70, 1.55))]), at=H(514.4) - .2, snd=[("riser", 1.4, 2.4, .6), ("low_hit", 3.6, None, .8), ("heartbeat", 1.0, 3.4, .5)], lv=dict(day=.5, bath=lambda t: flicker(.9, .1)(t) if t < 3.7 else failing(.8, 3)(t)), focus=2.2)
sh(0, "fogN", "path", Cam(push=1.4, hand=.6), winter((.35, 1.2), 180, [(0, "idle-subtle"), (.6, "look-over-shoulder")]), at=H(1205.6) - .55, snd=[("breath", .2, 3.6, .7), ("heartbeat", .3, 3.6, .6), ("riser", 1.8, 2.6, .7)], lv=dict(moon=.6))
TI = H(1209.9) + .1
sh(0, "cemN", "outside", Cam(push=.9, hand=.1), at=TI, snd=[("low_hit", .1, None, .9), ("wind", 0, None, .5)], haze=keys((0, .024), (4.6, .05)), expose=.85, join="dip.5")

# ================================================================== now, and who tells it
D0 = S(33.3) - .5
sh(0, "homeN", "desk", Cam(push=.35, truck=.10), winter((-3.6, -.72), 180, "sit-desk-read"), at=D0, snd=[("tick", .4, 5, .4)], things=[CHAIR()], join="dip.7")
sh(39.3, "homeN", "landing", Cam(push=.35), [mother((-.35, -.85), 65, "idle-talking", look=(.5, -1.0, 1.6)), father((.62, -.60), -75, "idle-foldarms", look=(-.3, -.9, 1.5))], things=[ROOM(100), BATH()], lv=dict(hall=.7, lamp=.8))
sh(42.6, "tab", "low", Cam(push=.10, truck=.06), snd=[("paper", .4, 1.0, .5), ("reverse", 1.4, 1.8, .4)], things=[Thing("photo", at=(.02, .04, .003), tilt=(-90, 0), rz=8, s_=2.0, pics={"face": friends()}), Thing("phone", at=(-.22, .13, .006), tilt=(-90, 0), rz=-30)], focus=.72, aperture=1.4)
sh(46.0, "homeD", "desk", Cam(start=(.25, .0, .2), push=.25, truck=-.08), hero((-3.6, -.72), 180, "sit-desk-type"), snd=[("birds", .3, 5, .5), ("paper", 1.2, .8, .4)], things=[CHAIR()], join="dip.5", lv=dict(lamp=.2))
sh(52.7, "salD", "wide", Cam(push=.35, truck=.10), expose=.88, act= [hero((.95, -.55), 170, "hold-letter", hold={"hand_l": "letter"}, look=(.4, .5, 1.5)), mother((.20, .22), 40, [(0, "greeting"), (2.2, "yes")], look=(.95, -.5, 1.5)), father((1.75, -.65), -75, "idle-foldarms", look=(.95, -.5, 1.5))], snd=[("birds", .3, 4, .4)])
sh(61.1, "cafD", "table", Cam(push=.35, truck=.08), [hero((.10, 1.42), 90, "sit-calm", look=(1.6, 1.4, 1.2)), A_((.85, 2.10), 0, "sitting-talking", look=(.1, 1.4, 1.2)), B_((1.60, 1.42), -90, "sit-calm")], snd=[("glass", .6, None, .3)], focus="hero")
sh(67.2, "portD", "quay", Cam(push=.6), [hero((.15, 2.6), 0, [(0, "walk-relaxed", (.22, -3.2))]), A_((.92, 3.0), 0, [(0, "walk-relaxed", (.95, -2.9))], look=(.2, -3, 1.5)), B_((-.58, 2.9), 0, [(0, "walk-relaxed", (-.50, -2.7))])], snd=[("birds", .3, 5, .6), ("steps", .2, 5, .5)], focus="hero")
sh(74.2, "cafD", "wide", Cam(push=.45, truck=-.12), [hero((.10, 1.42), 90, "sitting-talking", look=(1.6, 1.4, 1.2)), A_((.85, 2.10), 0, "sit-calm", look=(.1, 1.4, 1.2)), B_((1.60, 1.42), -90, "sitting-idle", look=(.1, 1.4, 1.2)), waiter((-1.2, -.2), 60, [(0, "walk-relaxed", (2.0, .4))])], snd=[("glass", 1.0, None, .3)])
MA = [(-6.84, 34.02, "الرباط"), (-6.45, 34.12, "غابة المعمورة")]
MAP = lambda t0=.3, step=.5, pts=(), links=(), lon=-7.4, lat=33.65, span=6.8: [Pic(world(lon=lon, lat=lat, span=span, points=list(pts), links=list(links), t0=t0, step=step, fs=44, style="coast"), at=(0, .02, .004), size=(1.02, .574), tilt=(-90, 0), emit=1.9)]   # noqa: E731
sh(81.1, "tab", "flat", Cam(push=.12), snd=[("paper", .2, 1.0, .5)], lv=dict(lamp=.6, cold=.8), pics=MAP(pts=[(-8.50, 33.25, "الجديدة")], t0=.5), focus=.82, aperture=.5)
sh(85.2, "campD", "lake", Cam(push=1.0, truck=.35), snd=[("birds", .2, 5, .7)], focus=9.0, aperture=.4)
sh(90.6, "tab", "flat", Cam(push=.10, zoom=(.92, .84)), snd=[("paper", .2, .8, .4), ("beep", 1.0, None, .15)], lv=dict(lamp=.6, cold=.8), pics=MAP(pts=[(-8.50, 33.25, "الجديدة"), (-6.84, 34.02, None), (-6.30, 34.12, "غابة المعمورة")], links=[(0, 2)], t0=-.3, step=.8), focus=.72, aperture=.5)
sh(97.2, "cafD", "table", Cam(start=(.30, .05, .55), push=.18, truck=-.06), [hero((.10, 1.42), 90, "sit-calm", look=(.85, 1.4, .8)), A_((.85, 2.10), 0, "sitting-idle", look=(.85, 1.4, .8)), B_((1.60, 1.42), -90, "sitting-talking")], snd=[("coins", .8, 1.2, .5), ("paper", 2.4, .8, .4)])
sh(102.2, "qD", "home", Cam(push=.5), [father((-1.35, -9.98), 60, "idle-talking", look=(-.5, -9.9, 1.5)), A_((-.60, -10.40), -120, [(0, "greeting"), (2.4, "yes")], look=(-1.3, -10.0, 1.5)), hero((-3.3, -9.1), 100, "stand-hands-pockets", look=(-1, -9.8, 1.4))], snd=[("keys", 1.4, .8, .7), ("birds", .4, 4, .4)], focus="a")
sh(109.2, "qD", "lane", Cam(push=.5, truck=.12), [hero((-.25, 4.8), 0, [(0, "walk-carry", (.0, -3.6))]), A_((.55, 5.3), 0, [(0, "walk-relaxed", (.62, -3.2))]), B_((-.80, 5.7), 0, [(0, "walk-carry", (-.72, -3.0))])], snd=[("crowd", 0, None, .45), ("steps", .3, 5.6, .5)], focus="hero")
sh(116.2, "homeD", "bed", Cam(start=(.15, 0, .3), push=.25), hero((-3.7, -2.0), -60, [(0, "fixing-kneeling")], look=(-4.4, -1.8, .3)), snd=[("cloth", .3, 1.2, .6), ("cloth", 2.4, 1.0, .5)], lv=dict(day=(.55, .36, .30), lamp=.8))
sh(121.1, "homeD", "stairs", Cam(push=.45), [hero((-.45, -.6), 0, [(0, "walk-relaxed", (-.35, -2.4)), (2.4, "greeting")], look=(.2, -3.3, 1.5)), mother((.30, -3.45), 170, [(0, "idle-listening"), (2.2, "greeting")], look=(-.35, -2.4, 1.5))], snd=[("birds", .3, 5, .5), ("steps_wood", .2, 1.8, .4)], lv=dict(day=(1.0, .86, .66)), focus="mother")
sh(129.2, "qD", "home", Cam(start=(.8, -.1, 1.0), push=.4), [mother((-2.55, -7.95), 10, "idle-talking", look=(-1.0, -9.9, 1.4)), A_((-.95, -9.85), -170, [(0, "yes")], look=(-2.5, -8, 1.5)), hero((-3.35, -8.75), 30, [(0, "walk-relaxed", (-2.75, -9.55))])], snd=[("birds", .3, 4, .4), ("engine_start", 2.2, 1.8, .5)], focus="mother")
ride(133.2, "day", "front", driver=A_, passenger=(hero, "sit-calm", (.1, -.9, 1.1)), right=(B_, "sitting-enter", None), snd=[("door_slam", .4, None, .6)], focus="hero")
ride(138.1, "day", "back", Cam(push=.14, hand=.8), driver=(A_, None, None), passenger=(hero, "sitting-talking", (-.4, .3, 1.1)), snd=[("horn", 2.0, .4, .15)], speed=26)
sh(143.2, "roadD", "road", Cam(push=.6, hand=.4), snd=[("birds", .2, 3, .4), ("whoosh", 2.9, 1.2, .5), ("car", .4, 4.6, .8)], things=[CAR(lambda t: (float(-3.9 + 5.4 * max(0, 1 - t / 3.2) ** 1.8 * -1.0 + 2.2), 46 - 15.0 * t, .06), 4)], focus=14.0, aperture=.35)
ride(147.2, "day", "rear", Cam(push=.12, truck=.06, hand=.7), passenger=None, driver=None, right=(B_, "sitting-talking", (-.2, 0, 1.1)), speed=25)
sh(156.3, "rabat", "wide", Cam(push=.45, truck=.10), [hero((.10, 1.55), 90, "sit-calm"), A_((1.40, 1.55), -90, "sitting-talking"), waiter((-2.6, -.4), 60, [(0, "walk-relaxed", (-.35, 1.0))])], snd=[("glass", 1.0, None, .3)], things=[Thing("dining_chair", at=(.02, 1.55, 0), rz=90), Thing("dining_chair", at=(1.48, 1.55, 0), rz=-90), Thing("dining_chair", at=(.75, .72, 0), rz=180)], focus=4.0)
sh(165.5, "fogD", "facing", Cam(push=.6), [A_((.15, 1.9), 60, "idle-talking", look=(1.0, 1.3, 1.5)), hero((-.45, 1.2), 100, "stand-hands-pockets", look=(1.0, 1.3, 1.5)), B_((-.75, 2.4), 70, "idle-listening", look=(1, 1.3, 1.5)), who("man_shirt4", id="boss")((1.05, 1.15), -122, [(0, "yes"), (2.4, "idle-talking")], look=(.1, 1.9, 1.5))], snd=[("birds", .3, 6, .6)], things=[CAR((-.4, -4.6, .02), 172)], focus="a")
sh(172.3, "fogD", "path", Cam(push=.7, truck=.1), [who("man_shirt4", id="boss")((.75, -1.6), 222, [(0, "idle-talking"), (1.8, "interact", {"face": 168, "turn": .7})], look=[(0, (.0, -1.2, 1.5)), (1.8, (1.5, 5, 1.4))]), hero((-.15, -2.0), 150, "idle-listening", look=[(0, (.75, -1.6, 1.5)), (2.4, (1.0, 4, 1.3))]), A_((.05, -.9), 170, "stand-hands-pockets", look=(1.2, 5, 1.3))], snd=[("birds", .2, 5, .6)], focus="boss")
sh(178.2, "fogD", "tree", Cam(push=.25, truck=.08), hero((1.15, .25), -40, "idle-talkingphone", hold={}), snd=[("phone", .2, .8, .3), ("birds", .6, 3, .5)], things=[Thing("phone", on=("hero", "hand_r", "phone"))])
sh(181.3, "fogD", "path", Cam(start=(.2, 0, .8), push=.6), [guide((.95, 6.4), 0, [(0, "walk", (.55, 1.0)), (4.0, "greeting")], look=(-.2, -.6, 1.5)), hero((-.15, -.5), 170, [(0, "stand-calm"), (3.9, "greeting")], look=(.6, 2, 1.5)), A_((.62, -.9), 175, "stand-hands-pockets", look=(.6, 2, 1.5))], snd=[("birds", .2, 4, .5), ("steps_gravel", .3, 3.6, .5)], focus="guide")
sh(190.2, "fogD", "facing", Cam(start=(.15, 0, .4), push=.5), [guide((.45, 3.4), 0, [(0, "walk", (.40, -5.0))]), hero((-.75, 4.3), 0, [(0, "walk-carry", (-.45, -4.2))]), A_((1.15, 4.4), 0, [(0, "walk", (.95, -4.0))]), B_((.15, 5.4), 0, [(0, "walk-carry", (.2, -3.2))])], snd=[("steps_gravel", .2, 4.6, .6), ("birds", .4, 4, .5)], focus="hero")
sh(199.3, "campD", "fire", Cam(push=.35, truck=.10), round_fire("sit-calm", "sitting-idle", "sit-calm", "sitting-talking"), snd=[("birds", .3, 5, .5)], focus="guide")
sh(204.3, "fogD", "meadow", Cam(push=1.1), [guide((.7, 13.6), 180, [(0, "walk", (1.6, 19.5))]), hero((-.1, 12.6), 180, [(0, "walk-relaxed", (.7, 18.0))]), A_((.6, 12.2), 180, [(0, "walk", (1.5, 17.2))], look=(3, 22, 3)), B_((-.7, 12.0), 180, [(0, "walk-relaxed", (-.2, 17.0))])], snd=[("steps_gravel", .3, 5, .5), ("birds", .4, 5, .6)], focus="hero", haze=0.012)

# ================================================================== the tale at the fire
FIRE = dict(things=FL())
sh(210.6, "campN", "wide", Cam(push=.9, truck=-.2), round_fire("sit-calm", "sitting-idle", "sit-calm", "sit-calm"), snd=[("dog", 3.4, 1.2, .15)], things=FL(), focus="hero", join="dip.5")
sh(218.7, "campN", "fire", Cam(push=.35, truck=-.10), round_fire("sit-calm", "sitting-talking", "sitting-idle", "sit-calm", look="a"), things=FL(), focus="a")
sh(222.1, "campN", "faces", Cam(start=(.12, .02, .75), push=.20), round_fire("sit-calm", "sit-calm", "sit-calm", "sitting-idle"), snd=[("low_hit", 1.4, None, .4)], things=FL(), focus="guide")
sh(227.1, "campN", "fire", Cam(start=(.55, .02, .95), push=.35), round_fire("sit-calm", "sit-calm", "sit-calm", "sitting-talking"), snd=[("tension", 0, None, .35)], things=FL(.9), focus="guide")
sh(233.0, "campN", "faces", Cam(start=(-.05, 0, .35), push=.45), round_fire("sit-calm", "sit-calm", "sit-calm", "sitting-idle"), snd=[("tension", 0, None, .35), ("wind", .5, None, .35)], lv=dict(fire=fire(.7), moon=.35), things=FL(.8), focus="hero")
sh(239.0, "cemN", "outside", Cam(push=1.3, hand=.15), snd=[("low_hit", .2, None, .5), ("birds", 1.6, 1.2, .15)], focus=7.0, join="dip.3")
sh(247.5, "cemN", "wide", Cam(push=1.0, rise=.15, hand=.15), snd=[("whoosh", .6, 2.0, .3)], haze=keys((0, .03), (4, .055)), focus=6.0)
sh(251.5, "fogN", "meadow", Cam(push=.7, rise=.2, hand=.15), snd=[("wind", 0, None, .4)], lv=dict(moon=.9, sky=(.05, .08, .14)), haze=0.035, focus=9.0)
sh(256.3, "fogE", "path", Cam(push=.6, hand=.2), girl((.75, 6.0), 178, [(0, "walk-female", (1.0, 13.5))]), snd=[("steps_gravel", .4, 3, .25)], focus=9.0)
sh(259.6, "fogE", "among", Cam(push=.35, truck=.15), who("man_old3", id="man")((-1.5, 6.1), 60, [(0, "pick-up"), (1.9, "stand-calm")], look=[(1.8, (6, 9, 1.4))]), snd=[("steps_gravel", 1.2, 2, .25)], focus="man")
sh(268.5, "cemN", "outside", Cam(start=(.35, .1, 2.2), push=.7, hand=.2), who("man_old3", id="man")((.72, -8.2), 180, [(0, "walk-relaxed", (1.0, -3.4))]), snd=[("door", 2.0, 1.8, .5), ("steps_gravel", .2, 3, .5)], focus="man")
sh(272.4, "campN", "fire", Cam(start=(.60, .03, 1.05), push=.25, truck=.05), round_fire("sit-calm", "sit-calm", "sit-calm", "sitting-talking"), snd=[("tension", 0, None, .35)], things=FL(.9), focus="guide")
sh(278.0, "campN", "tent", Cam(push=.30, truck=-.10), round_fire("sit-calm", "sit-calm", "sit-calm", "sit-calm"), snd=[("tension", 0, None, .35), ("cloth", 1.6, 1.2, .3)], things=FL(.8), lv=dict(tent=failing(1.0, 4, 3)), focus=4.6)
sh(282.2, "campN", "faces", Cam(start=(.28, .02, -.05), push=.22, truck=.06), round_fire("sitting-talking", "sitting-talking", "sit-calm", "sit-calm", look="guide"), things=FL(1.05), focus="hero")
sh(289.6, "campN", "tent", Cam(start=(.15, .05, .35), push=.45), hero((-3.42, 3.15), 205, "sleeping", lift=.10), things=LOW(), lv=dict(fire=fire(.30), tent=keys((0, .7), (2.4, .16)), moon=.8), focus=4.4, expose=1.7, bounce=.25)
sh(296.0, "campD", "lake", Cam(start=(.2, .05, .2), push=.8), [hero((-12.7, -2.5), -110, "sit-ground-idle"), B_((-11.35, -1.65), -120, "sit-ground-idle"), A_((-13.2, -.9), -120, [(0, "stand-calm")])], snd=[("birds", .3, 3, .6), ("splash", 1.0, 1.0, .5)], focus="hero")

# ================================================================== the fog
WALK4 = lambda y0, L, m="walk": [hero((.55, y0), 180, [(0, m, (.75, y0 + L))]), guide((.35, y0 + 3.0), 180, [(0, m, (.95, y0 + 3 + L))]), A_((1.05, y0 + 2.0), 180, [(0, m, (.55, y0 + 2 + L))]), B_((-.05, y0 + 1.5), 180, [(0, m, (.20, y0 + 1.5 + L))])]   # noqa: E731
sh(302.0, "fogD", "path", Cam(start=(.10, .0, 1.1), push=.6), WALK4(-3.6, 5.2), snd=[("steps_gravel", .2, 3.4, .6), ("birds", .3, 3, .5)], focus="hero")
sh(309.2, "fogM", "among", Cam(push=.5, truck=.2), snd=[("whoosh", .4, 3.0, .35)], haze=keys((0, 0.012), (5.4, 0.055)), haze_col=(.27, .30, .33), lv=dict(sky=.8, sun=keys((0, .9), (4, .1))), focus=6.0)
sh(316.3, "fogF", "path", Cam(start=(.0, .02, 1.3), push=.9, hand=.6), hero((.55, -1.6), 180, [(0, "idle-subtle"), (.8, "look-over-shoulder")], look=[(2.2, (-3, 2, 1.5))]), snd=[("silence", .3, 1.6, .6), ("breath", 1.6, 2.4, .5)], haze=0.063, focus="hero")
sh(323.3, "fogF", "tree", Cam(push=.35, truck=.25, hand=.8), hero((.75, .15), 40, [(0, "angry"), (2.6, "look-over-shoulder")], look=[(0, (6, 6, 1.8)), (2.4, (-4, 3, 1.5))]), snd=[("tension", 0, None, .4), ("steps_gravel", 2.6, 2.0, .3)], haze=0.05, focus="hero")
sh(328.0, "fogF", "among", Cam(start=(-.05, 0, .7), push=.3, truck=-.25, hand=.7), hero((-3.4, 6.1), 90, [(0, "walk-cautious", (.8, 6.6))], look=[(0, None), (2.6, (4, 12, 1.5))]), snd=[("steps_gravel", .2, 5, .5)], haze=0.05, lv=dict(sky=keys((0, (.55)), (5, .16))), haze_col=(.13, .155, .19), focus="hero")
sh(333.1, "cemN", "outside", Cam(start=(.0, .02, 1.0), push=1.4, hand=.2), snd=[("reverse", 0, 1.0, .5), ("low_hit", .9, None, .5)], haze=.05, focus=7.0, flash=lambda t: (.6, .65, .7, .5 * math.exp(-t * 5)))
sh(340.2, "fogE", "path", Cam(push=-.4, start=(.05, 0, .9), hand=.9), hero((.75, 4.6), 0, [(0, "walk-cautious", (.35, 2.2))], look=[(0, (-4, 2, 1.5)), (2.0, (4, 0, 1.5)), (4.2, (0, -4, 1.4))]), snd=[("breath", .4, 5, .6), ("heartbeat", 1.6, 4, .5), ("steps_gravel", .2, 5, .4)], focus="hero")
sh(346.3, "fogE", "tree", Cam(push=.30, truck=.10), hero((1.62, .30), -28, [(0, "sit-ground-idle")], look=[(0, (-2, -3, .8)), (2.4, (-6, 2, 1.0))]), snd=[("cloth", .3, .8, .5), ("breath", 1.4, 2.4, .4)], focus="hero")
phone_shot(350.2, phone("لا توجد شبكة", who="الهاتف", t0=.5, time_="17:52"), lamp=.14, emit=3.4, snd=[("beep", .8, None, .4), ("breath", 1.0, 2.0, .4)])
sh(354.1, "fogE", "tree", Cam(start=(.30, .05, .85), push=.5, hand=.3), hero((1.62, .30), -28, [(0, "sit-ground-idle")], look=[(0, (1.3, -.4, .5)), (1.5, (.4, -2.4, .95))]), snd=[("silence", .0, 1.3, .9), ("cloth", 1.2, .5, .7), ("low_hit", 1.35, None, .9)], focus="hero", lv=dict(moon=keys((0, .2), (1.6, .02))))
sh(358.1, "fogE", "tree", Cam(start=(-.30, .05, .35), push=.45, truck=.12, hand=.7), hero((1.62, .30), -28, "sit-ground-idle", look=[(0, (.8, -2, 1.0)), (2.8, (3.4, -1.6, 1.3)), (5.0, (-1.5, -2, 1.2))]), snd=[("heartbeat", 0, 7, .8), ("breath", .6, 6, .6), ("tension", 2.0, None, .4)], focus="hero", haze=0.042)
sh(365.4, "fogE", "facing", Cam(start=(.10, .0, .6), push=1.0, hand=.2), [girl((.15, -3.2), 6, "stand-calm"), hero((1.62, .30), -28, [(0, "sit-ground-idle"), (4.4, "stand-calm")], look=(.15, -3.2, 1.4))], snd=[("reverse", 0, .9, .5), ("wind", .5, None, .4)], haze=keys((0, 0.067), (3.4, 0.053)), focus="girl")
sh(372.3, "fogE", "path", Cam(start=(.05, .02, 1.6), push=.6, truck=.1), [girl((.15, -1.1), 176, "stand-calm"), hero((.95, 1.0), -18, [(0, "idle-talking"), (4.0, "idle-listening")], look=(.15, -1.0, 1.5))], focus="hero", snd=[("wind", 0, None, .35)])
sh(379.6, "fogE", "facing", Cam(start=(.0, .02, .6), push=.4, truck=-.12), [girl((.55, 3.5), -6, "stand-calm"), hero((-.40, 1.5), 165, [(0, "idle-listening"), (2.6, "yes")], look=(.5, 3.5, 1.5))], focus="hero")
sh(384.6, "fogE", "among", Cam(start=(.6, 0, 1.0), push=.35, truck=.2), [hero((-1.9, 6.7), 80, [(0, "idle-listening")], look=(.3, 7.6, 1.5)), girl((.2, 7.6), 120, "idle-subtle")], focus="hero")
sh(391.6, "campN", "faces", Cam(start=(.75, .02, 1.05), push=.2), round_fire("sit-calm", "sit-calm", "sit-calm", "sitting-talking"), things=FL(.8), snd=[("reverse", 0, .7, .4), ("tension", 0, None, .4)], focus="guide", expose=.75, grade=dict(sat=.7, punch=1.2))
sh(396.8, "fogE", "path", Cam(start=(.05, .0, .2), push=1.1, roll=(0, 2.5)), [hero((.25, .2), 175, [(0, "stand-calm"), (1.0, "walk-relaxed", (.35, 5.8))]), girl((1.45, 4.6), 180, [(0, "walk-female", (1.75, 12.0))])], snd=[("riser", .4, 3.2, .4), ("steps_gravel", 1.0, 2.8, .5)], focus="hero")
sh(404.4, "fogN", "meadow", Cam(push=1.2, hand=.4), [hero((-.1, 13.2), 180, [(0, "walk-relaxed", (.6, 17.2))]), girl((.9, 15.8), 180, [(0, "walk-female", (1.9, 21.0))])], snd=[("steps_gravel", .2, 5, .5), ("birds", 2.2, 1.0, .12)], focus="hero", haze=0.034)

# ================================================================== beside the grave
sh(421.0, "cemD", "grave", Cam(push=.35, truck=-.10, hand=.3), hero((.10, -.22), 100, [(0, "sleeping"), (2.2, "wake-up")]), snd=[("birds", .3, 3, .4), ("breath", 2.4, 2.0, .7)], at=S(420.95) - .6, join="dip1.0", focus="hero")
sh(425.3, "cemD", "wide", Cam(start=(-.1, .2, .5), push=.7, hand=.5), hero((.10, -.22), 100, [(0, "sit-ground-idle")], look=[(0, (-1.0, 1.0, .3)), (1.4, (-3, 4, .4))]), snd=[("heartbeat", .2, 4, .6), ("low_hit", .3, None, .7)], focus="hero")
sh(428.6, "cemD", "gate", Cam(push=.4, hand=1.0), hero((.0, 2.6), 0, [(0, "jog", (.85, -5.6))]), snd=[("steps", .2, 2.6, .8), ("breath", .3, 3, .7)], focus="hero")
sh(433.2, "cemD", "outside", Cam(start=(-.12, .0, .7), push=.5, hand=.6), [hero((.9, -3.6), 0, [(0, "jog", (.75, -8.6)), (1.9, "idle-hurt")]), A_((-.25, -9.2), 160, "shiver", look=(.8, -7, 1.5)), B_((1.55, -10.3), 200, "stand-look-down")], snd=[("steps", .1, 1.6, .7), ("breath", .8, 3, .6)], focus="a")
sh(437.4, "cemD", "gate", Cam(start=(-.3, .05, 3.6), push=.4, hand=.5), [A_((.95, -5.5), 130, "shiver", look=(1.9, -5, 1.4)), B_((1.75, -5.7), 200, "idle-hurt"), hero((-.10, -4.9), 60, "stand-look-down")], snd=[("breath", .4, 4, .5), ("dread", 0, None, .4)], focus="a")
sh(446.7, "fogM", "path", Cam(push=.6, hand=.5), [hero((.35, -2.4), 180, [(0, "walk-cautious", (.6, .4))], look=[(0, (-3, 3, 1.5)), (1.6, (4, 4, 1.5))]), A_((-.35, -1.4), 178, [(0, "walk-cautious", (-.1, 1.4))]), B_((1.0, -.9), 180, [(0, "walk-cautious", (1.1, 1.8))])], snd=[("steps_gravel", .2, 3.4, .5), ("birds", .6, 2, .3)], focus="hero")
sh(450.2, "fogM", "tree", Cam(start=(.10, .25, .55), push=.3), hero((.70, -.10), -45, "phone-read"), things=[Thing("phone", on=("hero", "hand_r", "phone"), pics={"face": phone("تم الاتصال بالشبكة", who="الهاتف", t0=1.6, time_="07:14")}, emit={"face": .9})], snd=[("beep", 2.6, None, .7)], focus="hero")
sh(459.4, "campE", "wide", Cam(push=.5, truck=.15), guide((-.6, -1.5), 60, "idle-talkingphone"), things=[Thing("phone", on=("guide", "hand_r", "phone"))], snd=[("birds", .3, 4, .4)], lv=dict(sky=(.55, .55, .62), sun=.35, fire=0, tent=0), haze=.03, haze_col=(.25, .26, .28), focus="guide")
sh(468.4, "fogM", "path", Cam(start=(.15, 0, 1.0), push=.3, hand=.5), [guide((.75, 7.4), 0, [(0, "jog", (.35, .9)), (1.7, "idle-hurt")]), hero((-.35, -.9), 168, "stand-calm", look=(.6, 3, 1.5)), A_((.85, -1.2), 178, "stand-calm", look=(.6, 3, 1.5))], snd=[("steps_gravel", .1, 1.7, .7)], focus="guide")
sh(472.4, "fogM", "facing", Cam(push=.5), [hero((-.30, 3.8), 0, [(0, "walk-relaxed", (-.35, -.6))]), guide((.55, 3.6), 0, [(0, "walk-relaxed", (.55, -.9))], look=[(1.2, (-.3, 1, 1.5))]), A_((.1, 4.8), 0, [(0, "walk-relaxed", (.1, .6))]), B_((-.75, 5.2), 0, [(0, "walk-relaxed", (-.8, 1.0))])], things=[CAR((-.4, -5.2, .02), 172)], snd=[("steps_gravel", .2, 5, .5)], focus="guide", haze=0.03)

# ================================================================== home, and the mirror
sh(478.4, "roadD", "wood", Cam(push=.4, hand=.4), things=[CAR(lambda t: (-1.65, 46 - 11.0 * t, .06), 0)], snd=[("car", 1.0, 5.4, .8), ("whoosh", 3.4, 1.4, .5)], focus=12.0, aperture=.35)
sh(486.2, "qD", "home", Cam(push=.4, truck=-.15), hero((-1.7, -10.1), -120, [(0, "walk-injured", (-2.75, -9.75)), (2.2, "walk-injured", (-2.70, -8.3))]), snd=[("door_slam", .2, None, .5), ("engine_start", 1.6, 1.6, .4)], focus="hero")
sh(491.3, "salD", "wide", Cam(start=(.1, .05, .1), push=.35), [mother((-1.15, 2.0), 0, "sit-calm", look=(-.4, 1.0, .9)), father((.35, 2.0), 0, "sitting-idle", look=(-.4, 1, .9)), hero((1.45, -2.0), 172, [(0, "walk-relaxed", (1.25, -.5))], look=(-.4, 1.8, 1.1))], snd=[("door", .2, .8, .4), ("glass", 1.4, None, .3), ("birds", .4, 4, .4)], focus="mother")
sh(498.4, "salD", "table", Cam(push=.25, truck=.08), [mother((-1.15, 2.0), 24, "sitting-talking", look=(1.2, .2, 1.5)), father((.05, 2.0), -12, "sit-calm", look=(1.2, .2, 1.5))], snd=[("glass", .8, None, .35)], focus="mother")
sh(504.2, "salD", "wide", Cam(start=(.5, .1, .8), push=.25, truck=.1), [hero((1.25, -.5), 170, [(0, "head-nod"), (1.2, "walk-injured", (1.5, -2.3))]), mother((-.30, 2.0), 0, "sit-calm", look=(1.2, -.5, 1.5))], snd=[("steps", 1.3, 3.2, .4)], focus="mother")
sh(510.3, "homeD", "bath", Cam(push=.18, truck=.10), hero((.35, 4.45), 130, [(0, "stand-calm"), (1.0, "idle-subtle")], look=(1.4, 4.7, 1.4)), snd=[("splash", .1, 1.6, .5)], lv=dict(bath=flicker(.9, .06)), fog=.5, haze=.05, haze_col=(.10, .11, .10), focus="hero")
sh(514.6, "homeD", "mirror", Cam(push=.42, truck=.12, hand=.3), hero((.84, 4.94), 92, [(0, "idle-subtle"), (1.8, "stand-calm")], look=[(0, (1.45, 4.68, 1.0)), (.7, (1.5, 4.80, 1.5))]), snd=[("silence", .7, 1.7, .8), ("low_hit", 2.4, None, 1.0), ("heartbeat", 2.4, 2.4, .7), ("riser", .3, 2.2, .5)], lv=dict(bath=lambda t: .9 if t < 2.4 else failing(.85, 3)(t)), focus=2.2)
sh(519.6, "homeD", "landing", Cam(start=(0, 0, .4), push=-.3, hand=1.2), hero((-.05, 3.7), 0, [(0, "jog", (.05, -1.7))]), things=[BATH(80), ROOM(168)], lv=dict(bath=1), snd=[("steps_wood", .1, 1.6, .8), ("breath", .3, 2.4, .8), ("door_slam", .5, None, .6)], focus="hero")
sh(523.2, "homeD", "stairs", Cam(push=.35, hand=.6), [mother((-.40, -6.1, -1.32), 180, [(0, "walk", (-.35, -3.9, 0)), (2.0, "walk-relaxed", (-.05, -2.8))], look=(.0, -1.5, 1.4)), hero((.55, -1.35), -60, "stand-look-down", lean=6, look=(-.1, -2.9, 1.3))], snd=[("steps_wood", .1, 3, .6)], focus="mother")
sh(528.2, "homeD", "landing", Cam(start=(.1, .02, 1.0), push=.3, hand=.6), [hero((-.10, -.35), 60, "angry", look=(.6, -.5, 1.5)), mother((.55, -.55), -70, "idle-listening", look=(-.1, -.4, 1.5))], things=[BATH(80), ROOM(168)], lv=dict(bath=1), snd=[("breath", .2, 3, .5)], focus="hero")
sh(536.2, "homeD", "bath", Cam(start=(-.12, 0, .30), push=.15, hand=.6), [hero((.55, 4.60), 95, [(0, "reject"), (1.2, "stand-calm")], look=(1.5, 4.7, 1.45)), mother((-.10, 4.75), 95, "idle-listening", look=(1.5, 4.7, 1.4))], snd=[("steps", .1, 1.2, .5)], focus="mother")
sh(538.4, "homeD", "mirror", Cam(start=(.06, .02, .12), push=.30, hand=.3), [hero((.84, 4.62), 90, "stand-calm", look=(1.5, 4.68, 1.5)), who("man_teen", id="mhero", phase=.4)((2.16, 4.62), -90, "stand-calm", look=(1.5, 4.68, 1.5)), mother((.30, 5.02), 84, "idle-subtle", look=(1.5, 4.8, 1.5)), who("woman_scarf2", id="mmother", phase=.4)((2.70, 5.02), -84, "idle-subtle", look=(1.5, 4.8, 1.5))], snd=[("reverse", .1, .8, .4), ("low_hit", .9, None, .5)], focus=2.0)
sh(545.3, "homeD", "landing", Cam(start=(-.1, .05, .95), push=.25), [mother((.45, -.6), -75, "idle-talking", look=(-.2, -.5, 1.5)), hero((-.25, -.5), 80, [(0, "stand-look-down"), (2.6, "yes")])], things=[BATH(80), ROOM(168)], focus="mother")
sh(550.2, "homeD", "bed", Cam(start=(.2, .05, .2), push=.3), hero((-5.35, -1.75), -95, "stand-calm", look=(-8, -1.6, 2.2)), snd=[("birds", .4, 2.6, .5)], lv=dict(day=(1.1, .95, .72)), focus="hero")

# ================================================================== the nights
sh(553.3, "homeDark", "landing", Cam(push=.9, hand=.15), things=[BATH(0), ROOM(90)], lv=dict(hall=failing(.55, 2, 4), bath=.35), snd=[("tick", .2, 4, .4), ("door", 2.6, 1.0, .25)], focus=5.0)
TINTS = dict(hero=dict(wool0=(.6, .9, 3.4), wool1=(.6, .8, 2.6)), a=dict(wool0=(.35, 3.0, 2.6), wool1=(.35, 2.4, 2.0)), b={})


def cov(*who, low=()):
    """A blanket over everyone who lies: from the chest down, or from the waist for those who sit up."""
    return [Thing("k03_cover_low" if q.id in low else "k03_cover", at=(q.p0[0], q.p0[1], q.lift + .045), rz=q.face, id=f"cov_{q.id}", tint=TINTS.get(q.id, {})) for q in who]



HB = lambda do, y=-2.9, **k: hero((-5.4, y), 180, do, lift=.44, **k)   # noqa: E731   he lies in his own bed
sh(557.4, "homeDark", "bed", Cam(push=.45, roll=(0, -3), hand=.5), HB("sleeping", y=-3.15), snd=[("breath", .2, 3.4, .7), ("whoosh", 1.4, 1.8, .4)], lv=dict(moon=flicker(2.2, .5, 2), day=(.03, .05, .11)), focus="hero")
sh(561.2, "homeD", "bed", Cam(start=(.35, .0, .75), push=.3), hero((-5.4, -2.9), 180, [(0, "wake-up")], lift=.44, look=[(3.4, (-5.4, -2.2, .8))]), snd=[("breath", .3, 1.6, .7), ("low_hit", 2.2, None, .6)], lv=dict(day=(.7, .72, .8)), focus="hero")
sh(567.3, "homeD", "desk", Cam(push=.30, truck=.08), winter((-3.1, -1.5), 200, [(0, "stand-look-down"), (2.0, "stand-hands-pockets")]), snd=[("cloth", .3, 1.2, .6), ("birds", .5, 3, .4)], things=[CHAIR()], focus="hero")
sh(571.4, "salD", "table", Cam(start=(.15, .02, .35), push=.25), [winter((.10, 2.0), 0, "sit-calm", look=(-.4, 1, .6)), mother((-1.15, 2.0), 0, "sitting-idle", look=(.1, 1.95, 1.0))], snd=[("glass", .6, None, .3)], focus="hero")
sh(574.6, "homeN", "desk", Cam(start=(.10, .05, .1), push=.35), winter((-3.6, -.72), 180, "sit-desk-read"), things=[CHAIR()], lv=dict(day=lambda t: tuple(np.array([.012, .02, .045]) + np.array([1.0, .9, .78]) * max(0, math.sin(t * 2.4)) ** 3), lamp=lambda t: .2 + .8 * (math.sin(t * 2.4) < .1), moon=lambda t: max(0, -math.sin(t * 2.4))), snd=[("tick", 0, 5, .7), ("whoosh", .5, 2.0, .3)], focus="hero")
sh(579.3, "salN", "wide", Cam(push=.35, truck=.1), [mother((-1.15, 2.0), 32, "sitting-talking", look=(.3, 2, 1)), father((.35, 2.0), -30, "sit-calm", look=(-1, 2, 1)), winter((2.34, .35), -90, "sit-calm", look=(1.2, -.6, .1))], snd=[("glass", .8, None, .3), ("tv", 0, None, .2)], focus="hero")
sh(583.3, "homeD", "bed", Cam(start=(-.15, .05, .35), push=.3), winter((-4.88, -2.6), 90, [(0, "sit-phone-read")]), things=[Thing("phone", on=("hero", "hand_r", "sit-phone"))], snd=[("beep", 1.4, None, .4)], lv=dict(day=(.8, .62, .48)), focus="hero")
phone_shot(588.2, phone("اتفقنا.\nفي المقهى\nهذا المساء", who="صديق", t0=.7, time_="16:20"), snd=[("beep", .8, None, .6)])
sh(593.4, "qE", "home", Cam(push=.5), winter((-2.55, -7.9), 0, [(0, "walk", (-2.65, -10.1)), (1.8, "walk", (2.6, -11.0))]), snd=[("door_slam", .1, None, .5), ("steps", .3, 5, .5)], focus="hero")
sh(599.4, "qE", "lane", Cam(push=.6, hand=.4), winter((-.1, -4.6), 180, [(0, "walk", (.05, .8))]), snd=[("steps", .2, 4, .6), ("cat", 2.4, 1.0, .3)], focus="hero")
sh(604.2, "qE", "wall", Cam(push=.3, truck=-.03), [thief1((1.12, 4.4), -100, "idle-foldarms", look=(0, 1, 1.4)), thief2((.55, 5.2), -30, "stand-hands-pockets", look=(0, 1, 1.4))], snd=[("tension", 0, None, .45), ("dog", 1.4, 1.2, .3)], focus="t1")
sh(608.3, "qE", "lane", Cam(start=(-.25, .05, 1.6), push=.5, hand=.5), winter((.0, -1.6), 180, [(0, "walk", (.1, 2.6))]), snd=[("steps", .1, 4, .6), ("tension", 0, None, .45)], focus="hero")
sh(612.3, "qE", "wall", Cam(start=(.1, .0, .2), push=.25, hand=.8), [winter((-.65, 3.1), 170, "stand-calm", look=(.6, 4.6, 1.6)), thief1((.45, 4.4), -35, [(0, "stand-calm")], look=(-.6, 3.1, 1.6)), thief2((1.05, 4.9), -40, "stand-calm", look=(-.1, 3.1, 1.6))], snd=[("low_hit", .2, None, .7), ("tension", 0, None, .6)], focus="t1")
sh(618.4, "qE", "wall", Cam(start=(.05, .04, -.1), push=.12, hand=.6), [thief1((.45, 4.4), -35, "idle-talking", look=(-.6, 3.1, 1.6)), thief2((1.05, 4.9), -40, "idle-foldarms", look=(-.6, 3.1, 1.6)), winter((-.65, 3.1), 170, "stand-hands-pockets", look=(.45, 4.5, 1.6))], snd=[("tension", 0, None, .6), ("heartbeat", .6, 4, .4)], focus="t1")
sh(623.2, "qE", "wall", Cam(start=(-.10, .05, .05), push=.3, hand=.7), [winter((-.65, 3.1), 180, [(0, "walk", (-.95, 6.4))], look=(-3, 9, 1.3)), thief1((.45, 4.4), -50, "stand-calm", look=(-.7, 4.6, 1.6)), thief2((1.05, 4.9), -50, "confused", look=(-.7, 4.6, 1.6))], snd=[("steps", .2, 3, .6)], focus="hero")
sh(626.5, "qE", "wall", Cam(start=(.0, .04, .12), push=.12, hand=.7), [winter((-.55, 4.4), 178, [(0, "walk-relaxed", (-.55, 5.0)), (1.2, "stand-calm")]), thief1((.15, 3.5), 185, [(0, "walk", (-.12, 4.30)), (1.0, "interact")], look=(-.5, 5, 1.6), bend={"upperarm_r": (0, 0, 0)})], snd=[("cloth", 1.3, .4, .7), ("silence", 1.8, 1.6, .6)], focus="hero")
sh(630.3, "qE", "wall", Cam(start=(.0, .08, 1.4), push=.25, hand=.6), [thief1((.20, 4.4), -170, "stand-calm", look=(-.2, 5.5, 1.6)), winter((-.2, 5.5), 178, [(0, "stand-calm"), (.5, "idle-subtle", {"face": 20, "turn": .9})], look=[(.4, (.2, 4.4, 1.6))])], snd=[("riser", .2, 2.8, .7), ("low_hit", 1.4, None, .5)], lv=dict(lamp=lambda t: 1 if t < 1.2 else failing(.9, 5)(t)), focus="t1")
sh(634.3, "qE", "lane", Cam(start=(.0, .0, 1.2), push=-.4, hand=1.3), [thief1((.2, 3.6), 0, [(0, "sprint", (.1, -6.4))]), thief2((-.5, 4.6), 20, "confused")], snd=[("run", .1, 2.8, .9), ("breath", .2, 2.4, .8), ("low_hit", .2, None, .7)], focus="t2")
sh(639.4, "qE", "wall", Cam(start=(.15, .05, .35), push=.2, hand=1.0), [thief2((.35, 4.7), 160, [(0, "confused"), (2.6, "angry")], look=[(0, (1, -3, 1.4)), (1.6, (-.3, 6.2, 1.5))]), winter((-.35, 6.3), 10, "stand-calm", look=(.35, 4.7, 1.5))], snd=[("tension", 0, None, .6), ("dog", 1.0, 1.4, .4)], focus="t2")
sh(644.2, "qE", "wall", Cam(start=(.02, .04, -.05), push=.14, hand=1.0), [thief2((.25, 3.3), 175, [(0, "angry"), (1.75, "sprint", (.30, 7.3))], look=(-.6, 6.0, 1.4)), winter((-.75, 6.0), 20, [(0, "dizzy")])], snd=[("run", 1.7, 1.0, .8), ("riser", .2, 2.4, .6)], focus="t2")
sh(647.0, "qE", "wall", Cam(start=(.35, -.45, 1.6), push=.2, hand=.5), [thief2((.75, 7.15), 95, "lie-side"), winter((-.55, 5.9), 120, "stand-calm", look=(.75, 7.1, .2))], snd=[("low_hit", 0, None, .9), ("silence", .4, 1.6, .7), ("breath", 1.8, 2, .5)], lv=dict(lamp=lambda t: failing(.9, 6)(t)), focus="hero")
sh(652.7, "qE", "lane", Cam(push=-.5, start=(0, .0, .6), hand=1.3), winter((-.2, 7.2), 0, [(0, "sprint", (.35, -9.0))]), snd=[("run", 0, 2.6, .9), ("breath", .2, 2.4, .7)], focus="hero")

# ================================================================== the café upstairs
sh(655.3, "cafE", "stairs", Cam(push=.35), [waiter((-.95, -2.0), -80, [(0, "stand-calm"), (2.6, "idle-talking")], look=(-2.0, -2.2, 1.2)), winter((-2.35, -4.8, -1.25), 180, [(0, "walk", (-2.35, -2.75, 0)), (1.6, "walk", (-1.95, -1.75)), (2.5, "idle-hurt")], look=[(3.2, (-.95, -2.0, 1.4))])], snd=[("steps_wood", .1, 1.8, .8), ("breath", .4, 4, .6)], focus="waiter")
sh(660.0, "cafE", "wide", Cam(push=.4, truck=-.15), [waiter((-1.15, .10), 100, [(0, "interact"), (1.6, "idle-subtle")], look=(.8, 1.2, 1)), A_((.85, 2.10), 0, "sit-calm"), B_((1.60, 1.42), -90, "sitting-idle")], snd=[("glass", 1.4, None, .3)], focus="waiter")
sh(668.3, "cafE", "table", Cam(push=.25, truck=.08), [winter((.10, 1.42), 90, [(0, "sitting-enter"), (1.6, "sit-calm")], look=(1.6, 1.4, 1.2)), A_((.85, 2.10), 0, "sit-calm", look=(.1, 1.4, 1.2)), B_((1.60, 1.42), -90, "sitting-talking", look=(.1, 1.4, 1.2))], snd=[("breath", .2, 2.4, .6), ("chair", .1, .8, .5)], focus="a")
sh(676.4, "cafE", "wide", Cam(start=(-.3, .1, .8), push=.4), [winter((.10, 1.42), 90, "sit-calm", look=(.85, 1.4, .7)), A_((.85, 2.10), 0, "sit-calm", look=(.85, 1.4, .7)), B_((1.60, 1.42), -90, "sit-calm")], snd=[("tick", .3, 3, .3)], focus="hero")
sh(680.3, "cafE", "table", Cam(start=(-.10, .03, .95), push=.2), [winter((.10, 1.42), 90, [(0, "sit-calm"), (1.8, "sit-phone-read")], look=[(0, (1.6, 1.4, 1.2)), (1.8, None)]), A_((.85, 2.10), 0, "sit-calm", look=(.1, 1.4, 1.1)), B_((1.60, 1.42), -90, "sit-calm")], things=[Thing("phone", on=("hero", "hand_r", "sit-phone"), emit={"face": .6})], snd=[("phone", 3.0, 1.6, .4)], focus="hero")
sh(685.3, "campE", "tent", Cam(push=.3), guide((-1.72, .12), 90, "sit-calm", lift=SEAT), things=LOW(), snd=[("beep", .1, None, .4)], focus="guide")
sh(692.3, "cafE", "table", Cam(start=(.25, .05, .85), push=.2, truck=.06), [winter((.10, 1.42), 90, "sitting-talking", look=(1.6, 1.6, 1.2)), A_((.85, 2.10), 0, "sit-calm", look=(.1, 1.4, 1.2)), B_((1.60, 1.42), -90, "sit-calm")], focus="hero")
sh(698.3, "campE", "fire", Cam(start=(.2, 0, .4), push=.3), guide((-1.05, 1.15), 25, "idle-talkingphone"), things=[Thing("phone", on=("guide", "hand_r", "phone")), *LOW()], focus="guide")
sh(704.2, "tab", "flat", Cam(push=.12, zoom=(.94, .88)), snd=[("beep", 1.2, None, .15)], lv=dict(lamp=.5, cold=.8), pics=MAP(pts=[(-6.30, 34.12, "غابة المعمورة"), (-8.50, 33.25, "الجديدة")], links=[(0, 1)], t0=-.4, step=.9), focus=.74, aperture=.5)
sh(711.3, "cafE", "wide", Cam(start=(.35, .02, .3), push=.35, truck=.1), [winter((.10, 1.42), 90, "sitting-talking", look=(1.6, 1.4, 1.2)), A_((.85, 2.10), 0, [(0, "sit-calm")], look=(.1, 1.4, 1.2)), B_((1.60, 1.42), -90, "sitting-idle")], lv=dict(sky=(.08, .09, .15), sun=0), focus="hero")

# ================================================================== the three stay together
sh(720.4, "qN", "home", Cam(push=.5, truck=.1), [winter((-2.75, -9.55), 100, "idle-talking", look=(-1.5, -10.0, 1.5)), A_((-1.50, -10.0), -100, "idle-listening", look=(-2.7, -9.6, 1.5)), B_((-1.75, -10.85), 170, "stand-hands-pockets", look=(-2.7, -9.6, 1.5))], snd=[("dog", 1.6, 1.4, .25)], focus="hero")
sh(725.4, "salN", "table", Cam(push=.25), [winter((.10, 2.0), -16, "sit-calm", look=[(0, (-1.1, 1.9, 1.15)), (1.6, (-.6, .9, .8)), (2.8, (-1.1, 1.9, 1.15))]), mother((-1.15, 2.0), 34, "sit-calm", look=(.1, 2, 1.1))], snd=[("glass", .8, None, .25)], focus="mother")
sh(731.4, "salN", "wide", Cam(start=(.1, 0, .35), push=.3), [mother((.20, .05), 40, "yes", look=(.95, -.8, 1.5)), winter((.95, -.80), -140, "idle-talking", look=(.35, -.1, 1.5))], focus="mother")
sh(736.6, "salN", "table", Cam(start=(.25, .05, .5), push=.2, truck=-.08), [mother((-1.15, 2.0), 34, "sitting-talking", look=(.1, 2, 1.1)), winter((.10, 2.0), -30, [(0, "sit-calm")], look=(-1.1, 2, 1.1))], focus="mother")
sh(742.0, "tab", "low", Cam(push=.10, truck=-.05), things=[Thing("photo", at=(.02, .05, .003), tilt=(-90, 0), rz=-6, s_=2.0, pics={"face": friends()}), Thing("cup", at=(-.24, .16, 0))], snd=[("paper", .3, .8, .4)], focus=.72, aperture=1.3)
sh(747.4, "qN", "home", Cam(start=(.5, -.05, 1.2), push=.4), [A_((-.6, -10.4), -125, [(0, "walk-suitcase", (-2.75, -9.35))]), B_((.5, -10.9), -125, [(0, "walk-carry", (-1.75, -10.15))]), winter((-2.6, -7.8), 0, "greeting", look=(-2.5, -9.6, 1.5))], snd=[("steps", .2, 3.6, .5)], focus="hero")
sh(752.3, "homeN", "bed", Cam(push=.30, truck=-.08), mother((-4.55, -2.7), -60, [(0, "fixing-kneeling")], look=(-5.3, -2.9, .5)), things=[Thing("k04_mattress", at=(-3.4, -2.75, 0), rz=0), Thing("k04_mattress", at=(-2.5, -2.75, 0), rz=2, tint={"mblanket": (.6, 1.1, .9)})], snd=[("cloth", .4, 1.4, .6), ("cloth", 2.6, 1.2, .5)], lv=dict(hall=.6), focus="mother")
sh(757.4, "salN", "wide", Cam(start=(-.1, .05, .55), push=.3), [mother((.10, .15), 50, "idle-talking", look=(.95, -.7, 1.5)), winter((.95, -.75), -140, [(0, "idle-listening"), (2.4, "yes")], look=(.1, .1, 1.5)), father((1.95, .30), -115, "stand-calm", look=(.9, -.6, 1.5))], things=[Thing("suitcase", at=(1.75, -.55, .22), rz=20)], focus="mother")
GAME = lambda: [Pic(lambda t: (f"game{int(t * 6)}", lambda: game(int(t * 6))), "tv", emit=2.4)]   # noqa: E731


def game(i):
    """A racing game of simple shapes on the television."""
    im = Image.new("RGB", (320, 184), (38, 92, 150)); d = ImageDraw.Draw(im); d.rectangle((0, 84, 320, 184), fill=(46, 104, 52)); s = 24 * math.sin(i * .16)
    for k in range(14, 0, -1):
        y0, y1 = 84 + 100 / k, 84 + 100 / max(k - .9, .9); c = (k + i) % 2; w0, w1 = 150 / k, 150 / max(k - .9, .9); x0, x1 = 160 + s * (k ** 1.5) * .18, 160 + s * (max(k - 1, 0) ** 1.5) * .18; d.polygon([(x0 - w0, y0), (x0 + w0, y0), (x1 + w1, y1), (x1 - w1, y1)], fill=(92, 92, 98) if c else (78, 78, 84)); c and d.polygon([(x0 - w0 * .04, y0), (x0 + w0 * .04, y0), (x1 + w1 * .04, y1), (x1 - w1 * .04, y1)], fill=(236, 226, 190))
    x = 160 + 30 * math.sin(i * .23); d.rounded_rectangle((x - 30, 132, x + 30, 160), 8, fill=(206, 48, 38)); d.rectangle((x - 20, 122, x + 20, 138), fill=(28, 30, 38)); d.ellipse((x - 30, 154, x - 14, 168), fill=(16, 16, 18)); d.ellipse((x + 14, 154, x + 30, 168), fill=(16, 16, 18)); return im


sh(764.4, "salN", "tv", Cam(push=.30, truck=.08), [winter((-1.35, -.30), 0, "sit-cross-legged", look=(-.85, -2.1, .8)), A_((-.60, -.45), 0, "sit-cross-legged", look=(-.85, -2.1, .8)), B_((.15, -.20), -8, "sit-cross-legged", look=(-.85, -2.1, .8))], pics=GAME(), lv=dict(tv=tv(1.2), lamp=.35), snd=[("beep", .6, None, .2), ("beep", 1.4, None, .2), ("whoosh", 2.0, 1.0, .2)], focus="a")
SLEEP = lambda a="sleeping", b="sleeping": [A_((-3.4, -2.85), 180, a, lift=.10), B_((-2.5, -2.85), 184, b, lift=.10, phase=1.7)]   # noqa: E731
sh(772.4, "homeDark", "bed", Cam(start=(.10, .1, .1), push=.3), [winter((-5.4, -3.15), 180, "lie-back", lift=.44), A_((-3.4, -2.85), 180, "lie-side", lift=.10), B_((-2.5, -2.85), 184, "sleeping", lift=.10)], things=[Thing("k04_mattress", at=(-3.4, -2.75, 0)), Thing("k04_mattress", at=(-2.5, -2.75, 0), rz=2, tint={"mblanket": (.6, 1.1, .9)})] + cov(*SLEEP("lie-side")), lv=dict(lamp=keys((0, .6), (1.8, 0)), moon=1.2), snd=[("switch", 1.2, None, .6)], focus="a")

# ================================================================== the bathroom door at night
MATS = lambda: [Thing("k04_mattress", at=(-3.4, -2.75, 0), id="m1"), Thing("k04_mattress", at=(-2.5, -2.75, 0), rz=2, id="m2", tint={"mblanket": (.6, 1.1, .9)})]   # noqa: E731
LINE = lambda e=5.0: Pic(lambda t: ("line", lambda: Image.new("RGB", (8, 8), (255, 214, 150))), at=(.0, 3.085, .007), size=(.84, .016), tilt=(-90, 0), emit=e)   # noqa: E731
STAIN = lambda **k: Thing("k04_card", at=(.12, 5.985, 1.45), s_=1.35, pics={"face": stain()}, casts=False, soft=0.0, **k)   # noqa: E731
sh(776.2, "homeDark", "bed", Cam(start=(.12, .05, .85), push=.3), [winter((-5.4, -2.9), 180, [(0, "sleeping"), (.6, "wake-up")], lift=.44)] + SLEEP("lie-side"), things=MATS() + cov(*SLEEP("lie-side")), snd=[("tick", .2, 4, .5), ("cloth", 1.2, .8, .5)], lv=dict(moon=1.3), focus="hero")
sh(780.2, "homeDark", "landing", Cam(push=.6, hand=.3), winter((-.75, -1.75), 90, [(0, "walk-cautious", (-.1, -1.3)), (1.6, "stand-calm")], look=(-.05, 3, 1.1)), things=[BATH(0), ROOM(168)], pics=[LINE(flicker(5, .3))], lv=dict(moon=2.0, bath=.05), expose=2.3, snd=[("steps_wood", .2, 1.4, .3), ("hum", .6, None, .4)], focus=4.6)
sh(786.3, "homeDark", "bed", Cam(start=(.35, .10, 1.0), push=.2, truck=-.12), SLEEP("lie-side"), things=MATS() + cov(*SLEEP("lie-side")), snd=[("breath", .3, 2.6, .4)], lv=dict(moon=1.3), focus="a")
sh(792.2, "homeDark", "landing", Cam(start=(.1, -.1, 1.6), push=.35, hand=.25), things=[BATH(0, 82, .7, 3.0), ROOM(168)], pics=[LINE(lambda t: 5.0 if t < .8 else 0)], lv=dict(moon=.8, bath=keys((0, .02), (.8, .05), (3.0, 1.0))), snd=[("silence", 0, .7, .8), ("door", .7, 2.4, .9), ("low_hit", 1.0, None, .6)], focus=3.2)
sh(796.3, "homeDark", "landing", Cam(start=(-.15, .1, .5), push=1.0, hand=.5), winter((-.05, -.6), 180, [(0, "walk-cautious", (-.02, 1.9))]), things=[BATH(82), ROOM(168)], lv=dict(moon=.8, bath=flicker(1, .15)), snd=[("steps_wood", .2, 4.0, .4), ("heartbeat", .4, 4, .6)], focus="hero")
sh(802.4, "homeDark", "mirror", Cam(start=(-.05, .05, .1), push=.25, hand=.5), winter((.10, 4.0), 20, [(0, "walk-cautious", (.25, 4.55)), (1.4, "stand-calm")], look=[(0, (.5, 6, 1.5)), (1.0, (.2, 6.5, 1.4))]), lv=dict(bath=flicker(.95, .2)), snd=[("steps_wood", .1, 1.2, .3), ("riser", .8, 3.2, .7)], focus="hero")
sh(814.6, "homeDark", "bath", Cam(start=(.0, .02, .15), push=.12, zoom=(.74, .64), hand=.4), things=[STAIN()], lv=dict(bath=flicker(.95, .2)), snd=[("low_hit", .1, None, .9), ("dread", 0, None, .6), ("splash", 1.4, 2.0, .15)], focus=3.1)
sh(820.2, "homeDark", "bath", Cam(start=(-.05, .04, .05), push=.22, hand=.6, roll=(0, 3)), winter((.50, 4.95), 172, "stand-calm", look=(.4, 6.5, 1.45)), things=[STAIN()], lv=dict(bath=failing(.95, 3, 2)), snd=[("heartbeat", 0, 5, .8)], focus="hero")
sh(825.0, "homeDark", "mirror", Cam(start=(.10, .0, .35), push=.2, hand=.6), winter((.30, 4.55), 15, "stand-calm", look=(.4, 6.5, 1.45)), lv=dict(bath=flicker(.8, .25)), snd=[("breath", .2, 2.6, .7), ("tension", 0, None, .6)], focus="hero")
sh(828.3, "homeDark", "landing", Cam(start=(.02, .03, 2.7), push=.35, hand=.2), winter((-.02, 4.1), 178, [(0, "stand-calm"), (1.35, "idle-subtle")]), things=[BATH(82), ROOM(168)], lv=dict(moon=.5, bath=lambda t: .9 if t < 1.35 else failing(.5, 7)(t)), snd=[("silence", .1, 1.2, .9), ("cloth", 1.25, .5, .8), ("low_hit", 1.4, None, 1.0)], focus="hero")
sh(832.3, "homeDark", "mirror", Cam(start=(.35, .02, .55), push=.15, hand=.8), winter((.30, 4.55), 15, [(0, "stand-calm"), (.3, "idle-subtle", {"face": -80, "turn": 1.4})], look=[(.6, (-.4, 3.0, 1.55))]), lv=dict(bath=keys((0, .5), (2.4, .03)), moon=.5), snd=[("riser", .1, 2.6, .8), ("breath", .2, 2, .7)], focus="hero")
sh(835.2, "homeDark", "landing", Cam(start=(.0, .10, .9), push=-.6, hand=.4), things=[BATH(82, 30, 1.2, 4.0), ROOM(168)], lv=dict(moon=keys((0, .45), (3.6, .12)), bath=.0, hall=lambda t: .35 if .4 < t < .5 or 1.5 < t < 1.62 or 2.7 < t < 2.76 else 0), snd=[("low_hit", .05, None, .8), ("dread", 0, None, .8), ("switch", .4, None, .5), ("switch", 1.5, None, .5), ("door", 1.4, 2.2, .5)], focus=4.0)
sh(839.2, "homeDark", "bed", Cam(start=(.9, .15, 1.4), push=.2, hand=.4), SLEEP("sleeping", "lie-side"), things=MATS() + cov(*SLEEP("sleeping", "lie-side")), lv=dict(moon=keys((0, .8), (3.2, .25), (5.2, 0))), expose=keys((0, 1.6), (3.4, 1.4), (5.4, .03)), snd=[("dread", 0, None, .9), ("whoosh", .3, 2, .4), ("heartbeat", 1.6, 3.0, .8), ("cloth", 3.5, .5, .9), ("low_hit", 3.6, None, .8)], focus="a")
class Mark(Thing):
    """A small round mark on the palm of the left hand."""

    def matrix(s, t, actors):
        g = np.eye(4); g[:3, 0], g[:3, 1], g[:3, 2], g[:3, 3] = np.array([0, 0, 1.0]) * s.s, np.array([1.0, 0, 0]) * s.s, np.array([0, 1.0, 0]) * s.s, (.0285, .072, .010); return actors["hero"].bone("hand_l") @ g


HENNA = lambda: Mark("k04_card", id="henna", s_=.05, pics={"face": lambda t: ("henna", henna)}, casts=False, soft=0.0)   # noqa: E731


def henna():
    """A round orange-brown mark as henna leaves on a palm."""
    n = 192; Y, X = np.mgrid[0:n, 0:n] / n * 2 - 1; r = np.random.default_rng(3); N = sum(a * np.asarray(Image.fromarray(r.normal(0, 1, (k, k)).astype("f4")).resize((n, n), Image.BICUBIC)) for k, a in ((9, .5), (40, .5))); d = .50 - np.hypot(X, Y) + .025 * N
    for a in np.arange(9) * 2 * math.pi / 9:
        d = np.maximum(d, .085 - np.hypot(X - .72 * math.cos(a), Y - .72 * math.sin(a)) + .012 * N)
    return Image.fromarray(np.clip(np.dstack([126 + 16 * N, 50 + 9 * N, 18 + 5 * N, np.clip(d * 22, 0, 1) * (205 + 22 * N)]), 0, 255).astype("u1"), "RGBA")


sh(845.2, "homeD", "bed", Cam(start=(.10, .05, .5), push=.3), [winter((-4.35, -2.80), 178, [(0, "sleeping"), (1.4, "wake-up")], lift=.02)] + SLEEP("sleeping", "lie-side"), things=MATS() + cov(*SLEEP("sleeping", "lie-side")), lv=dict(day=(1.05, .92, .74)), snd=[("birds", .2, 4, .6), ("breath", 2.6, 1.8, .5)], focus="hero", join="dip.8")
sh(850.3, "homeD", "bed", Cam(start=(-.35, .0, 1.2), push=.2), winter((-4.35, -2.75), 178, [(0, "sit-ground-idle")], lift=.0, look=[(0, (-3.4, -2.6, .3)), (2.2, (-2, -.5, 1.4))]), things=MATS(), lv=dict(day=(1.05, .92, .74)), snd=[("birds", .2, 4, .6)], focus="hero")
sh(855.2, "homeD", "landing", Cam(start=(.05, .02, .85), push=.5, hand=.7), winter((-.8, -1.7), 120, [(0, "walk", (-.05, -.6)), (1.1, "walk", (.0, 3.4))]), things=[BATH(0, 82, 2.0, 2.9), ROOM(168)], lv=dict(bath=.6), snd=[("steps_wood", .1, 3, .6), ("door", 2.0, .8, .5)], focus="hero")
sh(859.3, "homeD", "mirror", Cam(start=(.10, -.04, .25), push=.12), [winter((.84, 4.62), 90, [(0, "stand-look-down")], look=(1.2, 4.62, .9)), who("man_hoodie2", id="mhero", tint=RED)((2.16, 4.62), -90, "stand-look-down", look=(1.8, 4.62, .9))], snd=[("splash", .1, 3.2, .6)], lv=dict(day=.9, bath=.8), focus="hero")
sh(862.4, "homeD", "sink", Cam(zoom=(.66, .56), aim=(.10, .12), hand=.5), winter((.95, 4.65), 60, "hold-letter", look=(1.28, 4.95, 1.2)), things=[HENNA()], snd=[("splash", .1, .8, .4), ("low_hit", .5, None, .5), ("tension", .3, None, .4), ("breath", 2.6, 2.4, .5)], lv=dict(day=.9, bath=.9), focus=1.05)
sh(868.3, "homeD", "bed", Cam(start=(.15, .12, .25), push=.2), [winter((-4.45, -2.05), 100, "stand-look-down", lean=8, look=(-3.2, -2.7, .4)), A_((-3.4, -2.6), 178, [(0, "sleeping"), (.8, "sit-ground-idle")], look=[(1.4, (-4.3, -2.2, 1))]), B_((-2.5, -2.6), 178, [(0, "lie-side"), (1.4, "sit-ground-idle")], look=[(2.0, (-4.3, -2.2, 1))])], things=MATS(), snd=[("cloth", .3, 1.0, .5), ("cloth", 1.3, 1.0, .5)], lv=dict(day=(1.05, .95, .80)), focus="hero")
sh(873.4, "homeD", "bed", Cam(start=(.55, .06, 1.35), push=.2), [A_((-3.4, -2.6), 178, "sit-ground-idle", look=(-4.3, -2.2, 1.0)), winter((-4.35, -2.25), 80, "sit-ground-idle", look=(-3.4, -2.6, .8)), B_((-2.5, -2.6), 178, "sit-ground-idle", look=(-3.4, -2.6, .8))], things=MATS(), snd=[("low_hit", 3.0, None, .5), ("tension", 0, None, .4)], lv=dict(day=(1.05, .95, .80)), focus="a")
sh(880.2, "homeD", "stairs", Cam(start=(.0, .0, .2), push=.3, hand=.8), winter((-.3, -1.2), 0, [(0, "jog", (-.35, -3.6)), (.7, "jog", (-.35, -6.4, -1.5))]), snd=[("steps_wood", .1, 2.2, .9), ("breath", .2, 2, .5)], focus="hero")
sh(883.5, "salD", "wide", Cam(start=(-.05, .1, .2), push=.35, hand=.5), winter((1.3, -2.1), 176, [(0, "jog", (1.15, -.6)), (.6, "confused")], look=[(.6, (-2, 1.5, 1)), (2.4, (2.2, 1.5, 1))]), snd=[("steps", .0, .9, .7), ("silence", 1.0, 2.0, .3)], focus="hero")
sh(888.4, "salD", "table", Cam(start=(.10, .0, .2), push=.25), winter((.10, 2.0), 0, [(0, "sitting-enter"), (1.8, "sit-calm")], look=(-.4, 1, .6)), snd=[("tick", 0, 5, .6), ("cloth", .4, .5, .5)], focus="hero")

# ================================================================== the old port
sh(894.2, "portE", "quay", Cam(push=.8, truck=.15), winter((.35, -3.2), 180, [(0, "walk-relaxed", (1.15, .4))]), snd=[("steps", .2, 3.6, .4), ("birds", .6, 5, .5)], focus="hero", join="dip.4")
sh(897.6, "portE", "sea", Cam(push=.5, truck=-.15), winter((1.62, .5), 90, "sit-ground-crying"), snd=[("cry", .8, 2.4, .25), ("birds", .4, 3, .4)], focus="hero")
sh(906.5, "portE", "edge", Cam(push=.35, truck=-.12), winter((1.80, .5), 90, "sit-phone-read", lift=-.45), things=[Thing("phone", on=("hero", "hand_r", "sit-phone"), emit={"face": .6})], snd=[("power_up", .6, None, .4), ("beep", 2.0, None, .5)], lv=dict(sky=(.68, .54, .69), sun=.5), focus="hero")
phone_shot(910.1, phone("أين أنت؟\nاتصلنا بك\nمرارا", who="صديق", t0=.4, time_="19:12"), lamp=.35, snd=[("beep", .2, None, .6), ("beep", 1.0, None, .5), ("beep", 1.7, None, .5)])
sh(913.4, "portE", "edge", Cam(start=(-.05, .02, .55), push=.2, truck=-.10), winter((1.80, .5), 90, "sit-phone-read", lift=-.45), things=[Thing("phone", on=("hero", "hand_r", "sit-phone"), emit={"face": .8})], snd=[("typing", 3.6, 2.4, .5)], lv=dict(sky=(.54, .47, .68), sun=.2), focus="hero")

# ================================================================== a week of nights
SLIDE = lambda x0, x1, y, t0, t1, a=0, s=1: (lambda t: (x0 + (x1 - x0) * float(np.clip((t - t0) / (t1 - t0), 0, 1)) ** 1.6, y, 0))   # noqa: E731
sh(922.4, "salN", "wide", Cam(start=(-.10, .0, .1), push=.4), [winter((-1.15, 2.0), 0, "sit-calm", look=(1, -.5, 1)), A_((-.35, 2.0), 0, "sit-calm", look=(1.2, -2, 1.2)), B_((.42, 2.0), 0, "sit-calm", look=(-1, -1.5, 1))], things=[Thing("wood_chair", at=(1.2, -.55, 0), rz=200)], snd=[("tick", .2, 5, .6), ("dread", 0, None, .4)], focus="hero")
sh(930.6, "salN", "tv", Cam(start=(.05, -.10, .1), push=.35, hand=.4), things=[Thing("wood_chair", at=SLIDE(1.15, -.35, -1.15, .5, 2.3), rz=lambda t: 200 + 22 * float(np.clip((t - .5) / 1.8, 0, 1)))], lv=dict(lamp=lambda t: failing(.9, 5)(t), moon=.9, tv=0), snd=[("chair", .5, 1.8, .9), ("low_hit", .5, None, .6), ("glass", 2.4, None, .5)], focus=3.0)
sh(933.4, "salN", "table", Cam(start=(.05, .02, .35), push=.15, hand=1.0), [winter((.10, 2.0), 0, [(0, "sit-calm")], look=(-.9, -1.8, .7)), A_((-1.15, 2.0), 0, "sit-calm", look=(-.9, -1.8, .7))], lv=dict(lamp=lambda t: failing(.9, 9)(t), moon=1.0), snd=[("switch", .3, None, .6), ("switch", 1.0, None, .6), ("breath", .2, 2.0, .6)], focus="hero")
sh(935.8, "homeN", "desk", Cam(start=(.05, .02, .35), push=.25), winter((-3.6, -.72), 180, [(0, "sit-calm")], look=(-3.6, 0, .9)), things=[CHAIR(), Thing("phone", at=(-3.62, -.28, .775), tilt=(-90, 0), rz=8, emit={"face": lambda t: .9 if t % 1.2 < .7 else .2})], snd=[("phone", .3, 3.4, .5)], focus="hero")
sh(941.4, "qE", "home", Cam(start=(.35, .05, 1.8), push=.4), [guide((-.2, -10.9), -118, [(0, "walk-suitcase", (-2.10, -10.10)), (2.2, "greeting")], look=(-2.65, -9.6, 1.5)), winter((-2.95, -8.9), 40, [(0, "walk", (-2.68, -9.62)), (1.9, "greeting")], look=(-2.1, -10.1, 1.5))], snd=[("steps", .2, 2.2, .6), ("engine_start", 0, 1.4, .3)], focus="guide")
sh(945.4, "salN", "wide", Cam(start=(-.12, .05, .62), push=.25), [guide((.42, 2.0), -28, "sitting-talking", look=(-.8, 2, 1.1)), winter((-1.15, 2.0), 14, "sit-calm", look=(.4, 1.8, 1.1)), A_((-.35, 2.0), 16, "sit-calm", look=(.4, 2, 1.1)), B_((2.34, .75), -90, "sit-calm", look=(.4, 1.9, 1.1))], snd=[("glass", 1.0, None, .3), ("tension", 0, None, .3)], focus="guide")
sh(953.4, "tab", "flat", Cam(push=.08, zoom=(1.0, .94)), snd=[("paper", .1, .8, .5), ("beep", 1.0, None, .15)], lv=dict(lamp=.55, cold=.8), pics=MAP(pts=[(-8.50, 33.25, "الجديدة"), (-9.77, 31.51, "_الصويرة")], links=[(0, 1)], t0=-.3, step=1.0, lon=-8.9, lat=32.65, span=8.6), focus=.80, aperture=.5)
sh(957.0, "homeN", "bed", Cam(start=(-.15, .0, .95), push=.3), winter((-4.88, -2.75), 90, "sit-bed-edge", lift=.02, look=(-3, -2.4, .5)), things=[Thing("suitcase", at=(-3.95, -2.3, 0), rz=70)], snd=[("tick", .1, 5, .5)], focus="hero")

# ================================================================== to the clay houses
sh(963.4, "qD", "home", Cam(start=(.1, .0, .5), push=.35), [guide((-1.9, -10.3), 70, [(0, "walk-suitcase", (-.9, -10.1))]), winter((-2.85, -8.6), 20, [(0, "walk", (-2.65, -9.8))]), A_((.95, -10.2), -100, "idle-talking", look=(-.8, -9.9, 1.4))], lv=dict(sky=(.6, .6, .72), sun=.35), snd=[("door_slam", 1.4, None, .5), ("birds", .2, 3, .5)], focus="guide")
ride(971.3, "bare", "front", Cam(start=(.10, .02, -.04), push=.06, hand=.8), driver=guide, passenger=(winter, "sit-calm", (2.2, 1.9, 1.0)), left=(A_, "sit-calm", (-3, -1, 1)), right=(B_, "sit-calm", (3, -1, 1)), speed=26, focus="hero")
sh(975.4, "clayD", "valley", Cam(push=.9, truck=.12), snd=[("birds", .5, 1.4, .3)], focus=14.0, aperture=.35)
sh(983.4, "clayD", "front", Cam(push=.4, truck=.12), [guide((3.0, 2.6), 160, [(0, "walk", (1.0, 5.2))]), winter((3.9, 2.0), 150, [(0, "walk", (1.8, 4.4))]), cousin((.55, 6.6), 10, [(0, "greeting")], look=(1.4, 4.5, 1.5))], snd=[("steps_gravel", .2, 3.4, .5), ("door_slam", .1, None, .4)], focus="cousin")
sh(992.4, "clayD", "yard", Cam(start=(.0, .02, .3), push=.35), [cousin((1.0, .2), 60, [(0, "idle-talking"), (2.8, "interact")], look=[(0, (1.3, 1.3, 1.5)), (2.6, (-6, -6, 1.4))]), winter((1.2, 1.4), -10, [(0, "idle-listening"), (3.4, "yes")], look=(1, .2, 1.5)), guide((1.95, -.35), -120, "idle-foldarms", look=(1, .2, 1.5))], snd=[("wind", 0, None, .4)], focus="cousin")
sh(998.3, "clayE", "valley", Cam(start=(.6, -.2, 2.2), push=.9), [cousin((-2.2, .2), 160, [(0, "walk", (-.6, 4.2))]), winter((-2.9, -.7), 160, [(0, "walk", (-1.3, 3.2))]), guide((-3.6, -.2), 160, [(0, "walk", (-2.0, 3.8))])], snd=[("steps_gravel", .3, 5, .5), ("low_hit", 1.0, None, .3)], focus="hero")
sh(1004.2, "clayE", "front", Cam(start=(.10, .02, 1.0), push=.7), things=[lid("clay", (.57, 7.1, 0), 0, -70, .8, 2.2, {"wood": (.30, .25, .20), "panel": (.25, .21, .17)})], snd=[("door", .8, 1.4, .7), ("dog", 1.4, 1.0, .3)], focus=6.5)
WAIT = lambda: [who("woman_abaya", id="w1")((1.5, .30), 180, "sit-calm", lift=-.09), who("woman_scarf3", id="w2")((2.25, .30), 175, "sitting-idle", lift=-.09), who("woman_abaya2", id="w3")((4.70, 2.35), -90, "sit-calm", lift=-.09)]   # noqa: E731
sh(1007.4, "roomD", "visitors", Cam(push=.35, truck=.1), WAIT() + [winter((4.70, 1.25), -90, [(0, "sit-calm")], lift=-.09, look=(1, 3.6, .9)), guide((3.0, .30), 178, "sit-calm", lift=-.09)], snd=[("door", .1, .8, .4), ("cloth", .8, .8, .4)], focus="hero")
sh(1012.3, "roomD", "visitors", Cam(start=(.55, -.02, .75), push=.3), WAIT()[:1] + [winter((4.70, 1.25), -90, [(0, "sit-calm")], lift=-.09, look=[(0, (4.0, 1.2, .4)), (2.6, (1, 3.6, .9))]), guide((3.0, .30), 178, "sitting-idle", lift=-.09)], snd=[("tick", 0, 5, .5)], focus="hero")
SITS = lambda m="sit-cross-legged", look=(2.6, 1.9, .8): faqih((.95, 3.72), 45, m, lift=.17, look=look)   # noqa: E731
sh(1017.4, "roomD", "seat", Cam(push=.35, truck=-.1), SITS(look=(4, 1, 1.0)), snd=[("fire", .2, None, .35), ("breath", 1.0, 2.0, .3)], fog=.9, haze=.05, haze_col=(.10, .085, .065), focus="faqih")
sh(1024.4, "roomD", "seat", Cam(start=(.10, .02, .85), push=.35), SITS(look=[(0, (1.6, 3.0, .3)), (1.6, (4.2, .9, 1.4))]), snd=[("silence", 1.4, 1.6, .5), ("low_hit", 1.7, None, .6)], fog=.8, focus="faqih")
VIS = lambda a="sit-ground-idle", h="sit-ground-idle": [winter((2.26, 1.64), 145, h, look=(.95, 3.7, .9)), A_((3.06, 1.55), 135, a, look=(.95, 3.7, .9)), B_((3.01, 2.44), 120, "sit-ground-idle", look=(.95, 3.7, .9)), guide((3.82, 2.35), 118, "sit-ground-idle", look=(.95, 3.7, .9))]   # noqa: E731
sh(1030.4, "roomD", "visitors", Cam(start=(.05, .10, .2), push=.3), VIS(), snd=[("cloth", .4, 1.0, .4)], fog=.7, focus="hero")
sh(1036.3, "roomD", "seat", Cam(start=(-.15, .06, .35), push=.25, truck=.12), [SITS(look=(2.6, 1.9, .8)), winter((2.55, 2.05), 140, "sit-ground-idle", look=(.95, 3.7, .9))], lv=dict(sun=keys((0, .9), (5, .35)), day=.6), snd=[("fire", 0, None, .35), ("tick", .2, 5, .4)], fog=.7, focus="faqih")
sh(1042.4, "roomD", "visitors", Cam(start=(.35, .10, .85), push=.2), VIS(), snd=[("tension", 0, None, .3)], fog=.6, focus="hero")
sh(1046.4, "fogN", "meadow", Cam(start=(.05, .02, .4), push=1.0), snd=[("low_hit", .1, None, .7), ("reverse", 0, .8, .4)], haze=0.031, focus=9.0)
sh(1050.4, "roomD", "visitors", Cam(start=(-.08, .05, .35), push=.25), [winter((2.26, 1.64), 145, "sit-ground-idle", look=[(0, (2.3, 2.1, .1)), (2.4, (3.3, 1.8, .9))]), A_((3.06, 1.55), 135, "sit-ground-idle", look=[(1.0, (2.5, 1.9, .9))]), B_((3.01, 2.44), 120, "sit-ground-idle", look=(2.4, 2.9, .1)), guide((3.82, 2.35), 125, "sit-ground-idle", look=(3.1, 2.8, .1))], snd=[("silence", .2, 2.0, .5), ("wind", 1.0, None, .3)], lv=dict(sun=.3, day=.55), focus="hero")
sh(1058.2, "roomD", "seat", Cam(start=(.15, .04, .55), push=.25), SITS(look=[(0, (2.6, 1.9, .8)), (3.4, (1.7, 3.2, .3))]), lv=dict(sun=.25, day=.5), snd=[("fire", 0, None, .35)], fog=.7, focus="faqih")
sh(1064.4, "clayE", "yard", Cam(start=(-.10, .0, .2), push=.35), [winter((1.5, 1.0), -30, [(0, "stand-calm"), (2.2, "idle-talkingphone")]), A_((.6, -1.4), 10, "stand-hands-pockets", look=(-5, -6, 1)), guide((-.9, -1.4), 30, "idle-foldarms", look=(-5, -6, 1))], things=[Thing("phone", on=("hero", "hand_r", "phone"), show=lambda t: t > 2.2)], snd=[("phone", 1.6, 1.6, .6), ("steps_gravel", .1, 1.4, .4)], focus="hero")
sh(1069.4, "salD", "table", Cam(start=(.05, .0, .15), push=.2), mother((-1.15, 2.0), 0, "sit-calm", look=(-.4, 1.0, .9)), things=[Thing("phone", on=("mother", "hand_r", "sit-phone"))], lv=dict(day=.6, sun=(.8, .5, .3), lamp=.6), snd=[("glass", .8, None, .25)], focus="mother")
sh(1077.6, "clayE", "yard", Cam(start=(.05, .05, .5), push=-.35), winter((1.7, .8), -30, [(0, "idle-talkingphone"), (4.4, "stand-look-down")]), things=[Thing("phone", on=("hero", "hand_r", "phone"))], lv=dict(sky=(.22, .20, .28), sun=.1), snd=[("beep", 4.6, None, .3), ("dog", 2.0, 1.2, .2)], focus="hero")

# ================================================================== a child's voice
sh(1083.4, "clayN", "valley", Cam(start=(.05, .1, .9), push=.8), lv=dict(sky=lambda t: tuple(np.array([.014, .024, .055]) + np.array([.6, .5, .5]) * float(np.clip((t - 1.6) / 3, 0, 1)) ** 1.5), sun=lambda t: .8 * float(np.clip((t - 2.4) / 2.4, 0, 1)), window=lambda t: float(t < 2.2), moon=lambda t: .55 * float(np.clip(1 - t / 2.5, 0, 1))), haze_col=(.05, .045, .05), snd=[("birds", 2.4, 2.4, .5)], focus=14.0, aperture=.35)
TRIO = lambda **k: [winter((6.75, 1.35), 90, "sit-ground-idle", lift=.16, **k), A_((7.72, 1.10), 100, "sit-ground-idle", lift=.16, look=k.get("look")), B_((7.40, 2.60), 80, "sit-ground-idle", lift=.02, look=k.get("look"))]   # noqa: E731
sh(1089.3, "roomD", "guest", Cam(push=.3, truck=.1), TRIO(look=[(0, (7.2, 2.2, .8)), (5.0, (8.3, -.2, 1.0))]), snd=[("birds", .3, 3, .3), ("cry", 5.4, .7, .10)], focus="hero")
sh(1095.4, "roomD", "door", Cam(push=.35, hand=.3), snd=[("cry", .3, 2.0, .30), ("silence", 2.4, 1.0, .5)], focus=3.8)
sh(1098.3, "roomD", "guest", Cam(start=(-.10, .02, .75), push=.2), TRIO(look=[(0, (8.3, -.2, 1.0)), (1.2, (7.2, 2.4, .8))]), snd=[("low_hit", .3, None, .5), ("tension", 0, None, .4)], focus="hero")
sh(1102.4, "clayD", "front", Cam(start=(-.2, .0, .2), push=-.4, hand=.3), winter((.62, 6.7), 0, [(0, "walk", (.55, 5.1)), (1.3, "idle-subtle")], look=[(1.2, (-6, 0, 1)), (2.8, (6, 0, 1))]), snd=[("wind", 0, None, .5), ("steps_gravel", .2, 1.2, .4)], focus="hero")
sh(1111.0, "clayD", "yard", Cam(start=(-.08, .02, .6), push=.4), [winter((1.7, .2), -40, "stand-hands-pockets", look=(-6, -6, 1)), B_((.8, .9), -30, "idle-foldarms", look=(1.7, .2, 1.5)), A_((1.2, -1.6), 20, [(0, "reject")], look=(1.7, .2, 1.5))], snd=[("wind", 0, None, .5)], focus="hero")
sh(1117.0, "clayD", "valley", Cam(start=(.15, .0, 2.4), push=.5), [cousin((-1.6, 2.2), -10, [(0, "walk", (-3.4, -3.2))]), winter((-.9, 2.9), -10, [(0, "walk-relaxed", (-2.6, -2.0))]), A_((-1.9, 3.4), -10, [(0, "walk-relaxed", (-3.6, -1.6))])], lv=dict(sky=lambda t: tuple(np.array([1.0, 1.0, 1.0]) * (1 - .85 * min(t / 6.5, 1)) * [1, .93 - .02 * t, .95]), sun=lambda t: max(0, 1 - t / 4.5), window=lambda t: float(t > 4.6)), haze_col=(.14, .12, .12), snd=[("steps_gravel", .2, 3, .5), ("birds", .4, 2.6, .4)], focus="cousin")
BEDS = lambda h="sleeping", **k: [winter((6.72, 1.20), 0, h, lift=.18, **k), A_((7.72, 1.30), 0, "sleeping", lift=.18, phase=1.3), B_((7.0, 3.40), 90, "lie-side", lift=.18, phase=.6)]   # noqa: E731
sh(1124.2, "roomN", "guest", Cam(start=(.05, .02, .15), push=.35), BEDS(), things=cov(*BEDS()), lv=dict(lamp=keys((0, .9), (2.4, .16))), expose=1.35, snd=[("switch", 2.0, None, .3), ("cloth", .3, .8, .4)], focus="hero")
sh(1130.4, "roomN", "guest", Cam(start=(-.35, .05, 1.1), push=.25), BEDS([(0, "sleeping"), (2.2, "wake-up")], look=[(5.0, (7.7, 1.3, .4)), (6.6, (8.4, -.1, 1.0))]), things=cov(*BEDS(), low=("hero",)), lv=dict(lamp=.16), expose=1.35, snd=[("cry", .4, 6.6, .28), ("heartbeat", 5.4, 3.0, .5)], focus="hero")
FOOT = lambda: Thing("k04_card", at=(8.78, -.9, .012), tilt=(-90, 0), s_=1.0, pics={"face": footprints(5, step=.32)}, casts=False, soft=0.0)   # noqa: E731
sh(1139.4, "roomN", "door", Cam(push=.5, hand=.3), lv=dict(lamp=.15, moon=1.9), expose=1.35, snd=[("silence", 0, 1.0, .6), ("steps", 1.8, 2.0, .3), ("low_hit", 1.7, None, .6)], things=[FOOT()], focus=3.6)
sh(1145.3, "roomN", "door", Cam(start=(.05, .22, .15), push=.4, hand=.4), winter((8.0, 1.45), 30, [(0, "walk-cautious", (8.75, .1)), (3.4, "walk", (8.9, -2.0))]), lv=dict(lamp=.15, moon=1.9), expose=1.35, snd=[("steps", .0, 1.0, .3), ("breath", .3, 3.4, .6), ("steps_gravel", 3.2, 1.6, .5)], things=[Thing("k04_card", at=(8.78, -.9, .012), tilt=(-90, 0), pics={"face": footprints(5)}, casts=False, soft=0.0)], focus="hero")
sh(1150.2, "clayN", "front", Cam(start=(.15, .05, .3), push=-.6, hand=.5), winter((.55, 6.4), 0, [(0, "walk", (.0, .8))]), lv=dict(moon=.9), snd=[("steps_gravel", .1, 4, .6), ("tension", 0, None, .5)], focus="hero", expose=1.35)
sh(1154.3, "clayN", "valley", Cam(start=(.2, .3, .4), push=1.1), winter((-1.6, 2.4), -12, [(0, "walk", (-3.6, -4.4))]), lv=dict(moon=.9), snd=[("steps_gravel", .3, 5, .35), ("wind", 0, None, .5)], focus=12.0, expose=1.6)
sh(1160.3, "fogN", "among", Cam(push=.4, truck=.12, hand=.4), winter((-3.7, 5.1), 70, [(0, "walk", (-1.5, 5.9)), (3.0, "idle-talking"), (6.0, "stand-calm")], look=[(2.4, (1.2, 9, 1.2))]), snd=[("steps_gravel", .2, 1.9, .5), ("silence", 6.0, 1.6, .6)], lv=dict(moon=.45), focus="hero")
sh(1168.2, "fogN", "meadow", Cam(start=(-.3, .0, .6), push=.5, hand=.3), snd=[("steps", .3, 3.2, .35), ("riser", 1.2, 3.2, .6)], haze=keys((0, 0.031), (4, 0.042)), focus=8.0)
sh(1172.3, "fogN", "tree", Cam(start=(-.1, .02, .3), push=.35, hand=.5), winter((.6, .3), -20, [(0, "stand-calm"), (1.2, "walk-cautious", (.95, .9))], look=(-1.2, -3.5, 1.4)), lv=dict(moon=.4), snd=[("low_hit", .3, None, .7), ("breath", .8, 3, .6)], focus="hero")
sh(1178.4, "fogN", "path", Cam(start=(-.10, .0, 1.6), push=1.0, hand=.2), snd=[("dread", 0, None, .7), ("whoosh", .6, 2.4, .35)], lv=dict(moon=lambda t: .35 + .12 * math.sin(t * 1.3)), haze=0.042, focus=8.0)
sh(1186.2, "fogN", "among", Cam(start=(.35, .02, .8), push=.25, hand=.4), winter((-1.6, 5.6), 40, "stand-look-down", look=[(2.0, (1.2, 9, 1.4))]), snd=[("heartbeat", 0, 3, .5)], lv=dict(moon=.45), focus="hero")
sh(1190.3, "fogN", "tree", Cam(start=(.10, .02, .85), push=.25, hand=.5), winter((.75, .3), -20, [(0, "reject")], look=(-1.2, -3.5, 1.4)), lv=dict(moon=.4), snd=[("wind", 0, None, .4)], focus="hero")
sh(1195.3, "fogN", "facing", Cam(push=.35, hand=.9, roll=(0, 4)), winter((.25, 1.8), 178, [(0, "idle-subtle"), (1.6, "shiver")], look=(.4, 6, 1.6)), snd=[("riser", 0, 4, .8), ("heartbeat", .4, 4.6, .8)], lv=dict(moon=keys((0, .4), (4.6, .06)), sky=keys((0, .12), (4.6, .03))), focus="hero")
sh(1201.3, "fogN", "path", Cam(start=(.1, .10, 1.2), push=1.4, hand=1.0), snd=[("low_hit", .1, None, .9), ("dread", 0, None, .8), ("thunder", 2.9, 2.0, .5)], lv=dict(sky=(.05, .07, .11), moon=lambda t: .15 + 1.6 * math.exp(-((t - 3.2) / .12) ** 2)), haze=0.05, focus=6.0)
sh(1207.2, "fogN", "among", Cam(start=(.05, .10, .35), push=.45, hand=.8), winter((-1.6, 5.6), 40, "shiver", look=(1.2, 9, 1.4)), snd=[("wind", 0, None, .6), ("heartbeat", 0, 5, .7)], lv=dict(moon=.25), haze=0.042, focus="hero")

# ================================================================== the road
HEAD = lambda t, d=46.0, v=14.0: (1.75, d - v * t, .06)   # noqa: E731
BEAM = lambda f, e=9000: (lambda t: dict(group="_head", loc=(f(t)[0], f(t)[1] - 2.2, 1.1), energy=e, col=(1, .95, .84), kind="SPOT", size=.2, dir=(-.03, -1, -.02), angle=60, blend=.8))   # noqa: E731
sh(1212.2, "roadN", "road", Cam(push=.3, hand=.8), winter((1.1, .2), 100, [(0, "stand-calm"), (1.0, "confused")]), flash=lambda t: (1, .97, .9, .95 * math.exp(-max(0, t - .5) * 1.0) * float(t > .35)), snd=[("silence", 0, .4, .8), ("boom", .35, None, .7), ("glitch", .4, .8, .2)], lamps=[BEAM(lambda t: HEAD(t, 40, 5))], things=[Thing("k04_lorry", at=lambda t: HEAD(t, 40, 5), emit={"head": 60, "top": 8}, id="lorry", r=5)], fog=.16, focus="hero")
sh(1218.2, "roadN", "verge", Cam(push=.35, hand=.9), winter((1.3, .6), 100, [(0, "confused")], look=[(0, (3, -4, 1.2)), (2.4, (-3, 2, 1.4)), (4.6, (1.7, 20, 1.6))]), lamps=[BEAM(lambda t: HEAD(t, 40, 4))], snd=[("breath", .2, 4, .7), ("heartbeat", .4, 6, .6), ("horn", 4.4, 1.2, .5)], fog=.15, focus="hero")
sh(1226.0, "roadN", "road", Cam(start=(.35, .02, 4.2), push=.4, hand=1.1), things=[Thing("k04_lorry", at=lambda t: HEAD(t, 34, 7.0), emit={"head": 70, "top": 8}, id="lorry", r=5)], lamps=[BEAM(lambda t: HEAD(t, 34, 7.0), 14000)], fog=.18, snd=[("horn", .3, 2.0, .9), ("car", 0, 4, 1.0)], dist=12.0, focus=14.0, aperture=.35)
sh(1230.2, "roadN", "verge", Cam(start=(-.10, .10, .7), push=.25, hand=1.2), winter((1.3, .6), 178, "stand-calm", look=(1.7, 20, 1.6)), lamps=[BEAM(lambda t: HEAD(t, 15, .9), 7000)], fog=.15, expose=keys((0, .9), (5, 1.3)), snd=[("heartbeat", 0, 5, 1.0), ("silence", .2, 4.4, .5)], focus="hero")
sh(1235.6, "roadN", "road", Cam(start=(.45, .0, 4.3), push=.15, hand=1.0, zoom=(1.0, .86)), winter((1.3, .6), 178, "stand-calm"), things=[Thing("k04_lorry", at=lambda t: HEAD(t, 24, 1.6), emit={"head": 90, "top": 10}, id="lorry", r=5)], lamps=[BEAM(lambda t: HEAD(t, 24, 1.6), 9000)], fog=.17, bloom=1.4, snd=[("breath", .2, 4, .8), ("riser", 2.4, 4.6, .8), ("car", 0, None, .7)], focus="hero")
sh(1243.3, "roadN", "wood", Cam(start=(-.08, .05, 1.4), push=.3, hand=1.2), [A_((6.2, 6.0), -130, [(0, "sprint", (1.75, 1.15))]), winter((1.3, .6), 178, "stand-calm")], things=[Thing("k04_lorry", at=lambda t: HEAD(t, 19, 4.0), emit={"head": 40, "top": 8}, id="lorry", r=5)], lamps=[BEAM(lambda t: HEAD(t, 19, 4.0), 5000)], fog=.10, snd=[("run", 0, 1.0, 1.0), ("horn", .3, 1.3, 1.0)], expose=keys((0, 1), (1.2, 1.1), (1.9, 2.0)), focus="a")
sh(1245.6, "roadN", "verge", Cam(start=(.10, -.12, .1), push=.15, hand=1.5, roll=(6, 24)), flash=lambda t: (1, .96, .88, .9 * math.exp(-t * 3)), snd=[("silence", .5, 1.6, .9), ("cloth", .1, .5, .9), ("low_hit", .15, None, .9), ("car", .2, 1.0, .5)], expose=keys((0, 2.6), (3.6, .10)), lv=dict(sky=(.06, .09, .17), moon=1.6), focus=4.0)

# ================================================================== the morning after
ILL = lambda m="sit-in-bed", **k: winter((6.72, 1.15), 0, m, lift=.18, **k)   # noqa: E731
sh(1250.6, "roomD", "guest", Cam(start=(.0, .0, .1), push=.35), [ILL([(0, "sleeping"), (3.0, "wake-up")]), B_((7.20, .50), 150, "sit-ground-idle", lift=.02, look=(6.8, 1.2, .5))], snd=[("birds", .3, 5, .4), ("breath", 3.0, 2.2, .6)], expose=keys((0, .1), (1.6, 1)), focus="hero", join="dip.8")
sh(1257.3, "roomD", "guest", Cam(start=(-.25, .02, 1.15), push=.25), [ILL("sit-ground-idle", look=[(0, (7.2, .5, .9)), (2.6, (7.0, 3.4, .4))]), B_((7.20, .50), 150, "sit-ground-idle", lift=.02, look=(6.8, 1.2, .9))], snd=[("cloth", .3, .8, .5)], focus="hero")
sh(1262.4, "roadN", "road", Cam(start=(.0, .02, 1.2), push=.7, hand=.25), winter((1.35, 9.5), 178, [(0, "walk-cautious", (1.55, 15.0))]), snd=[("reverse", 0, .9, .4), ("dread", 0, None, .6), ("steps", .4, 3.2, .3)], haze=.04, expose=1.35, focus=9.0)
sh(1266.2, "roomD", "guest", Cam(start=(.30, .02, .95), push=.25, truck=-.06), [ILL("sit-ground-idle", look=(7.2, .5, .9)), B_((7.20, .50), 150, [(0, "sit-ground-idle")], look=(6.8, 1.2, .9))], snd=[("low_hit", .6, None, .5)], focus="b")
sh(1269.4, "clayN", "front", Cam(start=(-.1, .02, .5), push=.4), [winter((.55, 5.6), 0, [(0, "walk", (.2, .2))]), A_((.75, 7.4), 0, [(0, "stand-calm"), (1.8, "walk", (.55, 4.0))])], lv=dict(moon=.8), snd=[("reverse", 0, .7, .4), ("steps_gravel", .4, 5, .4)], grade=dict(sat=.72, punch=1.15), expose=1.55, focus="hero")
sh(1276.3, "roadN", "wood", Cam(start=(.2, .05, .4), push=.4, truck=.15), [winter((-1.8, 4.2), 60, [(0, "walk-relaxed", (1.0, 5.4))]), A_((-6.2, .8), 62, [(0, "walk", (-2.4, 3.0))]), B_((-7.0, .2), 62, [(0, "walk", (-3.4, 2.2))])], snd=[("steps_gravel", .1, 4, .4), ("tension", 0, None, .4)], grade=dict(sat=.75, punch=1.12), expose=1.5, focus="hero")
sh(1285.6, "roomD", "guest", Cam(start=(.05, .15, .45), push=.3), [ILL("sit-ground-idle", look=[(0, (7.2, .5, .9)), (2.4, (6.9, 1.9, .2))]), B_((7.20, .50), 150, "sit-ground-idle", lift=.02, look=(6.8, 1.2, .9))], snd=[("wind", 0, None, .3)], focus="b")
sh(1292.2, "roomD", "visitors", Cam(start=(.10, .05, .45), push=.25), [A_((2.55, .30), 178, "sit-calm", lift=-.09, look=(2.0, 1.0, .9)), who("woman_scarf3", id="healer")((3.22, 1.12), -40, [(0, "interact"), (2.1, "stand-look-down")], look=(2.5, .5, .8))], snd=[("cloth", .4, 2.4, .5)], fog=.4, focus="a")
sh(1296.4, "roomD", "door", Cam(start=(.1, .05, .2), push=.3), [A_((8.75, -.6), 178, [(0, "walk-relaxed", (8.45, 1.0))], look=[(1.0, (7.6, 1.9, 1.3))]), winter((7.5, .95), 80, [(0, "stand-calm"), (1.8, "greeting")], look=(8.6, .6, 1.5))], snd=[("steps", .1, 1.6, .5), ("birds", .4, 3, .4)], focus="a")

# ================================================================== back to the forest with the faqih
sh(1302.4, "clayD", "front", Cam(start=(.3, .0, .4), push=.35), [cousin((.75, 6.0), 20, "greeting", look=(2.2, 3.5, 1.5)), winter((1.4, 4.7), 30, [(0, "greeting"), (1.8, "walk", (4.2, 2.0))]), guide((2.4, 3.8), 40, [(0, "walk", (5.0, 1.6))])], snd=[("steps_gravel", .4, 3, .5), ("door_slam", 3.4, None, .5)], focus="cousin")
ride(1308.0, "bare", "back", Cam(start=(.05, 0, .05), push=.12, hand=.9), driver=(guide, None, None), passenger=(faqih, "sit-calm", (.4, 4, 1.1)), speed=29)
ride(1315.3, "dusk", "rear", Cam(push=.14, hand=.8), left=(A_, "sit-calm", (-3, .6, .8)), mid=(winter, "sit-calm", (.2, 3, 1.0)), right=(B_, "sit-calm", (3, .6, .9)), snd=[("tension", 0, None, .3)], speed=27, focus="hero")
sh(1320.4, "homeDark", "landing", Cam(start=(.05, .02, 1.4), push=.5), things=[BATH(30), ROOM(150)], lv=dict(moon=.7, hall=flicker(.12, .4)), snd=[("dread", 0, None, .5), ("reverse", 0, .7, .3)], focus=4.0)
ride(1323.4, "dusk", "front", Cam(start=(.10, .02, -.04), push=.06, hand=.8), driver=guide, passenger=(faqih, "sit-calm", (-1.5, .75, 1.1)), mid=(winter, "sit-calm", (-.1, -.2, 1.1)), right=(B_, "sit-calm", (3, -1.5, 1)), snd=[("tension", 0, None, .3)], speed=27, focus="faqih")
sh(1330.4, "fogD", "facing", Cam(start=(.05, .0, .15), push=.35), [winter((-.25, 1.7), 85, "idle-talking", look=(.7, 1.8, 1.45)), faqih((.75, 1.8), -85, [(0, "idle-listening"), (3.4, "reject")], look=[(0, (-.2, 1.7, 1.5)), (3.8, (2.5, 0, .6))]), guide((-1.0, .4), 120, "idle-foldarms", look=(.6, 1.8, 1.5))], things=[CAR((-.4, -4.6, .02), 172)], haze=0.022, haze_col=(.27, .27, .26), lv=dict(sun=.5, sky=.7), snd=[("birds", .4, 3, .3)], focus="hero")
sh(1339.4, "fogD", "tree", Cam(start=(.05, .02, .35), push=.3), [winter((.55, .30), -30, "stand-hands-pockets", look=(-1, -1.8, 1.4)), A_((1.35, .55), -40, "idle-foldarms", look=(.5, .3, 1.5))], haze=0.022, haze_col=(.27, .27, .26), lv=dict(sun=.5, sky=.7), snd=[("wind", 0, None, .4)], focus="hero")
SACK = lambda who_="faqih": Thing("suitcase", on=(who_, "hand_r", "suitcase"), tint={"body": (.4, .3, .22)})   # noqa: E731
sh(1346.4, "fogD", "path", Cam(start=(.10, .0, .3), push=.6), [faqih((.55, -1.2), 180, [(0, "walk", (.85, 5.4))]), winter((-.35, -2.6), 180, [(0, "walk", (-.05, 3.8))], look=(.8, 4, 1.4)), guide((.95, -3.0), 180, [(0, "walk", (1.05, 3.2))])], things=[SACK()], haze=0.028, haze_col=(.27, .26, .24), lv=dict(sun=.4, sky=.62), snd=[("steps_gravel", .2, 6, .6)], focus="faqih")
sh(1355.3, "cemS", "outside", Cam(push=.6), [faqih((.95, -6.6), 180, [(0, "walk", (1.3, -3.0))]), guide((.0, -9.6), 178, [(0, "walk-relaxed", (.35, -8.4)), (1.8, "idle-talking")], look=[(1.6, (1.0, -9.0, 1.5))]), winter((1.05, -9.7), 178, [(0, "walk-relaxed", (1.1, -8.7)), (1.6, "idle-listening")], look=[(1.6, (.3, -8.6, 1.5))])], things=[SACK()], snd=[("steps_gravel", .2, 2, .5), ("birds", .8, 2, .2)], focus="guide")
sh(1362.4, "cemS", "gate", Cam(start=(.05, .02, .6), push=.35), [guide((1.25, -5.6), 222, "idle-talking", look=(.5, -5.0, 1.5)), winter((.45, -4.9), 44, [(0, "idle-listening"), (4.6, "idle-talking")], look=(1.2, -5.6, 1.5))], snd=[("tension", 0, None, .35)], focus="hero")
sh(1367.4, "cemS", "wide", Cam(push=.6, truck=.15), [faqih((-.6, 1.6), 200, [(0, "walk-relaxed", (-1.7, 3.6))], look=(-1.5, 3, .3)), winter((1.0, -1.6), 160, "stand-calm", look=(-1.0, 3, 1.3)), A_((1.9, -1.0), 150, "idle-foldarms", look=(-1, 3, 1.3))], snd=[("steps_gravel", .2, 3, .4)], focus="hero")
sh(1372.4, "cemS", "dig", Cam(push=.3), [winter((3.15, 4.66), 85, "idle-talking", look=(4.5, 4.9, 1.4)), faqih((4.45, 4.55), -110, [(0, "stand-calm"), (2.0, "reject"), (4.4, "head-nod")], look=(3.2, 4.6, 1.5))], snd=[("wind", 0, None, .4)], lv=dict(sun=(1.0, .6, .36)), focus="faqih")
sh(1379.4, "cemS", "wide", Cam(start=(.35, .1, .9), push=.35), [faqih((-1.4, .2), 60, "interact", look=(.4, -.5, 1.5)), winter((.3, -.7), -130, "stand-calm", look=(-1.4, .2, 1.4)), guide((1.0, .2), -110, "idle-foldarms", look=(-1.4, .2, 1.4)), B_((-.1, 1.4), -60, "stand-hands-pockets", look=(-1.4, .2, 1.4))], snd=[("dread", 0, None, .4)], focus="faqih")
TOOLS = lambda: [Thing("shovel", at=(4.15, 4.35, .06), tilt=(-84, 0), rz=35), Thing("shovel", at=(4.40, 4.15, .06), tilt=(-84, 0), rz=48), Thing("shovel", at=(3.95, 4.62, .06), tilt=(-84, 0), rz=20)]   # noqa: E731
sh(1385.2, "cemS", "dig", Cam(start=(.02, .06, .10), push=.30), [faqih((4.75, 4.20), -110, [(0, "interact"), (3.4, "stand-look-down")], look=(4.2, 4.1, .2)), winter((3.19, 5.05), 115, "stand-look-down", look=(4.4, 4.2, .2)), A_((4.0, 6.3), 160, "idle-foldarms", look=(4.4, 4.2, .2))], things=TOOLS(), snd=[("cloth", .3, 1.2, .5), ("digging", 2.6, .6, .3)], lv=dict(sun=(1.6, .95, .6), sky=(.7, .55, .52)), focus="faqih")
sh(1453.4, "cemN", "wide", Cam(start=(-.05, .02, .1), push=.7, hand=.4), [winter((.9, -.8), 170, "shiver", look=(-3, 4, 1.5)), A_((1.7, -.2), 160, "stand-calm", look=(3, 6, 1.5)), B_((.2, -.1), 190, "stand-calm", look=(-5, 1, 1.5)), faqih((-1.6, 2.4), 10, "stand-calm")], haze=keys((0, .015), (1.8, .02), (5.2, .15)), haze_col=(.030, .042, .065), lv=dict(sky=lambda t: tuple(np.array([.42, .30, .30]) * max(0, 1 - t / 2.4) + np.array([.10, .14, .20])), sun=lambda t: .8 * max(0, 1 - t / 2.2), moon=.6), snd=[("whoosh", .2, 3.4, .6), ("wind", 0, None, .6)], focus="hero")
sh(1463.6, "cemN", "gate", Cam(start=(.10, .05, .5), push=.4, hand=.9), [winter((.55, -.5), 178, [(0, "confused")], look=[(0, (-4, 5, 1.6)), (1.4, (5, 4, 1.6)), (3.2, (-2, 7, 1.7))]), B_((1.5, -.9), 172, "shiver", look=(4, 5, 1.6))], haze=lambda t: .12 + .04 * math.sin(t * 2.1), haze_col=(.028, .040, .062), lv=dict(moon=lambda t: .5 + .3 * math.sin(t * 1.7)), snd=[("dread", 0, None, .9), ("riser", 1.6, 4.0, .7), ("whoosh", 1.0, 1.6, .5), ("whoosh", 3.0, 1.6, .5)], focus="hero")
NIGHTDIG = dict(lamp=flicker(1, .14, 5), moon=.35)
DIGGER = lambda f, at, face, **k: f(at, face, "shovel-dig", **k)   # noqa: E731


class Spade(Thing):
    """A spade between both hands: the grip in the right one, the shaft through the left one."""

    def __init__(s, a):
        super().__init__("shovel", id="spade_" + a); s.who = a

    def matrix(s, t, actors):
        a = actors[s.who]; r, l = a.bone("hand_r")[:3, 3], a.bone("hand_l")[:3, 3]; z = (r - l) / max(np.linalg.norm(r - l), 1e-6); x = np.cross([0, 0, 1.0], z); x /= max(np.linalg.norm(x), 1e-6); M = np.eye(4); M[:3, 0], M[:3, 1], M[:3, 2], M[:3, 3] = x, np.cross(z, x), z, r - z * 1.16; return M


SPADES = lambda *w: [Spade(q) for q in w]   # noqa: E731
sh(1496.2, "cemN", "dig", Cam(push=.35, hand=.6), [DIGGER(winter, (3.75, 4.75), 65), DIGGER(A_, (4.05, 6.35), 130, phase=.9), DIGGER(B_, (5.9, 6.2), 215, phase=1.7)], things=SPADES("hero", "a", "b"), lv=NIGHTDIG, snd=[("digging", .2, 6, .8), ("breath", .8, 5, .4)], focus="hero", haze=.05, join="dip.3")
sh(1503.0, "cemN", "wide", Cam(start=(.30, .10, 1.2), push=.4, hand=1.0), [faqih((3.0, 3.4), 20, "stand-calm", look=(4.9, 5.3, .5)), guide((2.2, 1.4), 30, "shiver", look=(-3, 5, 1.5))], lv=dict(lamp=flicker(1, .4, 8), moon=lambda t: .5 + .3 * math.sin(t * 2)), haze=lambda t: .09 + .03 * math.sin(t * 1.6), haze_col=(.026, .038, .060), snd=[("dread", 0, None, .9), ("riser", .2, 5.6, .6), ("whoosh", 1.2, 1.4, .5), ("whoosh", 3.4, 1.4, .6)], focus="guide")
CHEST = lambda at, rz=12: Thing("k04_chest", at=at, rz=rz)   # noqa: E731
sh(1511.4, "cemN", "dig", Cam(start=(.05, .25, 1.55), push=.35, hand=.7), [winter((4.95, 4.15), 172, [(0, "crouch-idle")], look=(4.7, 5.1, .1)), A_((3.95, 6.05), 118, "crouch-idle", look=(5.6, 4.6, .75))], things=[CHEST(lambda t: (4.78, 5.22, -.42 + .40 * float(np.clip((t - .8) / 2.2, 0, 1))))], lv=NIGHTDIG, snd=[("digging", .2, 1.0, .5), ("chair", 1.0, 1.6, .6), ("riser", .6, 3.0, .7)], focus="hero")
sh(1515.2, "cemN", "wide", Cam(start=(.10, .05, .3), push=-.7, hand=1.5, roll=(0, 5)), lv=dict(lamp=lambda t: failing(1.2, 9)(t) if t < 2.2 else 0, moon=keys((0, .9), (2.4, .1))), haze=.10, haze_col=(.028, .040, .062), flash=lambda t: (.7, .75, .85, .55 * math.exp(-t * 4)), snd=[("reverse", 0, .5, .9), ("boom", .1, None, .9), ("whoosh", .1, 2.4, .9), ("glass", .3, None, .6)], focus=6.0)
sh(1518.4, "cemN", "dig", Cam(start=(-.10, .10, .2), push=.3, hand=.2), things=[CHEST((4.35, 4.75, .02))], lv=dict(lamp=0, moon=keys((0, 1.6), (3.4, .2))), snd=[("silence", 0, 3.2, 1.0)], bed=False, expose=keys((0, 1), (3.4, .1)), focus=3.6)

# ================================================================== the faqih is gone
sh(1522.8, "cemD", "dig", Cam(push=.35), [winter((3.45, 4.35), 60, [(0, "sleeping"), (1.4, "wake-up")]), A_((3.2, 6.1), 130, "sleeping", phase=1.1)], lv=dict(sky=(.34, .36, .44), sun=.1), haze_col=(.16, .17, .20), expose=1.35, snd=[("birds", .6, 4, .3), ("breath", 2.6, 2.2, .7)], focus="hero", join="dip1.0")
sh(1527.4, "cemD", "wide", Cam(start=(.15, .1, .5), push=.5), [guide((-.2, 2.0), 230, "lie-side", lift=.0), winter((1.9, 2.8), -110, [(0, "stand-look-down"), (1.0, "walk-cautious", (.7, 2.3))], look=(-.2, 1.9, .3))], lv=dict(sky=(.38, .40, .46), sun=.15), haze_col=(.18, .18, .20), snd=[("steps_gravel", 1.0, 2.4, .4)], focus="guide")
sh(1532.3, "cemD", "gate", Cam(start=(.05, .02, .4), push=.7), snd=[("wind", 0, None, .6), ("low_hit", .3, None, .5), ("door", 1.2, 1.4, .4)], lv=dict(sky=(.42, .43, .48), sun=.2), focus=8.0)
sh(1535.4, "cemD", "wide", Cam(start=(.45, .05, 1.7), push=.25), [guide((-.2, 2.0), 200, [(0, "sit-ground-idle")], look=(.4, 1.0, .5)), winter((.75, 1.55), -120, "sit-ground-idle", look=(-.2, 2, .9)), A_((.35, 2.9), 200, "sit-ground-idle", look=(-.2, 2, .9))], lv=dict(sky=(.46, .46, .50), sun=.3), snd=[("cloth", .3, 1.0, .5)], focus="guide")
sh(1544.3, "cemD", "dig", Cam(start=(.02, .02, .35), push=.4, truck=.1), lv=dict(sky=(.46, .46, .50), sun=.3), things=TOOLS(), expose=1.35, snd=[("low_hit", .6, None, .6), ("wind", 0, None, .5)], focus=3.6)
sh(1551.8, "cemD", "wide", Cam(start=(.05, .15, 1.1), push=.35, truck=.12), [guide((-.2, 2.0), 200, "sit-ground-idle", look=(.7, 1.6, .9)), winter((.75, 1.55), -120, [(0, "sit-ground-idle")], look=[(0, (-.2, 2, .9)), (3.0, (4.9, 5.3, .2))]), B_((1.6, 2.6), 200, "stand-look-down", look=(4.9, 5.3, .2))], lv=dict(sky=(.50, .49, .52), sun=.4), snd=[("tension", 0, None, .35)], focus="hero")
sh(1558.3, "cemD", "dig", Cam(start=(.10, .08, .15), push=.25, truck=-.1), [winter((3.19, 5.05), 95, "stand-look-down", look=(4.9, 5.3, .1)), A_((4.1, 6.5), 150, "stand-look-down", look=(4.9, 5.3, .1)), B_((5.0, 7.1), 190, "stand-look-down", look=(4.9, 5.3, .1))], lv=dict(sky=(.52, .50, .52), sun=.5), expose=1.35, snd=[("wind", 0, None, .4)], focus="hero")
sh(1564.3, "tab", "low", Cam(push=.08, truck=.05), things=[Thing("k04_chest", at=(.08, .16, .0), s_=.44, rz=14)], snd=[("coins", .6, 1.8, .5), ("low_hit", .2, None, .3)], lv=dict(lamp=.7), focus=.80, aperture=1.0)
sh(1568.3, "cemD", "gate", Cam(start=(-.10, .05, 2.2), push=.4), [winter((.42, -2.2), 0, [(0, "walk-injured", (.52, -5.8))]), A_((1.45, -1.4), 0, [(0, "walk-injured", (1.15, -4.8))]), B_((-.25, -1.2), 0, [(0, "walk-relaxed", (-.05, -4.3))]), guide((.80, -.3), 0, [(0, "walk-injured", (.58, -3.4))])], snd=[("steps_gravel", .2, 6, .5)], focus="hero")
sh(1576.2, "campD", "lake", Cam(start=(.15, .05, .3), push=.7), [winter((-12.9, -2.3), -110, "sit-ground-idle"), A_((-13.1, -.6), -120, "stand-look-down", phase=.7), B_((-12.0, .55), -110, "sit-ground-idle"), guide((-11.0, -.7), -100, "stand-look-down")], lv=dict(sun=.8, sky=.9), snd=[("splash", .6, 5, .6), ("birds", .3, 6, .5)], focus="hero")
sh(1582.3, "campD", "lake", Cam(start=(.15, .0, .6), push=.3, zoom=(.76, .70), aim=(-.05, -.07)), [winter((-12.9, -2.3), -110, "sit-ground-idle", phase=2.0), guide((-11.6, -.6), -100, "idle-foldarms")], snd=[("splash", .3, 4, .6), ("birds", .3, 4, .5)], focus="hero")
ride(1587.2, "dusk", "front", Cam(start=(.08, .02, -.04), push=.06, hand=.7), driver=A_, passenger=(winter, "sit-calm", (2.2, 1.7, .9)), right=(B_, "sit-calm", (3, -1, .8)), speed=25, focus="hero")
ride(1593.2, "night", "back", Cam(start=(.02, .02, .02), push=.14, hand=.7), driver=(A_, None, None), passenger=(winter, "sit-calm", (2, 3, 1.0)), speed=22, snd=[("wind", 0, None, .4), ("low_hit", 2.4, None, .4)], expose=1.45)

# ================================================================== it was not over
PL["friendN"] = ("bedroom_medina_house", dict(moon=1.2, lamp=0, desk=0, bulb=0, clock=0, screen=0, dawn=0), dict(fog=.3, expose=1.3, bounce=.15), N(("room", .5), ("night", .4)))
PL["friendD"] = ("bedroom_medina_house", dict(moon=0, lamp=0, desk=.0, bulb=0, clock=0, screen=0, dawn=(3.0, 2.8, 2.5)), dict(fog=.3, bounce=.15, pics=[Pic(lambda t: ("day", lambda: Image.new("RGB", (8, 8), (206, 214, 222))), at=(.65, 2.45, 1.7), size=(3.6, 3.0), emit=3.0)]), N(("room", .6)))
PL["doctor"] = ("doctor_office_medina", dict(day=1, sky=1, lamp=.7, box=.3), {}, N(("room", .5), ("rain", .35)))
sh(1598.4, "homeD", "desk", Cam(start=(-.05, .02, .15), push=.25), winter((-3.6, -.72), 180, [(0, "sit-desk-read"), (3.0, "sit-phone-read")]), things=[CHAIR(), Thing("phone", on=("hero", "hand_r", "sit-phone"), show=lambda t: t > 3.1)], lv=dict(day=(.62, .60, .60), lamp=.5), snd=[("phone", 2.0, 1.4, .6), ("paper", .4, .8, .4)], focus="hero", join="dip.5")
sh(1603.6, "clayE", "front", Cam(start=(.05, .02, .3), push=.8), things=[lid("clay", (.14, 7.12, 0), -38, tint={"wood": (.30, .25, .20), "panel": (.25, .21, .17)})], lv=dict(sky=(.20, .18, .26), sun=.10, window=0), snd=[("low_hit", .2, None, .7), ("door", 1.6, 1.4, .5), ("wind", 0, None, .5)], focus=6.5)
sh(1610.4, "cemD", "dig", Cam(start=(.10, .10, 1.2), push=.4), things=TOOLS(), lv=dict(sky=(.40, .40, .46), sun=.15), haze_col=(.18, .18, .20), expose=1.35, snd=[("tension", 0, None, .45), ("wind", 0, None, .4)], focus=3.6)
phone_shot(1618.2, phone("نلتقي في المقهى.\nالآن", who="صديق", t0=.7, time_="17:40"), lamp=.4, snd=[("typing", .0, .7, .5), ("beep", .9, None, .4)])
sh(1621.3, "cafE", "table", Cam(start=(.10, .03, .25), push=.25, truck=.06), [winter((.10, 1.42), 90, "sitting-talking", look=(1.6, 1.4, 1.2)), A_((.85, 2.10), 0, [(0, "sit-calm")], look=(.1, 1.4, 1.2)), B_((1.60, 1.42), -90, "sit-calm", look=(.1, 1.4, 1.2))], snd=[("glass", .8, None, .3), ("silence", 3.8, 1.2, .4)], focus="hero")
sh(1629.3, "cafE", "wide", Cam(start=(.10, .05, .5), push=-.3), [winter((.10, 1.42), 90, "sitting-talking", look=(1.6, 1.4, 1.2)), A_((.85, 2.10), 0, [(0, "sit-calm")], look=[(0, (.1, 1.4, 1.2)), (2.6, (3, 3, 1.4))]), B_((1.60, 1.42), -90, "sitting-idle", look=(.1, 1.4, 1.2))], lv=dict(sky=(.12, .12, .19), sun=.05), snd=[("tension", 0, None, .3)], focus="a")
sh(1634.4, "qD", "lane", Cam(start=(.05, .02, .9), push=.4), winter((.3, 3.8), 0, [(0, "walk-relaxed", (-.1, -2.4))]), snd=[("crowd", 0, None, .4), ("birds", .3, 3, .4), ("steps", .2, 3, .4)], focus="hero")
sh(1640.6, "fogF", "path", Cam(start=(.0, .05, .5), push=.5, hand=.15), A_((.65, 2.2), 178, [(0, "idle-subtle", {"face": 40, "turn": 1.0}), (1.9, "walk-relaxed", (.9, 8.0))], look=[(.3, (-.5, -6, 1.5)), (1.9, None)]), haze=0.046, haze_col=(.23, .21, .19), lv=dict(sky=(.55, .51, .48), sun=.25), snd=[("reverse", 0, .8, .4), ("whoosh", 1.6, 1.8, .3)], focus="a")
sh(1643.6, "homeDark", "bed", Cam(start=(.40, .06, 1.35), push=.2, hand=.6), winter((-5.4, -2.95), 180, [(0, "wake-up", {"face": 180, "rate": 2.4})], lift=.44), snd=[("breath", .0, 1.6, .9), ("low_hit", .05, None, .6), ("beep", 1.4, None, .4)], lv=dict(moon=1.3, lamp=keys((0, 0), (1.0, 0), (1.1, .8))), focus="hero")
sh(1649.3, "friendN", "wide", Cam(start=(-.10, .0, .5), push=.3), A_((-1.0, .85), 90, "sit-bed-edge", lift=.02, look=(.4, .6, .9)), lv=dict(lamp=.9), snd=[("tick", .2, 3, .5)], focus="a")
sh(1655.4, "qD", "home", Cam(start=(.25, .05, .9), push=.4), winter((-2.55, -7.9), 0, [(0, "walk", (-2.65, -10.1)), (1.8, "walk", (1.2, -11.2))]), snd=[("steps", .2, 3, .5), ("birds", .3, 2.6, .4)], focus="hero")
sh(1661.6, "homeD", "stairs", Cam(start=(.02, .02, .15), push=.35, hand=.6), winter((-.3, -1.4), 0, [(0, "jog", (-.35, -3.6)), (.75, "jog", (-.35, -6.4, -1.5))]), lv=dict(day=(.95, .74, .55)), snd=[("knock", 0, 1.0, .9), ("steps_wood", .6, 1.6, .7), ("knock", 2.2, 1.0, 1.0)], focus="hero")
sh(1666.2, "qE", "home", Cam(start=(-.15, .05, 1.4), push=.45), [winter((-2.5, -7.75), 10, "stand-calm", look=(-1.6, -9.0, 1.5)), B_((-2.80, -9.05), 190, "stand-look-down", look=[(1.2, (-2.5, -7.8, 1.5))]), who("man_shirt3", id="c")((-2.55, -9.80), 185, "stand-look-down")], snd=[("silence", 1.0, 2.6, .6)], focus="hero")
sh(1670.9, "qE", "home", Cam(start=(-.60, .10, 2.4), push=.35, hand=.7), [winter((-2.5, -7.75), 10, [(0, "stand-calm"), (.5, "stand-look-down")]), B_((-2.80, -9.05), 190, [(0, "stand-look-down"), (2.4, "interact")], look=(-2.5, -7.8, 1.3))], snd=[("low_hit", .1, None, 1.0), ("silence", .3, 2.0, .7), ("breath", 2.0, 3, .6)], focus="hero")
sh(1676.3, "campD", "fire", Cam(start=(.02, .02, .3), push=.35), round_fire("sitting-talking", "sitting-talking", "sit-calm", "sit-calm", look="a"), snd=[("reverse", 0, .6, .4), ("birds", .3, 2, .4)], grade=dict(sat=1.15, punch=.9), bloom=1.3, lv=dict(sun=(1.2, 1.0, .75)), focus="a")
sh(1678.4, "portD", "quay", Cam(start=(.05, .0, 1.0), push=.4), [A_((.55, .4), 0, [(0, "walk-relaxed", (.35, -3.4))], look=(-.3, -2, 1.5)), hero((-.35, .2), 0, [(0, "walk-relaxed", (-.45, -3.6))], look=(.5, -2, 1.5))], snd=[("birds", .2, 2, .5)], grade=dict(sat=1.15, punch=.9), bloom=1.3, lv=dict(sun=(1.2, 1.05, .85)), focus="a")
sh(1680.8, "portE", "sea", Cam(start=(.10, .02, .3), push=.35), winter((1.62, .5), 90, "sit-ground-crying"), lv=dict(sky=(.62, .56, .72), sun=.3, moon=.15), haze_col=(.16, .12, .14), snd=[("cry", .6, 2.2, .3)], focus="hero")
sh(1683.6, "friendD", "wide", Cam(start=(.05, .05, .3), push=.3), winter((.35, -.55), 140, [(0, "walk-injured", (-.45, .30)), (1.7, "stand-look-down")], look=[(1.4, (-1.3, 1.1, .5))]), snd=[("silence", 0, 2.4, .4), ("steps", .1, 1.4, .3)], focus="hero")

# ================================================================== the last call
sh(1691.2, "portE", "edge", Cam(start=(.0, .02, .0), push=.40, truck=-.18), lv=dict(sky=lambda t: tuple(np.array([.70, .55, .60]) * (.35 + .65 * abs(math.cos(t * 1.1)))), sun=lambda t: .75 * max(0, math.cos(t * 1.1)), moon=lambda t: .5 * max(0, -math.cos(t * 1.1)), lamp=lambda t: float(math.cos(t * 1.1) < .1)), snd=[("whoosh", .2, 3.4, .3)], focus=5.0)
sh(1696.2, "qN", "home", Cam(start=(.10, .02, .6), push=.4), winter((2.2, -10.6), -95, [(0, "walk", (-.9, -10.2)), (2.2, "idle-talkingphone")]), things=[Thing("phone", on=("hero", "hand_r", "phone"), show=lambda t: t > 2.3, emit={"face": .8})], snd=[("steps", .1, 2.2, .5), ("phone", 1.6, 1.0, .7)], focus="hero")
sh(1701.2, "qN", "home", Cam(start=(.45, .06, 2.8), push=.25), winter((-.9, -10.2), -95, [(0, "idle-talkingphone")]), things=[Thing("phone", on=("hero", "hand_r", "phone"), emit={"face": .8})], snd=[("low_hit", 3.0, None, .5), ("tension", 1.0, None, .5)], focus="hero")
sh(1706.0, "flats", "up", Cam(push=.25, hand=.4), lv=dict(hall=flicker(1.9, .6), flat=.0, moon=1.5), snd=[("dread", 0, None, .6), ("beep", 4.2, None, .5)], focus=5.0)
sh(1710.6, "qN", "lane", Cam(start=(.0, .0, .3), push=-.4, hand=1.3), winter((.1, 4.6), 0, [(0, "sprint", (-.1, -9.8))]), snd=[("run", 0, 2.8, .9), ("breath", .2, 2.6, .8)], focus="hero")
sh(1713.6, "flats", "up", Cam(start=(-.10, .02, .1), push=.4, hand=1.2), winter((-.4, -2.0), 178, [(0, "jog", (-.45, -.3)), (.55, "jog", (-.45, 2.86, 1.9)), (1.7, "jog", (.7, 3.9, 1.9))]), lv=dict(flat=.0, hall=flicker(2.0, .4), moon=1.5), snd=[("run", 0, 3.0, 1.0), ("breath", .3, 3, .8), ("riser", .2, 3.2, .7)], focus="hero")
FDOOR = lambda a, b=None, t0=0, t1=1: lid("flat", (1.56, 4.17, 1.9), a, b, t0, t1)   # noqa: E731
sh(1723.4, "flats", "door", Cam(push=.25, hand=.8), winter((.35, 4.55, 1.9), 95, [(0, "idle-hurt"), (1.2, "stand-calm")], look=[(1.2, (3, 4.6, 3.3))]), things=[FDOOR(90, 15, .8, 2.4)], lv=dict(hall=flicker(1.7, .3), flat=.16, moon=1.4), snd=[("door", .8, 1.6, .9), ("breath", .1, 3, .7)], focus="hero")
sh(1728.4, "flats", "flat", Cam(start=(.04, .0, .0), push=.45, hand=.5), [winter((.55, 5.12, 1.9), 88, "stand-calm", look=(3, 4.6, 3.3)), B_((3.15, 4.66, 1.9), 92, "stand-calm")], things=[FDOOR(4)], lv=dict(hall=1.0, flat=.10, moon=1.8), snd=[("silence", .2, 2.6, .6), ("low_hit", 3.4, None, .7)], focus="b")
sh(1735.4, "fogN", "path", Cam(start=(.02, .02, .3), push=1.0, hand=.2), snd=[("reverse", 0, .8, .6), ("dread", 0, None, .8), ("whoosh", 1.0, 2.2, .4)], haze=0.042, lv=dict(moon=.4), focus=8.0)
sh(1739.4, "cemN", "grave", Cam(start=(.05, .02, .2), push=.5, hand=.2), snd=[("dread", 0, None, .8), ("low_hit", 1.4, None, .5)], haze=keys((0, .04), (4, .09)), focus=4.0)
sh(1743.2, "flats", "flat", Cam(start=(.02, .0, .15), push=.45, hand=.6), [winter((.75, 5.02, 1.9), 88, [(0, "stand-calm"), (3.2, "idle-talking")], look=(3, 4.6, 3.2)), B_((3.15, 4.66, 1.9), 92, "stand-calm")], things=[FDOOR(4)], lv=dict(hall=flicker(.7, .45), flat=.07, moon=1.8), snd=[("heartbeat", 0, 5, .8), ("riser", .3, 4.0, .6)], focus="hero")
sh(1748.2, "flats", "up", Cam(start=(.08, .10, .7), push=.3, hand=.7), winter((1.0, 4.62, 1.9), 95, [(0, "reject"), (2.4, "idle-hurt")], look=(3, 4.6, 3.2)), things=[FDOOR(15)], lv=dict(hall=1.5, flat=.12, moon=1.5), snd=[("breath", .1, 4, .6)], focus="hero")
sh(1753.3, "flats", "flat", Cam(start=(.0, .0, .55), push=.35, hand=.4), [B_((3.15, 4.66, 1.9), 92, "stand-calm")], things=[FDOOR(4, 90, 1.5, 2.4)], lv=dict(hall=lambda t: .6 if t < 2.4 else .05, flat=lambda t: .05 if t < 2.4 else 0, moon=1.8), snd=[("dread", 0, None, .8), ("door_slam", 2.35, None, 1.0), ("silence", 2.6, 3.0, 1.0)], focus="b")
sh(1756.35, "cemN", "outside", Cam(start=(.05, .05, .3), push=.25), at=S(1756.3) + .15, bed=False, snd=[("wind", 0, None, .30)], lv=dict(sky=keys((0, .03), (2.0, .18)), moon=keys((0, .1), (2.0, 1.1))), haze=.036, focus=9.0)

# ================================================================== now
sh(1761.9, "homeN", "bed", Cam(start=(.05, .02, .25), push=.35), winter((-5.55, -2.9), 90, "sit-ground-idle", lift=.52, look=(-4.2, -2.6, .5)), lv=dict(lamp=.7), snd=[("tick", .2, 5, .5)], focus="hero", join="dip.6")
sh(1766.4, "homeN", "landing", Cam(start=(.12, .02, .35), push=.40, aim=(-.17, .0)), [mother((-.58, -1.30), -110, [(0, "stand-look-down")], look=(-1.6, -1.8, 1.3))], things=[ROOM(90), BATH(0)], pics=[Pic(lambda t: ("line2", lambda: Image.new("RGB", (8, 8), (255, 206, 140))), at=(-1.10, -1.62, .007), size=(.84, .016), rz=90, tilt=(-90, 0), emit=3.0)], lv=dict(hall=.55, lamp=.0, moon=.9), snd=[("cry", .3, 2.2, .3)], focus="mother")
sh(1772.4, "doctor", "wide", Cam(push=.3, truck=-.03, start=(-.08, 0, .04)), things=[Thing("wood_chair", at=(.18, -.47, 0), rz=165)], act=[winter((.18, -.45), 165, "sit-calm", look=(.8, 1.6, 1.1)), who("man_suit2", id="doc")((.75, 1.75), 5, "sitting-talking", look=(.35, -.1, 1.1))], snd=[("paper", .4, 1.0, .4)], focus="hero")
sh(1776.3, "tab", "low", Cam(start=(.02, .0, .05), push=.10, truck=.04), things=[Thing("photo", at=(.02, .04, .003), tilt=(-90, 0), rz=8, s_=2.0, pics={"face": friends()}), Thing("letter", at=(-.20, .20, .002), tilt=(-90, 0), rz=-20)], lv=dict(lamp=keys((0, 1.0), (3.4, .55))), snd=[("paper", .3, .8, .4)], focus=.72, aperture=1.4)
LAST = S(1779.4) - .2
sh(1779.4, "cemS", "wide", Cam(start=(.02, .05, .1), push=.9, hand=.12), lv=dict(sky=keys((0, .5), (4, .30)), sun=keys((0, .75), (4, .30))), haze=keys((0, .02), (4, .05)), haze_col=(.20, .13, .11), snd=[("birds", .4, 1.4, .25), ("low_hit", 2.4, None, .6)], focus=7.0)
END = S(1781.9) + 2.4
sh(0, "cemN", "outside", Cam(start=(.10, .04, .2), push=1.4, hand=.10), at=END, haze=keys((0, .026), (12, .045)), expose=.8, focus=9.0, snd=[("insects", 0, None, .3)], join="dip1.0")

# the picture for the cover alone: he stands before the open gate at night (not a shot of the film)
sh(0, "cemN", "outside", Cam(start=(.5, -.05, 1.2), push=.01, aim=(.55, 0)), hero((.10, -9.9), 178, "stand-calm", look=(0, 2, 1.0)), at=0.0, haze=.030, expose=1.5, focus="hero")
COVER = shots.pop()

FILM = dict(id="k04", cover=COVER, audio="data/film3d/films/k04/voice.wav", clean="data/film3d/voice/cemetery.wav", cut=CUT, duration=END + 13.9, shots=shots, over=[
    title("ليلة في المقبرة", "قصة يرويها صاحبها", TI + .35, D0 - .5), note("رواية صاحب القصة، ولم يتسنّ التحقق منها · إعادة تمثيل بالرسوم المتحركة", D0 + .5, S(42.4) - .2),
    label("الجديدة", "صيف 2010", S(46.4), S(51.6)), label("الرباط", "الثامنة والنصف صباحا", S(156.8), S(161.4)), label("غابة المعمورة", "قرب الرباط", S(165.9), S(170.6)), label("حول النار", "حكاية المرشد", S(210.9), S(214.8)),
    label("الثانية بعد منتصف الليل", "غرفة الأصدقاء", S(776.6), S(779.9)), label("قرب الصويرة", "العاشرة صباحا", S(975.8), S(979.0)), label("اليوم الثاني", "بيت القريب", S(1089.8), S(1094.6)), label("بعد انتهاء العطلة", "الجديدة", S(1598.9), S(1603.0)),
    label("بعد أشهر", "الجديدة", S(1696.6), S(1700.8)), brand(until=1e9), end(END + 1.0)])
