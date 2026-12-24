"""The wooden ceiling of the hall (ib_hall.py) for a camera that moves, after heal.py (no render): python heal_hall.py <set>/<shot> ...
The joists stand 10 cm before the boards: where the camera travels, the mesh of the plate broke at every joist and its edge became a stair. So
 1. the ceiling is one flat plane at the under side of the joists (the picture stays, only its depth is smooth); it meets the walls without a step;
 2. the two long beams under it become a layer of their own (<layer>_n) with a soft edge; behind them the wall and the ceiling go on.
 3. seen from outside through the open door (ib_hall_out/d1), the wall with the door (<layer>_n) and what lies in the hall behind it become two layers:
    the side of the door was drawn out into the room where the camera goes forward. Behind the wall the room goes on for a hand's breadth.
    The joints of the top row of stones are closed: the sky was a blue spot in them.
A second time: python heal_hall.py --again <set>/<shot> ... (it starts from the rendered pictures and runs heal.py first; heal.py alone would take the opened
wall for the whole one and leave the black ground under it)."""
import json
import shutil
import sys
from pathlib import Path

import numpy as np
import scipy.ndimage as nd
from PIL import Image

sys.path.insert(0, str(Path(__file__).resolve().parent))
from heal import O, fill, heal  # noqa: E402

W, D, H = 9.6, 12.4, 4.2                                                            # the room of ib_hall.py
STEP = (10.35, 0.22)                                                               # the low step along the back wall: its edge, its height
CEIL, BEAM, BX = H + 0.005, (H - 0.25, 0.15), (-2.75, 2.75)                          # under side of the joists; under side and half width of a beam; where they are


