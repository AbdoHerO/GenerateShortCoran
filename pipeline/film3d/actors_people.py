"""Who is who: bodies, clothes and colours of the actors, and their variants (the same person's mesh in other colours)."""
import functools
import json
from pathlib import Path

import numpy as np

import actors_body as ab
import actors_mesh as am
import actors_wear as aw
from actors_base import LIB
from actors_mesh import Piece, srgb

SKIN = {"light": "#c99a80", "warm": "#bd8a68", "olive": "#ad7d5a", "brown": "#8a5c40", "dark": "#5b3a29", "pale": "#d1a890"}


class Body:
    """A shaped person: base mesh, joints, the faceless skin; `skin(hide)` gives the skin without what the clothes cover."""

    def __init__(self, tone="warm", nose=.0045, size=1.0, **k):
        self.b = ab.shape(**k) * size; self.v = ab.mh(self.b); self.joints = ab.align(self.v); self.J = self.joints[0]; B = ab.base(); self.x, self.tri, n = ab.faceless(self.v, [B.f[q] for q in B.groups["body"]], nose)
        self.W = np.concatenate([ab.weights(), np.zeros((n, 65))]); self.W[len(self.v):, ab.rig().index["head"]] = 1; self.col = srgb(SKIN.get(tone, tone)); self.floor = self.v[ab.body_floor(), 2].min() if hasattr(ab, "body_floor") else self.v[:, 2].min()

    def skin(self, hide=()):
        p = Piece("skin", self.x, self.W, self.tri, None, None, self.col, .62, "skin"); return p.keep(~np.isin(self.tri, list(hide)).any(1))

    def at(self, bone): return self.J[ab.rig().index[bone]]

    def hands(self, up=.02):
        """Vertices of the hands from `up` metres above the wrist on."""
        return set(np.nonzero(aw.wrist_way(self.J)(self.v) > -up)[0])

    def face(self, wrist=.02, half=85, down=-72, up=78):
        """What a headscarf and a long dress leave free: the front of the head and the hands (returns the vertices to hide)."""
        c = aw.head_center(self.J); d = self.v - c; az = np.degrees(np.arctan2(d[:, 0], -d[:, 1])); el = np.degrees(np.arctan2(d[:, 2], np.hypot(d[:, 0], d[:, 1]))); free = (np.linalg.norm(d, axis=1) < .24) & (np.abs(az) < half) & (el > down) & (el < up); return set(np.nonzero(~free)[0]) - self.hands(wrist)

    def head(self): return self.skin(np.nonzero(self.v[:, 2] < self.at("neck_01")[2] - .02)[0])

    def under(self, wrist=.02, ankle=None, neck=None):
        """The body's vertices hidden by a garment from the neck to the wrists and the ankles; the throat stays."""
        n = self.at("neck_01"); z = self.v[:, 2]; r = np.hypot(self.v[:, 0], self.v[:, 1] - n[1] + .02); h = (z < n[2] + (.01 if neck is None else neck)) & ~((r < .105) & (z > n[2] - .13)); return set(np.nonzero(h & (z > (ankle if ankle is not None else -9)))[0]) - self.hands(wrist)


def finish(name, B, pieces, height, hems=()):
    ps = [p for p in pieces if p is not None]; low = min(p.x[:, 2].min() for p in ps); top = max(p.x[:, 2].max() for p in ps if p.kind in ("skin",)); s = height / (top - low); return am.save(name, ps, B.joints, scale=s)


def man_shirt():
    B = Body("warm", age=.57, muscle=.45, weight=.52, height=.55); c, h = aw.wear("male_casualsuit01", B.b, {"shirt": "#8d9fb0", "trousers": "#33383f"}, gain=.85); s, h2 = aw.shoes("shoes03", B.b, "#1d1713", top=.09)
    return B, [B.skin(h | h2), c["shirt"], c["trousers"], s, aw.hair("culturalibre_hair_05", B.b, "#241812")], 1.77


def below(p, z):
    """What stays of the trousers under a sweater: nothing above z, so that nothing can come through."""
    return p.keep(p.x[p.tri][:, :, 2].min(1) < z)


