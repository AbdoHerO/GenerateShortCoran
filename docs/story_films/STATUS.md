# Story films: state

Owner's request, 25 Dec 2026: eight recordings of stories (horror, crime, comic; never political) → one 16:9 film each for YouTube, in the
3D style of the prophet films, combined with other styles; original voice; Creative Hub **drafts**. Skill: `.claude/skills/story-films`.

| Film | Recording (project) | Story | State |
|---|---|---|---|
| k01 | r1 `horror_films10` | a list of ten short films by other directors | last; only as an anthology of our own small scenes, narration only; tell the owner |
| k02 | r2 `horror_darkweb` | « اعتراف مخترق » | script complete (162 shots, 16:49); places and frames being made |
| k03 | r3 `horror_shams` | « كتاب شمس المعارف » | script and places being written |
| k04 | r4 `horror_cemetery` | « ليلة في المقبرة » | script and places being written |
| k05 | r5 `horror_book` | the book of the jinn | waits: a Wattpad story by a named author (her permission), and it tells rituals of sorcery (long cuts needed) → owner's decision; made last |
| k06 | r6 `horror_gunness` | Belle Gunness | to read |
| k07 | r7 `horror_hitman` | the hitman | to read |
| k08 | r8 `horror_kings` | kings | to read |

## To tell the owner
- The voices are other people's narrations: YouTube can treat them as reused content or claim them. The music under the voice is removed (it lowers
  the risk of a music claim only). Upload as private first and look at the checks; best is the storyteller's permission.
- Cuts of every film are written at the top of its file (`CUT`), with the reason.

## How to resume
- Recordings: `media/podcast/horror2/r1…r8.mp3` (git-ignored; the owner's Drive folder, ask for the link, never write it here).
- Transcripts: `pipeline/podcast_transcribe.py <project>`; clean voices: `data/film3d/voice/*.wav` (`voice.py clean`).
- Places: `python3 pipeline/film3d/bake.py list`, worker: `setsid nohup python3 pipeline/film3d/bake.py run &`.
- Frames: `build.py frames k02 --jobs 3` goes on where it stopped (one file per shot in `out/film3d/<film>/shots/`).
