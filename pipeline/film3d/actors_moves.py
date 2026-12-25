"""The movements of the actors: mesh2motion's clips on the common skeleton, MakeHuman's sitting poses, and our own quiet ones -> data/actors3d/lib/moves.npz."""
import functools

import numpy as np

from actors_base import ANIM, LIB, Rig, axq, qinv, qmul, qnorm, qrot, slerp
from actors_body import common_rest, rig, unit

FPS = 24.0
USE = """angry chest-open clapping climb-ladder confused consume crawl crouch-idle crouch-walk dizzy driving drunk-walk farm-harvest farm-plantseed farm-watering fishing-cast fishing-reel
fixing-kneeling greeting guitar-playing hammering head-nod help-one-arm help-two-arms idle-a idle-foldarms idle-hurt idle-lantern idle-listening idle-rail idle-rail-call idle-shakeoff idle-subtle idle-talking
idle-talkingphone idle-torch insult interact jog kneel knock ladder-idle laytoidle mount-idle open-door overhandthrow pick-up pickup-table pray push reject rope-pull run-female run-stealth salute shiver
shovel-dig singing sit-ground-crying sit-ground-idle sitting-enter sitting-exit sitting-idle sitting-talking sitting-writing sleeping sprint strafe-left strafe-right swim-fwd swim-idle texting-walk
throw-ball tired-hunched tired-kneeling turn-left-180 turn-left-90 turn-right-180 turn-right-90 victory walk walk-backwards walk-carry walk-cautious walk-female walk-formal walk-happy walk-injured
walk-large walk-relaxed walk-stealth yes chop-wood chop-tree death-a fighting-idle hit-chest jump-2 mining""".split()


@functools.lru_cache(None)
def source(): return Rig(ANIM / "human_skeleton.glb")


def leg_length():
    p, x = rig().p, rig().index; return float(np.linalg.norm(p[x["thigh_l"]] - p[x["calf_l"]]) + np.linalg.norm(p[x["calf_l"]] - p[x["foot_l"]]))


def clip(name):
    """(q (F,65,4) turns from the common rest pose, p (F,3) way of the pelvis in metres of the source)."""
    q, p, _ = source().clip(ANIM / "human" / f"{name}.glb", FPS); q, p = q[:, 1:], p[:, 1:]; return qnorm(qmul(q, qinv(qmul(common_rest(), rig().q))[None])), p[:, 0] - rig().p[0]


def fk(q, p):
    """Places of the joints of the source skeleton (F,65,3)."""
    R = rig(); P = np.zeros(q.shape[:2] + (3,))
    for b in range(len(R.names)):
        a = R.parents[b]; P[:, b] = R.p[0] + p if a < 0 else P[:, a] + qrot(q[:, a], np.broadcast_to(R.p[b] - R.p[a], (len(q), 3)))
    return P


def walk_speed(q, p):
    """Metres a second on a man of 1.75 m so that the standing foot does not slide: how fast the lower foot goes backwards."""
    P = fk(q, p); X = rig().index; v = []
    for s in "lr":
        for j in ("ball_", "foot_"):
            z = P[:, X[j + s]]; low = z[:, 2] < np.percentile(z[:, 2], 30) + .012; d = np.diff(z[:, 1]) * FPS; ok = low[1:] & low[:-1]; v += list(d[ok])
    return float(np.median(v)) * 1.75 / 1.83 if v else 0.0


if __name__ == "__main__":
    import time; t0 = time.time(); o = {}; ll = leg_length()
    for n in USE:
        q, p = clip(n); sp = walk_speed(q, p); gap = 2 * np.degrees(np.arccos(np.clip(np.abs((q[0] * q[-1]).sum(-1)), 0, 1))).max(); P = fk(q, p); foot = P[:, [rig().index[k] for k in ("ball_l", "ball_r", "foot_l", "foot_r")], 2]
        o[f"{n}/q"] = q.astype("f4"); o[f"{n}/p"] = (p / ll).astype("f4"); o[f"{n}/fps"] = np.float32(FPS); o[f"{n}/loop"] = np.int32(gap < 8); o[f"{n}/speed"] = np.float32(0)
        print(f"{n:18s} {len(q) / FPS:5.2f}s gap {gap:5.1f} v {sp:5.2f} root {np.abs(p[-1] - p[0]).round(2)} low {foot.min():.3f} pelvis {p[:, 2].min():.2f}..{p[:, 2].max():.2f}")
    np.savez(LIB / "moves.npz", **o); print(time.time() - t0)
