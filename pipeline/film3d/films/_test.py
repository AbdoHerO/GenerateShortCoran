"""Bench: every feature once (not a film)."""
from script import *
from texts import *

FILM = dict(id="_test", duration=12.0, audio=None, shots=[
    Shot(0, "hacker_room", "desk", cam=Cam(push=.22, truck=.06), aperture=1.0, fog=.5, levels={"lamp": .0, "screen": flicker(1, .12), "moon": 1.6, "street": 1.2}),
    Shot(6, "hacker_room", "desk", cam=Cam(push=.2), aperture=1.0, levels={"lamp": failing(1.0), "screen": .2}),
], over=[brand(), title("اعتراف مخترق", "قصص رعب", 1, 5), label("سان فرانسيسكو", "ليلا", 6.5, 11)])
