# Podcast reels: how to write a storyboard

One file per clip: `podcast/fanjan_277/storyboard/<clip>.json`.
- It must pass `pipeline/podcast_verify.py <clip>` before it is built.
- Everything it may name is listed in `renderer/js/podcast_catalog.json`: sets, props, gestures, verbs, icons, fx,
  moods and transitions.

## 1. The idea
- **Sound:** the guest's voice tells the idea. The video is a **cartoon short film** that acts it out.
- **Characters:** faceless people walk, sit, give, argue, make peace and carry things, in real places, with objects
  that carry the metaphor.
- **Owner's quality bar:** never boring.
  - At least **3 scenes**, or 2 for a clip under 40 s.
  - A **new beat at least every 3 s**.
  - At least **4 different props**.
  - **Real interactions** between people: give, shake, talk, walk together, turn away, come back.
  - Mood changes that follow the meaning.
  - Camera moves.

## 2. Hard rules
1. **Faceless always.** The renderer has no faces. Never ask for eyes, a mouth or a nose.
2. **Generic people.** The characters are not the host or the guest, and not any real person.
   - The guest's own examples become little stories with generic people: "a man", "a wife", "an old friend",
     "a child".
3. **Women** (`woman`, `elder_woman`, `girl`) always appear in an abaya and hijab, faceless.
   - No physical contact between a man and a woman: no handshake and no holding.
   - A husband and wife may sit, talk, give objects and walk together.
4. **No religious depiction.**
   - Never draw Allah, a prophet, an angel, a Companion (for example Ali when the guest quotes him), the unseen,
     Paradise or Hell.
   - No act of worship is acted out.
   - When the guest quotes the Quran or a hadith, show a calm neutral picture: an open book with soft light (the
     book never shows text), the sky or the scene itself. **Never put the verse or the hadith as text on screen.**
5. **No violence.**
   - A "slap" or a "hit" in a joke becomes a tap on the shoulder or a bump.
   - The sword is a symbol: it stays in or near its sheath and never points at anyone.
   - No blood or injury.
6. **No mocking.** No mocking of bodies, weight, tribe, colour or job.
7. **Meaning first.**
   - The pictures follow what is said.
   - Never show a claim the guest rejects as if he approved it. If he says "people think X, but Y", show X as wrong
     (gray mood, a cross icon) and then Y.
   - Do not invent facts.
8. **Text on screen.**
   - The renderer draws the captions itself, from the transcript.
   - A storyboard may add `label` or `counter` only with words that **appear in this clip's transcript**. The gate
     checks this.
   - Counters are digits only (`counter n`).

## 3. Schema
```json
{
  "clip": "c28",
  "style": "painterly",
  "title": "أنت تختار من يبقى",
  "summary": "English, 2 sentences: the little film.",
  "emphasis": ["تقرر", "ببرد", "بتفاعل", "قرارك"],
  "cast": {
    "A": {"kind": "man", "look": 1},
    "B": {"kind": "man", "look": 2},
    "W": {"kind": "woman", "look": 1}
  },
  "scenes": [
    {
      "at": 0.0, "set": "street", "mood": "day", "transition": "cut",
      "variant": {},
      "cast": {"A": {"x": 820, "dir": -1}, "B": {"x": 240, "dir": 1, "hidden": true}},
      "props": [{"id": "p1", "kind": "plant", "x": 520, "state": 0.7}],
      "camera": {"z": 1.1, "x": 600},
      "extras": 2,
      "beats": [
        {"at": 0.3, "do": "walk_to", "who": "A", "x": 700},
        {"at": 1.2, "do": "hold", "who": "A", "id": "ph"},
        {"at": 1.3, "do": "gesture", "who": "A", "g": "phone", "dur": 2.0},
        {"at": 2.0, "do": "show", "who": "B"},
        {"at": 3.4, "do": "bubble", "who": "A", "icon": "question", "dur": 1.6},
        {"at": 7.2, "do": "mood", "to": "cold", "dur": 0.8},
        {"at": 8.6, "do": "prop", "id": "p1", "state": 0.05, "dur": 1.8},
        {"at": 9.5, "do": "turn", "who": "B"},
        {"at": 9.8, "do": "exit", "who": "B", "to": "left"}
      ]
    },
    {"at": 10.9, "set": "garden", "mood": "warm", "transition": "rewind", "cast": {}, "props": [], "beats": []}
  ]
}
```

