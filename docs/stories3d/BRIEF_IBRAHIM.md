# Brief: «إبراهيم عليه السلام», seven parts (texts ready 23 Dec 14:32; pictures come after Nuh)

Read first: `BRIEF.md`, section 7 of `PLAN_PROPHETS.md`, `BRIEF_YUNUS.md` and `BRIEF_NUH.md` (their rules on Allah's acts, people and the YouTube version apply here too).
Texts and order: `pipeline/story/ibrahim.json`. Scenes `ib_p<N>.js`.

## Rules of this story
- Ibrahim عليه السلام: only the blue labelled light `ibrahim`; Ismail عليه السلام (Part 7) a second blue labelled light. Never a body, hand, shadow or age. His father is not drawn.
- **«هذا ربي» is a debate with his people**, to bind them to tawhid: the explanation of the tafsir is in the same part, before the words. The picture supports it: his people are
  there and listen; the light does not turn to the star, the moon or the sun in worship, does not move towards them and does not bow. The star sets, the moon sets, the sun sets.
- **Idols**: rough blocks of stone, no face, no features, no beauty, no offerings on fire, nobody prostrates or prays to them.
- **Breaking**: no hammer or axe that moves alone, no blow seen; a cut from whole stones to broken pieces, the big one is left.
- **The fire** (Part 6): the fire is far or behind; nobody is seen thrown in, no machine, no burning person. His light stands in it, calm and whole. The picture does not change at Allah's words
  and nothing cool, green or flowery grows in the fire (that is not in the two tafsirs). No joy or torture in the crowd: soft backs.
- **The Kaaba** (Part 7): only the low walls of plain stone at the stage of the foundations, in an empty valley between dry mountains; no black cloth, no door, no mosque, no
  pilgrims, no zamzam, no black stone. Stones never move alone: the wall is higher after a cut. «رسولا منهم»: the Prophet ﷺ is never shown or hinted at; the picture stays on the valley.
- People: faceless adult men, no countable "whole people". No pyramids, ziggurat, crown or name plate of a city; no date.

## Staging, part by part (times come from render_data.json, never typed)
| Part | Hour, light | Words → picture |
|---|---|---|
| 1 «حوار تحت النجوم» | deep night, small lamps: #0f1b2e, sand #6b5a47. Open land at the edge of a small settlement (set `ib_hills.py`): low rocky hills, a few low plain houses of pale stone with flat roofs far off, an old low wall; no tents: his people are settled («في بيت واحد») | cover: his light and a few men under a sky with one bright star · the explanation (men sit and listen) · the star, then it is gone behind the hill · the moon rises, then sets · last («المعبود لا بد أن يكون قائما ...», both versions): the empty sky, his light steady among the listening men |
| 2 «الشمس تغيب أيضا» | first light, day, then dusk | «مقام مناظرة» the same circle of men at dawn · the sun rises behind the hills (soft, no big disc, no rays) · it sets · 6:79 his light on the open land, earth and sky wide |
| 3 «سؤال عن الأصنام» | inside a stone hall, daylight from the door; the stone of `ib_hills.py` (below) | rough stones in a row, men beside them · 21:52-54 his light in front of them · 21:55 the men look at one another · 21:56 cut to sky and earth outside |
| 4 «الأصنام المحطمة» | the same hall, empty, then men come back | the men leave by the door · the hall alone with his light · cut: broken pieces, the big stone whole · the men come back and stop at the door |
| 5 «أمام الناس» | before the open door of the hall, bright day | men gather, soft and cut by the frame · his light in the middle; the stones stay inside («في بيت واحد»), the big one seen through the door · 21:64 the men fall silent and look at one another · 21:65 they turn back to face him (no bowing or lifting of heads: the verse says the reverse picture) · 21:66-67 his light, the stones small and dumb in the hall |
| 6 «نار عظيمة» | evening, orange only from the fire | wood in a heap · the fire from far · his blue light calm in it · 21:70 night, embers, his light stays where it is, calm (no departure: not in these verses) |
| 7 «بناء الكعبة» | clear morning in a dry valley: stone #b9a68a, sky #a7c1d0 | cover: two blue lights beside low stone walls · three stages by cuts · 2:128-129 one long quiet shot · «فاستجاب الله لهما» the valley at morning, unchanged. End |

## The stone of Parts 1 to 5
The houses and the old wall of Parts 1 and 2 and the hall of Parts 3 to 5 are built from the same pale dry limestone: `pale_stone()`, `PALE` and `COURSE` in
`pipeline/plates3d/ib_hills.py`. Colour about #9b8e7b (shade), #baac98, #cec2ae, #ded4c1 (light); blocks in level rows 0.24-0.34 m high, 0.42-0.90 m long, worn round edges (5 cm),
narrow dark joints. Roofs flat, one row of blocks round the edge, doors and lintels of plain dark wood.

## For the reviewer and the owner
- The reciter joins 6:74-75, 6:76-77, 21:63-64 and 21:68-69: recited together or told.
- 2:127: the API writes «Ibrahim» with another small-yeh mark than the second source, so `verify.py` does not pass it. No exception was made: the verse is told from Al-Muyassar and
  2:128-129 are recited. Reciting it needs the owner's decision, as for 21:88.
- Independent text review 23 Dec 14:55 (all findings applied): in Part 1 the conclusion of the debate is told in both versions; in Part 2 «فلما غابت، قال لقومه» comes before his declaration; in
  Part 5 the purpose of «بل فعله كبيرهم هذا» is told before and after it; Part 6 (YouTube) says that the fire was cool and safe for him. Titles of Parts 1 and 2 changed.
