"""Bench: held things."""
from pictures import *
from script import *
P = phone("اهرب الآن", t0=-9)
shots = [Shot(0, "server_hall", "aisle", levels={"tube": 1.6, "tubeb": 1.4}, aperture=0, actors=[
    Actor("man_hoodie", at=(-.5, -2.0), face=-20, do="phone-read", hold={"hand_r": "phone"}, id="a"), Actor("man_jacket", at=(0, -1.7), face=0, do="hold-letter", hold={"hand_r": "letter"}, id="b"),
    Actor("man_shirt", at=(.5, -2.0), face=40, do="hold-flashlight", hold={"hand_r": "torch"}, id="c")]),
    Shot(3, "server_hall", "aisle", levels={"tube": 1.6, "tubeb": 1.4}, aperture=0, actors=[Actor("man_jacket", at=(-.5, -2.0), face=0, do="stand-suitcase", hold={"hand_r": "suitcase"}, id="b"), Actor("man_hoodie", at=(0, -1.9), face=150, do="phone-read", hold={"hand_r": "phone"}, id="a"), Actor("man_shirt", at=(.5, -1.9), face=-30, do="hold-letter", hold={"hand_r": "note"}, id="c")])]
FILM = dict(id="_test3", duration=6, shots=shots, over=[])
