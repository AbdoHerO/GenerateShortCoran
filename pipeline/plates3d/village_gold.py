"""The village in the golden evening (Part 5): the road, the street with the three doors (18:77). The wall leans over the empty lot.
Every door has a dark inside; its shut leaf is a layer of its own (door1, door2, door3), so that the film can close it.
Only places and objects: the villagers are added in the film (people3d.js) after the owner's approval."""
import village3d as v
from village3d import ground  # noqa: F401

SHOTS = {
    "g1": ((-19.5, -37.5, 3.0), (-7.0, 0.0, 0.35), 52, (1.24, 1.16)),        # cover: the village at the end of the road
    "g2": ((-7.6, -22.0, 1.85), (-15.0, -14.9, 0.35), 54, (1.70, 1.14)),     # beside the road: field wall, palms, the roofs ahead
    "g3": ((-22.7, -8.4, 1.85), (-18.9, 0.3, 0.42), 56, (1.34, 1.14)),        # the street: door 1, door 2 further on
    "l1": ((-14.4, -12.6, 2.05), (-10.7, 0.0, 0.22), 56, (1.50, 1.14)),       # doors 2 and 3
}
MARKS = {"g1": [(13, -1.2), (14, 0)], "g2": [(7.4, -0.6), (7.6, 0.9)], "g3": [(7.6, -0.9), (7.4, 0.7), (9.4, -2.0)], "l1": [(8, -0.6), (8.2, 1.0)]}


def build(s):
    v.village(s, 0.0, lean=7.5, door_layers=True, field=True, hills=v.HOURS["gold"]["hills"]); v.hour(s, "gold"); v.finer(1.20, 12, ("g3",))
    d = {f"door{k}": "houses" for k in (1, 2, 3)}; v.fold(s, {"g1": {**d, "front": "back"}, "g2": {**d, "wall": "far"}, "g3": {"door3": "houses", "wall": "far", "front": "back"}, "l1": {"door1": "houses", "wall": "far", "front": "back"}})