def thin(p, B, up=.12, k=.62):
    """The legs under a long robe: only the shins, drawn in towards the bone, so that they never come through the cloth."""
    p = p.keep(p.x[p.tri][:, :, 2].max(1) < B.at("calf_l")[2] + up); x = p.x.copy()
    for s in "lr": a, b = B.at("calf_" + s), B.at("foot_" + s); m = (x[:, 0] > 0) == (s == "l"); t = (x[m, 2] - a[2]) / (b[2] - a[2]); c = a + t[:, None] * (b - a); x[m] = np.stack([c[:, 0] + (x[m, 0] - c[:, 0]) * k, c[:, 1] + (x[m, 1] - c[:, 1]) * k, x[m, 2]], 1)
    p.x = x; return p


def man_hoodie(hood="down"):
    B = Body("light", age=.48, muscle=.40, weight=.46, height=.6); c, h = aw.wear("male_casualsuit01", B.b, {"trousers": "#2b3a52"}, gain=.9); s, h2 = aw.shoes("shoes05", B.b, "#6e6e6c", top=.09); hr = aw.hair("short01", B.b, "#17110e")
    c["trousers"] = below(c["trousers"], B.at("thigh_l")[2] + .02); g = aw.hoodie(B.b, B.J, [c["trousers"]], [B.head(), hr], "#25272b", hood)
    if hood == "up": m = aw.head_center(B.J); hr = hr.keep((hr.x[hr.tri][:, :, 1] < m[1] - .02).any(1))
    return B, [aw.covered(B.skin(h | h2), g[0], .035, .05), c["trousers"], s, hr] + g + [aw.hem(g[0], .004, .025)], 1.79      # no chest left under the cloth that a lively movement could push through it


def cloth(col, tex=None, rough=.92): return dict(tex=tex or aw.grain(), col=tuple(np.array(srgb(col)) / .5), rough=rough)


def man_teen():
    B = Body("light", age=.40, muscle=.32, weight=.42, height=.52); c, h = aw.wear("male_casualsuit01", B.b, {"shirt": "#6b2f2c", "trousers": "#4a5f7d"}, gain=.9); s, h2 = aw.shoes("shoes05", B.b, "#8d8d8a", top=.09)
    return B, [B.skin(h | h2), c["shirt"], c["trousers"], s, aw.hair("culturalibre_hair_06", B.b, "#2e2018")], 1.72


def only_main(p, other):
    """Small loose parts of a piece (a pocket flap in the uv box of the shirt) get the look of another part."""
    k = am.components(p.tri, len(p.x))[p.tri[:, 0]]; m = k == np.bincount(k).argmax(); r = p.keep(~m); r.name, r.col = other.name, other.col; return [p.keep(m)] + ([r] if len(r.tri) else [])


def man_jacket():
    B = Body("warm", age=.60, muscle=.5, weight=.56, height=.55); c, h = aw.wear("male_casualsuit05", B.b, {"jacket": "#262a2f", "shirt": "#7d7a74", "trousers": "#37342f"}, gain=.9); s, h2 = aw.shoes("shoes03", B.b, "#241a13", top=.09)
    return B, [B.skin(h | h2), *only_main(c["shirt"], c["jacket"]), c["trousers"], c["jacket"], s, aw.hair("short01", B.b, "#1d1510")], 1.80


def man_suit():
    B = Body("light", age=.64, muscle=.45, weight=.56, height=.55); c, h = aw.wear("toigo_male_suit_tie_and_jacket", B.b, {"suit": "#20242c", "shirt": "#cfd3d6", "tie": "#3b1a20"}, gain=.8); s, h2 = aw.shoes("shoes03", B.b, "#0f0d0c", top=.08)
    return B, [B.skin(h | h2), *c.values(), s, aw.hair("short04", B.b, "#2b2725")], 1.79


def man_police():
    B = Body("warm", age=.58, muscle=.55, weight=.54, height=.6); c, h = aw.wear("toigo_male_suit_tie_and_jacket", B.b, {"suit": "#141b2b", "shirt": "#9fb2c6", "tie": "#0c0e13"}, gain=.8); s, h2 = aw.shoes("shoes03", B.b, "#0c0b0b", top=.08); hr = aw.hair("short01", B.b, "#1a1411")
    return B, [B.skin(h | h2), *c.values(), s, aw.under_cap(hr, B.J, .060, .022)] + aw.peaked_cap(B.J, [B.head(), hr], "#141b2b"), 1.82


