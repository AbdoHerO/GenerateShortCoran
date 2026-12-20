# Podcast reels: real character animation in 5 styles (investigation + working prototype)

Date: 2026-12-18. Owner request: "investigate how to create real animated motion graphics with characters animated
like a story", with 4 or 5 different styles. Input: the owner's 8 example reels.

**Status:**
- A working prototype exists: one 19 s story in all 5 styles, with the clip's real audio.
- **Waiting on the owner:** the decisions in section 8.

## 1. The 8 examples

They are samples 2–9 of the 10 already studied in `docs/without_riyaa/INVESTIGATION.md`, section 1.

| # | Example | Look | How the characters move | Our style |
|---|---|---|---|---|
| 1 | Pillars of prayer (14 steps) | Hand-drawn outlines, pastel diamond floor, yellow colonnade, white cards, progress squares | One figure changes posture per step; no walking | **5 Doodle** |
| 2 | Taqwa Lantern (Al-Kahf 79–82) | Night, silhouettes, warm windows, glass text card | Almost static silhouettes, slow camera, light changes | **3 Night** |
| 3 | @wamd.moments (Rajab) | Flat vector, city silhouette, strong colours, big kinetic headline with a coloured keyword | A man carries a sack of stones, bends under it, puts it on a scale; props pop in | **2 Flat** |
| 4 | درب الفجر (11 virtues of Fajr) | Parchment, maroon frame, arches, lanterns, numbered niches | A man with a lantern walks from niche to niche; scenes change behind him | **1 Parchment** |
| 5 | من فيديو لريل (advert) | Same parchment look | Men walk along a wall of framed pictures, point, stand by a big book | **1 Parchment** |
| 6 | أثر وأجر (righteous wife/husband) | Painted night cliff, rope, small signposts | A climber goes up a cliff while the wife holds the rope below; time of day changes | **4 Painterly** |
| 7 | Night 1 / 90 / 400 (dua) | Painted cut-away house at night | One kneeling figure; floating lanterns rise; the camera pulls back | **4 Painterly** |
| 8 | The river (five prayers) | Painted landscape, cross-section river, day cycle | Two men walk; one washes in the river; the sky goes from Fajr to Isha | **4 Painterly** |

**What makes them feel like real animation and not slides:**
1. **Characters act:** they walk, turn, bend, carry, point and wave. Moving bodies tell the story, so no face is
   needed.
2. **One visual metaphor per idea:** stones of sin, a rope, lanterns of answered prayers, a river.
3. **The world reacts:** the light, the time of day and the weather change with the meaning.
4. **The camera moves:** slow push-ins, pans and pull-backs.
5. **The text is kinetic:** one short phrase at a time, with the keyword in a second colour.
6. **Something always moves:** idle breathing, sway, particles, clouds.

## 2. How to make real character animation: the options

| Option | How | Verdict |
|---|---|---|
| **A. Our own 2D puppet rig in code (chosen)** | Characters are built from jointed parts: hips, knees, shoulders, elbows, torso, head. Poses are blended by weight, with a procedural walk cycle and timed gestures. Every frame is drawn in Canvas by the same Chromium renderer we already use (`render.mjs`). | **Yes.** It is deterministic: every frame is a function of t, so it can be reviewed and rebuilt. Faceless is guaranteed by construction: the head code has no eyes, mouth or nose. There are no asset licences. One rig serves 5 skins, and it scales to all 38 clips. It reuses our build, review-sheet and Creative Hub pipeline. |
| B. Lottie or LottieFiles characters | Ready-made After Effects animations played with lottie-web | No for characters: most have faces, the styles don't match each other, and licences vary. Possibly for small props later. |
| C. Rive or Spine rigs | Characters drawn and rigged by a designer in an editor, then driven from code | Good quality, but a human must draw and rig every character in an editor. It is an option for "hero" characters if the owner hires a designer. |
| D. AI video (image-to-video) | Generate the shots with a video model | No for production. The character changes between shots, faces appear (a hard rule here), the text comes out garbled, nothing is deterministic, and there is no review trail. |
| E. After Effects + Duik or Rubberhose | The tools the example creators use | Needs a human animator in After Effects. Option A reproduces the same techniques in code. |

