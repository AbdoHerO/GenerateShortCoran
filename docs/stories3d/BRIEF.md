# Brief: a prophet story as a 3D film (sets in Blender, our light figures on top)

Owner's decisions: 2026-12-22 the mixed style (rich 3D places, our own light figures, **no paid generator, no
Higgsfield**); 2026-12-23 he saw the 27 s test of Part 2 and asked for the whole of «موسى والخضر» in it, published
only when complete. Read first: this file, `docs/CINEMATIC_STORY_SKILLS.md` (the craft: sections 3, 4, 7, 8), then the
approved test `renderer/js/parables/mk_p2_3d.js` with `renderer/js/story3d.js`, `renderer/js/set3d.js`,
`pipeline/plates3d/lib3d.py` and the set `pipeline/plates3d/coast.py`. All six parts must look like ONE film.

## What stays from the 2D version, what changes
- **Same story data, voice and times**: `data/story_movie/musa_khidr_p<N>/render_data.json` (narration pieces, recited
  words with times, `story.timeline`, cards). Take every time from it in code; never type a time you guessed.
- **Same reviewed staging**: the header of `renderer/js/parables/mk_p<N>.js` lists the reviewed shots and the PICTURE
  RULES of that part (what is drawn, what is not, who is there). Keep that staging and those rules. Improve only the
  craft: a real place, a camera that travels, focus pulls, light, transitions with a cause, acting of the lights.
- New scene file `renderer/js/parables/mk_p<N>_3d.js`. Do not touch the 2D files `mk_p<N>.js`: drafts use them.

## Absolute picture rules (CLAUDE.md §5 and the guide's section 3 also apply)
- Musa عليه السلام is a PROPHET: only the blue labelled light `light('musa', ...)`. al-Khidr: only the green
  `light('khidr', ...)` (his name alone). Yusha' bin Nun: only the green `light('yusha', ...)`, in Parts 1 and 2 only.
  Never a body, hand, shadow, silhouette or back view for them. A name is never covered or cut while its light is in focus
  or alone on screen, and is never hidden by grass or the text box.
- Other people only where the part's rules allow it (Part 3: three faceless sailors; Part 5: three faceless villagers):
  adult men, sprites of `people3d.js`, **used only after the owner has approved the sample**. No women, no children.
- Part 4: the boy, the other boys and the act are NEVER drawn or suggested; the film holds the calm sea. Part 6: no people
  at all (no king, soldiers, parents, orphans).
- Nothing for Allah: no light, ray, ring or glow from the sky; calm, unchanged picture at His Name. Nothing of the unseen.
  No violence, nobody hurt. Nothing from a later time (mosque, minaret, dome, crescent, book, modern tool).
- Nothing invented: every object has a source in the verse, Al-Muyassar or the reviewed staging. When unsure, draw less.
- No text in a scene except the name labels. No religious text in any file you write.

## The toolkit
Blender python: `BP=data/plates3d/_bvenv/bin/python` (`bash pipeline/plates3d/setup.sh` once per container).
- **A set** = `pipeline/plates3d/<set>.py` (see the docstring of `lib3d.py`: SHOTS, MARKS, ground, build(s), SKY, SEA, GRID).
  Layers: `back` = floor + sea + far land (always first), `front` = grass (it sways), any other name for objects; a thing
  that must move by itself (a ship) gets its own layer. A variant (another hour, more cameras) is a small module that
  imports the base set: `import coast; from coast import *; SHOTS = {...}; build = lambda s: coast.build(s, SHOTS, sun=..., hdr=...)`.
- **Quick looks** (5–15 s each, run freely): `$BP -I pipeline/plates3d/render3d.py look <set> <out_dir> [shot ...]`. Judge the
  framing here. White posts = MARKS = where the lights will stand.
- **Full layers** (2–3 min a shot): `bash pipeline/plates3d/heavy.sh $BP -I pipeline/plates3d/render3d.py plate <set> [shot ...]`,
  in the background. ALWAYS through heavy.sh: others render on the same 4 cores. Finished layers are kept; delete
  `data/plates3d/<set>/<shot>/` to redo a shot.
