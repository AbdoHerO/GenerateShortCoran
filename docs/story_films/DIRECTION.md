# Directing a story film (16:9): guide for the writer of a film script

One recording = one film for YouTube's Videos tab. The **narrator's voice is the film**; the pictures play the story in 3D like a cinema film. Read this whole page, `ENGINE.md`,
`BENCHMARK.md` §7 and the finished example `pipeline/film3d/films/k02.py` before writing.

## 1. What must never appear (hard rules)
- **People have no faces** (the actors are made so). Women: hair covered, modest clothes; nobody in underwear, no kiss, nothing suggestive. Children never hurt on the picture.
- **Nothing of the unseen is drawn**: no jinn, devil, ghost, angel, no monster, no glowing eyes, no floating figure. Only what the storyteller's surroundings did: a lamp that dies, a door that moves,
  footprints, a shadow without anything exact, cold breath, a sound. A "girl" who turns out to be a jinn in the teller's belief is shown only **from far or behind, as an ordinary covered woman,
  before the reveal**, never at or after it (after it: her voice, the empty place).
- **No gore, no blow that lands, no corpse, no hanging.** Violence is outside the frame: the hand reaches, cut, the sound, the empty place, the curtain. Blood at most as a dark stain on cloth or a letter.
- **No instructions**: no sorcery (no table, no verse numbers, no words of a spell, no ritual), no weapon or poison recipe, no hacking steps. Suicide: never the method or place, better cut the sentence.
- **Religion**: no Quran text on screen, no act of worship acted out (a man may sit beside a sick person while the recitation is heard); nothing for Allah, prophets, angels. Mosque only as a building from outside.
- **Not political**: no leader, party, flag, army, religion or people blamed. Maps: only places of the story, no disputed borders drawn on purpose.
- **Private names** of living people are not written on screen. Historic, public names (Belle Gunness ...) may be.
- **Cut from the voice** (section 3): greetings, "like and subscribe", other channels, advertising, insults, sexual sentences, drugs, how-to, claims about prophets or Allah without a source.
- Nothing on the picture that the voice contradicts. Invented details stay neutral (a lamp, a chair); never an invented fact in a text (date, number, place).

## 2. How the film is told
1. **Hook 0–20 s**: 2–3 sentences of the strongest moment, taken from the recording (never the answer), 3–5 shots of 2.5–5 s. Then the title over a dark, quiet picture (3.5–4.5 s, sound falls away), then the story from its start.
2. Then shots of **5–9 s on average** (never over 14 s), shorter in danger. A cut comes on a new thought of the narrator, about 0.2 s **before** the word (`S(x) - .2`).
3. **Never the same view twice in a row**: change the size (wide / middle / close / object). Good chain: place, person, detail, what he sees, person again.
4. An **insert** (letter, phone, map, screen, newspaper, hand, clock) every 45–75 s, as a real object in the place.
5. Camera: start still, then a slow move (push .1–.5 m, truck .05–.3 m). One move per shot. `hand` .1–.3 normal, .8–1.4 in panic. Push in when it becomes personal, pull back (negative push) when he is alone.
6. Light: every place is dark blue or warm **with one real source** that one sees or could see (lamp, window, screen, fire, moon, headlights). 40–60 % of the frame dark, but the person and what he does are always readable.
   One accent colour per film. Night outside is dark blue, never black.
7. Danger: the viewer sees it before the person (a door ajar behind him, a light that goes out at the end of the corridor). One strong shock at most every 2 minutes; before it take the sound layers away (`silence`).
8. People **do** what the voice says at that moment (sits, opens, runs, digs, turns his head, reads), and they look at something (`look`). Never a shot of a person who only stands while the voice tells an action.
   Two or more people: they face each other, one speaks (`idle-talking`), the other listens (`stand-calm` with a `look`; not `idle-listening` or `confused`: their knees bend and the arm goes behind the head).
   Something carried with both hands (tray, books, box): `bear(actor)` + `Borne(thing, "id")` of `films/k05.py`; never a thing at a fixed place or tied to the back bone: it floats or hangs behind the legs. Look at every carried thing in a large picture.
9. Words on screen: title; `label` (place and time) when the story moves; a key word or a short message exactly as told (number, year, text of a letter); « إعادة تمثيل بالرسوم المتحركة » once near the start. **No running captions**
   (speech recognition makes mistakes; correct every word you write by sense and grammar). Arabic without vowel signs. At most one text at a time, at least 1.6 s on screen.
