"""k01 « عشر حكايات قصيرة » (recording horror_films10): ten very short stories, each with its own look, drawn only from what the narrator says (nothing of the films he speaks about). Times = seconds of the recording.
Every story opens with a prop that carries its number and name. Nothing of the unseen is drawn: only lamps, doors, cloth, fog, trees and paint."""
from kit_k01 import *
from pictures import *
from script import *
from texts import *
from voice import Cut

CUT = Cut([(174.10, 177.60), .7, (571.05, 573.95), .88, (646.83, 650.05), 4.9,                                       # hook: the whisper, the painting, the mother; the title
           (21.50, 25.38), .17, (56.42, 59.48), 1.32,
           (62.00, 64.50), .5, (67.62, 79.35), 4.1,                                                                 # 1
           (164.78, 167.02), .6, (169.58, 190.36), 2.49,                                                             # 2
           (305.25, 307.58), .52, (310.32, 326.71), 3.51,                                                             # 3
           (415.85, 418.12), .33, (418.36, 438.14), 3.11, (442.55, 451.80), 2.2,                                      # 4
           (544.65, 547.52), .24, (552.10, 555.51), .3, (556.62, 570.75), 1.6, (571.05, 580.85), 4.4,                # 5
           (637.45, 639.55), 1.0, (642.55, 650.05), 6.0,                                                            # 6
           (715.20, 717.36), .41, (717.58, 732.56), 3.34,                                                             # 7
           (767.60, 769.95), .6, (772.85, 786.08), .24, (788.34, 796.55), 3.4,                                       # 8
           (885.00, 887.76), .49, (888.20, 918.70), 2.6,                                                             # 9
           (923.25, 926.20), 1.12, (930.72, 939.25)], lead=1.5)                                                       # 10
S = lambda x: CUT.at(x, -1)   # noqa: E731  (a piece used twice: its place in the story)
H = lambda x: CUT.at(x, 0)   # noqa: E731  (its place in the hook)

# ------------------------------------------------------------------ the ten looks
G = {
    1: dict(punch=1.36, sat=.52, shadow=(.88, 1.03, 1.10), light=(.98, 1.02, .97)),                                  # a body camera
    2: dict(punch=1.24, sat=1.02, shadow=(.80, .92, 1.26), light=(1.05, .99, .92)),                                  # blue night, one warm lamp
    3: dict(punch=1.32, sat=.88, shadow=(.80, 1.06, 1.00), light=(1.00, 1.03, .90)),                                 # green cellar, hand lamp
    4: dict(punch=1.26, sat=1.10, shadow=(.90, .96, 1.14), light=(1.03, 1.00, .95)),                                 # television evening
    5: dict(punch=1.24, sat=1.30, shadow=(1.10, .94, .88), light=(1.09, 1.00, .86)),                                 # oil paint and candles
    6: dict(punch=1.30, sat=.92, shadow=(.72, .90, 1.32), light=(1.06, 1.00, .88)),                                  # dark blue, one bright door
    7: dict(punch=1.42, sat=.0, shadow=(1.02, 1.00, .96), light=(1.04, 1.00, .92)),                                  # an old black and white film
    8: dict(punch=1.32, sat=1.08, shadow=(1.02, .84, 1.06), light=(1.08, .97, .84)),                                 # wine red, lamps on the wall
    9: dict(punch=1.04, sat=.62, shadow=(1.02, 1.05, 1.08), light=(1.01, 1.02, 1.02), lift=.018),                    # pale, too bright
    10: dict(punch=1.28, sat=1.28, shadow=(1.02, .84, .96), light=(1.12, .98, .80)),                                 # lantern gold
}
N = lambda *a: [(k, 0, None, g) for k, g in a]   # noqa: E731
night = (.03, .045, .085)
PL = {                                                              # place, usual light, rest, usual sound
    "home": ("old_quarter", dict(sky=night, sun=0, moon=.7, lamp=1, window=.0, street=.55), dict(haze=.010, haze_col=(.012, .018, .034)), N(("night", .5), ("city", .3))),
    "homeW": ("old_quarter", dict(sky=night, sun=0, moon=.6, lamp=1, window=1, street=.35), dict(haze=.010, haze_col=(.012, .018, .034)), N(("night", .5), ("city", .3))),
    "dark": ("house_upstairs", dict(day=(.17, .23, .34), hall=0, bath=0, lamp=0, moon=1.2), dict(expose=1.8), N(("room", .5), ("dread", .4))),
    "bed2": ("bedroom_medina_house", dict(moon=1.5, lamp=1, desk=0, bulb=0, clock=.6, screen=0, dawn=0), dict(expose=1.5, bounce=.14, fog=.3), N(("room", .5), ("wind", .25))),
    "cor": ("corridor_hotel", dict(lamps=.30, bad=0, moon=1, room=0), {}, N(("room", .5), ("hum", .25))),
    "cell": ("cellar_stair", dict(hall=0, bulb=0, cold=1, torch=1), dict(fog=.5), N(("drips", .6), ("dread", .45))),
    "alley": ("alley_night", dict(inside=.6, wall=1, lampend=1, moon=1.2, cars=0), {}, N(("city", .5), ("wind", .3))),
    "sal": ("family_salon", dict(day=(.02, .032, .065), sun=0, lamp=.32, hall=.20, moon=.7, tv=tv(1.3)), {}, N(("room", .5), ("tv", .45))),
    "stud": ("painter_studio", dict(lamp=1, candle=fire(1.2), sky=(.035, .052, .10), sun=0, moon=1, door=0), {}, N(("room", .45), ("fire", .22), ("wind", .2))),
    "room": ("hotel_room", dict(ceil=0, lamp=0, table=0, neon=0, street=(2.0, 2.8, 4.0), corridor=1.1), dict(expose=1.7, bounce=.28), N(("room", .5), ("night", .3))),
    "corw": ("corridor_hotel", dict(lamps=1, bad=1, moon=1, room=.0), {}, N(("room", .55))),
    "fog": ("forest_fog", dict(sky=(.62, .66, .70), sun=.25, moon=0), dict(haze=.060, haze_col=(.26, .28, .31)), N(("wind", .6), ("dread", .3))),
    "fogN": ("forest_fog", dict(sky=(.10, .15, .23), sun=0, moon=.35), dict(haze=.070, haze_col=(.030, .048, .080)), N(("night", .4), ("wind", .4), ("dread", .4))),
    "teen": ("teen_room", dict(crt=flicker(3.0, .12), sky=(.75, .95, 1.25), sun=0, hall=.45), {}, N(("hum", .5), ("rain", .25))),
    "hall": ("hall_mirror", dict(l1=1, l2=1, l3=1, candle=fire(1.1), moon=1, room=0), {}, N(("room", .5), ("tick", .28))),
    "bedE": ("house_upstairs", dict(day=(.05, .075, .13), hall=0, bath=0, lamp=.55, moon=1.7), dict(pics=[Pic(lambda t: ("night", lambda: __import__("PIL.Image").Image.new("RGB", (8, 8), (37, 61, 124))), at=(-6.75, -2.2, 1.6), size=(5, 3.6), rz=90, emit=.32)]), N(("room", .5), ("wind", .3))),
    "cafe": ("cafe_window", dict(sky=1.25, day=1.35, bulbs=.55), {}, N(("room", .7))),
    "salD": ("family_salon", dict(day=1.15, sun=.8, lamp=.1, hall=.3, moon=0, tv=0), {}, N(("room", .6))),
    "doc": ("doctor_office_medina", dict(day=1.0, sky=1.2, lamp=.6, box=1), {}, N(("hum", .5), ("room", .5))),
    "lane": ("old_quarter", dict(sky=1.1, sun=.7, moon=0, lamp=0, window=0, street=0), dict(haze=.012, haze_col=(.62, .66, .70)), N(("room", .6), ("wind", .3))),
    "mor": ("salon_moroccan", dict(sun=0, sky=(.045, .06, .12), lamp=fire(4.2)), {}, N(("room", .5), ("fire", .25), ("wind", .25))),
    "tab": ("table_top", dict(lamp=1, cold=.6), {}, N(("room", .55))),
}
shots = []


