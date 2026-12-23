"""Retouch finished plates: what a camera or a light must not show. Run after render3d.py plate; again is harmless (it always
starts from the render itself, kept as <file>_raw):

  data/plates3d/_bvenv/bin/python -I pipeline/plates3d/heal.py cove_gray/c4 cove_gray/g1 ...      (or: all)

hidden  Inside a rock or a hull that stands in the sea no light reaches the water, so the plate "back" is black there; the moving
        water of set3d.js drags that black out from behind the rock. Hidden pixels take the colour of the nearest visible ones
        (water from water, land from land). A hull also loses what is far under the water.
dark    Black holes in the water under an overhang become plain shaded water.
black   Black torn pieces of a scan (its open back, buried feet) and the small crumbs left of it are taken out of a layer.
shore   "hidden" leaves dark dashes on the far hills and the horizon: everything above the first rows of water is taken back from
        the render.
clone   A stone is covered with the sand beside it: (x, y, radius, from dx, from dy) in pixels of the plate.
sky     The sky becomes even: no single dark or bright bank of cloud (nothing that reads as a sign from the sky).
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as nd

D = Path(__file__).resolve().parent.parent.parent / "data" / "plates3d"
BARE = [("clone", 737, 1712, 74, 190, 24), ("clone", 934, 1460, 62, -170, 6), ("clone", 668, 1933, 46, -150, 0)]
RECIPE = {
    "cove/c1": [("hidden", "ship", "near"), ("shore",)],
    "cove/c4": [("hidden", "rock"), ("shore",), *BARE],
    "cove_gray/c4": [("hidden", "rock"), ("shore",), *BARE, ("sky", 1.0, .55)],
    "cove_gray/g1": [("hidden", "rock"), ("dark", 34, .62), ("sky", .9, .85)],
    "cove_gray/g2": [("hidden", "ship", "near", "rock"), ("shore",), ("sky", .9, .85)],
    "slope_gold/h2": [("black", "rock")],
    "cove_ask/b2": [("hidden", "ship", "near", "rock")],
    "cove_sail/b1": [("hidden", "rock")],
    "opensea/o1": [("hidden", "ship", "near", "plank")],
    "opensea/o2": [("hidden", "ship", "near", "plank")],
    "opensea_gold/o1": [("hidden", "ship", "near", "plank")],
}
far = lambda a: a[..., 0].astype(np.int32) * 256 + a[..., 1]       # noqa: E731   inverse depth
lum = lambda a: a[..., :3] @ np.array([.3, .59, .11])              # noqa: E731


class Shot:
    def __init__(self, name):
        self.d, self.im, stamp = D / name, {}, D / name / "healed.json"; self.stamp = stamp; self.t = stamp.stat().st_mtime if stamp.exists() else None

    def get(self, f):
        if f not in self.im:
            p, raw = self.d / f, self.d / (Path(f).stem + "_raw" + Path(f).suffix)
            if not p.exists():
                return None
            if not raw.exists() or (self.t and p.stat().st_mtime > self.t + 1):       # first time, or rendered again since
                raw.write_bytes(p.read_bytes())
            self.im[f] = np.asarray(Image.open(raw)).copy()
        return self.im[f]

    def depth(self, n):
        return np.asarray(Image.open(self.d / f"{n}_d.png"))

    def save(self):
        for f, a in self.im.items():
            Image.fromarray(a).save(self.d / f, **({"quality": 94} if f.endswith("jpg") else {}))
        self.stamp.write_text(json.dumps(sorted(self.im)))


def hidden(s, *names):
    im = s.get("back.png"); bd = s.depth("back"); there = im[..., 3] > 250; water = (bd[..., 2] > 100) & there; hid = np.zeros(water.shape, bool)
    for n in names:                                                # only where the thing stands in front (not its buried foot)
        if (s.d / f"{n}.png").exists():
            hid |= (np.asarray(Image.open(s.d / f"{n}.png"))[..., 3] > 6) & (far(s.depth(n)) > far(bd) * 0.995)
    hid = nd.binary_dilation(hid, iterations=3) & there; out = im.copy()
    for kind in (water, there & ~water):
        src, h = kind & ~hid, kind & hid
        if src.any() and h.any():
            i = nd.distance_transform_edt(~src, return_distances=False, return_indices=True); out[h] = im[tuple(i)][h]
    soft = np.stack([nd.uniform_filter(out[..., c].astype(np.float32), 9) for c in range(3)], -1); out[hid, :3] = soft[hid]; s.im["back.png"] = out
    for n in names:
        a = s.get(f"{n}.png") if n != "rock" else None
        if a is None:
            continue
        q = far(s.depth(n)).astype(np.float32); on = a[..., 3] > 6; under = on & water & (q < far(bd) * 0.995); seen = on & ~under; near = np.zeros_like(on)
        for k in range(1, 13):                                     # keep a strip under the waterline: the ship rises and falls a little
            near[k:] |= seen[:-k] & (np.abs(q[k:] / np.maximum(q[:-k], 1) - 1) < 0.03)
        a[under & ~near] = 0


def shore(s):
    im = s.get("back.png"); raw = np.asarray(Image.open(s.d / "back_raw.png").convert("RGBA")); water = (s.depth("back")[..., 2] > 100) & (raw[..., 3] > 250); h, w = water.shape; first = np.where(water.any(0), water.argmax(0), 0); edge = int(np.percentile(first[first > 0], 5))
    Y = np.mgrid[0:h, 0:w][0]; k = np.clip((edge + 14 - Y) / 6, 0, 1) * (nd.minimum_filter(np.where(raw[..., 3] > 250, lum(raw), 255), size=5) > 40); k = k[..., None]; im[:] = np.clip(im * (1 - k) + raw * k, 0, 255).astype(np.uint8); print("  far shore as rendered, above row", edge + 14)


def dark(s, limit, shade):
    im = s.im["back.png"]; y = lum(im); water = s.depth("back")[..., 2] > 100; hole = nd.binary_dilation(water & (y < limit), iterations=5) & water; src = water & ~hole
    i = nd.distance_transform_edt(~src, return_distances=False, return_indices=True); fill = im[tuple(i)].astype(np.float32); fill[..., :3] *= shade
    m = nd.gaussian_filter(hole.astype(np.float32), 3)[..., None] * water[..., None]; soft = np.stack([nd.uniform_filter(fill[..., c], 15) for c in range(4)], -1); s.im["back.png"] = (im * (1 - m) + soft * m).astype(np.uint8)


def black(s, n, crumb=3500):
    a = s.get(f"{n}.png"); a[nd.binary_dilation(nd.binary_opening((lum(a) < 9) & (a[..., 3] > 6), iterations=2), iterations=2) & (lum(a) < 30)] = 0
    lab, k = nd.label(a[..., 3] > 6); size = np.bincount(lab.ravel()); a[(size[lab] < crumb) & (lab > 0)] = 0


def clone(s, x, y, r, dx, dy):
    a = s.get("back.png"); yy, xx = np.mgrid[y - r:y + r, x - r:x + r]; m = np.clip((1 - np.hypot(xx - x, yy - y) / r) * 3.0, 0, 1)[..., None]
    a[y - r:y + r, x - r:x + r] = (a[y - r:y + r, x - r:x + r] * (1 - m) + a[y - r + dy:y + r + dy, x - r + dx:x + r + dx] * m).astype(np.uint8)


def sky(s, k, detail):
    a = s.get("sky.jpg").astype(np.float32); h, w = a.shape[:2]; y = lum(a); low = nd.gaussian_filter(y, w * .045, mode="nearest"); goal = nd.gaussian_filter(np.repeat(np.median(low, 1, keepdims=True), w, 1), (h * .20, 0), mode="nearest")
    fine = nd.gaussian_filter(y, w * .02, mode="nearest"); g = (goal / low) ** k * (low / np.maximum(fine, 1)) ** (.45 * k); a = a * g[..., None]
    calm = nd.gaussian_filter(a, (h * .05, w * .12, 0), mode="nearest"); s.im["sky.jpg"] = np.clip(calm + (a - calm) * detail, 0, 255).astype(np.uint8)


if __name__ == "__main__":
    for name in ([n for n in RECIPE if (D / n / "meta.json").exists()] if sys.argv[1:] == ["all"] else sys.argv[1:]):
        s = Shot(name)
        for step, *args in RECIPE[name]:
            globals()[step](s, *args)
        s.save(); print(name, "retouched:", ", ".join(s.im))
