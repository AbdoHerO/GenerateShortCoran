"""The village at dusk (Part 5): the empty street, the wall that leans and is set upright. The wall stands upright in the plates (its
own layer); the film leans it by rolling the layer round PIVOT (set3d `move`), lean to the right = negative roll."""
import village3d as v
from village3d import ground  # noqa: F401
from village_gold import SHOTS as GOLD

PIVOT = (0.0, 0.0, 0.42)
SHOTS = {
    "l1": GOLD["l1"],
    "d1": ((-3.6, -9.4, 2.3), (0.75, 1.0, 1.75), 54, (1.34, 1.34)),          # the wall from below, the camera climbs along it
    "n1": ((-0.7, -14.2, 2.0), (-2.05, 0.0, -0.05), 56, (1.26, 1.30)),       # as in village_night: only the light changes
}
MARKS = {"d1": [(6.6, -1.0), (7.0, 0.6)], "n1": [(7.2, -0.95), (7.4, 0.95)]}


def build(s):
    v.village(s, 4.0, field=True, hills=v.HOURS["dusk"]["hills"]); v.hour(s, "dusk")