def trousers_under(B, col): c, h = aw.wear("male_casualsuit01", B.b, {"trousers": col}, gain=.8); return c["trousers"]


def man_old():
    """An old Moroccan in a djellaba with its hood on the back."""
    B = Body("olive", nose=.0055, age=.88, muscle=.30, weight=.50, height=.45); tr = trousers_under(B, "#4a4640"); s, h2 = aw.shoes("shoes03", B.b, "#5a3d22", top=.072); st = aw.stripes(); r = aw.robe(B.b, B.J, [], "#8a7a62", hem=B.floor + .125, end=B.floor + .045, ease=(.030, .045, .050), flare=(.05, .05), tex=st, side=.12, name="djellaba"); look = cloth("#8a7a62", st); z = B.at("neck_01")[2]
    aw.clear_shoes(r[0], s); seam = aw.lay(r, np.linspace(-.006, .006, 4)[None] * np.ones((40, 1)), np.linspace(B.floor + .075, z - .055, 40)[:, None], "seam", .0010, .0012, .3, cloth("#5e5140")); hood = aw.hood_down(B.J, r[0], look, B.b)[:2]
    return B, [B.skin(set(range(len(B.v))) & (B.under(wrist=.04) | h2)), thin(tr, B), s, aw.hair("short04", B.b, "#5d5a56")] + r + hood + [seam, aw.hem(r[0], .004, .03, lambda c: c[2] < z - .15)], 1.72


def man_thobe():
    B = Body("olive", nose=.0055, age=.56, muscle=.42, weight=.52, height=.55); tr = trousers_under(B, "#c9c6bd"); s, h2 = aw.shoes("shoes03", B.b, "#3a2718", top=.072); r = aw.robe(B.b, B.J, [], "#d4d2ca", hem=B.floor + .115, end=B.floor + .050, ease=(.022, .030, .024), flare=(.035, .04), waves=(9, .010), cuffs=True, name="thobe", high=aw.neckline(B.J, .034, -.030)); look = cloth("#d4d2ca"); z = B.at("neck_01")[2]
    aw.clear_shoes(r[0], s); pl = aw.lay(r, np.linspace(-.015, .015, 6)[None] * np.ones((30, 1)), np.linspace(z - .33, z - .052, 30)[:, None], "placket", .0012, .0015, .3, look); co = aw.collar(r[0], B.J, look, stand=.030); hr = aw.hair("short01", B.b, "#15100d")
    return B, [B.skin(B.under(wrist=.03) | h2), thin(tr, B), s, hr] + r + [pl, co, aw.buttons([r[0], pl], [(0, q) for q in np.linspace(z - .30, z - .07, 4)], .005, "#b9b7af"), aw.hem(r[0], .004, .03, lambda c: c[2] < z - .15)], 1.78


def man_1900():
    B = Body("warm", age=.62, muscle=.55, weight=.50, height=.5); c, h = aw.wear("male_casualsuit01", B.b, {"shirt": "#b0a48c", "trousers": "#453a2e"}, gain=.75); s, h2 = aw.shoes("shoes03", B.b, "#2a1c12", top=.09); hr = aw.hair("short01", B.b, "#3a2a1c")
    wc = aw.waistcoat(B.b, B.J, [c["shirt"], c["trousers"]], "#36322c"); return B, [B.skin(h | h2), aw.covered(c["shirt"], wc[0], .006, .035), c["trousers"], s, aw.under_cap(hr, B.J, .056, .006)] + wc + aw.flat_cap(B.J, [B.head(), hr], "#4d453a"), 1.75


def woman(tone, size=1.0, **k): return Body(tone, **{**dict(nose=.0035, gender=0, cup=.35, proportions=.5, muscle=.40, size=size), **k})


