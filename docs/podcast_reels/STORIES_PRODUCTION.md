# Production: true stories told by sheikhs (owner request 2026-12-24)

**Task (owner's words):** from nine audio files on the owner's Google Drive (« قصص حقيقية »; some hold one story, some nine, ten or
more), « first export all the real stories and make it in Reels videos and in desktop video form », « with the same style that you did
last time », the desktop film « to publish it to YouTube, not in the short but in the video tab », « perfect quality », « check your
creativity », « don't stop until you finish all things ». The token budget may be spent freely until the weekly reset on **Saturday 26 Dec
2026, 17:00 UTC**: aim to finish everything before it.

For **every** story: one 16:9 desktop film with the whole story (id `m01w`) and one 9:16 reel of at most 175 s (id `m01r`), the sheikh's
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
| `pipeline/tales_cut.py` | removes a passage from a written story: recording, words and pictures together |
| `pipeline/tales_words.py` | words with story times for the writer; `--captions` = the lines as shown |
| `pipeline/tales_verify.py` | the gate (rules of `podcast_verify.py` + long films + reel cuts) |
| `pipeline/tales_look.py` | contact sheets while writing |
| `pipeline/tales_clean.py` | frees disk space: removes the chunks of films that are uploaded and not being built again |
| `pipeline/tales_check_builds.py` | compares every finished film with its storyboard, words and texts of today: which films need a new version |
| `pipeline/tales_build.py`, `renderer/tales_render.mjs` | voice, render data, video, cover, preview, review sheet |

The engine's desktop window, reel map and drawn watermark: `CINEMATIC_ENGINE.md` → "Two windows on one stage".
The 133 cinematic reels of the two podcast batches are finished (`"final": true` in their `source.json`): the old queue never redraws them.

## State
See the table in `podcast/STORIES_PROGRESS.md` (written by `pipeline/tales_progress.py`). Usage windows: tell the owner at 99 %, then stop the
token work, leave builds running, keep one pending `send_later` at the window's reset + 1 minute.

## Final state 2026-12-24, 19:05 UTC
- **All 36 stories are built and uploaded: 72 films (36 desktop 16:9, 36 reels), Creative Hub drafts, 0 failed.** Nothing is published; the owner decides with
  `STORIES_REVIEW.md` (Arabic: which version to publish, questions for a scholar, decisions, words and joints to hear).
- **Second versions (« - v2 », publish these, not the first ones):** e01w, e01r (captions, texts, cover), t03w, t03r (caption timing), t02r, t07r (joints that cut an
  audible word; t07r also its cover), t06r (parts of cut sentences flashed as captions at five joints).
- e02 (both) keeps its first version: about ten words light up at most 0.4 s before they are heard.
- **After any change** run `pipeline/tales_check_builds.py`: it names the finished films that no longer match their storyboard. Then
  `touch out/tales/<film>/REDO` and the queue; the new render goes up as the next version. The films themselves live only in the cloud machine's `out/` and on
  the Hub: on a new machine every film is drawn again from its storyboard (audio from the owner's Drive).
- Checked on the Hub at 19:05 UTC: 79 creatives (72 first versions, 7 second versions), all DRAFT, each with film, preview, cover, review sheet and texts.
- **Reels under three minutes (20:20 UTC):** three reels lasted 180.3–182.8 s with cover and end card, too long for a YouTube Short. e04r (v2), t06r (v3) and
  e03r (v2) were shortened in silences and small talk; `REEL_MAX` in `tales_common.py` is now 175 s of story, so the gate keeps the whole reel under 180 s.
- **No scene flashes at reel joints (21:30 UTC):** where a scene changed within 0.7 s of a cut, the other scene flashed for a moment. `tales_common.reel_scenes`
  moves such a scene start to the joint. t01r (v2), t05r (v2), t07r (v3) and e03r (v2) were drawn again; the other reels had none.
- **Newest versions:** v2 = e01w, e01r, e03r, e04r, t01r, t02r, t03w, t03r, t05r; v3 = t06r, t07r; every other film has one version.
- **Scheduled (owner, 2026-12-24):** the 13 stories that need no decision, one a day at 18:00 UTC, 26 Dec 2026 → 7 Jan 2027, in this order: t02, r04, r01, s03,
  r06, t03, r09, r02, m06, r07, s06, r03, e04. Desktop film `YT_VIDEO`, reel on Facebook, Instagram, TikTok and YouTube Shorts; compared with the Hub
  calendar, no difference. Script `pipeline/tales_schedule.py`, plans `publish/schedule/plan-*_stories.json`.
- The other 23 stories: scheduled on 25 Dec 2026 by the owner, 25 Jan to 17 Feb 2027, one a day at 18:00 UTC (7 Feb is taken by b09). The questions of `STORIES_REVIEW.md` stay open; the six for a scholar come last (12 to 17 Feb).

## State 2026-12-24 07:55 UTC
- All 36 stories (72 films) are written, pass the gate and were read and looked at: e01–e05, t01–t08, m01–m07, s01–s06, r01–r10. The restaged 3D
  stories (s03, s05, s06, r03, r04, r09, m03, m06) are in the build order. m07 has the 2.5D room without books (`old_room` `plain`).
- The twelve heritage stories were checked against published sources (`STORIES_SOURCES.md`); titles, texts and hidden captions follow the source when
  the sheikh's wording differs. `pipeline/tales_cut.py <story> <a-b> …` takes a passage out of recording, words and storyboard together (m02, m04, m07).
- Passages not made, with the reason: `not_made` in each `clips.json`. Points for the owner: `STORIES_REVIEW.md` (Arabic); sources: `STORIES_SOURCES.md`.
- Builds: three lanes. Published drafts are in the ledger; the table is `podcast/STORIES_PROGRESS.md`.
- **Captions follow the voice:** the recogniser starts a word after a pause up to 1.8 s too early. `tales_common.on_voice` moves it to the measured
  start of the voice (levels in `data/podcast/<project>/levels_20ms.npy`). e01, e02 and t03 were uploaded before this.
- **Honest notes on screen:** a label whose words are not heard needs its exact text in `"notices"` of the story in `clips.json` (r05 «الحوار بأبيات قصيدة»).
- Everyday sentences that share three words with a verse by chance: `SPEECH` in `podcast_common.py`, exact whole sentences only, read by a person.
- **Series name per story:** `series` / `series_en` in `clips.json`: «قصص من السيرة» for stories of the Companions, «حكاية وعبرة» for popular or teaching
  tales without a known source, «قصص حقيقية» for the rest. The cover, the texts and the hashtags follow it.
- **Stories of the Companions show nobody**: things, places and light tell them (`cast` empty).
- New things: shadow `mail_coat`, `mudbrick`, `date`, empty `tray`; 2.5D `door` with `"look": "iron"`, `handbag`, `censer`, `contract` with a number; 3D car
  `"state": 2` (on its roof). All in `renderer/js/cine/catalog.json`; places in `STORIES_STORYBOARD.md` → « Where things stand ».
- The gate also refuses an actor who has left (`exit`) and acts again without `enter`.
