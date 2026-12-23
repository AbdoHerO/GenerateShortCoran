"""The dunes at first light (the same lens as dunes.py): see there."""
import dunes
from dunes import ground, MARKS  # noqa: F401
SHOTS = {"du2": dunes.SHOTS["du2"]}
build = lambda s: dunes.build(s, hill=((0.62, 0.50, 0.56, 1), 0.50), hdr="qwantani_dawn_puresky", turn=-34.4 - 35, seen=0.95, fill=0.80, sun=4.2, sun_col=(1.0, 0.66, 0.42),  # noqa: E731
                              sun_dir=(-0.90, -0.12, -0.20), exposure=0.30, sky=[(0.0, (1.42, 0.92, 0.66)), (0.12, (1.26, 0.90, 0.78)), (0.35, (0.98, 0.90, 0.98)), (0.8, (0.78, 0.86, 1.10))])
