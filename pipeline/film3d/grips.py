"""How a hand holds a thing: computed once from the pose of the movement that belongs to it → grips.json {name: 4x4 matrix in the bone of the hand}. Run again after moves.npz changes.
In a film: Actor(..., do="phone-read", hold={"hand_r": "phone"}) ; Thing name = grip name, or ("letter", "note")."""
import json
import types

import numpy as np

import engine as eg
from script import Actor

# grip: (movement, moment, kind of hold, bone)
WHAT = {"phone": ("phone-read", .5, "read", "hand_r"), "sit-phone": ("sit-phone-read", .5, "read", "hand_r"), "letter": ("hold-letter", .5, "sheet", "hand_r"), "note": ("hold-letter", .5, "small", "hand_r"), "book": ("hold-letter", .5, "sheet", "hand_r"), "torch": ("hold-flashlight", .5, "point", "hand_r"),
        "button": ("hold-flashlight", .5, "point", "hand_r"), "suitcase": ("stand-suitcase", .5, "hang", "hand_r"), "lantern": ("stand-suitcase", .5, "hang", "hand_r"), "bag": ("stand-suitcase", .5, "hang", "hand_r")}


def frame(x=None, y=None, z=None, at=(0, 0, 0)):
    n = lambda v: v / np.linalg.norm(v)   # noqa: E731
    if x is None:
        y = n(y); z = n(z - y * (z @ y)); x = np.cross(y, z)
    M = np.eye(4); M[:3, 0], M[:3, 1], M[:3, 2], M[:3, 3] = x, y, z, at; return M


def make(actor="man_hoodie"):
    z = np.load(eg.LIB / f"{actor}.npz"); m = types.SimpleNamespace(bones=json.loads(str(z["bones"])), parents=z["parents"], rest=z["rest"]); out = {}
    for name, (mv, t, kind, bone) in WHAT.items():
        a = Actor(actor, do=mv, phase=0.0); a.body = types.SimpleNamespace(m=m)
        try:
            a.world(t)
        except KeyError as e:
            print("skipped", name, e); continue
        B = lambda b: a.bone(b)[:3, 3]; s = bone[-1]; o = "l" if s == "r" else "r"; hand, kn, mid = B(bone), B(f"middle_01_{s}"), B(f"middle_02_{s}"); head = B("head") + [0, -.08, .09]; up = np.array([0, 0, 1.0])   # noqa: E731
        if kind == "read":
            c = (kn + mid + B(f"thumb_03_{s}") + B(f"index_02_{s}")) / 4; n = (head - c) / np.linalg.norm(head - c); u = up - n * (up @ n); u /= np.linalg.norm(u); W = frame(y=-n, z=u, at=c + n * .006 + u * .030)
        elif kind in ("sheet", "small"):
            c1, c2 = [(B(f"thumb_03_{q}") + B(f"index_03_{q}")) / 2 for q in (s, o)]; c = (c1 + c2) / 2 if kind == "sheet" else c1; n = (head - c) / np.linalg.norm(head - c); u = up - n * (up @ n); u /= np.linalg.norm(u); W = frame(y=-n, z=u, at=c + u * (.045 if kind == "sheet" else .02))
            print(name, "hands apart", round(float(np.linalg.norm(c1 - c2)), 3))
        elif kind == "point":
            c = (kn + mid + B(f"thumb_02_{s}") + B(f"pinky_02_{s}")) / 4; W = frame(y=np.array([0, 1.0, .12]), z=up, at=c)
        else:
            c = (mid + B(f"ring_02_{s}")) / 2; W = frame(y=np.array([1.0, 0, 0]), z=up, at=c + [0, 0, -.01])
        out[name] = np.round(np.linalg.inv(a.bone(bone)) @ W, 5).tolist()
    f = eg.Path(__file__).parent / "grips.json"; f.write_text(json.dumps(out)); print("GRIPS", list(out))


if __name__ == "__main__":
    make()
