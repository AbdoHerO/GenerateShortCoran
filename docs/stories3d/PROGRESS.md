# 3D stories: progress

## «موسى والخضر» remake (owner 2026-12-23: remake all six parts, publish only when complete)
| Part | Sets | Scene | Reviewed | Video | YouTube video | Drafts |
|---|---|---|---|---|---|---|
| 1 | done (heal_p1.py after any new render of coast_p1 c1 k1 v1, coast_morn c2 m1) | mk_p1_3d final after the review, both checks passed | lead: yes; independent reviewer: all findings fixed. Note for the review sheet: the night after the rock (18:62) is in the hadith quoted by Ibn Kathir on 18:65, not in the two tafsirs | done 23 Dec 11:20: 89.9 s, -16 LUFS, narration heard 97-98 % (cover redrawn: series line readable) | held | |
| 2 | done | mk_p2_3d final after the review, both checks passed | lead and independent reviewer: yes | done 23 Dec 06:54 and sent to the owner; exported once more at the end of the queue (lit text follows the voice) | in the queue | |
| 3 | done (8 plates; heal_p3.py after any new render) | mk_p3_3d final without the sailors, both checks passed (12:00); next: no water through the hole (al-Baghawi 18:71: «لم يدخلها الماء»), then `CREW = true` when the sailors' actions are built | lead: yes; independent review after the sailors | | | |
| 4 | done (after any new render: `heal.py all`) | mk_p4_3d final after the review, both checks passed | lead and independent reviewer: yes | done 23 Dec 07:54 (53 s, -15 LUFS, file checked, sent to the owner); once more at the end of the queue (a step on the plank, so that no light touches a name) | in the queue | |
| 5 | done (`heal_p5.py` after any new render of village_gold g2 l1, village_dusk d1) | mk_p5_3d final with the villagers, both checks passed on the final code (12:40) | lead: yes; independent review: 10 findings, 9 fixed, the cracks of the wall kept (note for the reviewer); accepted 12:42 | done 13:21: 45.6 s, -14.9 LUFS, sent to the owner | in the queue | |
| 6 | done (after any new render: delete the shot's `*_raw`, then retouch_p6.py) | mk_p6_3d final after the review, both checks passed | lead and independent reviewer: yes (all findings fixed) | done 23 Dec 09:02 (86 s, -16 LUFS, file checked, sent to the owner) | in the queue | |

- People (sailors, villagers): **approved by the owner on 2026-12-23 (09:28 UTC)**, the look and the movements of the pictures sent. The full sequences are being built (villagers first, then sailors); then `VILLAGERS` (mk_p5_3d) and `CREW` (mk_p3_3d) go on.
- Then: new versions on Creative Hub (drafts), both versions, and ask the owner for the dates.

## Next: Yunus, then Nuh, then Ibrahim (owner's choice, 2026-12-23)
Plan (verses, parts, look, shot list, picture decisions): `docs/stories3d/PLAN_PROPHETS.md`, sent to the owner as a PDF. Story file:
`pipeline/story/yunus.json` (six parts; narration from Al-Muyassar and, in four places, As-Sa'di: `"tafsir": "91"`).
- Gate: ONE test scene (Part 2 «وسط الأمواج», 28 s, voice and recitation ready in data/story_movie/yunus_p2) is shown to the owner before the rest is built.
- State (11:30): sets, sea and sounds done, draft checked by the lead (narration heard 100 %, -14.4 LUFS); final plates in the queue (s1 s2 done); waits only for sailor1-3 `stand`, then set + motion check, then `video yunus 2`. Six parts because ad-Dussary joins 37:139-140-141.
- Before any other part: `audit_surah.py` for 37, 21, 68 (joined verses), then a verified storyboard of each passage for `prepare.py`.

## Held video exports (23 Dec, 11:16)
The long exports wait in `data/plates3d/_queue_later.txt` until the villagers and sailors are built: `videoyt 2, videoyt 4, video 2, videoyt 6,
video 4, videoyt 1`. When the last sailor is done, append that file to `_queue.txt`, then add 3 and 5 (both versions).
Parallel export measured on Part 1: 2698 frames in about 30 minutes with 3 browsers. Pieces can be replaced: cut at a keyframe with
`ffmpeg -f segment -segment_frames N -c copy` (never `-ss` with `-c copy`: it goes back to the keyframe before).

## Owner's standing instructions (23 Dec 12:15 and 12:40)
- **Usage limit:** no pause at 90-95 % of the weekly limit. The owner has a free reset from Anthropic: when the weekly use reaches **99 %, tell the
  owner to reset it** (83 % at 12:41). Read it every turn (`rate_limit_event`, `seven_day.utilization`). Commit and push after every step; the render queue goes on
  without tokens.
- **Full film of every prophet story, uncut:** besides the parts, the whole story in one video goes to the Creative Hub as a draft, in both versions
  (with the recitation; narration only for YouTube): `story_movie.py long`. For Musa and al-Khidr, Yunus, Nuh, Ibrahim and any later story.
- **Tell the owner when everything is finished.**

## Exports released 23 Dec 13:08
The last sailor is drawn, so the held exports run in `_queue.txt`: Part 5 (both), then YouTube 2 and 4, 2, YouTube 6, 4, YouTube 1. Still in
`_queue_later.txt`: Part 3 (both, after its independent review) and the uncut film (both). Then drafts in the Creative Hub.
Exports use 2 browsers since 13:44 (a Blender look beside 3 browsers used up the memory and stopped one export; it runs again by itself).
Musa Part 3 with the sailors: SET3D OK, MOTION OK (weakest window 32 %); independent review 13:56: nothing against the sources; findings 1-9 fixed 14:02 (dark gap round the plank until it opens, calmer grass, steersman before the tiller, foam at the waterline, one plank of wood, no shadow over a robe, softer swell, depth in the hole, men on the passing ship); both checks passed again 14:09 (weakest window 30 %), the two exports are in the queue. Left as reviewer notes: the far ship on the cover, a few bright specks in the seams of the hold. People writer: all men built and checked (13:46).

Part 4 before its new exports: dark dashes on the far hills (seen at 7.5 s in the video of 23 Dec 07:54) removed with the step `shore`, now in `heal.py`
(cove c1 c4, cove_gray c4 g2). Part 3: sailors placed (13:12), stills accepted; both checks and the 40-frame sheet run in the lock, then the independent review.

## Yunus: approved by the owner 23 Dec 13:15 («ابن بقية قصة يونس»)
Rules, staging and who builds what: `BRIEF_YUNUS.md`. All 24 voice pieces made and heard back (no flag; to listen: p5_01, last word «البدن»).
Recitations: 37:139-148, 68:48-50 and 21:87-88, all PASSED. 21:88: the API writes «ننجي» with a tatweel under the small noon, the second source without
it; **accepted by the owner (23 Dec 13:37) for this verse only** (`VERSE_EQUIVALENCES` in `verify.py`; an altered letter still fails).
| Part | Length | Writer | Scene | Reviewed | Video | YouTube |
|---|---|---|---|---|---|---|
| 1 رحيل إلى البحر | 49.5 s | town + sea writer | in work | | | |
| 2 وسط الأمواج | 27.7 s | sea writer | done | lead, owner | done 13:02 | |
| 3 دعاء في الأعماق | 56.2 s | sea writer | done with 21:88 recited, both checks passed (13:43), word «ننجي» seen at full size; export after the independent review of the story | lead: yes | | |
| 4 نجاة من الشدة | 52.0 s | sea writer | built, both checks passed (14:08); two changes asked: readable name in the water, a second nearer view for 68:50 | lead: yes, after these | | |
| 5 ظل في أرض خالية | 43.8 s | sea writer | | | | |
| 6 العودة إلى قومه | 49.4 s | town writer | | | | |

## How the work runs
- Plates: `pipeline/plates3d/queue.sh` works through `data/plates3d/_queue.txt` alone (log `_queue.log`). The writers (sub-agents) are
  stopped while they wait; the lead wakes each one when its plates are done.
- For the independent reviewer, Part 1: the fish's way (open channel, no glow), the basket beside Yusha' (none in Part 2's approved
  opening), the hours of the long walk shown by light only.

## Nuh عليه السلام: texts ready 23 Dec 14:20, no pictures yet
- `pipeline/story/nuh.json` (check PASSED, 7 parts); six passages fetched, the five recited ones verified (PASSED) and prepared; voice recorded (14:36), parts prepared: 78, 66, 64, 61, 70, 71 and 60 s. Brief: `BRIEF_NUH.md`.
- Voice, for the owner's ear: p5_03 «ونادى نوح ابنه» (never recognised: the two words run together); also under the threshold, only long vowels: p3_02, p3_03, p3_05, p3_06, p4_02, p6_03, p6_07, p7_04.
  Very short sentences are clearer at speed 0.8.
- The reciter joins Hud 41-45 (and no clean cut at 48; 48 has a word without timing): these verses are told from the tafsir. Al-Qamar 11-14, Al-Ankabut 15 and
  As-Saffat 75-79 are recited for the same events. 71:7 has two very short word timings: told, not recited. `11_48-49_r97` is a text source only.
- Next: sets and sprites (list in the brief), when the Yunus writers are free.

## Ibrahim عليه السلام: texts ready 23 Dec 14:32, no pictures yet
- `pipeline/story/ibrahim.json` (check PASSED, 7 parts), passages 6:74-79, 21:51-70, 2:128-129 verified (PASSED). Brief: `BRIEF_IBRAHIM.md`. No join at Al-Baqarah 126-130; passages prepared; voice recorded (14:46). Parts: 58, 55, 74, 61, 86, 46 and 77 s; YouTube 53, 43, 59, 54, 84, 38 and 67 s (Nuh on YouTube: 70, 56, 53, 51, 59, 59, 48 s).
- Voice, for the owner's ear: p5_01 (0.75, only endings of words).
- Yunus Part 4 accepted 14:39 (two coast views, name readable; weakest motion window 0.86 %, YouTube data 0.89 %); it waits for the independent review.
- `story_build.py check` is stricter since 14:30: it also sees words written with a dagger alef («هذا»). All four stories were checked again; only Ibrahim had hits, corrected.

## Independent text review of Nuh and Ibrahim (23 Dec 14:55)
- 17 findings on the texts, 2 titles, 6 on the picture plans: all applied the same hour (see the last lines of the two briefs). New sentences are being recorded; then `story_movie.py prepare` for
  all parts, both versions. The same reviewer now reads the texts of Yunus and Musa (YouTube version above all) before their exports.
- `story_build.py check`: sees dagger-alef words and verbs with a silent alif; NOTE lines show verse wording across two neighbouring pieces.
- Same reviewer, texts of Yunus and Musa (15:00): the recited version of Musa is clean, so its exports go on. **Held** (`_queue_later.txt`): `videoyt musa_khidr 4, 5, 6`. Corrected in the story files:
  Musa YouTube P4 (who speaks), P5 (the condition of the parting), P6 (the treasure, the father's goodness, the will of his Lord); Yunus P3 (explanation of «فظن أن لن نقدر عليه» and of his
  "wrongdoing", both versions), P5 (Allah made the plant grow; doubtful word of the API text left out), P6 (10:98 told with its exception; 21:88 before «وهذا وعد وبشارة»; whom he was sent to).
  Order now: voice, `prepare` both versions, writers re-time Yunus P3, P5, P6, then the three YouTube films of Musa go back into the queue.
- The old 2D YouTube versions of Musa (22 Dec) have the same gaps: all their planned posts are CANCELLED in the Creative Hub (checked 15:00); they must not be published. The 3D version replaces them.
- 15:30, repair: when the pieces are renamed (new texts), `words.json` must move with the recordings (the scenes read `narration[n].marks`; `prepare` prints WARNING lines when they are missing: read them).
  Carried over for Yunus and Musa; `story_words.py` hears only the new sentences, then `prepare` again: Yunus 2, 3, 5, 6 and Musa 1, YouTube 1, 4, 5, 6. `story_build.py voice` no longer records a flagged sentence
  again by itself (only with `--only` or `--retry`): films and scenes are timed on the take in use. Four Musa and four Nuh takes were restored from the previous folder.
- For the owner's ear, new sentences: Musa YouTube p5_03 («شرطتَ»), p6_05 («والفضة»).
- 15:34: Yunus and Musa data repaired, marks in every piece (Musa YouTube 2 and 3 never had them: prepared again now). **Yunus Part 1 ship shots accepted** (sheets looked at; the whole part still needs
  motion, SET3D and the town half's sheet, town writer). Sea writer: Part 3, then 5. Running after each other: checks of `musa_khidr` YouTube 5, 6, 4 (then back into the queue), word times and data of Nuh and Ibrahim.
- 15:50: **Yunus Part 1 accepted** (whole part, both versions: SET3D OK, weakest motion 2.87 %; sheets looked at; sound not heard). Part 6 staged on the new texts, waits for `town_lane st`, `v1`, `town_shore b1`.
  `musa_khidr` YouTube 5: SET3D OK, weakest motion 8.06 % → back in the queue before `videoyt musa_khidr 2`; 6 and 4 being checked.
- 15:55: Yunus Part 6 waits for its last plates (the writer is woken when `town_shore b1` is done). Meanwhile the town writer starts **Nuh Parts 1 and 2** (set `nuh_town`, files `nh_p1.js`, `nh_p2.js`, `nh_town.js`); previews first,
  full plates at the end of the queue. The shared `yn_town.js` got new helpers after Part 1 was accepted: look at Part 1 once more (SET3D, a few stills) before its export.
- 16:05: `musa_khidr` YouTube 4, 5, 6 pass SET3D and MOTION on the corrected texts, pictures under the new sentences looked at (the chest shows at «تحته كنز لهما»): all three back in the queue.
  **Yunus Part 3 accepted** (sheets looked at; YouTube: new key `"yt_rate": 2.0` for the quiet slot, 52.2 s, checks to be run once more by the sea writer). Part 5 is re-timed and waits for its plates up to `bare3d r1`.
  Sea writer meanwhile: **Nuh Parts 3 and 5** (hull in three states, `nuh_yard`, `nuh_flood`, files `nh_ship.js`, `nh_p3.js`, `nh_p5.js`).
- 16:09: **Nuh and Ibrahim: timing of all 14 parts ready in both versions**, marks everywhere except Nuh p5_04 (3 words, lit evenly). Lengths with recitation: Nuh 82, 74, 78, 61, 87, 93, 60 s;
  Ibrahim 71, 55, 73, 61, 108, 46, 77 s. YouTube: Nuh 80, 68, 59, 51, 78, 89, 48 s; Ibrahim 69, 43, 79, 54, 97, 38, 63 s. No `sfx` lines yet (the scene writers add them).
- 16:12: Yunus Part 3 passes SET3D and MOTION in both versions with the shorter quiet slot; Part 2 SET3D OK in both (run MOTION once more before its export). New in `parable_core.js`: `K.warp` = the time map of the YouTube
  version for the scene (null in the Quran version): haze, rain and waves can keep real time where the film runs faster or slower.
- 16:25: `nuh_town` previews approved with small changes (rounder trees, flatter reed and mud roofs, bluer night); 7 full plates will go to the end of the queue. `story3d.js` knows `nuh`, `ibrahim`, `ismail` (blue lights).
  `town_lane` st and v1 done, `town_shore b1` rendering: then Yunus Part 6 is finished first.
- 16:32: Nuh Parts 3 and 5: 15 previews of the ship (keel, ribs, planks, finished), yard, flood and deck looked at and approved with small changes (`out/wip/nuh_previews.png`); full plates at the end of the queue,
  fewer if one plate can give two views. Both writers go to Yunus Parts 5 and 6 by themselves as soon as the queue log shows their last plate.
- 17:32: **Yunus Part 6 accepted** (SET3D OK, weakest motion 10.3 %, both versions; sheets looked at, sound not heard). Independent picture review of Yunus 1, 2, 3, 4, 6 started (Part 5 later).
  **Queue order changed:** the ten Musa films first (`videoyt 5`, `videoyt 2`, `video 2`, `video 4`, `videoyt 4`, `6`, `1`, `video 3`, `videoyt 3`), then the last five plates of Yunus Part 5, then Nuh's plates. Plates take up to 30 min now.
- 17:50: **Independent picture review of Yunus 1, 2, 3, 4, 6 back.** One thing to correct before publishing: Part 4, 68:49, his light must not stand on the bare land during the condition «لولا ...» (sea writer). Improvements given to both
  writers: men not countable (6, 1), one site for the town, torn edges in the lane, glow only on his own words and no drawn fish outline (3), night deck and join 1 to 2, direction on the cover of 1. Texts and titles: nothing found.
  For the owner to know: Part 6 follows the order of the verses (return, then how his people believed); no picture says when. Exports of Yunus wait for these fixes; Part 5 gets its own review.
- Nuh sprites: 10 to 12 actions only, after the Musa films and the last Yunus plates.
- 18:21: **`musa_khidr_part5_yt.mp4` exported and checked** (56.7 s, 46 MB, no black or frozen frames, -15.6 LUFS, voice heard back 86 to 99 %, sheet looked at). Finished Musa films: recitation 1, 5, 6; YouTube 5. Eight to go, about 35 min each
  while the writers work beside them. `check_video.sh` hears the voice with a longer limit now. Weekly usage 96 %.
- 18:50: **`musa_khidr_part2_yt.mp4` exported and checked** (52.5 s, voice heard back 99 to 100 %, no black or frozen frames, sheet looked at). Next in the queue: `video 2`, `video 4`, `videoyt 4`, `6`, `1`, `video 3`, `videoyt 3`.
  **Yunus Parts 1 and 6: review fixes accepted** (`out/wip/yn3d_fixes_town.png`). Part 1 can be exported. Part 6 waits for the plate `town_lane v2` (in the queue after the other Yunus plates); then `heal.py town_lane v2`
  (starts by itself: scratchpad `heal_v2.sh`), SET3D and MOTION again on the real plate, then its export. Weekly usage 97 % at 18:40.
- 19:02: **Yunus Parts 2, 3, 4: review fixes accepted** (`out/wip/yn3d_fixes_sea.png`; SET3D and MOTION OK in both versions): 68:49 shows the empty coast from far, his light only from 68:50 on calm water. They can be exported.
  **Part 1 held:** a grey band on the horizon through the gate (6.3 s, 20.5 s), from `heal.py` on the `town_aft` plate; the town writer repairs it, then SET3D and MOTION again.
  Lesson: SET3D does not see a plate's end where live sea or sky fills the hole: look at the edges by eye. One browser at a time per writer (out of memory at 18:00).
- 19:18: **Nuh Parts 3 and 5 run on stand-in plates in both versions** (sheets `out/wip/nuh_p3_stub.png`, `nuh_p5_stub.png`, looked at: right story, nobody in the water, no son drawn, the chiefs never point at his light).
  To do on the final plates (tenth plate `nuh_yard_ribs r1`, the cover of Part 3, now right after `nuh_yard_whole w1` in the queue): final men with `point` and `laugh`, `prepare` both versions (new sounds in `nuh.json`), the YouTube sounds of Part 5
  (springs about 2 s late, ship's waves 1.4 s early), SET3D of Part 5, MOTION of both. The sea writer waits for the plates of Yunus Part 5 (wake it when `bare3d r1` is done). The town writer repairs the gate of Yunus Part 1.
  New in the shared code: `K.told` (the sentences of the YouTube version, null in the Quran version). Weekly usage 98 %.
- 19:42: **`musa_khidr_part2.mp4` exported and checked** (recitation version, 59.9 s, voice 99 to 100 %, no black or frozen frames, sheet looked at): 6 of the 12 Musa films finished (recitation 1, 2, 5, 6; YouTube 2, 5). `video 4` runs since 19:19.
  **Yunus Part 1 accepted** (gate clean, stills looked at, SET3D and MOTION OK in both versions after the repair): both versions are in the queue after the uncut Musa films, before Yunus 2, 3, 4. Weekly usage 98 %.
- 20:00: **`musa_khidr_part4.mp4` exported and checked** (recitation version, 52.6 s, voice 98 %, no black or frozen frames, sheet looked at): 7 of 12 Musa films. The owner's weekly window is reset (0 % at 19:50), the 5-hour window too (until 24 Dec 00:40).
  Queue: Musa films, the two uncut films, then the plates of Yunus 5 and 6, then the films of Yunus 1 to 4. The sea writer starts Nuh Part 4 (ramp, oven court) and Part 6 on stand-in plates; the town writer goes on with Nuh 1 and 2.
- 20:05: **`pipeline/story_publish.py`: one upload tool for both versions of every story** (`story_movie.py publish pipeline/story/<id>.json [--yt] [--only 1,4,long] [--upload]`; without `--upload` it only rehearses). Surahs, verses and tafsirs of the captions
  come from the prepared data; `movie.caption_notes` adds one line per part (Musa 3, 4, 5: the wisdom comes in Part 6); it refuses a film that is missing or older than its data (`--allow-old N` after checking).
  Musa: `video 1` is older than its data (prepared again at 15:29), but its sound is identical to today's mix (correlation 1.000 all along) and its scene did not change: use `--allow-old 1`.
  Musa 1 and 6 (recitation) looked at again: good.
- 20:10: **Nuh Parts 1 and 2 run on draft plates and stand-in men in both versions**, SET3D and MOTION OK, sheet `out/wip/nh_town_standins.png` looked at and accepted. Open: 11 sprites (after the uncut Musa films: `point`, `laugh` first), the seven plates (last in the queue),
  `prepare` with the new sounds (town writer, now). **Ibrahim started:** the town writer builds the set `ib_hills` and Parts 1 and 2 on drafts. The upload rehearsal of Musa 1 and 4 passed (ZIP valid, nothing uploaded).
- 20:08: **`musa_khidr_part4_yt.mp4` exported and checked** (46.3 s, voice 98 to 100 %, no black or frozen frames, sheet looked at): 8 of 12 Musa films. Left: `videoyt 6` (runs since 20:04), `videoyt 1`, `video 3`, `videoyt 3`, then the two uncut films.
- 20:25: **`videoyt musa_khidr 6` was killed at 20:16 (out of memory: a Blender draft of 5.9 GB ran beside the export); the queue started it again at once.** New guard: `pipeline/plates3d/draft.sh <command>` (one draft at a time on the machine, waits for 7 GB free,
  `MEM_GB=3` for a browser), and `lib3d.py` marks every Blender run outside `heavy.sh` as the first one to stop when memory runs out. Both writers told. The FAIL line is removed from `_queue_done.txt` (two failures would skip the job).
- 20:57: **`musa_khidr_part6_yt.mp4` exported and checked** (second try, 37 min; 93.9 s, all nine sentences heard back 97 to 100 %, no black or frozen frames, sheet looked at): 9 of 12 Musa films. `videoyt 1` runs since 20:54; then `video 3`, `videoyt 3`, the two uncut films.
- 21:10: **Ibrahim, set `ib_hills` approved with one change** (look sheet `out/wip/ib_hills_look.png`): star, moon and sun small and plain, they go down behind the hills by themselves; six plates for Parts 1 and 2. No tents: his people are settled (they have a house for the
  idols), so the edge of a small settlement of pale stone, the same stone as the hall of Parts 3 to 5. `prepare` of Nuh 1 and 2 done in both versions, no warnings. Sprites of Nuh after the uncut Musa films.
- 21:36: **`musa_khidr_part1_yt.mp4` exported and checked** (90 s, five sentences heard back 95 to 99 %, no black or frozen frames, sheet looked at): 10 of 12 Musa films. `video 3` runs since 21:32, then `videoyt 3` and the two uncut films.
  Ibrahim: houses of pale stone instead of the tents, six plates of Parts 1 and 2 at the end of the queue; two seated men seen from the front are the only new sprites.
- 22:00: **YouTube cuts:** in Nuh 1 and 2 (and Ibrahim 1 and 2) the shots were cut on the stretched recitation, not on the narrator's sentences; found and fixed by the town writer (`speech(K, D)` in `nh_town.js`, reads `K.told`). Rule for every new part: in the YouTube version a cut falls on a sentence of `K.told`.
  Yunus 1, 2 and 4 follow the narration (time map near 1:1); Yunus 6 is checked again with `town_lane v2`. Ibrahim Part 2 YouTube: `yt_rate` 2.0 (37 s instead of 42.9 s, no long silence).
- 22:25: **Nuh Parts 4 and 6 accepted on stand-ins** (sheets `out/wip/nuh_p4_stub.png`, `nuh_p6_stub.png`; SET3D and MOTION OK in both versions with a coarser sampling: the normal check is run on the final plates). With the sea writer: the flat pale sea behind the deck of Part 6, one long
  deck shot at its end, the ram cut by the frame, feet of the walking animals looked at frame by frame. `prepare` of 3 to 6 done in both versions with their sounds. `story_movie.py`: a sound can carry its own times for the YouTube film (`"yt": {"start": …}`). Nuh p5_04 (three words) is lit evenly and stays on the list for
  the owner's ear. Queue: Nuh plates and sprites now stand before the Ibrahim plates (owner's order of the stories).
- 23:05: **`musa_khidr_part3.mp4` exported and checked** (47 s, narration heard back 99 %, no black or frozen frames, sheet looked at): 11 of 12 Musa films. The export took 86 min (others 18 to 65): drafts beside it used up to two of the four cores. `draft.sh` now gives a draft one core while the queue renders.
  `videoyt 3` runs since 22:59, then the two uncut films (only the joins are drawn again), then the upload.
- 23:35: **Nuh 4 and 6 corrected** (sheet `out/wip/nuh_p46_fixes.png`): sea behind the deck, Part 6 ends in three shots (deck, slope above the resting hull, deck; still camera in 11:46), ram inside the frame, feet hold on the planks. The sea writer now reshapes the heads of sheep and cattle (before `nuh_sprites herd` is rendered) and builds Part 7
  on stand-ins; Yunus Part 5 goes before everything as soon as `bare3d r1` is done.
- 23:50: **Ibrahim Parts 1 and 2 accepted on rough plates** (sheet `out/wip/ibrahim_p1_p2_sheet.png`; SET3D and MOTION OK in all four films). Text corrected in the YouTube version of Part 1: the 6:77 sentence was cut inside «قال -مفتقرا إلى هداية ربه-», so that As-Sa'di's words sounded like his own speech. Now Al-Muyassar to «فلما غاب»,
  then As-Sa'di from «فافتقر غاية الافتقار إلى هداية ربه، وعلم أنه…». Check PASSED, both sentences voiced again (heard 100 % and 96 %), word times and `prepare` done; the town writer moves the cuts of the moon to the new times.
- 24 Dec 00:36: **`musa_khidr_part3_yt.mp4` exported and checked** (50 s, 98 to 99 % heard back, sheet looked at): **all 12 Musa films are done.** `long musa_khidr all` runs since 00:32, then `longyt`, then the upload of 14 drafts. This export took 93 min although drafts had only one core: the ship and live sea are slow by themselves
  (7 s a frame); looked into before the Yunus films, which have the same sea.
- 01:05: **Uncut Musa film with recitation (360 s) drawn and checked** (`pipeline/check_long.py musa_khidr [_yt]`: sound of every part as in its own film, no black or frozen frames, sheet of the joins `out/wip/v_musa_khidr_long.jpg`). Fault found by eye: the brand card came up for half a second at the end of every chapter. `story_movie.py long` now ends a chapter 0.3 s
  before the card, with a short fade of picture and sound; `long … --join` puts the film together again from the drawn pieces (some minutes). `longyt` runs since 00:54 with the old join: run `long … --yt --join` when it is done.
  **Speed (measured, corrected):** the slow part of a sea frame is the live sea itself (`ocean3d.js`, drawn by software: about 9 s on one core), not a blur filter as first thought: the profile shows it under the first `fillRect` because the picture is only then waited for. The glows of a blurred light no longer go through a filter
  (`story3d.js`; at most 7 of 255 different, a quarter faster in such shots). Part 3 of Musa was slow by its own wake and wash lines, each drawn through a filter.
- 01:22: **Uncut Musa film with recitation joined again and accepted** (357 s; no brand card between the chapters any more, sound of every part in place, no black or frozen frames). Rehearsal of the upload of the seven films with recitation runs; the YouTube film is joined and checked by a background command as soon as the queue has drawn it.
- 01:29: **Nuh Part 7 accepted on rough plates** (both versions, sheet `out/wip/nuh_p7_animals.png`; SET3D at 0.8 s and MOTION OK), with the corrected sheep and cattle. 37:75-76 looks back at the morning before the ship; 37:77-79 on the green land. Open for the final plates: SET3D at 0.2 s, edges of `h3`, a foreleg that shows double for a moment in Part 4 (28.0 s). So all seven parts of Nuh stand on rough plates.
  **Ibrahim Parts 3, 4, 5 (the hall) given to the sea writer**; the town writer keeps Nuh's people and Parts 1 and 2. Yunus Part 5 interrupts the hall as soon as `bare3d r1` is rendered. Upload of the seven Musa films with recitation started at 01:21 (plan `publish/plans_stories/story-20261224-012107.json`).
- 01:31: **Musa and al-Khidr with recitation is on Creative Hub: 7 drafts (six parts and the uncut film, « - v2 »)**, all read back with status DRAFT; ledger `publish/ledger_stories.json`. Next: join and check the uncut YouTube film, then `story_movie.py publish pipeline/story/musa_khidr.json --yt` (rehearsal, then `--upload`).
- 24 Dec 01:34: **The owner asked to put the seven films in the calendar** («أضفها إلى الجدول»): Parts 1–6 on 25–30 Dec, the uncut film on 31 Dec, 12:00 UTC, Facebook, Instagram, TikTok (21 posts); seven hadith reels moved to 1–7 Feb 2027, none cancelled. The YouTube version follows on the same days once it is uploaded (`story_movie.py schedule … --yt --from 2026-12-25`).
- 01:36: **The uncut YouTube film had the titles of the parts** («الجزء ١ من ٦» on its opening, the title of Part 6 on its end card), seen on the sheet of the joins: the YouTube version draws its titles from the scene's own data (`scene_data`), which `story_movie.py long` did not change. Corrected; its seven pieces are drawn again through `draft.sh` (`longy2.log`).
  The six YouTube parts are right and are being uploaded. **Order that matters:** run `schedule … --yt` only when the uncut film is uploaded as @v2, otherwise it takes the old 2D film (the newest upload it finds).
- 01:45: The six YouTube parts of Musa are on the Hub as drafts (@v2), not yet in the calendar (with the uncut film). The uncut YouTube film opens on «القصة كاملة» again; its other pieces are being drawn.
  Town writer: moon of Ibrahim Part 1 YouTube goes down on «فلما غاب»; Ibrahim 1 and 2 and Yunus 6, YouTube: SET3D and MOTION OK on rough plates; seated men redone (folded legs, breath, slow turn of the head), their movement still to be seen; Nuh's sprites are being rendered one action a turn. Still to do: the four Ibrahim films checked again with the real sprites, four checks of Yunus 6 on the final `town_lane v2`.
- 01:52: All plates of **Yunus Part 5** are rendered (`gourd3d p1`, `bare_noon g1, g2, p1`, `bare3d r1`); the sea writer finishes the part now, the hall of Ibrahim waits. `town_lane v2` (Part 6) is rendering, then the films of Yunus 1 to 4 start by themselves.
- 02:32: **Uncut YouTube film of Musa accepted** (365.3 s; opens on «القصة كاملة», chapters without a part number, end card with the story's name; sound of every part in place; one 1.4 s hold of the camera at 336 s while the words are read, the same as in Part 6). Being uploaded; then the YouTube calendar (Shorts 25–30 Dec 12:00, uncut film 30 Dec 20:00 UTC).
  `town_lane v2` (Yunus Part 6) rendered and healed at 02:02; `video yunus 1` exports since 02:02.
- 02:36: **MUSA AND AL-KHIDR IS FINISHED: 14 films on Creative Hub (« - v2 »), 28 posts in the calendar**, read back as QUEUED: 21 for Facebook, Instagram and TikTok (25–31 Dec 12:00 UTC), 7 for YouTube (Shorts 25–30 Dec 12:00, uncut film 30 Dec 20:00 UTC, public). Still open: temporary data to clear once Yunus is exported.
- 02:45: **Yunus Part 5 accepted on the final plates**, both versions (sheets `out/wip/yn3d_p5_sheet.png`, `yn3d_p5_full.png`; SET3D and MOTION OK; joins 4–5 and 5–6 seen as stills). Its export waits for the independent review, together with Part 6: `town_lane v2` is done, the town writer makes the last checks and the sheet of Part 6 now. After the review move the lines of Yunus 5 and 6 and the uncut films from `_queue_later.txt` into the queue, before Nuh's plates.
- 02:50: **Exports use the whole machine now:** `render.mjs --workers 2 --extra 7.5` cuts a film into ten pieces that the browsers take one after another (before: two halves, and the browser with the light half stood idle: 25 minutes in Yunus Part 1), with a third browser while 7.5 GB are free; a piece stopped from outside is drawn again once, and the joined film must have the exact number of frames.
  Tried on three seconds of Musa Part 4 in five pieces: same frames as a single run (PSNR 47.5 dB at least, the encoder's difference). First full film: `videoyt yunus 1`.
- 03:04: **Yunus Part 6 finished on the final plates**, both versions (sheet `out/wip/yn3d_p6_sheet.png`; four checks OK; YouTube: roofs with «إلى مائة ألف», square with «فدعاهم إلى الله تعالى»). The independent review of Parts 5 and 6 and of the joins has started. Nuh: five of six sprite actions for Part 3 built, `elder1 turn` is drawn again (elbow through the sleeve).
- 03:38: **Film Yunus 1 with recitation exported (93 min, the last one in two halves) and accepted**: 49.3 s, -15.5 LUFS, no black or frozen frames, narration 97-100 % as written, sheet `out/wip/v_yunus_p1.jpg` seen. `videoyt yunus 1` runs since 03:36 with the new division; the following films check themselves (`chk_yn_<part>[_yt].log` in the scratchpad).
- 03:58: **Independent review of Yunus Parts 5, 6 and the joins 4-5-6 received.** Part 6 can go out after four small corrections (town writer: the men of the square move, the long dark bar, the floor plates of the doors, the first shot less saturated).
  Lead, being checked now: **Part 5** his light stands in the middle of the plant's shade (it was on the sunlit sand behind it, against «تظلُّه»), dimmer at dawn, cover without the grey band, no drifting sand over the leaves,
  leaf edges drawn in two steps (`set3d.js` `o.soft`: no white lines), the shred at the horizon of `bare3d/r1` taken away, YouTube silence 5 s -> 2.7 s; **Part 4** ends on the empty land instead of his light on the open sea
  (he came from the belly straight to the land, 37:145). Uncut film: the title of a chapter can have its own picture (`D.chapter`), Part 5 uses the empty land. Seated men of Nuh accepted.
- 04:14: **Yunus Parts 4 and 5 accepted after their corrections**, both versions: SET3D and MOTION OK eight times (weakest window 0.86 % in the dark deep of Part 4, 13.8 % in Part 5), pictures seen at full size: his light in the shade, no white lines at the leaves, clean horizon.
  Part 5 is in the queue after Part 4; Part 6 follows when its four corrections are seen. The new division of an export draws the storm side by side: `videoyt yunus 1` nears its end after about 40 minutes (93 before).
- 04:21: **Film Yunus 1 for YouTube exported in 44 min (93 with the old division) and accepted**: 47.8 s, -16.2 LUFS, no black or frozen frames, narration 97-100 % as written, sheet `out/wip/v_yunus_p1_yt.jpg` seen. The town writer's nine sprite jobs have the render lock now (about 30 min), then `video yunus 2`.
- 04:35: **Yunus Part 6 accepted after its four corrections** (sheet `out/wip/yn3d_p6_fix.png`: three men turn in the square, no bar on the sand, clean doors, quieter first shot; SET3D and MOTION OK, weakest 10.3 %). All of Yunus is in the queue: Parts 2-6 in both versions, then the uncut films. Nuh sprites: `elder2 turn`, `elder1 turn` built; `settler2 ears` crashed in Blender and is tried again.
- 04:52: **Film Yunus 2 with recitation exported and accepted** (31 min including the wait for the nine sprite jobs), sheet `out/wip/v_yunus_p2.jpg` seen. `videoyt yunus 2` runs. Town writer: sprites, then Ibrahim Parts 6 and 7 on rough plates; sea writer: the hall, Ibrahim Parts 3-5.
  Usage 04:49: five-hour window 97 % (resets 05:40), week 19 %. If the window closes: the exports and their checks go on by themselves; after 05:41 wake both writers (SendMessage) and read the logs `chk_yn_*.log`.
- 05:14: **Films Yunus 2 for YouTube and Yunus 3 with recitation exported in 10 minutes each and accepted** (26.8 s, -15.3 LUFS; 70.3 s, -15.0 LUFS; no black or frozen frames, narration 98-100 % as written; sheets seen). `videoyt yunus 3` runs.
- 05:24: **Hall of Ibrahim and Part 3 accepted on rough plates**, both versions (sheet `out/wip/ib3d_p3_sheet.png`; SET3D and MOTION OK, weakest 6.8 % / 5.5 %). Five plates of the hall are at the end of the queue; `ib_hall_broken` and d1, d2 wait for Parts 4 and 5.
  Three changes asked: the last shot shows his light before the open door with the sky behind him (not in front of the big stone), his light on the land in the first shot, the two front men clear of the text box. Then the sea writer goes on with Parts 4 and 5.
- 05:42: The five-hour limit closed between 05:26 and 05:40; both writers stopped and were woken at 05:42 (pending resume 10:41). The queue went on by itself: **films Yunus 3 for YouTube (52.1 s, -16.5 LUFS) and Yunus 4 with recitation (51.9 s, -16.3 LUFS) exported and accepted**, no black or frozen frames, narration 98-100 % as written, sheets seen. 7 films of 14.
- 05:43: **Film Yunus 4 for YouTube exported and accepted** (45.0 s, -15.7 LUFS, narration 99-100 % as written, sheet seen). 8 films of 14; `video yunus 5` runs.
- 06:03: **Films Yunus 5 exported and accepted, both versions** (41.3 s, -15.6 LUFS; 35.3 s, -15.7 LUFS; no black or frozen frames, narration 94-100 % as written; sheets and cover seen). 10 films of 14; `video yunus 6` runs, then the uncut films.
  Upload of Parts 1-4 rehearsed in both versions (covers, previews, review sheets ready); the notes for the human reviewer stand in `pipeline/story/yunus.json` (`review_notes`).
- 06:23: **Ibrahim Parts 3 (after its three changes), 4 and 5 accepted on rough plates**, both versions (sheets `out/wip/ib3d_p3_changes.png`, `ib3d_p4_sheet.png`, `ib3d_p5_sheet.png`; SET3D and MOTION OK, weakest 4.18 %). `ib_hall_out d1 d2` and `ib_hall_broken i1 i2` are in the queue.
  Two small changes asked: Part 4 YouTube cuts to the pieces before «فحطم», the small line of the cover of Part 5 lighter. Sea writer: now Nuh Parts 3-7 with the real men on rough plates and their open points. Town writer: Ibrahim Parts 6 and 7.
- 06:26: **Ibrahim Part 6 accepted on rough plates**, both versions (sheet `out/wip/ib_p6_sheet.jpg`); five plates (`ib_wood`, `ib_fire`, `ib_ember`) in the queue. Asked: his light away from the title on the end card, the night less blue. Notes for the human reviewer of Parts 4-6 stand in `ibrahim.json`.
  **All sprites of Nuh's men are built** (`settler2 ears`: a variable was overwritten in the code, corrected). The sea writer puts them into Nuh Parts 3-7; the town writer goes on with Ibrahim Part 7.
- 07:00: **Films Yunus 6 exported and accepted, both versions** (65.5 s, -16.3 LUFS, 25 min; 75.6 s, -15.1 LUFS, 29 min; no black or frozen frames; sheets seen). The long sentence of 10:98 was heard back twice: every word is there. **All twelve parts of Yunus are done**; `long yunus all` runs, then `longyt yunus all`, `check_long.py`, upload of 14 drafts.
- 07:20: **Uncut film of Yunus with recitation drawn in 18 minutes, checked and accepted** (282.1 s, -15.6 LUFS, no black or frozen frames, the sound of every part as in its own film: aligned exactly, the difference is at -49 dB; sheet `out/wip/v_yunus_long.jpg` and the chapter title of Part 5 seen). Upload of the seven films with recitation started. `longyt yunus all` runs.
- 07:29: **The seven Yunus films with recitation are on the Creative Hub as drafts** (import `cmy18j70x05gv3dqbzpp5h9mw`, plan `publish/plans_stories/story-20261224-072325.json`, 28 files). The seven YouTube films follow after `longyt yunus all`.
- 07:44: **YUNUS IS FINISHED: all 14 films are on the Creative Hub as drafts.** Uncut film for YouTube: 258.5 s, -15.6 LUFS, no black or frozen frames, sound as in the parts, no verse text; sheet `out/wip/v_yunus_long_yt.jpg` seen. Upload of the seven YouTube films: import `cmy192iiv05h03dqbdkcwesad`, plan `publish/plans_stories/story-20261224-073827.json`.
  Not in the calendar: the owner decides the dates (proposal: 1-6 Jan 2027 one part a day at 12:00 UTC, uncut film 7 Jan). The final plates of Nuh run since 07:34 (38 plates, about 10 minutes each), then its films.
- 07:50: Lead looked at the five sheets of **Nuh Parts 3-7 with the real men, both versions** (`out/wip/nh3d_p3_sheet.png` to `nh3d_p7_sheet.png`, rough plates): accepted; one open question, the great wave at 76-78 s in Part 5 (its upper edge looks torn in the small picture), is being drawn large. The two set scripts of Part 7 changed before their turn in the queue (far mountains; trees as a layer of their own).
- 07:59: **Yunus is in the publishing calendar (owner said yes):** Parts 1-6 on 1-6 Jan 2027 and the uncut film on 7 Jan, 12:00 UTC: recitation on Facebook, Instagram and TikTok, narration only on YouTube. Read back from the hub: 28 posts queued, no recitation on YouTube; the seven hadith reels of those days stand on 8-14 Feb 2027. New option `story_movie.py schedule … --long-at <day>T<hour>`.
- 08:54: **Ibrahim Part 7 accepted on rough plates, both versions** (`out/wip/ib_p7_sheet.jpg`): two blue lights, low field-stone walls higher after each cut, nobody lifts a stone, no cloth, door or people. Its five plates (`ib_vale1 a`, `ib_vale2 b`, `ib_vale3 c d e`) are at the end of the queue. All seven parts of Ibrahim are now accepted on rough plates.
  Part 6: end card clear of his light; Parts 1 and 6 share one night grade (`ib_land.js`), to be looked at on the final plates of Part 1. The name «إسماعيل» is written 12 % smaller on its light (`NAME_K` in `story3d.js`; other names unchanged).
  Nuh Part 1: final plates in and cleaned; the town writer checks the film, then Part 2.
- 09:06: Nuh Part 5: open joints of the rail (sky seen through, up to 0.38 % of the picture) closed in `nuh_hull.py`, hole below the keel closed in `ocean3d.js`; plate `nuh_flood d1` is drawn again (its `meta.json` was set aside). The great wave is redrawn, sheet `out/wip/nh5_wave.png` to be seen. Queue: 17 of 32 Nuh plates done. Five-hour limit at 97 %, opens 10:40 UTC.
- 10:43: The five-hour limit closed and the machine restarted at about 09:28; the queue stood still until 10:42, then restarted by hand (`setsid nohup bash pipeline/plates3d/queue.sh --stay`). `nuh_flood d1` is drawn again with its old hull layers in `_old/`. Both writers woken. **After a machine restart: start the queue again.** Next resume 15:41 UTC.
- 10:44: **Nuh Part 1 accepted on the final plates**, both versions (sheet `out/wip/nh_p1_sheet.jpg`; SET3D and MOTION OK); only its night becomes calmer (grade), then both checks once more, then export. **The great wave of Part 5 accepted** (`out/wip/nh5_wave.png`). The name «نوح» stands clear of the second line on his light (`NAME_GAP` in `story3d.js`, seen in large size).
  `nuh_flood d1` is new; `nuh_yard_whole w1` is drawn again (three open joints near the bow). **Independent review of Nuh started**: texts of all seven parts in both versions, pictures of Parts 1 and 3 to 7 (Part 2 follows).
- 10:58: **Independent review of Nuh received** (texts of all parts; pictures of 1, 3-7; Part 2 later). Every sentence is a true slice of its tafsir. Corrected or given out:
  Part 5: As-Sa'di's «فلا يعصم أحدا ...» stood as Nuh's answer; it now comes before «فأجابه نوح» (`pieces` lists are told in their written order, `in_order` in `story_movie.py`); new last sentence p5_13 (54:13, the reason). Part 6: new p6_12 «ولن تخلف ما وعدتني به» in his prayer. Part 3 YouTube: new p3_07 (second half of 11:37). The three were voiced and heard back 100 %. Lengths: p5 91.9 / 82.8 s, p6 96.0 / 91.4 s, p3 YouTube 67.3 s.
  Pictures (sea writer): Part 7 his light never speaks, no animals at «ذريته»; Part 4 the believers cannot be counted. Town writer: the man under the cloak in Part 1. Notes for the human reviewer: `movie.review_notes` in `nuh.json`.
- 11:24: **Nuh Part 2 accepted on the final plates**, both versions (sheet `out/wip/nh_p2_sheet.jpg`), with one change: the seated believers at 27-37 s must not be countable. The reviewer now looks at its pictures and at the corrected texts of Parts 3, 5, 6. Part 1: the man under the cloak is drawn again (sprite `cloak1`), night calmer. Queue: animals done (31 min), oven sprite running, then 10 land plates.
- 11:27: **Second check of the reviewer:** the corrected texts of Nuh 3, 5, 6 and the pictures of Part 2 stand; two small times in Part 2 given to the town writer. Twelve narration sentences (Nuh 11, Ibrahim p5_01) sent to the owner as one sound file, `out/wip/narration_to_hear.mp3`; the first three hang on a vowel («فآمِنْ», «وعدتَني», «وأغرقْنا»). No answer = the sentences stay and are named in the notes for the reviewer.
- 11:29: **The owner heard the twelve narration sentences: all correct** («كل الجمل صحيحة»): Nuh p3_03, p3_05, p3_06, p5_04, p5_11, p5_13, p6_03, p6_11, p6_12, p7_04, p7_05 and Ibrahim p5_01. Their "to hear" notes are taken out of `review_notes`. Do not voice them again.
