# Story films (16:9): the engine and its file formats

Owner request 2026-12-25: recorded voice-overs of stories (horror, crime, mystery, comic; never political) become desktop films for YouTube's
Videos tab, in the look of the prophet films (places rendered in Blender), combined with our other styles. New here: **real 3D actors who move**.

    Blender (Cycles)                 pipeline/film3d/sets/*.py   -> data/film3d/plates/<set>/<shot>/   places as layers with depth, one light = one picture
    Blender (MakeHuman, CC0)         pipeline/film3d/actors.py   -> data/actors3d/lib/                  dressed faceless people + their movements
    film scripts (python)            pipeline/film3d/films/<id>.py                                      shots: camera, actors, lights, focus, sounds
    native renderer (moderngl, EGL)  pipeline/film3d/engine.py   -> frames -> ffmpeg                    1920x1080, 24 fps, no browser

Python for everything here: `data/plates3d/_bvenv/bin/python` (bpy 5.0.1, numpy, scipy, pillow, OpenEXR, moderngl on llvmpipe). Metres, seconds, degrees; **z up, an actor
faces -y at yaw 0, his left hand is +x**. All media, libraries and renders stay in `data/` and `out/` (git-ignored); only code and texts are committed.

## Actors: `data/actors3d/lib/`
`<actor>.npz`: `pos` f4 (N,3) rest pose, `nrm` f4 (N,3), `uv` f4 (N,2), `joints` u1 (N,4), `weights` f4 (N,4), `idx` u4 (M,3), `parts` = JSON string: list of
`{"name", "first", "count" (triangles in idx), "tex": "<file>.jpg|png" or null, "col": [r,g,b] linear, "rough": 0..1, "kind": "skin|cloth|hair|leather", "cutout": bool}`,
`bones` = JSON string: list of names, `parents` i4 (B), `rest` f4 (B,4,4) global rest matrices (column vectors, `M @ v`), `height` f4.
At most 30 000 vertices an actor, textures at most 1024 px. One skeleton for everybody: the 65 bones of mesh2motion's human (`pelvis`, `spine_01`..`03`, `neck_01`, `head`,
`clavicle_l`, `upperarm_l`, `lowerarm_l`, `hand_l`, fingers, `thigh_l`, `calf_l`, `foot_l`, `ball_l` ...), in every actor in the same order.

`moves.npz`: for each movement `<name>` (the file names of mesh2motion, `walk-stealth`, `sitting-idle` ...): `<name>/q` f4 (F, B, 4) = the turn of every bone from the
rest pose in MODEL space, as a quaternion (x, y, z, w): global rotation of bone b = q[f, b] * rest rotation; `<name>/p` f4 (F, 3) = the way of the pelvis from its rest place, divided by
the leg length of the source; `<name>/fps`, `<name>/loop` (0/1), `<name>/speed` f4 (metres a second for a man of 1.75 m, 0 when he stays in place). The engine puts it on any actor:
bone positions follow from the parents, the lengths of the actor are kept.

## Speed: who gets the processor
The kernel groups processes by session (`/proc/sys/kernel/sched_autogroup_enabled` = 1): `nice` only counts **inside** one session, so eight jobs in the
background each take an eighth, whatever their nice. Give a whole job its place with `echo 12 > /proc/<pid>/autogroup` (19 = last, -20 = first). On 25 Dec
2026 this made the drawing and the baking three times faster. Order: drawing -8, baking -6, looks 0, transcription and voice cleaning 10 to 19.

## How the drawing was made faster (25 Dec 2026)
Measured per frame on this machine (no graphics card, 4 processors): place 0.55–0.7 s, people 0.15–0.45 s, effects of the lens about 0.45 s. What helped:
- `few()`: the relief of a layer is a mesh of big cells where the depth is even and small cells at edges, in place of one 5-pixel grid (−0.25 s).
- `Relief`: the layer is drawn block by block; only blocks that the shadow of a person or thing can touch use the program with shadows.
- The soft edge of a shadow is one fixed set of points turned by one angle per pixel (one sine, not eighteen).
Together 35–40 % less work, pictures equal (largest difference of a point 2–11 of 255, under 0.02 % of the points above 8). What did not help: shaders with constants built in, a pyramid of the shadow map.
Compare a changed engine with the old one before using it: same shots, both files, difference of the pixels.

