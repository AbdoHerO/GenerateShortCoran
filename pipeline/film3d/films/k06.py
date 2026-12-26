"""k06 « سر مزرعة لابورت » (project horror_gunness): Belle Gunness, La Porte, Indiana, 1881 - 1908. Times S(x) = seconds of the recording.
Three languages in one film: the places in 3D (night, storm, autumn); the archive (papers, maps, a pinned board); a shadow play on a linen sheet for the worst moments. What was done is never seen: only what is missing."""
import math

from pictures import *
from props_k04 import flames
from props_k06 import *
from script import *
from texts import *
from voice import Cut

# left out: every description of bodies, tools and animals, the end of the children, an assault that is only a rumour, « twenty years, two reports a day », a crime in Norway without a source, the channel's greeting at the end
CUT = Cut([(612.75, 625.55), .45, (1234.7, 1237.5), .1, (1241.05, 1244.17), 4.9,
           (19.95, 24.72), .12, (33.2, 99.7), -.03, (153.35, 205.3), .05, (217.25, 370.25), .1, (378.8, 422.74), .35, (425.95, 457.9), .35, (461.5, 754.32), .12, (757.05, 759.38), .1, (761.82, 767.56), (768.75, 798.23), (799.43, 817.8),
           .3, (832.35, 903.78), .35, (908.0, 916.8), .9, (955.1, 956.59), .01, (957.80, 973.8), .5, (1002.2, 1101.6), .1, (1110.85, 1125.77), .25, (1126.95, 1180.9), (1182.0, 1214.32), .15, (1228.0, 1237.5), .1, (1241.05, 1253.95)], lead=1.6)
H, S = CUT.at, (lambda x: CUT.at(x, -1))                         # H: in the hook, S: in the story
TI = H(1244.1) + .35                                             # title
D0 = S(20.0) - .2

HATS = {"man_suit": "k06_bowler", "man_suit2": "k06_bowler", "man_suit3": "k06_hat_grey", "man_jacket3": "k06_hat", "man_jacket2": "k06_hat", "man_jacket": "k06_straw"}      # (never man_old...: they wear a djellaba)
_HM = {}


def man(name, at, face=0.0, do="idle-subtle", id=None, hat=None, **k):
    """An actor; hat=True puts his hat on his head."""
    a = Actor(name, at=at, face=face, do=do, id=id or name, **k); a.wears = (HATS.get(name, "k06_bowler") if hat is True else hat); return a


SHERIFF = {"jacket": (1.2, .66, .48), "trousers": (.6, .5, .45)}
belle = lambda at, face=0.0, do="idle-subtle", **k: man("woman_1900", at, face, do, k.pop("id", "belle"), **k)   # noqa: E731
sister = lambda at, face=0.0, do="idle-subtle", **k: man("woman_1900b", at, face, do, k.pop("id", "sister"), **k)   # noqa: E731
lam = lambda at, face=0.0, do="idle-subtle", **k: man("man_1900", at, face, do, k.pop("id", "lam"), **k)   # noqa: E731   Ray Lamphere
BLUE = {"waistcoat": (.6, .8, 1.1), "waistcoat hem": (.6, .8, 1.1)}
peter = lambda at, face=0.0, do="idle-subtle", **k: man("man_1900b", at, face, do, k.pop("id", "peter"), scale=1.06, tint=BLUE, **k)   # noqa: E731
TAN = {"suit": (2.1, 1.9, 1.6)}
ander = lambda at, face=0.0, do="idle-subtle", **k: man("man_suit3", at, face, do, k.pop("id", "ander"), tint=TAN, **k)   # noqa: E731   George Anderson, by day
ander_bed = lambda at, face=0.0, do="idle-subtle", **k: man("man_shirt3", at, face, do, k.pop("id", "ander"), **k)   # noqa: E731   the same man woken at night
worker = lambda at, face=0.0, do="idle-subtle", **k: man("man_shirt", at, face, do, k.pop("id", "w"), tint={"shirt": (.95, .84, .70)}, **k)   # noqa: E731   the farm hand who fled from the fire
sheriff = lambda at, face=0.0, do="idle-subtle", hat=True, **k: man("man_jacket3", at, face, do, k.pop("id", "sheriff"), hat, tint=SHERIFF, **k)   # noqa: E731
CANDLE_ARM = {"upperarm_r": (-12, 0, 0), "lowerarm_r": (-72, 0, 0)}
CASE_L, CASE_R = {"hand_l": ("k06_case_h", "suitcase")}, {"hand_r": ("k06_case_h", "suitcase")}


class Held(Thing):
    """A thing that stays upright in the hand (candle)."""

    def __init__(s, name, who, off=(0, .09, .03), bone="hand_r", **k):
        super().__init__(name, **k); s.who, s.bone_, s.off = who, bone, off

    def matrix(s, t, actors):
        return place((actors[s.who].bone(s.bone_) @ np.array([*s.off, 1.0]))[:3], 0.0)


class Spade(Thing):
    """A spade between both hands: the grip in the right one, the shaft through the left one."""

    def __init__(s, a):
        super().__init__("shovel", id="spade_" + a); s.who = a

    def matrix(s, t, actors):
        a = actors[s.who]; r, q = a.bone("hand_r")[:3, 3], a.bone("hand_l")[:3, 3]; z = (r - q) / max(np.linalg.norm(r - q), 1e-6); x = np.cross([0, 0, 1.0], z); x /= max(np.linalg.norm(x), 1e-6); M = np.eye(4); M[:3, 0], M[:3, 1], M[:3, 2], M[:3, 3] = x, np.cross(z, x), z, r - z * 1.16; return M


class Load(Thing):
    """A crate carried before the body with both hands."""

    def __init__(s, a):
        super().__init__("k06_crate", id="load_" + a); s.who = a

    def matrix(s, t, actors):
        a = actors[s.who]; r, q = a.bone("hand_r")[:3, 3], a.bone("hand_l")[:3, 3]; d = r - q; return place((r + q) / 2 + np.array([0, 0, .05]), math.degrees(math.atan2(d[1], d[0])))


candle = lambda who="belle", v=1.0: Held("k06_candle", who, emit={"flame": fire(v)})   # noqa: E731
lantern = lambda who: Held("lantern", who, off=(0, .09, .01), emit={"wooden_lantern_01_glass": 1.2}, casts=False)   # noqa: E731   alight, hangs from the hand
CAND = lambda x, y, z=0.0, v=None: Thing("k06_candle", at=(x, y, z), emit={"flame": v or fire(1.0)}, id=f"cand{x}{y}")   # noqa: E731
PAPER = lambda s_: np.array(GRIPS["letter"]) @ np.diag([s_, 1, s_, 1])   # noqa: E731
GLOW = lambda x, y, z, e=26: dict(kind="POINT", loc=(x, y, z), col=(1.0, .72, .42), energy=e, size=.08, group="lantern")   # noqa: E731


FAR = {"prairie_farm/road": 22, "prairie_farm/yard": 11, "prairie_farm/pen": 13, "prairie_farm/porch": 7.5, "prairie_farm/window": 3.8, "burnt_farm": 14, "burnt_farm/road": 22, "prairie_station": 9, "prairie_station/bench": 4.5, "norway_fjord": 18, "chicago_candy_shop": 8, "chicago_candy_shop/counter": 3.6, "courthouse_1908": 4.5, "table_top": .72, "park_fog": 5}


CLOCKS = {"case_office_1900/desk": ("k06_hands_11", (-.62, 2.562, 2.05), .17), "farm_kitchen/wide": ("k06_hands_9", (.02, 2.562, 1.86), .15), "farm_kitchen/table": ("k06_hands_9", (.02, 2.562, 1.86), .15), "courthouse_1908/court": ("k06_hands_10", (0, 5.458, 2.62), .24)}


def sh(x, set_, view, cam=None, people=(), things=(), lv=None, snd=(), bed=(), at=None, **k):
    P = [p for p in people if p]; T = list(things)
    if f"{set_}/{view}" in CLOCKS:
        n, q, r = CLOCKS[f"{set_}/{view}"]; T.append(Thing(n, at=q, s_=r, casts=False, id="clock"))
    for a in P:
        if getattr(a, "wears", None):
            if (a.name, a.wears) not in _HM:
                _HM[a.name, a.wears] = on_head(a.name)
            T.append(Thing(a.wears, on=(a.id, "head", _HM[a.name, a.wears]), id=f"hat {a.id}"))
    if not P:                                                    # without people the camera must know how far the thing it looks at is
        k.setdefault("dist", FAR.get(f"{set_}/{view}", FAR.get(set_, 3.6)))
    return Shot(S(x) - .2 if at is None else at, set_, view, cam=cam or Cam(push=.3), levels=lv or {}, sound=[(b, 0, None, g) for b, g in bed] + list(snd), actors=P, things=T, **{**dict(focus=P[0].id if P else 6.0, aperture=.6), **k})


# ---- the farm outside
NIGHT = dict(sky=(.050, .072, .125), moon=.85, sun=0, flash=0, window=.42, upper=0, rest=0, porch=.75, fire=0)
STORM = {**NIGHT, "sky": (.042, .058, .095), "moon": .32}
DUSK = dict(sky=(.30, .30, .37), moon=0, sun=.42, flash=0, window=.40, upper=0, rest=0, porch=.55, fire=0)
DAY = dict(sky=(.74, .78, .84), moon=0, sun=.30, flash=0, window=.10, upper=0, rest=0, porch=0, fire=0)
GOLD = dict(sky=(.50, .50, .56), moon=0, sun=1.0, flash=0, window=.12, upper=0, rest=0, porch=0, fire=0)
BEDS = {"night": (("wind", .55), ("night", .35)), "storm": (("rain", .8), ("wind", .7)), "dusk": (("wind", .5), ("insects", .25)), "day": (("wind", .5),), "gold": (("wind", .35), ("insects", .25))}
WAYS = {"night": NIGHT, "storm": STORM, "dusk": DUSK, "day": DAY, "gold": GOLD}


def farm(x, view, cam=None, people=(), things=(), how="night", lv=None, snd=(), **k):
    k = {**dict(fog={"night": .55, "storm": .8, "dusk": .5, "day": .55, "gold": .25}[how], expose={"night": 1.25, "storm": 1.35}.get(how, 1.0), aperture=.45), **k}; k["fog"] *= .16 if view == "pen" and how in ("night", "storm") else .40   # seen on the plates: more mist washes the house out
    return sh(x, "prairie_farm", view, cam or Cam(push=.6), people, things, {**WAYS[how], **(lv or {})}, snd, BEDS[how], **{**dict(focus=people[0].id if people else 14.0), **k})


BN = dict(sky=(.050, .072, .125), moon=.9, sun=0, ember=.6, lamp=0)
BD = dict(sky=(.40, .41, .47), moon=0, sun=.55, ember=.7, lamp=0)
BG = dict(sky=(.62, .66, .72), moon=0, sun=.18, ember=.12, lamp=0)
BS = {**BN, "sky": (.12, .13, .18), "lamp": 1.0}                   # the search with lanterns


def burnt(x, view, cam=None, people=(), things=(), lv=BG, snd=(), **k):
    k = {**dict(focus=people[0].id if people else 13.0, aperture=.45, fog=.6, expose=1.25 if lv is BN else 1.0), **k}; k["fog"] *= .42 if lv is BG or lv is BD else .25   # some smoke stays over the ruin
    return sh(x, "burnt_farm", view, cam or Cam(push=.6), people, things, lv, snd, (("wind", .6),), **k)


# ---- the farm inside
KN = dict(lamp=1.0, stove=.7, day=0, moon=.45, door=.0, flash=0)
KD = dict(lamp=0, stove=.35, day=1.0, moon=0, door=.0, flash=0)
KT = .752                                                        # the top of the kitchen table


def kit(x, view="wide", cam=None, people=(), things=(), lv=None, day=False, snd=(), **k):
    return sh(x, "farm_kitchen", view, cam or Cam(push=.25), people, things, {**(KD if day else KN), **(lv or {})}, snd, (("room", .6), ("fire", .22)), **{**dict(aperture=.7, fog=.12, focus=people[0].id if people else 3.2, expose=1.1), **k})


UP = dict(moon=1.0, day=0, lamp=0, hall=.12, stair=0, way=0, candle=0, fire=0)


def up(x, view="bed", cam=None, people=(), things=(), lv=None, snd=(), **k):
    return sh(x, "farm_upstairs", view, cam or Cam(push=.2), people, things, {**UP, **(lv or {})}, snd, (("room", .5), ("wind", .3)), **{**dict(aperture=.7, fog=.12, focus=people[0].id if people else 3.0, expose=1.25), **k})


BLANKET = Thing("k06_blanket", at=(-3.42, 3.02, .50))
BED, EDGE, VISIT = (-3.42, 3.02), (-2.86, 2.75), (-2.12, 2.50)
CASES = [("k06_case", 3.05, -1.35, 82, 0), ("k06_case_dark", 3.05, -2.10, 86, 0), ("k06_case_tan", 3.30, -.62, 74, 0), ("k06_case_green", 4.05, -.35, 8, 0), ("k06_case", 4.85, -.42, -6, 0), ("k06_case_dark", 5.60, -.55, -20, 0), ("k06_case_tan", 4.45, -1.35, 26, 0), ("k06_case_green", 5.25, -1.65, -34, 0), ("k06_case", 5.75, -2.30, 78, 0), ("k06_case_tan", 4.10, -2.15, 58, 0), ("k06_case_dark", 4.75, -.38, 3, .47)]
HATSUP = [("k06_bowler", 4.05, -.35, 40, .43), ("k06_hat", 3.05, -2.10, 10, .49), ("k06_hat_grey", 4.45, -1.35, 70, .39), ("k06_straw", 5.25, -1.65, 0, .43)]


