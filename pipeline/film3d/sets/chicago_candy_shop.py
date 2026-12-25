"""A street of brick houses in an American city about 1885 with gas lamps, and in it a small sweet shop: its window, its door, its counter with jars. Evening, night, day, fire behind the window (film k06). The window has no glass, so flames of the film can stand behind it.
Light groups: sky, moon, sun, gas (street lamps), shop (lamp inside), fire (fire inside and its light on the street).
Counter: people behind it stand at (.4 .. 1.6, 3.5) face 0, customers at (.2 .. 1.4, 1.9) face 180."""
from kit_k06 import *

EXPOSURE, FLOOR, CENTRE, RADIUS = 1.9, 0.0, (0.0, -2.0, 1.5), 14.0
SHOTS = {
    "street": ((-7.6, -6.1, 1.62), (2.4, .6, 2.35), 42, 1.22),
    "front": ((-.9, -5.6, 1.55), (.35, .5, 1.72), 42, 1.22),
    "counter": ((-1.75, .75, 1.52), (1.35, 4.0, 1.12), 44, 1.24),
}
PROBES = [(x, y) for x in (-6, -3.5, -1, 1.2, 4, 7) for y in (-3.6, -1.4)] + [(-1.0, 1.2), (.4, 1.9), (1.4, 1.9), (.6, 3.5), (1.5, 3.5), (-1.4, 2.8)]


def gas_lamp(s, x, y, power=110, h=3.3, layer="mid"):
    """An iron street lamp with a glass head."""
    m = s.plain("lampiron", "#161b1a", .45, .6); lathe(s, [(.17, 0), (.17, .10), (.11, .16), (.12, .5), (.07, .62), (.045, .9), (.040, h - .55), (.07, h - .52), (.05, h - .46), (.03, h - .38)], (x, y, 0), m, layer, 24); pipes(s, [(np.array([(x - .26, y, h - .72), (x + .26, y, h - .72)]), np.full(2, .014))], m, layer, 8, "arm"); n = 6; a = np.arange(n) * 2 * np.pi / n + .5; P = [(x + q * math.cos(t), y + q * math.sin(t), z) for q, z in ((.10, h - .38), (.19, h + .06), (.03, h + .22)) for t in a]; pipes(s, [(np.array([P[i], P[n + i]]), np.full(2, .009)) for i in range(n)] + [(np.array([P[n + i], P[n + (i + 1) % n]]), np.full(2, .010)) for i in range(n)], m, layer, 6, "lhead"); s.mesh("lcap", P[n:], [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)], m, layer); o = lathe(s, [(.001, h - .28), (.035, h - .22), (.045, h - .12), (.001, h + .0)], (x, y, 0), None, layer, 14); s.glow(o, "gas", "#ffe0a6", 34); s.lamp("gas", (x, y, h - .14), power, "#ffc886", size=.08)


