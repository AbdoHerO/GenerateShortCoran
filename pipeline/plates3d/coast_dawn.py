"""The junction at first light, the cover of Part 1: the two come up the spit. See coast_more.py; no sun disk in the frame."""
import coast_more
from coast_more import ground  # noqa: F401

SEA = True
SHOTS = {"d1": ((-3.4, -21.5, 11.0), (1.6, 23.0, 5.0), 58, (1.22, 1.16))}
MARKS = {"d1": [(17, 0.4), (16, -1.6)]}
build = lambda s: (coast_more.build(s, SHOTS, gloss=0.10, hill=((0.46, 0.36, 0.50, 1), 0.36), hdr="qwantani_dusk_2_puresky", turn=-32.3 - 118, seen=0.72, fill=0.62, sun=6.0,  # noqa: E731
                                    sun_col=(1.0, 0.52, 0.28), sun_dir=(0.90, -0.12, -0.20), exposure=0.18),
                   coast_more.sky_colours(s, [(0.0, (1.44, 0.78, 0.46)), (0.09, (1.30, 0.76, 0.58)), (0.24, (0.92, 0.70, 0.86)), (0.6, (0.52, 0.56, 0.98))]),
                   coast_more.slim(s, {"d1": ()}))
