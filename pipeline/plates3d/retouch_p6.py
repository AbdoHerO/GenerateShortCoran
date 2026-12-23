"""Retouch the finished plates of Part 6 (run after render3d.py plate; again is harmless: it starts from the render, kept as *_raw):

  data/plates3d/_bvenv/bin/python -I pipeline/plates3d/retouch_p6.py

split    harbour3d/h2: the layer "gear" holds the net AND the pier seen through its holes. A layer is one sheet for set3d.js, so the
         two tear each other when the camera moves. It becomes two layers, "pier" and "net"; the pier is filled in behind the cords.
tree     home3d/h, home_morn/h: the crown of the tree gets one depth, so that the twigs do not tear.
pods     home3d/h, home_morn/h, coast_end/z2: black seed heads of the grass scan look like objects: taken out.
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


def split():
    d = D / "harbour3d" / "h2"; m = json.load(open(d / "meta.json")); a, dep = raw(d / "gear.png"), raw(d / "gear_d.png"); P, z = world(m, dep); on = a[..., 3] > 3
    core = on & (P[..., 1] < 0.90); near = nd.binary_dilation(core, iterations=2)
    pier = a.copy(); i = nearest(~near); pier[near] = a[i][near]; zp = z[nearest(on & ~near & (P[..., 1] > 0.95) & (a[..., 3] > 250))]
    s = near & (pier[..., 3] > 0) | near; w = nd.gaussian_filter(pier[..., 3].astype(np.float32), 1.8); c = np.stack([nd.gaussian_filter(pier[..., k] * (pier[..., 3] / 255.0), 1.8) for k in range(3)], -1) / np.maximum(w / 255, 1e-3)[..., None]
    pier[s, :3] = np.clip(c, 0, 255)[s]; pier[s, 3] = np.clip((w - 90) * 3, 0, 255)[s]                      # no ragged edges where it was filled in
    net = a.copy(); net[~near] = 0; ring = near & ~core; j = nearest(core & (a[..., 3] > 120)); col = a[j]; net[ring, :3] = col[ring, :3]; net[ring, 3] = np.minimum(net[ring, 3], 90); zn = z[nearest(core & (a[..., 3] > 200))]
    for n, im, zz in (("pier", pier, zp), ("net", net, zn)):
        Image.fromarray(im).save(d / f"{n}.png"); Image.fromarray(put_depth(zz, m)).save(d / f"{n}_d.png")
    m["layers"] = [k for k in m["layers"] if k not in ("gear", "pier", "net")] + ["pier", "net"]; json.dump(m, open(d / "meta.json", "w")); print("harbour3d/h2: pier + net", m["layers"])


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
        Image.fromarray(a).save(d / "front.png"); Image.fromarray(put_depth(z, m)).save(d / "front_d.png"); print(name, f"crown {crown.mean():.3f} pods {gone.sum()} px")


def beach():
    """coast_end/z2: the black seed heads that stand up like spikes round the place of the light."""
    d = D / "coast_end" / "z2"; m = json.load(open(d / "meta.json")); a, dep = raw(d / "front.png"), raw(d / "front_d.png"); _, z = world(m, dep); on = a[..., 3] > 3; lum = a[..., :3] @ np.array([.3, .59, .11])
    b = on & (lum < 26) & (a[..., 3] > 150); b = nd.binary_opening(b, iterations=1) & (nd.uniform_filter(on.astype(np.float32), 45) < 0.42); gone = nd.binary_dilation(b, iterations=4) & (lum < 60); a[gone] = 0
    lab, k = nd.label(a[..., 3] > 3, np.ones((3, 3))); size = np.bincount(lab.ravel()); a[(size[lab] < 60) & (lab > 0)] = 0                 # crumbs left in the air
    Image.fromarray(a).save(d / "front.png"); Image.fromarray(put_depth(z[nearest(a[..., 3] > 250)], m)).save(d / "front_d.png"); print("coast_end/z2 pods", gone.sum(), "px")


if __name__ == "__main__":
    split(); home(); beach()
