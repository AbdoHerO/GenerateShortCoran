"""Close the black places a layer leaves in the plate behind it. Inside a rock that stands in the sea no light reaches the
water, so the plate "back" is black there; the moving water of set3d.js then drags that black out from behind the rock.
Each hidden pixel takes the colour of the nearest visible one. A ship also loses the part of its hull that is far under
the water (seen by nobody, but dark at the edge of whatever stands in front of it). Run after render3d.py plate, once per shot (again is harmless):

  data/plates3d/_bvenv/bin/python -I pipeline/plates3d/heal.py cove/c4 cove_gray/c4 cove_gray/g1        (layer rock; other: cove/c4:rock,ship)
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as nd

D = Path(__file__).resolve().parent.parent.parent / "data" / "plates3d"

for spec in sys.argv[1:]:
    shot, _, names = spec.partition(":"); d = D / shot; keep = d / "back_raw.png"
    if not keep.exists():
        (d / "back.png").rename(keep)                              # the render itself stays untouched
    im = np.asarray(Image.open(keep)).copy(); far = lambda a: a[..., 0].astype(np.int32) * 256 + a[..., 1]                 # noqa: E731   inverse depth
    bd = np.asarray(Image.open(d / "back_d.png")); water = bd[..., 2] > 100; hid = np.zeros(water.shape, bool)
    for n in (names or "rock").split(","):
        if (d / f"{n}.png").exists():                              # only where the thing stands in front of the water (not its buried foot)
            hid |= (np.asarray(Image.open(d / f"{n}.png"))[..., 3] > 6) & (far(np.asarray(Image.open(d / f"{n}_d.png"))) > far(bd) * 0.995)
    hid = nd.binary_dilation(hid, iterations=3) & water; src = water & ~hid
    i = nd.distance_transform_edt(~src, return_distances=False, return_indices=True); out = im.copy(); out[hid] = im[tuple(i)][hid]
    soft = np.stack([nd.uniform_filter(out[..., c].astype(np.float32), 9) for c in range(3)], -1); out[hid, :3] = soft[hid]
    Image.fromarray(out).save(d / "back.png"); print(f"{shot}: {hid.mean() * 100:.1f} % of the plate was water hidden behind {names or 'rock'}: closed")
    for n in (names or "rock").split(","):
        if n == "rock" or not (d / f"{n}.png").exists():
            continue
        raw = d / f"{n}_raw.png"
        if not raw.exists():
            (d / f"{n}.png").rename(raw)
        a = np.asarray(Image.open(raw)).copy(); q = far(np.asarray(Image.open(d / f"{n}_d.png"))).astype(np.float32); on = a[..., 3] > 6; under = on & water & (q < far(bd) * 0.995)
        seen = on & ~under; near = np.zeros_like(on)                # keep a strip under the waterline: the ship rises and falls a little
        for k in range(1, 13):
            near[k:] |= seen[:-k] & (np.abs(q[k:] / np.maximum(q[:-k], 1) - 1) < 0.03)
        a[under & ~near] = 0; Image.fromarray(a).save(d / f"{n}.png"); print(f"{shot}: {n}: {(under & ~near).mean() * 100:.1f} % far under water, taken away")
