"""k02 « اعتراف مخترق » (recording r2, horror_darkweb). Times S(x) = seconds of the recording."""
import os

from pictures import *
from script import *
from texts import *
from voice import Cut

CUT = Cut([(416.1, 423.7), .5, (754.4, 768.6), 4.6, (158.2, 226.6)], lead=1.6)
S = CUT.at
HERO, TEEN = os.environ.get("HERO", "man_hoodie"), os.environ.get("TEEN", "man_shirt")

BLUE, GREEN, RED = (120, 190, 255), (120, 255, 170), (255, 74, 58)
log = terminal("log", col=GREEN, seed=2); cip = terminal("cipher", col=BLUE, seed=5, rate=3); logr = terminal("log", col=BLUE, seed=9, rate=7)
q1 = message("هل تستمتع بالتجول\nفي هذه الشبكة؟", t0=.25, rate=15, fs=88)
q2 = message("هذا ما احتجناه منك", t0=S(757) - S(754.4) - .3, rate=16, fs=92, under=log)

T1, T2 = S(416.1), S(754.4)
FR = S(759.6)                                                    # the machine freezes
TI = S(768.6) + .3                                               # title
D0 = S(158.2)

LV = {"screen": flicker(1.0, .12), "lamp": 0.0, "moon": 1.0, "street": .9}
desk = dict(focus="hero", aperture=.8, fog=.35)


def dark(t0):                                                    # all screens die, only the moon stays
    return lambda t: 1.0 if t < t0 else (.25 + .75 * (noise(t, 3, 14) > 0)) if t < t0 + .9 else 0.02