10. End: the last picture of the story holds, then `end(...)` over a dark quiet place for 14–18 s (YouTube puts its own cards left and right).

## 3. Files of a film
`pipeline/film3d/films/<id>.py` holds everything. The voice is cut first:
```python
CUT = Cut([(416.1, 423.7), .5, (754.4, 768.6), 4.6, (158.2, 624.0), (636.2, 1180.0)], lead=1.6)   # seconds of the RECORDING; a bare number = silence
S = CUT.at                                                                                      # S(163) = second of the film where the recording's second 163 is
```
Cut only between sentences: look at the times in the transcript (`data/podcast/<project>/transcript.json`, words with times in `segments[].words` when present) and leave ~.1 s around the words.
Say every shot's time as `S(x) - .2`, the shot lasts until the next one begins. `FILM = dict(id, audio="data/film3d/films/<id>/voice.wav", clean="data/film3d/voice/<name>.wav", cut=CUT, duration=CUT.duration + tail, shots=[...], over=[texts], sound=[...], grade={...}, look={...})`.

**Shot(t, set, view, cam=Cam(...), actors=[...], things=[...], pics=[...], levels={light group: number | function}, focus=, aperture=, fog=, sound=[...], join="cut" | "dip.6", over=[texts with times of the shot], expose=)**
- `Cam(push, truck, rise, start=(right, up, forward), look=(right, up), zoom=(from, to), hand, roll=(a, b), move=function)`: metres from the camera of the view. Stay within ~.6 m in rooms (the plates are relief, not a full model),
  1–2 m outside; `start` and `zoom` make a second framing from the same view (zoom .6 = closer). Check the borders of the frame for black.
- `Actor(name, at=(x, y), face=deg, do="move" | [(time, move, (x, y) to walk to | {"face": deg}), ...], look=(x, y, z) | "camera" | [(t, point | None), ...], hold={"hand_r": ("phone", None)}, id=, lift=, tint={part: (r, g, b)})`.
  face 0 = towards -y, 90 = +x, 180 = +y, -90 = -x. Movements with their speeds: `docs/story_films/ASSETS.md`.
- `Thing(name, at, rz, tilt, on=(actor id, bone, matrix), pics={"face": picture}, tint)`: phone, letter, envelope, note, book, door, cup, lantern, torch, suitcase, chairs ... (`props.py`; `ls data/actors3d/lib`). `at`, `rz`, `tilt` may be functions of the time: a door that opens is `rz=keys((0, 0), (1.2, 95))`. A sheet lying on a table: `tilt=(-90, 0)`.
- `Pic(function or file, on="screen name" | at/size/rz/tilt, emit=)`: see `pictures.py` (terminal, message, phone, window98, letter, struck, sums, world map, newspaper).
- Light curves: `flicker, failing, fire, tv, lightning, keys, noise`. `levels` left out = 1.
- Sounds: beds (from, to, gain) `hum servers tension sea insects city train tv drips forest horse wind night fire car rain room crowd dread`; events (at, length, gain) `typing beep glitch power_down power_up tick paper sting cloth switch digging splash breath steps_gravel steps_wood run cat birds keys chair cry bell_shop gun coins horn low_hit reverse camera knock door door_slam steps heartbeat thunder dog engine_start brakes glass phone whoosh boom riser silence`.
  Always a quiet bed that belongs to the place (gain .5–.8) + the sound of what one sees. Keep them low: the voice is first. No music exists and none may be added.

## 4. Places: `pipeline/film3d/sets/<name>.py`
Look at the finished ones first (`ls pipeline/film3d/sets`), use them again **with other light and view** where the story allows, and build what is missing with `kit.py` (window, curtain, blinds, doorway, shelf, books, screen, crt, keyboard, rack, grave, scatter, field, slab)
and models of Poly Haven (names in `docs/story_films/MODELS.md`; `s.put(model, x, y, z, rz=, h=height in metres)`; always check the real size).
- A place = `SHOTS` (views), `PROBES` (points where people stand: the light for them is measured there), `EXPOSURE`, `FLOOR`, `build(s)`. 2–4 views of 1.2–1.3 overscan each: one wide, one close, one of the detail.
- Each light has its **group**, so the film can dim, colour and flicker it: keep 2–4 groups.
- Order: `pipeline/film3d/lk.sh <set> <view> --clay` (4 s: forms and framing) → `pipeline/film3d/lk.sh <set> <view>` (20 s: light) → look at the picture, correct → only then `python3 pipeline/film3d/bake.py add <set>` (one waiting line for everybody, 1–4 minutes a view; `bake.py list`).
- The place must look lived in: something on every table and wall, dirt, things that lean; never an empty box.
- Things that move or that people hold are **not** in the place: they are `Thing`s.

