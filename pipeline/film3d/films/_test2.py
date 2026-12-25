from script import *
from pictures import *
FILM = dict(id="_test2", duration=12.0, audio=None, shots=[
    Shot(0, "hacker_room", "desk", cam=Cam(push=.12), actors=[Actor("man_hoodie", at=(-.02, 1.33), lift=.03, face=180, do="sit-desk-type", look=(0, 2.1, 1.1))], levels={"screen": flicker(1, .15), "lamp": 0.0, "moon": 1, "street": 1}, aperture=.8, fog=.4, things=[Thing("office_chair", at=(-.02, 1.35, .02), rz=180)],
      pics=[Pic(terminal("log"), "left", emit=2.5), Pic(message("هذا ما احتجناه منك", t0=.2, fs=92), "mid", emit=4), Pic(terminal("cipher", col=(120, 190, 255)), "right", emit=2.5)]),
])
