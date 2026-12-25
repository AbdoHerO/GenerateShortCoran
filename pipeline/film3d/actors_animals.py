"""Dog, cat and horse with their movements, from mesh2motion's animals: dog.npz, cat.npz, horse.npz + moves_animal.npz (dog), moves_cat.npz, moves_horse.npz.
Same format as the people; the first bone is `hips`; `p` is divided by the height of the highest joint (what the engine uses when there is no pelvis)."""
import io
import json

import numpy as np
from PIL import Image

from actors_base import ANIM, LIB, YUP, Rig, matq, qinv, qmul, qnorm, qrot, read_glb

FPS = 24.0
ANIMALS = {"dog": ("fox_variations_dog", .66, "fox_animations_", "moves_animal"), "cat": ("fox_variations_cat", .34, "fox_animations_", "moves_cat"), "horse": ("horse_model", 2.05, "horse_animations_", "moves_horse")}
USE = {"dog": "walk trot run idle idle-alert sit sleep sneak bark howl shake-off scratch-ear fetch".split(), "cat": "walk trot run idle idle-alert sit sleep sneak jump scratch-ear".split(), "horse": "walk trot run idle eating sleep turn-left turn-right rear".split()}
ONCE = {"jump", "turn-left", "turn-right", "rear", "howl", "shake-off", "fetch", "scratch-ear", "bark"}


HEAD = {"dog": .74, "cat": .66, "horse": 1.0}                     # natural proportions instead of the big heads of the models


def tone(im, name):
    """Quiet natural coats: a grey-brown dog, a dark bay horse; the cat is one dark colour without a drawn face."""
    a = (np.asarray(im, float) / 255) ** 2.2; l = (a @ [.2126, .7152, .0722])[..., None]; k, tint, g = {"dog": (.30, (.62, .52, .43), 1.0), "horse": (.45, (.34, .27, .23), 1.0)}[name]; a = np.clip((l + (a - l) * k) ** g * tint, 0, 1); return Image.fromarray((a ** (1 / 2.2) * 255).astype("u1"))


def small_head(name, X, JJ, W, rest, bones, par):
    h = bones.index("head"); on = {h}
    for i in range(len(bones)):
        q = i
        while q >= 0 and q != h: q = par[q]
        if q == h: on.add(i)
    k = HEAD[name]; c = rest[h, :3, 3].copy(); w = (W * np.isin(JJ, list(on))).sum(1)[:, None]; X = X * (1 - w) + (c + (X - c) * k) * w
    for i in on: rest[i, :3, 3] = c + (rest[i, :3, 3] - c) * k
    return X, rest


