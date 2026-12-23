"""Retouch of Part 5's finished village plates (tools: heal.py; it starts from the render itself, running it again is harmless).

  data/plates3d/_bvenv/bin/python -I pipeline/plates3d/heal_p5.py [set/shot ...]

soil   A tuft of grass right under the lens tears when the camera travels: it is taken out, and the ground under it is drawn again
       with the soil of another part of the ground, seen at the same distance (its grain), in the light of the place itself.
near   g2: the plants closest to the lens and the black seed heads (they look like objects) are taken out of the grass layer.
crack  Under the leaning wall the top of its footing is black in the plate (no light reaches it): it becomes dark mud, so that the
       gap under the lifted side reads as a crack in shade, not as a hole.
"""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import heal  # noqa: E402
import numpy as np  # noqa: E402
from PIL import Image  # noqa: E402
from scipy import ndimage as nd  # noqa: E402


class View:
    """The camera of a plate: rays, the ground under every pixel, and the way back."""
    def __init__(self, name):
        m = self.m = json.load(open(heal.D / name / "meta.json")); self.f, self.r, self.u, self.p = (np.array(m[k], float) for k in "frup"); self.w, self.h = m["w"], m["h"]; g = m["ground"]
        self.g = np.array(g["z"], float).reshape(g["n"], g["n"]); self.g0 = (g["x0"], g["y0"]); fl = np.array([self.f[0], self.f[1]]); self.a = fl / np.linalg.norm(fl); self.b = np.array([self.a[1], -self.a[0]])

    def ground(self, x, y):
        return nd.map_coordinates(self.g, [x - self.g0[0], y - self.g0[1]], order=1, mode="nearest")

    def floor(self, X, Y):
        """Pixels -> world x, y of the ground they show, and the distance along the camera's axis."""
        m = self.m; dx = ((X + .5) / self.w * 2 - 1) * m["tan"][0]; dy = (1 - (Y + .5) / self.h * 2) * m["tan"][1]; d = self.f + dx[..., None] * self.r + dy[..., None] * self.u; g = np.zeros(X.shape)
        for _ in range(6):
            z = (g - self.p[2]) / np.minimum(d[..., 2], -1e-3); g = self.ground(self.p[0] + z * d[..., 0], self.p[1] + z * d[..., 1])
        return self.p[0] + z * d[..., 0], self.p[1] + z * d[..., 1], z

    def pixel(self, x, y):
        q = np.stack([x, y, self.ground(x, y)], -1) - self.p; z = q @ self.f; return ((q @ self.r) / z / self.m["tan"][0] + 1) / 2 * self.w - .5, (1 - (q @ self.u) / z / self.m["tan"][1]) / 2 * self.h - .5


def blur(a, m, s):
    """Smooth colour of the pixels in m, carried on into the others."""
    k = nd.gaussian_filter(m.astype(np.float32), s); q = np.stack([nd.gaussian_filter(a[..., c] * m, s) / np.maximum(k, 1e-3) for c in range(3)], -1); far = k < .06
    i = nd.distance_transform_edt(far, return_distances=False, return_indices=True); q = q[tuple(i)]; return np.stack([nd.gaussian_filter(q[..., c], s * .5) for c in range(3)], -1)


def soil(s, name, outline, src, ahead, right, feather=34, tone=1.0):
    """outline: [(x, y), ...] the upper edge of the part of the plate that is drawn again, down to its lower edge. The grain comes from
    the ground `ahead` / `right` metres further on, as the camera of `src` sees it."""
    a = s.get("back.png"); dep = s.get("back_d.png"); V, S = View(name), View(src); im = np.asarray(Image.open(heal.D / src / "back.png")).astype(np.float32) if src != name else a.astype(np.float32); h, w = a.shape[:2]
    edge = np.interp(np.arange(w), *zip(*outline)); y0 = int(edge.min()) - 2; Y, X = np.mgrid[y0:h, 0:w]; m = np.clip((Y - edge[None]) / feather, 0, 1); m = m * m * (3 - 2 * m)
    x, y, z = V.floor(X.astype(float), Y.astype(float)); q = np.stack([x - V.p[0], y - V.p[1]], -1); A, B = q @ V.a + ahead, q @ V.b + right; px, py = S.pixel(S.p[0] + A * S.a[0] + B * S.b[0], S.p[1] + A * S.a[1] + B * S.b[1])
    inside = (px > 1) & (px < S.w - 2) & (py > 1) & (py < S.h - 2); print(f"  soil: {100 * inside[m > 0].mean():.1f} % of the grain lies in the source")
    low = np.stack([nd.gaussian_filter(im[..., c], 26) for c in range(3)], -1); grain = np.stack([nd.map_coordinates(im[..., c] / np.maximum(low[..., c], 4), [py, px], order=1, mode="mirror") for c in range(3)], -1)
    b = a.astype(np.float32); keep = np.ones((h, w), bool); keep[y0:] = m <= 0; keep &= b[..., 3] > 250; top = y0 - 420; light = blur(b[top:, :, :3], keep[top:], 70)[y0 - top:] * tone      # the light of the place, carried on
    out = np.clip(light * np.clip(grain, .35, 1.7), 0, 255); a[y0:, :, :3] = (b[y0:, :, :3] * (1 - m[..., None]) + out * m[..., None]).astype(np.uint8)
    inv = np.clip(V.m["near"] / np.maximum(z, V.m["near"]) * 65535, 0, 65535).astype(np.uint16); on = m > 0; dep[y0:][on, 0] = (inv >> 8)[on]; dep[y0:][on, 1] = (inv & 255)[on]


