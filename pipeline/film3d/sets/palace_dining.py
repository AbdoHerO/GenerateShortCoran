"""The dining hall of the palace: a table as long as a ship under great lamps, laid with every dish and sweet; carved walls, arches with silk between them, high chairs (film k08).
Light groups: lamps (hanging), candles (on the table), moon (tall lattice windows)."""
from kit import *
from kit_k08 import *

EXPOSURE, FLOOR = 2.6, 0.0
SHOTS = {
    "table": ((1.35, -5.9, 1.98), (-.12, 1.6, .72), 50, 1.25),
    "seats": ((2.35, -4.75, 1.36), (-.62, -2.75, .98), 46, 1.25),
    "dishes": ((.52, -2.55, 1.42), (-.10, -.55, .80), 36, 1.25),
}
PROBES = [(x, y) for x in (-1.5, 1.5) for y in (-3.6, -1.2, 1.2, 3.6)] + [(0, -4.9)]
CENTRE, RADIUS = [0, 0, 1.5], 7.0
X, Y0, Y1, H = 5.0, -6.6, 9.5, 6.4
TW, TA, TB, TH = .78, -3.7, 6.8, .76                                  # half width, ends and height of the table
SEATS = [(sg * 1.06, y) for sg in (-1, 1) for y in (-2.6, -1.35, -.1, 1.15, 2.4, 3.65, 4.9) if sg < 0 or y > -1.5]; HEAD = (0, -4.32)   # the guest sits at SEATS[0], the king at the head


def seat(s, x, y, rz):
    """A high chair of carved wood with a silk cushion; seat .46 high; looks towards -y before turning."""
    c = s.pbr(textures("k03_cedar"), .30, "#c58a4e", bump=1.0, key="seatc", rough=.42); g = gold(s, .34); q = s.pbr(textures("k03_brocade_blue"), .45, "#ffffff", bump=.3, key="seatq"); R = lambda a, b, z: tuple(_rot_(a, b, rz, x, y)) + (z,)   # noqa: E731
    for a in (-.22, .22):
        for b in (-.20, .20):
            slab(s, (.045, .045, .42 if b < 0 else 1.18), R(a, b, 0), rz, c, bevel=.006)
    slab(s, (.50, .47, .05), R(0, 0, .38), rz, g, bevel=.008); s.pillow(*R(0, -.01, .455), .47, .43, .085, rz, q); slab(s, (.40, .03, .52), R(0, .20, .62), rz, c, bevel=.01); slab(s, (.52, .055, .06), R(0, .20, 1.16), rz, g, bevel=.015); [lathe(s, [(.03, 0), (.036, .025), (.02, .055), (.001, .075)], R(a, .20, 1.215), g, n=14) for a in (-.22, .22)]


def _rot_(a, b, rz, x, y):
    c, q = math.cos(rad(rz)), math.sin(rad(rz)); return x + a * c - b * q, y + a * q + b * c