- **Memory**: Blender takes 3.5–5 GB of 15. `render3d.py` waits for its turn by itself (`lib3d.gate`: one plate and one look at a
  time, and enough free memory); any other script that opens Blender must call `lib3d.gate("look")` or `lib3d.gate("plate")` before it
  builds its scene. **Every draft and every browser check beside the queue starts through `bash pipeline/plates3d/draft.sh <command>`** (one at a time on the machine, waits for
  4.5 GB; `MEM_GB=3` before it for a browser): a draft without it stopped the export of a film on 23 Dec. Render looks of several shots in ONE call (the set is built once). A shot is finished only when its `meta.json`
  exists; run a killed plate again, finished layers are kept.
- **More assets**: `python3 -I pipeline/plates3d/fetch_assets.py list model wood` / `model:<id> tex:<id> hdri:<id>`. Poly
  Haven only (CC0). Add what you use to STANDARD.
- **The film**: `film(K, D, { sets, shots })` in `story3d.js`; read its header. `light()`, `talk()`, `onWords()`, `focus`,
  `move`, `under` / `over` (2D drawing with `api.project(worldPoint)`), `grade`.
- One set of cameras serves several shots: a camera can start anywhere within ~0.3 m sideways, ~1.5 m forward and a few
  degrees of its plate. Plan **6–9 plates a part**; give a plate more overscan (up to 1.7 in x) when the shot pans.

## Framing (the text box is fixed)
Subtitle and verse box: y ≈ 1180–1556 (3 lines at most), brand pill y ≈ 1620, title y 250–690 on the cover. So: horizon at
33–40 % of the height, feet of the lights at y ≈ 1000–1130, camera about 1.5–2.4 m above the ground, looking slightly down.
Two lights in a two-shot: 6–7 m from a 56° camera. The lower part of the frame is calm ground.

## Craft (from the owner's four approved samples; the guide has the details)
- Write the part's LOOK line first (4–6 hex, light direction and colour, hour). Each part has its own hour, below.
- The camera moves for a reason and eases at both ends. A new shot every 3–7 s, a wide shot whenever the place changes.
- Focus on the light that speaks, pull to the one who answers on the key word (`focus: { dist, k: 2.5–3.5 }`).
- Act with the lights: lean to listen, flare and turn to object, sink to regret, distance to part; prepare, act, settle,
  hold half a second; never two lights in step.
- Transitions with a cause (3–5 kinds): match cut, whip pan, crane over a crest, dip cut, a change of light. A short dissolve
  is fine inside one place, not between two places.
- One held moment at most, never on a miracle.
- Things in the air make depth: sand blown off a crest, dust, spray, birds.

## From the independent review of Parts 2 and 4 (2026-12-23), for every part
- A name may be cut by the frame only when its light is already soft: before a light walks out, pull the focus away from it.
- One light never covers another light's name while both are sharp. The text box never rises over a name.
- Two places: hard cut, whip, match or light change; never a dissolve in which one light lies on another.
- During a dissolve both shots use the same movement of the lights, so that a name is not doubled.
- Prints on the ground: soft, plain ovals, a little darker than the sand, no bright rim, no foot shape.
- A light swells only while its owner speaks; accepting, listening or agreeing is shown by leaning or rising.
- One continuous exchange of words stays in one place and one hour. No dark cloud, sunbeam or gold light on a word that could be read
  as a verdict from the sky: weather changes slowly and between sentences.
- Look at grass and stones near a light at full size: broken pieces can look like a blade or an object.
- From the review of Part 6: a light never fades out where it stands (it reads as a person vanishing): it walks out, passes behind
  something, or the end card covers it. The picture stays unchanged until His Name is completely recited: check the word's end time.
- No building, tool or season that states more than the text: a king is not a fortress, "they work at sea" is not a fishing net, a wish
  («فأردنا أن ...») is not shown as already fulfilled. No moon with a halo, no sparkle and no `shimmer` sound near a Name.

