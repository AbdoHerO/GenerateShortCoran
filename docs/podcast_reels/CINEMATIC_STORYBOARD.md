# How to write a cinematic storyboard

Everything a writer needs is in this one file. One JSON per clip: `podcast/<project>/storyboard/<clip>.json`. It is a
**short film directed on the guest's voice**: he tells the idea, the picture tells a story.

Get the clip's words with their times: `.venv/bin/python -I -X utf8 pipeline/podcast_brief.py <clip> …`
Check until it prints PASSED: `.venv/bin/python -I -X utf8 pipeline/podcast_verify.py <clip>`

## 1. Direct it like a film
1. **Find the story first.** Who is it about, what do they want, what changes? One or two characters the viewer can follow
   from the first shot to the last. When the guest tells a story, stage that story. When he explains an idea, invent a tiny
   everyday story that shows it, without adding claims he does not make.
2. **The first second is an event:** a door opens, a glass falls still, someone turns. Never a person just standing.
3. **Each sentence gets its picture at the moment it is said.** Cut on the word that carries the meaning.
4. **Change the framing every 3–6 s** (`shot`): `wide` shows where we are, `full` the bodies, `medium` a feeling or a talk,
   `close` a decisive moment, `detail` an object that matters (a phone ringing, a key, a plant). Go wide when the place
   changes, close when it hurts or when it becomes clear.
5. **Let objects carry the idea:** a plant that dries and flowers again, a bag that gets heavier, a lamp that goes out, a
   door that stays half open. Give the object a `state` that changes with the words, and bring it back at the end.
6. **Moods are the emotional line:** `cold`, `gray`, `dim` for distance or a wrong idea; `warm`, `dawn` for a good ending;
   `night`, `dusk` for a heavy or quiet moment. Change them on the sentence that turns the story.
7. **People act on each other:** give, turn away, come back, walk together, wait. Anticipate: look, then move.
8. **One strong moment per film may be slowed** (`slow`): the world hangs while the camera pushes in. Not in every film.
9. **End on one clear image** that answers the first one, with a slow `drift: "out"` wide shot held for 2 s or more.

Never boring, never a slide show: 3–6 scenes in 40–75 s (2 are enough under 40 s), 2–4 framings in each scene.

## 2. Hard rules
- **Faceless, generic people.** Never the guest or the host, never a real person. A man and a woman never touch.
- **Never drawn:** Allah, the Prophet ﷺ (not even a light), prophets, Companions, angels, devils, Paradise, Hell, the grave,
  the soul. When the guest tells their story, show the place and the objects only.
- **No act of worship is acted out:** no prayer, no ablution, no raised hands. A mosque is seen from outside, or its quiet
  hall with people sitting or talking. The call to prayer is only the `call` beat (rings of light).
- **No Quran or hadith on screen.** Quran phrases are hidden automatically. For every **hadith**, and for a saying whose
  source is uncertain, add `"no_captions": [[from, to]]` (clip seconds) and show a calm neutral picture there. Do the same
  for a **misheard word that changes the meaning** or reads as something wrong.
- **A plain misspelling** of a word that is certain from the context (the same word, one or two letters) is corrected with
  `"caption_fix": {"يؤيني": "يؤويني"}`. Never use it to change what he says; when in doubt, hide the word.
- **No violence**, no blood, no dying on screen, no mocking of bodies, peoples, jobs or beliefs.
- **Meaning first.** Never show a view he rejects as if he agreed: gray mood and a `cross`, then the right view. No facts,
  numbers or diagnoses beyond his words.
- **Text:** `label` only uses words of this clip, 1–4 words, at most two or three labels in a film. `title`: 2–4 words of
  MSA, our own words, no diacritics, not Quran wording.

## 3. The file
```json
{
  "clip": "h01", "style": "diorama_3d", "title": "باب لم يغلق",
  "summary": "Two English sentences: the little film.",
  "emphasis": ["2 to 6 key words of the clip, exactly as in the brief"],
  "thumb_at": 12.4,
  "no_captions": [[20.1, 24.6]],
  "cast": {"A": {"kind": "man", "look": 1}, "S": {"kind": "boy", "look": 2}},
  "scenes": [
    {"at": 0.0, "set": "home", "mood": "night", "transition": "cut", "light": 0.7,
     "camera": {"shot": "wide", "side": -0.4, "drift": "in"},
     "cast": {"A": {"x": 300, "dir": 1, "pose": "sit"}, "S": {"x": 900, "dir": -1, "hidden": true}},
     "props": [{"id": "ch", "kind": "chair", "x": 300}, {"id": "ph", "kind": "phone", "held_by": "A", "state": 1},
               {"id": "d", "kind": "door", "x": 900, "state": 0}],
     "beats": [
       {"at": 0.2, "do": "prop", "id": "d", "state": 0.5, "dur": 0.8},
       {"at": 0.9, "do": "show", "who": "S"},
       {"at": 1.6, "do": "shot", "shot": "close", "on": "A"},
       {"at": 1.8, "do": "gesture", "who": "A", "g": "phone", "dur": 3},
       {"at": 4.4, "do": "shot", "shot": "medium", "on": "S", "side": 0.5},
       {"at": 4.6, "do": "gesture", "who": "S", "g": "wave_small", "dur": 1.6},
       {"at": 7.0, "do": "shot", "shot": "full", "on": ["A", "S"], "dur": 1.4}
     ]}
  ]
}
```
- `at` is always in seconds from the clip's start. Scenes follow each other; the first is at 0. Beats are sorted and stay
  inside their scene; there is a beat at least every 3.2 s and a new framing at least every 7 s.
