# Cinematic story skills: how to make the new-style reels, for the prophet stories

**بالعربية، للمالك:** هذا الملف يجمع مهارات الأسلوب السينمائي الجديد: الكاميرا والعمق والضوء والانتقالات وإيقاع
القصة، مع أربعة نماذج جاهزة وقواعد قصص الأنبياء. أعطه لأي جلسة تعمل على قصة جديدة.

Written 2026-12-23 at the owner's request, for the session that makes a **new prophet story** («قصص الأنبياء»).
The four samples were made on 2026-12-22 for a podcast story, not for a prophet story. **Take their craft, not their
characters or places** (section 3).

## 1. Read in this order
1. This file.
2. `docs/cinematic/four_styles.jpg`: the four samples side by side, one row per style. Look at it before designing.
3. `CLAUDE.md` (the absolute rules) and `docs/HANDOFF.md` §5 and §11.2 (what may be drawn, prophet stories).
4. The story engine that already exists: the header comments of `pipeline/story_build.py`, `pipeline/story_movie.py`
   and `renderer/js/parable_core.js`, and the finished story as a model: `pipeline/story/musa_khidr.json` with
   `renderer/js/parables/mk_p1.js` … `mk_p6.js`.
5. The 3D sets that already exist: `pipeline/plates3d/coast.py` (a place built in Blender), `renderer/js/set3d.js` (the
   travelling camera) and `renderer/js/parables/mk_p2_3d.js` (light figures standing in the 3D place).

If this file and `CLAUDE.md` ever disagree, `CLAUDE.md` wins.

## 2. The four samples
One 22-second story in four looks: a blacksmith stops his work when he hears the call to prayer.

| No. | Style | Page | Craft worth taking | Speed |
|---|---|---|---|---|
| 1 | `cinematic_25d` | `renderer/cine_cinematic_25d.html` | painted planes with true parallax, focus pulls, light shafts, embers | 0.41 s/frame |
| 2 | `shadow_play` | `renderer/cine_shadow_play.html` | backlit cloth, lamp flicker, scene changes made by the lamp | 0.34 s/frame |
| 3 | `diorama_3d` | `renderer/cine_diorama_3d.html` | a real 3D miniature: lens blur from depth, crane shots, warm against blue light | 0.57 s/frame |
| 4 | `ink_watercolor` | `renderer/cine_ink_watercolor.html` | lines that draw themselves, washes that bloom, page turns | 0.32 s/frame |

