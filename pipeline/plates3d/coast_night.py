"""The far beach on a clear night, moonlight from outside the frame (the lens of coast_eve "e1"), for Part 1 (18:62)."""
import coast_more
from coast_eve import SHOTS as EVE
from coast_more import ground  # noqa: F401

SEA = True
SHOTS = {"e1": EVE["e1"]}
build = lambda s: (coast_more.build(s, SHOTS, hill=((0.05, 0.08, 0.16, 1), 0.30), hdr="qwantani_night_puresky", turn=185, seen=0.55, fill=0.10, sun=1.5,  # noqa: E731
                                    sun_col=(0.36, 0.56, 1.0), sun_dir=(-0.60, 0.40, -0.62), exposure=0.30),
                   coast_more.sky_colours(s, [(0.0, (0.30, 0.42, 0.80)), (0.2, (0.36, 0.48, 0.86)), (0.8, (0.40, 0.52, 0.95))]),
                   coast_more.slim(s, {"e1": ()}))
