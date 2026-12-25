"""A lane between huts of corrugated iron at the border of a big town, by day: dust, washing lines, tyres on the roofs, water drums, cables; the hut at the end has a cloth in its doorway (film k08).
Light groups: sun, sky, hut (the candle light behind the cloth of the last hut)."""
from kit import *
from kit_k04 import pipes
from kit_k08 import *

EXPOSURE, FLOOR = 1.15, 0.0
SHOTS = {
    "lane": ((-.75, -7.2, 1.62), (.35, 7.6, 1.42), 44, 1.25),
    "door": ((-1.25, 3.35, 1.48), (.62, 8.0, 1.22), 48, 1.25),
    "queue": ((.95, 7.45, 1.66), (-.75, -3.0, .92), 50, 1.25),
    "car": ((-5.9, -15.4, 1.45), (1.6, -9.0, .95), 44, 1.25),
}
PROBES = [(x, y) for x in (-.9, .7) for y in (-6, -3, 0, 2.5, 5, 7.2)] + [(.6, 8.6), (-2.5, -11.5), (1.5, -11), (-5, -13), (4, -13)]
CENTRE, RADIUS = [0, -2, 1.2], 12.0
DOOR = (.12, 1.08)                                                  # the opening in the last hut's front wall y = 8.0


def ground(X, Y):
    return .035 * np.sin(X * 1.1 + Y * .7) * np.sin(Y * .5) + .012 * np.sin(X * 5 + Y * 3) - .05 * np.exp(-((X + .1 + .25 * np.sin(Y * .45)) / .28) ** 2) * (Y < 7) * (Y > -9)


