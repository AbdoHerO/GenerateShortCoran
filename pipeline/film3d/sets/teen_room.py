"""A teenager's room in the late nineties, warm afternoon light: an old computer, books, a ball, the school bag, the door (film: the dark web confession)."""
from kit import *

EXPOSURE, FLOOR = 3.2, 0.0
SHOTS = {
    "desk": ((-1.35, -.65, 1.32), (.45, 1.5, .92), 40, 1.25),
    "crt": ((.02, .42, 1.22), (.12, 1.9, 1.0), 30, 1.25),
    "face": ((-.62, 1.88, 1.22), (.22, .95, 1.10), 42, 1.25),          # the one at the desk, lit by the screen
    "door": ((1.35, 1.2, 1.35), (-.9, -2.2, .95), 46, 1.25),
}
PROBES = [(x, y) for x in (-1.3, -.3, .7, 1.5) for y in (-1.7, -.6, .5, 1.2)]


def build(s):
    s.room(-2.1, -2.3, 2.1, 2.2, 2.6, wall="painted_plaster_wall", floor="herringbone_parquet", wall_tint="#a9b7a6", floor_tint="#c9a37a", holes={"e": [(1.0, 2.5, .95, 2.15)], "s": [(2.55, 3.45, 0, 2.05)]})
    window(s, -.3, 1.2, .95, 2.15, 2.1, axis="y", bars=1, glass=True); curtain(s, -.62, -.12, .3, 2.35, 2.0, s.pbr("rough_linen", .8, "#c98a4a"), axis="y", seed=2, folds=5); curtain(s, 1.02, 1.5, .3, 2.35, 2.0, s.pbr("rough_linen", .8, "#c98a4a"), axis="y", seed=4, folds=5)
    doorway(s, -.9, -2.36, .9, 2.05)
    wood = s.pbr("rough_wood", 1.3, "#c79b6b", key="deskw"); slab(s, (1.5, .68, .035), (.15, 1.82, .725), 0, wood, "desk", .006); [slab(s, (.035, .62, .725), (.15 + x, 1.82, 0), 0, wood, "desk", .004) for x in (-.72, .72)]; slab(s, (1.44, .02, .5), (.15, 2.12, .2), 0, wood, "desk")
    crt(s, "crt", .12, 1.72, .76, 0, "crt"); keyboard(s, .10, 1.58, .76, 0, "#cfc7b0"); slab(s, (.42, .40, .10), (.62, 1.86, .76), 4, s.plain("pc", "#b9b09a", .55), "desk", .008)
    r = np.random.default_rng(3)
    for i in range(9):
        slab(s, (.09, .094, .0035), (-.30 + r.uniform(-.09, .09), 1.66 + r.uniform(-.08, .08), .76 + i * .0036), r.uniform(-60, 60), s.plain(f"fl{i % 4}", ("#1c1d22", "#9c2f28", "#274a86", "#c9c2b0")[i % 4], .45), "desk", .001, "floppy")
    shelf(s, -1.9, .7, w=.95, h=1.8, rz=90, col="#8a6240", seed=5, fill=.7); s.put("football", -1.6, -.4, 0, rz=30, h=.21); s.put("boombox", -1.88, -.55, 0, rz=80)
    s.box(.95, -2.15, .22, 1.95, -.2, .5, s.pbr("cotton_jersey", .8, "#e0d8c8"), bevel=.05); s.cloth(.95, -2.15, 2.0, -.75, .53, s.pbr("cotton_jersey", .7, "#9a3b2c", key="bl2"), drop=.26, wave=.07, seed=5); s.pillow(1.45, -.42, .5, .6, .38, mat=s.pbr("cotton_jersey", .8, "#d9d2c2", key="pw"))
    s.cloth(-1.1, -.9, .6, .6, .014, s.pbr("quatrefoil_jacquard_fabric", .9, "#b5623f", key="rug"), drop=0, wave=.004, thick=.008)
    s.world("#a9c0dc", 1.5, "sky", seen=.5); s.lamp("sun", (0, 0, 0), 7, "#ffc68a", size=1.2, kind="SUN", to=(-.78, .60, -.26)); s.lamp("hall", (-.9, -3.3, 1.9), 60, "#ffd2a0", size=.2, kind="SPOT", to=(-.9, -1.5, .5), angle=95); s.box(-2.2, -4.2, -.1, .6, -2.42, 0, s.pbr("herringbone_parquet", 2.0, "#c9a37a", key="hf")); s.box(-2.2, -4.3, 0, .6, -4.2, 2.6, s.plain("hw", "#b9ac96", .8))
