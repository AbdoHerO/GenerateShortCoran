# Horror stories («قصص رعب»): how to direct the long desktop films

Owner request 2026-12-24: six recordings of a storyteller, 24 to 39 minutes each → one **desktop film (16:9) per recording** for
YouTube's Videos tab, no reel. Ids `j01`–`j06`. Everything in `CINEMATIC_STORYBOARD.md` and `STORIES_STORYBOARD.md` applies, except the reel;
this page adds what a long, frightening film needs.

## 1. What frightens is what is not seen
- **Jinn, ifrits, devils and ghosts are never drawn**, not as a monster, a shape, eyes, a silhouette or a glow with a form. Show what they *do* and what
  they leave: a lamp that dies, a door that opens alone, a cup that slides, footprints that appear one by one (`footprints`), a fire that leans, a cat
  that stares at an empty corner, a car that will not start, the edge of the light where nothing stands, a person who looks at something we do not see.
- **When the story gives it a human form** (a passenger, a guest, an old woman), stage that person as the teller saw them then: an ordinary faceless
  person of the catalogue, far, half in the dark, very still, turned away. Never a deformed body, never goat legs, never blood: at the word that reveals
  it, cut to the witness who steps back (`startle`, `wide`), to the lamp, to the empty road.
- **A disappearance** is an empty place where somebody stood a second ago: same framing, same light, `hide` between two shots.
- Never a fight with it, never a possession acted out (no convulsions): the family at the door, the lamp, the glass of water, the reader's chair seen from behind.
- Ruqyah, Quran, adhkar, adhan: heard, not captioned (`no_captions`), no act of worship drawn; the light becomes warm and steady.

## 2. The curve of a 30-minute film
1. **0–20 s, the hook:** the most frightening *promise* of the story, taken from its own beginning; never a man standing.
2. **Normal life** in warm light first: the viewer must like these people and know the place (its door, its lamp, its road) before it changes.
3. **Small wrong things**, one per minute or two: a sound, a lamp, a missing footprint. The light goes down one step each time and does not come back entirely.
4. **Every fright is prepared:** a held shot of 4–6 s where almost nothing moves, slow `drift: "in"`; then the event on the exact word: `cut` or `whip`, `light`, `startle`,
   `shake_screen` (0.2–0.4 s). At most one strong shock every two minutes; between them, let the viewer breathe (a glass of tea, dawn, a joke of the teller).
5. **The end** answers the first image: the same place by day, or empty. Hold it 4 s or more.

## 3. Light
Night is dark blue and readable, never black: `light` 0.45–0.75 with one or two warm sources in the picture (lamp, lantern, fire, a lit door, car headlamps, moon).
`light` below 0.35 only for the seconds of a shock.
**`fear`** (scene field `"fear": 0.3` and beat `{"at", "do": "fear", "to": 0.7, "dur": 3}`, 0–1): the dark closes in from the edges and breathes, the colours turn cold, mist crawls over the ground.
0 in normal life, 0.2–0.4 when something is wrong, 0.5–0.7 in the frightening scenes, up to 1 for a few seconds only. With `fear` over 0.5 keep `light` at 0.7 or more, or nothing can be read.
**A lamp that flickers** = three to five `light` beats within a second (1 → 0.35 → 0.9 → 0.3 → 1, `dur` 0.05–0.12). **Lightning** = `light` 1.3 for 0.08 s and back, then `thunder` 1–2 s later.
Cars, pickups and buses with `"state": 1` have their headlamps on: they light the road at night; `state` 0 = the engine is off. In the 2.5D style a car has a `look`: `taxi` (yellow, a lamp on the roof), `white`, `red`, `black`, or none (grey-green); it is 880 units long
and 340 high: people who get in or out stand in front of its doors (its x −190 to +120), 0.1 to 0.3 nearer than it (car at depth 0.6, person at 0.3). Faces are always turned away or without features. Use `fog`, `dust`, `embers`, `motes`, `leaves` sparingly: one per scene.