## 3. The rig (`renderer/js/puppet.js`)
- **Skeleton:**
  - thigh and shin with a hip and a knee for each leg;
  - upper arm and forearm with a shoulder and an elbow for each arm;
  - torso lean, head tilt and nod, a body bob and a shoulder shrug;
  - near and far limbs drawn in depth order: far arm, far leg, robe, head, near arm.
- **Robe:** a thobe or abaya whose hem follows the stride, so legs show only below the knee. There is a sash
  option.
- **Head:** a plain shape under a ghutra with agal, a cap (taqiyah), or a hijab. **It never has a face.**
- **Motion:**
  - **Walk cycle:** a phase-driven swing of the legs and arms with bob and lean. It fades in and out with speed, and
    its phase comes from the distance walked, so the feet do not slide.
  - **Idle:** breathing, weight shift and small head moves, so a standing figure is never frozen.
  - **Gestures:** layered on top with 0.35 s blends, some with a "wiggle":
    - `phone`, `think` (hand to chin), `chest` (hand on the heart, "no offence");
    - `wave_small` (a cold, limp wave) and `wave_big` (a warm wave);
    - `open` (arms open), `shake` (handshake), `sad` (head down, shoulders slumped), `point`.
  - **Turn:** a 0.24 s squash through zero, the classic 2D turn.
  - **Props in the hand:** a phone for now. `nearHand()` gives the hand position, which is how the two hands meet
    exactly in the handshake.
- **Skins:** colours, an outline or none, a flat shade, a ground shadow, line boil (doodle), and a rim light (night,
  drawn on a separate layer so only the figure is lit).

## 4. The 5 styles (all built in the prototype)

| # | Name | Look | Characters | Captions | Best for (candidate clips) |
|---|---|---|---|---|---|
| 1 | **رق الحكايات** Parchment | Parchment, sun and clouds, an arcade of arches with hanging lanterns, stone floor, a maroon double frame with rosettes, the series name in Aref Ruqaa, paper grain | Thobe and ghutra with agal, thin dark outline | Tajawal Bold, spoken words dark and coming words faded, a yellow marker sweeps under the keyword | wisdom and reflection: c01, c04, c05, c24, c35 |
| 2 | **ألوان مسطحة** Flat | Flat colours, two-layer city skyline with parallax, an orange ground with a diamond border, a progress bar | Teal and orange robes, a sash, a cap, no outline, one-side shading | Lalezar, big; each word pops in with overshoot; the keyword is orange | everyday and practical advice: c16, c19, c21, c22, c36 |
| 3 | **ليل سينمائي** Night | Night sky, stars, a moon with a halo, city lights on the horizon, a rooftop, a lantern that lights the figures | Silhouettes with a warm or cool rim light, and a glowing phone screen | A glass card with a gold border; the keyword glows | emotional and serious: c26, c30, c33, c34, c38 |
| 4 | **لوحة حية** Painterly | Painted sky in brush strokes, a day-night-sunrise cycle, far hills, a meadow, a cut-away block of soil, a vignette, rising lanterns | Soft painted figures, a red shemagh or white ghutra | Scheherazade New, soft shadow, words fade up as spoken | stories and parables: c14, c18, c27, c29 |
| 5 | **خط يدوي** Doodle | A hand-drawn colonnade with line boil (8 redraws a second), a pastel diamond floor, progress squares, outlined clouds | White figures with thick wobbly outlines and round faceless heads | A white card with a black outline at the bottom; the keyword is orange | lists and steps: c04, c32, c35, c37 |

**Shared across the styles:**
- the story beats;
- the metaphor object (a plant that wilts when cold and flowers when warm);
- the colour grade as emotion (cold blue with snow, warm gold with motes);
- the reply bubbles;
- the rewind transition;
- the camera moves;
- handshake sparkles.

## 5. The prototype
- **Excerpt:** c28 «أنت تختار من يبقى», 2:21:13.5–2:21:32.6 (19 s). The guest says that you decide in seconds:
  answer coldly and the old relationship dies, answer warmly and it comes back to life; the decision is yours.
