"""k03 « كتاب شمس المعارف » (recording r3, horror_shams). Times S(x) = seconds of the recording.
The book is only a closed object (open: far or blurred, never the subject). The voice of « the girl » has no picture: an empty seat, a road, a lamp, a curtain. The slap and the guard's fall are heard, not seen."""
import os

import kit_k03
from pictures import *
from script import *
from texts import *
from voice import Cut

kit_k03.things()
# left out: greeting and who knows the teller, a threat of suicide, skins and ink of the « four originals », unsourced religious verdicts, killing by sorcery and command of the jinn, dreams and bathroom questions, salt and method (934-1009),
# the words of the Ayat al-Kursi, the teller's name, a shop's brand and a wish to die, how reading summons, the marriage passage, looks of the jinn, offerings, claims on Sulayman (peace be upon him), « like and subscribe »
CUT = Cut([(176.72, 182.42), 0.35, (1019.9, 1025.34), 0.58, (1166.8, 1171.85), 0.35, (1184.85, 1188.75), 5.0, (23.5, 31.2), 0.4, (37.35, 132.05), 0.55, (135.1, 161.0), 0.9, (161.0, 277.02), 0.54, (309.91, 325.5), 0.59,
           (330.94, 372.33), 0.32, (375.85, 383.7), 0.8, (388.95, 456.94), 0.31, (463.1, 504.09), 0.7, (504.09, 547.66), 0.14, (555.95, 579.65), 0.36, (582.21, 646.2), 0.35, (650.6, 661.42), 0.9, (661.42, 729.85), 0.9,
           (729.85, 783.7), 0.6, (783.7, 811.18), 0.5, (811.18, 863.3), 0.3, (863.3, 903.0), 0.5, (903.0, 934.62), 0.65, (1008.7, 1019.5), 0.6, (1019.5, 1045.2), 1.0, (1045.2, 1066.15), 1.3, (1066.15, 1075.25), 0.75,
           (1076.3, 1125.72), 0.4, (1131.95, 1163.02), 0.81, (1163.91, 1166.5), 0.6, (1166.5, 1188.7), 1.9, (1188.7, 1206.64), 0.64, (1213.26, 1287.93), 0.5, (1287.93, 1320.85), 0.4, (1329.65, 1344.95), 0.7, (1368.25, 1400.65), 0.41,
           (1412.76, 1426.6), 0.4, (1450.65, 1475.5), 0.6, (1527.2, 1531.3)], lead=1.6)          # every cut lies in a breath (hear.py); the pauses keep the film times
H, S = CUT.at, (lambda x: CUT.at(x, -1))                         # H: in the hook (the sentences used twice), S: in the story
A_ = lambda n, d: os.environ.get(n, d)   # noqa: E731
HERO, FRIEND, SHOEMAN, BEARD, MOM, FAQIH, GUARD, DOCTOR = "man_hoodie", "man_shirt3", "man_jacket3", "man_old3", "woman_abaya3", "man_old2", "man_jacket", "man_suit2"
DARK_HAIR = {"hair": (.30, .24, .20)}
T0 = H(1188.75) + .55                                            # title
D0 = S(23.5)
at = lambda x, y=None: S(x) - S(y if y is not None else x)   # noqa: E731


# ------------------------------------------------------------------ pictures of this film
def bars(d, x0, y, w, n, h=13, gap=27, col=(92, 98, 110), seed=1):
    """Lines of text one cannot read, right to left."""
    r = np.random.default_rng(seed)
    for i in range(n):
        q = w * (1 if i < n - 1 else .55) * float(r.uniform(.82, 1)); d.rounded_rectangle((x0 + w - q, y + i * gap, x0 + w, y + i * gap + h), 6, fill=col)


def group(seed=1, scroll=26, size=(1024, 640), pop=None):
    """A talk group: names and answers as grey bars, a round head for each; it scrolls. pop = second a new answer lights up."""
    r = np.random.default_rng(seed); P = [(tuple(int(v) for v in r.integers(70, 190, 3)), int(r.integers(1, 4)), bool(r.random() < .3)) for _ in range(30)]

    def f(t):
        y0 = int(t * scroll / 4) * 4; on = pop is not None and t >= pop

        def mk():
            W, H_ = size; im = Image.new("RGB", size, (20, 23, 30)); d = ImageDraw.Draw(im); y = 96 - y0
            for i, (c, n, own) in enumerate(P):
                h = 78 + n * 30; x = W * .10 if own else W * .30; w = W * .60
                if -h < y < H_:
                    d.rounded_rectangle((x, y, x + w, y + h), 20, fill=(38, 58, 84) if own else (36, 40, 50)); d.ellipse((x + w + 14, y + 4, x + w + 66, y + 56), fill=c); bars(d, x + w - 190, y + 18, 160, 1, col=tuple(int(v * .9) for v in c), seed=i); bars(d, x + 40, y + 48, w - 80, n, col=(134, 142, 156), seed=i + 40)
                y += h + 20
            d.rectangle((0, 0, W, 72), fill=(30, 36, 48)); put(d, (W - 90, 16), "مجموعة نقاش", font("key", 34), (214, 220, 230), "ra"); d.ellipse((W - 76, 12, W - 28, 60), fill=(120, 146, 190))
            if on:
                d.rounded_rectangle((W * .12, H_ - 170, W * .90, H_ - 40), 22, fill=(58, 82, 116)); d.ellipse((W * .90 - 74, H_ - 156, W * .90 - 22, H_ - 104), fill=(214, 168, 96)); bars(d, W * .16, H_ - 140, W * .60, 3, col=(206, 214, 226), seed=77)
            return im
        return (f"grp{seed}{size}{y0}{on}", mk)
    return f


