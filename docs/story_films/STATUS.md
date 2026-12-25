# Story films (desktop, 3D): state

Eight recordings from the owner (25 Dec 2026) → one 16:9 film each for YouTube's Videos tab, original voice, Creative Hub drafts.
The recordings, transcripts and pictures are never in the repo; projects `data/podcast/horror_*`, audio `media/podcast/horror2/r1…r8.mp3`.

| Film | Recording | Subject | State (25 Dec 2026, 10:45 UTC) |
|---|---|---|---|
| k02 | r2 `horror_darkweb` | a hacker gets a message without a sender (≈17 min) | script, voice, places ready; shots being drawn |
| k04 | r4 `horror_cemetery` | three friends, a forest, a cemetery (27:41) | script and texts written; places being baked; not yet looked at on real plates |
| k03 | r3 `horror_shams` | a forbidden book | script being written |
| k06 | r6 `horror_gunness` | the farm at La Porte, 1881–1908 | script being written |
| k01 | r1 `horror_films10` | ten short horrors: a list of films by others → ten small original scenes, only the narrator's words (4–6 min) | script being written |
| k08 | r8 `horror_kings` | – | transcript running |
| k07 | r7 `horror_hitman` | – (54 min of voice) | transcript running |
| k05 | r5 `horror_book` | a Wattpad story by a named writer, with sorcery rituals → rituals and gore cut; the writer's permission is an open question for the owner | last |

## To go on
1. `python3 pipeline/film3d/bake.py list` (places waiting) → `build.py names|check|sheet <film>` → correct → `build.py voice <film>` →
   `build.py frames <film> --jobs 2` (only shots whose places are baked are drawn; run it again later) → `join`.
2. `finish.py cover <film> [out.jpg]`, `finish.py make <film>` (checks, cover, preview, review sheet), an independent look at the whole film,
   `finish.py publish <film>` (draft on the Creative Hub, ledger `publish/ledger_podcast_reels.json`).
3. Texts for YouTube: `pipeline/film3d/copy/<film>.json`.

4. Workers after a restart: `setsid nohup python3 pipeline/film3d/bake.py run &` (places); voices: `voice.clean('media/podcast/horror2/rN.mp3',
   'data/film3d/voice/<name>.wav', model='data/film3d/kim_vocal_2.onnx')`; transcripts: `pipeline/podcast_transcribe.py <project>`; recordings:
   ask the owner for the Drive link (never write it here).

## For the owner to decide
- Rights of the storytellers' voices on YouTube: upload as private first and read the copyright check.
- k05: the story belongs to a writer named in the recording.
