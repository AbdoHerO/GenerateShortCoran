"""The dunes on a clear night with moonlight from outside the frame (the same lens as dunes.py): see there."""
import dunes
from dunes import ground, MARKS  # noqa: F401
SHOTS = {"du2": dunes.SHOTS["du2"]}
build = lambda s: dunes.build(s, hill=((0.05, 0.08, 0.16, 1), 0.30), hdr="qwantani_night_puresky", turn=0, seen=0.55, fill=0.10, sun=1.4, sun_col=(0.36, 0.56, 1.0),  # noqa: E731
                              sun_dir=(-0.55, 0.45, -0.62), exposure=0.30, sky=[(0.0, (0.30, 0.42, 0.80)), (0.2, (0.36, 0.48, 0.86)), (0.8, (0.40, 0.52, 0.95))])