def woman_scarf():
    """A long buttoned coat and a headscarf that lies on its shoulders."""
    B = woman("warm", age=.52, weight=.50, height=.5, cup=.0); tr = trousers_under(B, "#1f2024"); s, h2 = aw.shoes("shoes03", B.b, "#1c1512", top=.09); z = B.at("neck_01")[2]; w = B.at("spine_01")[2] + .03; col = "#5a4a3c"; look = cloth(col)
    r = aw.robe(B.b, B.J, [], col, hem=B.floor + .20, end=B.floor + .17, ease=(.022, .028, .022), flare=(.05, .06), waves=(7, .012), cuffs=True, waist=(w, .93), name="coat", bend=.6, stiff=16, high=aw.neckline(B.J, .034, -.030)); sc = aw.scarf(B.J, [B.head()], r[0], cloth("#8c8274"), opening=(54, 47, 3), reach=(.176, .170), grow=.05, down=.25)
    pl = aw.lay(r, np.linspace(-.030, .038, 8)[None] * np.ones((46, 1)), np.linspace(B.floor + .215, z - .062, 46)[:, None], "placket", .0018, .0022, .12, look); belt = aw.girdle(r + [pl], B.J, w - .019, w + .019, cloth(col), lift=.002)
    return B, [B.skin(B.face(.02) | h2), thin(tr, B), s, aw.covered(r[0], sc[0], .025, .034)] + [pl, belt, aw.buttons(r + [pl], [(.004, q) for q in np.linspace(B.floor + .55, z - .20, 5)], .0095, "#2e251d"), aw.hem(r[0], .004, .03, lambda c: c[2] < z - .15)] + sc, 1.66


def woman_abaya():
    B = woman("olive", age=.55, weight=.52, height=.5); tr = trousers_under(B, "#101012"); s, h2 = aw.shoes("shoes03", B.b, "#111010", top=.078); z = B.at("neck_01")[2]
    r = aw.robe(B.b, B.J, [], "#101114", hem=B.floor + .035, end=B.floor + .022, ease=(.026, .045, .055), flare=(.08, .08), waves=(9, .018), name="abaya"); sc = aw.scarf(B.J, [B.head()], r[0], cloth("#17181c"), opening=(54, 47, 3), reach=(.185, .175), grow=.05, down=.22)
    aw.clear_shoes(r[0], s, .016); return B, [B.skin(B.face(.04) | h2), thin(tr, B), s] + r + [aw.hem(r[0], .004, .03, lambda c: c[2] < z - .15)] + sc, 1.64


def woman_1900():
    """Heavy, about 45: long dark dress, belt, and a wool headscarf on the shoulders."""
    B = woman("light", age=.66, weight=1.0, height=.44, cup=.0); tr = trousers_under(B, "#17161a"); s, h2 = aw.shoes("shoes03", B.b, "#14100e", top=.055); z = B.at("neck_01")[2]; w = B.at("spine_01")[2] + .035; col = "#33302f"; look = cloth(col)
    r = aw.robe(B.b, B.J, [], col, hem=B.floor + .055, end=B.floor + .045, ease=(.016, .030, .014), flare=(.12, .13), waves=(11, .020), cuffs=True, waist=(w, .97), name="dress"); pl = aw.lay(r, np.linspace(-.012, .012, 5)[None] * np.ones((26, 1)), np.linspace(w + .02, z - .060, 26)[:, None], "placket", .001, .0015, .3, look)
    belt = aw.girdle(r + [pl], B.J, w - .017, w + .017, cloth("#1d1b1b"), lift=.002); k = cloth("#6d6459"); sc = aw.scarf(B.J, [B.head()], r[0], k, opening=(56, 48, 4), reach=(.178, .175), grow=.05, down=.27)
    aw.clear_shoes(r[0], s, .012); return B, [B.skin(B.face(.02) | h2), thin(tr, B), s, aw.covered(r[0], sc[0], .025, .034)] + [pl, belt, aw.buttons(r + [pl], [(0, q) for q in np.linspace(w + .05, z - .16, 5)], .005, "#0f0e0e"), aw.hem(r[0], .004, .03, lambda c: c[2] < z - .15)] + sc, 1.63


def boy():
    B = Body("light", age=.235, muscle=.45, weight=.48, height=.5, size=1.30); tr = trousers_under(B, "#3f4657"); s, h2 = aw.shoes("shoes05", B.b, "#6f7274", top=.10); c, h = aw.wear("male_casualsuit01", B.b, {}); tr = below(tr, B.at("thigh_l")[2] + .02); g = aw.hoodie(B.b, B.J, [tr], [B.head()], "#4f6472", None)
    return B, [B.skin(h | h2), tr, s, aw.hair("culturalibre_hair_06", B.b, "#3a2618")] + g, 1.34