## 4. 150 to 250 scenes without repeating
- A scene lasts 5–18 s (up to 24 s when a held shot is the point). Listen to the pace of the voice: fast events = short scenes, description = long slow ones.
- The same place returns many times: every time another corner, side, distance, hour, foreground object (`depth: -1`) or height of the light. Never the same
  composition twice within ten scenes.
- When the teller comments, repeats himself or greets the listeners, do not illustrate the words: stay with the story (the road goes on, the fire burns down, the friend waits).
- **The teller himself is never shown.**
- People keep `kind` and `look`, places keep their furniture, objects keep their place from scene to scene. What was dropped stays on the floor.
- **For these films the 2.5D style has more:** the places `fort`, `cell`, `shelter` (catalogue), and for men the `look` 5 (soldier: olive uniform, red beret), 6 (shirt and
  trousers: the ordinary man of a modern city) and 7 (officer with a peaked cap). Soldiers of one group are told apart by depth, pose and what they hold.
- The desktop frame is wide (x −420 to 1500): put depth and life at the edges (palms, tents, parked cars, rocks, neighbours), and in the frightening scenes leave one side
  empty and dark on purpose.

## 5. Sound (`"sound"` in the storyboard, story time)
The film gets a quiet bed under the voice, made by `pipeline/tales_sound.py` (synthesised here: no music, no samples of others). The writer lists cues:
`{"at": 12.4, "to": 58.0, "kind": "wind", "gain": 0.6}` for beds (`to` = where they end) and `{"at": 61.2, "kind": "knock", "gain": 0.8}` for events. `gain` 0–1.
- **Beds:** `wind`, `night` (crickets), `fire`, `car` (engine from inside), `rain`, `room` (a low hum of a silent house), `crowd` (far voices without words), `dread` (a very low rumble that tightens).
- **Events:** `knock`, `door` (creak), `door_slam`, `steps` (`dur`), `steps_sand` (`dur`), `heartbeat` (`dur`), `thunder`, `dog` (far), `engine_start`, `engine_fail`, `brakes`, `glass`, `phone`, `whoosh`, `boom` (a deep hit for a shock), `riser` (`dur`: tension that grows and stops exactly at `at` + `dur`), `silence` (`dur`: every bed goes away).
- One or two beds at a time, 3 to 6 events a minute at most, exactly on the word or in the pause after it; never over a word that matters. The strongest effect is `silence` before a shock.

## 6. Respect
No mocking of a people, a city or a dialect (the stories speak of Iraqis, Yemenis, Syrians, Saudis). Soldiers: uniforms and tents, no weapon in use, nobody hurt. No named family or tribe in a label.
The film says « a story as it was told », it does not claim that it is proven.
- **Moon:** the night sky of every 2.5D place already has its moon; never add the prop `moon` (the gate refuses it). A `lantern` can be carried (`held_by`, `hold`) in the 2.5D style.
- **The set `car` in the wide 2.5D films is a saloon car with two rows** (a lorry's cab when the film has a `truck`, the old minibus when it has a `bus`): the driver at x 830; the
  passenger beside him at x 712, `depth` -0.06 (nearer to us); on the back seat x 505 and, nearer, x 400 with `depth` -0.06. These places replace 250, 540 and -40 of the older guides.
  A bag on the back seat: x 470, y 140. The film's props decide the colours: a `car` with `look: "taxi"` anywhere = a yellow taxi with a lit sign. `"variant": {"lamp": 0..1}` = the small
  lamp in the roof at night (0.55 when nothing is said).
- **A town without electricity:** `mood: "blackout"` (2.5D only) = the same night with no window and no lamp post lit; `{"do": "mood", "to": "blackout", "dur": 0.1}` puts the lights of a whole
  street out on the word. Lanterns, fires, phones and headlights still shine. Give `light` 0.85 or more.
