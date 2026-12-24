# True stories («قصص حقيقية»): how to write the film

Read `CINEMATIC_STORYBOARD.md` first (the format, the names, the hard rules), then this page. One storyboard per story,
`podcast/<project>/storyboard/<story>.json`; it makes **two films**: the desktop film (16:9, the whole story, for YouTube's
Videos tab) and the reel (9:16, at most 178 s). The voice is the sheikh's recording; you direct the picture.

```bash
P=".venv/bin/python -I -X utf8"
$P pipeline/tales_words.py <story> --words      # the words with their times (story time: the cuts are already taken out)
$P pipeline/tales_words.py <story> --both       # the same lines with a second hearing under each one that differs
$P pipeline/tales_words.py <story> --captions   # the caption lines of both films, exactly as they will be shown: proofread every one
$P pipeline/tales_verify.py <story>             # the gate: must print PASSED
$P pipeline/tales_look.py <story> --at 0-40     # contact sheet of that part, both formats -> out/tales/look/<story>_{w,r}.jpg
```

## 1. A story of 3 to 10 minutes that nobody leaves
1. **Plan before you write.** Read the whole story, then note for yourself: who are the 2–5 people (kind, look, name used in the
   story), the 4–8 places, the acts (situation → trouble → turn → end), the object that carries the story, the three images that
   must be unforgettable, and where the listener's heart changes. Then write scene by scene.
2. **Stage what is told, when it is told.** The narrator says « he knocked and she opened »: the knock falls on « knocked ». This is
   a story, not an idea: no symbols and no `void` where a real place exists. Symbols (rope, scale, heart) at most once or twice.
3. **The first 5 seconds are a hook:** begin inside the story's strongest question or its first event, never with a man standing.
4. **Rhythm:** a scene lasts 5–24 s; a new framing every 3–6 s; a beat at least every 3 s. Alternate: wide with movement → medium
   talk → close on a hand, a phone, a door. After a heavy moment, let one shot breathe (5–6 s, slow drift, only small beats).
   Never use the same composition twice in a row; vary who stands left, the side, the drift, sitting and standing, near and far.
5. **People act.** They walk in, sit down, hand over, turn away, carry, wait, drive off. Whoever speaks has `talk`, and the listener
   reacts (`nod`, `sad`, `think`, a step back). In a dialogue cut between the two (medium on A, medium on B), then both.
6. **Continuity.** The same person keeps `kind` and `look` in the whole film. Someone who grows up: `boy` → `man` with the same look
   number; who grows old: `elder`. A place that returns looks the same, with another mood or hour. Entrances and exits keep their side.
7. **Time passes on screen:** `dip` with another mood, a `calendar`, a plant that grew, a boy who is now a man.
8. **The end:** the last sentence gets the image that answers the first one, slow and wide, 3 s or more after the last action.
9. **Life in the background:** `extras` in streets, markets, corridors; birds, dust, snow, leaves where they belong; something small in
   the foreground (`depth: -1`) now and then.

## 2. One storyboard, two frames
- The stage is x 0–1080 in both. **Everything the story needs stays between x 130 and 950** in wide shots.
- The desktop film sees more: x −420 to 1500 in a wide shot. Things placed at x −380…−60 or 1140…1460 are seen only there: use it
  for free richness (a second palm, a parked car, neighbours, a waiting relative, tables). Never put something the story needs there,
  never repeat the middle. One or two such additions in about every second scene.
- `drift: "left" | "right"` and moving shots look best on desktop; two people 300–420 px apart fill both frames well.

### Places, objects and actions made for the stories
All names are in `renderer/js/cine/catalog.json`. New places: old_town, old_room, palace (history: no cars, no electricity), river, camp, farm, corridor (hospital),
car (inside, driving to the right), villa (front of a house), kitchen, hall (celebration), shop.
- `car`: people sit (`pose: "sit"`) at x 250, 540 and 830 (the driver). `"variant": {"still": true}` on the scene = it has stopped.
- Carried on the head or the shoulder: `{"id": "j", "kind": "water_jar", "held_by": "W", "on": "head"}`; `drop` lets it fall (`fall` = seconds in the air).
- `pose lie` (bed of `bedroom` or `hospital`, props `bed`, `stretcher`), `pose crouch`, `hug` (who, with, dur: parent and child, or two of the same sex),
  gestures cradle (with the prop `baby`), help_up, hold_hand, eat, pour, knock, drive, write, work, wipe_tears, startle, call_out, listen, look_up, doze.