def girl():
    B = woman("light", age=.235, weight=.48, height=.5, cup=.0, size=1.32); tr = trousers_under(B, "#3a3a44"); s, h2 = aw.shoes("shoes05", B.b, "#5b5450", top=.10); z = B.at("neck_01")[2]; r = aw.robe(B.b, B.J, [], "#6a5a68", hem=B.floor + .30, end=B.floor + .24, ease=(.024, .034, .018), flare=(.08, .08), waves=(8, .016), cuffs=True, name="dress")
    sc = aw.scarf(B.J, [B.head()], r[0], cloth("#a89c90"), reach=(.16, .15), down=.14); return B, [B.skin(B.face(.02) | h2), thin(tr, B, .03, .74), s] + r + [aw.hem(r[0], .004, .03, lambda c: c[2] < z - .15)] + sc, 1.32


def man_hoodie_up(): return man_hoodie("up")


PEOPLE = {f.__name__: f for f in (man_shirt, man_hoodie, man_hoodie_up, man_teen, man_jacket, man_suit, man_police, man_old, man_thobe, woman_scarf, woman_abaya, woman_1900, man_1900, boy, girl)}

# the same person in other colours (and another height): costs a second. Names of the parts: `actors.py list <actor>`
VARIANTS = {
    "man_shirt2": ("man_shirt", dict(shirt="#5c6350", trousers="#4b4033", hair="#120d0a", skin="olive", height=1.74)),
    "man_shirt3": ("man_shirt", dict(shirt="#d8d8d4", trousers="#1d1f24", hair="#4a3524", skin="light", height=1.82)),
    "man_shirt4": ("man_shirt", dict(shirt="#2f3a4c", trousers="#5d5648", hair="#0e0b09", skin="brown", height=1.78)),
    "man_shirt5": ("man_shirt", dict(shirt=("#8e8e8e", "colours", ("#b04a38", "#3b6a92", "#c89a48", "#4a7a5e", "#c9c2b0", "#6d4a72"), 17), trousers="#4a4238", hair="#8f8c86", skin="light", height=1.75)),
    "man_hoodie2": ("man_hoodie", dict(hoodie="#6c6e70", pocket="#6c6e70", hood="#6c6e70", trousers="#17181b", hair="#3a2a1c", skin="warm", shoes="#2b2b2c", height=1.75)),
    "man_hoodie3": ("man_hoodie", dict(hoodie="#3e4636", pocket="#3e4636", hood="#3e4636", trousers="#37332c", hair="#0e0b09", skin="olive", shoes="#4a3a2a", height=1.81)),
    "man_teen2": ("man_teen", dict(shirt="#3b4148", trousers="#22252b", hair="#120e0b", skin="olive", height=1.68)),
    "man_jacket2": ("man_jacket", dict(jacket="#4a3a2b", shirt="#b9b5aa", trousers="#22262d", hair="#3f2d1e", skin="light", height=1.77)),
    "man_jacket3": ("man_jacket", dict(jacket="#3b4234", shirt="#2a2c2e", trousers="#2c3038", hair="#6d6a66", skin="olive", height=1.83)),
    "man_suit2": ("man_suit", dict(suit="#55585c", shirt="#dcdedf", tie="#15171b", hair="#8a8680", skin="warm", height=1.76)),
    "man_suit3": ("man_suit", dict(suit="#3b3027", shirt="#cfc7b6", tie="#4a3a22", hair="#1a1310", skin="olive", height=1.80)),
    "man_police2": ("man_police", dict(skin="light", hair="#4a3422", height=1.79)),
    "man_old2": ("man_old", dict(djellaba="#c4bba8", hood="#c4bba8", seam="#8f8672", height=1.69)),
    "man_old3": ("man_old", dict(djellaba="#4a4d4a", hood="#4a4d4a", seam="#2e302e", hair="#7d7a75", skin="brown", height=1.74)),
    "man_thobe2": ("man_thobe", dict(thobe="#a79a84", placket="#a79a84", collar="#a79a84", buttons="#7a6e5a", skin="brown", height=1.75)),
    "man_thobe3": ("man_thobe", dict(thobe="#4c5057", placket="#4c5057", collar="#4c5057", buttons="#2d3034", hair="#4c4a48", height=1.80)),
    "man_1900b": ("man_1900", dict(shirt="#8a8f94", waistcoat="#4b3b2c", placket="#4b3b2c", trousers="#2f2d2c", cap="#2f2e2e", visor="#2f2e2e", hair="#5c4a36", skin="light", height=1.71)),
    "woman_scarf2": ("woman_scarf", dict(coat="#2f3f4a", placket="#2f3f4a", belt="#2f3f4a", buttons="#141a1f", scarf="#b9aa98", skin="light", height=1.69)),
    "woman_scarf3": ("woman_scarf", dict(coat="#6b2f33", placket="#6b2f33", belt="#6b2f33", buttons="#2a1214", scarf="#2b2a2d", skin="olive", height=1.62)),
    "woman_abaya2": ("woman_abaya", dict(abaya="#2a2c3a", scarf="#5a5e70", skin="warm", height=1.61)),
    "woman_abaya3": ("woman_abaya", dict(abaya="#4d4037", scarf="#c3b6a2", skin="brown", height=1.67)),
    "woman_1900b": ("woman_1900", dict(dress="#4f4a52", placket="#4f4a52", scarf="#a59d92", height=1.60)),
    "boy2": ("boy", dict(sweater="#7a4a38", trousers="#2f3238", hair="#15100c", skin="olive", height=1.29)),
    "girl2": ("girl", dict(dress="#4f5f58", scarf="#d0c4b4", skin="olive", height=1.27)),
}