- `x` 0–1080 across the stage. Standing people about 200 px apart or more; 180 for `give`. `depth` (cast and props, optional):
  1–2 stands farther back, −1 is a blurred foreground object (lovely for framing a shot).
- `y` = height above the floor: things on a table about 150, on a wall 450–600. People sit on a `chair`, a `bench`, the
  sofa of `home` (x 60–460), the bed of `bedroom` or `hospital`, or the floor cushions of `majlis`.
- `camera` starts the scene; a `shot` beat without `dur` is a **cut**, with `dur` the camera moves there. `on` = a person, a
  prop, or two of them. The camera follows a walking person by itself.
- `transition` starts a scene: `cut`; `dip` (time passes); `whip` (sudden, today against yesterday); `push` (through an
  opening into the next place); `light` (the light goes out and another comes on); `sweep` (something passes in front of the
  lens); `rewind` ("but if you do the opposite…"). Use at least two kinds, each for a reason.
- `thumb_at` = the moment of the cover: it must say the subject at a glance (one or two people and the object).

## 4. The names you may use
`renderer/js/cine/catalog.json` is the full list; the gate refuses anything else.
- **Sets:** home, bedroom, office, street, market, road, desert, mountain, garden, shore, rooftop, classroom, majlis,
  hospital, mosque_out, mosque_in, void (an empty dark stage with one pool of light, for ideas and symbols).
- **Moods:** day, warm, cold, night, dim, dusk, dawn, gray.
- **Gestures:** phone, think, chest, wave_small, wave_big, open, shake (men only, with each other), sad, point, talk, nod,
  shake_head, head_in_hands, shrug, celebrate, cross_arms, carry, give, read, drink, type, clap, push, pull, reach, beckon,
  stop.
- **Beats:** walk_to (who, x, dur) · run_to · enter (who, from, x) · exit (who, to) · turn · face (who, dir) · gesture (who,
  g, dur) · talk (who, dur) · pose (who, p stand or sit) · show / hide (who or id) · prop (id, state, dur) · move (id, x, y,
  dur) · hold (who, id) · drop (who, id, x) · give (from, to, id) · bubble (who, icon, dur) · mood (to, dur) · light (to,
  dur) · fx (kind, dur) · shot · focus (on, dur) · slow (dur) · call (x, y) · label (text, x, y, dur) · counter (n, dur) ·
  shake_screen (dur).
- **Fx:** snow, rain, motes, dust, embers, leaves, stars, smoke, sparkle, glow, birds, fog.
- **Icons:** dots, heart, heart_broken, question, exclaim, check, cross, sun, snow, money, clock, idea, star, zzz, phone, chat,
  angry, gift, home, eye_off, plus, minus, up, down. Icons are the weakest tool: a gesture or an object says more. At most
  three in a film.
- **Props with a state worth using:** plant (0 dead–1 flower), door (open), lamp and lantern (lit), phone, laptop and tv
  (glow), book (open), glass (fill), bag (heaviness), battery and thermometer (level), scale and seesaw (−1..1), hourglass,
  heart (crack), cage and lock (open), balloon (size; 0 after 1 = popped), gears (speed, 0 =
  jammed), clock (speed), puzzle (joined), pedestal (height), tree (leaves), stairs, ladder, bridge, mirror, key, chain,
  stones, suitcase, signpost, calendar (page), trophy, crown, money, gift, bed, chair, bench, table, desk, window, frame.
- **In a hand** (`held_by`, `hold`, `give`): phone, book, cup, money, gift, contract, key, ball, bag, balloon, lightbulb, heart,
  crown, glass, toolbox, dallah, laptop, stones, calendar, hourglass, trophy, magnet, puzzle, lock, chain, misbaha.

## 5. What each style does best (measured on its test sheets)
**Everywhere:** people who sit get a `chair` or `bench` prop at their `x` (the sofas and beds stand at different places in
each style). A man and a woman stay at least 260 px apart. Two people doing `give`, `push`, `pull` or `reach`: about 300 px
apart, not less. Small things (phone, cup, key, ball, money, misbaha) are invisible in a wide shot: cut to `close` or
`detail` when they matter. One held prop per person at a time. `nod` and `shake_head` need a `medium` or `close` shot. Do
not animate the `state` of `clock` or `gears` (it is a speed: set it once). `light` below 0.3 is almost black.

| Style | Best sets and moods | Best props and gestures | Avoid |
|---|---|---|---|
| `cinematic_25d` | street, market, majlis, home, mosque_out, mosque_in, rooftop, shore, desert; dusk, dawn, warm, night | door, lamp, lantern, plant, laptop, phone, clock, gift, mirror, bag, book, tree; talk, open, point, chest, read, drink, type, head_in_hands, wave_big | car, bull, gears, stairs, bridge, magnet, puzzle, battery as heroes; `void` in night or dim; raised arms for elders |
| `shadow_play` | street, market, mosque_out, mosque_in, majlis, home, rooftop, desert, shore; dusk, night, warm | door, lamp, lantern, scale, heart, mirror, clock, gift, car, cage, hourglass, plant; open, point, give, reach, wave_big, celebrate, head_in_hands, read, drink | mountain by day, road; stones, trashbin, device, thermometer, battery, bridge; a `lamp` near x 960 in home |
| `diorama_3d` | street, market, home, majlis, rooftop, mosque_out, garden, shore, office; dusk, night, dawn, day | door, lamp, lantern, gift, balloon, clock, heart, scale, gears, plant, laptop; open, point, celebrate, head_in_hands, cross_arms, give, push, type, read | `bars` in front of a face, a lit bulb near a face, the car beside other props (it is 690 px long), `dim` outdoors |

In `diorama_3d`, wall things (clock, frame, window) look best with `"depth": 3`: that is the back wall of a room.
