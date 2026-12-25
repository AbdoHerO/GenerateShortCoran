"""Bench: every feature once (not a film)."""
from script import *
from texts import *

FILM = dict(id="_test", duration=12.0, audio=None, shots=[
    Shot(0, "table_top", "top", cam=Cam(push=.05), levels={"lamp": flicker(1, .1), "cold": .5}, things=[Thing("letter", at=(0.05, 0, .003), tilt=(-90, 0), rz=8), Thing("phone", at=(-.18, .03, .008), tilt=(-90, 0), rz=-20)], focus=.7),
    Shot(6, "server_hall", "aisle", cam=Cam(push=.5), actors=[Actor("_h", at=(.1, -2.2), face=180, do=[(0, "walk", (.1, 3)), ])], levels={"tube": 1, "led1": 1, "led2": flicker(1, .5)}, aperture=.7, fog=.3),
], over=[brand()])