shots = [
    Shot(0.0, "hacker_room", "wide", cam=Cam(push=.35, hand=.2), levels=LV, sound=[("hum", 0, None, .7), ("typing", .1, 2.6, .6), ("rain", 0, None, .35)], fog=.45, aperture=.5, focus="hero",
         actors=[Actor(HERO, at=(-.02, 1.33), lift=.03, face=180, do="sit-desk-type", id="hero")], pics=[Pic(log, "left", emit=5), Pic(cip, "mid", emit=5), Pic(logr, "right", emit=5)], things=[Thing("office_chair", at=(-.02, 1.35, 0), rz=180)]),
    Shot(S(418.6), "hacker_room", "screens", cam=Cam(push=.30), levels=LV, sound=[("hum", 0, None, .7), ("rain", 0, None, .35), ("beep", .2, None, .8), ("low_hit", .25, None, .6)], aperture=.7, focus=1.2, pics=[Pic(cip, "left", emit=4), Pic(q1, "mid", emit=6), Pic(logr, "right", emit=4)]),
    Shot(T2 - .4, "hacker_room", "desk", cam=Cam(push=.22, truck=-.06), sound=[("hum", 0, None, .7), ("rain", 0, None, .35), ("tension", 0, None, .6), ("typing", .1, 1.2, .5), ("beep", S(757) - T2 + .1, None, .9), ("heartbeat", 1.6, 4.0, .5)], levels={**LV, "screen": lambda t: flicker(1, .15)(t) * (1.0 if t < S(757) - T2 else 1.25)}, **desk,
         actors=[Actor(HERO, at=(-.02, 1.33), lift=.03, face=180, do="sit-desk-type", id="hero", look=[(0, (0, 2.1, 1.15))])], pics=[Pic(log, "left", emit=5), Pic(q2, "mid", emit=6), Pic(logr, "right", emit=5)]),
    Shot(FR - .5, "hacker_room", "screens", cam=Cam(push=.12, hand=1.2), sound=[("tension", 0, 2.2, .6), ("glitch", .4, 1.0, .8), ("glitch", 1.7, .5, .6), ("power_down", 2.1, 1.6, .9)], levels={**LV, "screen": dark(2.4)}, aperture=.7, focus=1.2,
         pics=[Pic(frozen(log, .5, hold=1.7), "left", emit=4), Pic(frozen(message("هذا ما احتجناه منك", t0=-9, fs=92), .8, hold=1.7), "mid", emit=6), Pic(frozen(logr, .3, hold=1.8), "right", emit=4)]),
    Shot(FR + 2.6, "hacker_room", "wide", cam=Cam(push=.5, start=(0, 0, .5), hand=.5), sound=[("rain", 0, None, .35), ("breath", .8, 4.0, .5), ("reverse", S(768.6) - FR - 4.4, 1.8, .7)], levels={"screen": .03, "lamp": failing(.5), "moon": 1.2, "street": 1}, fog=.5, aperture=.5, focus="hero",
         actors=[Actor(HERO, at=(-.02, 1.33), lift=.03, face=180, do=[(0, "sit-calm")], id="hero", look=[(0, (0, 2.1, 1.1)), (1.0, "camera")])], pics=[Pic(lambda t: ("blk", lambda: Image.new("RGB", (8, 8), (2, 2, 3))), n) for n in ("left", "mid", "right")]),
    Shot(TI, "server_hall", "aisle", cam=Cam(push=1.0), levels={"tube": .22, "tubeb": .15, "led1": .30, "led2": flicker(.30, .5, 5)}, fog=.5, aperture=2.2, focus=1.0, join="dip.5", expose=.8, sound=[("servers", 0, None, .5), ("low_hit", .3, None, .7)]),
    Shot(D0 - .4, "table_top", "low", sound=[("room", 0, None, .7), ("paper", .5, 1.0, .5), ("tick", .3, 6.0, .5)], cam=Cam(push=.10, truck=.08), levels={"lamp": flicker(1, .08), "cold": .7}, aperture=1.4, focus=.72, join="dip.5", things=[Thing("letter", at=(.03, .04, .002), tilt=(-90, 0), rz=14, pics={"face": struck(t0=1.2, step=.42)}), Thing("letter", at=(-.09, .10, .0008), tilt=(-90, 0), rz=-16, pics={"face": struck(t0=-9, seed=8)})]),
    Shot(S(163.0) - .2, "teen_room", "desk", sound=[("room", 0, None, .6), ("birds", .2, 5.0, .6), ("typing", .3, 4.0, .5)], cam=Cam(push=.35, truck=.10), levels={"crt": flicker(.9, .1)}, aperture=.7, fog=.5, focus="teen", actors=[Actor(TEEN, at=(.12, 1.17), face=180, do="sit-desk-type", id="teen")], things=[Thing("wood_chair", at=(.12, 1.19, 0), rz=180)], pics=[Pic(editor98(), "crt", emit=2.2)]),
    Shot(S(168.0) - .2, "teen_room", "crt", sound=[("room", 0, None, .6), ("hum", 0, None, .5), ("typing", .1, 4.5, .5)], cam=Cam(push=.25), levels={"crt": flicker(.9, .1)}, aperture=1.0, focus=1.25, pics=[Pic(editor98(rate=4), "crt", emit=2.6)]),
    Shot(S(173.0) - .2, "table_top", "top", sound=[("room", 0, None, .6), ("paper", .2, 1.0, .5)], cam=Cam(rise=-.05, truck=.05), levels={"lamp": 1.1, "cold": .5}, aperture=.8, focus=.7, things=[Thing("letter", at=(.02, 0, .002), tilt=(-90, 0), rz=-6, pics={"face": sums(2.0)}), Thing("phone", at=(-.24, .06, .006), tilt=(-90, 0), rz=24)]),
    Shot(S(179.0) - .2, "teen_room", "desk", sound=[("room", 0, None, .6), ("birds", .2, 4.0, .5), ("typing", .3, 3.0, .5)], cam=Cam(start=(.35, .05, .55), push=.2, truck=-.12), levels={"crt": flicker(.9, .1)}, aperture=1.1, fog=.5, focus="teen", actors=[Actor(TEEN, at=(.12, 1.17), face=180, do="sit-desk-type", id="teen", look=[(1.2, (.3, 1.7, 1.1))])], things=[Thing("wood_chair", at=(.12, 1.19, 0), rz=180)], pics=[Pic(editor98(rate=5, seed=8), "crt", emit=2.2)]),
    Shot(S(184.0) - .2, "teen_room", "door", sound=[("room", 0, None, .6), ("door", .0, 1.2, .5), ("steps_wood", .5, 4.0, .6)], cam=Cam(push=.3, truck=-.1), levels={"crt": .8, "hall": 1.2}, aperture=.6, fog=.5, focus="teen", actors=[Actor(TEEN, at=(-.9, -3.4), face=180, do=[(.0, "walk-relaxed", (-.85, -1.2)), (3.2, "walk-relaxed", (.1, .3))], id="teen")], things=[Thing("door", at=(-1.34, -2.36, 0), rz=keys((0, 0), (1.1, 96)))]),
    Shot(S(189.0) - .2, "teen_room", "crt", sound=[("room", 0, None, .6), ("hum", 0, None, .5), ("beep", .2, None, .8)], cam=Cam(push=.35), levels={"crt": flicker(1.0, .1)}, aperture=1.0, focus=1.2, pics=[Pic(window98("مرحبا،\nنحن مجموعة نريد\nأن تنضم إلينا.", "رسالة جديدة", t0=.2, rate=20), "crt", emit=2.6)]),
    Shot(S(195.0) - .2, "server_hall", "low", sound=[("servers", 0, None, .7), ("tension", 0, None, .4)], cam=Cam(push=.6), levels={"tube": .8, "tubeb": .7, "led1": 1, "led2": flicker(1, .5, 5)}, fog=.45, aperture=.5, focus="a", actors=[Actor(HERO, at=(-.35, 2.6), face=0, do="idle-foldarms", id="a"), Actor(TEEN, at=(.40, 3.3), face=-8, do="idle-subtle", id="b"), Actor("man_shirt", at=(-.62, 4.3), face=6, do="idle-a", id="c"), Actor(HERO, at=(.12, 4.9), face=0, do="idle-subtle", id="d"), Actor("man_shirt", at=(.72, 5.6), face=-6, do="idle-foldarms", id="e")]),
    Shot(S(203.0) - .2, "table_top", "flat", sound=[("servers", 0, None, .5), ("tension", 0, None, .4), *[("beep", .2 + .56 * i, None, .22) for i in range(8)]], cam=Cam(rise=.0, push=.10), levels={"lamp": .5, "cold": .8}, aperture=.5, focus=.82, pics=[Pic(world(points=[(-122.4, 37.8, None), (-73.9, 40.7, None), (-7, 33.6, None), (2.3, 48.8, None), (37.6, 55.7, None), (77.2, 28.6, None), (139.7, 35.7, None), (-46.6, -23.5, None), (151.2, -33.9, None)], links=[(0, 1), (1, 2), (2, 3), (3, 4), (4, 5), (5, 6), (1, 7), (6, 8), (0, 6)], t0=.2, step=.28, span=320), at=(0, .02, .004), size=(1.02, .574), tilt=(-90, 0), emit=2.0)]),
    Shot(S(208.0) - .2, "server_hall", "aisle", sound=[("servers", 0, None, .7), ("steps", .2, 5.6, .7)], cam=Cam(push=.4), levels={"tube": 1, "tubeb": 1, "led1": 1, "led2": flicker(1, .5, 5)}, fog=.4, aperture=.5, focus="a", actors=[Actor(HERO, at=(-.3, 5.2), face=0, do=[(0, "walk", (-.25, -1.5))], id="a"), Actor("man_shirt", at=(.42, 6.0), face=0, do=[(0, "walk-relaxed", (.4, -1.0))], id="b")]),
    Shot(S(214.0) - .2, "table_top", "low", sound=[("room", 0, None, .6), ("paper", .2, 1.0, .5), ("tick", .3, 6.0, .4)], cam=Cam(push=.12, truck=-.06), levels={"lamp": 1.1, "cold": .6}, aperture=1.4, focus=.70, things=[Thing("letter", at=(.02, .05, .002), tilt=(-90, 0), rz=10, pics={"face": sums(1.3, seed=11)})]),
    Shot(S(221.0) - .2, "hacker_room", "desk", sound=[("hum", 0, None, .7), ("rain", 0, None, .35), ("typing", .1, 5.0, .6)], cam=Cam(push=.2, truck=.06), levels=LV, **desk, actors=[Actor(HERO, at=(-.02, 1.33), lift=.03, face=180, do="sit-desk-type", id="hero")], pics=[Pic(log, "left", emit=5), Pic(cip, "mid", emit=5), Pic(logr, "right", emit=5)]),
]

FILM = dict(id="k02", audio="data/film3d/films/k02/voice.wav", clean="data/film3d/voice/darkweb.wav", cut=CUT, duration=CUT.duration + 1.6, shots=shots, over=[
    title("اعتراف مخترق", "قصة يرويها صاحبها", TI + .3, D0 - .5), note("إعادة تمثيل بالرسوم المتحركة · غُيّرت الأسماء والأوقات", D0 + .4, S(163) - .3),
    label("التسعينيات", "غرفة مراهق مولع بالحواسيب", S(163.0) + .4, S(168) - .4), brand(until=1e9)])
