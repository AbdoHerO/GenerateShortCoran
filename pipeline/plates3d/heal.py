"""Clean the seams of finished plates (no render): python heal.py <set> <shot>[:<layer>=<metres>] ...
 1. The ground under a building is black, and so is the part of a wall below the ground: where the camera moves, a thin black step or block shows at
    the foot. The hidden black gets the colour of what is visible round it.
 2. Behind the crest of a hill the hidden far ground gets the colour of the building in front of it, and the gaps in the grass on the crest get
    the depth of the grass: no steps along the crest.
 3. The clouds lie on the calm sea as wide upright bands that look like rays: they are evened out along the rows, the ripples stay. A sea that is
    seen only through an opening (a gate) stays as it was.
 4. <layer>=<metres>: near and far buildings of one layer become two layers (the near one: <layer>_n), so that the corner of the near house stays clean
    when the camera moves past it.
 5. Only what another layer really hides (by the depth) is painted: a dark thing in the open, such as the shadow under a lamp or a plant before a wall, is
    a rendered thing and stays, and a wall behind a small plant keeps its stones.
The first call keeps the rendered picture beside the plate as <layer>_raw.png; a later call starts from it again."""
import json
import shutil
import sys
from pathlib import Path

import numpy as np
import scipy.ndimage as nd
from PIL import Image

O = Path(__file__).resolve().parents[2] / "data/plates3d"


def depth(d, n):
    a = np.asarray(Image.open(d / f"{n}_d.png").convert("RGB")).astype(np.int64)
    return a[..., 0] * 256 + a[..., 1], a[..., 2] / 255.0


def fill(rgb, ok, bad):
    """The colours of the pixels `ok` spread into `bad`: wide first, the nearest ones last."""
    out, w = np.zeros_like(rgb), np.zeros(ok.shape); m = ok.astype(float)
    for s in (2, 6, 18, 60, 200):
        g = nd.gaussian_filter(m, s); c = np.stack([nd.gaussian_filter(rgb[..., i] * m, s) for i in range(3)], -1); k = np.clip(g / 0.02, 0, 1) * (1 - w)
        out += c / np.maximum(g, 1e-6)[..., None] * k[..., None]; w += k
    return np.where((bad & (w > 0.5))[..., None], out / np.maximum(w, 1e-6)[..., None], rgb)


def split(d, meta, layer, metres):
    a = np.asarray(Image.open(d / f"{layer}.png").convert("RGBA")).astype(float); e = np.asarray(Image.open(d / f"{layer}_d.png").convert("RGB")); z, _ = depth(d, layer)
    al = a[..., 3] > 127; N = al & (z > meta["near"] / metres * 65535); F = al & ~N; Image.fromarray(e).save(d / f"{layer}_d_raw.png")
    _, i = nd.distance_transform_edt(~N, return_indices=True); i = tuple(i); soft = nd.gaussian_filter(N.astype(float), 0.8) * 255
    Image.fromarray(np.dstack([a[..., :3][i], np.where(N | ~al, np.minimum(soft, 255), soft)]).round().astype(np.uint8), "RGBA").save(d / f"{layer}_n.png"); Image.fromarray(e[i]).save(d / f"{layer}_n_d.png")
    far, j = nd.distance_transform_edt(N, return_indices=True); j = tuple(j); alpha = np.where(N, np.where((far < 60) & F[j], 255, 0), np.where(nd.binary_dilation(F, iterations=3), a[..., 3], 0)); rgb = fill(a[..., :3], F, N)
    _, k = nd.distance_transform_edt(~F, return_indices=True)
    Image.fromarray(np.dstack([np.clip(rgb, 0, 255), alpha]).round().astype(np.uint8), "RGBA").save(d / f"{layer}.png"); Image.fromarray(e[tuple(k)]).save(d / f"{layer}_d.png")
    meta["layers"].append(f"{layer}_n"); (d / "meta.json").write_text(json.dumps(meta)); print("split", layer, f"near {N.mean() * 100:.1f} %", f"far {F.mean() * 100:.1f} %", flush=True)