def sh(n, at, place, view, cam=None, act=(), snd=(), lv=None, bed=True, **k):
    """One shot: n = number of the story (its look), at = second of the film where it begins."""
    s, L, d, b = PL[place]; d = {"aperture": .7, **({"grade": G[n]} if n else {}), **d, **k}; act = list(act) if isinstance(act, (list, tuple)) else [act]
    if act and "focus" not in d:
        d["focus"] = act[0].id
    if s == "bedroom_medina_house":
        d["pics"] = [Pic(red_clock(23, 47 if n == 2 and at > 40 else 46), "clock", emit=2.4), Pic(dark_screen, "laptop", emit=.2)]
    if place == "stud" and view != "canvas":                        # the night behind the big window
        d["pics"] = list(d.get("pics", ())) + [Pic(lambda t: ("night", lambda: __import__("PIL.Image").Image.new("RGB", (8, 8), (37, 61, 124))), at=(-3.5, .15, 1.6), size=(5, 3.6), rz=90, emit=.32)]
    if s == "hall_mirror" and view == "hall":
        d["pics"] = list(d.get("pics", ())) + [Pic(lambda t: ("night", lambda: __import__("PIL.Image").Image.new("RGB", (8, 8), (37, 61, 124))), at=(0, 3.6, 1.5), size=(3.4, 3), emit=.32)]
    if s == "family_salon" and not any(getattr(p, "at", None) == SILL["at"] for p in d.get("pics", ())):
        dn = place == "salD"; d["pics"] = list(d.get("pics", ())) + [Pic(lambda t, c=(206, 214, 222) if dn else (37, 61, 124): (f"sky{c}", lambda: __import__("PIL.Image").Image.new("RGB", (8, 8), c)), at=(-3.5, -.2, 1.65), size=(4.6, 3.0), rz=90, emit=2.2 if dn else .32)]
    shots.append(Shot(at, s, view, cam=cam or Cam(push=.3), actors=act, levels={**L, **(lv or {})}, sound=(list(b) if bed else []) + list(snd), **d))


def who(name, **d):
    def f(at, face=0, do="idle-subtle", look=None, **k):
        return Actor(name, at=at, face=face, do=do, look=look, **{**d, **k})
    return f


def prop(n, at, thing, zoom=(.46, .42), aim=(0, .02), lamp=1.0, cold=.6, view="top", more=(), snd=(), **k):
    """The card of a story: a prop on the table, near enough to be read."""
    sh(n, at, "tab", view, Cam(zoom=zoom, aim=aim, hand=.35), snd=list(snd), lv=dict(lamp=lamp, cold=cold), things=[thing] + list(more), **{**dict(focus=.70, aperture=.8), **k})


flat = lambda n, x=.0, y=.02, z=.003, rz=0.0, pic=None, **k: Thing(n, at=(x, y, z), tilt=(-90, 0), rz=rz, pics={"face": pic} if pic else {}, **k)   # noqa: E731
leaf = lambda name, at, a, b=None, t0=0.0, t1=1.0, tint=None: Thing("door", at=at, rz=a if b is None else keys((t0, a), (t1, b)), id=name, tint=tint or {"wood": (.8, .62, .5), "panel": (.8, .62, .5)})   # noqa: E731
BATH = lambda a=0, b=None, t0=0, t1=1: leaf("bath", (-.43, 3.13, 0), a, b, t0, t1)   # noqa: E731
ROOM = lambda a=168, b=None, t0=0, t1=1: leaf("room", (-1.13, -2.05, 0), a, b, t0, t1)   # noqa: E731
step_ = lambda v=.55, h=.022: (lambda t: (.012 * math.sin(t * 5.4), h * abs(math.sin(t * 5.4)), v * t))   # noqa: E731  (a camera that is worn while walking)

# ================================================================== hook
patient = who("woman_abaya_sit", id="her", tint={"abaya": (5, 5, 5.5), "abaya hem": (5, 5, 5.5), "scarf": (4.4, 4.4, 4.6), "scarf hem": (4.4, 4.4, 4.6)}); painter = who("woman_scarf2", id="her", tint={"coat": (2.6, 1.3, .8), "placket": (2.6, 1.3, .8), "belt": (2.0, 1.0, .6), "coat hem": (2.6, 1.3, .8)}); little, sister = who("girl", id="little"), who("girl2", id="sister", tint={"dress": (1.6, .9, .9), "dress hem": (1.6, .9, .9)})
BEDS = (-.98, .62)
QUILT = lambda n, at: Thing(n, at=(*at, .505), rz=180, s_=.78, tint={"wool0": (.35, 3.2, 7.5), "wool1": (.35, 2.6, 5.5), "wool2": (.5, 2, 3)})   # noqa: E731   a blue blanket over the sister
sh(2, 0.0, "bed2", "wide", Cam(push=.35, start=(-.2, 0, .3)), patient(BEDS, 90, "sit-bed-edge", lift=.05, look=(.2, .4, .5)), snd=[("wind", 0, None, .3), ("reverse", .2, 1.3, .35)], lv=dict(lamp=flicker(.9, .25, 6)), note="the whisper")
sh(2, H(175.6) - .2, "bed2", "bed", Cam(push=.22, start=(.05, .02, .25), aim=(0, .07)), patient(BEDS, 90, "sit-bed-edge", lift=.05, look=[(0, (.2, .4, .5)), (.5, (-1.7, -1.4, 1.5))]), snd=[("breath", .3, 1.9, .55), ("dread", 0, None, .4)], lv=dict(lamp=flicker(.7, .4, 7)))
sh(5, H(571.05) - .3, "stud", "canvas", Cam(zoom=(.92, .80), push=.1), snd=[("silence", .9, .5, .6), ("low_hit", 1.45, None, .6)], lv=dict(lamp=lambda t: 1.0 if t < .9 or t > 1.35 else .06), pics=[Pic(steps((0, painting(1)), (1.1, painting(2))), at=(.15, 1.0, 1.38), size=(.98, 1.24))], focus=1.65)
sh(6, H(646.83) - .38, "room", "door", Cam(push=.35, start=(.1, -.25, .3)), little((.12, -2.72), 180, "stand-calm", look=(1.4, -.6, .6)), snd=[("low_hit", 2.6, None, .5)], focus="little", lv=dict(street=(1.0, 1.4, 2.0)))
TI = H(650.0) + .35
sh(0, TI, "fogN", "path", Cam(push=1.2, hand=.12), snd=[("low_hit", .2, None, .5)], focus=8.0, join="dip.5")
# the ten cards
D0 = S(21.6) - .25
SP = [(-.215, .135, 3), (-.07, .145, -4), (.075, .135, 2), (.215, .145, -3), (-.145, .015, -5), (.0, .02, 4), (.15, .012, -2), (-.215, -.108, 2), (-.07, -.10, -3), (.078, -.108, 5)]
deal = lambda i, t0: (lambda t, a=SP[i]: (a[0] + .5 * (1 - ease((t - t0) / .45)), a[1] - .12 * (1 - ease((t - t0) / .45)), .003 + .0006 * i + .05 * (1 - ease((t - t0) / .45))))   # noqa: E731
sh(0, D0, "tab", "top", Cam(push=.05, truck=.02), snd=[("paper", .25 + .33 * i, .32, .32) for i in range(10)], lv=dict(lamp=1.15, cold=.6), things=[Thing("photo", id=f"c{i}", at=deal(i, .2 + .33 * i), rz=SP[i][2], tilt=(-90, 0), s_=.86, pics={"face": card(i + 1)}, show=lambda t, i=i: t > .2 + .33 * i) for i in range(10)], focus=.70, aperture=.5, join="dip.6")
sh(0, S(56.42) - .1, "tab", "low", Cam(truck=.22, push=.10, start=(-.10, 0, .0)), snd=[("switch", 3.1, None, .6)], lv=dict(lamp=lambda t: 1.05 if t < 3.15 else .10, cold=.6), things=[Thing("photo", id=f"c{i}", at=(SP[i][0] * 1.25, SP[i][1] * 1.2, .003 + .0006 * i), rz=SP[i][2] - 22, tilt=(-90, 0), s_=.9, pics={"face": card(i + 1)}) for i in range(10)], focus=.74, aperture=1.6)