def boxes(n, step=0.0, t0=0.0, hats=0):
    """n suitcases of the guests in the box room; with step they come one after the other."""
    return [Thing(a, at=(x, y, z), rz=r, id=f"c{i}", **(dict(show=(lambda t, i=i: t > t0 + step * i)) if step else {})) for i, (a, x, y, r, z) in enumerate(CASES[:n])] + [Thing(a, at=(x, y, z), rz=r, id=f"h{i}") for i, (a, x, y, r, z) in enumerate(HATSUP[:hats])]


# ---- the station
SN = dict(sky=(.060, .085, .145), moon=.9, sun=0, lamps=.9, inside=.55, train=.42)
SD = dict(sky=(.62, .64, .68), moon=0, sun=.45, lamps=.15, inside=.2, train=.12)
SE = dict(sky=(.30, .30, .38), moon=0, sun=.45, lamps=.8, inside=.5, train=.40)
STEAM, STILL = (("train", .8), ("wind", .35)), (("wind", .5), ("night", .3))
BOARD = lambda: [Pic(sign("لابورت", (1200, 215), (44, 40, 34), (214, 196, 152)), "board")]   # noqa: E731


def st(x, view="train", cam=None, people=(), things=(), lv=SE, snd=(), quiet=False, **k):
    return sh(x, "prairie_station", view, cam or Cam(push=.4), people, things, lv, snd, STILL if quiet else STEAM, pics=BOARD(), **{**dict(aperture=.55, fog=.34 if lv is SN else .5, focus=people[0].id if people else 7.0, expose=1.2 if lv is SN else 1.0), **k})


# ---- the office of the agent, the lawyer, the sheriff, the investigators
ON = dict(lamp=1.0, day=0, sun=0, night=.8, hall=.6, spot=.35)
OD = dict(lamp=.25, day=.75, sun=1.0, night=0, hall=.2, spot=.15)
CH1, CH2, CH3 = (.1, 1.42), (-.25, -.62), (1.20, -.52)
EYE1, EYE2 = (.1, 1.4, 1.2), (-.25, -.6, 1.2)


def off(x, view="desk", cam=None, people=(), things=(), lv=ON, snd=(), board_=None, **k):
    return sh(x, "case_office_1900", view, cam or Cam(push=.25), people, things, lv, snd, (("room", .6),), pics=[Pic(board_ or board(1, -9), "board")], **{**dict(aperture=.6, fog=.15, focus=people[0].id if people else 3.0, expose=1.1), **k})


HEAP = lambda n: [flat("envelope", -.5 + .16 * (i % 7), .40 + .10 * (i % 4), .783 + .004 * i, (i * 53) % 90 - 45, cover(i % 9 + 1, PAPERS[i % 3]), id=f"e{i}") for i in range(n)]   # noqa: E731
PAPERS = ((208, 194, 162), (222, 212, 190), (190, 176, 146))

# ---- court and prison
CD = dict(day=.8, sun=.9, lamp=.3, moon=0, cellday=0, passage=0)
CN = dict(day=0, sun=0, lamp=0, moon=1.0, cellday=0, passage=.65)
CM = dict(day=0, sun=0, lamp=0, moon=0, cellday=.8, passage=.4)
judge = lambda do="sit-calm", **k: man("man_suit2", (0, 4.12), 0, do, "judge", lift=.41, **k)   # noqa: E731
COT, COTSIT, STOOL = (19.05, 1.05), (19.42, .6), (20.35, .78)
PASTOR = lambda look=(19.4, .6, 1.1): man("man_suit", STOOL, -88, "sit-calm", "past", look=look)   # noqa: E731


def town_view(size=(900, 420)):
    """What the windows of the courthouse look at by day: a pale sky, far roofs and bare trees, out of focus."""
    def mk():
        from PIL import ImageDraw, ImageFilter
        W, H = size; g = np.linspace(0, 1, H)[:, None, None]; a = (1 - g) * np.array([150, 170, 190.]) + g * np.array([232, 220, 198.]); im = Image.fromarray(np.repeat(a, W, 1).astype("uint8")); d = ImageDraw.Draw(im); r = np.random.default_rng(4)
        for i in range(9):
            x, w, h = i * W / 8.5 + r.uniform(-20, 20), r.uniform(70, 130), r.uniform(60, 120); c = tuple(int(v * r.uniform(.8, 1.05)) for v in (118, 104, 92)); d.rectangle((x, H * .82 - h, x + w, H), fill=c); d.polygon([(x - 8, H * .82 - h), (x + w / 2, H * .82 - h - 38), (x + w + 8, H * .82 - h)], fill=tuple(int(v * .72) for v in c))
        for i in range(12):
            x, h = r.uniform(0, W), r.uniform(150, 260); d.line((x, H, x, H - h), fill=(84, 74, 66), width=6); [d.line((x, H - h * f, x + s * h * .28, H - h * (f + .25)), fill=(92, 82, 74), width=3) for f in (.45, .6, .75) for s in (-1, 1)]
        return im.filter(ImageFilter.GaussianBlur(3.2))
    return lambda t: (f"townview{size}", mk)


def court(x, view="court", cam=None, people=(), things=(), lv=CD, snd=(), **k):
    if view in ("court", "rail"):
        k["pics"] = [*k.get("pics", ()), Pic(town_view(), at=(13.5, 1.0, 3.2), size=(26, 12), rz=-90, emit=lambda t, v=lv: 2.1 * (v["day"](t) if callable(v["day"]) else v["day"]))]
    return sh(x, "courthouse_1908", view, cam or Cam(push=.35), people, things, lv, snd, (("room", .7), ("drips", .35) if view in ("cell", "bars") else ("crowd", .12)), **{**dict(aperture=.55, fog=.2, focus=people[0].id if people else 4.0, expose=1.2), **k})


def public(*P):
    return [man(n, (x, y), 180, "sit-calm", f"pub{i}") for i, (n, x, y) in enumerate(P)]


# ---- Norway
FD = dict(sky=(.82, .85, .90), moon=0, sun=.35, hearth=.5)
FE = dict(sky=(.34, .33, .42), moon=0, sun=.65, hearth=1.0)
FN = dict(sky=(.055, .080, .135), moon=.9, sun=0, hearth=.8)


def fj(x, view="wide", cam=None, people=(), things=(), lv=FD, snd=(), **k):
    return sh(x, "norway_fjord", view, cam or Cam(push=.6), people, things, lv, snd, (("sea", .35), ("wind", .45)), **{**dict(aperture=.45, fog=.16, haze=.0036, haze_col=(.028, .042, .075) if lv is FN else (.17, .165, .20) if lv is FE else (.38, .41, .45), focus=people[0].id if people else 14.0, expose=1.25 if lv is FN else 1.0), **k})


# ---- the town (Chicago; without the shop's name also La Porte)
GN = dict(sky=(.050, .070, .120), moon=.8, sun=0, gas=.9, shop=.9, fire=0)
GD = dict(sky=(.70, .72, .76), moon=0, sun=.45, gas=0, shop=.6, fire=0)
GE = dict(sky=(.34, .32, .38), moon=0, sun=.7, gas=.7, shop=.9, fire=0)


def town(x, view="street", cam=None, people=(), things=(), lv=GD, snd=(), shop=True, **k):
    return sh(x, "chicago_candy_shop", view, cam or Cam(push=.5), people, things, lv, snd, (("room", .5),) if view == "counter" else (("city", .45),), pics=[Pic(sign("حلويات"), "sign")] if shop else [], **{**dict(aperture=.5, fog=.35, focus=people[0].id if people else 7.0), **k})


# ---- the shadow play
def sheet(x, people=(), things=(), view="sheet", cam=None, lv=None, snd=(), **k):
    """Everybody is only a black shape before the lit linen."""
    return sh(x, "shadow_sheet", view, cam or Cam(push=.25), people, things, {**dict(sheet=fire(.9, 4), cold=0, red=0, low=0), **(lv or {})}, snd, (("dread", .35), ("room", .5)), **{**dict(aperture=.3, fog=0, focus=5.0, expose=.95), **k})


cut = lambda kind, x, y, z, w, h=None: Thing("k04_card", at=(x, y, z + (h or w) / 2), s_=(w, 1, h or w), pics={"face": shape(kind)}, casts=False, id=f"{kind}{x}")   # noqa: E731

# ---- papers on the table
flat = lambda n, x, y, z=.002, rz=0.0, pic=None, **k: Thing(n, at=(x, y, z), tilt=(-90, 0), rz=rz, pics={"face": pic} if pic else {}, **k)   # noqa: E731
notes_ = lambda x, y, rz=0, z=.002, **k: Thing("k06_notes", at=(x, y, z), rz=rz, id=f"n{x}{y}{z}", **k)   # noqa: E731
coins_ = lambda x, y, rz=0, z=0.0, **k: Thing("k06_coins", at=(x, y, z), rz=rz, id=f"co{x}{y}{z}", **k)   # noqa: E731


def tab(x, view="low", things=(), pics=(), snd=(), cam=None, lamp=1.0, cold=.10, **k):
    return sh(x, "table_top", view, cam or Cam(push=.10, truck=.06), (), things, {"lamp": lamp, "cold": cold}, snd, (("room", .6),), pics=list(pics), **{**dict(aperture=1.2 if view == "low" else .8, focus={"low": (.03, .06, .02), "top": (0, .02, .01), "flat": (0, 0, .004)}[view]), **k})


def read(x, pic, n="letter", rz=3, zoom=(.62, .54), aim=(0, .03), snd=(("paper", .1, .8, .5),), more=(), **k):
    """A paper from above, near enough to be read."""
    return tab(x, "top", [flat(n, 0, .03, .003, rz, pic), *more], cam=Cam(zoom=zoom, aim=aim, hand=.35), snd=snd, aperture=.7, **k)


def on_map(x, pic, snd=(), cam=None, **k):
    return tab(x, "flat", [], [Pic(pic, at=(0, .02, .004), size=(1.02, .574), tilt=(-90, 0), emit=1.5)], snd, cam or Cam(push=.08), lamp=.5, cold=.5, aperture=.5, **k)


NEWS = newspaper("سر مزرعة لابورت", "", name="THE EVENING PAPER"); NEWS2 = newspaper("لغز مزرعة لابورت", "", name="THE MORNING PAPER", seed=9)
NO, NY, CHI, LAP = (10.4, 63.4, "النرويج"), (-74.0, 40.7, "نيويورك"), (-87.7, 41.9, "شيكاغو"), (-86.7, 41.6, "لابورت")
ADV = ["أرملة جميلة تملك", "مزرعة كبيرة في ريف", "لابورت، إنديانا", "ترغب بالتعرف", "إلى سيد محترم"]
WOMAN, GUEST = portrait(9, True), portrait(31, False, True)
RED, SKY, SAND = {"dress": (.8, .6, .5)}, {"dress": (.6, .75, .9)}, {"dress": (.9, .7, .5)}


def kids(*P):
    """Children, always from behind or far: (name, x, y, face, movement, size, colours)."""
    return [Actor(n, at=(x, y), face=f, do=d, id=f"kid{i}", scale=c, tint=t) for i, (n, x, y, f, d, c, t) in enumerate(P)]


def flame(x, y, z, w, i, v=3.2, **k):
    return Thing("k04_flame", at=(x, y, z), s_=w, pics={"face": flames(i + 1)}, emit={"face": v}, casts=False, id=f"fl{i}", r=3, **k)


BLAZE = [flame(-3.0, -.35, 3.7, 4.4, 0), flame(-.6, -.35, 5.2, 6.4, 1), flame(1.9, -.35, 3.8, 5.0, 2), flame(-.4, -.55, 1.0, 3.2, 3), flame(5.6, 1.2, 2.4, 4.0, 4), flame(2.6, -.5, 1.3, 3.0, 5), flame(-2.4, -.5, 1.0, 2.8, 6)]
FIRE = {**NIGHT, "sky": (.050, .060, .10), "moon": .25, "porch": 0, "window": lambda t: (3.2 * fire(1.0, 2)(t), 1.5 * fire(1.0, 2)(t), .5), "upper": lambda t: (2.6 * fire(1.0, 5)(t), 1.2, .4), "rest": lambda t: (2.8 * fire(1.0, 8)(t), 1.2, .4), "fire": fire(1.0, 3)}
SMALL = lambda *P: [Thing("k06_boot", at=(x, y, .002), rz=r, s_=c, id=f"shoe{i}") for i, (x, y, r, c) in enumerate(P)]   # noqa: E731
HATPOST = lambda n, **k: Thing(n, at=(12.5, -5.0, 1.36), rz=30, tilt=(4, 8), **k)   # noqa: E731