- A vehicle that passes or arrives: `car`, `bus`, `pickup`, `ambulance` at depth 1 with `move`; hide the people who get in, show them when they get out.

### Where things stand in the new places (x in stage px)
**shadow_play.** Actors are always in front of the furniture. Night: `mood night` with `light` 0.5–0.7 is the strongest picture; lamps and fires need more than 0.3.
- old_town: lit door 170, arch 550, second door 925, bench with the cat 850–1090; desktop also a well 1280, doors −175 and 1230. `extras` walk (also in river, corridor, hall, farm).
- old_room: door 65, cushions 230–750 (people sit on the floor), book stand 810, chest 945. Time of the Companions: `"variant": {"plain": true}` on every old_room scene = no books (rolled mat and bowl 750–990, chest with cloths 945).
- Every new shadow story: `"variant": {"open": true}` on its first scene. It counts for the whole film: dark near posts and arches stay at the edges and never slide over the picture.
- palace: the governor's empty seat 540 (keep 430–650 free to show it); guests sit on the floor at 100–300 and 780–980.
- river: steps to the water 325–755, loaded boat 315, boat with a lantern 1130–1210, palms 120 and 965.
- camp: fire 540, coffee pots 700–850; people sit on the floor at 150–400 and 700–950.
- corridor: chairs 297, 440, 582 (no chair prop needed), double door 160, reception 710–1100; desktop also a door at 1280.
- farm: house door 830, free space 150–900, water channel from 505 down to the left.
- car: seats 250, 540, 830 (desktop also −40), all facing right. villa: front door 285, garden gate 140–415, drive gate 730–1050; a car fits at 700–1300 in depth 1.
- shop: counter 220–645 with the scale 360, street door 780–975; stand at 650–1000. kitchen: chairs 607 (faces right) and 931 (faces left), table between, stove 450.
- hall: chairs 168 (faces left) and 912 (faces right), free middle 250–850; desktop also chairs −195 and 1275.
- lie: the bed's centre is 728 (bedroom) and 724 (hospital), head on the right; the sleeper goes there by itself; with `bed` or `stretcher` the head goes to its pillow.
- `door` is an old plank door with warm light in the historical places. Small things in a hanging hand (ring, dates, purse) are hardly seen: `carry`, `give` or a close shot.

**cinematic_25d.**
- corridor: chairs at 120, 245, 365 (no chair prop needed), door ≈960, the lit passage at 480–800 (desktop: doors at −260 and 1730, second row of chairs 1180–1470 further back).
- car: seats at 250, 540, 830 (desktop also −40); driver at 830 with gesture `drive`, dir 1.
- villa: front door at 330; a car fits at 700–1300; gate at 1240 (desktop).
- camp: people sit on the carpet at 100–700; fire at 850 (keep 760–940 free; it needs light > 0.3); someone can stand at 1010.
- river: people stand anywhere; low wall from 520 to the right with a lantern at 742; mooring post at 390.
- farm: water channel at 580–690 behind the people; farmhouse behind 750–1150; baskets at 960 and 1050.
- lie: on a `bed`, or in bedroom and hospital, the head comes on the pillow by itself (within ≈340 px); in home the sofa; in majlis, camp and other rooms a mat and a blanket appear; outdoors the
  person lies on the ground without a blanket.
- kitchen: chairs 620 (faces right) and 900 (faces left), table 760, sink 240, stove 590, fridge 1100, window 225; desktop also a glass door 1425.
- hall: seats 215 and 575 at a table 395, curtain 200–870. shop: door 170, rug 140–600, customer 380–520, counter 610–1230 with the scale 706,
  merchant at 880–940 in depth 1.
- old_town: doors 210 and 860 (desktop also −275 and 1330), lane 440–680, awning 60–390, well 1026.
- old_room: people sit on the floor at 300–800; lamp 280, books 420–710, window 860, book stand 214, chest 550; desktop also a curtain door 1285. Time of the Companions: `"variant": {"plain": true}` on every old_room scene = no books and no stand (cloths and clay bowls 440–690 on the shelf, waterskin 1000, rolled mat and bowl 120–390, folded cloths 790–960 on the floor).
- Every new 2.5D story: `"variant": {"open": true}` on its first scene. It counts for the whole film: the floor shadow of a thing hung high (`y` 260 and more: roof beams, lamps) fades with its height.
- palace: cushioned seat 540, cushions 110 and 950. Parked car: scene `"variant": {"still": true}`.
- States: `tray` 1 full / 0 empty (always give it), `tent` 1 closed flap / 0.5 half, `glass` 0…0.9 water / exactly 1 milk.

