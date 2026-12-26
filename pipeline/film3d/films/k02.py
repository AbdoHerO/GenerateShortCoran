"""k02 « اعتراف مخترق » (recording r2, horror_darkweb). Times S(x) = seconds of the recording."""
import os

from pictures import *
from script import *
from texts import *
from voice import Cut
from PIL import ImageFilter

# left out: how a jammer is made, a drug scene, a sentence on a dealer, claims about the control of a state, a threat with gore, the channel's greeting and end
CUT = Cut([(415.84, 423.7), .5, (754.4, 768.66), 4.12, (157.78, 392.12), -.12, (401.75, 623.5), .7, (637.9, 861.9), .5, (867.7, 1085.98), .02, (1095.4, 1106.36), -.06, (1112.5, 1148.1), .1, (1153.8, 1179.4)], lead=1.34)      # cut in the breaths (hear.py); a negative number lets two breaths overlap
H, S = CUT.at, (lambda x: CUT.at(x, -1))                         # H: in the hook (the sentences used twice), S: in the story
HERO, TEEN = os.environ.get("HERO", "man_hoodie"), os.environ.get("TEEN", "man_teen")

BLUE, GREEN, RED = (120, 190, 255), (120, 255, 170), (255, 74, 58)
log = terminal("log", col=GREEN, seed=2); cip = terminal("cipher", col=BLUE, seed=5, rate=3); logr = terminal("log", col=BLUE, seed=9, rate=7)
q1 = message("هل تستمتع بالتجول\nفي هذه الشبكة؟", t0=.25, rate=15, fs=88)
q2 = message("هذا ما احتجناه منك", t0=H(757) - H(754.4) - .3, rate=16, fs=92, under=log)

T1, T2 = H(416.1), H(754.4)
FR = H(759.6)                                                    # the machine freezes
TI = H(768.6) + .3                                               # title
D0 = S(158.2)

LV = {"screen": flicker(1.0, .12), "lamp": 0.0, "moon": 1.0, "street": .9}
desk = dict(focus="hero", aperture=.8, fog=.35)


def dark(t0):                                                    # all screens die, only the moon stays
    return lambda t: 1.0 if t < t0 else (.25 + .75 * (noise(t, 3, 14) > 0)) if t < t0 + .9 else 0.02


AMB, TOM, MAN = "man_shirt", "man_jacket", "man_shirt5"
OFF = lambda t: ("blk", lambda: Image.new("RGB", (8, 8), (2, 2, 3)))   # noqa: E731
CODE = "7F-3A-9C-04\nK2-E8-51-BD\n0A-6F-D7-1C"
CARDS = lambda k: (lambda t: (f"card{k}", lambda: card(k)))   # noqa: E731


