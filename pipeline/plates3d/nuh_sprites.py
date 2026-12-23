"""The sprites of Nuh Part 4 as jobs of the render queue (queue.sh knows only "<set> <shot>"): this set has no place, its two "shots" draw the loops.

  nuh_sprites herd     the pairs that walk up the ramp (herd.py)                    -> data/plates3d/herd/<kind>/<view>/
  nuh_sprites oven     the water that boils over the oven (nuh_yard_oven.py)        -> data/plates3d/herd/oven/o1/
What is finished is kept, so a stopped job goes on where it was. The mark of a finished job is data/plates3d/nuh_sprites/<shot>/meta.json.
"""
import json
from pathlib import Path

import herd
import nuh_yard_oven as oven

SEA, GRID, MARKS, ground = oven.SEA, oven.GRID, {}, oven.ground
SHOTS = {"herd": oven.SHOTS["o1"], "oven": oven.SHOTS["o1"]}


def plate(shot, out):
    if shot == "herd":
        herd.build([], False); made = sorted(str(p.parent.relative_to(herd.ROOT / "data/plates3d/herd")) for p in (herd.ROOT / "data/plates3d/herd").glob("*/*/meta.json"))
    else:
        d = herd.ROOT / "data/plates3d/herd/oven/o1"; oven.sprites(d); made = [str(d.name)]
    d = Path(out) / shot; d.mkdir(parents=True, exist_ok=True); (d / "meta.json").write_text(json.dumps({"sprites": made}))


def build(s):
    s.plate = plate