def build(s):
    r = np.random.default_rng(5); w = plaster(s); g = gold(s); geb = s.pbr(textures("k03_gebs"), .8, "#f0dcb4", bump=1.0, key="bigebs"); ced = s.pbr(textures("k03_cedar"), 1.1, "#d29a62", bump=.8, key="bigcedar"); zb = s.pbr(textures("k03_zellige"), .56, "#ffffff", bump=.25, rough=.22, key="walz"); bas = s.pbr("marble_01", 1.4, "#efe2c8", rough=.18, bump=.02, key="colmarble")
    s.box(-X - .5, Y0, -.1, X + .5, Y1 + .1, 0, polished(s)); [s.box(*sorted((sg * 2.6, sg * 3.2))[:1], Y0, 0, sorted((sg * 2.6, sg * 3.2))[1], Y1, .004, s.pbr(textures("k03_floor"), .8, "#ffffff", bump=.05, rough=.10, key="zfloor")) for sg in (-1, 1)]; rug(s, 0, 1.3, 3.6, 11.4, 0, z=.012, seed=52, ground=(30, 44, 74))
    # walls: blind arches, silk in them, zellij below, gebs above; three tall lattices in the left wall
    for sg in (-1, 1):
        s.box(*sorted((sg * (X + .45), sg * (X + .5)))[:1], Y0, 0, sorted((sg * (X + .45), sg * (X + .5)))[1], Y1, H, w)
        for i in range(5):
            y = Y0 + (i + .5) * 3.22; arch(s, sg * X, y, 2.2, 4.2, 3.224, H, .5, "y", w, geb); u, v = sorted((sg * (X + .42), sg * (X + .45))); s.box(u, y - 1.2, 0, v, y + 1.2, 1.5, zb)
            if sg < 0 and i in (1, 2, 3):
                q = s.box(-X - .44, y - .8, 1.7, -X - .42, y + .8, 4.0, s.plain("none", "#000000")); s.glow(q, "moon", "#8fb6ff", 1.6); lattice(s, y - .8, y + .8, 1.7, 4.0, -X - .36, ced, axis="y", pitch=.16, w=.024)
            else:
                tex = ("k03_brocade", "k03_brocade_blue")[i % 2]; curtain(s, y - 1.05, y + 1.05, 1.5, 4.2, sg * (X + .34), s.pbr(textures(tex), .9, "#ffffff", bump=.3, key="hang" + tex), axis="y", folds=9, depth=.06, seed=i + 3)
            if i < 4:
                hall_lamp(s, sg * (X - .75), y + 1.61, 2.9, "lamps", 34, r=.19, h=.46, chain=H, col="#ffca92")
            if i in (1, 3):
                lathe(s, [(.20, 0), (.22, .04), (.12, .10), (.10, .70), (.14, .78), (.26, .86), (.26, .90)], (sg * (X - .35), y - 1.61, 0), bas, n=28, name="stand"); s.put("brass_vase_03", sg * (X - .35), y - 1.61, .90, h=.55)
    s.box(-X - .5, Y1, 0, X + .5, Y1 + .2, H, w); arch(s, 0, Y1 - .05, 3.6, 4.9, 2 * X, H, .3, "x", w, geb); s.box(-1.8, Y1 - .02, 0, 1.8, Y1 + .01, 1.7, zb); q = s.box(-1.15, Y1 - .06, 2.0, 1.15, Y1 - .04, 4.5, s.plain("none", "#000000")); s.glow(q, "moon", "#8fb6ff", 1.6); lattice(s, -1.15, 1.15, 2.0, 4.5, Y1 - .12, ced, pitch=.18, w=.026); s.box(-X - .5, Y0 - .2, 0, X + .5, Y0, H, w); s.box(-X, Y0, H, X, Y1, H + .1, ced); beams(s, -X, Y0, X, Y1, H - .02, 15, "x", .14, .20, col="#6e4322")
    for y in (-3.4, .4, 4.2, 7.6):
        hall_lamp(s, 0, y, 3.35, "lamps", 120, r=.36, h=.84, chain=H, col="#ffd2a0")
    # the table: a long cloth, a golden runner
    s.box(-TW + .1, TA + .15, 0, TW - .1, TB - .15, TH - .06, s.pbr("dark_wooden_planks", 1.0, "#5a3a24", key="tdark")); s.cloth(-TW, TA, TW, TB, TH, s.pbr("rough_linen", .5, "#e6d3ae", key="tcloth", rough=.8), "back", drop=.34, wave=.022, seed=3, n=130); s.box(-.24, TA + .05, TH + .012, .24, TB - .05, TH + .020, s.pbr(textures("k03_brocade"), .5, "#ffffff", bump=.3, key="runner"))
    z = TH + .02; [seat(s, x, y, -90 if x > 0 else 90) for x, y in SEATS]; seat(s, *HEAD, 180)
    feast(s, TA, TB, z, r)
    for y in (-2.95, -1.0, .95, 2.9, 4.85):                          # candlesticks along the middle
        lathe(s, [(.001, 0), (.07, 0), (.075, .012), (.02, .04), (.016, .16), (.03, .18), (.014, .20), (.018, .27), (.035, .29), (.03, .31)], (0, y, z), g, n=22, name="stick"); candle(s, 0, y, z + .30, .20, "candles", light=5.5, r=.014)
        for sg in (-1, 1):
            lathe(s, [(.001, 0), (.05, 0), (.055, .01), (.014, .03), (.012, .12), (.028, .14)], (sg * .15, y + .1, z), g, n=18, name="stick"); candle(s, sg * .15, y + .1, z + .13, .15, "candles", light=2.4, r=.012)
    s.world("#7f9fe0", .06, "moon"); s.lamp("moon", (-X + .2, 1.4, 3.2), 150, "#8fb2ff", size=(2.0, 7.0), kind="AREA", to=(1, 1.4, 0)); s.lamp("moon", (0, Y1 - .5, 3.3), 80, "#9dbcff", size=(2.0, 2.2), kind="AREA", to=(0, 0, .5))
