# Brief: «نوح عليه السلام», seven parts (texts ready 23 Dec 14:20; pictures start when the Yunus writers are free)

Read first: `BRIEF.md` (toolkit, framing, craft, working rules, with `nuh` for `musa_khidr` and `nh_p<N>` for `mk_p<N>_3d`), section 6 of
`PLAN_PROPHETS.md`, and `BRIEF_YUNUS.md` (its rules on Allah's acts, people and the YouTube version apply here too). Texts and order: `pipeline/story/nuh.json`.

## Rules of this story
- Nuh عليه السلام: only the blue labelled light `nuh`. No body, hand, shadow or silhouette. **No tool or plank ever moves by itself**: the ship advances by
  direct cuts between moments (ribs, then planks, then the finished hull); tools lie still.
- **His son is never drawn**, nor any figure alone on a mountain, nor his wife. **No drowning**: nobody in the water, no hands, no floating things or clothes, no
  roof with people. The flood is water, wind, ship and mountain only.
- **The number of believers is never shown** (the Quran only says few): seen from behind, soft or cut by the frame, never a whole countable group.
- What Allah does has no picture: «بأعيننا», «بمرأى منا», «فتحنا أبواب السماء», the revelation, the answer in 11:46, the blessing. Rain is rain: no gate, hole or
  beam in the sky. The picture stays calm and does not change on His words.
- What the disbelievers say is always attributed in the narration; the picture never agrees with it (no angel idea, no "madman" sign, no weak or ugly look for believers).
- **Nothing from other traditions**: no rainbow, no dove or olive branch, no raven, no house-shaped ark with animal heads at the windows, no size, no number of days.
- Al-Judi: a mountain without name plate of a country, map or landmark. Never say or show that the ship still exists today.
- The 54:13 ship is made of planks and nails: both may be seen. No sail plan, flag or decoration that a viewer could take for a fact; keep the hull partly out of frame.
- Idols are not needed and not drawn. Also forbidden, as in Yunus: sun rays, halo, sparkle, lightning on people, things later than the story.

## Staging, part by part (times come from render_data.json, never typed)
| Part | Hour, light | Words → picture |
|---|---|---|
| 1 «دعوة طويلة» | day, then night in the same place: earth #b98a5c, sky #9dbccc; night #1b2a3c with small lamps | cover: the light in front of a wide old settlement · 71:2 men stop and listen · 71:5-6 the same square by day, then by night (cut between sentences), men leave it calmly · «وضعوا أصابعهم في آذانهم ... وتغطَّوا بثيابهم» two or three men, half cut by the frame, do exactly this · 71:8-9 the open square, then one door in a quiet lane · «كل هذا حرص ونصح» his light, still there |
| 2 «جواب القوم» | late afternoon, warm shade | «فقال رؤساء الكفر من قومه» men in better cloth stand higher, on steps · «لا أسألكم على دعوتكم ... مالاً» his light on the bare ground, nothing beside it · «أن أطرد المؤمنين» simple men sit near the light, soft, not countable · 11:32-33 the space between the two sides, the light does not move back |
| 3 «بناء السفينة» | cool morning to noon: wood #a8733f, dust #d8bd92 | cover: a hull's ribs on dry ground · 11:36 a calm wide plain, evening · «واصنع السفينة» wood, planks, nails, a simple adze, lying · «وجعل يصنع الفلك» three moments by cuts: keel, ribs, planks · 11:38-39 men pass by and point or laugh with the body only, then go on; the hull stands |
| 4 «الاستعداد للرحيل» | grey daylight, first wind | cover: a clay bread oven with water coming out of it · «ونبع الماء بقوة من التنور» water runs over the clay floor · «من كل نوع ... ذكرًا وأنثى» pairs walk up a ramp (sheep, cattle, camels, goats, birds of the place): backs and legs, calm · «ومن آمن معك» soft backs · 11:41 the ramp is empty, the hull waits, water reaches the wood |
| 5 «وسط الطوفان» | storm, dark blue-grey #22323d, foam #b9c6c8 | 54:11-14 rain on ground, springs of water from the ground, the waters meet, the ship is lifted · «في موج» high waves, the small ship · «ونادى نوح ابنه» his light on the deck, a far mountain in the rain, nobody on it · «وحال الموج» one wave passes before the camera and the mountain is gone |
| 6 «سكون الماء» | storm to still grey, then first light | «ويا سماء أمسكي» the last drops, rings on flat water · the water goes down on a slope of rock · «على جبل الجودي» the hull rests, seen from below and far · 11:45-47 one long quiet shot: his light on the deck; nothing changes during 11:46 |
| 7 «أرض جديدة» | clear morning: grass #7f8f55, sky #a9c6d6 | the ramp, his light comes down to wet new ground · «فبارك الله في الجميع» wide green land, the pairs graze far off · 29:15 the plain and the mountain far behind · 37:75-79 his light on the open land, morning grows slowly, still end |

## Sets to build (Blender, `pipeline/plates3d/`)
1. `nuh_town` (old settlement on a plain; day, night, late afternoon): not Musa's village and not the town of Yunus. 2. `nuh_yard` (dry plain with the ship in three
states, ramp, oven court). 3. `nuh_flood` (procedural sea like `sail_eve`, higher; rain in the front layer; hull; rock slope). 4. `nuh_land` (the mountain, the rested hull, green plain).
5. Sprites in `people3d.js`: fingers in the ears, face covered with the cloak, men on steps, pointing passer-by; animals: pairs of sheep, goats, cattle, camels, birds (walk cycles).

## For the reviewer and the owner
- The reciter joins Hud 41-45 and gives no clean cut at 48: these events are told from the tafsir; Al-Qamar 11-14, Al-Ankabut 15 and As-Saffat 75-79 are recited.
- 71:7 (two very short word timings) is told, not recited. 11:36 is told without its middle clause, because Al-Muyassar repeats the wording of the verse there.
