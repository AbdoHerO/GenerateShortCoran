"""Retouch of Part 3's finished plates (tools: heal.py; it starts from the render itself, running it again is harmless).

  data/plates3d/_bvenv/bin/python -I pipeline/plates3d/heal_p3.py [set/shot ...]

froth   The foam along the hull is one hard white strip in the render: beside a moving ship it reads as torn paper. It becomes clear
        water with a faint milky edge; the scene draws the living foam over it.
hidden  (heal.py) the black water behind the hull takes the colour of the water beside it.
ropes   A thin rope that hangs in front of the sail lies at another depth: when the camera travels, the mesh between them tears into
        zigzags. Where there is sail all around the rope, the rope is laid on the sail.
seams   The gaps between the deck planks lie deeper than the planks: the mesh tears there into ragged cracks. Thin gaps get the depth of the wood.
level   Planks that stand a few millimetres higher than their neighbours tear at their ends: small steps are smoothed out of the deck.
flat    A ship that sails past is moved many metres away from where it was rendered; its ropes, mast and sail lie at different depths and
        would tear. The whole ship is laid on one upright plane along its near side (y = side, world metres).
shore   froth and hidden leave dark dashes on the far hills and the horizon: everything above the first rows of water is taken back from the render.
grass   One long dark blade stands alone right under a light, and buried tips are black: both are taken out of the tufts.
"""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import heal  # noqa: E402
import numpy as np  # noqa: E402
from PIL import Image  # noqa: E402
from scipy import ndimage as nd  # noqa: E402


def froth(s, reach, limit=138, keep=.16):
    im = s.get("back.png"); bd = s.depth("back"); water = (bd[..., 2] > 100) & (im[..., 3] > 250); hull = np.zeros(water.shape, bool)
    for n in ("ship", "near", "plank"):
        if (s.d / f"{n}.png").exists():
            hull |= (s.get(f"{n}.png")[..., 3] > 6) & (heal.far(s.depth(n)) > heal.far(bd) * .995)
    close = nd.distance_transform_edt(~hull) < reach; y = heal.lum(im); white = nd.binary_dilation(water & close & (y > limit), iterations=5) & water & close; src = water & ~white & ~hull & (y > 24)
    i = nd.distance_transform_edt(~src, return_distances=False, return_indices=True); fill = im[tuple(i)].astype(np.float32); fill = np.stack([nd.gaussian_filter(fill[..., c], (3, 14)) for c in range(4)], -1)
    m = nd.gaussian_filter(white.astype(np.float32), 2.5)[..., None]; k = nd.gaussian_filter(white.astype(np.float32), 9)[..., None] * keep; b = im * (1 - m) + (fill * (1 - k) + im * k) * m; im[water] = np.clip(b, 0, 255).astype(np.uint8)[water]
    print("  foam softened:", int(white.sum()), "pixels")