def level(q):
    """What a colour is divided by: the mean of the part's neutral picture."""
    if q["name"].endswith(" lining"): return .5 / .8
    return 1.0 if not q["tex"] else {"hair": .35, "leather": .4}.get(q["kind"], .5)


def many_colours(tex, tag, colours, n=9):
    """A copy of a part's grey picture with coloured bands both ways (a shirt of many colours)."""
    from PIL import Image
    out = f"tex/{Path(tex).stem}_{tag}.jpg"; im = np.asarray(Image.open(LIB / tex).convert("RGB"), float) / 255; H, W = im.shape[:2]; y, x = np.mgrid[0:H, 0:W] / float(W); C = np.array([srgb(c) for c in colours]) / .5; k = len(C)
    edge = lambda u: np.clip(np.abs(u % 1 - .5) * 2 * 9 - .5, 0, 1)[..., None]   # noqa: E731  a thin dark thread between the bands
    a, b = C[np.floor(x * n * 2.2).astype(int) % k], C[(np.floor(y * n * 2.2).astype(int) * 2 + 1) % k]; col = (a * .55 + b * .45) * (.45 + .55 * edge(x * n * 2.2 + .5)) * (.45 + .55 * edge(y * n * 2.2 + .5))
    Image.fromarray((np.clip(im ** 2.2 * col, 0, 1) ** (1 / 2.2) * 255).astype("u1")).save(LIB / out, quality=92); return out


def variant(name, of=None, cols=None, height=None, **more):
    """A new actor from a finished one with other colours: cols = {part: '#rrggbb' or a skin tone}, a part's hem and lining follow it."""
    if of is None: of, cols = VARIANTS[name]
    cols = {**cols, **more}; height = cols.pop("height", height); z = dict(np.load(LIB / f"{of}.npz")); P = json.loads(str(z["parts"])); used = set()
    for q in P:
        for k, c in cols.items():
            if q["name"] == k or q["name"] in (k + " hem", k + " lining", k + " collar"): 
                if isinstance(c, tuple): q["tex"], c = many_colours(q["tex"], *c[1:]), c[0]
                q["col"] = [round(float(v) / level(q), 5) for v in srgb(SKIN.get(c, c))]; used.add(k)
    if set(cols) - used: raise SystemExit(f"{name}: no part {sorted(set(cols) - used)} in {of}: {sorted({q['name'] for q in P})}")
    z["parts"] = np.array(json.dumps(P))
    if height: k = np.float32(height / skin_height(z, P)); z["pos"] = z["pos"] * k; z["rest"] = z["rest"].copy(); z["rest"][:, :3, 3] *= k; z["height"] = z["height"] * k
    np.savez_compressed(LIB / f"{name}.npz", **z)


def skin_height(z, P):
    q = next(q for q in P if q["name"] == "skin"); return float(z["pos"][np.unique(z["idx"][q["first"]:q["first"] + q["count"]]), 2].max())


def build(name):
    if name in VARIANTS: return variant(name)
    B, ps, h = PEOPLE[name](); r = finish(name, B, ps, h)
    for v, (of, _) in VARIANTS.items():
        if of == name: variant(v)
    return r
