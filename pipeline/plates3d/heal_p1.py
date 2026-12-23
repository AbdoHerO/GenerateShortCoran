"""Retouch of Part 1's finished daylight plates (tools: heal.py; it starts from the render itself, running it again is harmless).

  data/plates3d/_bvenv/bin/python -I pipeline/plates3d/heal_p1.py [set/shot ...]

shore  On a flat beach the sea mask (z = 0) also holds a strip of wet sand; the moving water of set3d.js then draws that sand as a
       thin brown string lying in the sea. The strip is taken out of the mask: sand stays still, water moves.
       calm: near the lens the glints of the water grow into white shards; a lower mask keeps them faint (below 0.6 only the swell moves).
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import heal  # noqa: E402
import numpy as np  # noqa: E402
from scipy import ndimage as nd  # noqa: E402


def shore(s, reach, inset, calm=1.0):
    im = s.get("back.png").astype(np.int32); dep = s.get("back_d.png"); sea = dep[..., 2] > 100; land = (im[..., 3] > 250) & ~sea
    near = nd.distance_transform_edt(~land) < reach; sand = sea & near & (im[..., 0] > im[..., 2]); s.im.pop("back.png")
    sea &= ~nd.binary_dilation(sand, iterations=2); sea = nd.distance_transform_edt(sea) > inset
    dep[..., 2] = (nd.uniform_filter(sea.astype(np.float32), 5) * 255 * calm).astype(np.uint8); print("  sand taken out of the sea:", int(sand.sum()), "pixels")


RECIPE = {"coast_p1/c1": (40, 4, 0.72), "coast_morn/c2": (60, 5, 0.30), "coast_morn/m1": (24, 3, 0.75), "coast_p1/k1": (12, 2), "coast_p1/v1": (30, 3, 0.9)}
# k1 is played without its grass layer (a torn tuft read as a blade): its shadow is covered with the sand beside it (heal.clone)
COVER = {"coast_p1/k1": [(515, 1530, 100, 420, 60), (600, 1455, 84, 430, 20), (690, 1418, 74, 380, 30), (775, 1378, 62, 330, 60), (850, 1330, 46, 300, 100)]}
if __name__ == "__main__":
    for name in sys.argv[1:] or RECIPE:
        s = heal.Shot(name); shore(s, *RECIPE[name])
        for c in COVER.get(name, []):
            heal.clone(s, *c)
        s.save(); print(name, "retouched:", ", ".join(s.im))