**diorama_3d.**
- villa: front door 240, gate 1100–1500 (desktop) open to the street, a car fits at 700–1300. No built-in seat.
- corridor: chairs at 280, 436, 592 (desktop also 1504, 1660), sitting there needs no chair; door −30; opening to the reception 756–1326: keep 700–1300 fairly free. `extras` walk far behind.
- farm: farmhouse door −270, hay −210…−75, field 150–870, water channel 1005, beehives 1146 and 1356; work in front of any of them.
- shop: street door 114; counter 490–1080 with the scale at 924: the merchant stands BEHIND it with `depth: 2`, x 600–850, the customer in lane 0 at 250–450; sacks at 385, 1125, 1230.
- car: seats 250, 540, 830 (desktop also −40), no chair; who sits at 830 holds the wheel by himself; `still: true` works; at night (`light` 0.3) the street lamps sweep through.
- camp: fire 540 (burns from light ≈0.4), coffee pots 700–850; floor seats 150–400 and 700–950; tent poles near 540 and 1000.
- lie: in bedroom and hospital cast the sleeper at 200–500 (he goes to the pillow, the bed turns along the stage; `pose sit` afterwards = on the edge of the bed), helpers at 750 or more; prop `bed`
  within 300 px; elsewhere a mattress appears. A sleeper is ≈540 px long.
- river: steps to the water 240–780, low walls below 200 and above 825, boats about 105 and 1000, palms −195 and 1215, jars 930 and 1026.
- old_town: lit door 20, door 1040, arch with lantern 540, clay bench 1300–1350, jars 240–355; desktop also a well 1434, doors −520 and 1695.
- old_room: window 255, lamp 546, books 855, book stand 837, chest 1026; desktop also a door −810 and a clay bench 1470; people sit on the floor.
- palace: empty seat 540 (keep 430–650 free), carpets 0–400 and 680–1080; people sit on the floor.
- kitchen: sink 255, stove 770, table 825, chairs 560 and 1100, fridge 1200. hall: aisle 315–765, flower arch 540, tables 54 and 1026
  (desktop also −465, −585, 1545, 1665). In both sitting brings its own chair.
- mountain: snow and firs; `"variant": {"dry": true}` = ochre rock, acacias, terraces, a dry valley. Parked car: `"variant": {"still": true}`.
- Two sleepers: at least 600 px apart.

## 3. The reel
A story of up to 178 s: the reel is the whole story, write nothing. A longer one: choose the parts that tell it completely:
`"reel": {"keep": [[a, b], …], "thumb_at": …, "title": …}` in story time (`thumb_at` and `title` only if they must differ).

**Cover of a Sira story (series «قصص من السيرة»):** the picture at `thumb_at` has no person at all, not even a man of today. Under that
series name every viewer takes him for one of the people of the story (m07 showed a father of today who hugs his daughter, and it read as the
Prophet ﷺ and Fatima). Take a place or an object. `tales_verify.py` refuses a cover with people.
- 100–175 s in total, 4–12 parts, each a whole sentence or more. The cut points lie in silences (the `(+0.40)` of `tales_words.py`;
  cut in the middle of it). Start the next part a hair (0.1 s) before its first word.
- It must be a story by itself: hook, who, trouble, turn, **end**. Drop repetitions, side remarks, formulas and secondary episodes.
  Read the kept words aloud one after the other: every pronoun must have its noun, no « then » without a before.
- The picture follows by itself; check that no kept part starts in the middle of a movement that looks odd.

## 4. What must never happen
- All hard rules of `CINEMATIC_STORYBOARD.md` §2. In these stories also:
- **The Prophet ﷺ, prophets and Companions** are never shown, not even as a light: show the place, the road, the object.
- **Death, accidents, illness, violence**: told, never shown. An accident = the car alone on the road, brakes, the light goes out, a hospital
  corridor. A death = an empty chair, a folded garment, people who come to console. No body, no grave, no washing, no blood, no blow.
- **The unseen, dreams of the dead, Paradise**: the teller's face-to-face listener, a window, dawn; never the thing itself.
- **Women**: always in an abaya and hijab, faceless; never alone in a bedroom with a man who is not her husband or family; never touched by a
  man; births and illnesses only as a door, a lamp, a waiting room, a wrapped cradle.
