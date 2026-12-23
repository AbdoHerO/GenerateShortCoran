"""The junction at sunset for the parting (Part 6, 18:82 «وما فعلته عن أمري ...»): the same shore and the same light as coast_eve.py,
with the rock of the junction in the frame. Only places: no person, no figure."""
import coast_eve
import coast_more
from coast_more import ground  # noqa: F401

SEA = True
SHOTS = {
    "z1": ((-3.6, 7.2, 3.15), (3.0, 19.5, 0.75), 54, (1.34, 1.18)),       # the two by the rock
    "z2": ((9.8, 24.6, 3.5), (4.2, 3.0, 0.55), 56, (1.34, 1.30)),         # past the rock along the beach: he goes away
}
MARKS = {"z1": [(6.5, -0.9), (6.8, 0.85)], "z2": [(7.0, 0.3), (7.3, -1.2), (20, -2.0)]}


def build(s):
    keep, coast_eve.SHOTS = coast_eve.SHOTS, SHOTS
    coast_eve.build(s); coast_eve.SHOTS = keep