def house(s, x0, x1, h, col, seed, y=0.0, floors=3, ground=True, lit=()):
    """A brick house of the row: windows with stone lintels, a cornice; its ground floor is a plain front with a door."""
    r = np.random.default_rng(seed); b = s.pbr("brick_wall_10", 2.0, col, key="brk" + col, gain=1.25); st = s.pbr("rough_concrete", 1.2, "#a39a8a", key="lintel"); w = x1 - x0; n = max(2, int(w / 1.75)); hs = []; f = (h - 3.6) / (floors - 1)
    for k in range(floors - 1):
        for i in range(n):
            xc = x0 + w * (i + .5) / n; hs.append((xc, 3.6 + f * k + .55, 1.0, min(1.75, f - .95)))
    s.wall((x1, y), (x0, y), h, b, holes=[(x1 - a - c / 2, x1 - a + c / 2, z, z + e) for a, z, c, e in hs], t=.3, z0=3.4 if not ground else 0)
    for j, (a, z, c, e) in enumerate(hs):
        s.box(a - c / 2 - .12, y - .05, z - .13, a + c / 2 + .12, y + .16, z, st, bevel=.01); s.box(a - c / 2 - .14, y - .035, z + e, a + c / 2 + .14, y + .1, z + e + .22, st, bevel=.01); wf = s.plain("wframe#6d6252", "#6d6252", .5); s.box(a - c / 2, y + .14, z, a - c / 2 + .06, y + .18, z + e, wf); s.box(a + c / 2 - .06, y + .14, z, a + c / 2, y + .18, z + e, wf); s.box(a - c / 2, y + .14, z + e / 2 - .03, a + c / 2, y + .18, z + e / 2 + .03, wf); s.box(a - .015, y + .14, z, a + .015, y + .18, z + e, wf); s.box(a - c / 2, y + .14, z + e - .06, a + c / 2, y + .18, z + e, wf); o = s.box(a - c / 2, y + .19, z, a + c / 2, y + .20, z + e, s.plain("pane#0a0e13", "#0a0e13", .08))
        if j in lit:
            s.glow(o, "gas", "#ffbe78", 1.1)
    s.box(x0, y - .22, h - .42, x1, y + .05, h - .1, st, bevel=.03); s.box(x0, y - .34, h - .1, x1, y + .05, h + .08, st, bevel=.02); [s.box(x - .08, y - .20, h - .72, x + .08, y, h - .42, st, bevel=.02) for x in np.arange(x0 + .4, x1, .8)]; s.box(x0, y - .06, 3.36, x1, y + .02, 3.58, st, bevel=.01)
    if ground:
        d = x0 + w * r.uniform(.25, .4); panel_door(s, d - .5, y - .03, .30, 1.0, 2.2, 0, "#2f3a34"); s.box(d - .62, y - .10, .28, d - .5, y + .05, 2.62, st); s.box(d + .5, y - .10, .28, d + .62, y + .05, 2.62, st); s.box(d - .66, y - .12, 2.52, d + .66, y + .05, 2.72, st); [s.box(d - .8, y - .28 * (i + 1), 0, d + .8, y, .30 - .10 * i, st, bevel=.012) for i in range(3)]
        for xc in np.arange(d + 1.75, x1 - .5, 1.6):
            sash(s, (x1, y), (x0, y), x1 - xc - .5, 1.1, 1.0, 1.7, None, trim="#a39a8a", seed=int(xc * 5) % 40)