def near(s, name, dist):
    a = s.get("front.png"); m = View(name).m; z = m["near"] / np.maximum(heal.far(s.depth("front")) / 65535, 1.5e-5); on = a[..., 3] > 3; close = on & (z < dist)
    b = nd.binary_opening(on & (heal.lum(a) < 13) & (a[..., 3] > 200), iterations=2) & (nd.uniform_filter(on.astype(np.float32), 61) < .30); pods = nd.binary_dilation(b, iterations=6); a[close | pods] = 0
    print(f"  near: {close.sum()} pixels of plants at the lens, {pods.sum()} of seed heads")


def crack(s, name):
    a = s.get("back.png"); V = View(name); inv = heal.far(s.depth("back")) / 65535; z = V.m["near"] / np.maximum(inv, 1.5e-5); h, w = z.shape
    X = ((np.arange(w) + .5) / w * 2 - 1) * V.m["tan"][0]; Y = (1 - (np.arange(h) + .5) / h * 2) * V.m["tan"][1]; P = V.p + z[..., None] * (V.f + X[None, :, None] * V.r + Y[:, None, None] * V.u)
    box = (np.abs(P[..., 0]) < 3.2) & (np.abs(P[..., 1]) < 1.6) & (P[..., 2] > .12) & (P[..., 2] < 1.2); hole = nd.binary_dilation(box & (heal.lum(a) < 16), iterations=2) & (a[..., 3] > 250); src = box & ~nd.binary_dilation(hole, iterations=2) & (heal.lum(a) > 40)
    i = nd.distance_transform_edt(~src, return_distances=False, return_indices=True); mud = a[tuple(i)][..., :3].astype(np.float32); mud = np.stack([nd.gaussian_filter(mud[..., c], 7) for c in range(3)], -1) * np.array([.40, .33, .30])
    g = np.random.default_rng(5).normal(size=(h, w)); g = nd.gaussian_filter(g, (2.5, 6)); mud *= (1 + .22 * np.clip(g / g.std(), -2, 2))[..., None]; k = nd.gaussian_filter(hole.astype(np.float32), 1.2)[..., None]
    a[..., :3] = np.clip(a[..., :3] * (1 - k) + mud * k, 0, 255).astype(np.uint8); print("  crack:", int(hole.sum()), "pixels")
    q = s.get("wall.png"); y = heal.lum(q); lit = (y > 24) & (q[..., 3] > 200)  # the foot of the wall itself: black in the plate where the stones hide it; the clay goes on, mirrored, in shade
    for c in np.flatnonzero((q[..., 3] > 6).any(0)):
        r = np.flatnonzero(nd.uniform_filter1d(lit[:, c].astype(np.float32), 9) > .8)
        if len(r):
            e = r[-1] - 3; b = np.arange(e, h)[q[e:, c, 3] > 6]; up = np.maximum(2 * e - b, r[0]); q[b, c, :3] = (q[up, c, :3] * np.clip(.62 - (b - e) / 260, .34, .62)[:, None]).astype(np.uint8)


RECIPE = {
    "village_gold/g2": [(near, 4.4), (soil, [(0, 1640), (520, 1690), (900, 1690), (1688, 1840)], "village_gold/g2", 1.35, 0.9)],
    "village_gold/l1": [(soil, [(0, 1690), (330, 1500), (560, 1470), (900, 1440), (1060, 1400), (1492, 1360)], "village_gold/g3", 0.55, 0.40)],
    "village_dusk/d1": [(crack,)],
}
if __name__ == "__main__":
    for name in sys.argv[1:] or RECIPE:
        print(name); s = heal.Shot(name)
        for f, *args in RECIPE[name]:
            f(s, name, *args)
        s.save(); print("  retouched:", ", ".join(s.im))
