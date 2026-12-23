"""The dunes at dusk (the same lens as dunes.py): see there."""
import dunes
from dunes import ground, MARKS  # noqa: F401
SHOTS = {"du2": dunes.SHOTS["du2"]}
build = lambda s: dunes.build(s, hill=((0.46, 0.34, 0.40, 1), 0.28), hdr="qwantani_dusk_2_puresky", turn=-32.3 - 165, seen=0.80, fill=0.62, sun=7.5, sun_col=(1.0, 0.42, 0.16),  # noqa: E731
                              sun_dir=(0.97, 0.10, -0.13), exposure=0.20, sky=[(0.0, (1.50, 0.70, 0.34)), (0.10, (1.40, 0.72, 0.44)), (0.30, (1.02, 0.66, 0.72)), (0.75, (0.56, 0.54, 0.90))])