# ================================================================== 1  كاميرا الشرطي
cop = who("man_police2", id="cop"); T1 = S(62.0) - .85; REC = 12 - T1; LIGHT = {"hand_r": "torch"}
cam1 = lambda t0, **k: bodycam(start=t0, **k)   # noqa: E731
PLATE = Pic(house_plate(), at=(-2.55, -7.285, 1.62), size=(.52, .39))
sh(1, T1, "home", "home", Cam(zoom=(.34, .50), aim=(-.52, .04), move=step_(.10, .010), hand=1.1), snd=[("steps", .2, 3.0, .4), ("beep", .1, None, .35)], dist=6.0, pics=[PLATE], focus=6.0, expose=1.3, over=[torch(.80, .40, (.50, .50)), cam1(12, label=NAMES[1])], join="dip.4")
sh(1, S(67.62) - .5, "home", "home", Cam(zoom=(1.08, 1.0), start=(.10, .0, .3), move=step_(.32), hand=1.2, roll=(-1.5, 1)), cop((-2.55, -8.0), 180, [(0, "walk-flashlight", (-2.52, -7.62)), (1.3, "knock")], hold=LIGHT), snd=[("steps", .1, 1.2, .5), ("knock", 1.7, None, .7)], pics=[PLATE], over=[torch(.74, .42, (.42, .55), seed=2), cam1(16, label=NAMES[1])], expose=1.35)
sh(1, S(70.9), "dark", "landing", Cam(zoom=(1.12, 1.05), move=step_(.30), hand=1.2, roll=(1, -1.5)), cop((.02, -1.9), 180, [(0, "walk-flashlight", (.0, -.55))], hold=LIGHT), snd=[("steps", .1, 2.4, .5), ("door", .1, 1.2, .35)], things=[BATH(35), ROOM(150)], over=[torch(.90, .30, (.50, .50), seed=3), cam1(20, label=NAMES[1])], expose=1.7)
sh(1, S(73.3) - .1, "dark", "desk", Cam(zoom=(1.10, 1.02), truck=.30, start=(-.15, 0, 0), look=(.25, 0), hand=1.4), snd=[("steps", .1, 1.4, .35), ("breath", .3, 2.6, .5)], things=[Thing("wood_chair", at=(-3.9, -.95, 0), rz=205)], over=[torch(.90, .28, lambda t: (.32 + .13 * t, .50), seed=4), cam1(23, label=NAMES[1])], focus=2.8, expose=1.6)
sh(1, S(76.6) - .2, "dark", "mirror", Cam(zoom=(1.08, 1.0), push=.12, hand=1.2), [cop((.42, 4.78), 95, [(0, "hold-flashlight")], look=[(0, (2.4, 4.78, 1.6)), (1.9, (-1.0, 5.6, 1.4))], hold=LIGHT), Actor("man_police2", at=(2.58, 4.78), face=-95, do="hold-flashlight", id="cop2", look=[(0, (.6, 4.78, 1.6)), (1.9, (4.0, 5.6, 1.4))], hold=LIGHT)], snd=[("drips", 0, None, .5), ("breath", .3, 2.2, .4)], over=[torch(.86, .33, (.52, .50), seed=5), cam1(26, label=NAMES[1])], expose=1.7)
sh(1, S(79.2) + .15, "dark", "landing", Cam(zoom=(.92, .72), move=lambda t: (0, 0, .30 * t if t < 1.2 else .36), hand=1.6), snd=[("silence", .4, .9, .8), ("door_slam", 1.5, None, 1.0), ("glitch", 1.9, .9, .8), ("power_down", 2.6, 1.2, .5)], things=[Thing("door", id="bath", at=(-.43, 3.13, 0), rz=keys((.5, 62), (1.5, 0)), tint={"wood": (.8, .62, .5), "panel": (.8, .62, .5)}), ROOM(150)], over=[torch(.88, .26, (.5, .5), seed=6), cam1(29, glitch=((1.55, 2.6),), lost=2.6)], focus=5.0, expose=1.7)

# ================================================================== 2  الهامس
T2 = S(164.78) - 1.0
prop(2, T2, flat("letter", .0, .035, .003, -5, discharge(), s_=.92), zoom=(.62, .56), aim=(0, .03), lamp=.75, cold=1.2, snd=[("paper", .3, .9, .5)], join="dip.5")
sh(2, S(169.58) - .3, "bed2", "wide", Cam(push=.30, truck=-.10), patient((.35, -.35), -124, [(0, "walk-female", (-.80, .42)), (1.7, "stand-look-down"), (2.6, "sit-bed-edge", {"face": 90})], look=[(2.6, (-.4, .7, .6))]), snd=[("steps_wood", .1, 1.2, .35), ("cloth", 2.5, .8, .5), ("tick", 0, None, .25)])
sh(2, S(173.0) - .1, "bed2", "bed", Cam(push=.28, start=(.0, .02, .10), aim=(0, .07)), patient(BEDS, 90, "sit-bed-edge", lift=.05, look=[(0, (-.2, .5, .4)), (2.1, (-1.7, -1.5, 1.4))]), snd=[("breath", 1.6, 2.4, .60), ("dread", 1.4, None, .35)], lv=dict(lamp=lambda t: flicker(.95, .10, 5)(t) * (1 - .45 * ease((t - 1.9) / .8))))
sh(2, S(177.62) - .1, "bed2", "door", Cam(push=.25, start=(.05, -.05, .1), look=(0, .05)), patient((1.24, -1.80), 176, [(0, "walk-female", (1.02, -.62)), (2.9, "look-over-shoulder")], look=[(2.7, (.9, -2.2, 1.3))], hold={"hand_r": "suitcase"}, rate=.55), snd=[("steps_wood", .1, 2.4, .4), ("door", 2.3, 1.6, .45), ("dread", 2.0, None, .35)], things=[leaf("bd", (.62, -2.06, 0), 82, 8, 2.2, 4.0)], lv=dict(moon=1.9, lamp=.15, bulb=.10), grade=dict(punch=1.2, sat=.55, shadow=(.86, .96, 1.18), light=(1.0, 1.0, 1.0)), focus="her", expose=1.35)
sh(2, S(183.0) - .1, "bed2", "cupboard", Cam(push=.20, start=(-.05, .02, .15)), patient((-.98, .30), 90, [(0, "sit-bed-edge")], lift=.05, look=[(0, (-.2, .2, .2)), (3.1, (-1.4, -1.5, 1.2))], lean=6), snd=[("breath", .2, 4.6, .45), ("cloth", 3.0, .9, .35)], lv=dict(lamp=.75, moon=1.8), expose=1.35, things=[leaf("bd", (.62, -2.06, 0), 0), Thing("k01_cloth", at=(-1.325, -1.42, 1.98), rz=lambda t: 90 + 7 * ease((t - 2.9) / .9) * math.sin((t - 2.9) * 2.6) * math.exp(-max(t - 2.9, 0) * .35), tilt=lambda t: (3.5 * ease((t - 2.9) / .8) * math.sin((t - 2.9) * 2.6 + 1), 0), s_=.62, tint={"cloth": (.42, .50, .72), "back": (.42, .50, .72)})])
sh(2, S(188.95) - .2, "bed2", "pillow", Cam(push=.20, start=(.02, .02, .05), hand=.2), patient((-1.38, 1.0), 0, "lie-back", lift=.455, look=(-.9, 1.5, 1.6)), things=[Thing("k03_cover", at=(-1.38, 1.0, .50))], snd=[("switch", 1.5, None, .6), ("silence", 1.7, .8, .7), ("breath", 2.3, 1.9, .75), ("low_hit", 3.4, None, .45)], lv=dict(lamp=lambda t: 1.0 if t < 1.55 else 0.0, moon=2.2), focus=1.9, expose=1.35)