- The narration has real word times: `narration[i].marks` = [[share of letters before the word, time], ...], heard from the voice by
  `pipeline/story_words.py` (run it once after the voices are made, before `prepare`). Time a picture by them, not by an even fraction
  (that was up to 1.1 s off). The lit text follows them too, and its pages end at a pause of the sentence.
- Who knows what must be right in the picture: a light that is told of something later was not beside it when it happened
  (18:61-63: Musa does not see the fish's way). A thing that has gone does not come back (the fish, the basket).

## Hours and places
| Part | Hour | Places (set) |
|---|---|---|
| 1 | dawn to noon, dusk/night/dawn in the time-lapses, sepia memory | long beach, dunes, the junction (coast), basket and fish by the rock |
| 2 | late morning, then sunset at the end | the junction (coast), reverse to the dunes, beach at sunset |
| 3 | bright morning to golden afternoon | beach with the ship, deck, inside the hull, open sea |
| 4 | clear morning that clouds over, then gold, dusk at the end | beach with the moored ship, open sea, rocky headland, hill path |
| 5 | golden evening to dusk to night | road, village lane with three doors, the leaning wall |
| 6 | night (the speech begins and ends in it), dawn harbour, blue-hour house then morning, morning wall with two days passing | the village street of Part 5 (first and last shot), harbour with the same ship (oars and ropes, no net, no fortress), house with the tree in green leaf at both hours (no moon), the same wall with the chest under it |
The ship (Parts 3, 4, 6) is one model, `ship3d.py`; the wall and houses (Parts 5, 6) one model, `village3d.py`; the junction is
always `coast.py`.

## Working rules
- Touch only your own files, plus your part's entry in `pipeline/story/musa_khidr.json` → `movie.parts[N-1]`: `scene`
  (`mk_p<N>_3d`) and `sfx` (retime them to your shots). Read that file fresh right before writing it, change only your entry, dump
  with `json.dumps(d, ensure_ascii=False, indent=1) + "\n"`. No git: the lead commits.
- After changing the scene name or sfx: `.venv/bin/python -I -X utf8 pipeline/story_movie.py prepare pipeline/story/musa_khidr.json N`.
- Keep every command under a minute or in the background. Never kill a process you did not start.
- **Checks, all needed before you report** (`export CHROME_PATH=/usr/bin/google-chrome`, `R=data/story_movie/musa_khidr_p<N>/render_data.json`):
  1. `node renderer/render.mjs sheet --page parable.html --data $R --from 0.05 --to <end> --n 20 --cols 5 --out out/wip/mk3d_p<N>.png`, and full-size
     stills (`render.mjs stills … --t 0.5,4.6 --out out/wip/…`) of every shot. Look at them; two or three rounds.
  2. `node renderer/tests/set3d_check.mjs --data $R` → SET3D OK.
  3. `node renderer/tests/motion_check.mjs --page parable.html --data $R` → MOTION OK.
- Do not render the full video: the lead does.
- **Report** (short): shot list (time, what we see, camera, transition), LOOK line, sfx, sheet path, everything you were unsure
  about in the picture rules, and what is not done.

## A consequence that no source tells
Before a picture shows what an act led to (water in the ship, a crowd that came, a thing that broke), look for it in the verse and the two
tafsirs; if it is not there, look in the wider tafsirs (`https://api.quran.com/api/v4/tafsirs/<id>/by_ayah/<s:v>`: 14 Ibn Kathir, 15 at-Tabari,
90 al-Qurtubi, 93 al-Wasit, 94 al-Baghawi). Not told, or a report says the opposite: do not draw it. Example: the water through the hole of the
ship (al-Baghawi 18:71: «لم يدخلها الماء»). What a speaker fears or asks is not an event.

## Export speed
`render.mjs video --workers 3` draws the film in three browsers at once and joins the pieces without encoding again; the frames are the
same as in a single run (checked, 48 dB). `story_movie.py render` uses it by default (`RENDER_WORKERS=1` for one browser). It needs about
6 GB and three cores, so run it only through the queue, never beside a Blender render.