def photo_back(seed=3):
    """The back of a photograph: the picture itself is never shown, only that somebody marked it with a red pencil."""
    def mk():
        r = np.random.default_rng(seed); W, H = 900, 640; im = paper(W, H, (222, 214, 198), seed, .12).copy(); f = font("text", 34); w = Image.new("L", (1400, 1400), 0); q = ImageDraw.Draw(w)
        [q.text((x + (y // 90 % 2) * 120, y), "PHOTO PAPER", font=f, fill=80) for y in range(0, 1400, 90) for x in range(-100, 1400, 280)]; im.paste((160, 150, 136), (0, 0), w.rotate(28).crop((250, 380, 250 + W, 380 + H)))
        ink = Image.new("L", (W, H), 0); q = ImageDraw.Draw(ink); a = np.arange(0, 128) / 20
        for k in range(3):
            q.line([tuple(v) for v in np.stack([450 + (210 + 9 * k) * np.cos(a + k) + r.uniform(-3, 3, 128), 320 + (150 + 8 * k) * np.sin(a + k) + r.uniform(-3, 3, 128)], 1)], fill=220, width=7)
        q.line([(330, 220), (572, 425)], fill=230, width=9); q.line([(565, 214), (336, 430)], fill=230, width=9); im.paste((150, 28, 24), (0, 0), ink.filter(ImageFilter.GaussianBlur(1.2))); return im
    return lambda t: (f"photoback{seed}", mk)


def enve(kind="back", col=(214, 200, 170), seed=3):
    """An envelope: its back with the flap, or its front with a stamp and an address nobody can read."""
    def mk():
        W, H = 900, 600; im = paper(W, H, col, seed, .25).copy(); d = ImageDraw.Draw(im); ln = tuple(int(v * .55) for v in col); li = tuple(min(255, int(v * 1.08)) for v in col)
        if kind == "back":
            [d.line(q, fill=ln, width=7) for q in (((0, H), (W * .42, H * .45)), ((W, H), (W * .58, H * .45)), ((0, 4), (W / 2, H * .60)), ((W, 4), (W / 2, H * .60)))]; [d.line(q, fill=li, width=3) for q in (((0, 12), (W / 2, H * .615)), ((W, 12), (W / 2, H * .615)))]
        else:
            r = np.random.default_rng(seed); d.rectangle((W - 190, 45, W - 50, 215), fill=((150, 60, 52), (56, 92, 130))[seed % 2], outline=(240, 236, 224), width=8); [d.arc((W - 330 + 14 * k, 70 + 6 * k, W - 170 + 14 * k, 210 + 6 * k), 0, 360, fill=(70, 66, 80), width=4) for k in range(2)]
            [d.rounded_rectangle((300, 330 + 62 * k, 300 + int(r.uniform(180, 380)), 348 + 62 * k), 8, fill=(58, 60, 84)) for k in range(3)]
        return im
    return lambda t: (f"env{kind}{col}{seed}", mk)


def card(k):
    """An identity card without a name: a grey head and bars."""
    c = ((150, 178, 190), (188, 170, 140), (160, 184, 150))[k]; im = Image.new("RGB", (600, 420), c); d = ImageDraw.Draw(im); d.rectangle((0, 0, 600, 70), fill=tuple(int(v * .45) for v in c)); d.rectangle((40, 110, 220, 340), fill=(214, 212, 204)); d.ellipse((90, 150, 170, 240), fill=(96, 98, 104)); d.pieslice((60, 240, 200, 420), 180, 360, fill=(96, 98, 104)); d.rectangle((40, 340, 220, 420), fill=c)
    for i, w in enumerate((290, 220, 260, 150)):
        d.rectangle((260, 120 + 56 * i, 260 + w, 142 + 56 * i), fill=(60, 64, 70))
    return im


def chat(*lines, who="إيمبولز", rate=20, col=(150, 230, 190)):
    """A chat on a black screen: (seconds, « me » | « him », words)."""
    def f(t):
        n = [(a, w, x[:max(0, int((t - a) * rate))]) for a, w, x in lines if t >= a]

        def mk():
            im = Image.new("RGB", (1024, 640), (5, 9, 11)); d = ImageDraw.Draw(im); d.rectangle((0, 0, 1024, 64), fill=(16, 30, 34)); put(d, (990, 12), who, font("key", 34), (190, 214, 214), "ra"); y = 110
            for a, w, x in n[-4:]:
                fo = font("key", 46); c = col if w == "him" else (150, 196, 240); L = d.textlength(x, font=fo, direction="rtl", language="ar") if x else 0; r = w == "him"; x0 = 984 - L - 44 if r else 40; d.rounded_rectangle((x0, y, x0 + L + 44, y + 92), 18, fill=(14, 34, 32) if r else (14, 26, 40)); put(d, (x0 + L + 22, y + 14), x, fo, c, "ra"); y += 118
            return im
        return (f"chat{[(a, x) for a, _, x in n]}", mk)
    return f


# ---- the places with their usual light and sound
NIGHT = [("hum", 0, None, .7), ("rain", 0, None, .3)]
CHAIR = lambda x=-.02, y=1.35, a=180: Thing("office_chair", at=(x, y, 0), rz=a)   # noqa: E731


def pc(x, view="desk", mid=cip, left=log, right=logr, do="sit-desk-type", snd=(), look=None, cam=None, lv=None, hero=True, more=(), things=(), **k):
    k = {**(dict(focus=2.5, aperture=.7) if view == "screens" else dict(focus=1.24, aperture=.6) if view == "mid" else dict(focus=.95, aperture=.8) if view == "hands" else dict(focus="hero", aperture=.8, fog=.35, expose=1.4 if view == "wide" else 1.0)), **k}
    cam = cam or Cam(push=.22)
    if view == "front":                                           # he looks into the picture, not out of it; the screens are near his face
        cam.aim, lv = (.24, .0), {"screen": flicker(.52, .12), **(lv or {})}
    return Shot(S(x) - .2, "hacker_room", view, cam=cam, levels={**LV, **(lv or {})}, sound=NIGHT + list(snd), pics=[Pic(left or OFF, "left", emit=5), Pic(mid or OFF, "mid", emit=6), Pic(right or OFF, "right", emit=5)],
                actors=([Actor(HERO, at=(-.02, 1.33), lift=.03, face=180, do=do, id="hero", look=look)] if hero and view not in ("screens", "mid") else []) + list(more), things=([CHAIR()] if view not in ("screens", "mid") else []) + list(things), **k)


def amb(x, view="desk", pic=None, do="sit-desk-type", snd=(), look=None, cam=None, people=None, things=(), lv=None, **k):
    """The room of his friend: the old room of the 1990s at night, lit by the screen."""
    k = {**(dict(focus="amb", aperture=.9, fog=.45) if view != "crt" else dict(focus=1.25, aperture=1.0)), **k}; sit = view in ("desk", "face") and people is None
    return Shot(S(x) - .2, "teen_room", view, cam=cam or Cam(push=.25), levels={"crt": flicker(.85 if view == "face" else 2.3, .12), "sun": 0, "sky": (.34, .50, .95), "hall": .10, **(lv or {})}, sound=[("hum", 0, None, .6), ("insects", 0, None, .3)] + list(snd), pics=[Pic(pic or terminal("cipher", col=BLUE, seed=21, size=(800, 640)), "crt", emit=3.0)],
                actors=[Actor(AMB, at=(.12, 1.17), face=180, do=do, id="amb", look=look)] if sit else list(people or ()), things=([Thing("wood_chair", at=(.12, 1.19, 0), rz=180)] if view in ("desk", "face") else []) + list(things), **k)


def tab(x, view="low", things=(), pics=(), snd=(), cam=None, lamp=1.0, cold=.6, **k):
    return Shot(S(x) - .2, "table_top", view, cam=cam or Cam(push=.10, truck=.06), levels={"lamp": lamp, "cold": cold}, sound=[("room", 0, None, .6)] + list(snd), things=list(things), pics=list(pics), **{**dict(aperture=1.3 if view == "low" else .8, focus=.72 if view != "flat" else .82), **k})


def ph(x, pic, snd=(), lamp=.45, emit=3.0, **k):
    """A phone on the table, from above and near: what it says can be read."""
    a = -7 if int(x) % 2 else 6; return tab(x, "top", things=[flat("phone", .0, .02, .006, a, pic, emit={"face": emit})], lamp=lamp, snd=snd, **{**dict(cam=Cam(zoom=(.50, .42), aim=(0, .02), hand=.4), aperture=.9), **k})


def on_map(x, pic, snd=(), cam=None, **k):
    return Shot(S(x) - .2, "table_top", "flat", cam=cam or Cam(push=.10), levels={"lamp": .5, "cold": .8}, sound=[("tension", 0, None, .35)] + list(snd), aperture=.5, focus=.82, pics=[Pic(pic, at=(0, .02, .004), size=(1.02, .574), tilt=(-90, 0), emit=2.0)], **k)


SF, VAN, FLO = (-122.4, 37.8, "سان فرانسيسكو"), (-123.1, 49.3, "فانكوفر"), (-80.2, 25.8, "فلوريدا")
flat = lambda n, x, y, z=.002, rz=0.0, pic=None, part="face", **k: Thing(n, at=(x, y, z), tilt=(-90, 0), rz=rz, pics={part: pic} if pic else {}, **k)   # noqa: E731


def hotel(x, view="desk", a=None, b=None, scr=None, scr2=None, lv=None, snd=(), cam=None, people=None, things=(), books=True, chairs=True, **k):
    """The hotel room: both at the table (a, b = their movements), or `people`."""
    P = list(people) if people is not None else [Actor(HERO, at=(.34, 1.50), face=180, do=a or "sit-desk-type", id="hero"), Actor(AMB, at=(1.14, 1.50), face=180, do=b or "sit-desk-type", id="amb")]
    T = [Thing("wood_chair", at=(.34, 1.52, 0), rz=180), Thing("wood_chair", at=(1.14, 1.52, 0), rz=180)] if chairs else []
    if books:
        T += [Thing("notebook", at=(.34, 2.02, .76), rz=0, pics={"face": scr or terminal("log", col=GREEN, seed=31)}, emit={"face": 4.0}), Thing("notebook", at=(1.14, 2.02, .76), rz=-4, pics={"face": scr2 or terminal("cipher", col=BLUE, seed=33)}, emit={"face": 4.0})]
    cam, G = cam or Cam(push=.25), .42 if view == "faces" else 1.0
    if view == "faces":                                           # both whole in the frame
        cam.start, cam.zoom = (0, .02, -.20), (1.02, .98)
    return Shot(S(x) - .2, "hotel_room", view, cam=cam, levels={"ceil": .35, "lamp": 1, "table": 1, "neon": flicker(1.0, .35, 2.2), "street": 1, "corridor": .0, **(lv or {})}, sound=[("room", 0, None, .6), ("city", 0, None, .35)] + list(snd), actors=P, things=T + list(things),
                lamps=[dict(kind="POINT", loc=(.34, 1.86, .95), col=(.55, 1.0, .75), energy=2.2 * G, size=.12, group="book"), dict(kind="POINT", loc=(1.14, 1.86, .95), col=(.5, .75, 1.0), energy=2.2 * G, size=.12, group="book")] if books else [], **{**dict(focus=P[0].id if P else 3.0, aperture=.7, fog=.35), **k})


GREY = {"bulbs": .55, "sky": .8, "day": .8}
WARM = {"bulbs": .8, "sky": (1.25, 1.10, .86), "day": (1.5, 1.22, .82), "win": (1.25, 1.02, .76)}
SEAT_L, SEAT_R = (.10, 1.55), (1.40, 1.55)


def cafe(x, view="table", people=(), lv=GREY, snd=(), cam=None, things=(), **k):
    C = [Thing("dining_chair", at=(SEAT_L[0] - .02, 1.55, 0), rz=90), Thing("dining_chair", at=(SEAT_R[0] + .02, 1.55, 0), rz=-90)]; P = list(people)
    return Shot(S(x) - .2, "cafe_window", view, cam=cam or Cam(push=.25), levels=lv, sound=[("room", 0, None, .8), ("city", 0, None, .5)] + list(snd), actors=P, things=C + list(things), **{**dict(focus=P[0].id if P else 3.0, aperture=.7, fog=.15), **k})


CUP = lambda x=.62, y=1.40, n="paper_cup": Thing(n, at=(x, y, .755))   # noqa: E731
sitL = lambda n, id, do="sit-calm", **k: Actor(n, at=SEAT_L, face=90, do=do, id=id, **k)   # noqa: E731
sitR = lambda n, id, do="sit-calm", **k: Actor(n, at=SEAT_R, face=-90, do=do, id=id, **k)   # noqa: E731
ERR = message("لا توجد نتائج", t0=.8, rate=16, fs=78, col=(150, 170, 180), prompt=False)

def BOX(up, turn):
    """The little box stands out of the fist, its red key towards us."""
    import json; M = np.array(json.loads(open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "grips.json")).read())["button"], float); a = np.radians(turn); R = np.eye(4); R[:2, :2] = [[np.cos(a), -np.sin(a)], [np.sin(a), np.cos(a)]]; R[2, 3] = up; return M @ R


FLIGHT = lambda t0: [Actor(HERO, at=(.35, .9), face=0, do=[(t0, "sprint", (.10, -2.9)), (t0 + 1.0, "sprint", (.0, -9.0))], id="hero"), Actor(AMB, at=(1.25, 1.0), face=0, do=[(0, "idle-subtle"), (t0 + .55, "sprint", (.30, -2.7)), (t0 + 1.6, "sprint", (.25, -8.0))], id="amb")]   # noqa: E731

shots = [
    Shot(0.0, "hacker_room", "wide", expose=1.4, cam=Cam(push=.35, hand=.2), levels=LV, sound=[("hum", 0, None, .7), ("typing", .1, 2.6, .6), ("rain", 0, None, .35)], fog=.45, aperture=.5, focus="hero",
         actors=[Actor(HERO, at=(-.02, 1.33), lift=.03, face=180, do="sit-desk-type", id="hero")], pics=[Pic(log, "left", emit=5), Pic(cip, "mid", emit=5), Pic(logr, "right", emit=5)], things=[Thing("office_chair", at=(-.02, 1.35, 0), rz=180)]),
    Shot(H(418.6), "hacker_room", "mid", cam=Cam(push=.30), levels=LV, sound=[("hum", 0, None, .7), ("rain", 0, None, .35), ("beep", .2, None, .8), ("low_hit", .25, None, .6)], aperture=.6, focus=1.24, pics=[Pic(cip, "left", emit=4), Pic(q1, "mid", emit=6), Pic(logr, "right", emit=4)]),
    Shot(T2 - .4, "hacker_room", "desk", cam=Cam(push=.22, truck=-.06), sound=[("hum", 0, None, .7), ("rain", 0, None, .35), ("tension", 0, None, .6), ("typing", .1, 1.2, .5), ("beep", H(757) - T2 + .1, None, .9), ("heartbeat", 1.6, 4.0, .5)], levels={**LV, "screen": lambda t: flicker(1, .15)(t) * (1.0 if t < H(757) - T2 else 1.25)}, **desk,
         actors=[Actor(HERO, at=(-.02, 1.33), lift=.03, face=180, do="sit-desk-type", id="hero", look=[(0, (0, 2.1, 1.15))])], things=[CHAIR()], pics=[Pic(log, "left", emit=5), Pic(q2, "mid", emit=6), Pic(logr, "right", emit=5)]),
    Shot(FR - .5, "hacker_room", "mid", cam=Cam(push=.12, hand=1.2), sound=[("tension", 0, 2.2, .6), ("glitch", .4, 1.0, .8), ("glitch", 1.7, .5, .6), ("power_down", 2.1, 1.6, .9)], levels={**LV, "screen": dark(2.4)}, aperture=.6, focus=1.24,
         pics=[Pic(frozen(log, .5, hold=1.7), "left", emit=4), Pic(frozen(message("هذا ما احتجناه منك", t0=-9, fs=92), .8, hold=1.7), "mid", emit=6), Pic(frozen(logr, .3, hold=1.8), "right", emit=4)]),
    Shot(FR + 2.6, "hacker_room", "wide", expose=2.0, cam=Cam(push=.2, start=(0, 0, .5), hand=.5), sound=[("rain", 0, None, .35), ("breath", .3, 1.4, .5)], levels={"screen": .03, "lamp": failing(.5), "moon": 2.6, "street": 1.9}, fog=.5, aperture=.5, focus="hero",
         actors=[Actor(HERO, at=(-.02, 1.33), lift=.03, face=180, do=[(0, "sit-calm")], id="hero", look=[(0, (0, 2.1, 1.1)), (.6, (.6, 1.6, 1.3))])], things=[CHAIR()], pics=[Pic(lambda t: ("blk", lambda: Image.new("RGB", (8, 8), (2, 2, 3))), n) for n in ("left", "mid", "right")]),
    Shot(H(765.0) - .15, "hotel_room", "door", cam=Cam(push=.4, hand=1.2), levels={"ceil": .5, "lamp": 1, "table": 1, "neon": flicker(1.0, .35, 2.2), "street": 1, "corridor": 1}, sound=[("room", 0, None, .6), ("run", .1, 2.2, .8), ("heartbeat", 0, 3, .5)], aperture=.5, focus="hero", actors=FLIGHT(0)),
    Shot(H(765.0) + 2.15, "corridor_hotel", "long", cam=Cam(push=.35, hand=1.0), levels={"bad": failing(.5), "lamps": lambda t: 1.0 if t < 1.7 else .45 if t < 2.1 else .06}, sound=[("run", .1, 2.6, .9), ("tension", 0, None, .6), ("switch", 1.7, None, .7), ("reverse", 1.4, 1.8, .7)], aperture=.5, fog=.35, focus=6.0,
         actors=[Actor(HERO, at=(-.18, 3.2), face=0, do=[(0, "sprint", (-.1, -9.5))], id="hero"), Actor(AMB, at=(.42, 4.4), face=0, do=[(0, "sprint", (.35, -9.0))], id="amb")]),
    Shot(TI, "server_hall", "aisle", cam=Cam(push=1.0), levels={"tube": .22, "tubeb": .15, "led1": .30, "led2": flicker(.30, .5, 5)}, fog=.5, aperture=2.2, focus=1.0, join="dip.5", expose=.8, sound=[("servers", 0, None, .5), ("low_hit", .3, None, .7)]),
    Shot(D0 - .4, "table_top", "low", sound=[("room", 0, None, .7), ("paper", .5, 1.0, .5), ("tick", .3, 6.0, .5)], cam=Cam(push=.10, truck=.08), levels={"lamp": flicker(1, .08), "cold": .7}, aperture=1.4, focus=.72, join="dip.5", things=[Thing("letter", at=(.03, .04, .002), tilt=(-90, 0), rz=14, pics={"face": struck(t0=1.2, step=.42)}), Thing("letter", at=(-.09, .10, .0008), tilt=(-90, 0), rz=-16, pics={"face": struck(t0=-9, seed=8)})]),
    Shot(S(163.0) - .2, "teen_room", "desk", sound=[("room", 0, None, .6), ("birds", .2, 5.0, .6), ("typing", .3, 4.0, .5)], cam=Cam(push=.35, truck=.10), levels={"crt": flicker(.9, .1)}, aperture=.7, fog=.5, focus="teen", actors=[Actor(TEEN, at=(.12, 1.17), face=180, do="sit-desk-type", id="teen")], things=[Thing("wood_chair", at=(.12, 1.19, 0), rz=180)], pics=[Pic(editor98(), "crt", emit=2.2)]),
    Shot(S(168.0) - .2, "teen_room", "crt", sound=[("room", 0, None, .6), ("hum", 0, None, .5), ("typing", .1, 4.5, .5)], cam=Cam(push=.25), levels={"crt": flicker(.9, .1)}, aperture=1.0, focus=1.25, pics=[Pic(editor98(rate=4), "crt", emit=2.6)]),
    Shot(S(173.0) - .2, "table_top", "top", sound=[("room", 0, None, .6), ("paper", .2, 1.0, .5)], cam=Cam(rise=-.05, truck=.05), levels={"lamp": 1.1, "cold": .5}, aperture=.8, focus=.7, things=[Thing("letter", at=(.02, 0, .002), tilt=(-90, 0), rz=-6, pics={"face": sums(2.0)}), Thing("letter", at=(-.26, .05, .0008), tilt=(-90, 0), rz=19, pics={"face": sums(400, seed=11)})]),
    Shot(S(179.0) - .2, "teen_room", "desk", sound=[("room", 0, None, .6), ("birds", .2, 4.0, .5), ("typing", .3, 3.0, .5)], cam=Cam(start=(.35, .05, .55), push=.2, truck=-.12), levels={"crt": flicker(.9, .1)}, aperture=1.1, fog=.5, focus="teen", actors=[Actor(TEEN, at=(.12, 1.17), face=180, do="sit-desk-type", id="teen", look=[(1.2, (.3, 1.7, 1.1))])], things=[Thing("wood_chair", at=(.12, 1.19, 0), rz=180)], pics=[Pic(editor98(rate=5, seed=8), "crt", emit=2.2)]),
    Shot(S(184.0) - .2, "teen_room", "door", sound=[("room", 0, None, .6), ("door", .0, 1.2, .5), ("steps_wood", .5, 4.0, .6)], cam=Cam(push=.3, truck=-.1), levels={"crt": .8, "hall": 1.2}, aperture=.6, fog=.5, focus="teen", actors=[Actor(TEEN, at=(-.9, -3.4), face=180, do=[(.0, "walk-relaxed", (-.85, -1.2)), (3.2, "walk-relaxed", (.1, .3))], id="teen")], things=[Thing("door", at=(-1.34, -2.36, 0), rz=keys((0, 0), (1.1, 96)))]),
    Shot(S(189.0) - .2, "teen_room", "crt", sound=[("room", 0, None, .6), ("hum", 0, None, .5), ("beep", .2, None, .8)], cam=Cam(push=.35), levels={"crt": flicker(1.0, .1)}, aperture=1.0, focus=1.2, pics=[Pic(window98("مرحبا،\nنحن مجموعة نريد\nأن تنضم إلينا.", "رسالة جديدة", t0=.2, rate=20), "crt", emit=2.6)]),
    Shot(S(195.0) - .2, "server_hall", "low", sound=[("servers", 0, None, .7), ("tension", 0, None, .4)], cam=Cam(push=.6), levels={"tube": .8, "tubeb": .7, "led1": 1, "led2": flicker(1, .5, 5)}, fog=.45, aperture=.5, focus="a", actors=[Actor(HERO, at=(-.35, 2.6), face=0, do="idle-foldarms", id="a"), Actor(TEEN, at=(.40, 3.3), face=-8, do="idle-subtle", id="b"), Actor("man_shirt", at=(-.62, 4.3), face=6, do="idle-a", id="c"), Actor(HERO, at=(.12, 4.9), face=0, do="idle-subtle", id="d"), Actor("man_shirt", at=(.72, 5.6), face=-6, do="idle-foldarms", id="e")]),
    Shot(S(203.0) - .2, "table_top", "flat", sound=[("servers", 0, None, .5), ("tension", 0, None, .4), *[("beep", .2 + .56 * i, None, .22) for i in range(8)]], cam=Cam(rise=.0, push=.10), levels={"lamp": .5, "cold": .8}, aperture=.5, focus=.82, pics=[Pic(world(points=[(-122.4, 37.8, None), (-73.9, 40.7, None), (-7, 33.6, None), (2.3, 48.8, None), (37.6, 55.7, None), (77.2, 28.6, None), (139.7, 35.7, None), (-46.6, -23.5, None), (151.2, -33.9, None)], links=[(0, 1), (1, 2), (2, 3), (3, 4), (4, 5), (5, 6), (1, 7), (6, 8), (0, 6)], t0=.2, step=.28, span=320), at=(0, .02, .004), size=(1.02, .574), tilt=(-90, 0), emit=2.0)]),
    Shot(S(208.0) - .2, "server_hall", "aisle", sound=[("servers", 0, None, .7), ("steps", .2, 5.6, .7)], cam=Cam(push=.4), levels={"tube": 1, "tubeb": 1, "led1": 1, "led2": flicker(1, .5, 5)}, fog=.4, aperture=.5, focus="a", actors=[Actor(HERO, at=(-.3, 5.2), face=0, do=[(0, "walk", (-.25, -1.5))], id="a"), Actor("man_shirt", at=(.42, 6.0), face=0, do=[(0, "walk-relaxed", (.4, -1.0))], id="b")]),
    Shot(S(214.0) - .2, "table_top", "low", sound=[("room", 0, None, .6), ("paper", .2, 1.0, .5), ("tick", .3, 6.0, .4)], cam=Cam(push=.12, truck=-.06), levels={"lamp": 1.1, "cold": .6}, aperture=1.4, focus=.70, things=[Thing("letter", at=(.02, .05, .002), tilt=(-90, 0), rz=10, pics={"face": sums(1.3, seed=11)})]),
    Shot(S(221.0) - .2, "hacker_room", "desk", sound=[("hum", 0, None, .7), ("rain", 0, None, .35), ("typing", .1, 5.0, .6)], cam=Cam(push=.2, truck=.06), levels=LV, **desk, actors=[Actor(HERO, at=(-.02, 1.33), lift=.03, face=180, do="sit-desk-type", id="hero")], things=[CHAIR()], pics=[Pic(log, "left", emit=5), Pic(cip, "mid", emit=5), Pic(logr, "right", emit=5)]),
    # ---- the years before Tor
    on_map(229.0, world(lon=-60, lat=40, span=170, points=[(-122.4, 37.8, None), (-87.6, 41.9, None), (-74, 40.7, None), (-0.1, 51.5, None), (13.4, 52.5, None), (24.9, 60.2, None)], links=[(0, 1), (1, 2), (2, 3), (3, 4), (4, 5)], t0=.1, step=.4), snd=[("typing", .2, 4, .35)]),
    pc(235.3, "screens", mid=terminal("cipher", col=GREEN, seed=41, rate=8), cam=Cam(push=.45), snd=[("typing", .1, 4.4, .6)]),
    pc(240.0, "wide", cam=Cam(push=.4, truck=-.15), snd=[("typing", .1, 3.0, .5), ("beep", 3.6, None, .7)], look=[(3.4, (0, 2.1, 1.2))]),
    pc(246.2, "mid", mid=chat((.6, "him", "صدر المتصفح الجديد"), (2.0, "me", "تغيّر كل شيء"), who="المجموعة"), cam=Cam(push=.25, truck=.1), snd=[("beep", .5, None, .7)]),
    pc(251.2, "front", do="sit-calm", look=[(0, (0, 2.1, .8)), (3.0, (-.9, .8, 1.1))], cam=Cam(push=.35), lv={"screen": .42}, snd=[("breath", 1.0, 3.0, .4)]),
    ph(259.4, phone("أنا أعرف أين أنت", who="رقم مجهول", t0=1.0), lamp=.35, snd=[("phone", .6, 1.6, .7), ("tension", 0, None, .5)]),
    pc(264.0, "mid", mid=message("ثم أطفأ الجهاز...\nلكن الشاشة بقيت مضيئة", t0=.3, rate=11, fs=70, col=(200, 220, 210)), cam=Cam(push=.3), snd=[("typing", .2, 5.0, .7)]),
    Shot(S(270.2) - .2, "teen_room", "desk", cam=Cam(push=.3, truck=.15), levels={"crt": flicker(1, .1), "sun": .9}, sound=[("room", 0, None, .6), ("birds", 0, 6, .5), ("typing", .3, 3.0, .4)], aperture=.7, fog=.5, focus="teen", pics=[Pic(editor98(rate=5, seed=12), "crt", emit=2.2)],
         actors=[Actor(TEEN, at=(.12, 1.17), face=180, do="sit-desk-type", id="teen", look=[(3.0, (1.0, 1.0, 1.5))]), Actor("man_teen2", at=(.95, .95), face=235, do=[(0, "idle-subtle"), (2.6, "clapping")], id="pal")], things=[Thing("wood_chair", at=(.12, 1.19, 0), rz=180)]),
    tab(277.4, "top", things=[flat("letter", .04, 0, .002, -8, struck(t0=.8, step=.5, seed=14)), flat("letter", -.16, .05, .0008, 12, struck(t0=-9, seed=15))], snd=[("paper", .3, 1.0, .5), ("tick", 0, None, .4)]),
    # ---- the site with the old lock
    Shot(S(283.5) - .2, "hacker_room", "wide", expose=1.7, cam=Cam(push=.3), levels={"screen": .3, "lamp": 1.0, "moon": .6, "street": 1}, sound=NIGHT + [("steps_wood", .2, 3.0, .5), ("switch", 2.8, None, .5)], fog=.35, aperture=.5, focus="hero", pics=[Pic(terminal("log", col=GREEN, seed=2, start=6, till=.1), "left", emit=2), Pic(OFF, "mid", emit=1), Pic(OFF, "right", emit=1)],
         actors=[Actor(HERO, at=(1.35, -.9), face=200, do=[(0, "walk-relaxed", (.35, .70)), (2.6, "idle-subtle", {"face": 180})], id="hero")], things=[CHAIR(a=150)]),
    pc(287.4, "hands", lv={"street": 0}, snd=[("typing", .1, 4.0, .6)], cam=Cam(push=.2, truck=.12)),
    pc(292.2, "mid", mid=message("نظام مغلق\nأدخل المفتاح", t0=.5, rate=16, fs=84, col=(255, 176, 74), under=cip), cam=Cam(push=.4), snd=[("beep", .5, None, .7), ("typing", .8, 2.0, .5)]),
    pc(298.6, "desk", mid=message("التشفير: قديم", t0=2.6, rate=14, fs=88, col=(255, 176, 74), under=cip), look=[(2.4, (0, 2.1, 1.15))], cam=Cam(push=.3), snd=[("typing", .1, 2.4, .6), ("beep", 2.6, None, .6)]),
    pc(303.6, "wide", do="sit-calm", look=[(.4, (.9, -.2, 1.4))], cam=Cam(push=.2, truck=.1)),
    Shot(S(306.2) - .2, "alley_night", "low", cam=Cam(push=.5, rise=.05), levels={"inside": .7, "lampend": 1.1}, sound=[("city", 0, None, .4), ("drips", 0, None, .4), ("cat", 3.2, None, .5)], aperture=.8, fog=.5, focus="cat", actors=[Actor("cat", at=(-.9, 3.6), face=30, do=[(0, "walk", (.15, 1.0))], id="cat", kind="moves_cat")]),
    # ---- Ambulz
    pc(311.3, "mid", mid=chat((.3, "me", "وجدت موقعا غريبا"), (2.4, "him", "أرني الموجّه"), who="المجموعة"), cam=Cam(push=.3), snd=[("typing", .2, 1.6, .5), ("beep", 2.4, None, .6)]),
    amb(316.4, "desk", cam=Cam(push=.45, truck=.1), snd=[("typing", .3, 4.0, .5)]),
    amb(320.9, "crt", pic=terminal("cipher", col=GREEN, seed=51, rate=9, size=(800, 640)), cam=Cam(push=.3), snd=[("typing", .1, 4.6, .6)]),
    pc(325.9, "front", do="sit-calm", cam=Cam(push=.25, truck=-.08), look=[(1.2, (-.9, .8, 1.2))]),
    amb(329.9, "face", cam=Cam(start=(.12, .03, .15), push=.2), snd=[("typing", .1, 4.4, .6)]),
    on_map(334.7, world(lon=20, lat=30, span=250, points=[(-99, 19.4, None), (-74, 40.7, None), (-46.6, -23.5, None), (4.9, 52.4, None), (24.9, 60.2, None), (44.8, 41.7, None), (103.8, 1.35, None), (127, 37.5, None), (26, 44.4, None), (18, -33.9, None)], t0=.1, step=.32), snd=[("beep", .2 + .32 * i, None, .22) for i in range(10)]),
    on_map(341.9, world(lon=26, lat=46, span=60, points=[(26, 44.4, "؟")], t0=.3, step=.6), cam=Cam(push=.22), snd=[("beep", .4, None, .5)]),
    on_map(346.3, world(lon=-40, lat=44, span=185, points=[(-104, 47, "هو"), (-28, 56, "وسيط"), (24, 46, "الموقع")], links=[(0, 1), (1, 2)], t0=.3, step=.9), cam=Cam(push=.08), snd=[("beep", .4, None, .4), ("beep", 1.3, None, .4), ("beep", 2.2, None, .4)]),
    amb(355.4, "face", look=[(1.0, (.3, 1.7, 1.1))], cam=Cam(push=.3, truck=-.15), snd=[("typing", .2, 5.0, .5)]),
    # ---- the long wait
    Shot(S(363.2) - .2, "hacker_room", "wide", expose=1.7, cam=Cam(push=.25, truck=.2), levels={"screen": .35, "lamp": 1.1, "moon": .5, "street": .6}, sound=NIGHT, fog=.3, aperture=.5, focus="hero", pics=[Pic(OFF, n, emit=1) for n in ("left", "right")] + [Pic(terminal("log", col=GREEN, seed=8, rate=1), "mid", emit=3)],
         actors=[Actor(HERO, at=(.45, .55), face=150, do=[(0, "phone-read")], hold={"hand_r": "phone"}, id="hero")], things=[CHAIR(a=140)]),
    ph(367.6, phone("توصلت إلى العنوان الحقيقي", time_="23:18", who="إيمبولز", t0=.8), lamp=.5, snd=[("phone", .4, 1.4, .7)]),
    pc(373.7, "front", do="sit-desk-read", cam=Cam(push=.35), snd=[("typing", .2, 1.6, .5), ("tick", 0, None, .4)]),
    on_map(379.3, world(lon=-98, lat=40, span=75, points=[(-118, 34, None), (-95, 30, None), (-81, 28, None), (-105, 40, None), (-84, 42, None), (-122, 47, None)], t0=0, step=.55), snd=[("glitch", 2.6, .5, .5), *[("beep", .3 + .55 * i, None, .3) for i in range(6)]]),
    pc(385.4, "mid", mid=frozen(message("إشارة مشوشة", t0=-9, fs=100), .6, hold=99), cam=Cam(push=.2, hand=.8), snd=[("glitch", .5, 1.4, .6), ("glitch", 3.0, .6, .5)]),
    pc(401.7, "wide", do="sit-calm", cam=Cam(push=.35, start=(.3, 0, 0)), look=[(0, (0, 2.1, 1.1))], things=[Thing("paper_cup", at=(.36, 1.66, .79)), Thing("paper_cup", at=(.45, 1.72, .79))], snd=[("tick", 0, None, .7)]),
    pc(408.0, "front", do="sit-calm", look=[(0, (0, 2.1, 1.1)), (3.4, (.1, 1.7, .8))], cam=Cam(push=.3, truck=-.1), snd=[("tick", 0, None, .6)]),
    pc(415.7, "mid", left=None, right=None, mid=message("هل تستمتع بالتجول\nفي هذه الشبكة؟", t0=S(420.3) - S(415.7) - .2, rate=13, fs=88), lv={"screen": lambda t: .1 if t < 4.0 else 1.0}, cam=Cam(push=.5), snd=[("low_hit", 1.0, None, .7), ("beep", 4.5, None, .8), ("tension", 1.0, None, .5)]),
    pc(423.6, "hands", lv={"street": 0}, mid=terminal("log", col=GREEN, seed=61, rate=11), cam=Cam(push=.2, truck=.15), snd=[("typing", .1, 6.0, .7)]),
    pc(430.0, "screens", mid=terminal("cipher", col=BLUE, seed=62, rate=12), cam=Cam(push=.5), snd=[("typing", .1, 2.0, .5)]),
    amb(432.0, "crt", pic=terminal("log", col=BLUE, seed=63, rate=9, size=(800, 640)), cam=Cam(push=.25, truck=.08), snd=[("typing", .1, 3.0, .5)]),
    amb(435.1, "face", look=[(2.0, (.3, 1.7, 1.2))], cam=Cam(push=.3), snd=[("typing", .2, 2.0, .5), ("beep", 2.0, None, .5)]),
    pc(439.4, "mid", left=log, right=terminal("log", col=(255, 190, 90), seed=64, rate=6), mid=chat((.2, "him", "سيساعدنا صديق لي"), (2.0, "me", "لنبدأ"), who="إيمبولز"), cam=Cam(push=.2, truck=-.1), snd=[("beep", .2, None, .6), ("typing", 1.8, 1.0, .5)]),
    pc(443.3, "front", cam=Cam(push=.25), snd=[("typing", .1, 3.0, .8), ("tension", 0, None, .5)]),
    pc(446.4, "mid", left=None, right=None, mid=message("ليس هناك أي جدوى\nفي الاستمرار\nلن تجد أي شيء", t0=S(450.4) - S(446.4) - .2, rate=11, fs=74, under=frozen(cip, 1.2, hold=.5)), cam=Cam(push=.5), snd=[("glitch", 1.0, .8, .7), ("low_hit", 1.8, None, .7), ("typing", 4.1, 4.0, .4)]),
    pc(455.9, "wide", do=[(0, "sit-desk-type"), (3.0, "sit-calm")], cam=Cam(push=.3, truck=.15), lv={"moon": .6}, snd=[("typing", .1, 2.8, .5), ("tick", 0, None, .5)]),
    Shot(S(462.3) - .2, "hacker_room", "wide", expose=1.7, bounce=.18, cam=Cam(truck=.3), levels={"screen": .25, "lamp": 0, "moon": (7.0, 6.0, 5.2), "street": 0}, sound=[("birds", 0, 6, .5), ("steps_wood", 2.4, 3.0, .5)], fog=.5, aperture=.5, focus="hero", pics=[Pic(log, "left", emit=1.5), Pic(OFF, "mid", emit=1), Pic(OFF, "right", emit=1)],
         actors=[Actor(HERO, at=(.30, .85), face=170, do=[(0, "stand-look-down"), (2.2, "walk-relaxed", (1.6, -1.6))], id="hero")], things=[CHAIR(a=130)]),
    # ---- the envelope
    Shot(S(467.8) - .2, "kitchen_mail", "wide", cam=Cam(push=.35), levels={"lamp": lambda t: 0.0 if t < 2.0 else 1.0, "fill": lambda t: .15 if t < 2 else 1.0, "hall": 1.2}, sound=[("insects", 0, None, .3), ("steps", .1, 2.6, .5), ("switch", 1.9, None, .7), ("paper", 3.4, .8, .5)], aperture=.5, fog=.35, focus="hero",
         actors=[Actor(HERO, at=(3.0, .75), face=-90, do=[(0, "walk", (1.05, .80)), (2.6, "hold-letter", {"face": -20})], hold={"hand_r": ("envelope", "letter")}, id="hero")]),
    Shot(S(474.0) - .2, "kitchen_mail", "table", cam=Cam(push=.3, truck=.1), levels={}, sound=[("room", 0, None, .6), ("paper", .4, 1.0, .6), ("paper", 2.4, 1.0, .5), ("tick", 0, None, .4)], aperture=.8, fog=.3, focus="hero", actors=[Actor(HERO, at=(.05, .93), face=0, do="sit-desk-read", id="hero", look=[(0, (.05, .2, .75))])],
         things=[Thing("dining_chair", at=(.05, .95, 0), rz=0), flat("envelope", -.18, .20, .753, 12, enve("back", (150, 122, 88)), tint={"face": (.8, .8, .8)}), flat("envelope", .02, .10, .754, -24, enve("front", (196, 200, 206), 4), tint={"face": (.62, .62, .62)}), flat("envelope", .22, .22, .753, 40, enve("front", (208, 198, 174), 5), tint={"face": (.62, .62, .62)}), flat("letter", .30, .02, .752, 8, letter("....", fs=30), tint={"face": (.55, .55, .55)})]),
    Shot(S(478.4) - .2, "kitchen_mail", "top", cam=Cam(push=.22), levels={}, sound=[("room", 0, None, .6), ("paper", .2, .8, .5), ("tension", .8, None, .5)], aperture=.9, focus="t", dist=.72, things=[flat("envelope", .02, .14, .753, 8, enve("back", (150, 122, 88)), tint={"face": (.8, .8, .8)}, s_=1.25), flat("envelope", -.24, .30, .753, -30, enve("front", (196, 200, 206), 4), tint={"face": (.62, .62, .62)}), flat("envelope", .32, .32, .753, 24, enve("front", (208, 198, 174), 5), tint={"face": (.62, .62, .62)})]),
    Shot(S(482.1) - .2, "kitchen_mail", "table", cam=Cam(start=(.25, -.05, .45), push=.25), levels={}, sound=[("room", 0, None, .6), ("paper", .1, 1.4, .7), ("paper", 3.6, .6, .4)], aperture=1.0, fog=.3, focus="hero", actors=[Actor(HERO, at=(.05, .93), face=0, do="sit-phone-read", id="hero", look=[(0, (.05, .2, .8))])],
         things=[Thing("dining_chair", at=(.05, .95, 0), rz=0), Thing("envelope", on=("hero", "hand_r", "sit-phone"), pics={"face": enve("back", (150, 122, 88))}, tint={"face": (.8, .8, .8)}), Thing("note", at=lambda t: (.03 + .04 * noise(t, 2, 1.3), .40 - .10 * ease((t - 3.2) / 1.0), .93 - .175 * ease((t - 3.2) / 1.0)), tilt=lambda t: (-35 - 55 * ease((t - 3.4) / .8), 0), rz=lambda t: 30 * ease((t - 3.2) / 1.0), show=lambda t: t > 3.1, tint={"face": (.6, .6, .6)})]),
    Shot(S(488.2) - .2, "kitchen_mail", "top", cam=Cam(push=.40, zoom=(1, .72)), levels={}, sound=[("room", 0, None, .6), ("low_hit", .3, None, .6), ("tension", 0, None, .5)], aperture=.9, focus="t", dist=.72, things=[flat("note", .02, .15, .752, 6, letter(CODE, size=(1000, 700), fs=112, font_="mono", old=.3, top=.18, align="ra", col=(12, 10, 14)), s_=1.7, tint={"face": (.60, .60, .60)}), flat("envelope", -.20, .30, .752, -18, enve("back", (150, 122, 88)), tint={"face": (.8, .8, .8)})]),
    pc(493.1, "desk", mid=ERR, snd=[("typing", .1, 1.0, .6), ("beep", 1.0, None, .5)], cam=Cam(push=.25)),
    pc(497.6, "mid", mid=message("7F 3A 9C 04 K2 E8\n= ?", t0=.2, rate=14, fs=80, col=(190, 220, 255)), cam=Cam(push=.35), snd=[("typing", .1, 2.6, .6)]),
    # ---- the friend is gone
    pc(501.6, "desk", mid=chat((.3, "me", "انظر إلى هذا"), (6.2, "him", "لخت جصا..")), do=[(0, "sit-desk-type"), (2.0, "sit-calm")], look=[(2.0, (0, 2.1, 1.1))], cam=Cam(push=.35), snd=[("typing", .1, 1.4, .6), ("tick", 1.5, None, .6)]),
    amb(509.3, "crt", pic=chat((.3, "him", "ظرفف مث لل"), (2.4, "him", "ههو نفسسه"), (4.6, "him", "صديقي ااختفى"), who="محادثة"), cam=Cam(push=.3, hand=.8), snd=[("typing", .2, 5.6, .8), ("heartbeat", 0, 6, .4)]),
    hotel(516.2, "desk", people=[], books=False, chairs=False, lv={"ceil": 0, "lamp": 0, "neon": .5}, things=[Thing("wood_chair", at=(.62, 1.35, 0), rz=205), Thing("notebook", at=(.62, 2.02, .76), rz=6, pics={"face": terminal("log", col=(255, 190, 90), seed=64, rate=1.2)}, emit={"face": 4})], cam=Cam(push=.45), focus=2.6, snd=[("tension", 0, None, .5), ("drips", 0, None, .3)]),
    amb(520.4, "face", look=[(.6, (.9, .2, 1.4)), (3.0, (.3, 1.7, 1.1))], do="sit-calm", cam=Cam(push=.25, truck=.12), snd=[("breath", .5, 3.5, .5)]),
    tab(525.6, "top", things=[flat("envelope", -.13, .07, .003, 14, enve("back", (150, 122, 88)), tint={"face": (.9, .9, .9)}), flat("note", .06, .02, .003, -8, letter("C1-77-0E-4B\n9D-A2-F6-38\n5E-10-BB-62", size=(1000, 700), fs=112, font_="mono", old=.6, top=.22), s_=1.4)], cam=Cam(push=.14), snd=[("paper", .3, .8, .5), ("tension", 0, None, .4)]),
    tab(533.7, "top", things=[flat("envelope", -.15, .08, .003, 14, enve("back", (150, 122, 88)), tint={"face": (.9, .9, .9)}), flat("photo", .05, .02, .003, lambda t: -10 + 3 * ease(t / 3), photo_back(), s_=1.5, tint={"face": (.8, .78, .74)})], cam=Cam(push=.2, truck=.05), lamp=.7, snd=[("low_hit", .3, None, .7), ("heartbeat", .5, 6, .4)]),
    hotel(539.4, "desk", people=[], books=False, chairs=False, lv={"ceil": 0, "lamp": 0, "table": lambda t: 1.0 if t < 1.4 else .0, "neon": .4}, things=[Thing("wood_chair", at=(.62, 1.35, 0), rz=205), Thing("notebook", at=(.62, 2.02, .76), rz=6, pics={"face": OFF})], cam=Cam(push=.2, start=(0, 0, .45)), focus=2.2, snd=[("switch", 1.3, None, .7), ("tension", 0, None, .5)]),
    tab(542.2, "top", things=[flat("letter", .02, .03, .002, 7, letter("لا تبحث أكثر", fs=170, rate=6, t0=-9, top=.34))], cam=Cam(push=.10), focus=(.02, .03, .004), snd=[("paper", .4, 1.0, .5), ("tension", 0, None, .5)]),
    Shot(S(546.3) - .2, "server_hall", "aisle", cam=Cam(push=1.6), levels={"tube": .5, "tubeb": .4, "led1": 1, "led2": flicker(1, .5, 5)}, fog=.45, aperture=.6, focus=4.0, sound=[("servers", 0, None, .7), ("tension", 0, None, .4)]),
    pc(555.2, "wide", do="sit-calm", lv={"screen": .5, "moon": 1.3}, cam=Cam(push=-.35, start=(0, 0, .5)), look=[(0, (0, 2.1, .9))], snd=[("wind", 0, None, .4)]),
    pc(564.6, "desk", mid=chat((.4, "me", "ربما هي مجرد خدعة"), (3.2, "me", "لن نتوقف")), cam=Cam(push=.3, truck=.1), snd=[("typing", .2, 5.0, .6)]),
    pc(572.4, "mid", mid=chat((-3, "me", "لن نتوقف"), (.8, "him", "...")), cam=Cam(push=.25), snd=[("typing", .1, 1.0, .4), ("beep", .8, None, .5)]),
    amb(576.0, "door", people=[Actor(AMB, at=(-.75, -1.3), face=60, do=[(0, "walk-relaxed", (.75, -.6)), (2.6, "idle-subtle", {"face": 200}), (3.8, "walk-relaxed", (-.5, -1.2))], id="amb")], cam=Cam(push=.25), lv={"crt": 1.6, "hall": .5}, snd=[("steps_wood", .1, 5.0, .5), ("breath", 1, 3, .4)]),
    # ---- San Francisco
    on_map(581.6, world(lon=-113, lat=39, span=58, points=[SF], t0=1.4, step=.7), cam=Cam(push=.22), snd=[("beep", 1.5, None, .6)]),
    Shot(S(587.3) - .2, "corridor_hotel", "long", cam=Cam(push=.5), levels={"bad": failing(.4)}, sound=[("room", 0, None, .6), ("steps", .1, 5.5, .6)], aperture=.6, fog=.3, focus="hero", actors=[Actor(HERO, at=(.05, 5.6), face=0, do=[(0, "walk-suitcase", (.05, -.8))], hold={"hand_r": "suitcase"}, id="hero")]),
    tab(593.0, "top", things=[flat("note", -.05, .03, .003, 6, CARDS(0), s_=1.6), flat("phone", .15, .04, .006, -14, phone("نلتقي في المقهى", time_="18:05", who="إيمبولز", t0=.8), emit={"face": 2.4})], snd=[("phone", .5, 1.0, .5)]),
    cafe(597.3, "wide", people=[Actor(HERO, at=(-1.2, -2.3), face=180, do=[(0, "walk-relaxed", (-.35, .85)), (3.6, "idle-subtle", {"face": 130})], id="hero")], snd=[("bell_shop", .1, None, .6), ("steps_wood", .4, 3.4, .5)], cam=Cam(push=.4)),
    cafe(604.1, "table", people=[sitR(HERO, "hero", look=[(0, (1.6, 4.5, 1.2)), (3.6, (-1.0, .4, 1.5))])], things=[CUP(.98, 1.42)], snd=[("tick", 0, None, .5)], cam=Cam(push=.3)),
    cafe(609.7, "wide", people=[Actor(AMB, at=(-1.9, -1.6), face=150, do=[(0, "walk-relaxed", (-.45, 1.25)), (4.0, "idle-subtle", {"face": 100})], id="amb"), sitR(HERO, "hero", look=[(0, (-1.0, .4, 1.5))])], things=[CUP(.98, 1.42)], cam=Cam(push=.35, start=(.1, 0, .5)), snd=[("steps_wood", .2, 3.6, .5)]),
    cafe(616.8, "window", people=[sitL(AMB, "amb", do="sit-calm", look=[(0, (1.4, 1.5, 1.2)), (2.6, (1.3, 4.5, 1.2)), (4.6, (1.4, 1.5, 1.2))]), sitR(HERO, "hero", look=[(0, (.1, 1.5, 1.2))])], things=[CUP(.95, 1.42), CUP(.52, 1.70)], cam=Cam(push=.2, truck=-.2), snd=[("tension", 1.5, None, .3)]),
    # ---- the hotel: the way in
    hotel(637.9, "faces", cam=Cam(push=.3, truck=.1), snd=[("typing", .1, 6.0, .7)]),
    on_map(645.1, world(lon=-60, lat=36, span=170, points=[(-74, 40.7, None), (-122, 37.8, None), (-99, 19.4, None), (-46, -23, None), (2.3, 48.8, None), (30, 50, None), (-90, 42, "شبكتها")], links=[(0, 6), (1, 6), (2, 6), (3, 6), (4, 6), (5, 6)], t0=-2.0, step=.30), snd=[("glitch", 2.4, .8, .4)]),
    hotel(651.1, "desk", a="sit-calm", b="sit-calm", cam=Cam(start=(-.1, 0, .6), push=.25), focus="amb", snd=[("breath", .8, 3, .4)], lv={"ceil": .2}),
    hotel(658.4, "screens", people=[], chairs=False, books=False, things=[Thing("notebook", at=(.72, 2.02, .76), rz=0, pics={"face": terminal("cipher", col=GREEN, seed=71, rate=10)}, emit={"face": 9})], cam=Cam(push=.35), focus=(.72, 2.12, .88), aperture=1.0, snd=[("typing", .1, 5.0, .7), ("beep", 4.6, None, .5)]),
    Shot(S(665.4) - .2, "server_hall", "low", cam=Cam(push=1.4), levels={"tube": .35, "tubeb": .3, "led1": lambda t: ease(t / 2.5), "led2": lambda t: ease((t - .8) / 2.5)}, fog=.5, aperture=.6, focus=4.0, sound=[("servers", 0, None, .8), ("power_up", .1, 2.0, .6)]),
    hotel(669.0, "desk", a="sit-calm", cam=Cam(start=(.35, 0, .55), push=.25), focus="amb", snd=[("typing", .1, 6.0, .6)]),
    amb(675.5, "crt", pic=terminal("cipher", col=(255, 190, 90), seed=81, rate=7, size=(800, 640)), cam=Cam(push=.25, truck=-.08), snd=[("typing", .1, 4.6, .6)]),
    hotel(681.5, "faces", cam=Cam(push=.2, truck=-.15), focus="amb", lv={"ceil": .2}, snd=[("typing", .1, 6.0, .6)]),
    hotel(688.2, "screens", people=[], chairs=False, books=False, things=[Thing("notebook", at=(.72, 2.02, .76), rz=0, pics={"face": message("تم فك التشفير", t0=S(693.8) - S(688.2), rate=16, fs=96, col=GREEN, under=terminal("cipher", col=BLUE, seed=72, rate=14))}, emit={"face": 9})], cam=Cam(push=.4), focus=(.72, 2.12, .88), aperture=1.0, snd=[("typing", .1, 5.0, .7), ("beep", 5.6, None, .8)]),
    Shot(S(695.7) - .2, "server_hall", "aisle", cam=Cam(push=.5), levels={"tube": 1, "tubeb": 1, "led1": 1.2, "led2": flicker(1.2, .5, 5)}, fog=.45, aperture=.5, focus="a", sound=[("servers", 0, None, .8), ("steps", .2, 5.6, .6)], actors=[Actor(HERO, at=(-.28, -2.4), face=180, do=[(0, "walk-relaxed", (-.25, 3.2))], id="a"), Actor(AMB, at=(.40, -2.0), face=180, do=[(0, "walk-relaxed", (.35, 3.4))], id="b")]),
    Shot(S(701.7) - .2, "server_hall", "low", cam=Cam(push=.5, truck=.2, rise=.3), levels={"tube": .6, "tubeb": .6, "led1": lambda t: 1 + .6 * math.sin(t * 2.4), "led2": lambda t: 1 - .6 * math.sin(t * 2.4)}, fog=.5, aperture=.5, focus="a", sound=[("servers", 0, None, .8), ("tension", 0, None, .3)], actors=[Actor(HERO, at=(-.15, 1.6), face=160, do=[(0, "idle-subtle")], look=[(1.0, (-1.0, 2.6, 2.2)), (4.0, (1.0, 3.0, 2.3))], id="a")]),
    hotel(710.2, "screens", people=[], chairs=False, books=False, things=[Thing("notebook", at=(.72, 2.02, .76), rz=0, pics={"face": ERR}, emit={"face": 9})], cam=Cam(push=.25, truck=.05), focus=(.72, 2.12, .88), aperture=1.0, snd=[("typing", .1, 1.0, .7), ("beep", 1.0, None, .5)]),
    hotel(715.4, "desk", cam=Cam(push=.3), snd=[("typing", .1, 2.6, .5), ("beep", 4.2, None, .8)], people=[Actor(HERO, at=(.34, 1.50), face=180, do="sit-desk-type", id="hero", look=[(4.2, (.34, 2.1, .95))]), Actor(AMB, at=(1.14, 1.50), face=180, do="sit-calm", id="amb", look=[(4.6, (.34, 2.1, .95))])]),
    hotel(721.2, "screens", people=[], chairs=False, books=False, things=[Thing("notebook", at=(.72, 2.02, .76), rz=0, pics={"face": message("أرى أنك استطعت الدخول\nهل تريد الاستمرار بالبحث؟", t0=S(722.8) - S(721.2), rate=13, fs=72)}, emit={"face": 9})], cam=Cam(push=.4), focus=(.72, 2.12, .88), aperture=1.0, lv={"ceil": .1}, snd=[("low_hit", 1.4, None, .7), ("tension", 0, None, .5)]),
    hotel(727.1, "faces", people=[Actor(HERO, at=(.34, 1.50), face=180, do="sit-calm", id="hero", look=[(.4, (1.1, 1.5, 1.2)), (3.4, (.34, 2.1, .95))]), Actor(AMB, at=(1.14, 1.50), face=180, do="sit-calm", id="amb", look=[(.6, (.3, 1.5, 1.2)), (3.6, (.34, 2.1, .95))])], scr=message("هل ستستمر؟", t0=3.0, fs=96), cam=Cam(push=.35), snd=[("tick", 0, None, .6), ("beep", 3.0, None, .8)]),
    Shot(S(733.9) - .2, "server_hall", "aisle", cam=Cam(push=1.0), levels={"tube": .15, "tubeb": .1, "led1": lambda t: (1.6, .10, .06) if t > 1.2 else 1.0, "led2": lambda t: (1.6, .10, .06) if t > 2.6 else 1.0}, fog=.5, aperture=.6, focus=4.0, sound=[("servers", 0, None, .8), ("glitch", 1.2, .6, .6), ("glitch", 2.6, .6, .6), ("tension", 0, None, .5)]),
    hotel(741.4, "faces", cam=Cam(push=.25, truck=.15), snd=[("typing", .1, 6.4, .9), ("tension", 0, None, .4)], lv={"ceil": .15}),
    hotel(749.8, "desk", a="sit-calm", b="sit-calm", cam=Cam(push=-.2, start=(0, 0, .3)), snd=[("breath", 1.0, 2.6, .4)]),
    hotel(754.1, "screens", people=[], chairs=False, books=False, things=[Thing("notebook", at=(.72, 2.02, .76), rz=0, pics={"face": frozen(message("هذا ما احتجناه منك", t0=S(757.3) - S(754.1) - .1, rate=15, fs=84, under=terminal("log", col=GREEN, seed=31)), S(759.6) - S(754.1), hold=1.4)}, emit={"face": 9})], cam=Cam(push=.35, hand=.6), focus=(.72, 2.12, .88), aperture=1.0, lv={"ceil": .1}, snd=[("low_hit", 3.0, None, .8), ("glitch", 5.4, 1.2, .8), ("power_down", 6.8, 1.4, .8)]),
    hotel(762.7, "door", people=FLIGHT(0), chairs=False, books=False, lv={"corridor": 1, "ceil": .5}, cam=Cam(push=.4, hand=1.2), snd=[("run", .1, 2.6, .8), ("heartbeat", 0, 3, .5)], aperture=.5),
    Shot(S(766.0) - .2, "corridor_hotel", "long", cam=Cam(push=.35, hand=1.0), levels={"bad": failing(.5), "lamps": lambda t: 1.0 if t < 4.5 else .45 if t < 5.4 else .06}, sound=[("run", .7, 3.4, .9), ("tension", 0, None, .6), ("switch", 4.5, None, .7), ("power_down", 5.4, 1.2, .5)], aperture=.5, fog=.35, focus=6.0,
         actors=[Actor(HERO, at=(-.25, 10.3), face=0, do=[(0, "idle-subtle"), (.7, "sprint", (-.30, -7.0))], id="hero"), Actor(AMB, at=(.35, 10.5), face=0, do=[(0, "idle-subtle"), (1.0, "sprint", (.40, -7.0))], id="amb")]),
    Shot(S(773.0) - .2, "alley_night", "long", cam=Cam(push=.6), levels={"inside": .7}, sound=[("city", 0, None, .5), ("drips", 0, None, .4), ("steps", .1, 5.0, .7)], aperture=.6, fog=.5, focus="hero", actors=[Actor(HERO, at=(-.3, 9.0), face=0, do=[(0, "walk", (-.2, -5.0))], id="hero", look=[(1.5, (1.8, 6.0, 2.5)), (3.4, None)]), Actor(AMB, at=(.45, 9.8), face=0, do=[(0, "walk", (.5, -4.0))], id="amb")]),
    hotel(778.0, "beds", people=[Actor(HERO, at=(-1.42, -1.55), face=90, do="sit-bed-edge", id="hero", look=[(0, (.6, -.6, .5)), (4.0, (.6, 1.2, 1.4))]), Actor(AMB, at=(.2, -1.7), face=-95, do=[(0, "idle-foldarms")], id="amb")], books=False, chairs=False, lv={"ceil": 0, "lamp": .9, "neon": .3, "street": 1.4}, cam=Cam(push=.35), snd=[("tick", 0, None, .4)]),
    tab(786.0, "top", things=[flat("note", -.05, .03, .003, 6, CARDS(0), s_=1.6), flat("note", .13, .06, .004, -12, CARDS(1), s_=1.6)], cam=Cam(push=.2), lamp=.8, snd=[("heartbeat", 0, 6, .5), ("tension", 0, None, .4)]),
    # ---- Tom
    hotel(792.4, "beds", people=[Actor(AMB, at=(-2.0, -1.72), lift=.50, face=0, do="lie-side", id="amb"), Actor(HERO, at=(-.6, -1.2), face=60, do=[(0, "idle-subtle"), (3.4, "walk-relaxed", (.1, -2.5))], id="hero")], books=False, chairs=False, lv={"ceil": 0, "lamp": .2, "neon": 0, "street": (2.2, 1.9, 1.6), "corridor": 1}, cam=Cam(push=.25), focus="hero", snd=[("birds", 0, 5, .4), ("steps", 3.4, 2.4, .4)]),
    Shot(S(800.2) - .2, "corridor_hotel", "door", cam=Cam(push=.3), levels={}, sound=[("room", 0, None, .6), ("door", .1, 1.0, .5), ("steps", 1.0, 5, .5)], aperture=.6, fog=.25, focus="hero", actors=[Actor(HERO, at=(.7, .85), face=-90, do=[(0, "walk-relaxed", (-.05, .9)), (1.0, "walk-relaxed", (-.1, 7.0))], id="hero")]),
    cafe(806.3, "table", lv=WARM, people=[sitR(TOM, "tom", look=[(0, (.1, 1.5, 1.2))]), sitL(HERO, "hero", look=[(0, (1.4, 1.5, 1.2))])], things=[CUP(.95, 1.42), CUP(.52, 1.70)], cam=Cam(push=.3), snd=[("birds", 0, 6, .3)]),
    cafe(813.2, "window", lv=WARM, people=[sitL(HERO, "hero", look=[(0, (1.4, 1.5, 1.2)), (1.6, (.6, 1.5, .8)), (3.6, (1.4, 1.5, 1.2))]), sitR(TOM, "tom", look=[(0, (.1, 1.5, 1.2))])], things=[CUP(.95, 1.42), CUP(.52, 1.70), flat("phone", .55, 1.40, .757, 80, phone("", who="13:00", t0=0, time_="13:00"), emit={"face": 1.4})], cam=Cam(push=.2, truck=.2), snd=[("tick", 0, None, .6)]),
    hotel(820.4, "door", people=[Actor(HERO, at=(.12, -4.2), face=180, do=[(.6, "walk", (.0, -1.0)), (3.4, "idle-subtle")], id="hero", look=[(3.0, (-1.6, -.6, 1.0)), (4.4, (1.6, -.4, 1.0))]), Actor(TOM, at=(.3, -5.0), face=180, do=[(1.2, "walk", (.45, -2.2))], id="tom")], books=False, chairs=False, lv={"corridor": 1.3, "ceil": lambda t: 0 if t < 2.2 else .6, "lamp": 0, "neon": .1, "street": 1.5}, cam=Cam(push=-.2, start=(0, 0, .2)), snd=[("door", .2, 1.0, .7), ("switch", 2.1, None, .6), ("low_hit", 3.0, None, .6)], aperture=.5),
    hotel(827.7, "desk", people=[Actor(HERO, at=(.55, 1.22), face=-38, do="sit-phone-read", hold={"hand_r": ("phone", "sit-phone")}, id="hero")], things=[Thing("wood_chair", at=(.55, 1.24, 0), rz=-38)], books=False, chairs=False, lv={"neon": .15, "street": 1.3, "ceil": .5}, cam=Cam(push=.3), snd=[("phone", .4, 1.2, .3), ("phone", 2.4, 1.2, .3)]),
    hotel(832.3, "desk", people=[Actor(HERO, at=(.55, 1.35), face=170, do=[(0, "stand-look-down"), (4.2, "angry")], id="hero")], books=False, chairs=False, lv={"neon": .15, "street": 1.3, "ceil": .5}, cam=Cam(push=.2, truck=.1, start=(0, .06, -.12)), snd=[("room", 0, None, .4)], things=[Thing("wood_chair", at=(1.25, 1.1, 0), rz=230)]),
    hotel(840.6, "door", people=[Actor(HERO, at=(-.35, -.35), face=30, do=[(0, "phone-read")], hold={"hand_r": "phone"}, id="hero"), Actor(TOM, at=(.95, -1.6), face=-138, do="idle-foldarms", id="tom", look=[(0, (-.3, -.3, 1.5))])], books=False, chairs=False, lv={"corridor": .6, "ceil": .6, "neon": .1, "street": 1.2}, cam=Cam(push=.3), snd=[("typing", 1, 2, .3)]),
    ph(849.9, phone("أين أغراضي؟ أجبني!", time_="21:36", who="إلى: إيمبولز", t0=.3), lamp=.5, snd=[("typing", .3, 1.6, .4)]),
    ph(855.9, phone("اهرب الآن", time_="21:42", who="رقم مجهول", t0=S(860.9) - S(855.9), fs=72), lamp=lambda t: .5 if t < 4.8 else .15, snd=[("phone", .3, 1.6, .8), ("tension", 0, None, .6), ("low_hit", 5.0, None, .9)]),
    hotel(868.5, "door", people=[Actor(TOM, at=(.55, -1.35), face=-150, do="idle-foldarms", id="tom", look=[(0, (-.6, -.2, 1.5)), (3.6, "camera")]), Actor(HERO, at=(-.75, -.05), face=60, do="idle-subtle", id="hero", look=[(0, (.5, -1.3, 1.5))])], books=False, chairs=False, lv={"corridor": .4, "ceil": .45, "neon": .3, "street": 1}, cam=Cam(push=.5), focus="tom", snd=[("tension", 0, None, .4)]),
    ph(877.7, phone("شاهد هذا المقطع", time_="22:10", who="توم", t0=.6), snd=[("phone", .4, 1.0, .5)]),
    hotel(888.0, "door", people=[Actor(TOM, at=(.35, -.95), face=172, do="stand-calm", id="tom", look=[(0, "camera")])], books=False, chairs=False, lv={"corridor": .3, "ceil": .25, "neon": .6, "street": .8}, cam=Cam(start=(0, .05, .9), push=.35), focus="tom", aperture=1.1, snd=[("tension", 0, None, .6), ("heartbeat", 1, 4, .4)]),
    hotel(892.2, "door", people=[Actor(TOM, at=(.30, -.75), face=165, do="hold-flashlight", id="tom", look=[(0, (-.8, 1.0, 1.5))])], books=False, chairs=False, lv={"corridor": .5, "ceil": .7, "neon": .5}, cam=Cam(zoom=(.27, .20), aim=(-.25, .02), hand=.4), focus="tom", aperture=.5,
          things=[Thing("button", on=("tom", "hand_r", BOX(.05, 0)), s_=2.0, emit={"key": lambda t: 4.0 if 1.2 < t < 1.7 or 3.0 < t < 3.6 or t > 5.0 else .25})], snd=[("switch", 1.2, None, .9), ("beep", 1.4, None, .5), ("switch", 3.0, None, .9), ("switch", 5.0, None, .9), ("heartbeat", 0, 7, .6)]),
    hotel(899.3, "door", people=[Actor(HERO, at=(-.5, .3), face=20, do=[(0, "idle-subtle"), (1.6, "walk-relaxed", (.05, -2.7))], id="hero"), Actor(TOM, at=(.85, -1.2), face=-138, do=[(0, "idle-subtle"), (4.8, "walk", (.35, -2.2))], id="tom", look=[(0, (-.3, -.6, 1.5)), (3.5, (.05, -2.7, 1.5))])], books=False, chairs=False, lv={"corridor": 1, "ceil": .5, "neon": .3}, cam=Cam(push=.25), snd=[("steps", 1.7, 3.4, .5)]),
    Shot(S(908.1) - .2, "corridor_hotel", "long", cam=Cam(push=.3), levels={"bad": failing(.4)}, sound=[("steps", 0, 4.4, .6), ("heartbeat", 0, 5, .5)], aperture=.6, fog=.3, focus="hero", actors=[Actor(HERO, at=(.0, 2.2), face=0, do=[(0, "walk", (-.05, -4.4))], id="hero", look=[(1.4, (.3, 6, 1.6)), (2.8, None)]), Actor(TOM, at=(.45, 6.6), face=0, do="stand-calm", id="tom", look=[(0, (0, -4, 1.5))])]),
    cafe(912.4, "window", lv={"bulbs": 1.2, "sky": (.05, .07, .13), "day": .05}, people=[Actor(HERO, at=(-.05, .75), face=200, do=[(0, "idle-subtle")], id="hero", look=[(0, (-2, 1, 1.4)), (3.0, (1.3, 4.6, 1.4))]), Actor(TOM, at=(1.35, 4.3, -.18), face=0, do="stand-calm", id="tom", look=[(0, (0, .7, 1.5))])], cam=Cam(push=.35), focus="tom", snd=[("rain", 0, None, .4), ("tension", 0, None, .6)]),
    Shot(S(920.4) - .2, "alley_night", "window", cam=Cam(push=.25, hand=1.0), levels={"inside": 1.4}, sound=[("rain", 0, None, .4), ("steps", 1.0, .4, 1.0), ("run", 2.0, 3.4, .9), ("dog", 2.6, None, .4)], aperture=.6, fog=.45, focus="hero", actors=[Actor(HERO, at=(1.55, .68), face=-90, do=[(0, "crouch-idle"), (1.6, "sprint", (-.2, 1.4)), (2.3, "sprint", (-.1, 9.0))], id="hero")]),
    Shot(S(925.8) - .2, "alley_night", "long", cam=Cam(push=-.7, start=(0, 0, .5), hand=1.3), levels={}, sound=[("rain", 0, None, .4), ("run", 0, 5.4, 1.0), ("breath", 0, 5.4, .8), ("heartbeat", 0, 5.4, .6)], aperture=.6, fog=.5, focus="hero", actors=[Actor(HERO, at=(.0, 7.0), face=0, do=[(0, "run-look-back", (.1, -7.0))], id="hero")]),
    Shot(S(931.5) - .2, "park_fog", "wide", cam=Cam(push=.6), levels={}, sound=[("insects", 0, None, .4), ("wind", 0, None, .5), ("steps_gravel", 0, 6, .7), ("breath", 0, 6, .7)], aperture=.6, fog=.6, haze=.05, haze_col=(.045, .065, .10), focus="hero", actors=[Actor(HERO, at=(.2, -4.6), face=180, do=[(0, "sprint", (.15, -1.6)), (1.2, "walk", (.5, 3.2)), (4.8, "idle-subtle")], id="hero")]),
    Shot(S(937.8) - .2, "park_fog", "bench", cam=Cam(zoom=(.55, .48), aim=(-.50, .28), hand=.4), levels={}, sound=[("insects", 0, None, .4), ("wind", 0, None, .4), ("phone", .4, 1.4, .7)], aperture=.8, fog=.6, haze=.06, haze_col=(.045, .065, .10), focus="hero", actors=[Actor(HERO, at=(.25, 1.9), face=-30, do="phone-read", id="hero")], things=[Thing("phone", on=("hero", "hand_r", "phone"), pics={"face": phone("", time_="22:19", who="رقم مجهول", t0=0)}, emit={"face": 5})]),
    ph(940.7, phone("أرى أنك علمت\nأننا في كل مكان", time_="22:19", who="رقم مجهول", t0=.2, fs=58), lamp=.0, snd=[("tension", 0, None, .7), ("low_hit", .3, None, .8)]),
    # ---- three names
    on_map(944.4, world(lon=-116, lat=44.5, span=54, points=[SF, VAN], links=[(0, 1)], t0=.4, step=1.0), cam=Cam(push=.14), snd=[("train", 0, 6, .4)]),
    tab(951.0, "top", things=[flat("note", -.17, .05, .003, 8, CARDS(0), s_=1.6), flat("note", .02, .01, .004, -6, CARDS(1), s_=1.6, show=lambda t: t > 1.4), flat("note", .20, .06, .005, 10, CARDS(2), s_=1.6, show=lambda t: t > 2.8)], snd=[("paper", .1, .4, .6), ("paper", 1.4, .4, .6), ("paper", 2.8, .4, .6)]),
    on_map(956.9, world(lon=-112, lat=44, span=70, points=[(-122.4, 37.8, None), (-123.1, 49.3, None), (-114, 51, None), (-97, 50, None), (-79.4, 43.7, None)], links=[(0, 1), (1, 2), (2, 3), (3, 4)], t0=-.6, step=.42), snd=[("beep", .3 + .5 * i, None, .4) for i in range(6)]),
    cafe(960.8, "table", people=[sitR("man_hoodie2", "hero", do="sit-desk-type")], things=[Thing("notebook", at=(.98, 1.55, .755), rz=-90, pics={"face": terminal("log", seed=5)}, emit={"face": 3})], cam=Cam(push=.35), snd=[("typing", .3, 4.0, .5), ("rain", 0, None, .3)]),
    tab(966.7, "top", things=[flat("letter", .02, .01, .002, -4, newspaper("Local graduate dies in car accident", "Friends and teachers remember a kind young man", name="THE TOWN HERALD", date=""))], cam=Cam(push=.24), snd=[("paper", .2, .8, .5), ("low_hit", 2.8, None, .8)]),
    cafe(974.9, "window", people=[sitR("man_hoodie2", "hero", do="sit-calm", look=[(0, (.9, 1.5, .9)), (3.0, (1.6, 4.5, 1.2))])], things=[Thing("notebook", at=(.98, 1.55, .755), rz=-90, pics={"face": OFF})], cam=Cam(push=.25), snd=[("rain", 0, None, .4)]),
    ph(982.3, phone("كيف حالك يا صديقي؟", time_="20:27", who="توم", t0=1.8, fs=56), lamp=.2, snd=[("phone", 1.4, 1.0, .5), ("tension", 0, None, .5)]),
    cafe(989.0, "table", people=[sitR("man_hoodie2", "hero", do="sit-calm", look=[(0, (.55, 1.5, .8)), (1.6, (-.1, 1.5, 1.1))])], things=[CUP(.92, 1.42), CUP(.42, 1.42)], lv={"bulbs": .7, "sky": .30, "day": .22}, cam=Cam(push=.3, truck=-.1), snd=[("rain", 0, None, .5), ("tension", 0, None, .5)]),
    # ---- a year later
    on_map(993.6, world(lon=-100, lat=39, span=88, points=[(-123.1, 49.3, None), FLO], links=[(0, 1)], t0=.6, step=.9), cam=Cam(push=.08), snd=[("beep", 2.0, None, .4)]),
    cafe(1003.0, "wide", lv=WARM, people=[Actor(HERO, at=(-1.6, -2.5), face=180, do=[(0, "walk-relaxed", (-1.9, -.9)), (3.0, "idle-subtle", {"face": -100})], id="hero"), Actor("man_suit", at=(-2.7, -1.28), face=170, do="sit-calm", id="x1")], cam=Cam(push=.3), snd=[("bell_shop", .1, None, .5), ("birds", 0, 7, .5), ("coins", 5.0, None, .4)]),
    cafe(1011.7, "wide", lv=WARM, people=[sitR(HERO, "hero", look=[(0, (-2.0, 1.2, 1.2)), (2.4, (1.6, 5.0, 1.0))]), Actor("woman_scarf", at=(-1.9, .88), face=175, do="sit-calm", id="x1"), Actor("man_shirt3", at=(-3.32, -.52), face=95, do="sit-calm", id="x2")], things=[CUP(.92, 1.42), CUP(.55, 1.42)], cam=Cam(push=.35, start=(.2, 0, .2)), snd=[("birds", 0, 7, .5)]),
    cafe(1018.3, "table", lv=WARM, people=[sitR(HERO, "hero", do="sit-calm", look=[(0, (.7, 1.5, .8)), (5.0, (1.8, 4.5, 1.3))])], things=[CUP(.92, 1.42), CUP(.55, 1.42)], cam=Cam(push=.3), snd=[("birds", 0, 8, .5)]),
    cafe(1027.2, "wide", lv=WARM, people=[Actor(MAN, at=(-1.7, -1.2), face=150, do=[(1.2, "walk-relaxed", (-.42, 1.25)), (4.4, "idle-subtle", {"face": 95})], id="man"), sitR(HERO, "hero", look=[(0, (1.6, 5, 1)), (3.6, (-.4, 1.3, 1.6))])], things=[CUP(.92, 1.42), CUP(.55, 1.42)], cam=Cam(push=.3, start=(.1, 0, .4)), focus="man", snd=[("steps_wood", 1.2, 3.2, .6), ("chair", 4.6, None, .5)]),
    cafe(1035.0, "window", lv=WARM, people=[sitL(MAN, "man", do=[(0, "sit-calm")], lean=4.0, look=[(0, (.55, 1.45, .85)), (2.6, (1.4, 1.5, 1.2))]), sitR(HERO, "hero", look=[(0, (.1, 1.5, 1.2))])], things=[CUP(.92, 1.42), Thing("paper_cup", at=lambda t: (.55 - .25 * ease((t - 2.3) / .9), 1.42 + .03 * ease((t - 2.3) / .9), .755))], cam=Cam(push=.2, truck=.15), snd=[("sting", 5.4, None, .3)]),
    cafe(1044.4, "table", lv=WARM, people=[sitR(HERO, "hero", look=[(0, (.1, 1.5, 1.2))]), sitL(MAN, "man", look=[(0, (1.4, 1.5, 1.2))])], things=[CUP(.92, 1.42), CUP(.30, 1.45)], cam=Cam(push=.35), focus="hero"),
    Shot(S(1052.7) - .2, "server_hall", "aisle", cam=Cam(push=1.4), levels={"tube": .3, "tubeb": .2, "led1": 1.1, "led2": flicker(1.1, .5, 5)}, fog=.6, aperture=.6, focus=4.0, sound=[("servers", 0, None, .8), ("tension", 0, None, .4)]),
    cafe(1060.6, "window", lv=WARM, people=[sitL(MAN, "man", look=[(0, (1.4, 1.5, 1.2)), (5.0, "camera")]), sitR(HERO, "hero", look=[(0, (.1, 1.5, 1.2))])], things=[CUP(.92, 1.42), CUP(.30, 1.45)], cam=Cam(push=.3, start=(-.15, 0, .2))),
    tab(1070.9, "top", things=[flat("note", .02, .02, .003, 6, letter(CODE, size=(1000, 700), fs=112, font_="mono", old=.6, top=.22), s_=1.7)], cam=Cam(push=.24), snd=[("tension", 0, None, .4), ("beep", 3.6, None, .4)]),
    Shot(S(1078.9) - .2, "server_hall", "low", cam=Cam(push=.5), levels={"tube": .12, "tubeb": .10, "led1": .9, "led2": flicker(.9, .5, 5)}, fog=.6, aperture=.5, focus="a", sound=[("servers", 0, None, .8), ("low_hit", 1.4, None, .7), ("tension", 0, None, .6)], actors=[Actor("man_suit", at=(-.35, 2.4), face=0, do="stand-calm", id="a"), Actor("man_suit2", at=(.40, 3.0), face=0, do="stand-calm", id="b"), Actor("man_suit3", at=(.02, 4.2), face=0, do="stand-calm", id="c")]),
    cafe(1095.4, "table", lv=WARM, people=[sitR(HERO, "hero", look=[(0, (.1, 1.5, 1.2)), (6.0, (.6, 1.5, .8))]), sitL(MAN, "man", look=[(0, (1.4, 1.5, 1.2))])], things=[CUP(.92, 1.42), CUP(.30, 1.45)], cam=Cam(push=.25, start=(.1, 0, .3)), focus="man", snd=[("tension", 0, None, .3)]),
    cafe(1112.5, "window", lv={"bulbs": .6, "sky": (.62, .55, .45), "day": (.7, .55, .38)}, people=[sitL(MAN, "man", look=[(0, (1.4, 1.5, 1.2))], lean=6.0), sitR(HERO, "hero", look=[(0, (.1, 1.5, 1.2))])], things=[CUP(.92, 1.42), CUP(.30, 1.45)], cam=Cam(zoom=(.60, .50), aim=(-.62, .16)), focus="man", snd=[("low_hit", .6, None, .5), ("tension", 0, None, .6)]),
    cafe(1119.0, "window", lv=WARM, people=[sitR(HERO, "hero", look=[(0, (.1, 1.5, 1.2))]), sitL(MAN, "man", look=[(0, (1.4, 1.5, 1.2))])], things=[CUP(.92, 1.42), CUP(.30, 1.45)], cam=Cam(zoom=(.60, .52), aim=(.42, .16)), focus="hero"),
    hotel(1127.2, "desk", people=[Actor(AMB, at=(1.14, 1.50), face=180, do="sit-desk-type", id="amb")], cam=Cam(start=(.35, 0, .4), push=.3), focus="amb", lv={"ceil": .1}, snd=[("typing", .1, 5.0, .5)]),
    cafe(1132.9, "wide", lv=WARM, people=[Actor(MAN, at=(-.40, 1.30), face=30, do=[(0, "idle-subtle"), (2.4, "walk-relaxed", (-1.7, -2.4))], id="man"), sitR(HERO, "hero", look=[(0, (-.4, 1.3, 1.5)), (3.6, (-1.7, -2.0, 1.5))])], things=[CUP(.92, 1.42)], cam=Cam(push=.2), focus="hero", snd=[("chair", .2, None, .5), ("steps_wood", 2.5, 3.0, .5), ("bell_shop", 5.2, None, .4)]),
    cafe(1141.0, "table", lv=WARM, people=[sitR(HERO, "hero", look=[(0, (.7, 1.5, .8)), (2.4, "camera")])], things=[CUP(.92, 1.42)], cam=Cam(push=.45)),
    # ---- what stays
    hotel(1153.8, "desk", people=[], books=False, chairs=False, lv={"ceil": 0, "lamp": 0, "neon": .5}, things=[Thing("wood_chair", at=(.62, 1.35, 0), rz=205), Thing("notebook", at=(.62, 2.02, .76), rz=6, pics={"face": OFF})], cam=Cam(push=.4), focus=2.4, snd=[("wind", 0, None, .4)]),
    ph(1161.5, phone("اهرب الآن", time_="21:42", who="رقم مجهول", t0=-9, fs=72), lamp=lambda t: .5 - .35 * ease((t - 4.5) / 1.5), emit=lambda t: 3.0 * (1 - ease((t - 5.0) / 1.0)), snd=[("tick", 0, None, .5)]),
    pc(1169.0, "wide", do="sit-calm", mid=None, left=None, right=None, lv={"screen": .12, "lamp": .9, "moon": 1.0}, cam=Cam(push=-.45, start=(0, 0, .5)), look=[(0, (0, 2.1, .9)), (2.6, (.4, 2.6, 1.6))], snd=[("switch", 1.0, None, .6)]),
    pc(1175.0, "desk", do="sit-calm", mid=message("...", t0=3.2, rate=3, fs=120), left=None, right=None, lv={"screen": lambda t: .06 if t < 3.2 else .8, "lamp": lambda t: 1.0 if t < 3.0 else 0.0}, look=[(0, (0, 2.6, 1.5)), (3.4, (0, 2.1, 1.1))], cam=Cam(push=.4), snd=[("switch", 3.0, None, .7), ("beep", 3.3, None, .8), ("low_hit", 3.4, None, .7)]),
    Shot(S(1179.4) + .5, "table_top", "low", cam=Cam(push=.12), levels={"lamp": .22, "cold": .35}, aperture=1.6, focus=.60, join="dip.8", sound=[("room", 0, None, .6), ("low_hit", .1, None, .5), ("tension", 0, None, .5), ("rain", 0, None, .35)], things=[flat("letter", .30, .14, .002, 10, struck(t0=-9))]),
]

# these six papers and maps stay sharp while the camera comes nearer (the other shots were already drawn with a fixed distance)
for i in (41, 73, 81, 111, 138, 151):
    sorted(shots, key=lambda q: q.t)[i].focus = (0, 0, .004)

# two shots came in later (the flight in the hook): the others keep the small shake of the hand they were drawn with
for i, q in enumerate(sorted(shots, key=lambda q: q.t)):
    q.more["seed"] = i if i < 5 else 495 + i if i < 7 else i - 2

FILM = dict(id="k02", focus_moves=True, look=dict(bounce=0), audio="data/film3d/films/k02/voice.wav", clean="data/film3d/voice/darkweb.wav", cut=CUT, duration=S(1179.4) + 15, shots=shots, over=[
    title("اعتراف مخترق", "قصة يرويها صاحبها", TI + .3, D0 - .5), note("إعادة تمثيل بالرسوم المتحركة · غُيّرت الأسماء والأوقات", D0 + .4, S(163) - .3),
    label("التسعينيات", "غرفة مراهق مولع بالحواسيب", S(163.0) + .4, S(168) - .4), brand(until=S(1179.4) + .4),
    label("إيمبولز", "خبير في فك التشفير", S(318.6), S(322.6)), word("06:00", S(462.6), S(465.4), x=.16, y=.80, size=110), label("سان فرانسيسكو", "المقهى", S(598.0), S(602.6)), label("إيمبولز", "درس البرمجة وعلوم الحاسوب", S(670.4), S(675.0)), label("توم", "صديق الدراسة", S(807.0), S(811.0)),
    label("حديقة غولدن غيت", "سان فرانسيسكو", S(932.6), S(937.2)), label("بعد سنة", "فلوريدا", S(1003.4), S(1007.8)), word("ماريانا ويب", S(1064.6), S(1068.6), y=.915, size=84), word("لا تذهب للبحث عنه", S(1146.0), S(1147.7) + .4, y=.88, size=90), end(S(1179.4) + 1.2)])
NAME = [(64.87, 66.16), (70.52, 71.49), (183.99, 185.15), (550.20, 551.40)]      # the group's name, in film seconds (heard back: only the name goes away). The owner decides: to mute it, add FILM["mute"] = NAME