# ================================================================== 3  القبو
guard = who("man_jacket3", id="guard"); boy1, boy2 = who("man_hoodie", id="b1"), who("man_teen2", id="b2"); T3 = S(305.25) - .95
cdoor = lambda a=90, b=None, t0=0, t1=1: leaf("cd", (1.10, .37, 0), a, b, t0, t1, tint={"wood": (.55, .62, .55), "panel": (.55, .62, .55)})   # noqa: E731
CPL = Pic(cellar_plate(), at=(1.008, .80, 1.52), size=(.34, .18), rz=-90)
sh(3, T3, "cor", "door", Cam(zoom=(.32, .26), aim=(.03, .36), hand=.6), snd=[("steps", .1, 1.4, .3), ("keys", .5, .8, .4)], things=[cdoor()], pics=[CPL], dist=2.9, focus=2.9, lv=dict(lamps=2.6), over=[torch(.72, .36, lambda t: (.36 + .15 * ease(t / 1.6), .48), seed=11, sway=.03)], join="dip.5", expose=1.5)
sh(3, S(310.32) - .3, "alley", "long", Cam(push=.5, hand=.6), [guard((.85, -4.1), 176, [(0, "walk-flashlight", (.80, -3.5)), (1.6, "angry")], hold=LIGHT, look=(-.4, 2, 1.5)), boy1((-.62, -1.7), 170, [(0, "stand-hands-pockets"), (.9, "run-look-back", (-.50, 9.5))]), boy2((-.05, -1.2), -120, [(0, "idle-foldarms"), (1.2, "jog", (.0, 12.0))])], snd=[("run", .1, 3.4, .6), ("glass", .5, None, .45), ("dog", 2.6, None, .3)], focus="guard")
sh(3, S(316.0) - .2, "corw", "long", Cam(push=.0, start=(-.14, .20, .3), aim=(0, .04), hand=.0, zoom=(.92, .92)), guard((.05, -3.2), 180, [(0, "walk-flashlight", (.05, 3.0))], hold=LIGHT, rate=1.35), snd=[("steps", .1, 4.2, .5), ("hum", 0, None, .4)], grade=dict(punch=1.2, sat=.12, shadow=(.8, 1.12, .92), light=(.92, 1.06, .92)), over=[watchcam(3720)], lv=dict(lamps=.8, bad=failing(1.0, 3)), expose=1.3)
sh(3, S(320.45) - .2, "cor", "door", Cam(push=.20, start=(.05, .02, .05), hand=.5), guard((.18, .55), 60, [(0, "walk-flashlight", (.42, .72)), (.8, "stand-calm"), (1.9, "confused")], hold=LIGHT, look=[(.7, (1.0, .8, .4))]), snd=[("steps", .0, .8, .4), ("breath", 1.0, 1.8, .6), ("dread", 0, None, .4)], things=[cdoor(90, 104, 2.4, 3.6)], pics=[Pic(cellar_plate(), at=(1.008, .80, 1.52), size=(.34, .18), rz=-90, show=lambda t: t < 2.4)], lv=dict(lamps=.7, room=.05), expose=1.15)
sh(3, S(324.25) - .2, "cell", "up", Cam(push=.35, hand=.4), guard((.0, -1.15), 180, [(0, "hold-flashlight"), (.5, "walk-flashlight", (.0, -.32))], hold=LIGHT, look=(.1, 3.4, -1.9), rate=1.25), snd=[("door", .0, 1.5, .8)], things=[leaf("ld", (-.46, .08, 0), 0, -88, .1, 1.5, tint={"wood": (.55, .62, .55), "panel": (.55, .62, .55)})], lv=dict(hall=keys((0, .06), (1.5, 1.2)), torch=keys((.9, 0), (1.8, 1.0)), bulb=.12), focus="guard")
sh(3, S(326.2) + .55, "cell", "down", Cam(push=.35, rise=-.10, hand=.9, zoom=(.86, .80)), fog=.16, snd=[("steps", .1, 1.5, .5), ("silence", 1.5, .9, .8), ("door", 1.9, .7, .75), ("low_hit", 2.3, None, .4)], lv=dict(torch=lambda t: flicker(1.15, .10, 7)(t) if t < 2.3 else (.0 if t < 2.7 else .16 * flicker(1, .8, 11, 4)(t)), hall=lambda t: .55 if t < 2.2 else 0.0, bulb=lambda t: .25 if t < 2.3 else .0, cold=1.2), focus=4.2)

# ================================================================== 4  الضيف
young = who("woman_scarf3", id="her"); guest = who("man_hoodie_up", id="guest"); T4 = S(415.85) - .9
SOFA = (-.95, 1.98); SILL = dict(at=(-2.735, -.20, 1.65), size=(1.20, 1.20), rz=90, emit=.55)
NEWS = lambda k: Pic(news(k), "tv", emit=2.2)   # noqa: E731
sh(4, T4, "sal", "tv", Cam(zoom=(.46, .42), aim=(.0, .05), hand=.15), snd=[("beep", .5, None, .3), ("switch", .1, None, .4)], pics=[NEWS("channel")], dist=4.3, focus=4.25, join="dip.5")
sh(4, S(418.36) - .25, "sal", "table", Cam(push=.35, truck=-.08), young(SOFA, 0, "sit-calm", look=(-.85, -2.1, .85)), snd=[("cloth", .4, .8, .3)], focus="her")
sh(4, S(422.3) - .2, "sal", "tv", Cam(zoom=(.66, .52), aim=(.10, .02), push=.15), snd=[("beep", .1, None, .3)], pics=[NEWS("wanted")], dist=4.3, focus=4.25)
sh(4, S(426.0) - .2, "sal", "table", Cam(push=.25, start=(-.30, -.05, 1.05), zoom=(.80, .74), aim=(.05, .10)), young(SOFA, 0, [(0, "sit-calm"), (1.2, "sitting-idle")], look=[(0, (-.85, -2.1, .85)), (2.6, (-2.7, .0, 1.6))]), snd=[("tension", 0, None, .3)], focus="her")
sh(4, S(430.3) - .1, "homeW", "home", Cam(push=.6, truck=.15, hand=.3), guest((-5.2, -10.2), 90, [(0, "walk-cautious", (-4.55, -9.9)), (2.6, "stand-hands-pockets", {"face": 175})], look=(-4.2, -7.3, 1.9), rate=1.4), snd=[("steps", .1, 2.4, .5), ("dog", 1.6, None, .3), ("dread", 0, None, .35)], focus="guest")
sh(4, S(435.24) - .2, "sal", "table", Cam(start=(.06, .03, .0), zoom=(.92, .88), aim=(-.46, .06), push=.08), young(SOFA, 0, [(0, "sit-calm")], look=[(0, (-.85, -2.1, .85))]), snd=[("steps_gravel", .5, 2.6, .45), ("tension", 0, None, .4)], pics=[Pic(shadow_curtain(cross=(.5, 3.1)), **SILL)], dist=3.8, focus=3.9, lv=dict(lamp=.26))
sh(4, S(438.0) + .35, "sal", "wide", Cam(push=.25, start=(.2, 0, .3), hand=.3), young((-.35, .22), 150, [(0, "stand-calm"), (1.2, "look-over-shoulder")], look=[(0, (-.8, 2, 1)), (.8, (1.3, -2.2, 1.3))]), snd=[("silence", .1, .6, .7), ("knock", .7, None, .6), ("heartbeat", 1.3, 1.6, .6)], lv=dict(hall=.35, moon=.12, lamp=.5, day=(.012, .014, .02), tv=.18), focus="her")
sh(4, S(442.55) - .25, "sal", "table", Cam(push=.28, start=(.18, .02, .05)), [guest((.28, .20), 145, "sitting-talking", look=(-.9, 2.0, 1.1)), young(SOFA, 15, "sit-calm", look=(.2, .3, 1.2))], snd=[("chair", .2, None, .35), ("tick", 0, None, .35)], things=[Thing("wood_chair", at=(.28, .18, 0), rz=145)], focus="her")
sh(4, S(445.25), "sal", "table", Cam(start=(-.10, -.16, 1.15), push=.20, zoom=(.86, .80), aim=(-.02, .04)), [guest((.28, .20), 145, "sitting-idle", look=(-.7, 1.4, .5)), young(SOFA, 10, [(0, "sit-calm")], look=[(0, (.2, .3, 1.2)), (1.6, (-.2, .9, .5))])], snd=[("tick", 0, None, .35)], things=[Thing("wood_chair", at=(.28, .18, 0), rz=145)], focus="her")
sh(4, S(448.2) - .15, "sal", "tv", Cam(start=(-.15, .02, -.05), zoom=(.98, .92), aim=(-.12, -.10), push=.20), [guest((.28, .20), 145, [(0, "sitting-idle")], look=(-.7, 1.4, .5))], snd=[("glass", 1.9, None, .5), ("switch", 4.1, None, .6)], things=[Thing("wood_chair", at=(.28, .18, 0), rz=145), Thing("cup", at=lambda t: (-.55 + .43 * ease((t - 1.0) / 1.2), 1.25 - .43 * ease((t - 1.0) / 1.2), .47))], pics=[Pic(news("wanted"), "tv", emit=lambda t: 2.2 if t < 4.15 else .0)], lv=dict(tv=lambda t: tv(1.3)(t) if t < 4.15 else 0.0, lamp=.36), dist=4.3, focus="guest")

