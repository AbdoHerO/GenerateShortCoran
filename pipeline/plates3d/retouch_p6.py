"""Retouch the finished plates of the harbour and the house of Part 6 (run after render3d.py plate; again is harmless: it starts from the render,
kept as *_raw. When a plate is rendered again, take its *_raw files away first):

  data/plates3d/_bvenv/bin/python -I pipeline/plates3d/retouch_p6.py

tree     home3d/h, home_morn/h: the crown of the tree gets one depth, so that the leaves and twigs do not tear.
water    harbour3d h1 h2 h3: inside the hull no light reaches the water, so the plate is black there, and the moving water drags the
         black out as a line along the waterline: it takes the colour of the nearest visible water.
pods     home3d/h, home_morn/h: black seed heads of the grass scan look like objects: taken out.
"""
import json
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as nd

D = Path(__file__).resolve().parent.parent.parent / "data" / "plates3d"


def raw(p):
    r = p.with_name(p.stem + "_raw" + p.suffix)
    if not r.exists():
        r.write_bytes(p.read_bytes())
    return np.asarray(Image.open(r)).copy()


def world(m, dep):
    """World position of every pixel and its distance along the camera's axis."""
    h, w = dep.shape[:2]; inv = (dep[..., 0].astype(np.float64) * 256 + dep[..., 1]) / 65535; z = m["near"] / np.maximum(inv, 1.5e-5)
    X = ((np.arange(w) + .5) / w * 2 - 1) * m["tan"][0]; Y = (1 - (np.arange(h) + .5) / h * 2) * m["tan"][1]; f, r, u, p = (np.array(m[k]) for k in "frup")
    return p + z[..., None] * (f + X[None, :, None] * r + Y[:, None, None] * u), z


def put_depth(z, m, sea=None):
    q = np.clip(m["near"] / np.maximum(z, m["near"]) * 65535, 0, 65535).astype(np.uint16); return np.stack([q >> 8, q & 255, np.zeros_like(q) if sea is None else sea], -1).astype(np.uint8)


def nearest(ok):
    return tuple(nd.distance_transform_edt(~ok, return_distances=False, return_indices=True))


def home():
    tree = (-2.55, -0.45); mask = None
    for name in ("home_morn", "home3d"):
        d = D / name / "h"; m = json.load(open(d / "meta.json")); a, dep = raw(d / "front.png"), raw(d / "front_d.png"); P, z = world(m, dep); on = a[..., 3] > 3
        crown = on & (np.abs(P[..., 0] - tree[0]) < 2.6) & (np.abs(P[..., 1] - tree[1]) < 2.6) & (P[..., 2] > 0.55); crown &= nd.binary_dilation(nd.binary_opening(nd.uniform_filter(crown.astype(np.float32), 41) > 0.10, iterations=3), iterations=25)
        zt = float(np.dot(np.array([*tree, 1.6]) - m["p"], m["f"])); z = np.where(crown, zt, z)
        if mask is None:                                            # black pieces in the sunlit picture
            lum = a[..., :3] @ np.array([.3, .59, .11]); b = on & ~crown & (lum < 15) & (a[..., 3] > 200); b = nd.binary_opening(b, iterations=2) & (nd.uniform_filter(on.astype(np.float32), 71) < 0.33); mask = nd.binary_dilation(b, iterations=6)      # not the dark heart of a tuft
            mask[2412:2690, 1430:1570] = True; mask[2446:2690, 1570:] = True                          # a bent dry blade beside them, close to the lens
        gone = mask & ~crown; a[gone] = 0; z = z[nearest((a[..., 3] > 250))]
        Image.fromarray(a).save(d / "front.png"); Image.fromarray(put_depth(z, m)).save(d / "front_d.png")
        b = raw(d / "back.png").astype(np.float32); y, x = np.mgrid[2420:2710, 1100:2072]; u = np.clip((1 - np.hypot((x - 1640) / 520, (y - 2562) / 130)) * 4, 0, 1)[..., None]      # the shadow of the plant that was taken out: ground from below
        b[2420:2710, 1100:2072] = b[2420:2710, 1100:2072] * (1 - u) + b[2660:2950, 1100:2072] * u; Image.fromarray(b.astype(np.uint8)).save(d / "back.png")
        print(name, f"crown {crown.mean():.3f} pods {gone.sum()} px")


def water():
    for shot in ("h1", "h2", "h3"):
        d = D / "harbour3d" / shot; m = json.load(open(d / "meta.json")); a = raw(d / "back.png"); dep = np.asarray(Image.open(d / "back_d.png")); ship = np.asarray(Image.open(d / "ship.png"))[..., 3] > 6; P, z = world(m, dep); _, zs = world(m, np.asarray(Image.open(d / "ship_d.png")))
        on = a[..., 3] > 250; sea = on & (dep[..., 2] > 100); hid = nd.binary_dilation(ship & (zs < z * 1.005), iterations=4) & on & (sea | (P[..., 2] < -0.003)); src = sea & ~nd.binary_dilation(hid, iterations=3)
        a[hid] = a[nearest(src)][hid]; soft = np.stack([nd.uniform_filter(a[..., c].astype(np.float32), 11) for c in range(3)], -1); a[hid, :3] = soft[hid]
        if shot != "h3":                                         # the far ships sail on: their mirror image must not stay behind in the plate
            col = nd.binary_dilation((np.asarray(Image.open(d / "fleet.png"))[..., 3] > 6).any(0), iterations=14); w = (sea & ~hid & ~col[None]).astype(np.float32); k = nd.gaussian_filter1d(w, 130, axis=1) + 1e-4; even = np.stack([nd.gaussian_filter1d(a[..., c] * w, 130, axis=1) / k for c in range(3)], -1); u = (np.clip((z - 60) / 60, 0, 1) * sea)[..., None]; a[..., :3] = (a[..., :3] * (1 - u) + even * u).astype(np.uint8)
        Image.fromarray(a).save(d / "back.png"); print("harbour3d", shot, "water behind the hull", hid.sum(), "px")


if __name__ == "__main__":
    water(); home()
