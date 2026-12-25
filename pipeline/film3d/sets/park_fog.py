"""A large park at night in the fog: a path, tall trees, a bench under one lamp (film k02: Golden Gate Park; usable for other lonely places)."""
import math

from kit import *

EXPOSURE, FLOOR = 4.2, 0.0
SHOTS = {"wide": ((-2.2, -7.5, 1.45), (.6, 5, 1.7), 46, 1.25), "bench": ((-1.7, -.9, 1.25), (1.15, 2.1, .85), 40, 1.25)}
PROBES = [(x, y) for x in (-1.2, .2, 1.4) for y in (-5, -2, 0, 2, 6)]
ground = lambda x, y: (.12 * np.sin(x * .55 + 1) * np.sin(y * .4) + .05) * np.clip((np.abs(x) - 1.3) / 2.2, 0, 1) + .35 * np.clip((np.abs(x) - 3) / 6, 0, 1) ** 1.3 - .03 * (np.abs(x) < 1.3)   # noqa: E731


def lamppost(s, x, y, power, h=3.15, r=.17):
    """A park lamp: an iron post and a white globe that shines."""
    iron = s.plain("iron", "#1d2322", .5, .8); s.box(x - .035, y - .035, 0, x + .035, y + .035, h - r, iron, bevel=.02); s.box(x - .11, y - .11, 0, x + .11, y + .11, .34, iron, bevel=.03); s.box(x - .08, y - .08, h - r - .05, x + .08, y + .08, h - r + .01, iron, bevel=.02)
    n, m = 24, 14; v = [(x + r * math.sin(math.pi * j / m) * math.cos(2 * math.pi * i / n), y + r * math.sin(math.pi * j / m) * math.sin(2 * math.pi * i / n), h + r * math.cos(math.pi * j / m)) for j in range(m + 1) for i in range(n)]
    o = s.mesh("globe", v, [(j * n + i, (j + 1) * n + i, (j + 1) * n + (i + 1) % n, j * n + (i + 1) % n) for j in range(m) for i in range(n)], None, smooth=True); s.glow(o, "lamp", "#ffcf96", 9.0)
    for q in (o if isinstance(o, (list, tuple)) else [o]):
        q.visible_shadow = False
    s.lamp("lamp", (x, y, h), power, "#ffc07a", size=.12)


def build(s):
    field(s, ground, -26, 26, -14, 44, s.pbr("forrest_ground_01", 3.0, "#8b9078"), .4); field(s, lambda x, y: 0 * x + .012, -1.25, 1.25, -14, 44, s.pbr("gravel_floor_02", 1.6, "#9a968c", key="path"), .4, name="path")
    r = np.random.default_rng(7); pts = [(sx * r.uniform(3.2, 15), y) for y in np.arange(-7, 40, 1.5) for sx in (-1, 1)]; g = lambda x, y: float(ground(np.float64(x), np.float64(y)))   # noqa: E731
    [s.put(("tree_small_02", "island_tree_02", "jacaranda_tree")[r.integers(3)] if False else "island_tree_02", x, y, g(x, y) - .1, rz=r.uniform(0, 360), h=r.uniform(6.5, 10)) for x, y in pts[:34]]; scatter(s, "shrub_02", [(sx * r.uniform(2.0, 5), y) for y in np.arange(-5, 24, 1.7) for sx in (-1, 1)], (.5, .9), gz=g, seed=3)
    s.put("painted_wooden_bench", 1.35, 2.3, 0, rz=-68, h=.86); lamppost(s, 1.05, 3.55, 230); lamppost(s, -1.75, 13, 230); lamppost(s, 1.75, 24, 230)
    s.lamp("moon", (-14, 30, 26), 26000, "#8fb0f5", size=2.0, kind="SPOT", to=(0, 3, 0), angle=44); s.world("#16243c", 1.0, "moon", seen=1.0)
