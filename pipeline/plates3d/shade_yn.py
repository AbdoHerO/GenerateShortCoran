"""The shade of the gourd plant as a layer of its own (Yunus, Part 5), so that it can move on the sand with the leaves.
  data/plates3d/_bvenv/bin/python -I pipeline/plates3d/shade_yn.py [p1 g1 g2]      after both plates of a shot: gourd3d/<shot> and bare_noon/<shot>
gourd3d/<shot>: back.png (the ground with the shade) is kept as back_shaded.png; back.png becomes the clean ground of bare_noon; shade.png = what the leaves
take away from it (one dark colour, its strength in the alpha), at the depth of the ground. meta.json: layers back, shade, then the plant from far to near."""
import json
import shutil
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as nd

ROOT = Path(__file__).resolve().parent.parent.parent / "data" / "plates3d"
DARK = np.array([34.0, 32.0, 40.0])

for shot in sys.argv[1:] or ["p1", "g1", "g2"]:
    g, c = ROOT / "gourd3d" / shot, ROOT / "bare_noon" / shot
    if not (g / "meta.json").exists() or not (c / "meta.json").exists():
        print(shot, "waits for its plates"); continue
    keep = g / "back_shaded.png"
    if not keep.exists():
        shutil.copy(g / "back.png", keep)
    a = np.asarray(Image.open(keep).convert("RGBA")).astype(float); b = np.asarray(Image.open(c / "back.png").convert("RGBA")).astype(float)
    q = np.clip(((b - a)[..., :3] * (b[..., :3] - DARK)).sum(-1) / np.maximum(((b[..., :3] - DARK) ** 2).sum(-1), 200), 0, 1); q[(a[..., 3] < 250) | (b[..., 3] < 250)] = 0
    q = nd.gaussian_filter(q, .9); q = np.clip((q - .03) / .97, 0, 1); im = np.zeros((*q.shape, 4), np.uint8); im[..., :3] = DARK; im[..., 3] = (q * 255).round(); Image.fromarray(im).save(g / "shade.png")
    shutil.copy(g / "back_d.png", g / "shade_d.png"); shutil.copy(c / "back.png", g / "back.png")
    m = json.loads((g / "meta.json").read_text()); rest = [k for k in ("pc", "pb", "pa") if k in m["layers"]]; m["layers"] = ["back", "shade", *rest]; (g / "meta.tmp").write_text(json.dumps(m)); (g / "meta.tmp").replace(g / "meta.json")
    print(shot, "shade covers", round(100 * float((q > .1).mean()), 1), "% of the plate, strongest", round(float(q.max()), 2))
