"""Retouch of the finished plates of Yunus, Part 2 (tools: heal.py, heal_p3.py; it starts from the render itself, running it again is harmless).

  data/plates3d/_bvenv/bin/python -I pipeline/plates3d/heal_yn.py [set/shot ...]

flat    storm3d/s2: the lens rises and falls with the waves, and ropes, sail, oar and bales of the ship lie at different depths: the mesh
        between them tears. The whole ship is laid on one upright plane a little before its middle, the lamp that swings at the mast just before it.
ropes   storm_deck/k2: the loose rope in front of the bales is laid on what is behind it.
seams, level   storm_deck: the gaps between the planks and the small steps at their ends tear in the same way (heal_p3.py).
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import heal  # noqa: E402
import heal_p3  # noqa: E402

RECIPE = {"storm3d/s2": [("flat", -1.2, "ship"), ("flat", -1.5, "lamp")], "storm_deck/k1": [("seams", 25), ("level", 60)], "storm_deck/k2": [("ropes", 41), ("seams", 25), ("level", 60)]}
if __name__ == "__main__":
    for name in sys.argv[1:] or RECIPE:
        s = heal.Shot(name)
        for step, *args in RECIPE[name]:
            getattr(heal_p3, step)(s, *args)
        s.save(); print(name, "retouched:", ", ".join(s.im))
