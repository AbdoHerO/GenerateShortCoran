"""The deck of an emigrant steamer in the fog of the Atlantic about 1880: boards, a white rail, a lifeboat, a mast with its ropes, a deckhouse with a lit round window and a lantern, grey swell outside. Grey day, blue night (film k06).
Light groups: sky, moon, sun, lamp (lantern on the deckhouse), inside (round windows)."""
from kit_k06 import *

EXPOSURE, FLOOR, CENTRE, RADIUS = 1.6, 0.0, (0.0, 0.0, 1.5), 13.0
SHOTS = {
    "rail": ((-1.62, -1.75, 1.58), (2.45, 2.9, 1.32), 40, 1.22),
    "deck": ((1.0, -8.2, 1.65), (.25, 6.0, 1.9), 42, 1.22),
}
PROBES = [(x, y) for x in (-1.5, .6, 2.1) for y in (-6, -3, -.5, 2, 5)]


def build(s):
    d = s.pbr("wood_planks", 1.1, "#a59478", key="deckw", rough=.35, bump=.5); plank_floor(s, -3.4, -14, 3.2, 14, 0, d, axis="y", w=.13, t=.04, seed=6); wh = s.plain("shipwhite", "#b9b8b0", .45); ir = s.plain("shipiron", "#23262a", .5, .5); w = s.pbr("rough_wood", 1.0, "#6b4a30", key="shipw", rough=.4)
    water(s, -60, -50, 60, 70, -4.6, .36, 3.4, "#1d2f37", .10); s.box(-900, 70, -8, 900, 900, -5.0, s.plain("water2", "#20343c", .2)); s.box(60, -300, -8, 900, 70, -5.0, s._mats["water2"]); s.box(3.2, -14, -4.8, 3.3, 14, .05, ir)
    # bulwark and rail on the right side (+x) and round the stern (north)
    for a, b in (((3.1, -14), (3.1, 13.8)), ((3.1, 13.8), (-3.3, 13.8))):
        a, b = np.array(a, float), np.array(b, float); L = np.hypot(*(b - a)); e = (b - a) / L; n = int(L / 1.15); pipes(s, [(np.array([(*(a + e * L * i / n), 0), (*(a + e * L * i / n), 1.06)]), np.full(2, .024)) for i in range(n + 1)] + [(np.array([(*a, z), (*b, z)]), np.full(2, .012)) for z in (.32, .56, .80)], wh, "rail", 10, "stanchion"); slab(s, (L, .11, .045), (*((a + b) / 2), 1.05), math.degrees(math.atan2(e[1], e[0])), w, "rail", .015, "handrail"); slab(s, (L, .05, .16), (*((a + b) / 2), 0), math.degrees(math.atan2(e[1], e[0])), wh, "rail", .005)
    # the deckhouse on the left with round windows and a door
    s.box(-6.0, -6.4, 0, -2.2, 6.6, 2.35, wh, "house", .03); s.box(-6.2, -6.8, 2.35, -1.85, 7.0, 2.45, w, "house", .02); s.box(-2.21, -6.4, .0, -2.18, 6.6, .18, w, "house"); s.box(-2.22, -6.4, 1.02, -2.17, 6.6, 1.09, w, "house", .006)
    for y in (-4.7, -3.1, 2.0, 3.6, 5.2):
        o = lathe(s, [(.17, .012), (.001, .012)], (0, 0, 0), None, "house", 28); s.glow(o, "inside", "#ffc27a", 2.6); q = lathe(s, [(.17, 0), (.17, .022), (.185, .03), (.215, .03), (.225, .02), (.225, 0)], (0, 0, 0), s.plain("portbrass", "#8a6a36", .3, .9), "house", 32)
        for k in (o, q):
            k.location = (-2.19, y, 1.58); k.rotation_euler = (0, rad(90), 0)
    panel_door(s, -2.17, -1.35, .12, .84, 1.95, 90, "#5a3a26", "house"); [slab(s, (.06, .10, 2.05), (-2.18, y, .10), 0, w, "house", .006) for y in (-1.41, -.45)]; slab(s, (.07, 1.06, .10), (-2.18, -.93, 2.12), 0, w, "house", .006); s.put("lifebuoy", -2.12, .55, 1.62, rz=90, h=.62, layer="house")
    L = s.put("wooden_lantern_01", -1.92, .02, 1.94, h=.32, layer="house"); [setattr(q, "visible_shadow", False) for q in L]; o = lathe(s, [(.001, 0), (.022, .02), (.02, .06), (.001, .10)], (-1.92, .02, 2.02), None, "house", 12); s.glow(o, "lamp", "#ffcf92", 30); s.lamp("lamp", (-1.86, .02, 2.08), 55, "#ffb469", size=.07); pipes(s, [(np.array([(-2.2, .02, 2.30), (-1.92, .02, 2.32), (-1.92, .02, 2.24)]), np.full(3, .010))], ir, "house", 8)
    # mast, shrouds, boom, a lifeboat under its cloth, ventilators, ropes, hatch
    lathe(s, [(.23, 0), (.24, .5), (.20, 6), (.15, 15)], (.35, 3.4, 0), w, "mast", 24, name="mast"); [lathe(s, [(.27, z), (.27, z + .10)], (.35, 3.4, 0), ir, "mast", 24) for z in (.55, 2.4, 5.2)]; rp = s.plain("ropetar", "#2a241d", .9); top = np.array([.35, 3.4, 13.5]); F = [np.array([3.06, y, 1.05]) for y in (1.4, 2.3, 3.2, 4.1, 5.0)]; W = [(np.array([f, top]), np.array([.020, .014])) for f in F]
    for z in np.arange(1.45, 9, .40):                               # ratlines
        t = [(z - f[2]) / (top[2] - f[2]) for f in F]; W.append((np.array([f + (top - f) * k for f, k in zip(F, t)]), np.full(5, .008)))
    W += [(np.array([(.35, 3.4, 14.5), (.2, -14, 8)]), np.full(2, .016)), (np.array([(.35, 3.4, 14.5), (.3, 13.6, 1.2)]), np.full(2, .016))]; pipes(s, W, rp, "mast", 6, "shroud"); pipes(s, [(np.array([(.35, 3.2, 2.75), (.25, -4.4, 3.35)]), np.array([.11, .08])), (np.array([(.35, 3.4, 9), (-3.4, 3.4, 9.2)]), np.array([.08, .05])), (np.array([(.35, 3.4, 9), (4.1, 3.4, 8.8)]), np.array([.08, .05]))], w, "mast", 12, "boom"); [pipes(s, [(np.stack([.35 + .27 * np.cos(a), 3.12 + 0 * a - .02, .95 + .22 * np.sin(a) - .1 * k], -1), np.full(17, .016))], s.plain("rope", "#8d7d5e", .9), "mast", 6, "coil") for k in range(2) for a in [np.linspace(0, 6.283, 17)]]
    boat(s, 1.95, 8.6, .75, 90, 5.4, 1.65, .85, ("#b9b8b0", "#b9b8b0", "#6b4a30"), "mid", seed=5); [slab(s, (1.5, .12, .75), (1.95, y, 0), 0, w, "mid", .02) for y in (7.2, 10.0)]; s.cloth(1.15, 6.2, 2.75, 11.0, 1.62, s.pbr("hessian_230", .9, "#a59c86", key="tarp"), "mid", drop=.22, wave=.05, seed=6)
    for x, y, rz in ((-1.35, 8.2, 30), (1.9, -9.5, -20)):
        a = np.linspace(0, np.pi / 2, 9); lathe(s, [(.17, 0), (.15, .08), (.14, 1.1)], (x, y, 0), wh, "mid", 24); pipes(s, [(np.stack([x + .22 * (1 - np.cos(a)) * math.cos(rad(rz)), y + .22 * (1 - np.cos(a)) * math.sin(rad(rz)), 1.1 + .34 * np.sin(a)], -1), np.linspace(.14, .24, 9))], wh, "mid", 24, "vent")
    suitcase(s, -1.55, 1.7, 0, 74, .7, .46, .22, "#5a4030", "mid", seed=2); s.put("wooden_crate_02", -1.5, 2.6, 0, rz=14, h=.42, layer="mid"); s.put("treasure_chest", -1.5, 3.6, 0, rz=94, h=.5, layer="mid"); s.cloth(-1.8, 2.36, -1.2, 2.84, .44, s.pbr("terry_cloth", .5, "#6a4a42", key="bundle"), "mid", drop=.10, wave=.05, seed=8)
    s.world("kloofendal_overcast_puresky", .60, "sky"); s.lamp("moon", (0, 0, 0), 1.8, "#9dbcff", size=1.0, kind="SUN", to=(-.62, -.45, -.60)); s.lamp("sun", (0, 0, 0), 2.4, "#ffe2c4", size=1.2, kind="SUN", to=(-.70, -.40, -.42))
