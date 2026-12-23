"""Retouch of Part 5's finished village plates (tools: heal.py; it starts from the render itself, running it again is harmless).

  data/plates3d/_bvenv/bin/python -I pipeline/plates3d/heal_p5.py [set/shot ...]

soil   A tuft of grass right under the lens tears when the camera travels: it is taken out, and the ground under it is drawn again
       with the soil of another part of the ground, seen at the same distance (its grain), in the light of the place itself.
near   g2: the plants closest to the lens and the black seed heads (they look like objects) are taken out of the grass layer.
foot   The wall of d1 is rolled in the film. The stones of its base become a layer in front of it (front.png, added to meta.json) and
       the clay of the wall goes on behind them, so that no black gap opens under the lifted side.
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


def foot(s, name):
    a = s.get("back.png"); V = View(name); z = V.m["near"] / np.maximum(heal.far(s.depth("back")) / 65535, 1.5e-5); h, w = z.shape; col = np.arange(w); Y = np.arange(h)[:, None]
    rx = ((col + .5) / w * 2 - 1) * V.m["tan"][0]; ry = (1 - (np.arange(h) + .5) / h * 2) * V.m["tan"][1]; P = V.p + z[..., None] * (V.f + rx[None, :, None] * V.r + ry[:, None, None] * V.u); ppm = w / 2 / V.m["tan"][0]
    # 1. the stones of the base: from the upper edge of their lit faces down, in a layer of their own in front of the wall
    stone = nd.binary_opening((np.abs(P[..., 0]) < 3.2) & (np.abs(P[..., 1]) < 1.6) & (P[..., 2] > .10) & (P[..., 2] < .75) & (heal.lum(a) > 34), iterations=2); lab, n = nd.label(nd.binary_dilation(stone, iterations=5)); size = nd.sum(stone, lab, range(1, n + 1)); stone &= lab == 1 + int(np.argmax(size))
    has = np.flatnonzero(stone.sum(0) > 12); x0, x1 = has[0], has[-1]; first = stone.argmax(0)[has].astype(float); black = nd.binary_opening(heal.lum(a) < 15, iterations=2)
    for i, c in enumerate(has):      # a strip of the ledge behind a black gap is not the stone: its edge is under the gap
        g = np.flatnonzero(black[int(first[i]):int(first[i]) + 22, c]); first[i] += g[-1] + 2 if len(g) else 0
    top = np.interp(col, has, first); top = nd.grey_opening(nd.median_filter(top, 5), 15); top = nd.gaussian_filter1d(top, 1.2)
    side = np.clip(np.minimum(col - x0 + 4, x1 + 4 - col) / 8, 0, 1); body = np.clip(Y - top[None] + .5, 0, 1) * side; body[Y[:, 0] > top.max() + 330] = 0; body *= 1 - nd.gaussian_filter((black & (Y < top[None] + 34)).astype(np.float32), 1.0); under = np.exp(-np.clip(top[None] - Y, 0, None) / 9.0) * (Y < top[None]) * .62 * np.clip(np.minimum(col - x0 - 30, x1 - 28 - col) / 16, 0, 1)    # and the shade in the joint above them
    al = body + (1 - body) * under; front = np.zeros((h, w, 4), np.uint8); front[..., 3] = np.round(al * 255); front[..., :3] = np.clip((a[..., :3] * body[..., None] + np.array([30, 16, 10.]) * ((1 - body) * under)[..., None]) / np.maximum(al, 1e-3)[..., None], 0, 255)
    s.im["front.png"] = front; d = np.asarray(Image.open(heal.D / name / "back_d.png")).copy(); v = np.clip(heal.far(d).astype(np.float64) * 1.05, 0, 65535).astype(np.uint16); r0 = np.clip(top.astype(int) + 5, 0, h - 1); v = np.where(Y < r0[None], v[r0, col][None], v)
    d[..., 0] = v >> 8; d[..., 1] = v & 255     # a little nearer than they are: the sunken side of the wall stays behind them
    Image.fromarray(d).save(heal.D / name / "front_d.png"); m = json.load(open(heal.D / name / "meta.json"))
    if "front" not in m["layers"]:
        m["layers"].append("front"); (heal.D / name / "meta.json").write_text(json.dumps(m))
    # 2. the clay of the wall goes on behind them (mirrored), as deep as the leaning side is lifted: no gap opens when it is rolled
    q = s.get("wall.png"); D = s.get("wall_d.png"); lit = nd.uniform_filter1d(((heal.lum(q) > 24) & (q[..., 3] > 200)).astype(np.float32), 9, axis=0) > .8; cols = np.flatnonzero(lit.sum(0) > .9 * lit.sum(0).max()); low = np.array([np.flatnonzero(lit[:, c])[-1] for c in cols], float); n = 0
    fit = np.polyfit(cols, low, 1)
    for _ in range(4):
        r = low - np.polyval(fit, cols); ok = np.abs(r - np.median(r)) < 7; fit = np.polyfit(cols[ok], low[ok], 1)
    old = q.copy(); deep = D[(np.polyval(fit, cols) - 12).astype(int), cols]
    for c in np.flatnonzero((old[..., 3] > 6).any(0)):
        e = int(np.polyval(fit, c)) - 6; X = P[min(int(top[c]) + 4, h - 1), c, 0]; end = int(top[c] + (.16 + .15 * max(0, -X)) * ppm / 10.6); b = np.arange(e, max(end, e + 1)); up = 2 * e - 1 - b; q[e:, c] = 0
        q[b, c, :3] = (old[up, c, :3] * np.clip(1 - (b - e) / 130, .55, 1)[:, None]).astype(np.uint8); q[b, c, 3] = old[up, c, 3]; D[b, c] = deep[np.abs(cols - c).argmin()]; n += len(b)
    print(f"  foot: stones from x {x0} to {x1}, top {top[has].min():.0f}..{top[has].max():.0f}; {n} pixels of clay behind them")


RECIPE = {
    "village_gold/g2": [(near, 4.4), (soil, [(0, 1640), (520, 1690), (900, 1690), (1688, 1840)], "village_gold/g2", 1.35, 0.9)],
    "village_gold/l1": [(soil, [(0, 1690), (330, 1500), (560, 1470), (900, 1440), (1060, 1400), (1492, 1360)], "village_gold/g3", 0.55, 0.40)],
    "village_dusk/d1": [(foot,)],
}
if __name__ == "__main__":
    for name in sys.argv[1:] or RECIPE:
        print(name); s = heal.Shot(name)
        for f, *args in RECIPE[name]:
            f(s, name, *args)
        s.save(); print("  retouched:", ", ".join(s.im))
