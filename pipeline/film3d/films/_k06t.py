"""Test of worn and carried things of k06 (temporary)."""
from pictures import *
from props_k06 import *
from script import *
from texts import *
from voice import Cut
class Held(Thing):
    def __init__(s, name, who, bone="hand_r", off=(0, 0, 0), rz=0.0, **k):
        super().__init__(name, **k); s.who, s.bone_, s.off, s.rz_ = who, bone, off, rz
    def matrix(s, t, actors):
        a = actors[s.who]; B = a.bone(s.bone_); p = (B @ np.array([*s.off, 1.0]))[:3]; return place(p, s.rz_)
B = [dict(lowerarm_r=(-85, 0, 0)), dict(lowerarm_r=(85, 0, 0)), dict(upperarm_r=(-35, 0, 0), lowerarm_r=(-55, 0, 0)), dict(upperarm_r=(35, 0, 0), lowerarm_r=(55, 0, 0))]
def sh(i):
    a = Actor("woman_1900", at=(-.6, -1.6), face=60, do="walk-female" if i % 2 else "stand-calm", id="w", bend=B[i]); b = Actor("man_jacket3", at=(.55, -1.7), face=-10, do=("walk-suitcase", "tired-hunched", "shovel-dig", "idle-talking")[i], id="m", tint={"jacket": (1.5, .62, .55), "trousers": (.6, .5, .45)})
    T = [Held("k06_candle", "w", off=(0, .09, .03), emit={"flame": 1.0}), Thing("k06_hat", on=("m", "head", on_head("man_jacket3"))), Thing("k06_coat", at=(1.4, -1.2, 1.7), rz=0), Thing("k06_case", at=(1.5, -2.2, 0), rz=20), Thing("k06_dress", at=(-1.6, -1.2, 1.7))]
    return Shot(i * 3.0, "park_fog", "wide", cam=Cam(start=(-1.7 + .001 * i, .05, 3.0)), actors=[a, b], things=T, expose=1.8, lamps=[dict(kind="POINT", loc=(-.6, -3.2, 2.2), col=(1, .9, .8), energy=60, size=.3, group="k")], focus="w", fog=0)
FILM = dict(id="_k06t", audio="x", duration=12.0, shots=[sh(i) for i in range(4)], over=[])
