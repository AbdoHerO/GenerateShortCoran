"""Close-up of an old wooden table in the dark, one lamp: the place for papers, letters, photos, maps and small things (all films)."""
from kit import *

EXPOSURE, FLOOR = 4.0, 0.0
SHOTS = {"top": ((0, -.34, .62), (0, .02, 0), 34, 1.25), "low": ((-.42, -.62, .24), (.05, .05, .03), 30, 1.25), "flat": ((0, -.05, .82), (0, .0, 0), 34, 1.2)}
PROBES = [(x, y, .12) for x in (-.4, 0, .4) for y in (-.25, .25)]


def build(s):
    s.box(-1.1, -.7, -.05, 1.1, .75, 0, s.pbr("rough_wood", 1.1, "#9a7a5a", key="tt"), bevel=.01); s.box(-5, -5, -.85, 5, 5, -.8, s.plain("dark", "#0a0908", .9)); s.box(-5, 3, -1, 5, 3.1, 4, s.plain("dark2", "#0d0c0c", .9))
    s.lamp("lamp", (-.55, .42, .72), 14, "#ffb877", size=.06, kind="SPOT", to=(.02, .0, 0), angle=74, blend=.8); s.lamp("cold", (1.6, 1.4, 1.5), 26, "#86a8ff", size=.4, kind="SPOT", to=(0, 0, 0), angle=50); s.world("#0b1018", .3, "sky")