## 5. Checks before the film is drawn
`BP=data/plates3d/_bvenv/bin/python`: `$BP -X utf8 pipeline/film3d/build.py check <id>` must print CHECK PASSED; `build.py sheet <id> out.jpg --shots 0-11` and **look at every shot**: person readable? feet on the floor, seat on the chair, hands on the thing? black at the borders?
does the picture show what the voice says at that second? anything of section 1? Correct, look again. Only the director starts `build.py frames` (the machine has 4 processors: at most one Blender and one sheet at a time per person, never `frames`).

## Lessons of the first film (k02): check these on every sheet
1. **Two people talking must face each other.** `face` of A towards B = `degrees(atan2(dx, -dy))` with `(dx, dy) = B - A` (0 = towards -y). Someone "facing the camera" in a view that looks towards -y has face ≈ 180.
2. **Heads.** A standing person needs about 4 m in a view that looks down at a desk or a bed; nearer than that the head is cut off: let them sit, or use a level view.
3. **What is read must be sharp and big.** A screen, letter or phone that carries a message: `focus` = its real distance, and it fills at least a third of the width (a view of its own: `mid` in hacker_room; `ph()` in k02 for phones).
   A letter that somebody finds is already written (`t0=-9`), it does not type itself.
4. **The same framing at most three times in ten minutes.** Give a place that is used often 5–6 views (face from the front, hands, over the shoulder, wide, detail).
5. **Darkness.** On the sheet the person and what they do must be seen at once; else `expose=1.4–1.8` or more lamp. A shot whose mean is under 5/255 is reported as DARK.
6. **Map labels** need room: the point at least 15 % from the edge.
7. The hour on phones and clocks follows the story.
8. `build.py names <film>` (seconds, no places needed) finds a movement, thing, grip or person that does not exist; run it after every change.
9. **Everyone who sits needs a seat in the picture** (a chair as `Thing`, or a bench of the place), at the height of the movement.
10. **No thing from another time.** A smartphone on a desk of the 1990s, a flat screen in 1908: look at every `Thing` with the year of the scene in mind.
11. **Close faces:** aim a little beside the head (`aim=(.24, 0)`), so that the back of the head stays in the picture, and keep the light on the face soft (a screen ≤ .5): there is no face, only a form, and too much light makes it a white patch.
12. **A dark establishing shot** still needs a rim of light on the person: more moon or street light, not more lamp.
13. **Cut the voice in the breaths.** After the cut list is written: `build.py voice <film>`, then `pipeline/film3d/hear.py <film>` (python with faster_whisper) prints
    every cut that lies inside a word or on a loud sound. Move the cut into the quiet place; a negative number between two pieces lets two breaths overlap.
14. **A place outside a window has a layer of its own** (`s.layers["street"] = …`, end of `sets/cafe_window.py`): else the window frame and the curtain tear when the camera moves.
15. **`focus` as a number is the distance at the start of the shot**; the sharp plane stays there when the camera pushes in. For small things (a screen, a letter) give the point: `focus=(x, y, z)`.
16. **The camera leaves the picture's place: how far?** After the places are baked run `tear.py <film> --fix`: it finds the shots where the picture is pulled out like rubber or
    ends in black, shortens the way of the camera and narrows the lens instead. Then look at those shots again: somebody may now be hidden behind a trunk or a pillar.
17. **Fog hides more than one thinks.** `haze` .03–.05 for a thick fog in a forest, .06 at most; people 6 m away must keep their colours, and moonlight (`moon` .7–.95) gives them an edge.
18. **A face against a window** gets light back from the room (`look=dict(bounce=.07)`, the default); more for a dark face in a bright picture, 0 for a pure silhouette.
19. **Seats:** the hip 25 cm behind the front edge of the sofa, or the shins disappear in it; a book on the lap lies 6 cm above the thighs.
