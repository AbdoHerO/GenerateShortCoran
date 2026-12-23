import village3d
from village3d import *   # noqa
SHOTS = {"wall": village3d.SHOTS["wall"], "lean": ((-3.2, -9.6, 1.9), (0.9, 1.0, 1.7), 56, (1.3, 1.12)), "road": village3d.SHOTS["road"], "street": ((-26.0, -5.6, 2.0), (-9.0, 0.9, 1.3), 56, (1.2, 1.12))}
def build(s):
    village3d.village(s, hills=HOURS["gold"]["hills"], lean=7.0); hour(s, "gold")