# ================================================================== 5  الرجل المبتسم
T5 = S(544.65) - .9; ART = dict(at=(.15, 1.0, 1.38), size=(.98, 1.24)); STOOL = Thing("wood_chair", at=(.12, .10, 0), rz=180); thread = weave(.06)
art = lambda *k: Pic(steps(*k) if isinstance(k[0], tuple) else painting(k[0]), **ART)   # noqa: E731
SDOOR = lambda a=0, b=None, t0=0, t1=1: leaf("sd", (-.13, -2.45, 0), a, b, t0, t1)   # noqa: E731
SIT = lambda do="sit-calm", look=(.15, 1.0, 1.35), **k: painter((.12, .12), 180, do, look=look, **k)   # noqa: E731
knocks = lambda t, *a: 1 - .75 * max([0] + [math.exp(-((t - q) / .10) ** 2) for q in a])   # noqa: E731
sh(5, T5, "stud", "canvas", Cam(zoom=(.40, .36), aim=(.17, -.38), hand=.15), snd=[("cloth", .3, .8, .3)], pics=[art(0), Pic(museum_label(), at=(.40, .955, .875), size=(.31, .20), tilt=(-10, 0))], dist=1.72, focus=1.62, lv=dict(lamp=1.3), over=[thread], join="dip.5")
sh(5, S(552.1) - .3, "stud", "face", Cam(push=.22, start=(-.05, .0, .0)), SIT(look=[(0, (.15, 1.0, 1.1)), (1.4, (.0, .7, .2))], lean=10), snd=[("breath", .5, 2.6, .45)], things=[STOOL, SDOOR()], over=[thread], focus="her", lv=dict(candle=fire(1.7), lamp=1.0))
sun_ = keys((0, 1.0), (2.2, .75), (3.4, .0)); dusk = lambda t: tuple(a + (b - a) * ease(t / 4.2) for a, b in zip((.95, .86, .74), (.035, .052, .10)))   # noqa: E731
sh(5, S(556.62) - .2, "stud", "wide", Cam(push=.45, truck=-.12), SIT(), snd=[("birds", .1, 2.0, .3), ("tick", 0, None, .45), ("whoosh", 1.6, 2.4, .25)], things=[STOOL], pics=[art((0, painting(0)), (3.6, painting(1)))], over=[thread], lv=dict(sun=lambda t: 1.1 * sun_(t), sky=dusk, moon=keys((3.2, 0), (5.2, 1.1)), lamp=keys((2.9, 0), (3.5, 1.0)), candle=lambda t: fire(1.3)(t) * ease((t - 2.8) / .8)), focus="her")
sh(5, S(562.9) - .25, "stud", "canvas", Cam(zoom=(.98, .74), push=.08, aim=(.02, .02), look=(-.02, -.02)), snd=[("dread", 0, None, .35)], pics=[art(1)], over=[thread], focus=1.65)
sh(5, S(566.3) - .2, "stud", "face", Cam(push=.15, start=(-.18, .03, .25), zoom=(.88, .84)), SIT(look=[(0, (.15, 1.0, 1.35))]), snd=[("cloth", .5, .9, .3)], things=[STOOL, SDOOR()], over=[thread], focus="her", lv=dict(door=.25))
sh(5, S(568.9) - .2, "stud", "face", Cam(push=.35, start=(-.45, -.05, .10), look=(.10, 0)), SIT([(0, "sit-calm")], look=[(0, (.15, 1.0, 1.35)), (2.0, (-.2, -2.4, 1.3))]), snd=[("silence", .9, .7, .8), ("knock", 1.75, None, .65), ("heartbeat", 2.3, 1.4, .5)], things=[STOOL, SDOOR()], over=[thread], focus=lambda t: 1.75 + 2.4 * ease((t - 1.6) / .5), lv=dict(door=lambda t: .9 * knocks(t, 1.8, 2.05, 2.3)))
sh(5, S(571.05) - .15, "stud", "canvas", Cam(zoom=(.80, .56), aim=(.02, -.02), look=(-.02, -.05), push=.05), snd=[("dread", 0, None, .5), ("low_hit", .9, None, .55)], pics=[art((0, painting(1)), (.85, painting(2)))], over=[thread], lv=dict(lamp=lambda t: 1.0 if t < .7 or t > 1.0 else .05), focus=1.65)
sh(5, S(574.25) - .2, "stud", "wide", Cam(push=.30, start=(-.15, .0, .45), hand=.6), painter((.12, -.05), 180, [(0, "stand-calm"), (1.6, "walk-backwards", (.35, -.75))], look=(.15, 1.0, 1.4)), snd=[("knock", .5, None, .55), ("chair", 1.5, None, .4), ("breath", .8, 2.4, .5)], things=[Thing("wood_chair", at=(.75, .05, 0), rz=130)], pics=[art(2)], over=[thread], lv=dict(lamp=failing(1.0, 4, 6), sky=(.05, .07, .13)), focus="her")
sh(5, S(577.45) - .1, "stud", "canvas", Cam(zoom=(.95, .62), aim=(.02, .0), look=(-.03, .06), push=.06, hand=.6), snd=[("dread", 0, None, .6), ("riser", .2, 3.0, .5)], pics=[art(3)], over=[thread], lv=dict(lamp=flicker(1.0, .35, 9), candle=fire(1.4)), focus=1.65)
sh(5, S(580.85) + .1, "stud", "canvas", Cam(zoom=(1.04, .92), aim=(.02, .03), hand=.4), snd=[("switch", .15, None, .5), ("silence", .3, 1.1, .8), ("knock", 2.9, None, 1.0)], pics=[art((0, painting(3)), (.6, painting(4)))], over=[thread], lv=dict(lamp=lambda t: 0.0 if .15 < t < 1.35 else .95, candle=lambda t: fire(1.2)(t) if t < .15 or t > 1.0 else .05, moon=lambda t: 1.6 if .15 < t < 1.35 else 1.0, door=.3), focus=1.65)