shots = [
    # ================================================================ the hook
    up(612, "corridor", Cam(push=.35, hand=.3), lv=dict(stair=lambda t: .75 * ease(t / 2.6) * fire(1.0)(t), hall=.10), snd=[("steps_wood", .5, 2.2, .7)], at=0.0, expose=2.3, focus=4.0),
    up(612, "bed", Cam(push=.25), [ander_bed(BED, 0, "sleeping", lift=.50)], [BLANKET], lv=dict(hall=0, candle=lambda t: .55 * ease((t - .4) / 2.0)), snd=[("steps_wood", .1, 1.4, .5), ("door", 1.3, 1.1, .5)], at=H(614.3) - .2, expose=1.9),
    up(612, "face", Cam(push=.06, rise=.10, hand=.5), [ander_bed(BED, 0, [(0, "sleeping"), (1.8, "wake-up")], lift=.50)], [BLANKET], lv=dict(hall=0, candle=lambda t: .55 + .35 * ease(t / 2)), snd=[("breath", 1.2, 1.6, .6), ("riser", .8, 3.0, .45)], at=H(617.0) - .2),
    up(612, "over", Cam(push=.35, hand=.5), [belle(VISIT, -115, "idle-lantern", look=(-3.42, 3.7, .7))], [candle()], lv=dict(hall=0, candle=fire(.62)), snd=[("silence", 0, .3, .8), ("low_hit", .35, None, .8), ("dread", .5, 4, .6)], at=H(620.9) - .2, expose=1.45),
    burnt(0, "ruin", Cam(push=.5), lv=BD, snd=[("fire", 0, None, .3)], at=H(1234.7) - .25, fog=.8, focus=11.0),
    st(0, "train", Cam(push=.5), [belle((-.4, 1.35), -90, [(0, "walk-female", (-5.2, 1.0))], hold=CASE_L)], lv=SN, snd=[("steps_wood", 0, 3.2, .5)], at=H(1241.05) - .1, fog=.95),
    farm(0, "road", Cam(push=1.4, hand=.12), lv=dict(porch=0, window=keys((0, .42), (3.6, .40), (4.2, .0))), snd=[("switch", 3.7, None, .4)], at=TI, expose=1.05, focus=16.0),
    # ================================================================ who she was
    off(20, "board", Cam(push=.35, truck=.10), [man("man_suit3", (-1.55, .30), -98, "stand-look-down", "det", look=(-2.75, -.6, 1.5))], board_=board(4, .2, .35), lv={**ON, "spot": .42, "lamp": .55}, focus=(-2.75, -.6, 1.5), snd=[("switch", .1, None, .5)], at=D0),
    kit(33.3, "table", Cam(push=.30), [belle((.55, 1.08), 0, "sitting-writing", look=(.35, .55, .8))], [Thing("k06_moneybox", at=(.10, .52, KT), rz=8), notes_(.44, .52, 12, KT), notes_(.44, .52, 6, KT + .025), notes_(.68, .48, -14, KT), coins_(.30, .32, 20, KT)], snd=[("paper", .4, 2.2, .5), ("coins", 2.6, 1.2, .5)]),
    kit(38.0, "hooks", Cam(push=.25, zoom=(.52, .46), aim=(.42, -.96)), things=SMALL((-2.62, -.30, 76, 1), (-2.60, -.44, 84, 1), (-2.63, .02, 70, .84), (-2.61, -.10, 80, .84)), lv=dict(lamp=lambda t: 1.0 - .62 * ease((t - 1.0) / 2.0)), focus=(-2.6, -.2, .06), dist=4.4, expose=2.5),
    tab(41.4, "low", [flat("photo", -.04, .02, .012, 8, WOMAN), flat("letter", .10, .14, .002, -14, form("محضر", "", 8, seed=5, seal=None)), flat("envelope", -.24, .16, .006, 24, cover(3)), flat("photo", .20, .02, .008, -16, portrait(21, False, True), id="ph2"), CAND(.30, .24)], snd=[("paper", .2, .8, .5)]),
    read(48.4, NEWS, rz=-4, zoom=(.66, .56), more=[flat("photo", -.18, -.035, .008, 14, WOMAN)]),
    farm(56.7, "road", Cam(push=1.6, hand=.3), how="storm", lv=dict(flash=lightning(2.1, v=.8), window=.55), snd=[("thunder", 2.7, 3.2, .6)]),
    st(62.95, "east", Cam(push=.4), lv={**SN, "lamps": keys((0, .85), (1.0, .8), (1.25, 0)), "inside": keys((0, .5), (2.1, .5), (2.3, 0)), "sky": (.05, .07, .115)}, snd=[("rain", 0, None, .7), ("switch", 1.1, None, .4), ("switch", 2.15, None, .4)], quiet=True, fog=.8, expose=1.4),
    farm(66.3, "road", Cam(start=(1.4, .1, 6.5), push=1.4, zoom=(.80, .74), hand=.3), how="storm", lv=dict(window=.62, porch=.35)),
    farm(74.2, "pen", Cam(push=.6, hand=.3), how="storm", lv=dict(flash=lightning(.9, 2.6), porch=0), snd=[("thunder", 1.3, 2.6, .7)]),
    farm(78.2, "window", Cam(start=(-.30, .0, -.45), push=1.0, truck=.3, aim=(-.25, .10), hand=.9), how="storm", lv=dict(window=.55, porch=.3), snd=[("steps_gravel", .3, 4.6, .55), ("breath", 2.5, 2.4, .4)], focus=(5.7, 1.6, 1.9)),
    farm(85.0, "porch", Cam(push=.35, hand=.4), how="storm", lv=dict(porch=failing(.9, 4), flash=lightning(1.8, v=.5)), snd=[("door", .8, 1.3, .5)], focus=(.5, -1.25, 2.3)),
    farm(88.2, "window", Cam(start=(.15, .06, .55), push=.55, hand=.5, zoom=(.66, .58)), [belle((7.3, 3.0), -90, [(0, "stand-calm"), (2.0, "walk-female", (6.15, 2.9)), (4.2, "stand-calm")], lift=.40)], how="storm", lv=dict(window=flicker(.55, .25), porch=.2, flash=lightning(4.4, v=.5)), snd=[("thunder", 4.9, 2.2, .5)], focus=(5.7, 1.6, 1.9)),
    kit(95.15, "wide", Cam(push=.45, hand=.3), [belle((1.55, 1.15), 90, "stand-calm")], lv=dict(flash=lightning(1.7, v=1.2), lamp=flicker(.85, .2)), snd=[("rain", 0, None, .5), ("thunder", 2.1, 2.2, .6), ("dread", 0, None, .4)]),
    kit(153.4, "table", Cam(push=.15, start=(.05, .02, .1)), [belle((-.62, 1.30), 0, "help-one-arm", look=(0, .35, 1.7))], lv=dict(lamp=keys((0, .9), (1.2, .75), (1.9, 0)), stove=.25, moon=.7), snd=[("rain", 0, None, .4), ("switch", 1.7, None, .5)]),
    farm(156.0, "road", Cam(start=(.8, .1, 3.0), push=.8), how="storm", lv=dict(window=keys((0, .5), (.7, .45), (1.0, 0)), porch=0)),
    farm(159.1, "yard", Cam(push=.5, hand=.3), how="storm", lv=dict(flash=lightning(.5, 1.9, 2.3, v=1.3), window=0, porch=0), snd=[("thunder", .9, 3.4, .9)]),
    # ================================================================ Norway
    fj(163.6, "wide", Cam(push=1.0), snd=[("birds", .4, 2.2, .4)], join="dip.7"),
    tab(166.4, "low", [flat("photo", .02, .03, .014, -9, WOMAN), flat("letter", -.12, .15, .002, 16, form("", "", 9, seed=3, seal=None)), flat("envelope", .22, .15, .004, -20, cover(1)), flat("letter", .30, .02, .0, 40, form("وثيقة", "", 8, seed=8, seal=None), id="l2"), CAND(-.19, .30)], cam=Cam(push=.14, truck=-.05), snd=[("paper", .3, 1.0, .4)]),
    off(172.2, "desk", Cam(push=.35), [man("man_suit3", CH1, 0, "sit-desk-read", "det", look=(0, .75, .8))], [flat("photo", .02, .72, .784, 170, WOMAN)], snd=[("paper", 1.2, .8, .5), ("tick", 0, None, .4)]),
    fj(177.3, "house", Cam(push=.6), [sister((.05, -11.3), 180, "stand-calm", id="mother"), man("man_jacket2", (-2.6, -11.6), 60, "farm-harvest", "father", True)], things=[Thing("k06_crate", at=(-2.08, -11.90, .15), rz=32)], snd=[("birds", .5, 3, .4)]),
    fj(185.05, "house", Cam(start=(-.1, .1, -.6), push=.5), [man("man_jacket2", (1.05, -11.1), -40, "stand-calm", "father", True), sister((1.65, -11.55), -48, "stand-calm", id="mother"), *kids(("boy2", -2.75, -10.30, 130, "stand-calm", 1.32, {}), ("girl2", -2.26, -10.77, 142, "stand-calm", 1.22, SKY), ("boy", -1.78, -10.87, 136, "idle-subtle", 1.15, {}), ("girl", -1.29, -11.34, 146, "stand-calm", 1.08, RED), ("boy2", -0.81, -11.44, 132, "stand-calm", 1.02, {"shirt": (.7, .6, .5)}), ("girl2", -0.32, -11.91, 140, "idle-subtle", 0.95, SAND), ("boy", 0.17, -12.02, 137, "stand-calm", 0.88, {}), ("girl", 0.65, -12.48, 144, "stand-calm", 0.78, {}))], focus="kid3"),
    fj(191.4, "pier", Cam(push=.4), [Actor("girl", at=(-3.95, 5.6, .10), face=180, do="stand-calm", id="kid0", scale=.82)]),
    fj(194.3, "wide", Cam(start=(2.2, -.9, 4.4), push=.9, aim=(1.5, -1.6)), [belle((-6.6, -6.4, -.02), 60, [(0, "walk-female", (-4.4, -4.6)), (3.4, "stand-look-down")])], lv={**FE, "sun": .35}),
    fj(201.1, "pier", Cam(start=(.6, -.05, 3.8), push=.5, aim=(0, -.55)), [belle((-3.95, 6.9, .10), 168, "sit-ground-idle")], lv=FN, snd=[("splash", 1.0, 1.0, .2)]),
    fj(217.4, "house", Cam(start=(.8, .0, .5), push=.35, aim=(.45, 0)), [belle((-.35, -11.4), 60, "farm-harvest")], things=[Thing("k06_crate", at=(.17, -11.70, .15), rz=28)]),
    fj(221.3, "house", Cam(start=(.2, .0, .8), push=.5), [man("man_suit2", (-2.35, -12.2), 60, "idle-listening", "n1", True, look=(1, -11, 1.4)), sister((-1.75, -12.6), 100, "idle-talking", id="n2", look=(-2.3, -12.2, 1.5)), belle((-.3, -11.2), 90, [(0, "walk-female", (2.0, -11.1))])], lv={**FD, "sun": .1}),
    fj(228.2, "pier", Cam(start=(.4, .1, .8), push=.9), [belle((-3.95, 4.9, .10), 178, "stand-calm", look=(3, 60, 6))], lv=FE, snd=[("birds", .6, 3, .4)]),
    fj(235.1, "house", Cam(start=(.3, .05, -.3), push=.4), [belle((-1.9, -11.0), 100, "farm-harvest"), man("man_1900b", (-.3, -11.9), -60, "farm-plantseed", "w1")], things=[Thing("k06_crate", at=(-1.32, -10.90, .15), rz=80)]),
    tab(239.1, "low", [Thing("k06_moneybox", at=(-.02, .10, 0), rz=14), coins_(.17, .02), coins_(-.02, .10, 60, .012), *[coins_(.17, .02, 33 * i, .021 * i, show=lambda t, i=i: t > .5 + .8 * i) for i in (1, 2)]], cam=Cam(push=.12), snd=[("coins", .5, 1.0, .6), ("coins", 1.9, 1.0, .5)]),
    # ================================================================ America
    sh(243.1, "ship_deck_fog", "rail", Cam(push=.5, truck=.12, hand=.5), [belle((2.55, 1.55), 82, "idle-rail", look=(40, 14, 2)), man("man_1900b", (2.55, 3.4), 90, "idle-rail", "p1"), sister((1.5, 5.6), 60, "stand-calm", id="p2")], [Thing("k06_case_tan", at=(2.0, 1.0, 0), rz=60)], dict(sky=(.50, .56, .66), moon=0, sun=.85, lamp=.7, inside=.6), [("horn", .8, 2.4, .35)], (("sea", .7), ("wind", .5)), fog=.30, aperture=.5, expose=1.05),
    on_map(247.3, world(-37, 55, 142, style="old", points=[NO, (*NY[:2], "\u00a0" * 15 + NY[2])], links=[(0, 1)], t0=.1, step=.7, fs=42), snd=[("sea", 0, None, .3)]),
    off(253.2, "desk", Cam(start=(.1, .02, .2), push=.25), [belle((-1.15, .95), 78, "pickup-table", look=(-.3, .8, .8)), man("man_suit", CH1, 0, "sit-desk-read", "boss", look=(.1, .7, .8))], [Thing("k06_cup", at=(-.42, .78, .778))], OD, [("glass", .9, None, .4)]),
    tab(256.3, "top", [Thing("k06_moneybox", at=(.02, .10, 0), rz=4), notes_(-.02, .10, 80, .012), coins_(.21, -.03, 10), notes_(-.22, .0, 18), coins_(-.08, -.10, 150, show=lambda t: t > 1.4)], cam=Cam(zoom=(.95, .84)), snd=[("coins", 1.3, 1.1, .6), ("paper", 3.0, .8, .4)]),
    off(261.2, "visitor", Cam(push=.25), [sister(CH2, 180, "sitting-talking", look=EYE1), man("man_suit3", CH3, 208, "sit-calm", "det", look=EYE2)], lv=OD),
    kit(265.8, "cups", Cam(push=.2), [belle((.55, 1.08), 0, "sitting-writing", look=(.40, .62, .8))], [notes_(.36, .56, 10, KT), notes_(.36, .56, 4, KT + .025), notes_(.36, .56, 14, KT + .05), coins_(.14, .60, 0, KT)], snd=[("paper", .5, 1.8, .5), ("coins", 2.6, 1.0, .5)]),
    town(270.3, "street", Cam(push=.8), [belle((-4.0, -1.25), 88, [(0, "walk-female", (3.6, -1.1))]), man("man_suit3", (-4.05, -.62), 90, [(0, "walk-female", (3.55, -.50))], "mads", True)], lv=GE),
    town(278.4, "counter", Cam(push=.35), [belle((.75, 3.5), -20, [(0, "stand-calm"), (2.8, "stand-look-down")]), man("man_suit3", (1.75, 3.55), -35, "idle-foldarms", "mads", look=(.4, 1.6, 1.2))], lv={**GD, "shop": keys((0, .85), (2.6, .8), (4.6, .35)), "sky": (.4, .42, .46)}, snd=[("tick", 0, None, .5)], fog=.1, expose=1.4),
    town(284.2, "front", Cam(push=.35, hand=.6), [], [flame(-1.9, .75, .30, 3.0, 0), flame(-1.0, .95, .25, 3.5, 1), flame(-.1, .85, .30, 3.2, 2), flame(.7, 1.1, .25, 3.4, 3), flame(1.95, 1.0, -.1, 3.5, 4), flame(-.5, 2.2, .3, 3.9, 5)], lv={**GN, "shop": 0, "gas": .4, "fire": fire(1.0, 2)}, snd=[("fire", 0, None, .9), ("glass", .4, None, .5), ("crowd", 0, None, .3)], focus=6.0, fog=.6),
    tab(287.5, "low", [Thing("lantern", at=(.05, .14, .2176), s_=.64, emit={"wooden_lantern_01_glass": keys((0, 1.0), (2.2, 1.4), (3.1, 6), (3.4, 0))}), flat("envelope", -.20, .02, .002, 20, cover(4))], cam=Cam(push=.12, rise=.02), lamp=lambda t: flicker(.7, .3)(t) * (1 + 1.5 * ease((t - 2.4) / .7)) * (t < 3.4) + .03, cold=.5, focus=(.05, .10, .15), snd=[("fire", 0, 3.3, .4), ("whoosh", 2.9, .8, .5), ("silence", 3.4, 1.0, .7)]),
    town(292.3, "counter", Cam(start=(.1, .0, .15), push=.3, hand=.4), [man("man_suit2", (.2, 1.95), 98, "idle-lantern", "insp", True, look=(1.0, 2.8, .9))], [lantern("insp")], lv={**GN, "shop": .10, "gas": .15, "fire": .05}, snd=[("steps_wood", .2, 1.4, .4)], lamps=[GLOW(.55, 1.75, 1.05, 6)], expose=2.0, fog=.5),
    off(296.4, "desk", Cam(start=(-.05, .02, .15), push=.3), [man("man_suit", CH1, 0, "sitting-talking", "agent", look=EYE2), belle(CH2, 180, "sit-calm", look=EYE1)], [notes_(-.02, .56, 10, .782), notes_(-.02, .56, 3, .807)], OD, [("paper", 1.0, .9, .5)]),
    town(301.4, "street", Cam(start=(.4, .3, 1.0), push=.6, hand=.5), [], [f for i, (wx, wz) in enumerate(((-1.683, 4.15), (.15, 4.15), (1.983, 4.15), (.15, 7.75), (1.983, 7.75))) for f in (flame(wx - .06, .13, wz, 1.55, 2 * i, 2.6), flame(wx + .10, .07, wz - .02, 2.15, 2 * i + 1, 2.2))], lv={**GN, "shop": 0, "fire": fire(.5, 6)}, snd=[("fire", 0, None, .8), ("crowd", .3, 3, .35), ("bell_shop", .8, 2.0, .5)], focus=9.0, fog=.7, shop=False),
    read(306.4, form("وثيقة تأمين", "", 7, seed=5, t0=.8), rz=-3, zoom=(.80, .70), more=[notes_(-.20, .02, 80), notes_(-.20, .02, 74, .027), notes_(.21, .0, 95, show=lambda t: t > 1.6)], snd=[("paper", .1, .8, .5), ("paper", 1.6, .6, .5)]),
    sheet(311.3, kids(("girl2", -.95, -.75, 180, "stand-calm", 1.12, {}), ("girl", -.38, -.70, 176, "idle-subtle", 1.02, {}), ("girl2", .20, -.72, 184, "idle-subtle", .90, {}), ("girl", .72, -.70, 180, "stand-calm", .78, {})), snd=[("silence", 1.5, .5, .5)]),
    sheet(313.35, kids(("girl2", -.95, -.75, 180, "stand-calm", 1.12, {}), ("girl", .72, -.70, 180, "stand-calm", .78, {})), cam=Cam(push=.15, start=(0, 0, .02)), lv=dict(sheet=keys((0, .9), (1.6, .45)))),
    up(315.4, "corridor", Cam(push=.35), [man("man_suit3", (-.10, 2.4), 0, [(0, "stand-look-down"), (1.4, "walk-large", (.02, .4))], "doc", hold=CASE_R), belle((.30, 2.9), -20, "stand-look-down")], lv=dict(hall=1.0, lamp=.6, moon=.5), snd=[("steps_wood", 1.4, 2.4, .5)]),
    kit(319.4, "cups", Cam(start=(.02, .0, .1), push=.22), [], [Thing("k06_cup", at=(.02, .42, KT), s_=.8), Thing("k06_cup", at=(.18, .50, KT), s_=.8, id="cup2"), CAND(.02, .78, KT, failing(1.0, 3))], lv=dict(lamp=.45, moon=.9), snd=[("tick", 0, None, .5)], focus=(.1, .46, .80)),
    off(323.4, "visitor", Cam(start=(.0, .02, .15), push=.25), [belle(CH2, 180, "sit-calm", look=(.1, 1.3, 1.0))], lv={**OD, "sun": .5}, snd=[("paper", .8, .8, .4)]),
    read(328.4, form("وثيقة تأمين", "على الحياة", 7, seed=6), rz=6, zoom=(.92, .84), aim=(.0, .02), more=[flat("letter", -.16, .05, .001, -8, form("وثيقة تأمين", "على الحياة", 7, seed=7), id="l2"), notes_(.20, -.02, 100), notes_(.20, -.02, 92, .027)]),
    kit(332.4, "table", Cam(start=(0, 0, .1), push=.2, zoom=(.66, .60), aim=(-.09, -.17)), [], [Thing("k06_bowler", at=(-.30, .42, KT + .006), rz=30), Thing("k06_cup", at=(.10, .62, KT))], lv=dict(lamp=.8, moon=.6), snd=[("tick", 0, None, .6)], dist=2.52, focus=(-.2, .45, .85)),
    read(336.7, form("وثيقة تأمين", "على الحياة", 6, seed=12, t0=1.3), rz=-5, aim=(0, .0), snd=[("paper", .1, .8, .5), ("sting", 3.2, None, .4)]),
    up(341.4, "corridor", Cam(start=(-.15, .02, .5), push=.25, hand=.35), [man("man_jacket2", (-.38, 1.6), 60, "angry", "r1", look=(.35, 1.9, 1.6)), man("man_suit3", (.36, 1.95), -70, "idle-foldarms", "doc", look=(-.38, 1.6, 1.6)), sister((-.10, 2.7), 20, "idle-listening", id="r2", look=(.36, 1.9, 1.5))], lv=dict(hall=1.0, lamp=.6, moon=.4), snd=[("crowd", 0, None, .25)]),
    read(346.3, form("شهادة وفاة", "نوبة قلبية", 6, seed=15, t0=1.9), rz=3, aim=(0, .02), snd=[("paper", .1, .7, .5)]),
    off(351.4, "desk", Cam(start=(.0, .02, .25), push=.3), [belle((.30, -.25), 188, [(0, "pickup-table"), (2.6, "stand-look-down")], look=(0, .6, .85)), man("man_suit", CH1, 0, "sitting-talking", "agent", look=(.3, -.2, 1.4))], [flat("envelope", .22, .46, .782, 12, cover(2, back=True), show=lambda t: t < 2.6), Thing("envelope", on=("belle", "hand_r", "letter"), pics={"face": cover(2, back=True)}, show=lambda t: t >= 2.6, id="env2")], OD, [("paper", 2.3, .8, .5)]),
    tab(357.2, "low", [notes_(-.10 + .20 * (i % 3), .02 + .09 * (i // 3 % 2), 6 * i, .002 + .025 * (i // 6)) for i in range(12)] + [flat("envelope", -.28, .14, .002, 30, cover(2, back=True))], cam=Cam(push=.14, truck=.05), snd=[("paper", .3, 1.6, .5)]),
    on_map(361.4, world(-87.2, 42.3, 7.5, style="old", points=[CHI, LAP], links=[(0, 1)], t0=.1, step=.5, states=True, fs=44), snd=[("train", 0, None, .35)]),
    farm(364.6, "road", Cam(start=(.6, -.1, 5.2), push=.9, aim=(0, -1.0)), [belle((-2.1, -9.9), 172, [(0, "walk-female", (-1.35, -5.0))], hold=CASE_L), *kids(("girl2", -1.45, -10.3, 170, [(0, "walk-female", (-.75, -5.6))], 1.0, {}), ("girl", -2.85, -10.4, 170, [(0, "walk-female", (-2.0, -5.7))], .86, RED))], how="gold", snd=[("steps_gravel", 0, 5.6, .5), ("birds", .3, 2.4, .4)]),
    # ================================================================ the second husband
    farm(378.9, "porch", Cam(push=.4), [peter((-.35, -4.35), 176, [(0, "greeting"), (2.8, "idle-talking")], look=(-.7, -1.2, 1.9)), belle((-.75, -1.55, .45), 4, [(0, "stand-calm"), (3.6, "yes")], look=(-.35, -4.3, 1.6))], how="gold", snd=[("birds", .4, 2.6, .4), ("dog", 4.6, 1.0, .25)]),
    farm(387.3, "yard", Cam(push=.4), [peter((1.0, -4.6), -60, [(0, "walk-carry", (-1.9, -3.2))])], [Load("peter")], how="day", snd=[("steps_gravel", 0, 3.6, .5)]),
    farm(391.4, "pen", Cam(push=.5), [peter(G(12.0, -7.0), 80, [(0, "walk-large", (17.0, -6.3))])], how="day", snd=[("birds", 1.6, 2.2, .3)]),
    farm(396.3, "porch", Cam(start=(-1.0, -.05, .2), push=.3, aim=(-.85, -.05)), kids(("girl2", -.62, -4.0, 176, "stand-calm", 1.0, {}), ("girl", -.05, -4.1, 184, "idle-subtle", .82, RED)), how="gold"),
    kit(399.4, "hooks", Cam(start=(.2, -.1, .9), push=.35, zoom=(.80, .74), aim=(.1, -.25)), [], [Thing("k06_coat_small", at=(-2.78, .42, 1.28), rz=90), *SMALL((-2.60, .36, 80, 1), (-2.61, .50, 74, 1))], day=True, lv=dict(day=1.0), expose=2.5, snd=[("tick", 0, None, .4)], focus=(-2.75, .42, 1.0)),
    farm(404.3, "road", Cam(start=(1.0, .1, 3.5), push=.9), lv=dict(window=.55), snd=[("dog", 1.4, 1.2, .3)], fog=.9),
    kit(408.4, "range", Cam(push=.35, rise=.08), lv=dict(lamp=flicker(.8, .15), stove=.8), snd=[("dread", 0, None, .4)], focus=(2.7, .5, 1.6)),
    kit(413.2, "wide", Cam(start=(.1, .02, .1), push=.25), [belle((1.35, 1.75), -35, "idle-talking", look=(-.4, .6, 1.5)), man("man_jacket2", (-.95, 1.65), 60, "idle-listening", "n1", look=(1.3, 1.7, 1.5)), man("man_suit2", (-1.45, .55), 60, "idle-foldarms", "n2", look=(1.3, 1.7, 1.5))], lv=dict(lamp=.95)),
    kit(417.8, "range", Cam(start=(.35, .10, .6), push=.3, zoom=(.72, .62), aim=(.69, .47)), lv=dict(lamp=keys((0, .8), (4.0, .8), (4.12, 0)), stove=keys((0, .7), (4.0, .7), (4.12, .1)), moon=.5), snd=[("silence", 3.4, .6, .9), ("low_hit", 4.05, None, .9), ("door_slam", 4.05, None, .5)], dist=3.19, focus=(2.72, -.2, 1.95)),
    farm(426.4, "yard", Cam(start=(.2, .0, .5), push=.4), [man("man_jacket2", (-.55, -4.5), 120, "idle-talking", "n1", True, look=(.6, -4.0, 1.5)), sister((.45, -4.0), -70, "idle-listening", id="n2", look=(-.5, -4.5, 1.5)), man("man_jacket", (-.35, -3.1), 40, "idle-foldarms", "n3", True, look=(.2, -4.2, 1.5))], how="day"),
    farm(431.2, "pen", Cam(start=(.5, .1, .9), push=.5), [belle(G(13.6, -7.2), -75, "stand-calm", look=(0, -4, 1.4))], how="day", snd=[("birds", 1.0, 2.0, .2)]),
    off(435.3, "desk", Cam(push=.3), [man("man_suit2", CH1, 0, "sitting-talking", "c1", look=EYE2), sheriff((-1.05, .35), 100, "idle-foldarms", look=EYE1), man("man_jacket", CH3, 208, "sit-calm", "c3", look=EYE1)]),
    off(440.0, "visitor", Cam(start=(-.05, .02, .1), push=.35), [belle(CH2, 180, "sit-calm", look=(.4, 1.3, 1.2))], lv={**ON, "hall": .3}, snd=[("low_hit", 1.0, None, .5)]),
    farm(443.2, "road", Cam(start=(.8, -.1, 3.6), push=.8, aim=(0, -1.0)), kids(("girl2", -3.9, -13.6, 176, [(0, "walk-female", (-3.0, -9.2))], 1.10, {}), ("girl", -3.1, -13.7, 172, [(0, "walk-female", (-2.3, -9.3))], 1.12, SKY)), how="gold", snd=[("steps_gravel", 0, 5.6, .45), ("birds", 1.0, 2.5, .4)]),
    farm(449.3, "road", Cam(start=(2.5, -.1, 7.0), push=.5, zoom=(.92, .86), aim=(.4, -1.0)), kids(("girl2", -1.50, -8.5, 110, "idle-talking", 1.10, {}), ("girl", -.75, -8.6, -100, "idle-listening", 1.12, SKY)), how="gold"),
    sheet(455.2, [belle((.95, -.75), 178, "stand-calm"), peter((-.75, -.55), 176, "stand-calm")], [cut("table", .1, -.05, 0, 1.5, 1.15)], lv=dict(sheet=keys((0, .85), (2.2, .8), (2.7, .06))), snd=[("heartbeat", 0, 3, .6)]),
    farm(461.6, "road", Cam(start=(.4, .0, 6.2), push=.4, zoom=(.94, .90), aim=(0, -1.0)), kids(("girl2", -1.75, -8.2, 170, [(0, "stand-calm"), (.7, "walk-female", (-1.0, -5.0))], 1.10, {}), ("girl", -2.95, -9.6, 166, "stand-calm", 1.12, SKY)), how="dusk", focus="kid1"),
    off(464.4, "desk", Cam(start=(.15, .0, .0), push=.3), [man("man_suit2", CH1, 0, "sitting-talking", "c1", look=(0, -.6, 1.2)), *kids(("girl2", .02, -.62, 176, "stand-look-down", 1.10, {})), sheriff((-1.35, .75), 95, "idle-subtle", look=(0, -.6, 1.75))], lv=OD),
    off(469.1, "visitor", Cam(start=(.1, .02, .0), push=.25), [belle(CH2, 180, "sitting-talking", look=(.3, 1.3, 1.2)), sheriff((-1.55, -1.75), 140, "idle-foldarms", look=(-.25, -.6, 1.1))], lv=OD),
    off(473.2, "visitor", Cam(start=(-.35, -.05, 1.0), push=.25, zoom=(.80, .74), aim=(-.05, -.05)), [belle(CH2, 180, "sit-calm", bend={"neck_01": (18, 0, 0), "head": (14, 0, 0)})], lv={**OD, "sun": .4}, snd=[("cry", 1.4, 2.6, .35)]),
    farm(479.3, "porch", Cam(push=.35), [belle((-.42, -.75, .45), 178, [(0, "stand-calm"), (1.0, "open-door"), (3.4, "look-over-shoulder")])], how="dusk", lv=dict(porch=.8), snd=[("door", 1.2, 1.3, .5)]),
    up(485.3, "corridor", Cam(push=.35), kids(("girl2", -.02, 1.75, 178, [(0, "stand-calm"), (2.0, "walk-female", (-.02, 3.1))], 1.10, {})), lv=dict(hall=.9, moon=.6), snd=[("steps_wood", 2.0, 1.6, .4)]),
    up(491.3, "bed", Cam(push=.35), [], SMALL((-2.70, 3.34, 72, 1), (-2.72, 3.19, 82, 1)), lv=dict(hall=keys((0, .5), (1.2, .5), (1.6, 0)), moon=1.1), snd=[("silence", 1.3, .8, .7), ("low_hit", 1.5, None, .5)], expose=2.1, focus=(-3.2, 2.9, .5)),
    farm(495.1, "yard", Cam(start=(-.2, .0, .8), push=.3), [belle((.15, -3.75), -60, "idle-talking", look=(-1.0, -4.4, 1.5)), man("man_jacket2", (-1.0, -4.45), 105, "idle-listening", "n1", True, look=(.1, -3.7, 1.5)), sister((-1.35, -3.55), 80, "yes", id="n2", look=(.1, -3.7, 1.5))], how="day"),
    farm(502.3, "pen", Cam(start=(1.2, -.35, 3.0), push=.5, zoom=(.72, .60), aim=(-.11, -.31)), [], [HATPOST("k06_straw", s_=.8)], how="storm", lv=dict(moon=.8, porch=0), snd=[("dread", 0, None, .5), ("silence", 4.4, 1.2, .6)], dist=7.22, focus=(12.5, -5.0, 1.35), expose=1.6),
    # ================================================================ the advert
    farm(509.2, "yard", Cam(push=.4), [lam((-.7, -4.7), 60, [(0, "walk-relaxed", (.05, -4.1)), (1.8, "idle-listening")], look=(1.0, -3.2, 1.4), hold=CASE_L), belle((1.05, -3.25), -48, [(0, "stand-calm"), (2.2, "idle-talking")], look=(0, -4.1, 1.5))], how="day"),
    farm(514.0, "pen", Cam(start=(-.4, .1, 1.0), push=.5), [lam(G(14.6, -6.0), 40, "shovel-dig")], [Spade("lam")], how="gold", snd=[("digging", .3, 3.6, .35)]),
    kit(518.2, "table", Cam(start=(.08, .02, .15), push=.3), [belle((.55, 1.08), 0, "sitting-writing", look=(.45, .6, .8))], [flat("letter", .44, .56, KT + .002, 176, form("", "", 7, seed=4, seal=None)), CAND(.12, .62, KT), flat("envelope", .78, .42, KT + .002, 160, cover(5))], snd=[("paper", .2, .8, .5), ("tick", 0, None, .4)]),
    read(524.1, advert(ADV, 1.0, mark=2.2), rz=-2, zoom=(.52, .45), aim=(0, .01)),
    st(531.1, "bench", Cam(push=.35), [man("man_suit", (2.1, 3.30), 0, "sit-desk-read", "m", True, look=(2.05, 2.7, .95)), man("man_jacket", (2.95, 3.30), 0, "sit-calm", "m2", True)], [Thing("letter", on=("m", "hand_r", PAPER(1.7)), pics={"face": NEWS2})], SD, [("paper", 1.0, 1.0, .5)], quiet=True),
    off(539.3, "desk", Cam(start=(.05, .0, .5), push=.25), [ander(CH1, 0, "sitting-writing", look=(.05, .75, .8))], [flat("letter", .05, .72, .783, 178, form("", "", 7, seed=6, seal=None))], snd=[("paper", .3, .7, .4)]),
    tab(545.0, "low", [flat("envelope", -.30 + .105 * (i % 6) + .02 * (i % 4), -.02 + .075 * (i // 6), .002 + .0035 * i, (i * 47) % 70 - 35, cover(i % 9 + 1, PAPERS[i % 3]), id=f"e{i}") for i in range(20)], cam=Cam(push=.14, truck=.05), snd=[("paper", .1, 1.6, .5)]),
    on_map(548.4, world(-88.5, 42.0, 24, style="old", points=[LAP, (-93.3, 45.0, ""), (-97.1, 43.9, ""), (-89.6, 39.8, ""), (-80.0, 40.4, ""), (-91.1, 44.3, ""), (-94.6, 39.1, ""), (-81.7, 41.5, "")], links=[(i, 0) for i in range(1, 8)], t0=-.6, step=.17, states=True, fs=46), snd=[("train", 0, None, .4)]),
    st(551.8, "train", Cam(push=.4), [man("man_suit", (-1.0, 1.25), 80, [(0, "walk-suitcase", (1.6, 1.6))], "a", True, hold=CASE_R), man("man_suit3", (-3.6, 1.0), 80, [(0, "walk-suitcase", (-.8, 1.0))], "b", True, hold=CASE_R), man("man_jacket2", (-6.0, 1.5), 84, [(0, "walk-relaxed", (-2.0, 1.6))], "c", True)], snd=[("steps_wood", 0, 3.2, .6)]),
    farm(555.3, "road", Cam(start=(.7, .0, 3.4), push=.9, aim=(0, -.9)), [man("man_suit", (-3.45, -13.4), 174, [(0, "walk-suitcase", (-2.6, -9.6))], "a", True, hold=CASE_R)], how="dusk", lv=dict(porch=.8, window=.5), snd=[("steps_gravel", 0, 4, .5)]),
    farm(559.3, "porch", Cam(push=.4), [belle((-.95, -.95, .45), 30, [(0, "greeting"), (2.0, "idle-talking")], look=(.2, -2.0, 1.8)), man("man_suit", (.25, -1.75, .45), -140, [(0, "greeting"), (2.2, "idle-listening")], "a", True, look=(-.9, -1.0, 1.8))], [Thing("k06_case_dark", at=(.75, -1.95, .45), rz=20)], how="dusk", lv=dict(porch=.95)),
    farm(565.3, "window", Cam(start=(.0, .02, .2), push=.6, zoom=(.72, .64)), [man("man_suit", (5.80, 2.9), 80, "idle-talking", "a", lift=.40), belle((6.85, 3.1), -85, "stand-calm", lift=.40, look=(5.9, 2.9, 1.6))], lv=dict(window=.50), focus="a"),
    farm(570.1, "porch", Cam(start=(-.3, .0, .6), push=.35), [], [Thing("k06_case_dark", at=(-1.30, -.35, .45), rz=8), Thing("k06_bowler", at=(-1.30, -.35, .45 + .49), rz=30)], lv=dict(porch=keys((0, .8), (2.6, .8), (3.0, 0)), window=0), snd=[("door_slam", .3, None, .4), ("silence", 2.7, 1.0, .7)], focus=(-1.3, -.4, .9)),
    kit(574.2, "cups", Cam(start=(0, .10, -.18), push=.2), [man("man_suit3", (.55, 1.08), 0, "sitting-talking", "a", look=(-.4, .2, .9))], [notes_(.36, .60, 10, KT), notes_(.36, .60, 2, KT + .025), notes_(.14, .52, -20, KT), Thing("k06_bowler", at=(-.06, .60, KT + .006), rz=20), flat("envelope", .20, .30, KT + .002, 30, cover(6))], snd=[("paper", .6, 1.4, .5)]),
    up(581.2, "boxroom", Cam(push=.35), [], boxes(7, .62, .2), snd=[("knock", .2 + .62 * i, None, .4) for i in range(7)], expose=2.6, focus=(4.4, -1.0, .3)),
    kit(586.2, "hooks", Cam(start=(.0, .0, .3), push=.35), [], [Thing("k06_coat", at=(-2.78, .42, 1.62), rz=90), Thing("k06_bowler", at=(-2.62, .42, 1.63), rz=90)], lv=dict(lamp=1.0, moon=.8), expose=2.0, focus=(-2.75, 0, 1.3)),
    # ================================================================ the one who got away
    st(589.2, "train", Cam(start=(-.1, .0, .2), push=.3), [ander((-.9, 1.3), 80, [(0, "walk-suitcase", (1.35, 1.5))], hat=True, hold=CASE_R)], lv=SD, snd=[("steps_wood", 0, 3.2, .6)]),
    farm(593.3, "porch", Cam(start=(-.2, .05, .3), push=.35), [ander((-.1, -4.1), 172, "idle-subtle", hat=True, look=(-.6, -1.2, 1.9)), belle((-.65, -1.35, .45), 6, "stand-calm", look=(-.1, -4.0, 1.6))], [Thing("k06_case_tan", at=(-.70, -4.25, 0), rz=20)], how="day"),
    kit(597.3, "wide", Cam(push=.3), [ander((-.62, 1.08), 0, "sitting-talking", look=(.2, .6, 1.0)), belle((1.32, .35), -90, "sit-calm", look=(-.6, 1.0, 1.2))], [Thing("k06_cup", at=(-.50, .62, KT)), CAND(.05, .42, KT)]),
    kit(602.0, "table", Cam(start=(.0, .02, .0), push=.08, aim=(.28, .02)), [ander((-.62, 1.08), 0, "sit-calm", look=(1.2, .4, 1.2)), belle((1.32, .35), -90, [(0, "sit-calm"), (3.0, "sitting-talking")], look=(-.6, 1.0, 1.2))], [CAND(.05, .42, KT), notes_(.62, .30, 30, KT, show=lambda t: t > 3.0)]),
    farm(608.4, "window", Cam(start=(-.15, .03, .5), push=.5, zoom=(.70, .64)), [ander((5.80, 2.8), 84, "idle-talking", lift=.40, look=(6.8, 3.0, 1.6)), belle((6.95, 3.0), -88, "idle-foldarms", lift=.40, look=(5.95, 2.8, 1.6))], lv=dict(window=.5)),
    up(612.9, "bed", Cam(start=(.10, .02, .05), push=.3), [ander_bed(BED, 0, "sleeping", lift=.50)], [BLANKET, Thing("k06_case_tan", at=(-2.35, 3.75, 0), rz=-20)], lv=dict(hall=0, candle=lambda t: .5 * ease((t - 2.4) / 1.6)), expose=1.8, snd=[("steps_wood", 1.8, 1.8, .5)]),
    up(616.9, "face", Cam(start=(.03, .01, .05), push=.06, rise=.10, hand=.5), [ander_bed(BED, 0, [(0, "sleeping"), (1.7, "wake-up")], lift=.50)], [BLANKET], lv=dict(hall=0, candle=lambda t: .5 + .4 * ease(t / 2)), snd=[("door", .1, 1.0, .4), ("breath", 1.4, 1.6, .5)]),
    up(620.8, "over", Cam(start=(.03, .0, .05), push=.4, hand=.5), [belle(VISIT, -115, "idle-lantern", look=(-3.42, 3.7, .7))], [candle()], lv=dict(hall=0, candle=fire(.62)), snd=[("silence", 0, .3, .8), ("low_hit", .35, None, .8)], expose=1.45),
    up(625.7, "bed", Cam(start=(-.10, .05, .15), push=.3, hand=.4), [belle((-1.98, 2.78), -112, "idle-lantern", look=(-3.42, 3.7, .8)), ander_bed(BED, 0, "wake-up", lift=.50)], [BLANKET, candle()], lv=dict(hall=0, candle=fire(1.0)), snd=[("heartbeat", 0, None, .6)]),
    up(629.0, "bed", Cam(start=(-.15, .0, .30), push=.12, zoom=(.60, .55), aim=(.05, .30), hand=1.2), [ander_bed(BED, 0, "sit-in-bed", lift=.50, look=(-2.35, 2.5, 1.5))], [BLANKET], lv=dict(hall=0, candle=keys((0, .9), (2.0, .9), (2.5, .1))), snd=[("breath", .1, 2.8, .8), ("riser", 0, 2.0, .5)]),
    up(632.1, "corridor", Cam(push=.3, hand=.4), [belle((-.15, 2.2), 0, [(0, "walk-female", (.0, -.6))], bend=CANDLE_ARM)], [candle()], lv=dict(hall=0, way=fire(1.0), moon=.7), snd=[("steps_wood", 0, 3, .7), ("cloth", .2, 1.2, .4)]),
    up(635.2, "bed", Cam(start=(.05, .0, .25), push=.2, hand=.6), [ander_bed(EDGE, 90, "sit-bed-edge", lift=.05, look=(-1.3, 1.1, 1.3), bend={"spine_02": (10, 0, 0)})], lv=dict(hall=0, moon=1.3), snd=[("breath", 0, 4, .7), ("heartbeat", .5, 4, .6)], expose=1.5),
    farm(640.0, "porch", Cam(push=.2, hand=1.0), [ander_bed((-.42, -.8, .45), 0, [(0, "look-over-shoulder"), (.9, "jog", (.5, -2.1))], hold=CASE_L)], lv=dict(porch=.7, window=0), snd=[("door_slam", .1, None, .7), ("steps_wood", .9, 2, .7)]),
    farm(643.2, "road", Cam(start=(.8, .0, 3.0), push=-.4, hand=.7, aim=(0, -1.2)), [ander_bed((-1.9, -6.5), 8, [(0, "jog", (-3.9, -17.0))], hold=CASE_L)], lv=dict(window=0, porch=.6, upper=lambda t: .9 * (t > .5)), snd=[("run", 0, 2.8, .6)]),
    # ================================================================ doubts
    up(646.2, "boxroom", Cam(start=(.1, .05, .2), push=.35), [], boxes(11, hats=3), lv=dict(moon=1.1), expose=2.5, focus=(4.4, -1.0, .3)),
    town(650.1, "street", Cam(start=(1.3, .0, 1.9), push=.4), [man("man_jacket2", (-2.4, -1.4), 80, "idle-talking", "n1", True, look=(-1.3, -1.3, 1.5)), sister((-1.35, -1.55), -80, "idle-listening", id="n2", look=(-2.4, -1.4, 1.5)), man("man_suit", (-1.7, -.6), -20, "idle-foldarms", "n3", True, look=(-2, -1.5, 1.5))], lv={**GD, "sun": .1}, snd=[("crowd", 0, None, .3)], shop=False),
    st(654.2, "bench", Cam(start=(.2, .0, .3), push=.3), [man("man_suit3", (2.0, 3.30), 0, "sit-phone-read", "m", True, look=(1.95, 2.8, .95))], [Thing("photo", on=("m", "hand_r", "letter"), pics={"face": GUEST}), Thing("k06_case", at=(2.65, 3.2, 0), rz=8)], SD, quiet=True),
    farm(658.1, "porch", Cam(start=(.1, .0, .2), push=.4), [belle((-.70, -1.35, .45), 12, [(0, "idle-talking"), (3.0, "reject")], look=(.0, -3.9, 1.6)), man("man_suit3", (.05, -4.0), 170, "stand-look-down", "m", True, look=(-.6, -1.4, 1.9))], [Thing("photo", on=("m", "hand_r", "letter"), pics={"face": GUEST}), Thing("k06_case", at=(-.60, -4.15, 0), rz=20)], how="day"),
    farm(664.3, "yard", Cam(start=(.1, .05, .9), push=.4), [lam((-.35, -4.0), 60, "shovel-dig", look=[(0, None), (2.6, (3.0, 1.0, 2.0))])], [Spade("lam")], how="dusk"),
    farm(669.1, "window", Cam(start=(-.45, .0, -.12), push=.4, truck=.1, aim=(-.35, .06)), [lam((4.45, .25), 145, "stand-calm", look=(5.8, 2.6, 1.8)), belle((6.4, 3.0), -30, "idle-subtle", lift=.40)], lv=dict(window=.55)),
    farm(675.2, "road", Cam(start=(1.6, -.1, 5.6), push=.4, aim=(1.2, -1.0)), [lam((-3.55, -11.6), 150, "angry", look=(-1.6, -6, 1.5)), man("man_suit2", (-1.75, -8.2), 176, [(0, "walk-suitcase", (-1.0, -4.6))], "g1", True, hold=CASE_R), man("man_suit", (-2.4, -6.6), 176, [(0, "walk-relaxed", (-1.2, -3.9))], "g2", True)], how="dusk", lv=dict(porch=.9)),
    farm(681.1, "porch", Cam(start=(-.1, .0, .3), push=.3, hand=.5), [lam((.05, -4.05), 172, [(0, "angry"), (3.1, "walk-large", (3.6, -4.6))], look=[(0, (-.6, -1.4, 1.9)), (3.0, None)]), belle((-.60, -1.35, .45), 10, [(0, "angry"), (2.4, "reject")], look=(.1, -4.0, 1.5))], how="dusk", lv=dict(porch=.7)),
    off(686.2, "desk", Cam(start=(.0, .0, .1), push=.3), [sheriff(CH1, 0, "sitting-talking", look=EYE2, hat=None), belle(CH2, 180, "sitting-talking", look=EYE1)], [Thing("k06_hat", at=(.42, .92, .782), rz=20)]),
    farm(691.2, "road", Cam(start=(1.0, -.1, 6.8), push=.35, zoom=(.96, .90), aim=(0, -.6)), [lam((-3.4, -10.4), 158, "idle-lantern", look=(-.5, 0, 3))], [lantern("lam")], lv=dict(window=.5, porch=0, upper=.9), lamps=[GLOW(-3.0, -10.6, .95)]),
    kit(699.2, "table", Cam(start=(.0, .0, .1), push=.3), [belle((.05, 1.35), 0, "pickup-table", look=(0, .4, .9))], [Thing("k06_case", at=(-.02, .36, KT), rz=178), notes_(.48, .40, 15, KT), notes_(.48, .40, 8, KT + .025), flat("envelope", -.52, .36, KT + .002, 20, cover(7))], snd=[("cloth", .4, 1.4, .5), ("switch", 3.6, None, .5)]),
    off(708.4, "desk", Cam(start=(.2, .02, .3), push=.25), [man("man_suit2", CH1, 0, "sit-calm", "law", look=EYE2), belle(CH2, 180, "sitting-talking", look=EYE1)], lv={**OD, "sun": .7}),
    read(712.2, form("وصية", "", 8, seed=22, t0=2.2), rz=-3, aim=(0, .02)),
    tab(717.2, "low", [Thing("k06_moneybox", at=(-.16, .12, 0), rz=20), *[notes_(.06 + .16 * (i % 2), .06 + .10 * (i // 2 % 2), 8 * i, .002 + .025 * (i // 4), show=(lambda t, i=i: t > .25 + .42 * i)) for i in range(10)], coins_(-.02, -.06)], cam=Cam(push=.10, truck=.06), snd=[("paper", .3, 4.2, .5)]),
    # ================================================================ the fire
    read(723.3, leaf(28, "أبريل", 1908), rz=2, zoom=(.78, .66), aim=(0, .0), snd=[("tick", 0, None, .6), ("dread", 0, None, .4)]),
    up(728.1, "bed", Cam(push=.3), [worker(BED, 0, "sleeping", lift=.50)], [BLANKET], expose=1.7, lv=dict(moon=.9, hall=0, candle=lambda t: tuple(v * ease((t - 1.2) / 3) * fire(1.0, 3)(t) for v in (.55, .21, .06)), fire=lambda t: 1.1 * ease((t - 1.0) / 3) * fire(1.0)(t)), snd=[("fire", 1.0, None, .4)], haze=lambda t: .045 * ease(t / 4), haze_col=(.055, .038, .028)),
    up(733.0, "face", Cam(start=(.0, .10, -.12), push=.05, rise=.12, hand=.8), [worker(BED, 0, [(0, "sleeping"), (1.2, "wake-up")], lift=.50)], [BLANKET], expose=1.5, lv=dict(moon=.8, hall=0, candle=lambda t: tuple(v * fire(1.0, 3)(t) for v in (.95, .36, .10)), fire=fire(1.3)), snd=[("fire", 0, None, .6), ("breath", .4, 2.2, .8)], haze=.035, haze_col=(.075, .045, .028)),
    up(736.2, "corridor", Cam(push=.25, hand=1.0), [worker((-.25, 1.6), 0, [(0, "look-over-shoulder"), (1.4, "shiver")], look=(0, -3, .5))], [flame(-.55, 3.75, -.30, 2.3, 0, 1.5), flame(.50, 3.65, -.32, 2.6, 1, 1.5), flame(.05, 3.85, -.30, 2.8, 2, 1.4), flame(-.28, 3.45, -.22, 1.3, 3, 1.7), flame(.26, 3.35, -.20, 1.2, 4, 1.7), flame(.62, 3.25, -.16, .9, 5, 1.8), flame(-.62, 3.2, -.16, .9, 6, 1.8)], lv=dict(moon=.4, hall=0, fire=fire(1.6), stair=lambda t: tuple(v * fire(1.2, 4)(t) for v in (1.6, .6, .2))), snd=[("fire", 0, None, .9), ("boom", 1.2, None, .4)], lamps=[GLOW(-.05, 3.1, .55, 20)], haze=.035, haze_col=(.10, .045, .02)),
    farm(741.2, "road", Cam(start=(.4, .1, 1.5), push=.5, hand=.8, aim=(0, -1.4)), [worker((-2.2, -6.6), 170, [(0, "look-over-shoulder"), (1.5, "jog", (-6.9, -14.6))])], BLAZE, lv=FIRE, snd=[("fire", 0, None, .9), ("run", .2, 2.6, .6), ("bell_shop", 1.0, 2.4, .4)], fog=.9, expose=1.0),
    burnt(745.4, "road", Cam(start=(.4, .1, 2.0), push=1.1), lv=BD, snd=[("birds", 2.6, 2.4, .25)], fog=.9),
    burnt(751.1, "ruin", Cam(push=.3), [sheriff((-3.35, -1.5), 134, "stand-look-down", hat=None), man("man_jacket2", (-2.55, -2.35), 140, "stand-look-down", "n1"), man("man_suit2", (-1.75, -2.75), 150, "stand-look-down", "n2")], [Thing("k06_hat", on=("sheriff", "hand_r", "letter"))], lv=BD, snd=[("silence", 1.2, 1.4, .5)]),
    burnt(757.2, "ruin", Cam(start=(1.6, .1, 2.4), push=.8), lv=BD, focus=9.0, fog=.9),
    off(766.3, "desk", Cam(start=(-.1, .02, .0), push=.3), [man("man_suit3", CH1, 0, "sit-desk-read", "det", look=(0, .7, .8)), man("man_suit2", (-1.05, .55), 100, "idle-talking", "d2", look=EYE1), sheriff((1.55, .15), -110, "idle-foldarms", hat=None, look=EYE1)], [flat("letter", 0, .68, .783, 178, form("محضر", "", 7, seed=9))]),
    burnt(774.0, "road", Cam(start=(1.3, -.1, 7.2), push=.4, aim=(0, -.8)), [man("man_jacket2", (-2.9, -9.4), 100, "reject", "n1", True, look=(-1.9, -9.2, 1.5)), sheriff((-1.85, -9.2), -95, "idle-listening", look=(-2.9, -9.4, 1.5)), sister((-3.3, -8.4), 80, "idle-talking", id="n2", look=(-1.9, -9.2, 1.5))]),
    sheet(779.1, [belle((-.55, -.75), 178, "stand-calm", scale=1.12), sister((.65, -.75), 182, "stand-calm", id="other", scale=.92)]),
    off(782.2, "visitor", Cam(start=(.05, .0, .05), push=.25), [man("man_suit", CH2, 180, "sitting-talking", "dent", look=(.2, 1.3, 1.2)), sheriff((-1.6, -1.6), 130, "idle-listening", look=EYE2)], lv=OD),
    tab(787.1, "low", [Thing("k06_moneybox", at=(.02, .10, 0), rz=10, s_=.45), flat("letter", -.20, .10, .001, 14, form("محضر", "", 7, seed=9)), flat("photo", .22, .10, .003, -18, WOMAN)], cam=Cam(push=.16), snd=[("switch", .8, None, .3)], focus=(.02, .09, .03)),
    tab(794.3, "top", [flat("letter", -.13, .04, .002, 8, NEWS2), flat("letter", .12, .02, .006, -7, NEWS, id="l2"), flat("letter", 0, -.02, .010, 2, newspaper("من كانت؟", "", name="THE DAILY PAPER", seed=12), show=lambda t: t > 1.9, id="l3")], cam=Cam(zoom=(.98, .84)), snd=[("paper", .1, .7, .5), ("paper", 1.8, .8, .6)]),
    farm(802.0, "porch", Cam(start=(-.75, -.05, -.05), push=.5, aim=(-.50, .02)), kids(("girl2", -1.05, -3.45, 166, "stand-calm", 1.0, {}), ("girl", -.50, -3.55, 172, "idle-subtle", .86, RED), ("boy2", .04, -3.42, 178, "stand-calm", .74, {})), how="gold", snd=[("birds", .6, 3, .4)], lv=dict(sun=lambda t: 1.0 - .8 * ease((t - 4.0) / 3.5)), focus="kid1"),
    burnt(810.2, "pen", Cam(push=.6), [man("man_jacket2", G(18.6, -2.2), -30, "shovel-dig", "d1", True), man("man_1900b", G(16.6, -.4), 40, "shovel-dig", "d2"), sheriff(G(20.6, -3.6), -60, "idle-lantern", look=(18, -2, .5))], [Spade("d1"), Spade("d2"), lantern("sheriff")], lv=BS, snd=[("digging", .3, 3.4, .5)], expose=1.4),
    burnt(814.4, "pen", Cam(start=(-.6, .0, 2.0), push=.4), [man("man_jacket2", G(18.6, -2.2), -30, "stand-look-down", "d1"), man("man_1900b", G(17.2, -.9), 10, "stand-look-down", "d2"), sheriff(G(19.9, -3.0), -60, "stand-look-down", hat=None)], [Thing("shovel", at=G(17.9, -2.9, -.12), rz=20, tilt=(6, 5)), Thing("lantern", at=G(17.9, -2.6, .35))], lv={**BS, "lamp": keys((0, 1.0), (2.4, 1.0), (3.4, .25))}, snd=[("silence", 1.6, 1.6, .7)], expose=1.4),
    # ================================================================ Lamphere
    town(832.4, "street", Cam(push=.5), [lam((-1.2, -1.45), -92, [(0, "walk", (-4.6, -1.9))], bend={"neck_01": (16, 0, 0)}), man("man_police", (-.75, -.75), -92, [(0, "walk", (-4.3, -1.15))], "p1"), man("man_police2", (-.85, -2.1), -92, [(0, "walk", (-4.4, -2.5))], "p2")], lv={**GD, "sun": .05, "sky": (.52, .55, .60)}, shop=False, snd=[("steps", 0, 5, .5), ("crowd", 0, None, .35)], fog=.6),
    court(838.2, "court", Cam(push=.4), [lam((.9, .95), 180, "stand-look-down"), judge("sitting-talking", look=(.9, 1, 1.5)), man("man_police", (2.0, .95), 178, "stand-calm", "p1"), man("man_shirt3", (2.75, 3.1), 0, "sitting-writing", "clerk"), *public(("man_jacket2", -1.5, -1.15), ("woman_1900b", -2.5, -1.15), ("man_suit3", .95, -1.15))], snd=[("knock", .8, None, .5)]),
    court(843.0, "rail", Cam(push=.3), [lam((.9, .95), 176, "stand-look-down"), man("man_police", (1.95, .75), 176, "stand-calm", "p1"), *public(("man_jacket2", 1.6, -1.15), ("woman_1900b", 2.6, -1.15), ("man_suit3", 1.9, -2.25))], snd=[("knock", 1.5, None, .7), ("knock", 1.9, None, .7)]),
    court(847.2, "cell", Cam(push=.2), [lam(COTSIT, 90, "sit-calm", bend={"spine_02": (14, 0, 0), "neck_01": (14, 0, 0)})], lv=CM, snd=[("door_slam", .1, None, .6), ("keys", .8, 1.0, .4)]),
    court(851.2, "bars", Cam(push=.35), lv={**CN, "passage": keys((0, .65), (2.2, .6), (2.9, .12))}, snd=[("breath", .1, 1.6, .3), ("silence", 2.2, 1.0, .7)], focus=(19.4, .8, .6), expose=1.2),
    court(855.2, "court", Cam(start=(-.3, .0, .8), push=.35), [man("man_suit", (-2.65, 2.65), 40, "sitting-talking", "past", look=(0, 4, 2)), judge(look=(-2.6, 2.6, 1.3)), man("man_shirt3", (2.75, 3.1), 0, "sitting-writing", "clerk"), *public(("man_jacket2", -1.5, -1.15))]),
    court(862.0, "cell", Cam(start=(.05, .0, .05), push=.25), [PASTOR((19.2, 1.6, .7)), lam(COT, 0, "lie-back", lift=.46)], lv=CN),
    court(868.2, "bars", Cam(start=(-.25, -.02, .5), push=.4), [lam(COTSIT, 86, "sitting-talking", look=(20.3, .8, 1.1)), PASTOR()], lv={**CN, "passage": .8}, expose=1.2),
    st(873.1, "train", Cam(start=(.0, .05, .6), push=.4), [belle((-.8, 1.3), -90, [(0, "walk-female", (-4.0, 1.1))], hold=CASE_L)], lv=SN, fog=1.0, snd=[("steps_wood", 0, 3, .4)]),
    court(876.2, "cell", Cam(start=(.2, .05, -.05), push=.2), [man("man_shirt4", (20.75, 1.75), -60, "idle-foldarms", "mate", look=(19.2, 1.4, .8), tint={"shirt": (.7, .7, .72)}), PASTOR((19.2, 1.6, .7)), lam(COT, 0, "lie-back", lift=.46)], lv=CN),
    farm(882.0, "pen", Cam(start=(.4, .1, .8), push=.6), [lam(G(15.4, -1.8), -20, "shovel-dig"), belle(G(17.0, -1.2), -60, "stand-calm", look=(15.4, -1.8, .6))], [Spade("lam"), Thing("lantern", at=G(16.2, -2.5, .36))], lv=dict(window=0, porch=0), lamps=[GLOW(16.2, -2.6, .62, 170)], snd=[("digging", .3, 5, .45)], fog=.9),
    up(888.3, "bed", Cam(push=.25), [belle((-2.45, 3.45), -75, [(0, "pickup-table"), (3.0, "stand-calm")], look=(-2.9, 2.8, 1.2)), man("man_suit", EDGE, 80, "sit-bed-edge", "g", lift=.05, look=(-2.4, 3.4, 1.5))], [Thing("k06_case", at=(-3.55, 1.70, 0), rz=10), Thing("k06_bowler", at=(-3.35, 2.35, .56), rz=30)], lv=dict(lamp=1.0, moon=.4, hall=.5), snd=[("cloth", .4, 2.0, .5)]),
    kit(893.9, "wide", Cam(start=(-.05, .03, .1), push=.3), [man("man_suit", (-.62, 1.08), 0, "sitting-writing", "g", look=(-.4, .6, .8)), belle((.85, 1.45), -80, [(0, "pickup-table"), (2.6, "stand-calm")], look=(-.5, 1.0, 1.2))], [Thing("k06_cup", at=(-.42, .58, KT)), CAND(.12, .30, KT)], snd=[("glass", .8, None, .4), ("glass", 3.0, None, .3)]),
    kit(900.2, "cups", Cam(start=(.0, .02, .25), push=.35, hand=.2), [], [Thing("k06_cup", at=(.06, .44, KT)), CAND(.24, .70, KT)], lv=dict(lamp=keys((0, .8), (3.2, .25))), snd=[("dread", 0, None, .5), ("tick", 0, None, .4)], focus=(.06, .44, .80)),
    up(908.1, "stairs", Cam(push=.2), [belle((-.05, -4.0, -1.36), 176, "idle-lantern")], [candle()], lv=dict(stair=fire(.9), hall=0, moon=.5), snd=[("steps_wood", .2, 2.4, .4)], expose=1.4),
    up(911.6, "corridor", Cam(start=(.0, .0, .3), push=.35, hand=.4), [belle((.02, .35), 180, [(0, "walk-female", (-.12, 2.7))], bend=CANDLE_ARM)], [candle()], lv=dict(hall=0, way=fire(1.0), moon=.5), snd=[("steps_wood", 0, 2.6, .5)]),
    sheet(914.6, [belle((-1.35, -1.5), 80, [(0, "walk-female", (.0, -1.2))], bend=CANDLE_ARM)], [cut("bed", 1.05, -.1, 0, 1.6, 1.15), candle()], lv=dict(sheet=keys((0, .55), (2.2, .5), (2.9, .0)), low=keys((0, .5), (2.0, 1.0), (2.8, 1.0), (3.1, 0))), snd=[("silence", 2.3, 1.2, .9), ("low_hit", 2.75, None, .8)]),
    burnt(955.2, "ruin", Cam(start=(-.3, .1, .9), push=.6), lv=BN, focus=11.0, fog=.8),
    court(961.2, "bars", Cam(start=(.2, .0, .9), push=.35, zoom=(.90, .84)), [lam(COTSIT, 86, "sitting-talking", look=(20.3, .8, 1.1)), PASTOR()], lv=CN),
    st(965.4, "train", Cam(start=(.15, .0, .1), push=.35), [sister((-1.6, 1.25), 82, [(0, "walk-female", (1.0, 1.45))], hold=CASE_L)], lv=SD, snd=[("steps_wood", 0, 4, .5), ("bell_shop", .5, 1.5, .3)]),
    kit(970.2, "table", Cam(start=(.1, .0, .2), push=.25), [sister((.55, 1.08), 0, "sit-calm", look=(.3, .5, .8)), belle((-.95, 1.55), 40, "stand-calm", look=(.5, 1.0, 1.2))], [Thing("k06_cup", at=(.42, .60, KT))], lv=dict(lamp=keys((0, .85), (2.4, .8), (3.6, .05))), snd=[("silence", 2.6, 1.2, .8)]),
    up(1002.3, "boxroom", Cam(start=(.25, .05, 1.0), push=.25, zoom=(.85, .78), aim=(-.20, .37)), [], [Thing("k06_dress", at=(5.0, .69, 1.78)), Thing("k06_case", at=(4.35, .10, 0), rz=8), CAND(4.35, .10, .47)], lv=dict(moon=.9), lamps=[GLOW(4.35, -.10, .75, 9)], dist=4.65, focus=(4.8, .5, 1.0)),
    tab(1007.2, "low", [Thing("k06_moneybox", at=(.02, .10, 0), rz=10, s_=.45), CAND(.24, .16, 0, failing(1.0, 6))], cam=Cam(push=.12, truck=-.05), lamp=.35, cold=.8, snd=[("switch", .5, None, .3)], focus=(.02, .09, .03)),
    sheet(1012.1, [], [cut("house", -.1, -.1, 0, 2.6, 2.5), flame(-.9, .12, -.05, 2.2, 0, 2.2), flame(.4, .12, -.05, 2.7, 1, 2.2), flame(1.3, .12, -.05, 2.0, 2, 2.2)], lv=dict(sheet=keys((0, .5), (1.6, .1)), red=lambda t: 1.1 * ease((t - .3) / 1.8) * fire(1.0, 3)(t)), snd=[("fire", .4, None, .8)]),
    farm(1016.1, "yard", Cam(start=(-.3, .0, .4), push=.3, hand=.8), [belle((-.6, -3.6), 40, [(0, "look-over-shoulder"), (1.5, "walk-female", (2.9, -5.3))], hold=CASE_L)], lv={**FIRE, "rest": 0}, snd=[("steps_gravel", 1.5, 4.0, .5), ("fire", 0, None, .6)], expose=1.1),
    farm(1022.2, "road", Cam(start=(.9, -.05, 3.4), push=.4, aim=(0, -.9)), [lam((-3.35, -13.0), 160, "idle-lantern", look=(-1.5, 0, 2))], [lantern("lam"), Thing("k06_case_green", at=(-3.95, -12.9, .02), rz=30)], lv={**FIRE, "fire": .5}, lamps=[GLOW(-2.95, -13.2, .95)], snd=[("fire", 0, None, .3)], expose=1.1),
    farm(1025.2, "road", Cam(start=(1.7, -.05, 5.0), push=.4, zoom=(.92, .86), aim=(0, -.8)), [lam((-2.75, -11.0), 60, [(0, "look-over-shoulder"), (3.0, "stand-look-down")], look=[(0, (4, -14, 1.5)), (3.0, None)])], [Thing("k06_case_green", at=(-3.2, -10.6, .02), rz=30), Thing("lantern", at=(-2.25, -11.2, .36))], lv=dict(window=0, porch=0), lamps=[GLOW(-2.2, -11.3, .34, 24)], snd=[("steps_gravel", .5, 1.5, .3)], expose=1.5),
    farm(1031.2, "pen", Cam(start=(-.4, .1, .3), push=.7), [belle(G(11.4, -7.2), 120, [(0, "walk-female", (15.2, -7.4))], hold=CASE_L)], lv=dict(window=0, porch=0), fog=1.2, snd=[("steps_gravel", 0, 4.6, .3)], expose=1.5),
    court(1036.2, "bars", Cam(start=(-.1, .05, 1.1), push=.3, zoom=(.80, .75)), [lam(COTSIT, 86, "sitting-talking", look=(20.3, .8, 1.1)), PASTOR()], lv=CN),
    up(1040.9, "boxroom", Cam(start=(-.1, .0, .0), push=.45), [], boxes(11, hats=4), lv=dict(moon=1.2), expose=2.5, focus=(4.4, -1.0, .3), snd=[("dread", 0, None, .4)]),
    tab(1045.3, "low", [notes_(-.22 + .20 * (i % 3), .0 + .09 * (i // 3 % 2), 5 * i, .002 + .025 * (i // 6), show=(lambda t, i=i: t > .28 * i)) for i in range(21)], cam=Cam(push=.10, truck=.08), snd=[("paper", .1, 5.4, .5)]),
    kit(1052.1, "table", Cam(start=(.15, .0, .3), push=.3), [belle((.05, 1.35), 0, "stand-look-down", look=(0, .5, .8))], [Thing("k06_moneybox", at=(-.02, .62, KT), rz=2), *[notes_(-.55 + .22 * (i % 5), .22 + .10 * (i // 5 % 2), 4 * i, KT + .025 * (i // 10)) for i in range(20)]], lv=dict(lamp=.9, moon=.3)),
    kit(1057.1, "wide", Cam(start=(.1, .0, .0), push=.25), [belle((.05, 1.45), 180, "stand-calm", look=(.1, 2.6, 1.6))], [Thing("k06_case_dark", at=(.0, .42, KT), rz=4)], lv=dict(lamp=keys((0, .8), (3.6, .8), (4.3, 0)), moon=1.0), snd=[("switch", .8, None, .5)]),
    read(1062.3, form("شهادة", "", 7, seed=31), rz=4, zoom=(.70, .62), more=[flat("photo", -.19, -.04, .006, 18, portrait(44, False, False))]),
    off(1066.1, "board", Cam(start=(.1, .0, .1), push=.3), [man("man_suit3", (-1.55, .35), -20, "idle-talking", "det", look=(-1.6, -1.8, 1.5)), man("man_suit2", (-1.65, -1.95), 175, "reject", "d2", look=(-1.6, .3, 1.5))], board_=board(3, .5, .5), lv={**ON, "spot": .42, "lamp": .55}),
    court(1071.1, "rail", Cam(start=(.1, .0, .3), push=.3), [lam((.9, .95), 176, "stand-calm", look=(-.5, 3.6, 1.8)), man("man_police2", (1.95, .75), 176, "stand-calm", "p1")], lv={**CD, "sun": .5}),
    # ================================================================ seen everywhere, found nowhere
    off(1076.3, "desk", Cam(start=(.05, .02, .4), push=.3), [man("man_suit2", CH1, 0, "sit-desk-read", "det", look=(0, .7, .8))], HEAP(24), snd=[("paper", .4, 2.6, .5)]),
    on_map(1081.3, world(-101, 38.5, 92, style="old", points=[CHI, NY, (-118.2, 34.0, "لوس أنجلوس" + "\u00a0" * 20), (-122.4, 37.8, "سان فرانسيسكو")], t0=1.9, step=1.0, states=True, fs=40), snd=[("paper", .1, .6, .4)]),
    town(1089.2, "street", Cam(start=(.2, .0, .6), push=.7), [belle((-1.6, -1.15), 90, [(0, "walk-female", (2.2, -1.1))], tint={"dress": (.7, .5, .75), "dress hem": (.7, .5, .75)}), man("man_suit2", (-3.2, -1.7), 88, "stand-hands-pockets", "p", True, look=(0, -1.1, 1.5))], lv=GE),
    town(1093.4, "front", Cam(start=(.2, .0, .2), push=.35), [belle((.0, -1.35), 176, "stand-calm", tint={"dress": (.7, .5, .75), "dress hem": (.7, .5, .75)}, look=(-.3, .3, 1.0)), man("man_suit", (1.95, -1.55), -80, "idle-talking", "p1", True, look=(0, -1.4, 1.5)), man("man_jacket2", (-1.75, -1.6), 110, "stand-calm", "p2", True, look=(0, -1.4, 1.5))], lv=GE),
    off(1111.0, "desk", Cam(start=(.0, .0, .0), push=.45), [], HEAP(28), {**ON, "lamp": keys((0, 1.0), (4.6, .95), (5.0, 0)), "night": 1.0, "hall": .25}, [("switch", 4.8, None, .6), ("tick", 0, None, .4)], focus=(0, .6, .85)),
    town(1117.2, "street", Cam(start=(.8, .0, 1.4), push=.5), [man("man_jacket2", (-3.3, -1.5), 70, "idle-talking", "a1", True, look=(-2.4, -1.2, 1.5)), sister((-2.4, -1.25), -80, "idle-listening", id="a2", look=(-3.3, -1.5, 1.5)), man("man_jacket", (-2.85, -.6), 10, "idle-foldarms", "a3", True, look=(-2.8, -1.6, 1.5)), man("man_suit", (.35, -1.2), 70, "idle-talking", "b1", True, look=(1.3, -1.3, 1.5)), man("man_1900b", (1.3, -1.35), -84, "reject", "b2", look=(.3, -1.2, 1.5))], lv={**GD, "sun": .2}, shop=False, snd=[("crowd", 0, None, .4)]),
    town(1122.8, "front", Cam(push=.35), [man("man_suit", (.75, -1.55), -86, "insult", "b1", True, look=(-1.3, -1.6, 1.5)), man("man_jacket2", (-1.35, -1.6), 84, "idle-talking", "a1", True, look=(.6, -1.6, 1.5)), sister((-2.0, -1.0), 80, "idle-listening", id="a2", look=(.6, -1.6, 1.5)), man("man_1900b", (1.5, -1.0), -80, "idle-foldarms", "b2", look=(-1.3, -1.6, 1.5))], lv={**GD, "sun": .2}, shop=False, snd=[("crowd", 0, None, .45)]),
    burnt(1127.1, "ruin", Cam(start=(.2, .0, 1.2), push=.6), [man("man_jacket2", (-3.3, -1.5), 122, "idle-talking", "a1", True, look=(-2.35, -1.7, 1.5)), sister((-2.35, -1.75), -100, "yes", id="a2", look=(-3.3, -1.5, 1.5))]),
    sheet(1133.1, [lam((.0, -1.6), 178, [(0, "stand-calm"), (3.2, "idle-foldarms")])], [cut("house", 1.35, -.05, 0, 1.3, 1.25), cut("trees", -1.35, -.02, 0, 1.6, 1.7)], lv=dict(sheet=lambda t: .55 + .4 * ease(t / 4)), cam=Cam(push=.6)),
    town(1140.2, "street", Cam(start=(1.1, .0, 2.4), push=.35), [man("man_suit", (.55, -1.2), 70, "idle-talking", "b1", True, look=(1.5, -1.3, 1.5)), man("man_1900b", (1.5, -1.35), -84, "idle-listening", "b2", look=(.5, -1.2, 1.5))], lv={**GD, "sun": .2}, shop=False),
    sheet(1143.3, [belle((-2.75, -1.0), 90, [(0, "walk-female", (-1.72, -1.0)), (2.4, "stand-calm")], hold=CASE_L)], [cut("train", .25, -.02, .0, 3.8, 2.3)], lv=dict(sheet=.35, cold=.8), snd=[("train", 0, None, .5)]),
    # ================================================================ 1931, 2007
    off(1148.4, "desk", Cam(push=.35), [man("man_suit", CH1, 0, "sit-desk-read", "det", look=(0, .7, .8)), man("woman_1900b", CH2, 178, "sit-calm", "est", tint={"dress": (.45, .45, .5), "scarf": (.6, .6, .65)}, bend={"neck_01": (12, 0, 0)}), man("man_police", (-1.35, .45), 95, "idle-foldarms", "p1", look=EYE2)], lv=OD),
    read(1156.1, form("محضر", "1931", 8, seed=41), rz=-4, zoom=(.72, .64), more=[flat("envelope", .20, .02, .004, -22, cover(6))]),
    off(1160.0, "window", Cam(push=.25), [man("man_suit2", (1.55, .35), 55, "idle-talking", "f1", look=(2.0, 1.6, 1.4)), man("man_jacket2", (2.05, 1.55), -20, "stand-look-down", "f2", look=(1.6, .4, 1.3))], [Thing("photo", on=("f2", "hand_r", "letter"), pics={"face": WOMAN})], OD),
    off(1165.0, "visitor", Cam(start=(-.2, .0, .5), push=.25), [man("woman_1900b", CH2, 180, "sit-calm", "est", tint={"dress": (.45, .45, .5), "scarf": (.6, .6, .65)}, bend={"neck_01": (14, 0, 0)})], lv={**OD, "sun": .5}),
    court(1168.1, "rail", Cam(push=.35), lv=dict(day=keys((0, .7), (3.6, .12)), sun=keys((0, .9), (3.4, .05)), lamp=.1, moon=0, cellday=0, passage=0), snd=[("silence", 3.0, 1.0, .5)], focus=(.9, .3, .9)),
    sh(1173.4, "park_fog", "wide", Cam(push=.6), [man("man_jacket", (-.7, -1.2), 178, [(0, "walk-flashlight", (-.3, 2.0))], "t1", hold={"hand_r": ("torch", "torch")}), man("man_jacket2", (.55, -.4), 180, [(0, "walk", (.7, 3.4))], "t2"), man("man_shirt2", (.1, 2.6), 180, "stand-look-down", "t3")], [], {}, [("steps_gravel", 0, 5, .4)], (("night", .5), ("wind", .4)), fog=1.0, expose=1.2),
    sh(1178.9, "park_fog", "bench", Cam(push=.4), [], [Thing("shovel", at=(2.10, 1.46, -.14), rz=-40, tilt=(4, 7))], {}, [("silence", 2.8, 1.4, .5)], (("night", .5), ("wind", .5)), fog=1.0, focus=(2.10, 1.46, .6), expose=1.2),
    read(1184.2, gel(), rz=-3, zoom=(.78, .68), more=[flat("envelope", -.20, .04, .003, 20, cover(3)), flat("photo", .19, -.02, .004, -14, WOMAN)], cold=1.0, lamp=.45),
    tab(1191.0, "low", [flat("photo", -.09, .06, .006, 8, WOMAN), flat("photo", .10, .07, .004, -7, portrait(13, True), id="ph2"), flat("letter", .0, .16, .001, 2, form("", "", 9, seed=8, seal=None))], cam=Cam(push=.12), cold=.9, lamp=.6),
    read(1196.3, cover(12, (226, 224, 216), back=True), "envelope", rz=-4, zoom=(.60, .52), aim=(0, .02), cold=1.0, lamp=.5, snd=[("tick", 0, None, .5)]),
    off(1200.4, "board", Cam(push=.45, truck=-.08), [man("man_suit2", (-1.65, -1.95), 172, "idle-talking", "d2", look=(-1.5, .3, 1.5)), man("man_suit3", (-1.5, .35), -10, "idle-listening", "det", look=(-1.6, -1.9, 1.5))], board_=board(4, -9), lv={**ON, "spot": .42, "lamp": .5}),
    farm(1207.1, "window", Cam(start=(.05, .03, .1), push=1.0, zoom=(.80, .60), hand=.3), [belle((6.1, 2.75), 0, "stand-calm", lift=.40, look=(5.0, -1.0, 1.7))], lv=dict(window=.45, porch=0), snd=[("dread", 0, None, .5)]),
    sheet(1228.2, [belle((-.55, -.95), -120, "stand-calm"), lam((.45, -.95), 120, "idle-foldarms")], lv=dict(sheet=.8), cam=Cam(push=.35)),
    off(1232.0, "board", Cam(start=(-.25, .05, 1.0), push=.5, zoom=(.80, .74)), board_=board(4, -9), lv={**ON, "spot": keys((0, .45), (2.0, .42), (2.6, .08)), "lamp": .25}, focus=(-2.75, -.6, 1.5)),
    burnt(1235.0, "road", Cam(start=(.8, .0, 4.5), push=1.0), lv=BN, fog=1.0),
    farm(1241.1, "yard", Cam(start=(.1, .05, .2), push=.4), [belle((.4, -3.2), 40, [(0, "walk-female", (2.8, -5.4))], hold=CASE_L)], lv=dict(window=0, porch=.5), fog=1.0),
    st(1244.3, "train", Cam(push=.7), [belle((-.2, 1.35), -90, [(0, "walk-female", (-5.6, 1.0))], hold=CASE_L)], lv=SN, fog=1.0, snd=[("steps_wood", 0, 5, .4), ("horn", 3.0, 1.8, .3)]),
    st(1249.4, "east", Cam(push=.8), lv={**SN, "lamps": .7}, quiet=True, fog=.9, snd=[("train", 0, 4.5, .35)], expose=1.2),
    st(0, "bench", Cam(start=(0, 0, -.1), push=.25, zoom=(.80, .78), hand=.12, aim=(.66, -.10)), [], [Thing("k06_case_tan", at=(1.66, 3.22, .47), rz=6)], lv={**SN, "lamps": keys((0, .8), (2.2, .75), (3.6, .30)), "inside": .0, "train": 0}, quiet=True, at=S(1253.9) + .25, fog=.7, expose=1.1, dist=3.41, focus=(1.66, 3.2, .7)),
]

END = S(1253.9) + .25
FILM = dict(id="k06", audio="data/film3d/films/k06/voice.wav", clean="data/film3d/voice/gunness.wav", cut=CUT, duration=END + 15.6, shots=shots,
            over=[title("سر مزرعة لابورت", "قصة من سجلات القرن الماضي", TI + .4, S(20.0) - .45), note("قصة من سجلات القرن الماضي · إعادة تمثيل بالرسوم المتحركة", D0 + .5, S(37.6)),
                  label("1907", "لابورت، إنديانا", S(57.0), S(61.9)), label("النرويج", None, S(163.8), S(166.1)), label("1859", "أسرة فقيرة في ريف النرويج", S(178.2), S(184.2)), label("1881", "الطريق إلى أمريكا", S(243.6), S(247.0)), label("1884", "شيكاغو", S(270.8), S(277.6)), label("1900", None, S(332.9), S(336.3)),
                  label("1901", "مزرعة لابورت، إنديانا", S(364.8), S(369.6)), label("1902", None, S(381.0), S(386.0)), label("ديسمبر 1902", None, S(404.8), S(408.0)), label("1906", None, S(492.0), S(494.9)), label("1909", None, S(851.8), S(854.9)), label("1910", None, S(855.8), S(861.0)), label("1931", "لوس أنجلوس", S(1149.2), S(1155.2)),
                  label("2007", "فريق من جامعة إنديانابوليس", S(1174.0), S(1180.0)), note("لاحقا (2008): العينات القديمة لم تكف للوصول إلى جواب", S(1196.6), S(1204.4)),
                  brand(until=END + .4), end(END + 1.3)],
            grade={"punch": 1.05, "sat": .92, "shadow": (.96, 1.0, 1.07), "light": (1.05, 1.0, .93)})
