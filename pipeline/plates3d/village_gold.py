"""The village in the golden evening (Part 5): the road, the street with the three doors (18:77). The wall leans over the empty lot.
Every door has a dark inside; its shut leaf is a layer of its own (door1, door2, door3), so that the film can close it.
Only places and objects: the villagers are added in the film (people3d.js) after the owner's approval."""
import village3d as v
from village3d import ground  # noqa: F401

SHOTS = {
    "g1": ((-17.0, -36.0, 3.0), (-5.2, 0.0, 0.35), 52, (1.24, 1.16)),        # cover: the village at the end of the road
    "g2": ((-7.6, -22.0, 1.85), (-15.0, -14.9, 0.35), 54, (1.70, 1.14)),     # beside the road: field wall, palms, the roofs ahead
    "g3": ((-22.6, -9.6, 1.9), (-18.5, 0.0, 0.40), 56, (1.36, 1.14)),        # the street: door 1, door 2 further on
    "g4": ((-22.3, -4.9, 1.75), (-20.2, 0.35, 0.95), 52, (1.30, 1.14)),      # close to door 1
    "l1": ((-14.5, -10.6, 2.0), (-10.9, 0.0, 0.42), 56, (1.60, 1.14)),       # doors 2 and 3
}
MARKS = {"g1": [(15, -0.9), (16, 0.3)], "g2": [(7.4, -0.6), (7.6, 0.9)], "g3": [(7.6, -0.9), (7.4, 0.7), (9.4, -2.0)], "g4": [(4.4, -1.0), (5.4, 0.6)], "l1": [(8, -0.6), (8.2, 1.0)]}


def build(s):
    v.village(s, 0.0, lean=7.5, door_layers=True, field=True, hills=v.HOURS["gold"]["hills"]); v.hour(s, "gold")