def search(text, t0=.5, rate=11, done=None, videos=False, size=(1024, 640)):
    """A search page: the words typed letter by letter; from `done` on grey results (or pictures of videos)."""
    def f(t):
        n = min(max(int((t - t0) * rate), 0), len(text)); q = int(min(max(t - done, 0) * 3, 7)) if done is not None and t >= done else 0

        def mk():
            W, H_ = size; im = Image.new("RGB", size, (226, 229, 234)); d = ImageDraw.Draw(im); y = 40 if q else 250; d.rounded_rectangle((90, y, W - 90, y + 78), 38, fill=(250, 250, 252), outline=(178, 184, 196), width=3); d.ellipse((116, y + 24, 144, y + 52), outline=(96, 104, 120), width=5); d.line((140, y + 48, 154, y + 62), fill=(96, 104, 120), width=6)
            if n:
                put(d, (W - 124, y + 14), text[:n], font("text", 42), (28, 32, 42), "ra")
            for i in range(q):
                if videos:
                    x = W - 90 - 270 - (i % 3) * 292; yy = 160 + (i // 3) * 240; d.rounded_rectangle((x, yy, x + 262, yy + 150), 12, fill=((58, 40, 46), (34, 42, 58), (52, 48, 36))[i % 3]); d.ellipse((x + 104, yy + 48, x + 158, yy + 102), fill=(222, 224, 230)); d.polygon([(x + 124, yy + 62), (x + 124, yy + 88), (x + 146, yy + 75)], fill=(40, 40, 48)); bars(d, x + 10, yy + 164, 250, 2, col=(140, 146, 158), seed=i)
                else:
                    yy = 160 + i * 116; bars(d, W - 90 - 460, yy, 460, 1, h=20, col=(52, 86, 160), seed=i); bars(d, 220, yy + 34, W - 310, 2, col=(142, 148, 160), seed=i + 9)
            return im
        return (f"se{text}{n}{q}{videos}", mk)
    return f


def clock(h=2, m=59, step=None, jump=None):
    """Red figures: h:m, one minute later at `step`; `jump` = minutes that run away each second."""
    def f(t):
        q = h * 60 + m + (1 if step is not None and t >= step else 0) + (int(t * 5) * jump if jump else 0); a, b = q // 60 % 24, q % 60; dot = int(t * 1.0 + .5) % 2 if not jump else 1

        def mk():
            im = Image.new("RGB", (600, 224), (8, 2, 2)); d = ImageDraw.Draw(im); fo = font("mono", 190)
            for x, s in ((36, f"{a:02d}"), (336, f"{b:02d}")):
                d.text((x, 0), s, font=fo, fill=(255, 52, 30))
            if dot:
                [d.rectangle((288, y, 310, y + 24), fill=(255, 52, 30)) for y in (72, 140)]
            return glow(im, 9, .5)
        return (f"ck{a}:{b}{dot}", mk)
    return f


def slip(seed=1):
    """A small sheet written in an elegant hand that nobody can read: waves of ink."""
    def f(t):
        def mk():
            W, H_ = 600, 440; im = paper(W, H_, col=(226, 212, 178), seed=seed, old=.55, folds=1).convert("RGB"); d = ImageDraw.Draw(im); r = np.random.default_rng(seed)
            for i in range(7):
                x, y = W - 60, 62 + i * 50; e = 60 + (float(r.uniform(0, 160)) if i in (3, 6) else 0)
                while x > e:
                    n = int(r.integers(3, 8)); w = 13 * n; T = np.linspace(0, 1, 9 * n); a = 8 + 5 * float(r.random()); P = [(x - w * q, y - a * math.sin(q * n * 3.1 + i) * (.6 + .4 * math.sin(q * 5)) + 5 * q) for q in T]; d.line(P, fill=(58, 34, 26), width=4, joint="curve")
                    for _ in range(int(r.integers(0, 3))):
                        c = x - w * float(r.random()), y + float(r.choice((-19, 17))); d.ellipse((c[0] - 3, c[1] - 3, c[0] + 3, c[1] + 3), fill=(58, 34, 26))
                    x -= w + 17
            return im
        return (f"slip{seed}", mk)
    return f


def slide(t):
    """The picture wall of the congress: a head drawn with one line and waves in it."""
    k = int(t * 6)

    def mk():
        im = Image.new("RGB", (1280, 660), (10, 20, 40)); d = ImageDraw.Draw(im); c = (150, 196, 246); d.arc((470, 90, 810, 450), 150, 400, fill=c, width=7); d.line([(492, 330), (456, 402), (500, 414), (498, 470), (560, 496), (566, 580)], fill=c, width=7, joint="curve"); d.line([(772, 390), (744, 470), (752, 580)], fill=c, width=7, joint="curve")
        for i in range(5):
            P = [(520 + x, 190 + i * 42 + 13 * math.sin(x * .05 + k * .35 + i * 1.3) * math.sin(math.pi * x / 250)) for x in range(0, 251, 6)]; d.line(P, fill=(240, 182, 96), width=5)
        bars(d, 900, 180, 300, 6, h=16, gap=46, col=(70, 104, 150), seed=3); bars(d, 90, 230, 280, 5, h=16, gap=46, col=(70, 104, 150), seed=8); return glow(im, 10, .5)
    return (f"slide{k % 18}", mk)


GP = lambda t: group(3, scroll=40, size=(480, 1032))(t)   # noqa: E731
SHAMS = "شمس المعارف الكبرى"

# ------------------------------------------------------------------ light and sound of the places
LIB = {"day": {"sun": 1, "sky": 1, "lamp": .45}, "dusk": {"sun": (1.1, .52, .22), "sky": (.42, .34, .36), "lamp": flicker(1, .06)}, "night": {"sun": (.02, .034, .07), "sky": (.06, .09, .18), "lamp": flicker(.9, .12)}, "low": {"sun": (.03, .05, .10), "sky": (.09, .13, .26), "lamp": flicker(.30, .25)}}
COURT = {"day": {"sun": 1, "sky": 1, "lamp": .3}, "dusk": {"sun": (.95, .42, .16), "sky": (.55, .46, .56), "lamp": 1}, "night": {"sun": (.030, .06, .17), "sky": (.045, .085, .24), "lamp": flicker(1.5, .06)}}
SAL = {"day": {"sun": 1, "sky": 1, "lamp": .4}, "dusk": {"sun": (1.0, .48, .2), "sky": (.45, .38, .42), "lamp": 1.4}, "night": {"sun": (.02, .034, .07), "sky": (.07, .11, .22), "lamp": flicker(2.4, .05)}}
MED = {"day": {"sun": 1, "sky": 1, "bulb": 1, "lantern": 0}, "late": {"sun": (1.1, .62, .30), "sky": (.8, .7, .75), "bulb": 1.2, "lantern": .4}, "night": {"sun": (.045, .08, .19), "sky": (.10, .16, .36), "bulb": .12, "lantern": flicker(2.2, .10)}}
BED = {"lamp": {"moon": 1, "lamp": 1, "desk": 0, "bulb": 0, "clock": 1, "screen": 0, "dawn": 0}, "desk": {"moon": 1, "lamp": 0, "desk": 1, "bulb": 0, "clock": 1, "screen": 0, "dawn": 0}, "pc": {"moon": 1, "lamp": 0, "desk": .5, "bulb": 0, "clock": 1, "screen": .45, "dawn": 0},
       "dark": {"moon": 1.6, "lamp": 0, "desk": 0, "bulb": 0, "clock": 1, "screen": 0, "dawn": 0}, "bulb": {"moon": .6, "lamp": 0, "desk": 0, "bulb": 1, "clock": 1, "screen": 0, "dawn": .05}, "dawn": {"moon": .3, "lamp": 0, "desk": 0, "bulb": 0, "clock": 1, "screen": 0, "dawn": 1.2}, "day": {"moon": 0, "lamp": 0, "desk": 0, "bulb": 0, "clock": .6, "screen": 0, "dawn": (3.3, 3.0, 2.5)}}
WADI = {"moon": (.95, 1.05, 1.25), "night": (.17, .24, .44), "town": 1.1}
ROAD = {"dawn": {"sky": (.20, .26, .40), "sun": 0, "lamp": 1.5}, "sun": {"sky": (.74, .70, .70), "sun": 1.25, "lamp": .2}, "pale": {"sky": (.44, .48, .60), "sun": .0, "lamp": .9}}
HALL = {"dark": {"stage": 1, "wall": 1, "house": .10, "aisle": 1}, "talk": {"stage": .25, "wall": 1.2, "house": .22, "aisle": 1}, "class": {"stage": .5, "wall": .4, "house": 1.1, "aisle": .4}}
DOC = {"day": .7, "sky": 1, "lamp": 1, "box": 1}

LSEAT, SM, SH, WS = (.35, 1.34), (-1.10, 1.42), (-.12, 1.42), (-1.93, .20)      # library sofa; salon: mother, hero, west sofa
SPOT = (-1.985, .445, .10 + .43 * 3 + .03 + .167)                 # the book in the gap of the shelf
DESK, BEDS = (1.06, .88), (-.98, .62)
CLOCK, LAPTOP, ONDESK = (-.67, 1.61, .56), (1.66, .86, .90), (1.40, .84, .80)      # what is read or looked at must be sharp: the point, not a distance
SEATB = (-.40, .27)                                               # he leaves the other half of the bench free
book = lambda at, rz=0, tilt=(0, 0), **k: Thing("k03_book", at=at, rz=rz, tilt=tilt, **k)   # noqa: E731
lying = lambda x, y, z, rz=0, **k: book((x, y, z + .036), rz, (-90, 0), **k)   # noqa: E731
INROW = book(SPOT, 180)
GATES = lambda a=0: [Thing("k03_gate", at=(.20, -2.98, 0), rz=a), Thing("k03_gate", at=(1.60, -2.98, 0), rz=(lambda t: 180 - val(a, t)))]   # noqa: E731
hold_book = {"hand_r": ("k03_book", "book")}


# grips measured on the poses hold-flashlight (left hand) and idle-talkingphone (right hand)
STICK = np.array([[-.3003, -.9316, .2047, -.0339], [-.4203, -.0634, -.9052, .3473], [.8562, -.3579, -.3725, .1193], [0, 0, 0, 1]])
CALL = Thing("phone", at=(0, 0, 0), on=("mom", "hand_r", np.array([[-.3952, .8967, .1996, -.0379], [-.0338, -.2313, .9723, .1412], [.9180, .3775, .1217, .0225], [0, 0, 0, 1]])))




def make(x, set_, view, lv, bed, snd=(), cam=None, actors=(), things=(), pics=(), **k):
    return Shot(x if k.pop("raw", 0) else S(x) - .2, set_, view, cam=cam or Cam(push=.22), levels=lv, sound=list(bed) + list(snd), actors=list(actors), things=list(things), pics=list(pics), **k)


def lib(x, view="wide", L="day", actors=(), row=True, things=(), lv=None, **k):
    if row and view in ("book", "shelf") and L != "day":              # a little light on the back of the book, as if the lamp found it
        k.setdefault("lamps", [dict(kind="POINT", loc=(-1.30, .30, 1.80), col=(1.0, .62, .32), energy=11 if view == "book" else 4.0, size=.08, dir=(0, 0, -1), angle=170, blend=1.0, group="book")])
    return make(x, "grandfather_library", view, {**LIB[L], **(lv or {})}, [("room", 0, None, .6)] + ([("birds", .4, 5.0, .25)] if L == "day" else [("insects", 0, None, .25)] if L in ("night", "low") else []), actors=actors, things=([INROW] if row else []) + list(things), **{**dict(fog=.35, aperture=.8, focus=actors[0].id if actors else (SPOT if view in ("shelf", "book") else 2.6)), **k})


def court(x, view="court", L="day", actors=(), gate=0, things=(), lv=None, **k):
    return make(x, "riad_courtyard", view, {**COURT[L], **(lv or {})}, [("birds", .2, 7.0, .35), ("room", 0, None, .3)] if L == "day" else [("insects", 0, None, .4)], actors=actors, things=(GATES(gate) if view == "gate" else []) + list(things), **{**dict(fog=.15, aperture=.6, focus=actors[0].id if actors else 4.0), **k})


def sal(x, view="wide", L="day", actors=(), things=(), lv=None, **k):
    return make(x, "salon_moroccan", view, {**SAL[L], **(lv or {})}, [("room", 0, None, .6)] + ([("birds", 1.0, 4.0, .2)] if L == "day" else [("insects", 0, None, .2)]), actors=actors, things=things, **{**dict(fog=.25, aperture=.7, focus=actors[0].id if actors else 3.2), **k})


def med(x, view="shop", L="day", actors=(), things=(), man=True, lv=None, shoe_do="sitting-writing", **k):
    m = [Actor(SHOEMAN, at=(2.40, 1.40, .30) if view == "shop" else (2.42, 1.06, .30), face=-90 if view != "shop" else -102, do=shoe_do if isinstance(shoe_do, (str, list)) else "sit-calm", id="shoeman", look=k.pop("slook", None))] if man and view != "corner" else (k.pop("slook", None), [])[1]
    LV = {**MED[L], **(lv or {})}; LV = {**LV, "bulb": LV.get("bulb", 1) * .42} if view == "inside" and not callable(LV.get("bulb", 1)) else LV
    return make(x, "medina_shoemaker", view, LV, [("crowd", 0, None, .30), ("birds", .5, 5.0, .25)] if L != "night" else [("wind", 0, None, .22), ("insects", 0, None, .3)], actors=list(actors) + m, things=things, **{**dict(fog=.35, aperture=.7, focus=actors[0].id if actors else "shoeman"), **k})


def bed(x, view="wide", L="lamp", actors=(), things=(), lv=None, ck=None, pc_=None, chair=True, **k):
    near = pc_ and view == "desk"; things = list(things) + ([Thing("notebook", at=(1.465, .86, .779), rz=-90, s_=1.12, pics={"face": pc_}, emit={"face": 13.0})] if near else [])      # near the camera the laptop of the plate is coarse: a live one stands over it
    P = [Pic(ck or clock(23, 12), "clock", emit=3.0)] + ([] if near else [Pic(pc_, "laptop", emit=1.15)] if pc_ else [Pic(lambda t: ("blk", lambda: Image.new("RGB", (8, 8), (3, 3, 4))), "laptop", emit=.2)])
    return make(x, "bedroom_medina_house", view, {**BED[L], **(lv or {})}, [("room", 0, None, .5)] + ([("insects", 0, None, .35)] if L != "day" else [("birds", .5, 5, .3)]), actors=actors, things=([Thing("wood_chair", at=(1.06, .88, 0), rz=90)] if chair and view != "clock" else []) + list(things), pics=P, **{**dict(fog=.3, aperture=.7, bounce=.07 if L in ("day", "bulb") else .17, expose=1.0 if L in ("day", "bulb") else 1.32, focus=actors[0].id if actors else (CLOCK if view == "clock" else 3.0)), **k})


def road(x, view="bench", L="dawn", actors=(), things=(), lv=None, **k):
    return make(x, "highway_dawn", view, {**ROAD[L], **(lv or {})}, [("wind", 0, None, .35), ("car", 0, None, .10)] + ([("birds", .5, 6, .2)] if L != "dawn" else []), actors=actors, things=things, **{**dict(fog=.35, aperture=.6, focus=actors[0].id if actors else 12.0), **k})


def wadi(x, view="wide", actors=(), **k):
    return make(x, "wadi_night", view, WADI, [("wind", 0, None, .35), ("insects", 0, None, .5), ("drips", 0, None, .2)], actors=actors, **{**dict(fog=.3, aperture=.6, focus=actors[0].id if actors else 7.0), **k})


def hall(x, view="back", L="talk", actors=(), pic=slide, lv=None, **k):
    return make(x, "conference_hall", view, {**HALL[L], **(lv or {})}, [("room", 0, None, .7)], actors=actors, things=[Thing("k03_mike", at=(0, 4.60, .62))] if view in ("back", "mike") and L != "class" else [], pics=[Pic(pic, "wall", emit=1.6 if L != "class" else .8)], **{**dict(fog=.3, aperture=.6, focus=actors[0].id if actors else 9.0), **k})


def doc(x, view="desk", actors=(), **k):
    return make(x, "doctor_office_medina", view, DOC, [("room", 0, None, .6), ("rain", 0, None, .25)], actors=actors, things=[Thing("office_chair", at=(1.54, .55, 0), rz=-90), Thing("dining_chair", at=(-.12, .22, 0), rz=90), Thing("dining_chair", at=(-.12, .98, 0), rz=90)], **{**dict(fog=.2, aperture=.7, focus=actors[0].id if actors else 3.0), **k})


def tab(x, view="low", things=(), pics=(), snd=(), cam=None, lamp=1.0, cold=.6, **k):
    return Shot(S(x) - .2, "table_top", view, cam=cam or Cam(push=.10, truck=.06), levels={"lamp": lamp, "cold": cold}, sound=[("room", 0, None, .6)] + list(snd), things=list(things), pics=list(pics), **{**dict(aperture=1.3 if view == "low" else .8, focus=.72 if view == "low" else (0, .02, .004)), **k})


def on_map(x, pic, snd=(), cam=None, **k):
    return Shot(S(x) - .2, "table_top", "flat", cam=cam or Cam(push=.10), levels={"lamp": .5, "cold": .8}, sound=[("room", 0, None, .5)] + list(snd), aperture=.5, focus=(0, .02, .004), pics=[Pic(pic, at=(0, .02, .004), size=(1.02, .574), tilt=(-90, 0), emit=2.0)], **k)


flat = lambda n, x, y, z=.002, rz=0.0, pic=None, part="face", **k: Thing(n, at=(x, y, z), tilt=(-90, 0), rz=rz, pics={part: pic} if pic else {}, **k)   # noqa: E731
hero = lambda at, face=0, do="stand-calm", **k: Actor(HERO, at=at, face=face, do=do, id="hero", **k)   # noqa: E731
cap = lambda at, face=0, do="stand-calm", **k: Actor("man_hoodie_up", at=at, face=face, do=do, id="hero", **k)   # noqa: E731   the night walk: "a black jacket and a black cap"
brown = lambda at, face=0, do="stand-calm", **k: Actor("k03_hero_hands", at=at, face=face, do=do, id="hero", **k)   # noqa: E731   the morning with the brown hands
mom = lambda at, face=0, do="stand-calm", **k: Actor(MOM, at=at, face=face, do=do, id="mom", **k)   # noqa: E731
friend = lambda at, face=0, do="stand-calm", **k: Actor(FRIEND, at=at, face=face, do=do, id="friend", **k)   # noqa: E731
beard = lambda at, face=0, do="stand-calm", **k: Actor(BEARD, at=at, face=face, do=do, id="beard", tint=DARK_HAIR, scale=1.07, **k)   # noqa: E731
faqih = lambda at, face=0, do="stand-calm", **k: Actor(FAQIH, at=at, face=face, do=do, id="faqih", **k)   # noqa: E731
HEAD = lambda x, y, z=1.55: (x, y, z)   # noqa: E731


def lorry(x0=26, v=5.4, y=33.7, turn=None, load=True, near=False):
    """The lorry drives towards -x; from `turn` on it falls on its side and slides on a little."""
    if turn is None:
        return [Thing("k03_lorry" if load else "k03_lorry_empty", at=lambda t: (x0 - v * t, y, 1.6), rz=-90, emit={"lights": 14, "tail": 5}, blob=((0, 2.6, -.03, 1.7), (0, 0, -.03, 1.6), (0, -2.6, -.03, 1.7)) if near else ())]
    xt = x0 - v * turn; k = lambda t: min(max((t - turn) / 1.25, 0), 1) ** 1.8   # noqa: E731
    return [Thing("k03_lorry", at=lambda t: (x0 - v * min(t, turn) - 3.4 * (1 - math.exp(-max(t - turn, 0) * 1.1)), y - .5 * k(t), 1.6 + 1.25 * k(t)), rz=lambda t: -90 + 9 * k(t), tilt=lambda t: (0, -88 * k(t)), emit={"lights": 14, "tail": 5})]


def wreck():
    """The lorry after its fall: on its side across the near lane, its sand on the road; a wheel's dust is long gone."""
    return [Thing("k03_lorry_empty", at=(-2.4, 33.2, 2.85), rz=-81, tilt=(0, -88), emit={"lights": 6, "tail": 3}), Thing("k03_sand", at=(-1.2, 35.4, 1.6), rz=-70)]


def crowd(k):
    """People who came from their cars; the driver sits on the rail, unhurt."""
    P = [("man_shirt2", (2.5, 32.5), 100), ("man_jacket2", (2.3, 33.8), 90), ("man_thobe2", (.35, 32.05), 110), ("woman_scarf2", (3.5, 32.35), 100), ("man_shirt4", (1.35, 34.4), 80)]; D = (1.55, 32.75)
    A = [Actor(n, at=((x + 3.0 + .4 * i, y, 1.6) if k == 1 else (x, y, 1.6)), face=-90, do=[(0, "walk", (x, y)), (3.4, ("idle-talking", "idle-listening", "stand-calm")[i % 3])] if k == 1 else ("idle-listening", "idle-talking", "stand-calm")[i % 3], id=f"c{i}", look=(D[0], D[1], 2.9)) for i, (n, (x, y), f) in enumerate(P)]
    A.append(Actor("man_jacket", at=(*D, 1.6), face=70, do="stand-calm" if k == 1 else [(0, "idle-talking")], id="driver", look=(2.5, 32.5, 3.0) if k < 3 else [(0, (2.5, 32.5, 3.0)), (1.2, (2.1, 31.9, 3.0))]))
    if k > 1:
        A.append(hero((2.05, 31.95, 1.6), -30, "stand-calm" if k == 2 else [(0, "stand-calm"), (2.4, "reject")], look=(D[0], D[1], 3.0)))
    return A


BOOKW = word(SHAMS, .25, 2.9, y=.80, size=104, col=(240, 214, 160))
hook = [
    lib(0.0, "wide", "low", raw=1, actors=[hero((.55, -.75), -120, [(0, "walk-cautious", (-1.05, .10))], look=SPOT)], cam=Cam(push=.35, hand=.4), snd=[("dread", 0, None, .5), ("steps", .3, 3.6, .5)], expose=1.25),
    lib(H(179.2) - .2, "book", "low", raw=1, cam=Cam(push=.26, hand=.5), snd=[("dread", 0, None, .6), ("low_hit", .1, None, .6), ("heartbeat", .6, 2.6, .5)], aperture=1.0, expose=1.3),
    bed(H(1020.0) - .2, "wide", "bulb", raw=1, actors=[hero((-.15, -.35), 60, "stand-look-down", look=[(0, (1.4, .8, .8)), (2.1, "camera")])], lv={"bulb": lambda t: 1.0 if t < 2.05 else 0.0}, cam=Cam(push=.2, hand=.6), snd=[("tension", 0, 2.0, .5), ("power_down", 1.95, 1.2, .8)]),
    bed(H(1022.6), "door", "dark", raw=1, actors=[hero((.35, -.35), 0, "stand-calm", look=[(0, (1.0, -2, 1.3)), (1.4, (-1.0, .6, 1.4))])], cam=Cam(push=.35, hand=1.0), snd=[("breath", .1, 2.6, .6), ("heartbeat", .3, 2.5, .6)], lv={"moon": 2.4}, expose=2.1),
    road(H(1166.8) - .2, "face", "dawn", raw=1, actors=[hero(SEATB, 180, "sit-calm", lift=.0, look=[(0, (0, 4, .6)), (2.0, (1.6, 1.2, 1.1))])], cam=Cam(push=.25, hand=.5), snd=[("dread", 0, None, .5), ("breath", 1.6, 2.0, .5)]),
    road(H(1170.4), "back", "dawn", raw=1, actors=[hero(SEATB, 180, "sit-calm", look=(-4, 30, 2))], things=lorry(24), cam=Cam(push=.3, hand=.4), snd=[("tension", 0, None, .6), ("car", 0, None, .35)]),
    road(H(1184.85) - .2, "road", "dawn", raw=1, things=lorry(16), cam=Cam(push=.8, zoom=(.9, .62), hand=.6), snd=[("tension", 0, None, .8), ("low_hit", .9, None, .6), ("low_hit", 2.1, None, .7), ("reverse", 2.6, 1.6, .8)], focus=20.0),
    lib(T0, "shelf", "low", raw=1, cam=Cam(push=.5), lv={"lamp": failing(.35)}, join="dip.4", snd=[("low_hit", .3, None, .7), ("silence", 0, .5, 1)], expose=.55, aperture=1.6),
]

shots = hook + [
    # ---- before the story: not mine, do not search for the book
    tab(23.7, "low", [lying(.06, .06, 0, 16), Thing("k03_glass", at=(-.12, .14, 0))], lamp=.8, cold=.7, join="dip.5", snd=[("tick", .3, 5.0, .3)]),
    tab(28.0, "top", [flat("phone", .0, .02, .006, -6, group(3, scroll=46, size=(480, 1032)), emit={"face": 5.5})], lamp=.45, cam=Cam(zoom=(.42, .34), aim=(0, .02), hand=.4), snd=[("beep", .5, None, .3)]),
    lib(37.4, "shelf", "night", cam=Cam(push=-.35, start=(0, 0, .45)), snd=[("dread", 0, None, .35)]),
    lib(41.3, "book", "low", cam=Cam(push=.12, truck=.05), snd=[("dread", 0, None, .4), ("low_hit", .2, None, .4)]),
    # ---- summer, the shoemaker
    med(45.2, "lane", "day", man=False, actors=[hero((-.35, 7.6), 0, [(0, "walk-relaxed", (-.30, .6))]), friend((.42, 7.4), 0, [(0, "walk-relaxed", (.38, .4))], look=(-.3, 3, 1.6))], cam=Cam(push=.5), snd=[("steps", .1, 7.5, .5)]),
    court(53.2, "court", "day", actors=[hero((-.35, .55), 60, "sit-cross-legged", look=(.7, .5, .9)), friend((.75, .35), -75, "sit-cross-legged", look=(-.3, .5, .9))], things=[Thing("k03_glass", at=(.18, .20, .012)), Thing("k03_glass", at=(.02, .72, .012))], cam=Cam(push=.4)),
    med(59.2, "corner", "day", actors=[friend((.35, -.6), 180, [(0, "walk-injured", (.25, 2.6))], look=(.3, 3, .1)), hero((-.55, -.2), 180, [(0, "walk-relaxed", (-.60, 2.7))], look=(.3, 1.5, .4))], cam=Cam(push=.3), snd=[("steps", .1, 5.0, .5)]),
    med(64.6, "shop", "day", actors=[hero((-.42, 2.9), 0, [(0, "walk-relaxed", (-.16, 1.80)), (2.2, "stand-calm", {"face": 65})], look=[(1.8, (2.4, 1.1, 1.3))]), friend((.35, 3.6), 0, [(0, "walk-injured", (.62, .95)), (3.6, "idle-talking", {"face": 85})], look=[(2.4, (2.4, 1.1, 1.3))])], slook=[(1.6, (.7, 1.3, 1.6))], shoe_do=[(0, "sitting-writing"), (2.2, "sitting-idle")], cam=Cam(push=.3)),
    med(69.4, "bench", "day", man=False, things=[Thing("k03_shoe", at=(1.66, 1.34, .79), rz=-70)], cam=Cam(push=.16, truck=.05), snd=[("cloth", .1, 1.0, .4)], focus=(1.66, 1.30, .82)),
    med(73.3, "lane", "late", man=False, actors=[hero((-.38, 6.0), 0, [(0, "walk-relaxed", (-.35, 1.9))], look=[(3.2, (.8, 1.1, 1.6))]), friend((.30, 6.3), 0, [(0, "walk-relaxed", (.26, 2.2))]), beard((.72, 1.05), 78, "idle-talking", look=(2.4, 1.1, 1.3))], cam=Cam(start=(.1, 0, 1.2), push=.4), snd=[("steps", .1, 5.0, .5)]),
    med(81.1, "shop", "late", actors=[beard((.72, 1.15), 78, "idle-talking", look=(2.4, 1.1, 1.3))], slook=(.8, 1.15, 1.75), shoe_do="sitting-idle", cam=Cam(start=(.15, .05, .7), push=.25), focus="beard"),
    med(88.0, "inside", "late", actors=[beard((.62, .92), 80, "idle-talking", look=(2.4, 1.1, 1.3))], slook=(.7, .95, 1.75), shoe_do="sitting-talking", cam=Cam(push=.15), focus="beard"),
    med(93.0, "shop", "late", actors=[hero((.62, .72), 72, "idle-talking", look=(2.4, 1.1, 1.3)), beard((.48, 1.95), 62, "idle-foldarms", look=(.6, .8, 1.5))], slook=[(0, (.7, .8, 1.5)), (2.2, (.5, 1.9, 1.7)), (3.6, (.7, .8, 1.5))], shoe_do=[(0, "sitting-talking")], cam=Cam(push=.25, truck=.08)),
    Shot(S(100.2) - .2, "cafe_window", "table", cam=Cam(push=.25), levels={"bulbs": .8, "sky": (1.25, 1.10, .86), "day": (1.5, 1.22, .82)}, sound=[("room", 0, None, .7), ("city", 0, None, .3)], fog=.15, aperture=.7, focus="hero",
         actors=[hero((.10, 1.55), 90, "sitting-idle", look=(1.4, 1.5, 1.2)), friend((1.40, 1.55), -90, "sitting-talking", look=(.1, 1.5, 1.2))], things=[Thing("dining_chair", at=(.08, 1.55, 0), rz=90), Thing("dining_chair", at=(1.42, 1.55, 0), rz=-90), Thing("cup", at=(.48, 1.42, .755)), Thing("cup", at=(1.02, 1.66, .755))]),
    med(106.0, "corner", "late", actors=[hero((.05, -4.6), 180, [(0, "walk-relaxed", (.0, -1.2)), (4.0, "stand-calm", {"face": 160})], look=[(2.2, (.9, 1.0, 1.7))]), friend((-.62, -4.9), 180, [(0, "walk-relaxed", (-.6, -1.5)), (4.0, "stand-calm", {"face": 150})], look=[(2.8, (.9, 1.0, 1.7))]), beard((.70, 1.05), 82, "idle-talking", look=(2.4, 1.1, 1.3))], cam=Cam(push=.3), focus="beard"),
    med(113.0, "inside", "late", actors=[beard((.66, .92), 80, "angry", look=[(0, (2.4, 1.1, 1.3)), (2.4, (-.8, -1.2, 1.5)), (3.8, (2.4, 1.1, 1.3))])], slook=(.7, .95, 1.75), shoe_do="sit-calm", cam=Cam(push=.2, hand=.8), focus="beard", snd=[("tension", 0, None, .4)]),
    med(121.2, "shop", "late", actors=[beard((.70, 1.45), 70, "insult", look=(2.4, 1.1, 1.3))], slook=(.8, 1.4, 1.75), shoe_do="sit-calm", cam=Cam(start=(.45, 0, 1.1), push=.25, hand=.6), focus="shoeman", snd=[("tension", 0, None, .5)]),
    med(126.2, "inside", "late", actors=[beard((.62, .92), 80, [(0, "angry"), (1.7, "overhandthrow")], look=(2.4, 1.1, 1.2))], slook=(.7, .95, 1.7), shoe_do="sit-calm", cam=Cam(start=(.06, 0, .12), push=.12, hand=1.0), focus="beard", snd=[("tension", 0, None, .6), ("whoosh", 2.6, .6, .5)],
        things=[book(lambda t: tuple(np.array((.92, .98, 1.55)) + (np.array((1.72, 1.22, .86)) - np.array((.92, .98, 1.55))) * min(max((t - 2.75) / .5, 0), 1)), lambda t: 100 + 160 * max(t - 2.75, 0), lambda t: (-150 * min(max(t - 2.75, 0), .5), 0), show=lambda t: 2.75 < t)]),
    med(130.0, "bench", "late", man=False, things=[lying(1.70, 1.26, .79, 66)], cam=Cam(push=.14, hand=.9), focus=(1.70, 1.22, .84), snd=[("door_slam", .0, .5, .6), ("low_hit", .05, None, .5)]),
    med(135.3, "corner", "late", actors=[beard((.55, -2.6), 180, [(0, "jog", (.15, 9.0))])], cam=Cam(push=-.2, hand=.9), snd=[("run", .0, 2.2, .7), ("cloth", .2, 1.4, .5)], focus=3.4),
    med(137.6, "shop", "late", actors=[hero((.25, .35), 80, "stand-calm", look=(2.4, 1.1, 1.3)), friend((.35, 1.95), 60, "stand-calm", look=(2.4, 1.1, 1.3))], slook=(1.7, 1.25, .85), shoe_do="sit-desk-read", things=[lying(1.70, 1.26, .79, 66)], cam=Cam(start=(.3, .02, .8), push=.35), focus="shoeman"),
    med(143.6, "inside", "late", actors=[hero((.55, .80), 80, "stand-calm", look=[(0, (2.4, 1.1, 1.3)), (2.5, (1.7, 1.2, .8))])], slook=(1.7, 1.25, .85), shoe_do="sit-calm", things=[lying(1.70, 1.26, .79, 66)], cam=Cam(push=.10, truck=-.06), focus="hero"),
    med(149.6, "bench", "late", man=False, things=[lying(1.76, 1.36, .79, 66), Thing("k03_shoe", at=(1.62, 1.06, .79), rz=-70, show=lambda t: t < 3.4)], cam=Cam(start=(-.10, 0, .12), push=.10), focus=(1.65, 1.0, .82), snd=[("coins", .5, 1.0, .6), ("cloth", 3.0, .8, .4)]),
    med(154.6, "lane", "late", man=False, actors=[hero((-.30, 1.2), 0, [(0, "walk-relaxed", (-.42, -3.6))], look=[(0, None), (3.0, (.4, -8, 1.4))]), friend((.40, 1.5), 0, [(0, "walk-relaxed", (.36, -3.2))])], cam=Cam(push=-.2), snd=[("steps", .1, 6.0, .5)]),
    # ---- the grandfather's library
    hall(161.2, "seat", "class", actors=[hero((-.93, -1.41 + .04), 180, "sit-desk-read", lift=.05, look=(0, 4, 1.4)), Actor("man_shirt2", at=(.31, -1.37), face=180, do="sit-calm", lift=.05, id="s1"), Actor("man_teen", at=(-.31, -.32), face=180, do="sit-calm", lift=.05, id="s2"), Actor("woman_scarf2", at=(1.55, -.32), face=180, do="sit-desk-read", lift=.05, id="s3")], join="dip.6", cam=Cam(push=.25)),
    lib(165.3, "wide", "day", actors=[hero((.35, -.30), -110, [(0, "walk-relaxed", (-1.10, -.15)), (2.6, "interact", {"face": -95})], look=[(1.0, (-2, -.2, 1.6))])], cam=Cam(push=.4), snd=[("steps", .1, 2.2, .4), ("paper", 3.0, .8, .4)]),
    lib(171.2, "shelf", "day", actors=[hero((-1.36, 1.05), -85, "interact", look=[(0, (-2, 1.2, 1.7)), (2.8, SPOT)])], cam=Cam(push=.2, truck=-.08), snd=[("paper", .4, .8, .5), ("paper", 2.0, .8, .4)]),
    lib(176.8, "book", "dusk", cam=Cam(push=.30), snd=[("dread", 0, None, .5), ("low_hit", .3, None, .5)], aperture=1.1),
    lib(182.6, "shelf", "dusk", row=False, actors=[hero((-1.30, .62), -98, "hold-letter", look=(-1.62, .55, 1.25), hold=hold_book)], cam=Cam(start=(-.25, 0, .55), push=.2), snd=[("cloth", .2, .8, .4)]),
    med(188.6, "bench", "late", man=False, things=[lying(1.70, 1.26, .79, 66)], cam=Cam(start=(.05, 0, .22), push=.12, hand=.8), focus=(1.70, 1.22, .84), snd=[("reverse", 0, .8, .4), ("dread", 0, None, .5)], expose=.8),
    lib(194.2, "wide", "dusk", row=False, actors=[hero((-1.05, .35), 65, "hold-letter", look=(-.8, .2, 1.2), hold=hold_book)], cam=Cam(push=.35, start=(-.2, 0, .5)), snd=[("dread", 0, None, .4)]),
    lib(204.0, "table", "dusk", row=False, actors=[hero(LSEAT, 0, "sit-desk-read", lift=-.03, look=(.36, 1.0, .5))], things=[lying(.36, 1.06, .53, 4)], cam=Cam(push=.3, aim=(0, .16)), snd=[("cloth", .2, 1.0, .4)]),
    lib(209.6, "table", "day", row=True, actors=[Actor("man_old", at=(1.05, 1.36), face=-12, do="sit-calm", id="grandpa", lift=-.03, look=(.7, .3, .7))], lv={"sun": .45}, cam=Cam(start=(.15, .05, .15), aim=(0, .14), push=.2), focus="grandpa", aperture=.9, snd=[("birds", .3, 5, .3)]),
    lib(216.2, "wide", "dusk", row=False, actors=[hero(LSEAT, 0, "sit-desk-read", lift=-.03, look=(.36, 1.0, .5))], things=[Thing("k03_open", at=(.36, 1.0, .60))], cam=Cam(push=.4, start=(-.35, 0, .4)), snd=[("paper", .1, 1.0, .6)]),
    lib(223.2, "table", "dusk", row=False, actors=[hero(LSEAT, 0, "sit-desk-read", lift=-.03, look=[(0, (.36, 1.0, .5)), (2.6, (-1.9, .4, 1.6))])], things=[Thing("k03_open", at=(.36, 1.0, .60))], cam=Cam(start=(.30, .04, .40), aim=(0, .20), push=.15)),
    tab(228.0, "low", [flat("note", -.04, .02, .002, 14, slip(3)), flat("note", .10, .09, .001, -18, slip(5)), flat("note", -.16, .13, .0005, 32, slip(8))], snd=[("paper", .2, 1.0, .5)], cam=Cam(push=.12, truck=-.06)),
    court(235.6, "court", "night", actors=[hero((-.05, 3.4), 0, [(0, "walk-relaxed", (.55, -.4))], look=[(1.6, (.6, -.5, 1.0))], hold=hold_book)], cam=Cam(push=.3), snd=[("steps", .1, 4.0, .5)]),
    bed(240.2, "desk", "pc", actors=[hero(DESK, 90, "sit-desk-type", look=(1.7, .86, .95))], pc_=search(SHAMS, t0=.6, rate=8), cam=Cam(push=.35), snd=[("typing", .4, 2.8, .6)]),
    bed(244.0, "desk", "pc", chair=False, pc_=search(SHAMS, t0=-9, done=.4), lv={"screen": .22, "desk": .8}, cam=Cam(start=(.32, -.06, 1.05), push=.45, zoom=(.62, .50)), snd=[("beep", .3, None, .3), ("tension", 0, None, .4)], focus=LAPTOP),
    bed(250.8, "wide", "pc", actors=[hero(DESK, 90, "sit-calm", look=(1.7, .86, .95))], pc_=search(SHAMS, t0=-9, done=-9), cam=Cam(aim=(.32, 0), push=.3, start=(-.2, 0, .3)), snd=[("dread", 0, None, .4)]),
    bed(255.2, "front", "pc", actors=[hero(DESK, 90, "sit-desk-type", look=(1.7, .86, .95))], pc_=search(SHAMS, t0=-9, done=.2, videos=True), cam=Cam(push=.12, truck=.05), snd=[("typing", .2, 3.0, .5)]),
    bed(260.4, "desk", "pc", chair=False, pc_=search(SHAMS, t0=-9, done=-9, videos=True), lv={"screen": .22, "desk": .8}, cam=Cam(start=(.32, -.06, 1.25), push=.25, zoom=(.60, .52), hand=.5), snd=[("hum", 0, None, .4)], focus=LAPTOP),
    bed(264.4, "door", "pc", actors=[hero((.55, .15), 0, [(0, "walk-cautious", (.35, -.7)), (2.4, "stand-look-down")], look=[(2.0, (1.4, .6, .8))])], cam=Cam(push=.25), snd=[("steps", .1, 1.6, .4)]),
    tab(268.4, "low", [lying(.04, .06, 0, -12)], lamp=.9, cold=.8, snd=[("dread", 0, None, .4), ("tick", .5, 7, .3)], cam=Cam(push=.16, truck=.08)),
    # ---- why is it in our house
    court(310.2, "court", "night", cam=Cam(push=.5), snd=[("dread", 0, None, .3)], focus=5.0),
    lib(315.0, "shelf", "night", row=False, cam=Cam(push=.3), snd=[("dread", 0, None, .4)]),
    road(318.2, "campus", "sun", actors=[hero((-2.4, -.45), 60, [(0, "walk-relaxed", (1.6, -1.9))])], cam=Cam(push=.4), snd=[("steps", .1, 4.0, .4)]),
    hall(321.8, "rows", "class", actors=[hero((-.31, .69), 180, "sit-calm", lift=.05, look=[(0, (-.3, 1.8, .5))]), Actor("man_shirt2", at=(.93, .69), face=180, do="sit-desk-read", lift=.05, id="s1"), Actor("man_teen", at=(-.93, -.36), face=180, do="sit-calm", lift=.05, id="s2"), Actor("woman_scarf2", at=(1.55, -.36), face=180, do="sit-desk-read", lift=.05, id="s3")], cam=Cam(start=(.2, 0, .5), push=.4), focus="hero", aperture=1.0),
    court(331.0, "gate", "dusk", gate=keys((0, 0), (1.2, -88)), actors=[hero((.90, -4.2), 180, [(.7, "walk-relaxed", (.55, -.3))])], cam=Cam(push=.3), snd=[("door", .1, 1.2, .6), ("steps", 1.0, 3.6, .5)]),
    sal(336.2, "sofa", "dusk", actors=[hero(SH, -38, "sitting-talking", lift=-.05, look=(-1.1, 1.35, 1.15)), mom(SM, 38, "sitting-idle", lift=-.05, look=(-.1, 1.35, 1.2))], cam=Cam(push=.25)),
    sal(341.6, "wide", "dusk", actors=[mom(SM, 38, "sitting-talking", lift=-.05, look=(-.1, 1.35, 1.2)), hero(SH, -38, "sitting-idle", lift=-.05, look=(-1.1, 1.35, 1.15))], cam=Cam(push=.35)),
    lib(346.4, "wide", "day", actors=[Actor("man_suit3", at=(-1.12, .35), face=-90, do="hold-letter", id="e1", look=(-1.5, .35, 1.2), hold={"hand_r": ("book", "book")}), Actor("man_jacket2", at=(-1.05, 1.05), face=-125, do="idle-listening", id="e2", look=(-1.4, .4, 1.3))], cam=Cam(push=.35, start=(-.2, 0, .2)), snd=[("paper", .6, 1.0, .5)]),
    lib(351.2, "shelf", "day", actors=[Actor("man_jacket2", at=(-1.30, .95), face=-95, do=[(0, "interact"), (2.6, "confused")], id="e2", look=[(0, SPOT), (2.8, (-1.0, .2, 1.6))])], cam=Cam(push=.18), snd=[("paper", .3, 1.0, .5)]),
    sal(356.4, "door", "day", actors=[Actor("man_suit", at=(1.35, -.72), face=-70, do="idle-talking", id="m1", look=(-.2, -.2, 1.5), hold={}), mom((-.60, -.70), 92, "idle-listening", look=(1.3, -.7, 1.6)), Actor("man_jacket3", at=(1.72, .05), face=-80, do="stand-suitcase", id="m2", look=(0, 0, 1.4), hold={"hand_r": "suitcase"})], cam=Cam(push=.25), focus="m1", expose=.8),
    sal(362.2, "wide", "day", actors=[mom((-.55, -.55), 100, [(0, "reject")], look=(.9, -.7, 1.6)), Actor("man_suit", at=(1.20, -.35), face=-100, do="idle-listening", id="m1", look=(-.5, -.5, 1.5))], cam=Cam(push=.3, start=(-.3, 0, .2)), focus="mom"),
    lib(369.6, "book", "dusk", cam=Cam(push=.14, truck=-.05), snd=[("dread", 0, None, .4)]),
    lib(376.0, "door", "night", actors=[hero((-.25, -.40), -95, [(0, "stand-calm"), (4.6, "walk-cautious", (-.75, .05))], look=SPOT)], cam=Cam(push=.3), snd=[("tick", .2, 7, .35), ("steps", 4.8, 2.0, .4)]),
    # ---- fifteen days
    bed(389.2, "door", "day", actors=[hero((1.05, -3.0), 180, [(.4, "walk-relaxed", (.45, -.2))], look=[(1.6, (1.5, .8, .8))])], cam=Cam(push=.25), snd=[("steps", .4, 3.4, .5), ("door", .1, 1.0, .4)], join="dip.6"),
    hall(395.4, "back", "class", actors=[], pic=lambda t: ("blk2", lambda: Image.new("RGB", (8, 8), (26, 32, 40))), cam=Cam(push=.5), lv={"house": keys((0, .9), (3.6, .12)), "stage": 0, "wall": 0}, expose=1.35, snd=[("switch", 1.2, None, .5)]),
    bed(400.2, "desk", "desk", actors=[hero(DESK, 90, "sit-calm", look=(1.45, .7, .8))], things=[lying(1.40, .52, .77, 86, id="kb"), flat("letter", 1.38, 1.05, .772, 80)], cam=Cam(push=.25), snd=[("paper", .3, 1.0, .5), ("chair", .1, .8, .4)]),
    bed(405.8, "wide", "desk", actors=[hero(DESK, 90, "sit-desk-read", look=(1.4, .8, .78))], things=[Thing("k03_open", at=(1.40, .86, .785), rz=90)], cam=Cam(aim=(.32, 0), push=.35, start=(.0, 0, .3)), snd=[("paper", .2, 1.0, .5), ("dread", 0, None, .3)]),
    bed(411.6, "front", "desk", actors=[hero(DESK, 90, "sit-desk-read", look=[(0, (1.4, .8, .78)), (2.4, (1.4, 1.0, .78)), (4.0, (1.4, .7, .78))])], things=[Thing("k03_open", at=(1.40, .86, .785), rz=90)], cam=Cam(push=.14), snd=[("paper", 1.6, .8, .5), ("tick", .2, 6, .35)]),
    bed(417.6, "window", "lamp", actors=[hero((.22, .95), -20, [(0, "confused"), (3.6, "stand-look-down")], look=(.3, -.2, .8))], cam=Cam(push=.25), expose=1.5),
    tab(424.4, "top", [flat("note", -.09, .05, .002, 8, slip(3)), flat("note", .10, .03, .0015, -10, slip(11)), flat("note", .01, -.10, .001, 3, slip(8))], lamp=1.05, cam=Cam(rise=-.06, truck=.05), snd=[("paper", .2, .8, .5), ("paper", 3.4, .8, .4)]),
    bed(432.4, "front", "desk", actors=[hero(DESK, 90, "sit-desk-read", look=(1.4, .8, .78))], things=[Thing("k03_open", at=(1.40, .86, .785), rz=90), flat("note", 1.30, .50, .776, 70, slip(5)), flat("note", 1.52, 1.16, .776, 100, slip(8))], lv={"desk": flicker(1, .15)}, cam=Cam(start=(.05, .03, .1), push=.12), snd=[("paper", .8, .8, .4)]),
    bed(438.4, "window", "desk", actors=[hero(DESK, 90, "sit-desk-read", look=(1.4, .8, .78))], things=[Thing("k03_open", at=(1.40, .86, .785), rz=90)], ck=clock(20, 0, jump=27), lv={"dawn": lambda t: (1.6 * (.5 - .5 * math.cos(t * 2.1)) ** 2,) * 3, "desk": lambda t: .35 + .65 * (.5 + .5 * math.cos(t * 2.1)), "moon": .8}, cam=Cam(push=.35), expose=1.35, snd=[("tick", 0, 6.0, .6)]),
    bed(444.4, "door", "lamp", actors=[hero((.65, -.95), 10, "idle-talking", look=(1.05, -2.1, 1.5)), mom((1.10, -2.55), 180, "idle-listening", look=(.65, -.9, 1.55))], lv={"bulb": .35}, cam=Cam(push=.2), focus="mom"),
    bed(450.2, "desk", "desk", actors=[hero(DESK, 90, "sit-calm", look=[(0, (1.4, .8, .78)), (3.0, (.2, -.6, 1.2))])], things=[lying(1.40, .84, .77, 88)], lv={"desk": failing(1.0, seed=4), "moon": 1.7}, cam=Cam(start=(-.2, .06, .1), push=.35, hand=.6), snd=[("dread", 0, None, .6)]),
    tab(463.3, "low", [lying(.02, .07, 0, 20)], lamp=flicker(.8, .3), cold=.7, cam=Cam(push=.2, truck=-.08), snd=[("dread", 0, None, .4)]),
    lib(469.6, "table", "night", row=False, actors=[faqih((1.62, .42), -80, "sit-calm", lift=-.03, look=(1.1, .1, .5)), Actor("man_jacket2", at=(.55, 1.10), face=10, do="sitting-idle", lift=-.03, id="m2", look=(1.5, .0, 1.1))], cam=Cam(push=.25, aim=(0, .15)), focus="m2"),
    lib(477.4, "shelf", "low", cam=Cam(push=.45), snd=[("dread", 0, None, .5)]),
    bed(484.7, "cupboard", "lamp", actors=[hero((-.20, -.20), 140, "hold-letter", look=(-.0, .1, 1.1), hold=hold_book)], cam=Cam(push=.3), expose=1.4),
    lib(490.2, "door", "dusk", row=False, actors=[hero((1.0, -1.05), -120, [(0, "walk-relaxed", (-.72, -.10))], look=SPOT, hold=hold_book)], cam=Cam(push=.2), snd=[("steps", .1, 3.6, .5)]),
    lib(495.2, "shelf", "dusk", row=False, actors=[hero((-1.34, .98), -120, "interact", look=SPOT)], things=[book(lambda t: (-1.62 - .365 * ease((t - .3) / 1.6), .445, SPOT[2]), 180)], cam=Cam(start=(-.1, 0, .2), push=.2), snd=[("cloth", .3, .8, .4), ("paper", 1.6, .6, .4)]),
    # ---- the hands
    court(504.4, "court", "dusk", actors=[hero((-.05, 3.95), 0, "sit-calm", lift=0, look=(-.3, 2.5, .3))], cam=Cam(start=(-.6, -.1, 1.2), push=.6)),
    bed(509.4, "clock", "dark", ck=clock(4, 17, jump=53), cam=Cam(push=.22), snd=[("tick", 0, 5, .6)]),
    sal(514.2, "wide", "dusk", actors=[hero(WS, 90, "sit-calm", lift=-.05, look=(-1.0, .3, .3)), mom((-.5, 1.42), 10, "sitting-talking", lift=-.05, look=(.55, 1.2, 1.1)), Actor("woman_scarf2", at=(.70, 1.42), face=-10, do="sitting-idle", lift=-.05, id="aunt", look=(-.5, 1.2, 1.1))], cam=Cam(push=.35), focus="hero"),
    bed(523.5, "bed", "dawn", actors=[brown(BEDS, 90, "sit-calm", lift=.05, lean=9, look=(-.55, .6, .75))], ck=clock(6, 40), cam=Cam(push=.3, aim=(0, .12)), snd=[("breath", 1.6, 3.0, .5), ("dread", 1.2, None, .4)]),
    court(529.2, "tap", "day", actors=[brown((-2.08, .60), -90, "interact", lean=8, look=(-2.6, .62, .75))], cam=Cam(push=.15, aim=(0, .12)), snd=[("splash", .3, 1.0, .5), ("splash", 1.8, 1.0, .5), ("drips", 0, None, .6)]),
    sal(532.4, "door", "day", actors=[brown((.35, -.55), 60, "hold-letter", look=(.7, -.5, 1.2)), mom((1.22, -.75), -95, "confused", look=(.5, -.6, 1.2))], cam=Cam(push=.3), focus="mom"),
    sal(536.4, "tea", "day", actors=[mom(SM, 40, "sitting-idle", lift=-.05, look=(-.1, 1.35, 1.0)), hero(SH, 0, "sit-calm", lift=-.05, look=(-.1, .6, .5))], cam=Cam(push=.25), focus="mom"),
    sal(540.6, "wide", "dusk", actors=[mom((.55, -.35), 200, "idle-talkingphone", look=(.4, 1.2, 1.4)), hero(SH, 0, "sit-calm", lift=-.05, look=(.5, -.3, 1.3))], things=[CALL], cam=Cam(push=.25, start=(-.25, 0, .15)), focus="mom"),
    court(543.8, "gate", "dusk", gate=-86, actors=[faqih((.95, -4.3), 180, [(0, "walk-relaxed", (.55, -.6))])], cam=Cam(push=.2), snd=[("knock", 0, .6, .4), ("steps", .4, 3.0, .5)]),
    sal(556.2, "sofa", "night", actors=[faqih(SM, 40, "sitting-talking", lift=-.05, look=(-.1, 1.35, 1.2)), hero(SH, -40, "sitting-idle", lift=-.05, look=[(0, (-1.0, 1.3, 1.2)), (2.2, (-.4, .5, .4))])], cam=Cam(push=.2)),
    sal(562.2, "wide", "night", actors=[faqih(SM, 40, "sitting-talking", lift=-.05, look=(-.1, 1.35, 1.2)), hero(SH, -40, "sit-calm", lift=-.05, look=(-1.0, 1.3, 1.2)), mom(WS, 75, "sitting-idle", lift=-.05, look=(-1.0, 1.3, 1.2))], cam=Cam(push=.4), focus="faqih", snd=[("dread", 1.0, None, .4)]),
    sal(567.2, "sofa", "night", actors=[hero((-.12, 1.12), -60, [(0, "sitting-exit"), (1.6, "stand-calm")], look=(-1.0, 1.3, 1.2)), faqih(SM, 40, "sitting-idle", lift=-.05, look=(-.1, 1.2, 1.5))], cam=Cam(start=(.1, .1, .0), aim=(.1, .20), push=.2, hand=.6), snd=[("low_hit", 1.7, None, .6)], focus="hero"),
    sal(575.2, "wide", "night", actors=[faqih((-.80, .92), 80, [(0, "interact")], rate=.45, look=(-.3, .9, 1.1)), hero((-.10, .85), -80, "stand-look-down", look=(-.9, .9, 1.5)), mom(WS, 75, "sitting-idle", lift=-.05, look=(-.4, .9, 1.4))], cam=Cam(start=(-.2, 0, .45), push=.2)),
    sal(582.3, "wide", "night", actors=[faqih((-.10, .25), 60, [(0, "idle-talking"), (2.6, "look-over-shoulder")], look=[(0, (.8, .2, 1.3)), (2.6, (1.5, -.9, 1.4))]), hero((.62, .55), -110, "stand-look-down", look=(-.0, .2, 1.4))], cam=Cam(push=.3, start=(-.15, 0, .3)), snd=[("tension", 1.4, None, .5)], focus="faqih", lv={"lamp": lambda t: 1.1 if t < 3.2 else failing(1.0, seed=6)(t)}),
    sal(587.4, "door", "night", actors=[faqih((-.10, .25), 110, [(0, "look-over-shoulder"), (1.0, "walk", {"to": (3.4, -1.0), "rate": 1.9})]), hero((.35, .75), 60, [(0, "stand-calm")], look=[(0, (.2, 0, 1.4)), (1.4, (2.3, -.9, 1.4))])], cam=Cam(push=.2, hand=1.0), snd=[("run", 1.0, 1.8, .7), ("cloth", .9, 1.0, .5)], focus="hero"),
    court(590.3, "gate", "night", gate=-88, actors=[faqih((.25, -.4), 0, [(0, "walk", {"to": (1.0, -4.8), "rate": 1.9})]), hero((-.5, 2.6), 0, [(.9, "jog", (-.15, -.9)), (2.9, "stand-calm")], look=(1.0, -5, 1.4))], cam=Cam(push=.3, hand=1.0), snd=[("run", 0, 3.0, .7)], focus="faqih"),
    med(593.6, "lane", "late", man=False, actors=[faqih((.08, -2.6), 180, [(0, "jog", (.20, 11.5))]), Actor("man_shirt2", at=(-.55, 5.0), face=0, do=[(0, "walk-relaxed", (-.6, 0))], id="p1"), Actor("woman_abaya", at=(.74, 7.0), face=180, do=[(0, "walk-female", (.74, 11))], id="p2"), Actor("man_thobe2", at=(-.38, 8.0), face=0, do=[(0, "walk-relaxed", (-.40, 3))], id="p3"), Actor("man_jacket2", at=(-.35, 9.0), face=180, do=[(0, "walk", (-.3, 13))], id="p4")], cam=Cam(push=.4, hand=.7), snd=[("run", 0, 1.8, .6)], focus=6.0),
    sal(597.3, "sofa", "night", actors=[hero(SH, 0, "sit-calm", lift=-.05, lean=8, look=(-.1, .7, .4)), mom((-.95, .55), 110, "stand-calm", look=(-.1, 1.3, 1.1))], cam=Cam(push=.3, aim=(0, .16)), focus="hero"),
    sal(603.3, "tea", "night", actors=[hero(SH, -30, "sitting-talking", lift=-.05, look=(-.9, .8, 1.4)), mom((-.95, .75), 110, "stand-calm", look=(-.1, 1.3, 1.1))], cam=Cam(push=.2, start=(.05, .04, .1), aim=(0, .13)), focus="hero"),
    sal(610.4, "sofa", "night", actors=[mom((-.55, .75), 60, "stand-calm", look=(.0, 1.1, 1.3)), hero(SH, -30, "sit-calm", lift=-.05, look=(-.5, .8, 1.45))], cam=Cam(start=(-.05, .06, .10), aim=(0, .24), push=.25), focus="mom"),
    sal(619.4, "door", "night", actors=[mom((1.05, .30), -60, "stand-calm", look=(.2, -.4, 1.6)), hero((.25, -.42), 50, "idle-talking", rate=.7, look=(1.0, .3, 1.5))], cam=Cam(push=.35, start=(.1, 0, .3)), focus="hero"),
    # ---- the nights
    bed(624.8, "bed", "lamp", actors=[hero((-1.38, 1.0), 0, "lie-back", lift=.455), mom((-.45, 1.05), -95, "sit-calm", lift=0, look=(-1.3, 1.2, .7))], things=[Thing("k03_cover", at=(-1.38, 1.0, .50)), Thing("wood_chair", at=(-.43, 1.05, 0), rz=-90)], chair=False, cam=Cam(push=.2), focus="mom"),
    court(632.2, "court", "night", actors=[hero((-.2, -.2), 30, [(0, "walk-cautious", (.35, .9)), (3.6, "dizzy")], look=(.3, 1.5, .4))], cam=Cam(start=(-.3, 0, .6), push=.35, roll=(0, 2)), snd=[("dread", 0, None, .4)]),
    bed(638.3, "clock", "dark", ck=clock(11, 40, jump=-31), cam=Cam(push=.2, roll=(0, -2)), snd=[("reverse", .2, 3.6, .5), ("tick", 0, 4.5, .5)]),
    bed(643.2, "pillow", "dark", actors=[hero((-1.38, 1.0), 0, [(0, "sleeping"), (1.0, "wake-up")], lift=.455, look=[(1.3, CLOCK)])], things=[Thing("k03_cover_low", at=(-1.38, 1.0, .50))], ck=clock(1, 48), cam=Cam(push=.2, hand=.8), snd=[("breath", .9, 2.4, .7), ("heartbeat", 0, 3.0, .6)], expose=1.5),
    bed(650.8, "cupboard", "day", actors=[hero((-.15, -.45), 150, "idle-foldarms", look=[(0, (.5, .7, .9)), (3.0, (-.9, 1.0, .7))])], cam=Cam(push=.25)),
    lib(657.2, "book", "low", cam=Cam(push=.2), snd=[("dread", 0, None, .5), ("riser", 1.0, 2.6, .4)]),
    bed(661.4, "clock", "dark", ck=clock(2, 59, step=4.2), cam=Cam(push=.26), snd=[("tick", 0, None, .7), ("low_hit", 4.2, None, .6)], join="dip.8"),
    bed(667.2, "bed", "dark", actors=[hero(BEDS, 90, "sit-calm", lift=.05, lean=9, look=[(0, (-.5, .6, .6)), (3.2, (-.7, 1.2, .5))])], things=[Thing("k03_cloth", at=(-1.30, 1.42, .66), rz=20)], lv={"lamp": keys((0, 0), (.9, 0), (1.0, .9))}, ck=clock(3, 0), cam=Cam(push=.25, aim=(0, .12)), snd=[("switch", .9, None, .5), ("breath", .3, 4.0, .6)], expose=1.1),
    court(676.2, "tap", "night", actors=[hero((-2.08, .60), -90, "interact", lean=10, look=(-2.6, .62, .7))], cam=Cam(start=(.1, 0, .1), aim=(0, .14), push=.12), snd=[("splash", .3, 1.2, .5), ("drips", 0, None, .7)], expose=1.4),
    bed(680.4, "pillow", "dark", actors=[hero((-1.38, 1.0), 0, "lie-back", lift=.455, look=CLOCK)], things=[Thing("k03_cover", at=(-1.38, 1.0, .50))], ck=clock(2, 59, step=1.1), cam=Cam(push=.12), snd=[("tick", 0, None, .7), ("low_hit", 1.1, None, .5)], focus=(-1.38, 1.15, .62), expose=1.5),
    bed(683.4, "wide", "lamp", ck=clock(3, 2), actors=[hero(BEDS, 90, "sit-calm", lift=.05, lean=12, look=(-.6, .6, .3))], cam=Cam(push=.3, start=(-.3, 0, .5))),
    tab(689.8, "low", [Thing("k03_cloth", at=(.05, .06, .002)), Thing("k03_glass", at=(-.13, .13, 0))], lamp=.55, cold=1.0, cam=Cam(push=.10, truck=.05), snd=[("cloth", .2, .8, .4)]),
    sal(695.4, "tea", "dusk", actors=[hero(SH, -38, "sitting-talking", lift=-.05, look=(-1.0, 1.3, 1.1)), mom(SM, 30, "sitting-idle", lift=-.05, look=[(0, (-.1, 1.3, 1.2)), (3.2, (-.9, .7, .4))])], cam=Cam(push=.25, start=(-.08, -.02, .2)), focus="mom"),
    lib(699.6, "shelf", "night", actors=[mom((-1.25, .85), -100, "stand-look-down", look=[(0, (-1.9, .9, .9)), (3.6, SPOT)])], cam=Cam(push=.3), snd=[("cry", .4, 4.0, .3), ("fire", 3.6, None, .12)]),
    # ---- the doctor, another faqih
    doc(706.4, "desk", actors=[Actor(DOCTOR, at=(1.52, .55), face=-90, do="sitting-talking", id="doc", look=(-.1, .3, 1.2)), hero((-.10, .22), 90, "sit-calm", look=(1.4, .5, 1.2)), mom((-.10, .98), 85, "sit-calm", look=(1.4, .5, 1.2))], cam=Cam(push=.3), focus="doc", snd=[("rain", 0, None, .3)]),
    bed(710.5, "clock", "dark", ck=clock(2, 59, step=1.6), cam=Cam(start=(-.05, .0, .1), push=.24), snd=[("tick", 0, None, .7), ("low_hit", 1.6, None, .5)]),
    court(715.4, "court", "dusk", actors=[hero((.55, 1.1), 0, [(0, "stand-look-down")], lean=13, look=(.4, .2, .3))], cam=Cam(start=(-.2, -.3, .9), push=.3), snd=[("breath", .2, 2.4, .5)]),
    sal(718.6, "door", "dusk", actors=[mom((.95, -.35), 200, "idle-talkingphone", look=(.8, 1.0, 1.5)), hero((-.45, -1.42), 150, "sit-calm", lift=-.05, look=(.8, -.4, 1.4))], things=[CALL], cam=Cam(push=.25), focus="mom"),
    sal(724.4, "west", "night", actors=[hero(WS, 90, "sit-calm", lift=-.05, lean=8, look=(-1.0, .3, .3)), mom((-.2, -.95), -124, "stand-calm", look=(-1.9, .2, 1.1))], cam=Cam(push=.35), focus="hero"),
    # ---- the wadi, the guard
    med(730.2, "lane", "night", man=False, actors=[cap((-.05, 7.2), 0, [(0, "walk-relaxed", (-.35, -.4))])], cam=Cam(push=.4), snd=[("steps", .1, 7.0, .6), ("dog", 3.0, 1.0, .25)], join="dip.8", expose=1.3),
    med(738.0, "corner", "night", actors=[cap((-.15, .4), 180, [(0, "walk-relaxed", (.05, 2.9))], look=(.2, 6, .8))], cam=Cam(push=-.15), snd=[("steps", 0, 4.6, .6)], expose=1.3, focus="hero"),
    wadi(743.4, "wide", actors=[cap((-1.5, -2.6), 160, [(0, "walk-relaxed", (-.15, .25))])], cam=Cam(push=.5), snd=[("steps_gravel", .1, 4.4, .5)]),
    wadi(749.4, "stone", actors=[cap((.35, .55), 160, "sit-calm", look=[(0, (1.5, 6, .6)), (3.2, (2, 30, 3))])], cam=Cam(push=.25)),
    med(756.3, "lane", "night", man=False, actors=[cap((-.05, 5.4), 0, [(0, "walk-relaxed", (-.30, 1.0))]), Actor(GUARD, at=(.70, -3.2), face=165, do=[(0, "stand-calm"), (4.2, "walk-cautious", (.35, -1.5))], id="guard", look=(-.2, 3, 1.5))], cam=Cam(push=.2, start=(-.05, 0, .1)), snd=[("steps", .1, 5.0, .5)], expose=1.35, focus="hero"),
    med(764.4, "corner", "night", actors=[Actor(GUARD, at=(-.10, -1.4), face=180, do=[(0, "hold-flashlight"), (3.0, "walk-flashlight", (-.05, 1.4))], id="guard", look=(-.3, 5, 1.4), hold={"hand_r": ("torch", "torch")}), cap((-.60, 2.1), 0, "stand-calm", look=(-.1, -1, 1.5))], things=[Thing("k03_stick", at=(.0, 0, 0), on=("guard", "hand_l", STICK))], lamps=[dict(kind="SPOT", loc=(-.25, -.85, 1.2), dir=(-.12, .99, .06), angle=42, blend=.6, col=(1.0, .94, .82), energy=70, size=.03, group="torch")], cam=Cam(push=.15, hand=.6), snd=[("steps", 3.0, 3.0, .5), ("tension", 0, None, .5)], expose=1.4, focus="guard"),
    med(771.3, "lane", "night", man=False, actors=[cap((-.35, .4), 0, [(0, "stand-calm"), (2.8, "walk-backwards")], look=(.2, -3, 1.5))], lv={"lantern": lambda t: 1.0 if t < 3.6 else failing(.9, seed=3, hz=8)(t)}, cam=Cam(start=(.0, 0, 1.4), push=.5, hand=.8), snd=[("tension", 0, 4.6, .6), ("riser", 2.0, 2.8, .6)], expose=1.35, focus="hero"),
    med(776.1, "corner", "night", things=[Thing("k03_stick", at=lambda t: (.25 - .12 * min(max(t - 3.1, 0), .8), 2.4, .03 + 1.7 * max(1 - max(t - 2.9, 0) / .28, 0) ** .6), rz=lambda t: 62 + 70 * min(max(t - 3.1, 0), .8), tilt=(88, 0), show=lambda t: t > 2.9)], lv={"lantern": lambda t: failing(2.1, seed=9, hz=9)(t) if t < 2.95 else .15 if t < 3.5 else 1.4}, cam=Cam(push=.1, hand=1.4), snd=[("tension", 0, 2.8, .6), ("whoosh", .7, 1.0, .8), ("boom", 2.95, None, .8), ("glass", 3.05, .6, .3)], expose=1.35, focus=3.2),
    med(780.2, "lane", "night", man=False, actors=[cap((-.35, .5), 0, [(0, "stand-calm"), (1.5, "sprint", (.0, 11.5))], look=[(0, (.2, -2, .3))])], lv={"lantern": failing(.8, seed=5)}, cam=Cam(start=(.05, 0, .8), push=.3, hand=1.1), snd=[("breath", .1, 1.5, .7), ("run", 1.5, 2.4, .8)], expose=1.35, focus="hero"),
    med(784.2, "shop", "day", actors=[Actor("man_thobe2", at=(.45, .55), face=75, do="idle-talking", id="p1", look=(2.4, 1.1, 1.3)), Actor("man_shirt2", at=(.55, 1.85), face=55, do="idle-listening", id="p2", look=(.5, .6, 1.5)), hero((-.72, -.25), 40, "stand-calm", look=(.5, 1, 1.5))], slook=(.5, .6, 1.6), shoe_do="sitting-talking", cam=Cam(push=.25), focus="p1"),
    med(791.8, "lane", "day", man=False, actors=[hero((-.40, 1.6), 0, [(0, "walk-cautious", (-.30, -1.2))], look=(-.2, -3, .3))], cam=Cam(start=(-.05, 0, 1.6), push=.3), snd=[("steps", .1, 4.0, .3)]),
    bed(797.2, "door", "lamp", actors=[hero((.15, -.35), 0, "stand-calm", look=[(0, (.8, -1.8, 1.4)), (3.0, (-1.3, .4, 1.3))])], lv={"bulb": .35}, cam=Cam(push=.3, hand=.5), snd=[("dread", 0, None, .5)]),
    bed(802.6, "window", "dawn", actors=[hero((.45, 1.35), 175, "stand-calm", look=(.6, 3, 1.4))], ck=clock(6, 10), cam=Cam(push=.35, start=(.1, 0, .1))),
    # ---- the doctor from the group, the congress
    bed(811.4, "desk", "pc", actors=[hero(DESK, 90, "sit-desk-type", look=(1.7, .86, .95))], pc_=group(5), cam=Cam(push=.3), snd=[("typing", .3, 5.0, .5)]),
    bed(818.2, "desk", "pc", chair=False, pc_=group(9, scroll=50), lv={"screen": .22, "desk": .8}, cam=Cam(start=(.32, -.06, 1.10), push=.30, zoom=(.62, .54)), snd=[("typing", .1, 4.5, .5)], focus=LAPTOP),
    bed(824.4, "wide", "pc", actors=[hero(DESK, 90, "sit-desk-type", look=(1.7, .86, .95))], pc_=group(5), cam=Cam(aim=(.32, 0), push=.3, start=(.1, 0, .4)), snd=[("beep", 3.6, None, .5)]),
    tab(829.8, "top", [flat("phone", .0, .02, .006, 5, group(6, scroll=0, size=(480, 1032), pop=.8), emit={"face": 5.5})], lamp=.4, cam=Cam(zoom=(.42, .34), aim=(0, .02), hand=.4), snd=[("phone", .6, 1.0, .4)]),
    on_map(834.4, world(13.6, 37.2, 40, points=[(3.0, 36.7, "الجزائر"), (23.7, 38.0, "اليونان")], links=[(0, 1)], t0=.3, step=1.4)),
    hall(838.6, "back", "talk", actors=[Actor("man_suit2", at=(-2.10, 5.05, .62), face=0, do="idle-talking", id="sp", look=(0, -2, 1.2))] + [Actor(n, at=((k + .5) * .62, -4.6 + 1.05 * i + .04), face=180, do=("sit-calm", "sitting-idle")[j % 2], lift=.05, id=f"q{j}", look=(-1.5, 5, 1.9)) for j, (n, k, i) in enumerate((("man_suit3", -2, 2), ("woman_scarf2", 0, 2), ("man_shirt3", 2, 3), ("man_jacket2", -4, 3), ("man_suit", -1, 4)))], cam=Cam(push=.6), focus="sp"),
    hall(846.2, "mike", "dark", actors=[Actor("man_suit2", at=(-2.10, 5.05, .62), face=25, do="idle-talking", id="sp", look=(1, 0, 1.3))], cam=Cam(push=.35), focus="sp"),
    hall(851.6, "rows", "talk", actors=[Actor(n, at=((k + .5) * .62, -4.6 + 1.05 * i + .04), face=180, do=("sit-calm", "sitting-idle", "sitting-talking")[j % 3], lift=.05, id=f"q{j}", look=(-1.5, 5, 1.9)) for j, (n, k, i) in enumerate((("man_suit3", -2, 5), ("woman_scarf2", 0, 5), ("man_shirt3", 3, 5), ("man_jacket2", 1, 4), ("man_suit", -3, 4), ("man_jacket3", 4, 3)))], cam=Cam(push=.4), focus="q0"),
    hall(857.4, "back", "dark", pic=slide, cam=Cam(start=(-.3, .05, .7), push=1.0), focus=9.0, dist=9.0, actors=[]),
    hall(863.6, "mike", "dark", actors=[Actor("man_teen2", at=(3.0, 4.45, .62), face=-95, do=[(0, "walk-cautious", (.02, 4.95)), (6.0, "stand-look-down", {"face": 0})], id="son", look=[(4.6, (0, 0, 1.3))], rate=1.6), Actor("man_jacket3", at=(3.7, 4.65, .62), face=-95, do=[(0, "stand-calm"), (1.1, "walk-relaxed", (.74, 5.42)), (6.6, "stand-calm", {"face": -10})], id="dad", look=(0, 5, 2.0))], cam=Cam(push=.3), focus="son", snd=[("steps_wood", .2, 5.0, .5)]),
    hall(872.4, "back", "dark", lv={"wall": .25}, actors=[Actor("man_teen2", at=(0, 4.92, .62), face=0, do="stand-calm", id="son", look=(0, 0, 1.2)), Actor("man_jacket3", at=(.80, 5.42, .62), face=-15, do="stand-calm", id="dad", look=(0, 5, 2.0))] + [Actor(n, at=((k + .5) * .62, -4.6 + 1.05 * i + .04), face=180, do="sit-calm", lift=.05, id=f"q{j}", look=(0, 5, 1.9)) for j, (n, k, i) in enumerate((("man_suit3", -2, 2), ("woman_scarf2", 0, 3), ("man_shirt3", 2, 3)))], cam=Cam(push=.7, start=(-.3, 0, .8)), focus="son"),
    hall(877.6, "mike", "dark", lv={"wall": .2, "stage": flicker(1, .12)}, actors=[Actor("man_teen2", at=(0, 4.92, .62), face=20, do="idle-talking", id="son", look=(.6, 0, 1.4))], cam=Cam(start=(-.35, .05, .8), push=.4, hand=.5), focus="son", snd=[("crowd", 0, None, .35), ("dread", 0, None, .4)]),
    hall(886.4, "rows", "talk", lv={"house": .3}, actors=[Actor(n, at=((k + .5) * .62, -4.6 + 1.05 * i + .04), face=180, do="sit-calm", lift=.05, id=f"q{j}", look=[(0, (0, 5, 1.9)), (1.4 + .3 * j, ((k + (.5 if j % 2 else -.6)) * .62, -4.6 + 1.05 * i + (1.0 if j % 2 else .3), 1.2))]) for j, (n, k, i) in enumerate((("man_suit3", -2, 5), ("woman_scarf2", 0, 5), ("man_shirt3", 3, 5), ("man_jacket2", 1, 4), ("man_suit", -3, 4)))], cam=Cam(start=(.2, 0, .5), push=.3), focus="q0", snd=[("crowd", .4, None, .5)]),
    bed(891.4, "front", "pc", actors=[hero(DESK, 90, "sit-calm", look=[(0, (1.7, .86, .95)), (3.6, (.4, -.2, .9))])], pc_=group(6, scroll=0, pop=-1), cam=Cam(start=(-.04, 0, .12), push=.12), snd=[("dread", 0, None, .4)]),
    bed(898.3, "cupboard", "dark", actors=[hero((-.05, -.10), 145, "stand-calm", look=(.6, 2, 1.4))], cam=Cam(push=.25, start=(-.1, 0, .05)), expose=1.5),
    # ---- he sleeps no more
    bed(903.4, "pillow", "dark", actors=[hero((-1.38, 1.0), 0, "lie-back", lift=.455, look=CLOCK)], things=[Thing("k03_cover", at=(-1.38, 1.0, .50))], ck=clock(4, 11), cam=Cam(push=.18, start=(.06, .0, .12)), expose=1.5, snd=[("tick", 0, None, .5)]),
    court(909.2, "court", "dusk", actors=[hero((-.05, 3.95), 0, "sit-calm", lift=0, lean=8, look=(0, 2.6, .2)), mom((-.95, 2.35), 140, "stand-calm", look=(0, 3.8, 1.0))], cam=Cam(start=(-.7, -.1, 1.5), push=.4), things=[Thing("k03_glass", at=(.55, 3.75, .42))], focus="hero"),
    hall(916.3, "rows", "class", actors=[hero((-.31, .69), 180, "sit-calm", lift=.05, lean=8, look=(-.3, 1.6, .4)), Actor(FRIEND, at=(.31, .69), face=165, do="sitting-talking", lift=.05, id="friend", look=(-.3, .7, 1.2)), Actor("man_shirt2", at=(.31, -.36), face=170, do="sitting-idle", lift=.05, id="s1", look=(-.3, .7, 1.2)), Actor("man_teen", at=(-1.55, -.36), face=180, do="sit-calm", lift=.05, id="s2")], cam=Cam(start=(.35, -.05, .9), push=.35), focus="hero"),
    bed(924.4, "clock", "dark", ck=clock(2, 59, step=2.0), cam=Cam(start=(.0, .02, .05), push=.3, roll=(0, 1.5)), snd=[("tick", 0, None, .7), ("low_hit", 2.0, None, .5)]),
    bed(929.4, "door", "dark", actors=[hero((-.10, .10), 0, [(0, "stand-calm"), (2.2, "walk", (.95, -1.7))], look=[(1.6, (1.0, -2, 1.3))])], cam=Cam(push=.25), expose=1.6, snd=[("steps", 2.2, 2.2, .5)]),
    # ---- the last night of silence
    bed(1009.2, "bed", "dark", actors=[hero((-1.38, 1.0), 0, "lie-back", lift=.455, look=CLOCK)], things=[Thing("k03_cover", at=(-1.38, 1.0, .50))], ck=clock(3, 40), cam=Cam(start=(.05, .1, .1), push=.25), join="dip.8", expose=1.5),
    bed(1013.2, "window", "bulb", actors=[hero((.0, .0), 100, [(0, "stand-calm"), (2.3, "walk", (.62, .55)), (4.0, "stand-look-down", {"face": 80})], look=[(2.0, (1.4, .85, .8))])], things=[Thing("k03_open", at=(1.40, .86, .785), rz=90)], lv={"bulb": keys((0, 0), (1.95, 0), (2.0, 1)), "dawn": keys((0, 0), (3, .05), (6.4, .5))}, ck=clock(4, 30), cam=Cam(push=.2), snd=[("switch", 1.95, None, .6), ("paper", 4.4, 1.0, .5)]),
    bed(1020.6, "cupboard", "bulb", actors=[hero((-.05, -.25), 118, [(0, "stand-look-down"), (1.7, "stand-calm")], look=[(0, (1.4, .85, .8)), (1.8, (.3, 1.6, 1.5))])], lv={"bulb": lambda t: 1.0 if t < 1.05 else 0.0, "moon": 1.2}, cam=Cam(push=.2, hand=1.0), snd=[("power_down", .95, 1.2, .9), ("breath", 1.8, 2.6, .6), ("heartbeat", 1.6, 3.0, .6)], expose=1.35),
    bed(1025.5, "bed", "dark", actors=[hero(BEDS, 90, "sit-calm", lift=.05, lean=12, look=[(0, (.9, -.6, 1.3)), (3.4, (-.4, .5, .5))])], ck=clock(4, 52), cam=Cam(start=(.08, 0, .1), aim=(0, .12), push=.25, hand=.8), snd=[("breath", 0, 5.0, .6)], expose=1.5),
    bed(1032.3, "cupboard", "dark", actors=[hero((.0, -.25), 100, "stand-calm", look=[(0, (1.6, -1.6, 1.2)), (2.6, (.6, 2, 1.5)), (4.6, (1.6, .8, 1))])], ck=clock(4, 52), cam=Cam(truck=-.12, push=.1, hand=.5, zoom=(.90, .88), aim=(-.12, .10)), snd=[("silence", 0, 2.0, 1), ("tick", 2.0, 5.0, .4)], expose=1.5),
    bed(1039.3, "door", "bulb", actors=[hero((.95, -1.35), 0, [(0, "interact"), (1.4, "idle-subtle", {"face": 170})], look=[(0, (1.6, -2, 1.3)), (2.4, (-.8, .6, .9))])], lv={"bulb": keys((0, 0), (.9, 0), (.95, 1))}, cam=Cam(start=(-.05, 0, .25), push=.2), snd=[("steps", 0, .8, .5), ("switch", .9, None, .7)]),
    # ---- six in the morning, near the university
    court(1045.4, "gate", "night", lv={"sky": (.16, .20, .34), "sun": (.05, .07, .12)}, gate=keys((0, 0), (.9, -86)), actors=[hero((.35, .9), 0, [(0, "walk", (.92, -4.3))])], cam=Cam(push=.3), snd=[("door", .2, 1.2, .6), ("steps", .3, 5.0, .5)], join="dip.8", expose=1.2),
    road(1052.2, "campus", "dawn", actors=[hero((3.0, -4.9), -150 + 180, [(0, "walk", (-1.4, -.4))])], cam=Cam(push=.4), snd=[("steps", .1, 5.8, .5)]),
    road(1058.3, "bench", "dawn", actors=[hero(SEATB, 180, "sit-calm", look=(3, 20, 1.2))], cam=Cam(push=.35), focus="hero"),
    road(1063.0, "back", "dawn", actors=[hero(SEATB, 180, "sit-calm", look=(3, 20, 1.2))], cam=Cam(push=-.5, start=(0, 0, .6)), focus="hero"),
    road(1066.7, "face", "dawn", actors=[hero(SEATB, 180, "sit-calm", look=[(0, (0, 4, .7)), (1.0, (1.4, .6, 1.1))])], cam=Cam(push=.2, look=(.12, 0)), snd=[("silence", 0, 1.0, 1), ("low_hit", .9, None, .5)], focus="hero"),
    road(1071.4, "side", "dawn", actors=[hero(SEATB, 180, "sit-calm", look=[(0, (-.4, 3, 1)), (1.8, (1.6, .3, 1.0))])], cam=Cam(push=.18), snd=[("dread", 0, None, .5)], focus="hero"),
    road(1076.3, "ridge", "dawn", actors=[hero((-.55, .95), 180, [(0, "stand-calm"), (1.6, "look-over-shoulder"), (4.4, "turn-right-90", {"face": 90})], look=[(.6, (2, .6, 1.4)), (2.8, (-3, -1, 1.4))])], cam=Cam(push=.5, aim=(0, -.45), zoom=(.80, .70), hand=.6), snd=[("breath", 0, 4.0, .6), ("heartbeat", .4, 5.0, .6)], focus="hero"),
    road(1083.2, "behind", "dawn", actors=[hero(SEATB, 180, [(0, "sit-calm"), (3.0, "sit-calm")], lean=6, look=[(0, (1.0, 1.4, .9)), (5.2, (.0, 1.2, .5))])], cam=Cam(push=.3, hand=.8), snd=[("dread", 0, None, .6), ("cloth", 5.1, .8, .3), ("low_hit", 5.2, None, .5)], lv={"lamp": failing(1.0, seed=8), "sky": keys((0, .75), (4.8, .75), (5.7, .45))}, focus="hero"),
    road(1090.4, "campus", "dawn", actors=[hero((-1.2, -.2), 60, [(0, "run-look-back", (6.6, -6.5))])], cam=Cam(push=.4, hand=1.1), snd=[("run", 0, 4.0, .8), ("breath", .6, 4.0, .6)], focus="hero"),
    road(1096.0, "bench", "dawn", actors=[hero((-1.0, 1.9), 115, "idle-hurt", look=(-.2, 2.2, .1))], cam=Cam(start=(.15, 0, .5), push=.3, hand=.6), snd=[("breath", 0, 5.0, .7), ("drips", 1.0, 3.0, .5)], focus="hero"),
    road(1102.4, "road", "dawn", cam=Cam(push=.6, zoom=(.9, .8)), focus=20.0, snd=[("dread", 0, None, .5), ("silence", .2, 1.2, 1)]),
    road(1107.2, "behind", "dawn", actors=[hero((-1.0, 1.9), 115, "idle-hurt", look=(-.2, 2.2, .1))], cam=Cam(push=.35, hand=.3, zoom=(.72, .66)), lv={"lamp": failing(1.0, seed=2)}, focus=(.45, .05, .75), expose=1.35, snd=[("dread", 0, None, .4)]),          # her words: the empty place is sharp, he is not
    road(1112.4, "ridge", "dawn", actors=[hero((-1.0, 1.9), 115, "crouch-idle", look=(-.2, 2.2, .1))], cam=Cam(push=.6, aim=(0, -.75), zoom=(.62, .54), hand=.3), snd=[("breath", 0, 4, .5)], focus="hero", expose=1.4),
    road(1119.2, "campus", "dawn", actors=[hero((1.1, -2.5), -105, "sit-ground-crying")], cam=Cam(start=(.1, -.05, .3), aim=(0, -.08), push=.3), snd=[("cry", .2, 4, .3)], focus="hero"),
    road(1132.2, "far", "dawn", actors=[hero((-.6, .85), 170, "sit-ground-crying", look=[(1.0, (1.0, .6, .9))])], cam=Cam(push=1.6), lv={"lamp": failing(1.0, seed=12)}, focus="hero", snd=[("dread", 0, None, .5)]),
    road(1139.4, "bench", "dawn", actors=[hero((-1.0, 1.9), 60, "lie-side", lift=.02)], cam=Cam(start=(.2, -.05, .9), push=.2, hand=.2, roll=(0, 3)), fade=keys((0, 1), (1.8, 1), (4.0, .0)), snd=[("low_hit", .0, None, .7), ("heartbeat", .4, 3.2, .7)], focus="hero"),
    road(1143.8, "face", "pale", actors=[hero((-.1, 1.0), 130, [(.25, "laytoidle"), (2.2, "stand-calm")], look=[(2.5, (-3, -6, 1.4)), (4.6, (3, -6, 1.5))], lift=.02)], cam=Cam(start=(-.1, .05, 0), aim=(0, .16), push=.12), fade=keys((0, 0), (.6, 0), (1.5, 1)), snd=[("breath", .8, 4.0, .6)], focus="hero"),
    road(1150.2, "side", "pale", actors=[hero(SEATB, 180, "sit-calm", lean=8, look=(-.2, 2, .3))], cam=Cam(push=.2, start=(0, 0, .15)), focus="hero", snd=[("dread", 0, None, .35)]),
    road(1156.4, "close", "pale", actors=[hero(SEATB, 180, "sit-calm", look=[(0, (1.4, .7, 1.1)), (3.2, (-.3, 1.4, .3))])], cam=Cam(start=(-.05, 0, .1), push=.25), focus="hero"),
    # ---- the lorry
    road(1166.8, "behind", "pale", actors=[hero(SEATB, 180, "sit-calm", look=[(0, (0, 3, .4)), (3.6, (12, 33, 2.4))])], cam=Cam(push=.35, start=(-.1, 0, .1)), snd=[("silence", 0, 1.4, 1), ("low_hit", 3.2, None, .5)], focus="hero"),
    road(1172.3, "road", "pale", things=lorry(17), cam=Cam(push=1.0), focus=20.0, snd=[("car", 0, None, .4), ("tension", 0, None, .4)]),
    road(1177.0, "back", "pale", actors=[hero((-.4, .9), 180, [(0, "stand-calm"), (2.2, "jog", (-1.3, 16))], look=(-4, 33, 2.2))], things=lorry(15), cam=Cam(push=.3, hand=.7), snd=[("steps_gravel", 2.2, 3.0, .6), ("tension", 0, None, .5)], focus="hero"),
    road(1182.4, "wreck", "pale", things=lorry(14.5, near=True), cam=Cam(push=.3, hand=.5), focus=11.0, snd=[("tension", 0, None, .8)]),
    road(1186.0, "road", "pale", things=lorry(17, turn=2.95), cam=Cam(push=.5, zoom=(.86, .74), hand=.7), focus=20.0, snd=[("tension", 0, 2.9, .9), ("brakes", 2.8, 1.2, .9), ("boom", 3.7, None, 1.0), ("glass", 3.9, 1.0, .6)]),
    road(1189.4, "wreck", "pale", things=wreck(), cam=Cam(start=(.3, 0, -.4), push=.5, hand=.6), focus=11.0, snd=[("silence", 0, .6, 1), ("wind", 0, None, .3)]),
    road(1193.6, "behind", "pale", actors=[hero((-.2, .95), 170, "stand-calm", look=(-3, 30, 2.0))], things=wreck(), cam=Cam(push=.3, aim=(.10, .30), zoom=(.96, .90), hand=.6), focus="hero", snd=[("breath", 0, 4, .6), ("heartbeat", 0, 3.8, .5)]),
    on_map(1197.4, world(-5.8, 34.95, 9, points=[(-6.15, 35.19, "العرائش")], t0=.6, step=.5), cam=Cam(push=.14)),
    road(1202.6, "road", "pale", things=wreck(), cam=Cam(push=1.4, zoom=(.80, .62)), focus=20.0),
    road(1213.4, "back", "pale", actors=[hero((-.5, 1.4), 180, [(0, "jog", (-1.5, 24))])], things=wreck(), cam=Cam(push=.6, hand=.8), snd=[("run", 0, 4, .8)], focus="hero"),
    road(1217.4, "wreck", "pale", actors=crowd(1), things=wreck(), cam=Cam(push=.4), focus="c0", snd=[("steps", .2, 3, .5), ("crowd", .4, None, .5)]),
    road(1222.4, "wreck", "pale", actors=crowd(2), things=wreck(), cam=Cam(start=(.5, -.2, .9), push=.35, zoom=(.8, .74)), focus="driver", snd=[("crowd", 0, None, .5)]),
    road(1229.8, "wreck", "pale", actors=crowd(3), things=wreck(), cam=Cam(start=(-.4, -.1, .5), push=.3, zoom=(.72, .66), hand=.5), focus="driver", snd=[("crowd", 0, None, .5), ("tension", 1.0, None, .4)]),
    road(1237.4, "ridge", "pale", actors=[hero((-1.3, 13), 0, [(0, "walk-cautious", (-.7, 6.2))], look=(-.6, 0, .5))], things=wreck(), cam=Cam(push=-.8, start=(0, 0, 1.2), zoom=(.66, .72)), focus="hero", snd=[("steps_gravel", .2, 6.5, .4)]),
    road(1245.4, "far", "sun", actors=[hero((.55, 1.2), 180, [(0, "stand-calm"), (1.2, "walk-cautious", (-.40, .75)), (4.6, "sit-calm", {"face": 180})], look=(-2, 8, 1.0))], cam=Cam(push=1.2), focus="hero", snd=[("breath", .6, 3, .3), ("birds", 2.0, 5, .3)]),
    road(1254.4, "close", "sun", actors=[hero(SEATB, 180, "sit-calm", look=(-.4, 6, .8))], cam=Cam(push=.18, start=(.1, .02, -.05)), focus="hero"),
    road(1260.8, "behind", "sun", actors=[hero(SEATB, 180, "sit-calm", look=[(0, (0, 4, 1.0)), (1.2, (1.3, .8, 1.1))])], cam=Cam(push=.2, aim=(-.10, 0), zoom=(.88, .82)), focus="hero", snd=[("low_hit", .4, None, .4)]),
    road(1266.4, "bench", "sun", actors=[hero((-.40, .43), 180, "sitting-talking", look=(1.4, .5, 1.0))], cam=Cam(start=(.55, -.05, 1.1), aim=(.42, 0), push=.25, look=(.12, 0)), focus="hero"),
    tab(1272.8, "low", [lying(-.02, .07, 0, 12)], lamp=flicker(.75, .2), cold=.9, cam=Cam(push=.14, truck=-.07), snd=[("dread", 0, None, .4)]),          # "it was I who called": the closed book
    road(1279.4, "face", "sun", actors=[hero((-.35, 1.05), 100, "reject", look=(1.2, .6, 1.3))], cam=Cam(start=(-.05, .2, 0), push=.25, hand=.8), focus="hero", snd=[("tension", 0, None, .5)]),
    road(1285.8, "campus", "sun", actors=[], cam=Cam(push=.35, hand=.6), focus=6.0, snd=[("silence", .2, 2.0, 1), ("whoosh", at(1288.3, 1285.8), .4, .8), ("low_hit", at(1288.55, 1285.8), None, .9), ("birds", at(1288.7, 1285.8), 1.6, .5)]),
    road(1289.6, "side", "sun", actors=[hero(SEATB, 180, "sit-calm", lean=8, look=[(0, (-3.0, .1, .8)), (3.4, (.6, 1.6, .5))])], cam=Cam(start=(.05, 0, .3), push=.12, hand=.7), focus="hero", snd=[("breath", .1, 3, .6)]),
    road(1297.0, "back", "sun", actors=[hero(SEATB, 180, "sit-calm", look=(1.2, .6, 1.1))], things=wreck(), cam=Cam(push=-.4, start=(-.1, 0, .7)), focus="hero"),
    lib(1303.4, "wide", "day", actors=[Actor("man_old", at=(-1.35, .30), face=-90, do=[(0, "interact"), (3.4, "stand-calm")], id="grandpa", look=(-1.98, .4, 1.6))], cam=Cam(push=.35, start=(-.25, 0, .5)), focus="grandpa", snd=[("paper", .4, .8, .3)]),
    court(1308.2, "gate", "night", gate=0, cam=Cam(push=.35), focus=4.5, snd=[("wind", 0, None, .5)]),
    sal(1311.0, "door", "night", actors=[mom((-.05, -.50), 60, "stand-calm", look=(1.9, -.95, 1.2))], cam=Cam(push=.25), focus="mom"),
    bed(1315.4, "desk", "desk", chair=True, things=[lying(1.40, .84, .77, 88)], cam=Cam(push=.35, start=(0, .05, .2)), lv={"desk": failing(.9, seed=6)}, snd=[("dread", 0, None, .5)], focus=ONDESK),
    bed(1329.9, "pillow", "dark", ck=clock(2, 59, step=2.6), lv={"lamp": failing(.45, seed=14)}, cam=Cam(push=.22, start=(.03, 0, .05)), snd=[("tick", 0, None, .6), ("low_hit", 2.6, None, .4)], focus=CLOCK, expose=1.5),          # "all that you went through"
    court(1336.2, "gate", "night", gate=0, cam=Cam(start=(.15, 0, .4), push=.25), focus=4.0, snd=[("wind", 0, None, .6)]),
    road(1339.4, "close", "sun", actors=[hero(SEATB, 180, "sit-calm", lean=8, look=(-.3, 1.4, .3))], cam=Cam(push=.35, start=(-.1, .05, .1)), focus="hero"),
    # ---- the talk
    road(1368.6, "far", "sun", actors=[hero(SEATB, 180, "sit-calm", look=(1.0, 4, 1.0)), Actor("man_shirt2", at=(-3.4, 3.2), face=90, do=[(0, "walk", (6.0, 3.0))], id="p1"), Actor("woman_scarf2", at=(3.6, 2.4), face=-90, do=[(0, "walk-female", (-6.0, 2.5))], id="p2")], cam=Cam(push=1.0, truck=.3), focus="hero", snd=[("steps", .2, 6, .4)], join="dip.6"),
    road(1374.4, "side", "sun", actors=[hero(SEATB, 180, "sitting-talking", look=(1.5, .3, 1.1))], cam=Cam(push=.15, start=(.05, .03, .05)), focus="hero"),
    road(1381.4, "behind", "sun", actors=[hero(SEATB, 180, "sit-calm", look=(1.4, .5, 1.1))], cam=Cam(push=.3, start=(.1, 0, .2)), focus="hero"),
    road(1385.2, "ridge", "sun", actors=[hero(SEATB, 180, "sit-calm", look=[(0, (1.4, .5, 1.0)), (4.4, (0, 12, 1.0))])], cam=Cam(push=.9, truck=.4, aim=(0, -.6), zoom=(.92, .84)), focus="hero", snd=[("wind", 0, None, .3)]),
    road(1393.4, "close", "sun", actors=[hero(SEATB, 180, "sitting-talking", look=[(0, (1.4, .7, 1.1)), (2.4, (1.2, 1.0, 1.0))])], cam=Cam(push=.25, start=(.2, .05, .1)), focus="hero"),
    lib(1398.25, "shelf", "night", cam=Cam(push=.5, start=(-.1, 0, .1)), snd=[("low_hit", .15, None, .5), ("tick", 0, 3, .5)]),
    road(1413.2, "campus", "sun", actors=[hero((.35, -1.55), 50, [(0, "walk-relaxed", (3.2, -4.6))])], cam=Cam(push=.3, start=(.05, 0, .2)), focus="hero", snd=[("birds", .2, 4, .3), ("steps", 0, 4, .4)]),
    road(1417.2, "face", "sun", actors=[hero(SEATB, 180, "sitting-talking", look=(1.3, .7, 1.1))], cam=Cam(push=.25, start=(.1, .04, 0)), focus="hero"),
    road(1421.6, "behind", "sun", actors=[hero(SEATB, 180, "sit-calm", look=(1.5, .3, 1.1))], cam=Cam(push=.15, aim=(.17, -.10), zoom=(.78, .70)), focus=(.45, .05, .75)),
    road(1451.0, "bench", "sun", actors=[hero((-.40, .43), 180, "sitting-talking", look=(1.4, .5, 1.1))], cam=Cam(push=.3, start=(-.05, 0, 0)), focus="hero"),
    road(1457.8, "road", "sun", things=lorry(15, load=False), cam=Cam(push=.7, zoom=(.95, .85)), focus=20.0),
    wadi(1462.4, "wide", cam=Cam(push=.6), focus=20.0),          # what nobody knows: a quiet night, nobody in it
    med(1467.4, "lane", "day", man=False, actors=[Actor("man_shirt2", at=(-.45, 6.6), face=0, do=[(0, "walk-relaxed", (-.45, 1.4))], id="p1"), Actor("woman_abaya", at=(.35, .6), face=180, do=[(0, "walk-female", (.35, 5.4))], id="p2")], cam=Cam(push=.4), snd=[("steps", .1, 4.4, .4)], focus="p1"),
    road(1472.2, "far", "sun", actors=[hero(SEATB, 180, "sit-calm", look=(1.2, 1.2, 1.0))], cam=Cam(push=-1.4, start=(0, 0, 1.6)), focus="hero"),
    lib(1527.4, "book", "low", cam=Cam(push=-.18, start=(0, 0, .22)), snd=[("dread", 0, 5.0, .4), ("low_hit", .3, None, .4)], join="dip.8", lv={"lamp": keys((0, .5), (4.0, .45), (5.0, .12))}, expose=1.1),
]
END = S(1531.3)
shots.append(court(END + .9, "court", "night", raw=1, cam=Cam(push=.9), lv={"lamp": .35}, join="dip.7", expose=.55, focus=5.0, snd=[]))

FILM = dict(id="k03", audio="data/film3d/films/k03/voice.wav", clean="data/film3d/voice/shams.wav", cut=CUT, duration=END + 17.5, shots=shots, over=[
    title("كتاب شمس المعارف", "قصة منقولة عن صاحبها", T0 + .5, D0 - .7), note("رواية صاحب القصة، ولم يتسنّ التحقق منها · إعادة تمثيل بالرسوم المتحركة", D0 + .6, D0 + 7.2), brand(until=END + .4),
    label("صيف العام الماضي", "مدينة في جنوب المغرب", S(46.2), S(50.8)), word("بعد ثلاثة أيام", S(73.6), S(76.6), y=.80, size=84), label("عام دراسي جديد", "الجامعة", S(161.5), S(164.7)), label("مكتبة الجد", "في منزل العائلة", S(166.2), S(170.4)), word(SHAMS, S(182.9), S(185.8), y=.82, size=98, col=(240, 214, 160)),
    word("خمسة عشر يوما", S(439.4), S(443.2), y=.80, size=92), word("سبع وعشرون لغة", S(881.2), S(884.6), y=.82, size=92), label("قرابة السادسة صباحا", "الطريق إلى الجامعة", S(1052.6), S(1057.6)), label("قرب مدينة العرائش", "شمال المغرب", S(1202.9), S(1206.4)),
    *[word(q, S(a), S(a) + 1.05, y=.80, size=140, col=(255, 96, 78)) for q, a in (("واحد", 1185.1), ("اثنان", 1186.55), ("ثلاثة", 1187.5))], word("٢٤٠ سنة", S(1398.6), S(1400.6) + .3, y=.80, size=110), end(END + 2.2)])