def animal(name):
    """-> writes <name>.npz; the model's own rest pose, facing -y, the paws on the floor."""
    f, height, _, _ = ANIMALS[name]; path = ANIM / "animal" / f"{f}.glb"; j, acc, views = read_glb(path); R = Rig(path); m = [(n, p) for n in j["nodes"] if "mesh" in n for p in j["meshes"][n["mesh"]]["primitives"]]; X, N, U, JJ, W, I = [], [], [], [], [], []; k = 0
    ib = acc(j["skins"][0]["inverseBindMatrices"]).reshape(-1, 4, 4).transpose(0, 2, 1); bind = np.linalg.inv(ib); up = np.eye(4); up[:3, :3] = YUP; skin = np.array(R.skin_order); G = np.tile(np.eye(4), (len(R.names), 1, 1)); G[skin] = up @ bind
    for n, p in m:
        a = p["attributes"]; X.append(acc(a["POSITION"]).astype(float) @ YUP.T); N.append(acc(a["NORMAL"]).astype(float) @ YUP.T); u = acc(a["TEXCOORD_0"]).astype(float); u[:, 1] = 1 - u[:, 1]; U.append(u); JJ.append(skin[acc(a["JOINTS_0"]).astype(int)]); w = acc(a["WEIGHTS_0"]).astype(float); W.append(w / w.sum(1, keepdims=True)); i = acc(p["indices"]).reshape(-1, 3).astype(int); I.append(i + k); k += len(X[-1])
    X, N, U, JJ, W, I = map(np.concatenate, (X, N, U, JJ, W, I)); keep = [i for i, n in enumerate(R.names) if n != "root"]; at = {b: i for i, b in enumerate(keep)}; JJ = np.vectorize(lambda b: at.get(b, 0))(JJ); par = np.array([at.get(R.parents[b], -1) for b in keep], "i4"); rest = G[keep]
    for i in range(len(rest)): u_, _, v_ = np.linalg.svd(rest[i, :3, :3]); rest[i, :3, :3] = u_ @ v_
    X, rest = small_head(name, X, JJ, W, rest, [R.names[b] for b in keep], par)
    s = height / (X[:, 2].max() - X[:, 2].min()); z = X[:, 2].min(); X = (X - [0, 0, z]) * s; rest[:, :3, 3] = (rest[:, :3, 3] - [0, 0, z]) * s; img = j["images"][j["textures"][j["materials"][0]["pbrMetallicRoughness"]["baseColorTexture"]["index"]]["source"]]; im = Image.open(io.BytesIO(bytes(views[img["bufferView"]]))).convert("RGB"); im = im.resize((min(im.width, 1024), min(im.height, 1024)), Image.LANCZOS if im.width > 64 else Image.NEAREST); (LIB / "tex").mkdir(parents=True, exist_ok=True); name != "cat" and tone(im, name).save(LIB / f"tex/{name}.png")
    parts = [dict(name="body", first=0, count=len(I), tex=f"tex/{name}.png" if name != "cat" else None, col=[1.0, 1.0, 1.0] if name != "cat" else [.030, .029, .030], rough=.85, kind="cloth", cutout=False)]
    np.savez_compressed(LIB / f"{name}.npz", pos=X.astype("f4"), nrm=(N / np.linalg.norm(N, axis=1, keepdims=True)).astype("f4"), uv=U.astype("f4"), joints=JJ.astype("u1"), weights=W.astype("f4"), idx=I.astype("u4"), parts=np.array(json.dumps(parts)), bones=np.array(json.dumps([R.names[b] for b in keep])), parents=par, rest=rest.astype("f4"), height=np.float32(X[:, 2].max()))
    return len(X), len(I), float(X[:, 2].max()), im.size


def moves(name):
    from actors_look import load, skin
    f, _, pre, out = ANIMALS[name]; A = load(name); base = Rig(ANIM / "animal" / ("fox_skeleton.glb" if pre.startswith("fox") else "horse_skeleton.glb")); keep = [base.index[b] for b in A["bones"]]; o, rows = {}, []; hi = base.p[keep][:, 2].max() - min(base.p[keep][:, 2].min(), 0); leg = A["rest"][:, 2, 3].max()
    for n in USE[name]:
        q, p, _ = base.clip(ANIM / "animal" / f"{pre}{n}.glb", FPS); q = qnorm(qmul(q, qinv(base.q)[None]))[:, keep]; p = (p[:, keep[0]] - base.p[keep[0]]) / hi; loop = n not in ONCE
        for i in range(1, len(q)): s = (q[i] * q[i - 1]).sum(-1) < 0; q[i][s] *= -1
        foot = []; z = []
        for i in range(len(q)): x, _, P = skin(A, q[i], p[i] * leg); z.append(x[:, 2].min()); foot.append(P[[A["bones"].index(b) for b in A["bones"] if "foot" in b or "toe" in b]])
        p[:, 2] -= (min(z) + .002) / leg; F = np.array(foot); d = np.diff(F[:, :, 1], axis=0) * FPS; low = (F[1:, :, 2] < np.percentile(F[:, :, 2], 25, axis=0)) & (F[:-1, :, 2] < np.percentile(F[:, :, 2], 25, axis=0)); sp = float(np.median(d[low])) if n in ("walk", "trot", "run", "sneak") else 0.0
        if loop and len(q) > 2: q, p = q[:-1], p[:-1]
        o.update({f"{n}/q": q.astype("f4"), f"{n}/p": p.astype("f4"), f"{n}/fps": np.float32(FPS), f"{n}/loop": np.int32(loop), f"{n}/speed": np.float32(max(sp, 0))}); rows.append((name, n, len(q) / FPS, int(loop), sp, min(z), max(z)))
    np.savez(LIB / f"{out}.npz", **o); return rows
