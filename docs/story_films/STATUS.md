# Story films (desktop, 3D): state

Eight recordings from the owner (25 Dec 2026) → one 16:9 film each for YouTube's Videos tab, original voice, Creative Hub drafts.
The recordings, transcripts and pictures are never in the repo; projects `data/podcast/horror_*`, audio `media/podcast/horror2/r1…r8.mp3`.

| Film | Recording | Subject | State (25 Dec 2026, 16:35 UTC) |
|---|---|---|---|
| k02 | r2 `horror_darkweb` | « اعتراف مخترق »: a hacker gets a message without a sender (≈17 min) | reviewed by an independent reader; 23 of 164 shots corrected and being drawn again; then join, `finish.py make`, draft |
| k01 | r1 `horror_films10` | « عشر حكايات قصيرة »: ten small original scenes, only the narrator's words (5 min) | 37 of 79 shots drawn; studio, mirror hall approved; cellar view « up » baked again; doctor's office, old quarter, family salon still to bake |
| k04 | r4 `horror_cemetery` | « ليلة في المقبرة »: three friends, a forest, a cemetery (27:41) | script and texts written; forest, camp, café, table, bedroom approved (drawing); voice ready; other places being baked |
| k03 | r3 `horror_shams` | « كتاب شمس المعارف »: a forbidden book (21:28) | script, texts and voice ready; library, bedroom, salon, café, table approved (drawing); other places being baked |
| k06 | r6 `horror_gunness` | « سر مزرعة لابورت »: the farm at La Porte, 1881–1908 (17:47) | script and texts written, facts checked; table and park approved (drawing); voice cut and checked; places waiting |
| k08 | r8 `horror_kings` | « قصر الرمال » (16:24) | script and texts written (186 shots); voice being cleaned; eight places waiting |
| k07 | r7 `horror_hitman` | a man hires a killer against himself (54 min of voice, fiction) | transcript complete; script being written |
| k05 | r5 `horror_book` | a Wattpad story by a named writer, with sorcery rituals → rituals and gore cut; the writer's permission is an open question for the owner | last |

## To go on
1. `python3 pipeline/film3d/bake.py list` (places waiting) → `build.py names|check|sheet <film>` → correct → `build.py voice <film>` →
   `draw.py ok <film> <place>…` for every place whose shots were seen and are good → the queue `draw.py run 3` draws them by itself (`draw.py list` = state) →
   when all are drawn: `build.py frames <film> --jobs 3` once (redraws what changed since) → `join`.
   Before the drawing: `hear.py <film>` (voice cuts) and `tear.py <film> --fix` (torn pictures: writes `films/<film>.leash.json`); after it: `blink.py <shots…>` (white specks).
2. `finish.py cover <film> [out.jpg]`, `finish.py make <film>` (checks, cover, preview, review sheet), an independent look at the whole film,
   `finish.py publish <film>` (draft on the Creative Hub, ledger `publish/ledger_podcast_reels.json`).
3. Texts for YouTube: `pipeline/film3d/copy/<film>.json`.

4. Workers after a restart: `setsid nohup python3 pipeline/film3d/bake.py run &` (places); `setsid nohup data/plates3d/_bvenv/bin/python -X utf8 pipeline/film3d/draw.py run 3 &` (shots); voices: `voice.clean('media/podcast/horror2/rN.mp3',
   'data/film3d/voice/<name>.wav', model='data/film3d/kim_vocal_2.onnx')`; transcripts: `pipeline/podcast_transcribe.py <project>`; recordings:
   ask the owner for the Drive link (never write it here).

## For the owner to decide
- Rights of the storytellers' voices on YouTube: upload as private first and read the copyright check.
- k05: the story belongs to a writer named in the recording.
