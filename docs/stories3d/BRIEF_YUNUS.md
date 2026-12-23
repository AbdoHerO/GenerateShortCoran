# Brief: «يونس عليه السلام», Parts 1, 3, 4, 5, 6 (owner's go: 23 Dec 13:15, after he saw Part 2)

Read first: `BRIEF.md` (toolkit, framing, craft, working rules: all of it applies, with `yunus` for `musa_khidr` and `yn_p<N>` for
`mk_p<N>_3d`) and section 3-5 of `PLAN_PROPHETS.md` (look, shot list, picture decisions, approved by the owner). Part 2 (`yn_p2.js`) is the
approved model: the five other parts must look like the same film. There is no 2D version: the plan is the staging.

## Rules of this story
- Yunus عليه السلام: only the blue labelled light `yunus`. No body, hand, shadow, silhouette, footprint. He never flashes, reddens or shakes in anger.
- Other people: faceless adult men, sprites of `people3d.js` that exist already (villagers, sailors; other cloth colours by `tint`/`lit`, so that they
  are not Musa's villagers). Never a group that can be counted as "his people" or "the passengers": small groups, some cut by the frame or soft.
- What Allah does has no picture: the answer, the favour, the choice, the lifting of the punishment. The picture is calm and does not change at
  those words; no ray, no sudden light, no glow from above. A change of hour happens between sentences, never on His Name.
- The punishment is never shown or suggested: no dark cloud, wind or red sky over the town. No town name, no number, no "before/after" claim about
  when his people believed.
- The fish: a far, soft shadow as in Part 2, no mouth, teeth or eye; in Parts 3 and 4 it is not seen any more (dark water, his light alone).
- Forbidden in the whole film: rainbow, big sun disc, sun rays, lightning, halo, sparkle, `shimmer`; nothing later than the story (dome, minaret, crescent,
  glass lamp, clock, book).
- The words of his call are Quran: only the reciter says them. While he recites 21:87 the picture is one long, quiet shot.

## Sources and staging, part by part (times come from render_data.json, never typed)
| Part | Hour, light | Words → picture |
|---|---|---|
| 1 «رحيل إلى البحر» | afternoon: clay #c9925a, dust #dcbf93, sky #8fb2c9, low sun from the left; then sunset at sea: wood #8a5a34, sea #35566a, horizon #d98e5a; then first night with the ship's lamp | cover: the light on the road between a clay town and the far sea · «أرسله الله إلى قومه فدعاهم» a square between houses, men listening · «فلم يؤمنوا ... فلم ينيبوا» they turn and go, one after another, calmly; the square empties (at «فتوعَّدهم بالعذاب» we stay on his light, nothing else) · «ولم يصبر عليهم ... وخرج من بينهم» he leaves by the town gate, the camera stays, the distance grows · «وركب سفينة مملوءة ركابا وأمتعة» sunset, the loaded ship of Part 2 at the shore, men and bales, the light among them · 37:139 she leaves the shore · 37:140 near her, the rim low over the water · 37:141 night falls, the swell rises, the light on the deck: the last picture leads into Part 2. The lots are not shown |
| 3 «دعاء في الأعماق» | black-green #050b0d, water #0d3138, his light is the only light | «في ظلمات الليل» the sea at night, no ship · «والبحر» we sink until the surface is gone · «وبطن الحوت» full darkness except the blue light · 21:87 one long shot, the camera comes nearer very slowly, the light breathes with the words · 21:88 unchanged until «ٱلْغَمِّ» is completely recited · then, very slowly, the surface seen from below at the first grey of dawn, calm (no rays) |
| 4 «نجاة من الشدة» | from the same dark to a still dawn sea | 37:143-144 the dark deep, the light steady · «بسبب تسبيحه وعبادته لله» quiet water that grows lighter by itself, very slowly · «وكذلك ينجي الله المؤمنين» one still dawn sea · 68:49-50 the coast from far in the first daylight |
| 5 «ظل في أرض خالية» | dawn, then forenoon: sand #d9c7a3, sky #e8cdbb, leaf #6d7a3c | cover: a wide empty land, one broad-leaved plant · «في أرض خالية عارية من الشجر والبناء، وهو ضعيف البدن» nothing but ground and sky, the light low and dim on the sand · 37:145 the camera rises: how wide and empty it is · 37:146 direct cut: the plant stands over the light (no growing) · «شجرة من القرع تظله» «تظله بظلها الظليل» the shade of the leaves moves on the sand, the light is a little stronger. The plant is a gourd (القرع): big soft lobed leaves on thick green stems, arching over him; no fruit to count, no flies, no animal |
| 6 «العودة إلى قومه» | morning: warm clay #cf9c66, sky #a9c4d2 | 37:147-148 his light comes back on the same road to the same town as in Part 1 · «لما أيقنوا ... تابوا إلى الله» quiet houses, doors open one by one, men stand at them, heads slightly bowed at most (no act of worship) · «كشف الله عنهم» unchanged · «يستمتعون» the whole town in the morning, open windows, a few men going their way · «وهذا وعد وبشارة لكل مؤمن» sea, shore, morning; his light faces the horizon. End |

## Who builds what
- **Town writer** (Parts 5/6 of Musa): the set of the town (road, square, gate, houses, the same in the evening light of Part 1 and the morning of Part 6;
  bigger than Musa's village and not recognisable as it), `yn_p1.js`, `yn_p6.js`.
- **Sea writer** (Yunus Part 2): `yn_p3.js`, `yn_p4.js`, `yn_p5.js`, and for Part 1 the ship shots as `yn_p1_ship.js`, an exported list of shots with
  their sets that `yn_p1.js` appends (agree on the name of the time variables: use `story.timeline` and `onWords`).
- `sfx` go into the part's entry in `pipeline/story/yunus.json` (same rule as before: read fresh, change only your entry), then `story_movie.py prepare`.
- **YouTube version**: it replays the film on a time map; a recited slot becomes shorter there. So no picture may depend on a recited word alone.
- **Plates**: put the lines `<set> <shot>` at the TOP of `data/plates3d/_queue.txt` (after comments); the queue takes them between two exports.
