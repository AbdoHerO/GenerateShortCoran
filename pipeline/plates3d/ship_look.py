"""Quick looks of the ship alone on open water (ship3d.py): outside, aground, deck, stern, the missing plank."""
import numpy as np

import coast
import ship3d
from lib3d import fbm, mesh_grid

W = lambda *p: ship3d.world(*p)      # noqa: E731
SHOTS = {
    "side": ((1.0, -21.0, 3.2), (0.2, 0.0, 5.0), 52, (1.2, 1.1)),
    "bow": ((13.0, -11.0, 2.6), (0.5, 0.0, 4.2), 52, (1.2, 1.1)),
    "hole": ((3.4, -7.0, 1.1), (1.6, -1.5, 0.9), 40, (1.2, 1.1)),
    "deck": ((0.9, 1.6, 2.95), (4.6, -1.0, 1.5), 60, (1.2, 1.1)),
    "deck2": ((-4.6, 0.7, 3.0), (3.0, -0.3, 1.7), 60, (1.2, 1.1)),
    "stern": ((-13.0, -9.0, 3.4), (-1.0, 0.0, 3.6), 52, (1.2, 1.1)),
}
ground = lambda x, y: ship3d.deck_z(x)      # noqa: E731


def sea(n=420, hull=None):
    u = np.linspace(-1, 1, n); q = np.sign(u) * (40 * np.abs(u) + 5000 * np.abs(u) ** 9); X, Y = np.meshgrid(q, q, indexing="ij")
    d = ship3d.outside(X, Y, *(hull or (0, 0, 0))); f = np.exp(-(np.maximum(d, 0) / .22) ** 1.2) * (fbm(X * 1.7, Y * 1.7) > .42)
    w = mesh_grid("sea", X, Y, np.zeros_like(X), {"side": 0 * X, "depth": np.ones_like(X), "foam": f * .8}); w.data.materials.append(coast.sea_mat())
    return w


def build(s, sail="full", plank="out"):
    ship3d.ship(s, 0, 0, 0, sail=sail, plank=plank); s.add(sea(), "back"); s.light()
