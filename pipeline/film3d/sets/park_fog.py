"""A large park at night in the fog: a path, tall trees, a bench under one lamp (film k02: Golden Gate Park; usable for other lonely places)."""
from kit import *

EXPOSURE, FLOOR = 4.2, 0.0
SHOTS = {"wide": ((-2.2, -7.5, 1.45), (.6, 5, 1.7), 46, 1.25), "bench": ((-1.7, -.9, 1.25), (1.15, 2.1, .85), 40, 1.25)}
PROBES = [(x, y) for x in (-1.2, .2, 1.4) for y in (-5, -2, 0, 2, 6)]
ground = lambda x, y: .12 * np.sin(x * .55 + 1) * np.sin(y * .4) + .35 * np.clip((np.abs(x) - 3) / 6, 0, 1) ** 1.3 - .02 * (np.abs(x) < 1.6)   # noqa: E731


def build(s):
    field(s, ground, -26, 26, -14, 44, s.pbr("forrest_ground_01", 3.0, "#8b9078"), .4); field(s, lambda x, y: 0 * x + .012, -1.25, 1.25, -14, 44, s.pbr("gravel_floor_02", 1.6, "#9a968c", key="path"), .4, name="path")
    r = np.random.default_rng(7); pts = [(sx * r.uniform(3.2, 15), y) for y in np.arange(-7, 40, 1.5) for sx in (-1, 1)]; g = lambda x, y: float(ground(np.float64(x), np.float64(y)))   # noqa: E731
    [s.put(("tree_small_02", "island_tree_02", "jacaranda_tree")[r.integers(3)] if False else "island_tree_02", x, y, g(x, y) - .1, rz=r.uniform(0, 360), h=r.uniform(6.5, 10)) for x, y in pts[:34]]; scatter(s, "shrub_02", [(sx * r.uniform(2.0, 5), y) for y in np.arange(-5, 24, 1.7) for sx in (-1, 1)], (.5, .9), gz=g, seed=3)
    s.put("painted_wooden_bench", 1.35, 2.3, 0, rz=-68, h=.86); s.put("street_lamp_02", 1.75, 4.1, 0, h=3.6); s.lamp("lamp", (1.75, 4.05, 3.3), 260, "#ffc07a", size=.1); s.put("street_lamp_02", -1.8, 17, 0, h=3.6); s.lamp("lamp", (-1.8, 17, 3.3), 260, "#ffc07a", size=.1)
    s.lamp("moon", (-14, 30, 26), 26000, "#8fb0f5", size=2.0, kind="SPOT", to=(0, 3, 0), angle=44); s.world("#16243c", 1.0, "moon", seen=1.0)