def build(s):
    s.box(-40, -13, -.14, 46, -2.6, -.12, s.pbr("cobblestone_floor_08", 2.0, "#7d7a78", key="cob", rough=.32, bump=1.0)); pv = s.pbr("cobblestone_floor_04", 2.6, "#8f8a82", key="pave", rough=.42); s.box(-40, -2.6, -.3, 46, 0, 0, pv); s.box(-40, -2.72, -.3, 46, -2.6, .02, s.pbr("rough_concrete", 1.2, "#8b867c", key="kerb"), bevel=.02); m = s.plain("railsteel", "#8c8f92", .22, .95); [s.box(-40, y - .03, -.125, 46, y + .03, -.112, m) for y in (-6.2, -7.6)]
    X0, X1 = -2.6, 2.9; house(s, -14.5, -8.6, 11.5, "#8d6a5c", 3, lit=(1, 5)); house(s, -8.6, X0, 10.2, "#a08a72", 5, lit=(3,)); house(s, X0, X1, 10.8, "#8a5a48", 6, ground=False, lit=(1,)); house(s, X1, 9.2, 11.8, "#7d6f66", 8, lit=(2, 6)); house(s, 9.2, 16, 10.4, "#94664e", 9, lit=(4,)); house(s, 16, 24, 11.2, "#7a5a50", 10, lit=(2,)); house(s, 24, 34, 12.0, "#8d7a68", 11, lit=(7,)); s.box(34, -14, 0, 35, 1, 12, s.pbr("brick_wall_10", 2, "#6f625c", key="endw"))
    sl, dkp = s.plain("endsill", "#8b8274", .7), s.plain("endpane", "#20262b", .15)            # the house that closes the street: windows and a cornice
    for zz, hh in ((.9, 2.1), (4.3, 1.8), (7.4, 1.8)):
        for yy in np.arange(-12.6, -.4, 2.0):
            s.box(33.94, yy, zz, 34.02, yy + 1.1, zz + hh, dkp); s.box(33.86, yy - .12, zz - .16, 34.02, yy + 1.22, zz, sl); s.box(33.88, yy - .12, zz + hh, 34.02, yy + 1.22, zz + hh + .22, sl); s.box(33.92, yy + .52, zz, 33.97, yy + .58, zz + hh, sl); s.box(33.92, yy, zz + hh * .5, 33.97, yy + 1.1, zz + hh * .5 + .05, sl)
    s.box(33.6, -14, 11.5, 34.1, 1, 12.0, sl); s.box(33.85, -14, 3.5, 34.05, 1, 3.75, sl)
    # the front of the shop
    w = s.pbr("rough_wood", 1.0, "#2f4a44", key="shopw", rough=.4, gain=1.3); gold = s.plain("goldl", "#a8803a", .35, .7); br = s._mats["brk#8a5a48"]; s.box(X0, 0, 0, X0 + .3, .3, 3.4, w, bevel=.02); s.box(X1 - .3, 0, 0, X1, .3, 3.4, w, bevel=.02); s.box(X0, -.06, 2.72, X1, .30, 3.36, w, bevel=.02); s.box(X0 - .02, -.16, 3.30, X1 + .02, .1, 3.42, w, bevel=.02); s.box(X0 + .3, 0, 0, 1.25, .22, .62, w, bevel=.01); s.box(X0 + .28, -.05, .60, 1.27, .60, .66, w, bevel=.01); [s.box(X0 + .42 + i * .86, -.02, .12, X0 + 1.16 + i * .86, .02, .52, s.pbr("rough_wood", 1.0, "#263d38", key="shopw2", rough=.4, gain=1.2), bevel=.015) for i in range(4)]
    for a, b, c, d in ((X0 + .3, X0 + .37, .66, 2.72), (1.18, 1.25, .66, 2.72), (-.56, -.50, .66, 2.72), (X0 + .3, 1.25, 2.62, 2.72), (X0 + .3, 1.25, 2.12, 2.16)):
        s.box(a, .02, c, b, .10, d, w, bevel=.006)
    q = [(X0 + .45, -.066, 2.80), (X1 - .45, -.066, 2.80), (X1 - .45, -.066, 3.26), (X0 + .45, -.066, 3.26)]; s.mesh("sign", q, [(0, 1, 2, 3)], s.plain("signb", "#1f322e", .5)); s.screens["sign"] = [[a, b - .004, c] for a, b, c in q]; [s.box(a, -.075, c, b, -.06, d, gold) for a, b, c, d in ((X0 + .42, X1 - .42, 2.77, 2.795), (X0 + .42, X1 - .42, 3.265, 3.29))]
    s.box(1.25, 0, 2.30, X1 - .3, .22, 2.72, w, bevel=.01); s.box(1.25, 0, 0, 1.36, .22, 2.4, w, bevel=.01); s.box(X1 - .41, 0, 0, X1 - .3, .22, 2.4, w, bevel=.01); panel_door(s, 1.40, .32, 0, 1.06, 2.26, 74, "#2f4a44"); s.box(1.2, -.35, 0, X1 - .25, .1, .08, s._mats["lintel"], bevel=.01)
    n = 22; aw = [s.pbr("rough_linen", .7, c, key="awn" + c) for c in ("#b8ad96", "#7a2f2a")]                   # striped awning
    for i in range(n):
        a, b = X0 + .15 + (X1 - X0 - .3) * i / n, X0 + .15 + (X1 - X0 - .3) * (i + 1) / n; s.mesh("awn", [(a, -.07, 2.70), (b, -.07, 2.70), (b, -1.20, 2.32), (a, -1.20, 2.32), (a, -1.20, 2.16), ((a + b) / 2, -1.20, 2.11), (b, -1.20, 2.16)], [(3, 2, 1, 0), (3, 4, 5, 6, 2)], aw[i % 2])
    pipes(s, [(np.array([(x, -1.19, 2.32), (x, -.02, 2.26)]), np.full(2, .012)) for x in (X0 + .2, X1 - .2)], s._mats["lampiron"] if "lampiron" in s._mats else s.plain("lampiron", "#161b1a", .45, .6), "back", 8)
    # what lies in the window: tiers with cakes and glass jars
    r = np.random.default_rng(8); cols = ("#b8452e", "#d8a63a", "#5a8a4e", "#c9c2b0", "#7a3a5e", "#d07a3a"); ch = s.plain("china", "#cfc8b4", .25)
    def jar(x, y, z, c, k=1.0, layer="back"):                        # noqa: E306
        lathe(s, [(.001, 0), (.065 * k, 0), (.068 * k, .01), (.068 * k, .15 * k), (.05 * k, .17 * k), (.05 * k, .18 * k)], (x, y, z), s.glass("jglass", (.97, 1, .98)), layer, 22); lathe(s, [(.001, .003), (.060 * k, .003), (.061 * k, .12 * k), (.03 * k, .13 * k), (.001, .128 * k)], (x, y, z), s.pbr("gravel_floor_02", .12, c, key="candy" + c, rough=.3, gain=1.6, bump=1.0), layer, 18); lathe(s, [(.055 * k, .18 * k), (.057 * k, .20 * k), (.02 * k, .21 * k), (.022 * k, .235 * k), (.001, .24 * k)], (x, y, z), s.plain("jlid", "#8d8a84", .3, .7), layer, 20)
    [jar(X0 + .55 + .24 * i, .28 + .10 * (i % 2), .66, cols[i % 6], 1.15, "display") for i in range(7)]; [lathe(s, [(.001, 0), (.06, 0), (.02, .02), (.02, .14), (.15, .16), (.155, .17), (.001, .165)], (x, .36, .66), ch, "display", 30) for x in (-.15, .32, .80)]; [lathe(s, [(.115, .165), (.12, .22), (.10, .27), (.001, .28)], (x, .36, .66), s.pbr("dirt_floor", .3, c, key="cake" + c, bump=.3), "display", 26) for x, c in ((-.15, "#6a3a24"), (.32, "#d8c49a"), (.80, "#a3553c"))]
    # inside (a layer of its own behind the shop front)
    n0 = len(s.layers["back"]); Y1 = 4.9; s.box(X0, .1, -.1, X1, Y1, 0.004, s.pbr("wood_floor_worn", 1.8, "#a08462", key="shopf", rough=.4)); wp = wallpaper(s, "stripe2", "#a8a07e", "#7d8a72", "#c4bb98", 1.0)
    for p, q in (((X1, Y1), (X0, Y1)), ((X0 + .12, Y1), (X0 + .12, .2)), ((X1 - .12, .3), (X1 - .12, Y1))):
        s.wall(p, q, 3.2, wp)
    s.box(X0, .1, 3.2, X1, Y1, 3.3, s.plain("tinceil", "#a39c88", .5)); [slab(s, (.03, Y1 - .3, .03), (x, Y1 / 2 + .1, 3.17), 0, s.plain("tinceil2", "#8d8674", .5)) for x in np.arange(X0 + .5, X1, .6)]; [slab(s, (X1 - X0, .03, .03), ((X0 + X1) / 2, y, 3.17), 0, s._mats["tinceil2"]) for y in np.arange(.6, Y1, .6)]
    cw = s.pbr("rough_wood", 1.0, "#6b4128", key="cntw", rough=.35); s.box(-.75, 2.55, 0, 2.78, 3.05, .92, cw, "counter", .01); s.box(-.82, 2.48, .92, 2.78, 3.12, .965, s.pbr("marble_01", 1.0, "#c9c0ae", key="cntt", rough=.2), "counter", .01); [s.box(-.68 + i * .70, 2.525, .12, -.12 + i * .70, 2.55, .80, s.pbr("rough_wood", 1.0, "#7d5032", key="cntp", rough=.35), "counter", .015) for i in range(5)]; s.put("CashRegister_01", 2.25, 2.80, .965, rz=180, h=.42, layer="counter"); [jar(-.55 + .22 * i, 2.70, .965, cols[(i + 2) % 6], 1.25, "counter") for i in range(4)]
    k = s.plain("goldl", "#a8803a", .35, .7); lathe(s, [(.001, 0), (.09, 0), (.09, .02), (.015, .04), (.012, .30), (.02, .31), (.001, .33)], (.98, 2.80, .965), k, "counter", 22); pipes(s, [(np.array([(.74, 2.80, 1.265), (.98, 2.80, 1.285), (1.22, 2.80, 1.265)]), np.full(3, .007))] + [(np.array([(x, 2.80, 1.265), (x + d, 2.80 + e, 1.065)]), np.full(2, .002)) for x in (.74, 1.22) for d, e in ((-.07, 0), (.07, 0), (0, .07), (0, -.07))], k, "counter", 6); [lathe(s, [(.001, 0), (.06, .005), (.085, .022), (.083, .024), (.055, .010), (.001, .006)], (x, 2.80, 1.045), k, "counter", 26) for x in (.74, 1.22)]
    sh = s.pbr("rough_wood", 1.0, "#5a3a24", key="shsh", rough=.4); s.box(-.6, 4.62, 0, 2.75, 4.88, .80, sh); [s.box(-.6, 4.64, z, 2.75, 4.88, z + .025, sh) for z in (.80, 1.22, 1.62, 2.02, 2.42)]; [s.box(x, 4.64, .8, x + .03, 4.88, 2.45, sh) for x in (-.6, .22, 1.05, 1.88, 2.72)]; [jar(-.45 + .205 * i + .03 * (i // 4), 4.74, z, cols[(i * 5 + j * 2 + i // 3) % 6], 1.05) for j, z in enumerate((1.245, 1.645, 2.045)) for i in range(15) if r.random() < .93]
    hung_lamp(s, .55, 2.35, 2.12, "shop", 80, "counter", 3.2, shade="#c9d2c0"); clock(s, -1.75, Y1 - .005, 2.0, .16, 0, h=4, mi=5); s.put("wooden_barrels_01", -2.05, 4.3, 0, h=.8); s.cloth(-2.35, 4.0, -1.75, 4.6, .82, s.pbr("terry_cloth", .4, "#a39a80", key="bcl"), drop=.12, wave=.05); s.put("wooden_stool_01", -1.55, 2.6, 0, h=.55, layer="counter")
    s.layers["inside"] = s.layers["back"][n0:]; del s.layers["back"][n0:]
    gas_lamp(s, -4.6, -2.05); gas_lamp(s, 6.0, -2.05); gas_lamp(s, 17.5, -2.05, 130); gas_lamp(s, -14, -2.05, 120); s.put("wooden_crate_01", 4.0, -.45, 0, rz=10, h=.5, layer="mid"); s.put("wooden_barrels_01", 4.7, -.5, 0, h=.9, layer="mid")
    s.world("kloofendal_overcast_puresky", .5, "sky"); s.lamp("moon", (0, 0, 0), 1.6, "#9dbcff", size=1.0, kind="SUN", to=(-.60, .62, -.62)); s.lamp("sun", (0, 0, 0), 3.0, "#ffcf9a", size=.9, kind="SUN", to=(.72, .55, -.42))
    s.lamp("fire", (-.8, 1.7, 1.0), 240, "#ff7a2a", size=.4); s.lamp("fire", (1.2, 3.6, 1.6), 200, "#ff7a2a", size=.5); s.lamp("fire", (-.4, -.9, 2.0), 170, "#ff7a2a", size=.8)