# ================================================================== 6  ماما
T6 = S(637.45) - .9; MOON6 = dict(ceil=(.10, .17, .34), street=(2.8, 3.9, 5.6)); SBED = (2.0, -1.72)                          # the bed of the sister, her head towards -y
OPEN = lambda a=114, b=None, t0=0, t1=1: leaf("hd", (-.33, -2.99, 0), a, b, t0, t1)   # noqa: E731
prop(6, T6, flat("photo", .0, .02, .004, 4, child_drawing(), s_=1.55), zoom=(.52, .46), lamp=.30, cold=1.9, snd=[("paper", .3, .8, .4)], join="dip.5")
sh(6, S(642.55) - .7, "corw", "long", Cam(push=.35, rise=-.05, start=(0, -.55, 1.2), aim=(0, -.10)), little((.10, -2.4), 180, [(0, "walk-female", (.15, 1.6))], rate=.72), snd=[("steps", .1, 2.9, .35), ("door", .2, 1.2, .3)], lv=dict(lamps=(.34, .42, .62), bad=.0, room=0, moon=3.0), focus="little", expose=2.0)
sh(6, S(644.2) - .1, "room", "door", Cam(push=.30, start=(.20, -.30, .10)), [little((.15, -2.75), 180, [(0, "walk-female", (1.05, -1.75))], rate=.75), sister(SBED, 180, "lie-back", lift=.52)], lv=MOON6, snd=[("steps", .1, 1.7, .35)], focus="little", things=[OPEN(), QUILT("k03_cover", SBED)])
sh(6, S(646.88) - .1, "room", "door", Cam(push=.20, start=(-.55, -.30, 1.35), zoom=(.86, .80), aim=(-.62, -.22)), [little((1.18, -1.92), 92, [(0, "stand-look-down"), (2.3, "look-over-shoulder")], look=[(0, (1.95, -2.2, .7)), (2.3, (.1, -3.0, 1.2))], lean=4), sister((1.98, -1.95), 180, [(0, "lie-back"), (.8, "wake-up")], lift=.52)], lv=MOON6, snd=[("breath", .4, 1.6, .5), ("cloth", 1.0, .8, .35)], focus="little", things=[OPEN(), QUILT("k03_cover_low", (1.98, -1.95))])
sh(6, S(650.05) + .1, "room", "door", Cam(push=.45, start=(.05, -.45, .4), hand=.2), [sister((1.92, -1.55), 150, "sit-ground-idle", lift=.52, look=(.1, -3.0, 1.2)), little((1.42, -1.50), 150, "sit-ground-idle", lift=.52, look=(.1, -3.0, 1.2))], dist=4.3, snd=[("silence", .2, 1.4, .8), ("steps", 1.3, 1.6, .45), ("dread", .8, None, .55)], things=[OPEN()], lv=dict(ceil=(.06, .10, .20), corridor=keys((0, 1.25), (1.4, 1.25), (3.2, .34))), focus=4.3)
sh(6, S(650.05) + 2.9, "room", "faces", Cam(push=.20, start=(.35, -.05, .9), aim=(-.95, -.15), zoom=(.82, .78)), [sister((1.92, -1.55), 150, "sit-ground-idle", lift=.52, look=(.1, -3.0, 1.2)), little((1.42, -1.50), 150, "sit-ground-idle", lift=.52, look=(.1, -3.0, 1.2))], snd=[("heartbeat", .1, 2.9, .6), ("door", 1.3, 1.5, .5)], things=[OPEN(114, 6, 1.1, 2.7)], lv=dict(corridor=keys((0, .40), (1.1, .40), (2.7, .05)), street=(2.4, 3.4, 5.0), ceil=(.10, .17, .34)), focus="sister")

# ================================================================== 7  الضحية
lad = who("man_teen", id="lad"); T7 = S(715.2) - .9; film = old_film(True, 1); GR = dict(grade=G[7])
trunk = lambda x, y, show=None, s=1.0, rz=0: Thing("k01_trunk", at=(x, y, -.1), rz=rz, s_=s, show=show, id=f"tr{x}{y}")   # noqa: E731
prop(7, T7, flat("photo", .0, .02, .004, -4, old_photo(False, False, True), s_=1.6), zoom=(.52, .45), lamp=.9, cold=.9, snd=[("paper", .3, .8, .5)], over=[old_film(False, 2, .8)], join="dip.5")
sh(7, S(717.66) - .3, "fog", "path", Cam(push=1.6, hand=.5), snd=[("steps_gravel", .1, 3.4, .35)], things=[trunk(.95, 6.8, show=lambda t: t > 2.2)], over=[film], focus=7.5)
sh(7, S(721.6) - .2, "fog", "among", Cam(push=.4, truck=.25), lad((-2.6, 5.0), 95, [(0, "walk-cautious", (-1.7, 5.05)), (1.6, "stand-calm")], look=[(1.3, (2.4, 5.35, 2.4))], rate=1.4), snd=[("steps_gravel", .1, 1.6, .5), ("silence", 1.7, .8, .6), ("low_hit", 2.0, None, .4)], things=[trunk(2.4, 5.35, show=lambda t: t < 2.7)], over=[film], focus="lad")
sh(7, S(725.3) - .2, "teen", "desk", Cam(push=.25), lad((.12, 1.17), 180, "sit-desk-type", look=(.12, 1.8, 1.05)), snd=[("typing", .1, 1.8, .6)], pics=[Pic(old_photo(True, False), "crt", emit=2.6)], things=[Thing("wood_chair", at=(.12, 1.19, 0), rz=180)] + [flat("photo", x, y, .762, r, old_photo(False, False, False, sd), id=f"ph{x}") for x, y, r, sd in ((-.42, 1.62, 14, 6), (-.30, 1.80, -12, 7), (.62, 1.60, 20, 8))], over=[film], grade={**G[7], "punch": 1.3})
sh(7, S(727.55) - .1, "teen", "crt", Cam(push=.16, zoom=(.92, .74)), snd=[("beep", .7, None, .5), ("dread", 0, None, .4)], pics=[Pic(steps((0, old_photo(True, False)), (.75, old_photo(True, True))), "crt", emit=2.8)], over=[film], focus=1.3, grade={**G[7], "punch": 1.25})
sh(7, S(729.8) - .2, "fogN", "facing", Cam(push=-.5, start=(0, 0, .5), hand=1.1), lad((-.10, -4.2), 180, [(0, "run-look-back", (.10, 5.4))], rate=.62), snd=[("run", .1, 2.8, .6), ("breath", .2, 2.6, .5), ("tension", 0, None, .4)], things=[trunk(-1.2, -1.5, s=1.05), trunk(1.35, .8, show=lambda t: t > 1.2)], over=[film], focus="lad", expose=2.0, lv=dict(sky=(.30, .36, .42)), haze_col=(.10, .12, .15))
sh(7, S(732.5) + .1, "fog", "meadow", Cam(push=.8, hand=.2), snd=[("wind", 0, None, .5), ("reverse", .3, 1.6, .4), ("low_hit", 1.95, None, .55)], things=[trunk(.05, 16.5, show=lambda t: t < 1.9), trunk(.6, 13.2, show=lambda t: t >= 1.9, s=1.1)], over=[film], focus=10.0, lv=dict(sky=(.45, .48, .52)))