def heal(name, shot):
    shot, _, cut = shot.partition(":")
    d = O / name / shot; meta = json.loads((d / "meta.json").read_text()); L = meta["layers"] = [n for n in meta["layers"] if not n.endswith("_n")]
    for n in L:
        if (d / f"{n}_d_raw.png").exists():
            (d / f"{n}_d_raw.png").replace(d / f"{n}_d.png")
    Z = {n: depth(d, n) for n in L}; ground = Z["back"][0]; k = max(9, meta["w"] // 24); low = nd.grey_opening(ground, (k, k))    # low: the ground without the small plants and stones that stand on it
    for n in L:
        p = d / f"{n}.png"; raw = d / f"{n}_raw.png"
        if not raw.exists():
            shutil.copy2(p, raw)
        a = np.asarray(Image.open(raw).convert("RGBA")).astype(float); rgb, al = a[..., :3], a[..., 3] > 127; lum = rgb.max(-1); z = Z[n][0]; seen = al & (z >= ground); dark = min(30.0, 0.5 * float(np.percentile(lum[seen & (lum > 6)], 20))) if (seen & (lum > 6)).any() else 30.0    # below this it is hidden black, not a wall in the shade
        if n == "back":
            cover = np.zeros(al.shape, bool); hid = cover.copy()    # hid: another layer really stands before it; what is dark in the open (the shadow under a lamp, a plant) is a rendered thing and stays
            for q in L[1:]:
                b = np.asarray(Image.open(d / f"{q}.png").convert("RGBA"))[..., 3]; cover |= b > 127; hid |= (b > 0) & (Z[q][0] >= z)
            bad = al & (lum < dark) & hid; bad = nd.binary_dilation(bad, iterations=3) & al & hid; ok = al & ~bad & ~(cover & (lum < dark)) & (Z[n][1] < 0.5)
        else:
            behind = al & (z < ground); under = al & (z < low); bad = under | (al & nd.binary_dilation(behind, iterations=2) & (lum < dark)); ok = al & ~bad & (lum > dark); gone = under & ~nd.binary_dilation(ok, iterations=4); a[..., 3][gone | (nd.binary_dilation(gone, iterations=3) & ~al)] = 0
        new = fill(rgb, ok, bad) if bad.any() and ok.any() else rgb
        if n == "back":
            step = al & (z < 0.8 * nd.maximum_filter(z, 13)) & nd.binary_dilation((nd.maximum_filter(z, 3) > 1.25 * z) & (z > meta["near"] / 400 * 65535) & (Z[n][1] < 0.5), iterations=7) & (Z[n][1] < 0.5); best = z.copy(); e = np.asarray(Image.open(d / "back_d.png").convert("RGB")); Image.fromarray(e).save(d / "back_d_raw.png")
            q = np.where(step, nd.grey_closing(z, 17), z); Image.fromarray(np.dstack([q >> 8, q & 255, e[..., 2]]).astype(np.uint8)).save(d / "back_d.png")    # the gaps between the blades of grass on a crest go with the grass
            for q in L[1:]:
                b = np.asarray(Image.open(d / f"{q}.png").convert("RGBA")).astype(float); on = step & (b[..., 3] > 200) & (Z[q][0] > best); new[on] = b[on][:, :3]; best[on] = Z[q][0][on]
        sea = Z[n][1] > 0.5; open_ = sea & ~cover if n == "back" else sea                              # seen through a gate it is too narrow for bands: it stays as it was
        if n == "back" and sea.mean() > 0.01 and open_.any(0).mean() > 0.5:
            m = nd.binary_erosion(sea & ~bad, iterations=2).astype(float); g = nd.gaussian_filter(m, (5, 26)) + 1e-6; row = m.sum(1) + 1e-6; soft = nd.gaussian_filter1d(row, 9)
            for i in range(3):
                low = nd.gaussian_filter(new[..., i] * m, (5, 26)) / g; mean = nd.gaussian_filter1d((new[..., i] * m).sum(1), 9) / soft
                new[..., i] = np.where(m > 0, new[..., i] * np.clip(mean[:, None] / np.maximum(low, 1), 0.6, 1.6), new[..., i])
        a = np.dstack([np.clip(new, 0, 255), a[..., 3]]).round().astype(np.uint8); Image.fromarray(a, "RGBA").save(p); print(name, shot, n, f"hidden {bad.mean() * 100:.1f} %", f"dark {dark:.0f}", f"sea {sea.mean() * 100:.0f} %", flush=True)
    (d / "meta.json").write_text(json.dumps(meta))
    if cut:
        split(d, meta, cut.split("=")[0], float(cut.split("=")[1]))


if __name__ == "__main__":
    for k in sys.argv[2:]:
        heal(sys.argv[1], k)
