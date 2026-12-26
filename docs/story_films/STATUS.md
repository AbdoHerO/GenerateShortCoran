# Story films (desktop, 3D): state

Eight recordings from the owner (25 Dec 2026) → one 16:9 film each for YouTube's Videos tab, original voice, Creative Hub drafts.
The recordings, transcripts and pictures are never in the repo; projects `data/podcast/horror_*`, audio `media/podcast/horror2/r1…r8.mp3`.

| Film | Recording | Subject | State (26 Dec 2026, 01:50 UTC) |
|---|---|---|---|
| k02 | r2 `horror_darkweb` | « اعتراف مخترق »: a hacker gets a message without a sender (≈17 min) | **draft on the Creative Hub** (25 Dec, 17:51 UTC). v2 drawn (28 shots again); owner, 26 Dec 12:36 UTC: **keep the group name as the narrator says it, do not mute**; to join and upload as « - v2 » |
| k01 | r1 `horror_films10` | « عشر حكايات قصيرة »: ten small original scenes, only the narrator's words (5 min) | **draft on the Creative Hub: use « - v2 »** (26 Dec, 04:17 UTC; the woman's scarf no longer tears); the first draft can be deleted |
| k04 | r4 `horror_cemetery` | « ليلة في المقبرة »: three friends, a forest, a cemetery (27:41) | **draft on the Creative Hub** : v2 (26 Dec, 04:47 UTC), 21 shots drawn again (grain on cloth and skin); v1 (02:51 UTC) is superseded **v3 at the end of the work:** shot 259 (24:02, two men walked through each other) is corrected and drawn again; then `fin.sh k04` and upload. |
| k03 | r3 `horror_shams` | « كتاب شمس المعارف »: a forbidden book (21:28) | script, texts and voice ready, joins heard; every place approved; all 226 shots drawn and looked at; finished (21:28), looked at; **draft on the Creative Hub: use « - v2 »** (26 Dec, 12:39 UTC; the first draft is incomplete) |
| k06 | r6 `horror_gunness` | « سر مزرعة لابورت »: the farm at La Porte, 1881–1908 (17:47) | script, texts and voice ready, joins heard; every place approved, cover done, whole script checked (216 shots ready); finished (17:47), looked at; **draft on the Creative Hub** (26 Dec) |
| k08 | r8 `horror_kings` | « قصر الرمال » (16:24) | finished (16:23), looked at; upload in the queue. The hut in the dunes has a straw gable roof and the pavilion a clay roof: a dark cube and a green dome must never appear in these films |
| k07 | r7 `horror_hitman` | a man hires a killer against himself (54 min of voice, fiction) | « استأجرت قاتلي »: script and texts written (267 shots, 27:36); voice ready; all 267 shots ready to draw; cover done |
| k05 | r5 `horror_book` | a Wattpad story; rituals and gore cut. Owner, 25 Dec: make it and name the writer (the name stays in `data/film3d/credits.json`, never in the repo; `{writer}` in the copy) | « الكتاب في القبو »: script and texts written (226 shots, 18:12), every place approved (226 shots ready), cover done; voice cut and heard (61 pieces, words whole). Owner, 25 Dec: make it and name the writer (the name stays in `data/film3d/credits.json`, never in the repo; `{writer}` in the copy) |

## To go on
1. `python3 pipeline/film3d/bake.py list` (places waiting) → `build.py names|check|sheet <film>` → correct → `build.py voice <film>` →
   `draw.py ok <film> <place>…` for every place whose shots were seen and are good → the queue `draw.py run 3` draws them by itself (`draw.py list` = state) →
   when all are drawn: `build.py frames <film> --jobs 3` once (redraws what changed since) → `join`.
   Before the drawing: `hear.py <film>` (voice cuts) `close.py <film>` (people walking through each other) and `tear.py <film> --fix` (torn pictures: writes `films/<film>.leash.json`); after it: `blink.py <shots…>` (white specks).
   **Always `build.py voice <film>` again before `join`** when a cut, a gap or the length changed (the join check « picture and sound differ in length » catches it).
2. `finish.py cover <film> [out.jpg]`, `finish.py make <film>` (checks, cover, preview, review sheet), an independent look at the whole film,
   `finish.py publish <film>` (draft on the Creative Hub, ledger `publish/ledger_podcast_reels.json`). The upload needs `CREATIVE_HUB_URL`, a placeholder `CREATIVE_HUB_TOKEN` (the network adds the real key) and
   `NODE_USE_ENV_PROXY=1` (without it the answer is « A valid API token is required »).
   Before the long bake of a place: `twin.py <set>` (seconds): faces lying in one plane come out as black patches (0 expected; tiny ones of a centimetre do not matter). Then:
   `stage.py look <set> <dir> --clay` (seconds): furniture turned to its table? A model stands with its back at +y and looks towards −y at `rz=0`,
   as people do with `face`: a chair has the `rz` of its sitter's `face`. What is seen through a window or an opening goes on its own layer (`s.layers["out"]`), otherwise it smears when the camera moves.
3. Texts for YouTube: `pipeline/film3d/copy/<film>.json`.

4. Workers after a restart: `setsid nohup python3 pipeline/film3d/bake.py run &` (places); `setsid nohup data/plates3d/_bvenv/bin/python -X utf8 pipeline/film3d/draw.py run 3 &` (shots); voices: `voice.clean('media/podcast/horror2/rN.mp3',
   'data/film3d/voice/<name>.wav', model='data/film3d/kim_vocal_2.onnx')`; transcripts: `pipeline/podcast_transcribe.py <project>`; recordings:
   ask the owner for the Drive link (never write it here).

## For the owner to decide
- Rights of the storytellers' voices on YouTube: upload as private first and read the copyright check.
- k05: the spelling of the writer's name (heard in the recording).
- k02: the voice names the hacker group « The KKK », also the name of a real hate organisation: keep it in the voice or mute it (it is not on the screen). It is said four times (1:05, 1:11, 3:04, 9:10); the mute is ready and tried: `FILM["mute"] = NAME` in films/k02.py.

## Creative Hub disk full (26 Dec 2026, 08:26 UTC)
- First upload of k03: the storage refused the film and its preview (only the cover and the review sheet arrived; draft
  `cmy45fve707cb0utjzq0z7c4t`). Second upload: import `cmy45ogp606fc3dqb41r9wlmz` FAILED with « ENOSPC: no space left on device ».
- **Room again since 26 Dec, 12:16 UTC (the owner said so).** The uploads run one after the other (k03, k06, k04, k08, k02), each only after
  the last one arrived complete (4 files, 0 failed); then k07 and k05.
- The finished films wait in `out/film3d/<film>/` (the shots are kept: `build.py join` + `finish.py make` make the film again).