- **Sins told in a story** (theft, drink, an affair): one discreet image (a closed door, a turned back), never attractive, never detailed.
- **Quran, hadith, supplications quoted as text**: heard, not captioned. Quran phrases are hidden automatically (⟦ ⟧ in the words list); for
  the rest add `"no_captions": [[from, to]]` (story time), with a calm neutral picture. Everyday formulas (« الحمد لله », « الله يرحمه ») stay.
- **Real people** (also the teller, his guests, a named doctor or sheikh) are never portrayed: a generic faceless man. A name is written only if
  the story itself says it and it is harmless.

## 5. Captions are read by people: make them right
The words come from speech recognition of dialect. Read **every line** of the words list:
- a plain misspelling or a mis-heard ending of a certain word: `"caption_fix": {"heard": "right"}` (everywhere) or
  `"caption_fix_at": [[time, "heard", "right"], …]` (one place). At most two letters may change; a missing space may be added.
- a phrase the machine misheard (dialect!): `"caption_text": [[from, to, "the words that were really said"], …]` (story time, at most 9 s each) replaces the
  heard words of that range. First look at `tales_words.py <story> --both`: two recognisers heard the recording, and one often has the word the other missed;
  together with the context you nearly always see what was said. Write exactly what the sheikh said, in his dialect. The gate refuses a text that does not sound like
  what was heard. Do not guess: when you are not sure, use the next way.
- a word that is wrong and that you cannot make out: hide it with `no_captions` (that word's time only). A film with many hidden words is a poor film: repair first.
- add «.» or «؟» to the last word of a sentence where the caption line would otherwise run into the next one (`caption_fix_at`). The name of
  Allah must not hang from the sentence before. A negation must never be lost.
- keep the dialect as it is spoken: you correct the machine, not the sheikh.

## 6. The text that goes with the films
Also write `podcast/<project>/copy/<story>.json`:
```json
{
 "reel": {"ar": ["hook line with one emoji", "2–3 sentences: the story without its ending", "a question for the comments"],
          "tags_ar": ["#…", "3 to 5"], "en": ["hook", "2–3 sentences", "question"], "tags_en": ["#…", "3 to 5"]},
 "youtube": {"title": "40–85 letters: the most gripping true sentence of the story, no clickbait that the film does not keep",
             "ar": ["paragraph 1: the situation and the question", "paragraph 2: what the story teaches"],
             "en": "3–4 sentences", "tags": ["10 to 15 Arabic and English search words"],
             "chapters": [[0, "short name"], [45.0, "…"]]}
}
```
Chapters are in story time, at least 3 when the story is longer than 150 s, each at least 15 s; their names do not give the ending
away. MSA, warm and simple, no diacritics, no Quran or hadith text, no name of a private person, no medical or legal advice, nothing that the story
does not say.

## Check the reel with fresh eyes (faults that an independent review found in 12 finished reels, 2026-12-24)
Look at the reel, not only at the desktop film, before you call a story finished:
1. **The last five seconds** show what the last sentence says. Not a cat, not somebody eating while the voice says « سم ». Best ending: one wide shot, held.
2. **The first second** shows the main person or thing whole, not a cat between two headless bodies.
3. **At the turning point** nobody is cut through the face by the portrait edge: camera `on` both ids, `side` between −0.1 and 0.35.
4. **A reel cut never drops the sentence that introduces a person**, otherwise « her father » becomes somebody else's father. Read `tales_words.py <id> --captions` (second half) aloud.
5. In `mosque_in`, `bedroom` and other places with foreground posts, a post must not cover a side of the portrait frame: change `side`.
6. No staff standing upright held by nobody, no moon or lamp behind a head like a halo.
7. A married couple does not touch either: on a shared bench 155 units between them (bus: 462 and 618).
8. The word that names a thing and the thing appear together (the cheque, the letter, the summons go to the person who gets them in the story).
9. **The cuts are heard, not only seen.** `keep` names the words; run `tales_cuts.py <id> --write` afterwards: it moves every cut to the nearest moment where
   the voice is measured quiet (`reel.cut_at`). The gate refuses a cut that falls on the voice. When a word before the cut is still heard, either keep the
   whole word (with its caption) or start after it. `reel.cut_heard` is only for a cut that somebody has listened to.