# ================================================================== 8  الشرير
mourner = who("woman_abaya2", id="her"); T8 = S(767.6) - .9; HANG = (1.155, .48, 2.24)
cloth_ = lambda fall=None, sway=.7: Thing("k01_cloth", at=(HANG if fall is None else (lambda t: (HANG[0] - .10 * ease((t - fall) / .7), HANG[1], HANG[2] - 2.02 * min(max((t - fall) / .62, 0), 1) ** 2))), rz=(lambda t: -90 + sway * noise(t, 5, .5)), tilt=(lambda t: (1.2 + sway * 1.5 * noise(t, 3, .35), 0)), s_=(1.0 if fall is None else (lambda t: np.array([1 + .25 * min(max((t - fall) / .62, 0), 1), 1 + 3.5 * min(max((t - fall) / .62, 0), 1) ** 2, 1 - .90 * min(max((t - fall) / .62, 0), 1) ** 2]))), id="cloth")   # noqa: E731
mir = lambda f, x, y, face, do, look=None, **k: f((2.5 - x, y), -face, do, look=look and [(a, None if p is None else (2.5 - p[0], p[1], p[2])) for a, p in look], **{**k, "id": "refl"})   # noqa: E731
prop(8, T8, flat("letter", .0, .03, .003, 6, diary(), s_=.92), zoom=(.62, .55), aim=(0, .035), lamp=fire(.95), cold=.25, snd=[("paper", .3, .9, .5), ("fire", 0, None, .3)], join="dip.5")
sh(8, S(772.85) - .3, "hall", "hall", Cam(push=.5), mourner((.05, -1.35), 180, [(0, "walk-female", (.20, -.30)), (1.6, "stand-look-down")], rate=.8, look=[(1.6, (1.2, .5, 1.3))]), snd=[("steps_wood", .1, 1.6, .4)], things=[cloth_()], focus="her")
sh(8, S(777.1) - .2, "bedE", "bed", Cam(zoom=(.72, .62), aim=(-.15, -.05), push=.15), snd=[("wind", 0, None, .4)], things=[Thing("photo", at=(-5.35, -3.45, .66), rz=70, tilt=(-62, 0), s_=1.7, pics={"face": old_photo(False, False, False, 9)})], focus=3.6)
sh(8, S(781.1) - .2, "hall", "mirror", Cam(push=.25, start=(-.04, 0, .0), zoom=(.97, .94)), mourner((.02, .74), 77, [(0, "stand-calm"), (2.8, "interact")], look=(1.2, .48, 1.4)), snd=[("cloth", 1.2, 1.4, .5), ("dread", 0, None, .4)], things=[cloth_(sway=1.5)], focus="her", lv=dict(l1=.8, l3=.7))
sh(8, S(788.42) - .5, "hall", "mirror", Cam(push=.10, start=(.04, .02, .0), aim=(-.10, 0), zoom=(.90, .86), hand=.4), [mourner((.06, .78), 76, [(0, "stand-calm"), (1.5, "walk-backwards", (-.22, .86))], look=(1.25, .50, 1.4)), mir(mourner, .06, .78, 76, [(0, "stand-calm"), (1.5, "walk-backwards", (2.72, .86))], look=[(0, (1.25, .50, 1.4))])], snd=[("silence", .1, .7, .8), ("cloth", .9, 1.0, .9), ("low_hit", 1.5, None, .7), ("breath", 1.9, 2.0, .6)], things=[cloth_(fall=.9)], focus="her", lv=dict(l1=.8, l2=lambda t: 1.0 if t < 1.4 else .45, l3=.6))
OUT = 1.1
sh(8, S(792.6) - .2, "hall", "hall", Cam(push=-.35, start=(0, 0, .75), hand=.5), mourner((.0, -1.55), 0, [(0, "stand-calm"), (1.0, "look-over-shoulder")], look=[(0, (.0, -3.7, 1.4)), (.9, (.1, 1.6, 1.6))]), snd=[("switch", OUT, None, .8), ("switch", OUT + 1.3, None, .9), ("switch", OUT + 2.9, None, 1.0), ("heartbeat", .6, 4.6, .7), ("silence", OUT + 3.2, 2.2, .9), ("low_hit", OUT + 2.95, None, .6)],
   things=[Thing("k01_cloth", at=(1.0, .42, .30), rz=-90, s_=(1.25, 4.0, .12), id="cloth")], focus="her", lv=dict(l1=lambda t: 1.0 if t < OUT else 0, l2=lambda t: 1.0 if t < OUT + 1.3 else 0, l3=lambda t: flicker(1.0, .2)(t) if t < OUT + 2.9 else 0, candle=lambda t: fire(1.1)(t) if t < OUT + 1.35 else 0, moon=lambda t: 1.0 if t < OUT + 2.9 else 1.6))

# ================================================================== 9  الشكل البشري
T9 = S(885.0) - .9; white = veil((232, 237, 240), .62, .50)
PALE = {"coat": (3.2, 2.4, 2.0), "placket": (3.2, 2.4, 2.0), "belt": (3.2, 2.4, 2.0), "coat hem": (3.2, 2.4, 2.0), "scarf": (.62, .74, .92), "scarf hem": (.62, .74, .92)}; SUIT = {"suit": (1.9, 1.9, 1.95), "tie": (6, 4, 4), "hair": (.10, .09, .08)}
ladyC = lambda i, at, face, do, **k: Actor("woman_scarf2", at=at, face=face, do=do, id=f"w{i}", phase=0.0, tint=PALE, **k)   # noqa: E731
manC = lambda i, at, face, do, **k: Actor("man_suit2", at=at, face=face, do=do, id=f"m{i}", phase=0.0, tint=SUIT, **k)   # noqa: E731
only = who("woman_scarf3", id="girl", tint={"coat": (1.9, 1.6, 1.4), "placket": (1.9, 1.6, 1.4), "belt": (1.6, 1.3, 1.2), "coat hem": (1.9, 1.6, 1.4), "scarf": (9, 1.2, 1.1), "scarf hem": (9, 1.2, 1.1)}, scale=.95)
row = lambda pts, face, do, **k: [(ladyC if i % 2 else manC)(i, p, face, do, **k) for i, p in enumerate(pts)]   # noqa: E731
sh(9, T9, "tab", "flat", Cam(push=.05, zoom=(1.0, .72), aim=(.0, .085), look=(.0, -.05), hand=.2), snd=[("paper", .3, .8, .4)], lv=dict(lamp=1.5, cold=3.2), pics=[Pic(same_faces(), at=(0, .02, .004), size=(.62, .48), rz=0, tilt=(-90, 0))], focus=.82, aperture=.4, over=[white], join="dip.5", expose=1.2)
sh(9, S(888.2) - .3, "cafe", "wide", Cam(push=.45, truck=.12), row(((-1.81, .69), (-1.11, .05), (-1.27, 1.40), (-.54, .88), (-.55, 2.15), (.10, 1.50)), 60, "stand-calm", look=(2.6, 3.0, 1.6)) + [only((1.65, -.35), -112, [(0, "walk-female", (-.55, -1.2))], look=(-1.6, -1.2, 1.4), rate=.55)], snd=[("steps", .2, 3.6, .4), ("hum", 0, None, .4)], focus="girl", over=[white], expose=1.6)
sh(9, S(892.8) - .1, "tab", "flat", Cam(push=.03, zoom=(.42, .40), aim=(-.02, .0), truck=.05, hand=.15), snd=[("camera", .25 + .42 * i, None, .30) for i in range(7)], lv=dict(lamp=1.5, cold=3.2), pics=[Pic(lambda t: same_faces(name=False, filled=.105)(t), at=(0, .02, .004), size=(.62, .48), tilt=(-90, 0))], focus=.82, aperture=.4, over=[white], expose=1.2)
sh(9, S(896.2) - .1, "lane", "lane", Cam(push=.4, hand=.15), [(ladyC if i % 2 else manC)(i, p, 0, [(0, "walk-formal", (p[0], p[1] - 3.0))]) for i, p in enumerate(((-.62, -1.3), (.62, -1.3), (-.60, .1), (.60, .1), (-.58, 1.5), (.58, 1.5), (-.56, 2.9), (.56, 2.9)))], snd=[("steps", .1, 3.0, .7)], focus="m0", over=[white])
sh(9, S(899.6) - .2, "salD", "table", Cam(push=.30, truck=-.06), [only((-.62, 1.98), 0, [(0, "sit-calm")], look=[(0, (-1.9, 1.9, 1.2)), (2.2, (.2, 1.9, 1.2)), (3.6, (-.5, .9, .5))]), who("man_thobe3", id="dad")((-1.72, 1.98), 25, [(0, "sitting-talking")], look=(-.7, 2.0, 1.1)), who("woman_abaya3", id="mum")((.35, 1.98), -25, [(0, "sit-calm")], look=(-.6, 2.0, 1.1))], snd=[("paper", .4, .9, .4)], focus="girl", over=[veil((232, 237, 240), .40, .55)])
SEAT_L, SEAT_R = (.10, 1.55), (1.40, 1.55)
sh(9, S(904.7) - .1, "cafe", "table", Cam(push=.28), [only(SEAT_L, 90, "sit-calm", look=(.7, 1.5, .75))] + [manC(1, (1.30, 2.25), 75, "stand-calm"), ladyC(2, (2.0, 1.75), 75, "stand-calm"), manC(3, (2.55, 1.05), 75, "stand-calm"), ladyC(4, (2.65, 2.35), 75, "stand-calm")], snd=[("steps", .3, 1.4, .2)], expose=1.5, things=[Thing("dining_chair", at=(.08, 1.55, 0), rz=90), Thing("dining_chair", at=(1.42, 1.55, 0), rz=-90), Thing("paper_cup", at=(.62, 1.45, .755))], focus="girl", over=[white])
sh(9, S(907.75) - .15, "doc", "wide", Cam(push=.35, truck=.05), expose=.62, act=[only((.18, -.45), 165, "sit-calm", look=(.9, 1.2, 1.2)), who("man_shirt3", id="doc")((1.35, 1.10), -35, [(0, "stand-calm"), (1.4, "idle-talking")], look=(.2, -.4, 1.1))], snd=[("paper", .5, .9, .4), ("beep", 2.4, None, .35)], things=[Thing("wood_chair", at=(.18, -.47, 0), rz=165)], focus="girl", over=[white])
sh(9, S(912.25) - .2, "tab", "flat", Cam(push=.05, zoom=(.36, .30), aim=(-.052, .034), hand=.4), snd=[("power_up", .1, 1.9, .4), ("hum", 0, None, .6), ("camera", 2.1, None, .8)], lv=dict(lamp=lambda t: 1.5 + 1.0 * ease(t / 2.0), cold=3.2), pics=[Pic(steps((0, same_faces()), (2.15, same_faces(blank=False))), at=(0, .02, .004), size=(.62, .48), tilt=(-90, 0))], focus=.82, aperture=.4, expose=lambda t: 1.4 + 5.0 * (math.exp(-(t - 2.15) * 5) if t > 2.15 else 0), over=[white])
sh(9, S(915.75) - .2, "doc", "chair", Cam(push=.40, start=(0, 0, -.05), hand=.5), [ladyC(1, (-.35, -.62), 60, [(0, "sit-calm")], look=[(0, (.6, .2, .3)), (3.3, (1.2, .9, 1.3))])], snd=[("glitch", 1.6, .4, .3), ("silence", 3.4, 1.4, .7), ("low_hit", 3.6, None, .6), ("beep", .2, None, .3)], things=[Thing("wood_chair", at=(-.35, -.64, 0), rz=60), Thing("k03_cloth", at=(.42, .52, .764), rz=25, s_=1.15, tint={"cloth": (.62, .05, .05)})], lv=dict(lamp=failing(1.2, 5), box=failing(1.0, 6), day=.55, sky=.6), focus="w1", over=[white])

