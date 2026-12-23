"""The desert the two cross on their long way (18:60 «أو أمضي حقبا»): a field of dunes, morning. No person, no figure.
Variants (another hour, the same lens): dunes_eve.py, dunes_night.py, dunes_dawn.py. Toolkit: lib3d.py; sand: coast.py.
"""
import math

import coast
import coast_more
from coast_more import ridge
from lib3d import fbm, mesh_grid, np

SHOTS = {
    "du1": ((-6.0, -20.0, 10.5), (3.0, 20.0, 1.5), 56, (1.30, 1.18)),      # wide: a long crest runs away through the field
    "du2": ((4.0, -13.0, 5.6), (-1.0, 14.0, 3.3), 54, (1.24, 1.18)),       # low, looking up to a crest against the sky
}
MARKS = {"du1": [(22, 0), (24, -1.4)], "du2": [(13, 0.8), (13.4, -0.8)]}
HILLS = True


def ground(x, y):
    q = y + 6 * (fbm(x * 0.03 + 8, y * 0.03, 2) - 0.5)
    v = x * 0.034 + 0.011 * q + 1.15 * (fbm(q * 0.030 + 20, x * 0.012 + 5, 3) - 0.5)
    amp = 3.2 + 6.4 * fbm(x * 0.018 + 60, y * 0.018 + 8, 2) + np.clip((np.hypot(x, y) - 45) / 90, 0, 1) * 7
    v2 = x * 0.09 + y * 0.05 + 1.4 * fbm(x * 0.05 + 2, y * 0.05, 2)
    return amp * ridge(v) + 0.85 * ridge(v2) * fbm(x * 0.05 + 30, y * 0.05, 2) + 0.5 * fbm(x * 0.12, y * 0.12 + 40, 2)


def build(s, sky=None, hill=((0.62, 0.50, 0.46, 1), 0.55), **light):
    sand = coast.sand_mat()
    for x0, x1, nx, y0, y1, ny, dz in ((-60, 60, 760, -40, 80, 760, 0), (-420, 420, 620, 79, 520, 380, -0.03), (-420, -59, 260, -40, 80, 200, -0.03), (59, 420, 260, -40, 80, 200, -0.03)):
        X, Y = np.meshgrid(np.linspace(x0, x1, nx), np.linspace(y0, y1, ny), indexing="ij"); Z = ground(X, Y) + dz
        g = mesh_grid("ground", X, Y, Z, {"wet": 0 * X}); g.data.materials.append(sand); s.add(g, "back")
    hm = coast.hill_mat()
    e = next(n for n in hm.node_tree.nodes if n.type == "EMISSION"); e.inputs[0].default_value, e.inputs[1].default_value = hill
    a = np.linspace(-1.5, 1.5, 420); r = np.linspace(0, 1, 26); AA, RR = np.meshgrid(a, r, indexing="ij"); k = np.clip((1.48 - np.abs(AA)) / 0.5, 0, 1)
    H = 150 * (0.2 + 1.1 * fbm(AA * 5.5 + 7, AA * 0 + 2.2, 5)) * k * np.sin(np.pi * RR) * (0.86 + 0.28 * fbm(AA * 60, RR * 5, 3)) - 2; R = 1900 * (1 + 0.16 * RR)
    h = mesh_grid("hill", np.sin(AA) * R, np.cos(AA) * R, H); h.data.materials.append(hm); s.add(h, "back")
    s.light(**{**dict(turn=205, sun=8.0, sun_col=(1.0, 0.76, 0.50), sun_dir=(0.80, 0.34, -0.40), fill=0.40), **light})
    if sky:
        coast_more.sky_colours(s, sky)
