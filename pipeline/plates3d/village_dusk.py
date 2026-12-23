"""The village at dusk (Part 5): the empty street, the wall that leans and is set upright. The wall stands upright in the plates (its
own layer); the film leans it by rolling the layer round PIVOT (set3d `move`), lean to the right = negative roll."""
import village3d as v
from village3d import ground  # noqa: F401

PIVOT = (0.0, 0.0, 0.42)
SHOTS = {
    "d1": ((-3.9, -10.6, 2.2), (0.55, 1.0, 1.35), 56, (1.40, 1.42)),         # the wall: the camera climbs along it, then the wall comes upright
}
MARKS = {"d1": [(6.6, -1.0), (7.0, 0.6)]}


def build(s):
    v.village(s, 4.0, field=True, hills=v.HOURS["dusk"]["hills"]); v.hour(s, "dusk")
    v.fold(s, {"d1": {"front": "back", "houses": "far"}})