### Fields
- **`style`:** use the style assigned in section 5.
- **`title`:** 2–4 Arabic words, MSA, our own words, no diacritics (it can be the clip's title from
  `clips.json`).
- **`emphasis`:** words of this clip's transcript to highlight in the captions, 2–6 of them.
- **`thumb_at`** (optional): the moment, in seconds, shown on the cover and thumbnail under the title.
  - By default it is the busiest scene (people and props), 2 s in.
  - The cover must show the subject at a glance (owner, 2026-12-18).
- **`cast`:** short ids mapped to `kind` (`man`, `woman`, `boy`, `girl`, `elder`, `elder_woman`) and `look` (1–4, a
  colour variant).
  - At most 5 people in one scene, plus `extras`.
  - `extras` (0–4): faceless passers-by walking far behind, for life.
- **`scenes`:**
  - `at` is in seconds from the clip start, and the first scene is at 0. A scene lasts until the next one.
  - `transition` is how it starts.
  - `cast` gives the start state: `x` (world x, 0–1080 is the screen at zoom 1), `dir` (1 faces right, -1 faces
    left), `pose` (`stand`, `sit`, `kneel`), `hidden`.
  - Someone not listed in a scene's `cast` is off stage.
- **`props`:**
  - `id` is unique in the clip and `kind` is from the catalog.
  - Position: `x`; `y` is height above the floor in px, 0 = on the floor; `s` is the scale (default 1); `state` is
    the start value; `dir` is 1 or -1; `hidden` is true or false.
  - Props on a table: `y` about 150. Wall items: `y` about 450–650.
  - Hand props (`phone`, `book`, `cup`, `money`, `gift`, `contract`, `key`, `ball`, `bag`) can start in a hand:
    `"held_by": "A"`.
- **`camera`:** the start framing.
  - `z` is 0.9–1.4.
  - `x` is the world x at the centre.
  - The `camera` verb moves it.
- **`beats`:** sorted by `at` (seconds from the clip start, inside that scene).
  - The verbs and their fields are in the catalog under `verbs`.
  - `dur` is in seconds and defaults to sensible values.
  - Common verbs: `walk_to`/`run_to`, `enter` (from off screen), `exit` (to off screen), `turn`, `face`,
    `gesture` (name from `gestures`), `talk` (speech arcs, arms move), `pose` (`sit` needs a chair, bench, sofa or
    floor cushion near x).
  - Props: `hold` (a person takes a prop in hand), `give` (hand-over between two people standing about 180 px
    apart), `drop`, `prop` (animate its `state`), `move` (slide a prop to x or y).
  - Effects: `bubble` (an icon over a head), `mood`, `fx`, `camera`, `shake_screen` (a short bump), `label`,
    `counter`.

## 4. Craft tips
- **Open strong:** a movement or an event in the first second.
- **Act out the guest's examples literally.** When he tells a story ("a man in a train", "my son said sorry to his
  mother"), stage that story.
- **Make abstract ideas visual metaphors:**
  - praise = a balloon that inflates and pops;
  - grudge = bars and a bottle;
  - attachment = a chain or a rope;
  - roles = the pages of a book;
  - circles of people = `circles`;
  - levels = `pedestal` steps;
  - repair or replace = `toolbox`, `device` and `trashbin`;
  - speed = `clock` and `speedlines`.
- **Moods carry feeling:**
  - `cold` and `gray` for distance or a wrong idea;
  - `warm` and `dawn` for good endings;
  - `night` and `dim` for heavy moments.
- **Change scene** when the guest moves to a new example or to the conclusion. Use `rewind` for "but if you do the
  opposite…".
- **End on the conclusion:** a clear final image (two people reconciled, the plant flowering, the door open) and a
  slow camera pull-out.
- **Keep people readable:**
  - 1–3 people in the main action;
  - characters about 180 px apart for a handshake or a give;
  - they face each other when talking.

## 5. Style per clip (owner: each clip gets the style that fits it)
| Style | Clips |
|---|---|
| parchment | c01, c04, c05, c10, c17, c20, c24, c35 |
| flat | c02, c06, c07, c16, c19, c21, c22, c23 |
| night | c03, c26, c30, c31, c33, c34, c38 |
| painterly | c09, c13, c14, c18, c25, c27, c28, c29 |
| doodle | c08, c11, c12, c15, c32, c36, c37 |
