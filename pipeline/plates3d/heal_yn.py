"""Retouch of the finished plates of Yunus, Part 2 (tools: heal.py, heal_p3.py; it starts from the render itself, running it again is harmless).

  data/plates3d/_bvenv/bin/python -I pipeline/plates3d/heal_yn.py [set/shot ...]

flat    storm3d/s2: the lens rises and falls with the waves, and ropes, sail, oar and bales of the ship lie at different depths: the mesh
        between them tears. The whole ship is laid on one upright plane a little before its middle, the lamp that swings at the mast just before it.
ropes   storm_deck/k2: the loose rope in front of the bales is laid on what is behind it.
seams, level   storm_deck: the gaps between the planks and the small steps at their ends tear in the same way (heal_p3.py).
sky     bare3d/e1, r1 (Part 5): the lens looks higher than the sky that was rendered, and its last row is drawn out into streaks. The empty dawn sky
        goes on upwards in its own colours (those of e1, which sees higher); no cloud and nothing else is added. The render is kept as sky_render.jpg.
specks  bare3d/r1, gourd3d/g2: a few tiny pebbles are so dark that they look like holes in the picture: the sand beside them is laid over them
        (the picture before it is kept as back_specks.png; for gourd3d run it after shade_yn.py).
horizon bare3d/r1: a thin shred of far land hangs in the horizon beyond the open sea (it looked like a boat, and like a crack in the sky): taken away.
"""
import json
import math
import shutil
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import heal  # noqa: E402
import heal_p3  # noqa: E402
import numpy as np  # noqa: E402
from PIL import Image  # noqa: E402
from scipy import ndimage as nd  # noqa: E402

PLATES = Path(__file__).resolve().parent.parent.parent / "data" / "plates3d"


def _sky(name):
    """The rendered sky, the height (degrees over the horizon) of each of its rows in the middle column, its half height as a tangent."""
    d = PLATES / name; src = d / "sky_render.jpg"
    if not src.exists():
        shutil.copy(d / "sky.jpg", src)
    m = json.loads((d / "meta.json").read_text()); im = np.asarray(Image.open(src).convert("RGB")).astype(float); T = m.setdefault("skyTan0", m["skyTan"])[1]; tilt = math.degrees(math.asin(m["f"][2]))
    return d, m, im, tilt + np.degrees(np.arctan(T * (1 - 2 * (np.arange(len(im)) + 0.5) / len(im)))), T, tilt


def specks(name, most=16):
    d = PLATES / name; src = d / "back_specks.png"
    if not src.exists():
        shutil.copy(d / "back.png", src)
    a = np.asarray(Image.open(src).convert("RGBA")).astype(float); g = a[..., :3].mean(-1); lab, _ = nd.label(nd.binary_dilation((g < 0.50 * nd.uniform_filter(g, 41)) & (a[..., 3] > 250), iterations=2)); k = 0
    for i, o in enumerate(nd.find_objects(lab), 1):
        h, w = o[0].stop - o[0].start, o[1].stop - o[1].start
        if max(h, w) > most:                                                         # a stone, not a speck
            continue
        y0, y1, x0, x1 = max(o[0].start - 12, 0), o[0].stop + 12, max(o[1].start - 12, 0), o[1].stop + 12; m = nd.gaussian_filter(nd.binary_dilation(lab[y0:y1, x0:x1] == i, iterations=3).astype(float), 1.6)[..., None].clip(0, 1); sh = w + 26 if x1 + w + 26 < a.shape[1] else -w - 26
        P, B = a[y0:y1, x0:x1, :3], a[y0:y1, x0 + sh:x1 + sh, :3]; ring = (m[..., 0] < 0.05); B = B + (P[ring].mean(0) - B[ring].mean(0)); a[y0:y1, x0:x1, :3] = P * (1 - np.minimum(1, 1.6 * m)) + B * np.minimum(1, 1.6 * m); k += 1
    Image.fromarray(a.clip(0, 255).round().astype(np.uint8)).save(d / "back.png"); print(name, "specks:", k)


