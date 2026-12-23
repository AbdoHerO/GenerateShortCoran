"""The ship under sail on the open sea (Parts 3): outside views, the waterline at the hole, the deck. The ship stays at
(0, 0) with its bow to +x (starboard, the side of the hole, faces -y); the scene lets the water run past it.
Layers: back (sea, far hills), ship, near (the starboard side and its rail), plank (the one plank that comes out).
Bright morning; opensea_gold.py: golden afternoon. No person, no figure.
"""
import numpy as np

import lib3d
import ship3d
from coast import hill_mat, sea_mat
from cove import haze, lacy
from lib3d import fbm, mesh_grid

lib3d.SAMPLES = 16                             # enough after the denoiser; a third less time
SEA = True
GRID = (-40, -40)
SHIP = (0.0, 0.0, 0.0)
SHOTS = {
    "o1": ((10.2, -23.6, 3.2), (0.3, 0.0, 1.30), 54, (1.24, 1.14)),            # the ship under full sail, from ahead of the beam
    "o2": ((3.1, -5.6, 1.45), (1.77, -1.7, 0.02), 46, (1.30, 1.16)),         # the waterline and the plank
    "k1": ((5.6, 0.9, 2.85), (-2.2, -0.30, 1.40), 58, (1.26, 1.16)),         # the deck from the bow: mast, hatch, stern
    "k2": ((0.45, 2.05, 2.74), (4.8, -1.30, 1.42), 56, (1.36, 1.16)),         # across the fore deck to the starboard rail and the sea
}
MARKS = {"o1": [(24.2, 1.6), (24.0, 0.1)], "k1": [(6.0, -.9), (6.0, .9)], "k2": [(4.9, -.9), (4.6, .62)]}


def ground(x, y):
    return ship3d.deck_z(x) + 0 * np.asarray(y)


def wake(X, Y):
    """Foam: along the hull, the bow wave, the trail behind the stern (0..1)."""
    d = ship3d.outside(X, Y, *SHIP); n = fbm(X * 1.1, Y * 1.1, 4); a = np.exp(-(np.maximum(d, 0) / .20) ** 1.2) * .9
    q = 5.6 - X; bow = np.exp(-((np.abs(Y) - .15 - .36 * np.clip(q, 0, 40) ** .92) / (.16 + .05 * np.clip(q, 0, 40))) ** 2) * (q > -.4) * np.exp(-np.clip(q, 0, 90) / 10)
    b = -X - 5.6; tr = (b > -.4) * np.exp(-np.clip(b, 0, 300) / 16) * np.exp(-(np.abs(Y) / (1.0 + .10 * np.clip(b, 0, 300))) ** 4)
    return np.clip(np.maximum(np.maximum(a, 1.1 * bow * (n > .38)), tr * (n > .42) * 1.05), 0, 1)


def build(s, shots=None, dull=1.0, air=None, sail="full", brace=58, **light):
    u = np.linspace(-1, 1, 900); q = np.sign(u) * (46 * np.abs(u) + 6000 * np.abs(u) ** 10); X, Y = np.meshgrid(q, q, indexing="ij"); sw = fbm(X * .05, Y * .05 + 3, 3)
    w = mesh_grid("sea", X, Y, np.zeros_like(X), {"side": .10 * sw, "depth": np.clip(.62 + .5 * sw, 0, 1), "foam": wake(X, Y)}); w.data.materials.append(lacy(sea_mat(), 4.0, dull)); s.add(w, "back")
    hm = hill_mat()
    if air:
        haze(hm, *air)
    for k, (dist, hgt) in enumerate(((2300, 95), (3200, 190))):              # the coast far away, all around
        a = np.linspace(-np.pi, np.pi, 900); r = np.linspace(0, 1, 22); AA, RR = np.meshgrid(a, r, indexing="ij"); R = dist * (1 + .16 * RR); c = np.abs(AA) / np.pi
        top = hgt * (.25 + 1.1 * fbm(np.sin(AA) * 6 + 31 * k + 40, np.cos(AA) * 6 + 2.2 * k + 40, 5)) * (.35 + .65 * np.sin(AA * 1.5 + 1) ** 2)
        h = mesh_grid(f"hill{k}", np.sin(AA) * R, np.cos(AA) * R, top * np.sin(np.pi * np.clip(RR, 0, 1)) * (.86 + .28 * fbm(AA * 60 + 200, RR * 5 + k, 3)) - 2); h.data.materials.append(hm); s.add(h, "back")
    ship3d.ship(s, *SHIP, sail=sail, plank="layer", layer="ship", near="near", brace=brace)
    s.light(**{**dict(hdr="kloofendal_48d_partly_cloudy_puresky", turn=121, sun=8.0, sun_col=(1.0, .84, .64), sun_dir=(.30, .74, -.52), fill=.5, exposure=.4), **light})
