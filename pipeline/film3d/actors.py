"""The actors of the story films: dressed, faceless people, three animals, and their movements -> data/actors3d/lib/ (format: docs/story_films/ENGINE.md).

  BP=data/plates3d/_bvenv/bin/python
  $BP -I pipeline/film3d/actors.py list [actor]                       who exists; with a name: its parts, colours, size
  $BP -I pipeline/film3d/actors.py build [actor ...]                  makes the people (all without names) and their colour variants; 5 s to 2 min each, the cloth is simulated once
  $BP -I pipeline/film3d/actors.py variant <new> <of> part=#rrggbb ... [height=1.80] [skin=olive]
                                                                      the same person in other colours: a second (parts: see `list <of>`; skin: light pale warm olive brown dark)
  $BP -I pipeline/film3d/actors.py moves [movement ...]               moves.npz (all, or only the named ones again); prints seconds, loop, speed and the lowest point of the feet
  $BP -I pipeline/film3d/actors.py animals                            dog, cat, horse + moves_animal.npz (dog), moves_cat.npz, moves_horse.npz
  $BP -I pipeline/film3d/actors.py check                              every npz against ENGINE.md: size, weights, bones, textures, holes in the numbers
  $BP -I pipeline/film3d/actors.py look <out.jpg> <actor:move:seconds[:yaw[:body|head|top|low|hand|handr]]> ...   a lit contact sheet of the finished files

How it works. Bodies: MakeHuman's base mesh and targets (CC0), read directly (actors_base.py), shaped by age, weight, build; the front of the head is replaced by one smooth
surface (actors_body.py `faceless`). Clothes: MakeHuman's and CC0 packs fitted by their own binding, recoloured by part; what no pack has (hoodie, djellaba, thobe, abaya, coat,
dress, scarves, caps, waistcoat) is modelled here on the body and falls once as cloth in Blender (actors_wear.py, actors_cloth.py; results in data/actors3d/_cloth). Movements:
mesh2motion (CC0) on the common skeleton plus our own quiet ones (actors_moves.py). Who wears what, and the colour variants: actors_people.py.
Always: `nice -n 5`, one Blender at a time. Sources in data/actors3d/src and anim, their authors and licences in docs/story_films/ASSETS.md."""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import numpy as np                                                                    # noqa: E402

from actors_base import LIB                                                           # noqa: E402


def info(name):
    z = np.load(LIB / f"{name}.npz"); P = json.loads(str(z["parts"])); g = lambda c: "#" + "".join(f"{int(round(255 * min(1, max(0, 12.92 * v if v <= .0031308 else 1.055 * v ** (1 / 2.4) - .055)))):02x}" for v in c)       # noqa: E731
    from actors_people import level
    print(f"{name}: {len(z['pos'])} vertices, {len(z['idx'])} triangles, {float(z['height']):.2f} m high"); [print(f"   {q['name']:16} {g([v * level(q) for v in q['col']])}  {q['kind']:8} {q['tex'] or ''}") for q in P]


def check():
    import actors_body as ab
    bad = 0
    for f in sorted(LIB.glob("*.npz")):
        z = np.load(f); e = []
        if "pos" not in z.files:
            if f.stem.startswith("moves"):
                for n in sorted({k.split("/")[0] for k in z.files}):
                    q = z[f"{n}/q"]
                    if not np.isfinite(q).all() or np.abs(np.linalg.norm(q, axis=-1) - 1).max() > 1e-3 or len(z[f"{n}/p"]) != len(q): e.append(n)
                print(f"{f.stem:16} {len({k.split('/')[0] for k in z.files})} movements {'BAD ' + str(e) if e else 'ok'}"); bad += bool(e)
            continue
        if "weights" not in z.files: continue
        P = json.loads(str(z["parts"])); B = json.loads(str(z["bones"])); w = z["weights"]
        if not all(np.isfinite(z[k]).all() for k in ("pos", "nrm", "uv", "weights", "rest")): e.append("numbers")
        if len(z["pos"]) > 30000: e.append(f"{len(z['pos'])} vertices")
        if np.abs(w.sum(1) - 1).max() > 1e-3: e.append("weights")
        if z["joints"].max() >= len(B) or z["idx"].max() >= len(z["pos"]): e.append("indices")
        if "pelvis" in B and B != list(ab.rig().names): e.append("bones")
        if sum(q["count"] for q in P) != len(z["idx"]): e.append("parts")
        if np.abs(np.linalg.norm(z["nrm"], axis=1) - 1).max() > .05: e.append("normals")
        e += [q["tex"] for q in P if q["tex"] and not (LIB / q["tex"]).exists()]; bad += bool(e)
        if "pelvis" in B or f.stem in ("dog", "cat", "horse"): print(f"{f.stem:16} {len(z['pos']):6} vertices  {float(z['height']):.2f} m  {'BAD ' + ', '.join(e) if e else 'ok'}")
    return bad


def main(a):
    if not a or a[0] in ("-h", "--help", "help"): print(__doc__); return 0
    c, a = a[0], a[1:]
    if c == "look": import actors_look; actors_look.sheet(a[0], a[1:], 400, 480, 5); print(a[0]); return 0
    if c == "check": return check()
    if c == "moves":
        import actors_moves
        for r in actors_moves.build(only=set(a) or None): print("%-20s %5.2f s  loop %d  %.2f m/s  feet %.3f .. %.3f" % r)
        return 0
    if c == "animals":
        import actors_animals as aa
        for n in aa.ANIMALS: print(n, *aa.animal(n)); [print("   %s %-12s %5.2f s  loop %d  %.2f m/s  lowest %.3f .. %.3f" % r) for r in aa.moves(n)]
        return 0
    import actors_people as ap
    if c == "list":
        if a: [info(n) for n in a]; return 0
        for n, f in ap.PEOPLE.items(): print(f"{n:16} {(f.__doc__ or '').strip().splitlines()[0] if f.__doc__ else ''}  variants: {', '.join(v for v, q in ap.VARIANTS.items() if q[0] == n) or '-'}{'' if (LIB / (n + '.npz')).exists() else '   (not built)'}")
        return 0
    if c == "build":
        for n in a or ap.PEOPLE: print(n, *(ap.build(n) or ()), flush=True)
        return 0
    if c == "variant":
        k = dict(q.split("=", 1) for q in a[2:]); h = k.pop("height", None); ap.variant(a[0], a[1], k, float(h) if h else None); info(a[0]); return 0
    print(__doc__); return 2


if __name__ == "__main__": sys.exit(main(sys.argv[1:]))