- **Story:**
  1. A walks in.
  2. The phone buzzes, and B (the old acquaintance) appears.
  3. A thinks: two badges appear, cold and warm.
  4. Hand on heart.
  5. **Cold:** A answers with a small grey bubble and a limp wave. B's shoulders drop; he turns and walks away
     and fades. The plant wilts and snow falls.
  6. Rewind.
  7. **Warm:** A waves big, with a heart bubble. B turns back and walks to him. They shake hands, sparkles rise,
     and the plant flowers in golden light.
  8. The camera pulls back on «القرار قرارك».
- **Files:**
  - `renderer/podlab.html` (page);
  - `renderer/js/podlab.js` (styles, scene, captions);
  - `renderer/js/puppet.js` (rig);
  - `pipeline/podcast_lab.py` (excerpt audio and words → `data/podcast/<p>/lab/<style>.json`).
- **Run:**

  ```
  .venv/bin/python -I -X utf8 pipeline/podcast_lab.py fanjan_277 8473.54 8492.58
  CHROME_PATH=/opt/pw-browsers/chromium node renderer/render.mjs video --page podlab.html --data data/podcast/fanjan_277/lab/<style>.json --out out/lab/lab_<style>.mp4
  ```

  (`sheet`/`stills` work too.) In a cloud VM, run `cd renderer && npm ci` first.
- **What it proves:**
  - two faceless characters can walk, turn, react and touch hands in sync with the voice;
  - the same story can be dressed in 5 clearly different looks;
  - it renders at about 0.1 s per frame, so a 1 min reel takes about 3 min on 4 cores.
- **Limits of the prototype (fixed by the production plan below):**
  - the timeline is hand-written in code, where production reads a storyboard;
  - the captions use pass-1 words, which can be off by up to about 0.5 s and still have Whisper errors such as
    «وتحية» for «وتحيا»;
  - there are only 2 men, 1 prop, 1 metaphor and 1 set per style;
  - there is no cover frame yet.

## 6. Production plan (after the owner's choices)
1. **Storyboard per clip:** `podcast/fanjan_277/storyboard/<clip>.json`, with style, set, actors (skin and
   costume) and beats tied to **word indices** of the pass-2 words. Example beats:
   - `walk_to`, `turn`, `gesture`, `prop`;
   - `mood` (cold, warm, night, day);
   - `metaphor` (plant, balloon, train, gears, sword in its sheath, book, scale, rope…);
   - `camera` (push, pan, pull);
   - `emphasis` (keywords).
2. **Gate `podcast_verify.py`**, which must print PASSED before a build. It checks that:
   - only faceless skins are used;
   - no forbidden depiction appears: Allah, prophets, Companions, the unseen, violence;
   - every caption word is a transcript word, in order;
   - nothing is static for 2 s;
   - cuts fall on measured pauses;
   - Quran and hadith text appears only from the APIs (CLAUDE.md rule 1).
3. **Library growth, driven by the chosen clips:**
   - **Sets:** home interior, majlis, street, office, car, hospital corridor, train, desert, garden.
   - **Gestures:** sit, stand up, carry, give, nod, shake head, head in hands, talk (body beats on stressed
     syllables), argue (two sides), climb.
   - **Characters:** a child, an elder with a cane, an uncountable crowd, and possibly women (section 8).
4. **Build, frame-sheet check, review sheet PDF** (captions to check by ear, cut times, frames), then a Creative
   Hub draft on the platform `podcast_reels` with its own ledger. Never `--approve`.
5. **Rough effort:**
   - a first full clip in one style is about one session;
   - after that, about 2–4 clips a session per style, as the set and gesture library fills up.

## 7. Picture rules kept in every style
- Faceless always.
- Generic figures, never a likeness of the host or the guest.
- No religious depiction; nothing literal of the unseen.
- No violence: the sword metaphor of c01 stays sheathed and symbolic.
- No mocking of bodies (c12).
- The metaphor must follow what is said, never invent a claim.

## 8. Decisions for the owner
1. **Styles:** all 5, or which 4? Should each clip get the style that fits it (section 4), or should every clip be
   made in several styles?
2. **Women in scenes** (c13, c34, c36 talk about a wife): may they be shown as fully covered, faceless figures in an
   abaya and hijab? Or should the story always be told with men and objects only?
3. **Series title and brand:** the prototype uses «علاقات». Is an English subtitle line wanted under the Arabic?
4. **Order of the first clips** to produce.