def ropes(s, width):
    a = s.get("ship.png"); dep = s.get("ship_d.png"); q = heal.far(dep); on = a[..., 3] > 6; full = nd.binary_erosion(on, np.ones((3, 3)), iterations=width // 2 + 3)
    flat = nd.grey_dilation(nd.grey_erosion(q, size=(width, width)), size=(width, width)); thin = full & (q > flat * 1.004); thin = nd.binary_dilation(thin, iterations=2) & full
    dep[..., 0][thin] = (flat[thin] >> 8).astype(dep.dtype); dep[..., 1][thin] = (flat[thin] & 255).astype(dep.dtype); print("  ropes laid on the sail:", int(thin.sum()), "pixels")


def seams(s, width, name="ship"):
    a = s.get(f"{name}.png"); dep = s.get(f"{name}_d.png"); q = heal.far(dep); full = nd.binary_erosion(a[..., 3] > 250, np.ones((3, 3)), iterations=2)
    up = nd.grey_erosion(nd.grey_dilation(q, size=(width, width)), size=(width, width)); thin = full & (up > q); dep[..., 0][thin] = (up[thin] >> 8).astype(dep.dtype); dep[..., 1][thin] = (up[thin] & 255).astype(dep.dtype)
    print("  seams levelled:", int((thin & (up > q * 1.01)).sum()), "pixels")


def level(s, width, limit=.022, name="ship"):
    a = s.get(f"{name}.png"); dep = s.get(f"{name}_d.png"); q = heal.far(dep).astype(np.float32); h, w = q.shape; full = nd.binary_erosion(a[..., 3] > 250, np.ones((3, 3)), iterations=2)
    small = nd.median_filter(q[::4, ::4], size=width // 4 | 1); mid = nd.gaussian_filter(nd.zoom(small, (h / small.shape[0], w / small.shape[1]), order=1), 5); d = np.abs(q - mid) / np.maximum(mid, 1)
    k = np.clip((limit - d) / (limit * .6), 0, 1) * full; k = nd.minimum_filter(k, size=3); out = np.clip(q + (mid - q) * k, 0, 65535).astype(np.uint16); dep[..., 0][full] = (out >> 8)[full].astype(dep.dtype); dep[..., 1][full] = (out & 255)[full].astype(dep.dtype)
    print("  steps smoothed:", int((k > .5).sum()), "pixels")


def flat(s, side, *names):
    m = json.loads((s.d / "meta.json").read_text()); f, r, u, p = (np.array(m[k], float) for k in "frup")
    for i, n in enumerate(names):
        a, dep = s.get(f"{n}.png"), s.get(f"{n}_d.png"); h, w = dep.shape[:2]; Y, X = np.mgrid[0:h, 0:w]; dx, dy = ((X + .5) / w * 2 - 1) * m["tan"][0], (1 - (Y + .5) / h * 2) * m["tan"][1]
        z = (side - .03 * i - p[1]) / (f[1] + dx * r[1] + dy * u[1]); inv = np.clip(m["near"] / np.maximum(z, m["near"]) * 65535, 0, 65535).astype(np.uint16); on = a[..., 3] > 0
        dep[..., 0], dep[..., 1] = (inv >> 8).astype(dep.dtype), (inv & 255).astype(dep.dtype); print(f"  {n} laid on one plane: {z[on].min():.1f}-{z[on].max():.1f} m away")


def grass(s, x0, y0, x1, y1):
    a = s.get("front.png"); a[y0:y1, x0:x1] = 0; ink = (heal.lum(a) < 13) & (a[..., 3] > 6); lab, k = nd.label(ink); size = np.bincount(lab.ravel()); a[nd.binary_dilation((size[lab] > 60) & ink, iterations=2) & (heal.lum(a) < 34)] = 0


RECIPE = {
    "hold3d/i1": [("seams", 31, "back")],
    "seadeck/k1": [("seams", 25)],
    "seadeck/k2": [("seams", 25), ("level", 60)],
    "cove_ask/b2": [("hidden", "ship", "near", "rock"), ("shore",), ("ropes", 21)],
    "cove_sail/b1": [("hidden", "rock"), ("shore",), ("flat", 15.95, "ship", "near"), ("grass", 750, 1130, 815, 1240)],
    "opensea/o1": [("froth", 60), ("hidden", "ship", "near", "plank"), ("shore",), ("flat", -1.3, "ship", "near", "plank")],
    "opensea/o2": [("froth", 190), ("hidden", "ship", "near", "plank")],
    "opensea_gold/o1": [("froth", 60), ("hidden", "ship", "near", "plank"), ("shore",), ("flat", -1.3, "ship", "near", "plank")],
}
if __name__ == "__main__":
    for name in sys.argv[1:] or RECIPE:
        s = heal.Shot(name)
        for step, *args in RECIPE[name]:
            globals().get(step, getattr(heal, step, None))(s, *args)
        s.save(); print(name, "retouched:", ", ".join(s.im))
