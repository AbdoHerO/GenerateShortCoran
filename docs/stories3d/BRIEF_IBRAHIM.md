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
| 1 «ليلة النجوم» | deep night, small lamps: #0f1b2e, sand #6b5a47 | cover: his light and a few men under a sky with one bright star · the explanation (men sit and listen) · the star, then it is gone behind the hill · the moon rises, then sets · last: the empty sky, his light steady |
| 2 «طلوع الشمس» | first light, day, then dusk | «مقام مناظرة» the same circle of men at dawn · the sun rises behind the hills (soft, no big disc, no rays) · it sets · 6:79 his light on the open land, earth and sky wide |
| 3 «سؤال عن الأصنام» | inside a stone hall, daylight from the door | rough stones in a row, men beside them · 21:52-54 his light in front of them · 21:55 the men look at one another · 21:56 cut to sky and earth outside |
| 4 «الأصنام المحطمة» | the same hall, empty, then men come back | the men leave by the door · the hall alone with his light · cut: broken pieces, the big stone whole · the men come back and stop at the door |
| 5 «أمام الناس» | the square, bright day | men gather, soft and cut by the frame · his light in the middle, the big stone behind · 21:64 the men lower their heads · 21:65 they lift them again · 21:66-67 his light, the stones small and dumb on the ground |
| 6 «نار عظيمة» | evening, orange only from the fire | wood in a heap · the fire from far · his blue light calm in it · 21:70 night, embers, his light goes on along the road |
| 7 «بناء الكعبة» | clear morning in a dry valley: stone #b9a68a, sky #a7c1d0 | cover: two blue lights beside low stone walls · three stages by cuts · 2:128-129 one long quiet shot · «فاستجاب الله لهما» the valley at morning, unchanged. End |

## For the reviewer and the owner
- The reciter joins 6:74-75, 6:76-77, 21:63-64 and 21:68-69: recited together or told.
- 2:127: the API writes «Ibrahim» with another small-yeh mark than the second source, so `verify.py` does not pass it. No exception was made: the verse is told from Al-Muyassar and
  2:128-129 are recited. Reciting it needs the owner's decision, as for 21:88.
