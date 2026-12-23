"""The junction at sunset for the parting (Part 6, 18:82 «وما فعلته عن أمري ...»): the same shore and the same light as coast_eve.py,
past the rock of the junction and along the beach (the two-shot before it is coast_eve b1). Only places: no person, no figure."""
import coast_eve
import coast_more
from coast_more import ground  # noqa: F401

SEA = True
SHOTS = {
    "z2": ((9.8, 24.6, 3.5), (4.2, 3.0, 0.55), 56, (1.34, 1.30)),         # past the rock along the beach: he goes away
}
MARKS = {"z2": [(13.0, 1.2), (13.4, -0.8), (24, -2.4)]}


def build(s):
    keep, coast_eve.SHOTS = coast_eve.SHOTS, SHOTS
    coast_eve.build(s); coast_eve.SHOTS = keep