def doorway(place, cut=0.10, wide=170, half=60):
    d = O / place; meta = json.loads((d / "meta.json").read_text()); L = meta["layers"]
    if "hall_n" in L:
        raise SystemExit(f"{place}: done already: --again")
    a = np.asarray(Image.open(d / "hall.png").convert("RGBA")).astype(float); e = np.asarray(Image.open(d / "hall_d.png").convert("RGB")).astype(np.int64); h, w = a.shape[:2]
    z = meta["near"] * 65535 / np.maximum(e[..., 0] * 256 + e[..., 1], 1); P, F, R, U = (np.array(meta[k]) for k in "pfru"); tx, ty = meta["tan"]
    ray = F + (np.arange(w) / w * 2 - 1)[None, :, None] * tx * R + (1 - np.arange(h) / h * 2)[:, None, None] * ty * U; y = P[1] + z * ray[..., 1]; al = a[..., 3] > 127
    far = nd.binary_opening(al & (y > cut), iterations=2); lab, k = nd.label(far); far = lab == 1 + int(np.argmax(nd.sum(far, lab, range(1, k + 1)))); near = al & ~far & (y <= cut); shutil.copy2(d / "hall_d.png", d / "hall_d_raw.png")    # the room: the one great opening
    joint = nd.binary_opening(nd.binary_closing(al, np.ones((1, 19))) & ~al, np.ones((12, 1))); joint &= np.roll(joint, 6, 0); joint = nd.binary_dilation(joint, np.ones((1, 5))) & (a[..., 3] < 250); joint[np.flatnonzero(far.any(1))[0]:] = False; near |= joint; al |= joint; a[joint] = (34, 27, 20, 255)    # between two stones of the top row the sky was a blue spot
    _, i = nd.distance_transform_edt(joint, return_indices=True); z = z[tuple(i)]
    with np.errstate(divide="ignore", invalid="ignore"):
        hit = lambda axis, v: np.where((v - P[axis]) / ray[..., axis] > 0, (v - P[axis]) / ray[..., axis], 1e3)
        s0, s1 = hit(1, STEP[0]), hit(2, STEP[1]); s0[P[2] + s0 * ray[..., 2] > STEP[1]] = 1e3; s1[P[1] + s1 * ray[..., 1] < STEP[0]] = 1e3; room = np.minimum.reduce([hit(0, -W / 2), hit(0, W / 2), hit(1, D), hit(2, CEIL), hit(2, 0.0), s0, s1])
    rows = np.flatnonzero(far.sum(1) > 40); c0 = int(np.percentile(far[rows].argmax(1), 95)) + 3; bad = nd.binary_dilation(far, np.ones((3, 3)), iterations=wide) & ~nd.binary_erosion(far, iterations=3); rgb = fill(a[..., :3], nd.binary_erosion(far, iterations=3), bad)
    q = np.arange(1, wide + 1); q = c0 + np.where((q // half) % 2, half - q % half, q % half); m = far[rows[0]:rows[-1] + 1][:, q]; t = rgb[rows[0]:rows[-1] + 1]; part = t[:, c0 - wide:c0][:, ::-1]; old = far[rows[0]:rows[-1] + 1][:, c0 - wide:c0][:, ::-1]
    part[...] = np.where((m & ~old)[..., None], t[:, q], part)                          # left of the door the courses of the wall go on: its own stones, turned round
    fz = np.where(far & ~bad, z, room); c1 = int(np.percentile(w - 1 - far[rows][:, ::-1].argmax(1), 5)) - 3; mid = rows[len(rows) // 3]; pl = c1 - int(np.argmax(z[mid, c1::-1] > z[mid, c1] + 2)); more = 75 - (c1 - pl)      # right: the pillar is 75 pixels wide; behind it the wall
    for k in range(1, wide + 1):
        c = c1 + k; src = c1 - k if k <= more else pl - 3 - (k - more) % half; on = np.zeros(h, bool); on[rows[0]:rows[-1] + 1] = True; on &= ~(far[:, c] & (k < 8)); rgb[on, c] = rgb[on, src]
    p = np.abs(z[:, c1 - 10] - z[mid, c1 - 10]) < 1.2; p &= z[:, c1 - 10] < room[:, c1 - 10] - 0.1; col = np.interp(np.arange(h), np.flatnonzero(p), z[p, c1 - 10]); p = nd.binary_closing(p, iterations=15); fz[p, c1 - 8:c1 + more + 1] = col[p][:, None]
    r0 = rows[0] + 4; over = bad & (np.arange(h)[:, None] < r0) & (room == hit(2, CEIL)); rgb[over] = np.median(rgb[r0:r0 + 6, c0:c0 + 300].reshape(-1, 3), 0)    # above: the dark ceiling
    _, i = nd.distance_transform_edt(~near, return_indices=True); i = tuple(i); soft = np.where(near, a[..., 3], np.where(al, 0.0, a[..., 3])); edge = nd.binary_dilation(far, iterations=3) & near; soft = np.where(edge, np.clip(2 * nd.gaussian_filter(np.where(near, 255.0, 0.0), 1.0) - 255, 0, 255), soft)

    def save(name, rgba, dist):
        v = np.clip(np.round(meta["near"] / dist * 65535), 0, 65535).astype(np.int64)
        Image.fromarray(np.clip(rgba, 0, 255).round().astype(np.uint8), "RGBA").save(d / f"{name}.png"); Image.fromarray(np.dstack([v >> 8, v & 255, e[..., 2]]).astype(np.uint8)).save(d / f"{name}_d.png")
    save("hall_n", np.dstack([a[..., :3][i], soft]), z[i]); save("hall", np.dstack([rgb, np.where(far | (bad & al & (P[1] + fz * ray[..., 1] > -0.1)), 255, 0)]), fz)
    L.insert(L.index("hall") + 1, "hall_n"); (d / "meta.json").write_text(json.dumps(meta)); print(place, f"room {far.mean() * 100:.1f} %", f"more behind the wall {(bad & near).mean() * 100:.1f} %", "door from column", c0, flush=True)


def flat(place):
    d = O / place; meta = json.loads((d / "meta.json").read_text()); L = meta["layers"]; n = "hall" if "hall" in L else "back"
    if f"{n}_n" in L:
        raise SystemExit(f"{place}: done already: --again")
    a = np.asarray(Image.open(d / f"{n}.png").convert("RGBA")).astype(float); e = np.asarray(Image.open(d / f"{n}_d.png").convert("RGB")).astype(np.int64); h, w = a.shape[:2]
    z = meta["near"] * 65535 / np.maximum(e[..., 0] * 256 + e[..., 1], 1); P, F, R, U = (np.array(meta[k]) for k in "pfru"); tx, ty = meta["tan"]
    sx = (np.arange(w) / w * 2 - 1)[None, :, None]; sy = (1 - np.arange(h) / h * 2)[:, None, None]; ray = F + sx * tx * R + sy * ty * U; q = P + z[..., None] * ray; al = a[..., 3] > 127    # as in set3d.js
    inside = al & (np.abs(q[..., 0]) < W / 2 + 0.3) & (q[..., 1] > -0.3) & (q[..., 1] < D + 0.3)
    with np.errstate(divide="ignore", invalid="ignore"):
        hit = lambda axis, v: np.where((v - P[axis]) / ray[..., axis] > 0, (v - P[axis]) / ray[..., axis], np.inf)
        top = hit(2, CEIL); room = np.minimum.reduce([top, hit(0, -W / 2), hit(0, W / 2), hit(1, 0.0 if F[1] < 0 else D)])
        N = np.zeros(al.shape, bool); own = z.copy()                                   # own: the smooth sides of the beam itself
        for x in BX:
            t = np.stack([(np.array(c) - P) / ray for c in ((x - BEAM[1], 0.0, BEAM[0]), (x + BEAM[1], D, CEIL))]); near, far = t.min(0).max(-1), t.max(0).min(-1); on = al & (near < far) & (near > 0) & (np.abs(z - near) < 0.10) & (np.abs(P[1] + near * ray[..., 1] - (0.0 if F[1] < 0 else D)) > 0.02); N |= on; own[on] = near[on]
    N = nd.binary_closing(nd.binary_opening(np.pad(N, 8, "edge"), iterations=2), iterations=4)[8:-8, 8:-8] & al; new = z.copy(); up = inside & (q[..., 2] >= CEIL - 0.03) & ~N; new[up] = np.minimum(top, 1e3)[up]
    if not (d / f"{n}_d_raw.png").exists():
        shutil.copy2(d / f"{n}_d.png", d / f"{n}_d_raw.png")

    def save(name, rgba, dist):
        v = np.clip(np.round(meta["near"] / dist * 65535), 0, 65535).astype(np.int64)
        Image.fromarray(np.clip(rgba, 0, 255).round().astype(np.uint8), "RGBA").save(d / f"{name}.png"); Image.fromarray(np.dstack([v >> 8, v & 255, e[..., 2]]).astype(np.uint8)).save(d / f"{name}_d.png")
    _, i = nd.distance_transform_edt(~N, return_indices=True); i = tuple(i); soft = np.where(N, 255.0, 0.0); soft = np.clip(2 * nd.gaussian_filter(soft, 1.0) - 255, 0, 255)    # the edge fades inwards: no wall in it
    save(f"{n}_n", np.dstack([a[..., :3][i], soft]), own[i])
    bad = nd.binary_dilation(N, iterations=4) & al; rgb = fill(a[..., :3], al & ~bad, bad); new[bad] = np.minimum(room, 1e3)[bad]; save(n, np.dstack([rgb, a[..., 3]]), new)
    L.insert(L.index(n) + 1, f"{n}_n"); (d / "meta.json").write_text(json.dumps(meta)); print(place, n, f"ceiling {up.mean() * 100:.1f} %", f"beams {N.mean() * 100:.1f} %", flush=True)


if __name__ == "__main__":
    for k in [x for x in sys.argv[1:] if x != "--again"]:
        if "--again" in sys.argv:
            for raw in (O / k).glob("*_raw.png"):
                shutil.copy2(raw, raw.with_name(raw.name.replace("_raw", "")))
            heal(*k.split("/"))
        (doorway if "_out/" in k else flat)(k)
