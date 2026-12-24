# Production: true stories told by sheikhs (owner request 2026-12-24)

**Task (owner's words):** from nine audio files on the owner's Google Drive (« قصص حقيقية »; some hold one story, some nine, ten or
more), « first export all the real stories and make it in Reels videos and in desktop video form », « with the same style that you did
last time », the desktop film « to publish it to YouTube, not in the short but in the video tab », « perfect quality », « check your
creativity », « don't stop until you finish all things ». The token budget may be spent freely until the weekly reset on **Saturday 26 Dec
2026, 17:00 UTC**: aim to finish everything before it.

For **every** story: one 16:9 desktop film with the whole story (id `m01w`) and one 9:16 reel of at most 178 s (id `m01r`), the sheikh's
own voice, one of the three cinematic styles, captions, cover, brand watermark and end card, Creative Hub **drafts**, bilingual texts.

| Project | Ids | Recording | Length |
|---|---|---|---|
| `stories_singles` | `e01`–`e05` | five short recordings with one story each (joined) | 12 min |
| `stories_mashari` | `m…` | Sheikh Badr Al-Mashari, ten stories | 73 min |
| `stories_nabulsi` | `r…` | Dr Muhammad Ratib An-Nabulsi | 48 min |
| `stories_tamimi` | `t…` | Ali Al-Tamimi and guests, programme « الأجاويد » | 70 min |
| `stories_bahili` | `s…` | Sheikh Abdulrahman Al-Bahili | 96 min |

Series name on the films: «قصص حقيقية». Audio in `media/podcast/stories/` (git-ignored; the Drive link is not in this public repo; check
`audio.sha256` in `source.json`). Never commit audio, video or transcripts.

## How it works
1. **First pass:** `podcast_transcribe.py <project>` (fast model, resumable). 2. **Stories:** read the transcript, list every real story →
   `podcast/<project>/clips.json` (`start`, `end`, `cut` = ranges taken out: programme talk, applause, filler; `credit`; `idea`; `review`), then
   `tales_snap.py <story> …` puts the start, the end and every cut onto a measured pause and prints each joint: read them aloud.
3. **Accurate pass:** `podcast_transcribe.py <project> --clip all` (speech that the recogniser jumped over is found by its loudness and listened to again;
   `--repair` does only that for words that exist).
4. **Storyboards** (one per story, for both films) and texts (`copy/<story>.json`): writers read `CINEMATIC_STORYBOARD.md`,
   `STORIES_STORYBOARD.md` and the output of `tales_words.py <story> --words`.
5. **Gate:** `tales_verify.py <story>` must print PASSED. **Look:** `tales_look.py <story>`.
6. **Build:** `tales_build.py <story> [--only wide|reel] [--sheet]` or the queue `scripts/tales_queue.sh` (`LANE=0 NLANES=3`), which builds every
   story whose gate passes. Output in `out/tales/<story>w/` and `<story>r/` (git-ignored). A stopped build continues: finished 10 s chunks are kept,
   and a changed scene redraws only its own chunks.
7. **Publish:** `tales_publish.py` (drafts only, ledger `publish/ledger_podcast_reels.json`, ids `m01w`, `m01r`).

| Script | What it does |
|---|---|
| `pipeline/tales_common.py` | the three clocks (recording, story, film), cuts, caption words, reel map |
| `pipeline/tales_snap.py` | cuts onto pauses, joints printed |
| `pipeline/tales_words.py` | words with story times for the writer; `--captions` = the lines as shown |
| `pipeline/tales_verify.py` | the gate (rules of `podcast_verify.py` + long films + reel cuts) |
| `pipeline/tales_look.py` | contact sheets while writing |
| `pipeline/tales_build.py`, `renderer/tales_render.mjs` | voice, render data, video, cover, preview, review sheet |

The engine's desktop window, reel map and drawn watermark: `CINEMATIC_ENGINE.md` → "Two windows on one stage".
The 133 cinematic reels of the two podcast batches are finished (`"final": true` in their `source.json`): the old queue never redraws them.

## State
See the table in `podcast/STORIES_PROGRESS.md` (written by `pipeline/tales_progress.py`). Usage windows: tell the owner at 99 %, then stop the
token work, leave builds running, keep one pending `send_later` at the window's reset + 1 minute.

## State 2026-12-24 04:52 UTC (paused at 99 % of the five-hour window)
- Storyboards ready and reviewed: e01 e02 e03 e04 e05 t02 t03. First finished film: `e01r`; `e01w` and `t03` are being built.
- Stopped agents, to be resumed with SendMessage: the 2.5D and 3D style agents (their `style_25d*`, `style_3d*` files are uncommitted), writers of t06 and t07.
- Next: resume them, writers for t08 t04 t05 t01 and m01–m07 as their accurate words arrive, finder agents for an-Nabulsi and al-Bahili when their transcripts are complete, then `scripts/tales_queue.sh`.