def sky(name, top=34.0, like="bare3d/e1"):
    """Draw the sky of a plate up to `top` degrees over the horizon."""
    d, m, im, el, T, tilt = _sky(name); _, _, im1, el1, _, _ = _sky(like); c1 = nd.gaussian_filter1d(im1.mean(1), 6, axis=0, mode="nearest"); k = (el1 > el1[0] - 8) & (el1 < el1[0] - 0.5); fit = [np.polyfit(el1[k], c1[k, q], 1) for q in range(3)]
    T2 = math.tan(math.radians(top - tilt)); h, w = im.shape[:2]; pad = int(math.ceil(h / 2 * (T2 / T - 1))); T2 = T * (h + 2 * pad) / h; e2 = tilt + np.degrees(np.arctan(T2 * (1 - 2 * (np.arange(pad) + 0.5) / (h + 2 * pad))))
    tone = lambda e: np.stack([np.where(e < el1[0] - 0.5, np.interp(e, el1[::-1], c1[::-1, q]), np.polyval(fit[q], np.minimum(e, el1[0] + 4))) for q in range(3)], -1)      # noqa: E731   the colour of the dawn sky at this height
    gap = im[:40].mean((0, 1)) - tone(el[:40]).mean(0); more = tone(e2) + gap * np.exp(-(e2 - el[0]) / 7.0)[:, None]; u = np.clip(np.arange(h) / (0.16 * h), 0, 1)[:, None, None] ** 0.7            # what differs between the two pictures fades out upwards; so do the columns
    flat = nd.gaussian_filter1d(im, w / 5, axis=1, mode="nearest"); im = im * u + flat * (1 - u); side = im[:12].mean(0) - im[:12].mean((0, 1)); grow = more[:, None] + side[None] * np.exp(-(e2 - el[0]) / 5.0)[:, None, None]
    out = np.concatenate([grow, im, np.repeat(im[-1:], pad, 0)]); rg = np.random.default_rng(5); out += rg.normal(0, 0.8, out.shape); Image.fromarray(out.clip(0, 255).round().astype(np.uint8)).save(d / "sky.jpg", quality=95)
    m["skyTan"] = [m["skyTan0"][0], T2]; (d / "meta.tmp").write_text(json.dumps(m)); (d / "meta.tmp").replace(d / "meta.json"); print(name, "sky up to", round(float(e2[0]), 1), "degrees", out.shape[:2])


def horizon(name, gap=8):
    """Columns whose first land hangs over a strip of open water: that first piece goes (run it after specks, which starts from the render)."""
    d = PLATES / name; a = np.asarray(Image.open(d / "back.png").convert("RGBA")).copy(); on = a[..., 3] > 6; k = 0
    for x in range(on.shape[1]):
        r = np.flatnonzero(on[:, x])
        if len(r) and len(c := np.flatnonzero(np.diff(r) > gap)) and c[0] < 40:
            a[r[0]:r[c[0]] + 1, x] = 0; k += 1
    Image.fromarray(a).save(d / "back.png"); print(name, "horizon: columns cleaned", k)


RECIPE = {"storm3d/s2": [("flat", -1.2, "ship"), ("flat", -1.5, "lamp")], "storm_deck/k1": [("seams", 25), ("level", 60)], "storm_deck/k2": [("ropes", 41), ("seams", 25), ("level", 60)]}
if __name__ == "__main__":
    for name in sys.argv[1:] or [*RECIPE, "bare3d/e1", "bare3d/r1", "gourd3d/g2"]:
        if name in ("bare3d/r1", "gourd3d/g2"):
            specks(name)
        if name == "bare3d/r1":
            horizon(name)
        if name.startswith("bare3d/"):
            sky(name)
        if name not in RECIPE:
            continue
        s = heal.Shot(name)
        for step, *args in RECIPE[name]:
            getattr(heal_p3, step)(s, *args)
        s.save(); print(name, "retouched:", ", ".join(s.im))