# ================================================================== 10  ٣ أبيات
T10 = S(923.25) - .9; s1, s2 = who("woman_abaya", id="s1", tint={"abaya": (9, 5, 7), "abaya hem": (9, 5, 7), "scarf": (14, 7, 6), "scarf hem": (14, 7, 6)}), who("woman_abaya2", id="s2", tint={"abaya": (1.6, 1.4, 1.2), "scarf": (2.4, 2.0, 1.2), "scarf hem": (2.4, 2.0, 1.2)})
teller = who("woman_abaya3", id="teller", tint={"scarf": (.10, .08, .10), "scarf hem": (.10, .08, .10), "abaya": (.35, .30, .35), "abaya hem": (.35, .30, .35)}); HER = (.14, -.30)
prop(10, T10, flat("photo", .0, .02, .004, -5, verses(), s_=1.55), zoom=(.54, .47), lamp=fire(1.15), cold=.15, more=[Thing("cup", at=(-.155, .10, .0)), Thing("cup", at=(.165, -.085, .0))], snd=[("glass", .4, None, .35), ("fire", 0, None, .3)], join="dip.5")
sh(10, S(930.72) - .92, "mor", "door", Cam(push=.35, truck=.06), [s1((1.95, -.92), -110, [(0, "walk-female", (1.05, -.22))], look=(-.3, -.2, 1.0), rate=.62), s2((2.60, -.98), -90, [(0, "walk-female", (1.35, -1.12))], look=(-.3, -.2, 1.1), rate=.62)], snd=[("cloth", .1, 1.2, .5), ("steps", .2, 1.9, .35)], focus="s1")
sh(10, S(934.2) - .2, "mor", "sofa", Cam(push=.28, truck=.05), [s1((-1.28, 1.36), 12, "sitting-talking", look=(-.2, -.4, 1.0)), s2((-.58, 1.40), -8, "sit-calm", look=(-1.2, 1.3, 1.1))], snd=[("glass", 1.3, None, .3)], focus="s1")
sh(10, S(937.0) - .15, "mor", "tea", Cam(push=.08, truck=-.03, start=(.03, .04, .0), zoom=(.93, .90)), [teller(HER, 208, "sit-ground-idle", look=(-.5, .2, .4)), s1((-1.28, 1.36), 20, "sit-calm", look=(.0, -.6, .8)), s2((-.58, 1.40), 6, [(0, "sit-calm")], look=(.0, -.6, .8))], snd=[("dread", 0, None, .35), ("wind", .8, None, .35)], focus=lambda t: 1.2 + 1.6 * ease((t - .2) / .9), lv=dict(lamp=lambda t: 4.2 * flicker(1.0, .30, 5)(t)))
sh(10, S(939.25) + .15, "mor", "west", Cam(push=.35, start=(.0, 0, .1), hand=.4), snd=[("wind", 0, None, .5), ("glass", 1.0, None, .5), ("switch", 2.5, None, .3), ("low_hit", 2.6, None, .55)], lv=dict(lamp=lambda t: 4.2 * flicker(1.0, .45, 7)(t) if t < 2.5 else .0, sky=lambda t: (.045, .06, .12) if t < 2.5 else (.10, .14, .26)), focus=3.4, over=[word("لا تصدقوا العرافين", .9, 3.7, .5, .84, 62, "title", (244, 226, 190))])
END = S(939.25) + 4.0
sh(0, END, "tab", "low", Cam(push=.10, truck=.05), snd=[("low_hit", .2, None, .5)], lv=dict(lamp=.30, cold=.7), things=[Thing("photo", id=f"c{i}", at=(SP[i][0] * 1.25, SP[i][1] * 1.2, .003 + .0006 * i), rz=SP[i][2] - 22, tilt=(-90, 0), s_=.9, pics={"face": card(i + 1)}) for i in range(10)], focus=.74, aperture=1.8, join="dip.8")

FILM = dict(id="k01", audio="data/film3d/films/k01/voice.wav", clean="data/film3d/voice/films10.wav", cut=CUT, duration=END + 13.8, shots=shots, over=[
    title("عشر حكايات قصيرة", "عشر قصص مرعبة في خمس دقائق", TI + .35, D0 - .4), note("مشاهد من تصميمنا مستوحاة من كلام الراوي · رسوم متحركة", D0 + .3, T1 - .5), brand(until=END - .2), end(END + 1.0, "أي حكاية أخافتكم أكثر؟")])