def build(s):
    r = np.random.default_rng(12); field(s, ground, -34, 34, -46, 30, s.pbr("dirt_floor", 3.0, "#a8a39a", key="laneg", bump=.7), .22)
    # left and right rows of huts: (y from, y to, set back, height)
    A = [(-8.4, -5.2, .10, 2.25), (-5.1, -1.7, 0, 2.45), (-1.6, 1.4, .22, 2.2), (1.5, 5.2, .06, 2.5), (5.3, 9.0, .28, 2.3)]; B = [(-8.0, -4.4, .16, 2.4), (-4.3, -.9, 0, 2.2), (-.8, 2.9, .2, 2.5), (3.0, 6.4, .05, 2.3)]
    for sg, R, sd in ((-1, A, 20), (1, B, 40)):
        for i, (y0, y1, b, h) in enumerate(R):
            x = sg * (1.75 + b); d = r.uniform(.5, 1.6); ho = [(d, d + .86, 0, 1.92)] if i % 2 == 0 else [(d, d + .7, 1.05, 1.7)]
            if sg < 0:
                tin(s, (x, y0), (x, y1), h, sd + i, ho); tin(s, (x - 3.4, y0), (x, y0), h, sd + i + 9)
            else:
                tin(s, (x, y1), (x, y0), h, sd + i, ho); tin(s, (x, y0), (x + 3.4, y0), h, sd + i + 9)
            yy = (y0 + ho[0][0], y0 + ho[0][1]) if sg < 0 else (y1 - ho[0][1], y1 - ho[0][0]); w = s.pbr("weathered_planks", 1.2, "#9a7d62", key="lw", bump=.6)
            if i % 2 == 0:                                          # a door of planks or a cloth
                if i % 4 == 0:
                    slab(s, (.05, yy[1] - yy[0], 1.92), (x - sg * .015, sum(yy) / 2, 0), 0, w, bevel=.006); [slab(s, (.07, yy[1] - yy[0], .09), (x - sg * .015, sum(yy) / 2, z), 0, w, bevel=.004) for z in (.3, 1.4)]
                else:
                    curtain(s, yy[0], yy[1], .05, 1.94, x - sg * .02, s.pbr("cotton_jersey", .8, ("#5b3a5e", "#2f5560")[i % 2], key=f"lcur{i % 2}"), axis="y", folds=6, depth=.03, seed=i)
                s.box(min(x, x + sg * 1.5) - (.02 if sg < 0 else -.03), yy[0], 0, max(x, x + sg * 1.5), yy[1], .001, s.plain("dark8", "#0a0908", .95))
            else:                                                  # a shutter
                s.box(x - .02 + sg * .14, yy[0], 1.05, x + .02 + sg * .14, yy[1], 1.7, s.plain("dark8", "#0a0908", .95)); lattice(s, yy[0], yy[1], 1.05, 1.7, x - sg * .015, s.plain("lat8", "#3a4a50", .6, .4), axis="y", pitch=.12, w=.012)
            q = (min(x, x + sg * 3.4), max(x, x + sg * 3.4)); tin_roof(s, q[0], y0, q[1], y1, h + (.02 if sg > 0 else .22), h + (.22 if sg > 0 else .02), "x", sd + i, over=.16); [slab(s, (.06, .06, h), (x + sg * .06, yv, 0), 0, w) for yv in (y0 + .04, y1 - .04)]
    # the last hut closes the lane; candle light behind its cloth
    H = 2.55; tin(s, (-2.0, 8.0), (4.0, 8.0), H, 77, [(DOOR[0] + 2.0, DOOR[1] + 2.0, 0, 2.02)]); tin(s, (-2.0, 13), (-2.0, 8.0), H, 78); tin_roof(s, -2.0, 8.0, 4.0, 13, H + .05, H + .3, "y", 79, over=.30); wd = s.pbr("weathered_planks", 1.2, "#6f5846", key="lw2", bump=.6)
    for x in (DOOR[0] - .05, DOOR[1] + .05):
        slab(s, (.09, .12, 2.1), (x, 7.985, 0), 0, wd, bevel=.008)
    slab(s, (DOOR[1] - DOOR[0] + .24, .14, .10), (sum(DOOR) / 2, 7.985, 2.02), 0, wd, bevel=.008); red = s.pbr("rough_linen", .7, "#8c2f26", key="hutcloth"); curtain(s, DOOR[0], DOOR[0] + .34, .04, 2.02, 8.04, red, folds=4, depth=.04, seed=4); curtain(s, DOOR[1] - .20, DOOR[1], .04, 2.02, 8.06, red, folds=3, depth=.04, seed=6)
    s.box(-1.9, 10.4, 0, 3.9, 10.5, H, s.plain("dark9", "#241a12", .95)); s.box(-1.9, 8.1, .0, 3.9, 10.4, .01, s.plain("dark9", "#241a12", .95)); s.box(-1.9, 8.1, H - .1, 3.9, 10.4, H, s.plain("dark9", "#241a12", .95)); s.lamp("hut", (.7, 9.6, .7), 26, "#ff9d4a", size=.2); [candle(s, .35 + .16 * i, 10.1 - .05 * (i % 3), 0, .16 + .05 * (i % 2), "hut") for i in range(6)]
    # things of the lane: drums, crates, cans, a bench along the left wall, chairs, a broom, tyres
    for x, y, h, c in ((1.38, 6.9, .86, "#38566a"), (1.45, 1.6, .86, "#7a3f2c"), (-1.42, -2.2, .86, "#4c5a3a")):
        lathe(s, [(.001, 0), (.28, 0), (.285, .02), (.28, h * .32), (.29, h * .34), (.28, h * .36), (.28, h * .66), (.29, h * .68), (.28, h * .70), (.285, h), (.27, h), (.265, h - .03), (.001, h - .03)], (x, y, 0), s.pbr("rusty_metal_sheet", .9, c, key="drum" + c, rough=.6), n=28, name="drum")
    for x, y, z in ((1.40, -1.15, 0), (-1.38, 1.65, 0), (-1.40, 2.02, 0)):
        s.put("plastic_jerrycan", x, y, z, rz=float(r.uniform(0, 360)), h=.42)
    s.put("wooden_crate_01", 1.36, 4.2, 0, h=.36, rz=12); s.put("wooden_bucket_02", -1.38, 6.75, 0, h=.30); b = s.pbr("weathered_planks", 1.2, "#8f7358", key="lw", bump=.6); s.box(-1.60, 3.0, .40, -1.26, 5.2, .45, b, bevel=.006); [s.box(-1.56, y, 0, -1.30, y + .07, .40, b, bevel=.004) for y in (3.15, 4.95)]
    wash(s, (-1.7, -.4, 2.22), (1.72, .5, 2.28), 5, n=5); wash(s, (-1.7, -3.4, 2.62), (1.75, -2.9, 2.52), 8, n=3, sag=.06)
    # poles and cables, a water tower and a few houses of the town far behind, a palm
    ro = s.plain("cable", "#121212", .7)
    for x, y, h in ((-2.0, -8.9, 5.2), (2.05, 3.0, 5.0), (4.3, 13.5, 5.6)):
        lathe(s, [(.09, 0), (.06, h)], (x, y, 0), b, n=10, name="pole"); s.box(x - .5, y - .04, h - .5, x + .5, y + .04, h - .42, b)
    for a, c in (((-2.4, -8.9, 4.75), (1.6, 3.0, 4.55)), ((-1.6, -8.9, 4.75), (2.5, 3.0, 4.55)), ((1.7, 3.0, 4.55), (3.9, 13.5, 5.15)), ((2.5, 3.0, 4.55), (4.7, 13.5, 5.15)), ((2.05, 3.0, 4.4), (.6, 8.1, 2.6))):
        t = np.linspace(0, 1, 16); W = np.array(a) + (np.array(c) - np.array(a)) * t[:, None]; W[:, 2] -= .55 * 4 * t * (1 - t) * .5; pipes(s, [(W, np.full(16, .008))], ro, n=5)
    hm = [s.plain("town" + c, c, .9) for c in ("#cfc4b0", "#c2b39c", "#d8cfbf", "#b8a68e")]
    for i in range(46):
        x, y = float(r.uniform(-60, 60)), float(r.uniform(26, 60)); w, d, h = float(r.uniform(4, 9)), float(r.uniform(4, 9)), float(r.uniform(4, 13)); s.box(x - w / 2, y, -1, x + w / 2, y + d, h, hm[i % 4], name="house"); [s.box(x - w / 2 + .8 + 1.7 * k, y - .03, z, x - w / 2 + 1.6 + 1.7 * k, y + .02, z + 1.1, s.plain("wdark", "#3b4248", .3)) for k in range(int(w / 1.9)) for z in np.arange(1.2, h - 1.4, 2.9)]
    palm(s, -4.6, 16.5, 0, 6.6, 3); palm(s, 6.4, 19.0, 0, 7.4, 5)
    # more huts of the quarter on both sides of the mouth of the lane, behind the place where the car stands
    for i, (x0, y0, x1, y1, h) in enumerate(((-12, -8.4, -5.4, -4.6, 2.4), (5.5, -8.0, 11.5, -4.2, 2.5), (-20, -10, -13, -5, 2.6), (12.4, -9.2, 19, -5, 2.35), (21, -11, 28, -5, 2.6), (-30, -9, -22, -4, 2.4))):
        tin(s, (x0, y0), (x1, y0), h, 90 + i, [(1.2, 2.05, 0, 1.92)]); tin(s, (x0, y1), (x0, y0), h, 100 + i); tin(s, (x1, y0), (x1, y1), h, 110 + i); tin_roof(s, x0, y0, x1, y1, h + .03, h + .25, "y", 120 + i); s.box(x0 + 1.1, y0 + .05, 0, x0 + 2.15, y0 + .06, 1.95, s.plain("dark8", "#0a0908", .95))
    for i, (x, y) in enumerate(((-9.5, 2), (9, 1), (-9, 8), (10, 8), (-15, 3), (16, 4))):
        h = 2.4 + .1 * i; tin(s, (x - 3, y), (x + 3, y), h, 130 + i); tin_roof(s, x - 3, y, x + 3, y + 5, h, h + .2, "y", 140 + i)
    s.world("kloofendal_48d_partly_cloudy_puresky", 1.25, "sky", turn=200, seen=.62); s.lamp("sun", (0, 0, 0), 3.4, "#ffe6c4", size=.6, kind="SUN", to=(.33, .60, -.73))