**Watch them moving** (no voice and no captions; the guest's voice and words are never in this public repo):
```
.venv/bin/python -I -X utf8 pipeline/cine_demo.py
export CHROME_PATH=/opt/pw-browsers/chromium
node renderer/render.mjs video --page cine_diorama_3d.html --data data/cine_demo/render_data.json --out out/cine/demo/diorama_3d.mp4 --crf 20 --preset veryfast
```
Each video takes about 4–7 minutes. For a quick look use `stills` with `--t 0.5,4.6,5.8,13.8,21` (under a minute).
The owner also has the four finished videos with the voice and can attach them.

## 3. What must change for a prophet story
**The samples show turbaned men, a mosque and minarets. None of that may be copied into a prophet story.**

| In the samples | In a prophet story |
|---|---|
| the main character is a faceless man | a prophet is **never** a person, a puppet, a silhouette, a shadow, a hand or a back view: only the **blue labelled light** (`K.lightFigure(…, 'prophet', …)`) |
| other people are faceless men | al-Khidr, Yusha' bin Nun, Dhul-Qarnayn and Maryam: only the **green labelled light** (`'honored'`). Ordinary people of the story: generic faceless men, and only when the verse or its tafsir mentions them |
| minarets, domes, crescents, prayer beads | **none**: they come from a later time. Build the place from the verse and its tafsir (sea, rock, desert, ship, town wall) |
| rings of light = the call to prayer | the rings and the warm wash must **never** stand for Allah, His words, revelation or an angel. When Allah speaks, hold a calm place (sky, sea, the empty road) with nothing added |
| the guest's voice | the recitation (ad-Dussary) and narration cut word for word from Al-Muyassar. **The AI voice never reads the Quran.** Nobody types or "fixes" a verse, a tafsir or a hadith |
| small invented details (a laptop, "one more minute") | **nothing invented**: every person, object, number, place and gesture comes from the verse, Al-Muyassar or As-Sa'di. When unsure, draw less |

Also:
- The Prophet Muhammad ﷺ never appears, not even as a light. Nothing for Allah. Nothing literal of the unseen
  (Paradise, Hell, Judgement, jinn, Iblis). Angels are never figures.
- **A violent or painful event is not drawn.** `mk_p4.js` is the model: while the verse tells it, the film holds a calm
  sea and sky and the clouds slowly gather.
- Where the tafsirs differ, or the Quran leaves something open (a number, a name, a place), do not take a side: leave
  it out of the picture.

## 4. The skills
Each one has the reason, how to do it, where the working code is, and how it serves a prophet story.

### 4.1 Decide the look as numbers first
Before drawing, write one LOOK line: 4–6 hex colours, the light's direction and colour, the font sizes, the grain. Take
it from the story's own world (its hour, its materials), not from habit. Then name what is banned for this film.
Examples from the samples:
- `cinematic_25d`: forge #ff7a22 and ember #b3321a against dusk teal #24525f and deep blue #152638; window light
  #ffdcaa; rim light #ffab55 on the warm side, #a8d4dc on the cool side.
- `diorama_3d`: blue dusk ambient #6F86C6 against one warm light #FF8A3D; plaster #CDB092; text #FFF4E2; one accent
  #FFB547.

The rule behind both: **one warm light against a cool world**. In a prophet story the light figure is blue, so keep the
place warm (sand, sunset, torchlight) around it. Give each part of the story its own hour (dawn, noon, dusk, night).

### 4.2 A camera that travels through the place
Depth is what makes the picture feel like cinema.
- **Painted planes:** 5–8 layers at different depths; one camera moves and each layer follows by its depth. Code:
  `planeM(cam, Z)` and `class Layer` in `renderer/js/cine_cinematic_25d_paint.js`.
- **Real 3D sets:** `loadSet3d` in `renderer/js/set3d.js`. Check with `renderer/tests/set3d_check.mjs`: the camera must
  never see past the edge of a plate.
```js
// screen transform of a painted plane at depth Z (hero plane = 1); cam = {cx, cy, k: zoom, cz: dolly, rx, ry}
const d = Math.max(0.05, Z - cam.cz), a = Z / d, b = 1 / d;
const s  = cam.k * a;
const tx = 540 + cam.k * (b * (cam.rx - cam.cx) - a * cam.rx);
const ty = 960 + cam.k * (b * (cam.ry - cam.cy) - a * cam.ry);
```
Every camera move needs a reason: push in when a feeling grows, pull out for the conclusion, travel when they travel,
crane up to show how small they are in the place. Ease a camera move at both ends.

### 4.3 Focus: tell the eye where to look
Blur what is nearer or farther than the subject, and **pull the focus** from one thing to another at the key word.
- Painted planes: prepare each layer at 2–3 blur levels and cross-fade between them (`Layer.draw(…, f)`).
- Real depth: `cine_diorama_3d.js`, the `fragmentShader`:
```glsl
float coc = abs(1.0 / focusDist - 1.0 / dist) * dofK * focusDist * 0.5;          // dofK 5-7 looks like a miniature
float m = smoothstep(0.12, 0.85, coc) * (dist > focusDist ? 0.72 : 1.0);         // the far side stays softer, not lost
color = mix(sharp, blurred, m);
```
In a prophet story: focus on the light that is speaking, then pull to the one who answers.

### 4.4 Light that acts
- **Every light has a source in the scene:** sun, moon, fire, a lamp, a doorway.
- **Shafts and dust:** a soft beam (blend `screen`, 0.15–0.4) with slow dust inside it. Code: `beamI` and `LF.shafts` in
  `cine_cinematic_25d.js`; the shared engine has `rays` and `motes`.
- **Rim light:** a thin warm edge towards the light and a cool edge on the other side separates a shape from its
  background.
- **The light figure must light the place.** This is what stops it from looking like a sticker: its colour on the sand
  under it, a soft contact shadow, a breathing halo. Code: `drawFig` in `renderer/js/parables/mk_p2_3d.js`.

### 4.5 Acting without a body
A light has no face, arms or legs, so its feelings come from **movement, brightness and distance**:

| Meaning | How the light shows it |
|---|---|
| walking | a small bob with each step, a slight lean forward, footprints or dust behind it |
| speaking | its glow breathes with the voice or the recited words (`say`) |
| listening | it leans a little towards the speaker and stays still; its own glow is lower |
| surprise, objection | a quick flare and a sharp turn, with a short push-in of the camera |
| patience, regret | it dims, sinks slightly and slows down |
| closeness or parting | the space between the two lights changes; at a parting the camera stays and one light leaves |

- Give each action a small preparation before it and a settle after it.
- Never move two lights in the same way at the same time: offset them by 0.2–0.4 s.
- After an important line, **hold the reaction** for about half a second before the next action.

### 4.6 The held moment
At the one turning point of the film, let the world almost stop: dust, water and flames hang while the camera keeps
pushing in slowly. Everything that floats reads a second clock, `tau(t)`, instead of `t`:
```js
// speed of the world: 1 = normal, 0.02 = almost stopped; keys = [[time, speed], ...]
const KEYS = [[0, 1], [5.15, 1], [5.75, 0.022], [9.3, 0.022], [10.3, 1], [99, 1]];
function tau(t) {
  let acc = 0;
  for (let i = 1; i < KEYS.length; i++) {
    const [ta, sa] = KEYS[i - 1], [tb, sb] = KEYS[i];
    if (t <= ta) break;
    const te = Math.min(t, tb), u = (te - ta) / (tb - ta);
    acc += (te - ta) * (sa + (sa + (sb - sa) * u)) / 2;
  }
  return acc;
}
```
Use it **once** in a film. It is a way of filming, so it must not look like a miracle the text does not tell: use it on
a feeling or a decision, not on the sea, the staff or the fire of a miracle story.

### 4.7 Transitions with a cause
Use 3–5 kinds in one film, each caused by something on screen. Do not cross-fade two places into each other.

| Transition | How | In a prophet story |
|---|---|---|
| through a doorway or an opening | the camera goes into the light of the opening, which becomes the next place | leaving a town, a cave mouth, a ship's hatch |
| crane over a wall | the camera rises over the wall and finds the travellers on the other side | from a house to the road |
| whip | a fast sideways smear, 0.13–0.3 s, same direction on both sides | a sudden discovery |
| dip cut | darken about 40 % for 3 frames, then cut | from memory back to the present |
| the light changes | the sun sets or a lamp goes out, and the next place is lit by the new light | time passing between two verses |
| page turn (`pageTurn`) | the drawn page folds over | only in the ink style, between chapters |

### 4.8 Rhythm of a part
- **0–1 s:** the cover, which already shows the subject of the part. Then something happens in the first second.
- A new shot about every 3–7 s, and a wide shot whenever the place changes.
- Vary the speed: a calm shot makes the next strong one feel strong.
- Something moves in every 2-second window (`renderer/tests/motion_check.mjs`), but titles and text land and then stay
  **completely still**.
- End on one clear image and hold it for about 2 s.
- Follow the meaning of the words: each clause of the narration or the verse gets its picture at the moment it is said.

### 4.9 Arabic text on screen
- Reveal **word by word, never letter by letter**: Arabic letters join.
- Keep one size and one fixed place for the whole film, and frame the action above or below it.
- The text never covers a light figure or its name.
- The apps cover the bottom of the frame with their own buttons, so keep text out of the lowest part. The samples'
  captions (y 1430–1580) are too low; the caption guide we used gives y 288–1248 as safe on every app.
- Verse text, narration and titles are drawn by the engine from the API data. A scene file contains no religious text.

### 4.10 Finish
- Film grain helps a dark picture, but it makes files heavy (the samples are 21–76 MB for 22 s). Use as little as you
  can, and make a copy at about 5 Mbit/s for the phone (about 14 MB, no visible loss in our samples).
- Avoid full-screen straight gradients on dark grounds: they show bands after encoding. Use a radial glow.
- Every frame depends only on its time `t`: no clock, no unseeded random, nothing kept from the previous frame.

## 5. Which look for a prophet story
**Recommended: the owner's own choice of 2026-12-22, rich 3D places with our light figures on top** (`set3d.js`), with
the camera, focus, light and transitions of samples 1 and 3. That look is still being tested on part 2 of Musa and al-Khidr: check its state in
`git log` first.

How the light figure could live in the other looks (ideas, **not tested yet**):
- `cinematic_25d`: draw the light between two painted planes and add its glow to the planes near it.
- `ink_watercolor`: a blue wash that blooms on the paper and keeps breathing, with its name in ink.
- `shadow_play`: the weakest fit, because everyone in a shadow theatre is a puppet and a prophet may never be one. It
  would have to be only a blue lamp behind the cloth.

Before building a whole story in a new look, make one 20–30 s test scene and show it to the owner.

## 6. Making a new story, step by step
1. **Choose the story and its verses.** Run `pipeline/audit_surah.py <surah>` first: never start or end a recitation at a
   JOINED boundary.
2. **Collect the facts:** the verses, Al-Muyassar and As-Sa'di, all from the API data. List what the text says
   (people, places, objects, actions, order) and what it leaves open.
3. **Split it into parts,** one idea each, with a title of 2–4 MSA words that does not repeat Quran wording.
4. **Write `pipeline/story/<id>.json`** on the model of `musa_khidr.json`: narration pieces are search keys into the
   tafsir, never typed text.
5. **Check and voice:** `story_build.py check`, then `story_build.py voice`.
6. **Design before code:** the LOOK line, then a shot list per part (time, verse or narration clause, place, who is
   there, camera, light, transition). Compare every line with step 2 and delete anything the text does not say.
7. **Build the places,** then one scene file per part (`renderer/js/parables/<scene>.js`).
8. **Prepare, look, fix:** `story_movie.py prepare`, then `story_movie.py sheet`. Look at the sheet and at full-size
   stills, two or three rounds.
9. **Independent review:** a sub-agent that did not draw the film checks every shot against the verse, the tafsir and
   section 3. Give it the files, not your conclusions.
10. **Checks:** `motion_check.mjs`, and `set3d_check.mjs` for 3D sets. Then `story_movie.py render`.
11. **Publish as drafts only** (`story_movie.py publish … --upload`), with a recitation-free version for YouTube
    (`--yt`): recitations are blocked there by Content ID and must never go to YouTube.

The exact commands are in the header of `pipeline/story_movie.py`.

## 7. Review checklist (look at real frames, at full size)
- [ ] No prophet or honoured person appears as a body, a shadow, a hand or a back view. Every light has the right colour
      and its name, never covered or cut by the frame.
- [ ] Nothing stands for Allah, an angel or revelation. The Prophet Muhammad ﷺ is nowhere.
- [ ] Every object, person, number and gesture has a source in the verse or the tafsir.
- [ ] Nothing from a later time (mosques, minarets, crescents, books with pages, modern tools).
- [ ] Faces of ordinary people are one plain shape: **no line, band or shadow across the face**.
- [ ] No hand beside the head or the ear, no raised pair of hands, no deep bend that could look like prayer.
- [ ] The text never covers the action, and it can be read on a phone.
- [ ] The first frame says what the part is about, even as a small thumbnail.
- [ ] Something moves in every 2 seconds, and nothing jumps between two frames.

## 8. Mistakes we made, so that you do not repeat them
- A turban band drawn across the face read as eyes or eyebrows, in two styles. The band belongs on the head.
- A hand lifted near the head while removing an apron read as the call to prayer.
- Bare round joints made people look like wooden dolls. Cloth sleeves fixed it.
- Captions sat on top of the action. Decide the text's place first, then frame the shot.
- Quoted verses were captioned from speech recognition, with a wrong vowel. Verse text comes only from the API.
- The first word of a clip was dropped from the captions, and one sentence lost its «ما» (not). Check the first and the
  last words of every text.
- Judging from a small contact sheet hid problems on faces. Always open full-size stills.

## 9. Sources of the craft
- **HyperFrames** skill guides (HeyGen, Apache-2.0, npm package `hyperframes`): motion, characters, look, captions,
  vertical video. We used only the guides. Do not run its command-line tool without asking the owner: it sends usage
  notes and can ask to read the coding tool's sign-in file.
- **Remotion** skill: the most used video skill; not needed, since `renderer/render.mjs` already draws a page frame by
  frame.
- Three.js (MIT) is in `renderer/vendor/three/`.
- The state of the samples and what is left to do for podcasts: `docs/podcast_reels/CINEMATIC_STYLES.md`.
