# Podcast reels: Fanjan 277 as faceless cartoon shorts

Separate project from the Quran series and « بدون رياء ». Started 2026-12-18 at the owner's request.
**Read this whole file before working on it.** Current state and next step: section 6.

## 0. Projects (one folder per podcast episode)
The tools serve several episodes. Each lives in `podcast/<project>/` with its own `source.json` (episode facts,
audio, transcription settings, plus `clip_prefix`, `series`, `credit` and optional gate `rules`), `clips.json`,
`storyboard/<id>.json`, `captions.json` and `PROGRESS.md`. Clip ids are unique across projects, so `out/podcast/<id>/`
and `publish/ledger_podcast_reels.json` stay flat; every script finds the project from the clip id
(`pipeline/podcast_common.py`).

| Project | Episode | Clips | Series | State |
|---|---|---|---|---|
| `fanjan_277` | Fanjan 277, «كيف تنجح العلاقات مع ياسر الحزيمي» (Thmanyah) | `c01`–`c38` | «علاقات» | 38 published, branded « - v2 »; c03 and c25 « - v3 » (Quran phrase hidden) |
| `fahem_36` | Fahem Podcast 36, «سلسلة تذوق العبادات - (1) الصلاة» with Dr Ahmed Al-Arabi (Egyptian dialect) | `f01`… | «تذوق العبادات» | owner request 2026-12-22: same treatment, drafts with the brand; see `podcast/fahem_36/PROGRESS.md` |
| `badwaraq_qalb`, `glassroom_calm`, `badwaraq_compass` | three episodes given on 2026-12-23 | `q…`, `h…`, `b…` | «صفاء القلب», «حياة هادئة», «تربية النفس» | 52 reels in the **cinematic styles**, uploaded and in the calendar: `CINEMATIC_PRODUCTION.md` |
| `fahem_54`, `badwaraq_quwwa`, `fanjan_hadara`, `fanjan_design`, `harami_qadar` | five episodes given on 2026-12-23 | `g…`, `n…`, `a…`, `l…`, `d…` | «التحرر من الغفلة», «القوة النفسية», «حكاية العلم», «صمم حياتك», «القضاء والقدر» | 81 reels in the **cinematic styles**, uploaded and in the calendar (21 April–10 July 2027): `CINEMATIC_PRODUCTION.md` |

- New episode: create `podcast/<project>/source.json` (copy `fahem_36`), download the audio (section 5), run pass 1,
  pick clips, then follow the same steps. Build one project only with `PREFIX=f bash scripts/podcast_queue.sh`.
- **Quran phrases are never captioned** (owner rule 1, CLAUDE.md). The build hides every word of a run of 3 or more
  words that also appears in the Quran text (from the API, cached in `data/quran_simple_clean.json`): the voice is
  heard, the caption is not. Hadith quotes are hidden by hand with the storyboard field `"no_captions": [[a, b], …]`
  (seconds in the clip). The review sheet shows hidden words in ⟦…⟧. The gate refuses labels that look like Quran
  wording.
- **Worship episodes (`fahem_36`):** no act of worship is acted out: nobody prays, makes ablution or raises hands on
  screen; `source.json` rules forbid `kneel` and `hands_up`, and keep `mosque_in`/`mosque_out` calm (no celebration,
  clapping, confetti or hearts). Companions, the Prophet ﷺ and the early scholars' acts of worship are told with places
  and objects (the mosque, a lantern, a closed book on a stand, prayer beads, a prayer rug lying on the floor), never
  with a figure praying.

## 1. Owner decisions (2026-12-18)
- **Source:** Fanjan podcast (Thmanyah), episode 277, «كيف تنجح العلاقات مع ياسر الحزيمي», YouTube `pJ0auP7dbcY`,
  November 2022, about 3 h 3 min. Facts in `podcast/fanjan_277/source.json`.
- **Goal:** cut the episode into short vertical reels (about 30–60 s, one complete idea each). Each reel keeps the
  original voice and turns the picture into a cartoon.
- **Picture:** cartoon characters **without a face**: no eyes, no mouth, no nose, no eyebrows.
- **Sound:** the **original audio of the episode**, cut without change. No voice-over, no AI voice.
- **Use:** **private only.** Drafts in the owner's Creative Hub and copies on the owner's computer. **Not for YouTube
  or any public upload.**
  - Thmanyah owns the episode, and the owner chose this scope knowing it.
  - If the owner later wants public posting, they must get Thmanyah's permission first. Remind them.

## 2. Style reference: the owner's example reel
The owner sent a 40 s, 720×1280 reel titled «من فيديو لريل». It is the same advert as sample 8 in
`docs/without_riyaa/INVESTIGATION.md`. The file itself is media and is not committed. It shows:
- **Palette:** warm sand and parchment background with soft clouds and a gentle sun. The architecture is a row of
  arches and a stone floor. A thin maroon double frame runs round the picture with small rosettes in the corners.
- **Title:** a calligraphic header at the top (Aref Ruqaa style) with a short underline.
- **Characters:** flat cartoon men in thobe and shemagh, plus robed figures in muted colours (beige, green,
  striped). They walk, point and stand by objects. **No facial features at all.**
- **Objects that carry the idea:**
  - framed pictures hanging on the wall;
  - a big open book on a stand;
  - a road to the horizon with signposts;
  - a medal with a counter, and a calendar page;
  - a profile disc with a "follow" button.
- **Text:** one short Arabic phrase at a time, in black, at the top third. It changes with the speech, roughly every
  1–3 s.
- **Motion:** the camera pans along the wall, objects pop in with a small bounce, and the characters walk. Something
  moves all the time.

The studio already has most of this:
- `renderer/js/reminder.js` has the **stage** look: a full-bleed cartoon scene, a hook band and a paper panel.
- `renderer/js/scenes_lib.js` has faceless people, settings and the camera moves.
Reuse them; do not start a new engine.

**Update 2026-12-18:**
- The owner sent 8 more examples and asked for real character animation in 4–5 styles.
- `docs/podcast_reels/ANIMATION_STYLES.md` holds:
  - the analysis of the examples;
  - the comparison of methods;
  - the new puppet rig (`renderer/js/puppet.js`);
  - the 5 styles: parchment, flat, night, painterly, doodle;
  - the working prototype (`renderer/podlab.html`);
  - the production plan;
  - the owner's open decisions.

## 3. Rules for this project
1. **Faceless always.** Never draw eyes, a mouth, a nose or eyebrows on any figure.
   - The host and the guest are shown as **generic** figures: never a likeness of the real people, and never a photo
     or a video frame of them.
2. **No religious depiction.** The rules of the Quran series still apply:
   - Allah is never depicted;
   - no prophet, angel or Companion is drawn as a person;
   - nothing literal of the unseen;
   - no violence.
3. **Quran and hadith inside a clip.** The guest often quotes verses and hadiths.
   - The **audio** is the guest's own voice and is kept as it is.
   - **On screen, never type or "fix" Quranic text** (CLAUDE.md rule 1). Show a verse only by its surah and verse
     number, or with its text taken from the Quran Foundation API by `[surah, verse]`.
   - For a hadith, show only text taken verbatim from HadeethEnc, the way `pipeline/hadith_prepare.py` does.
   - If the source of a quote cannot be confirmed, show no text for it.
4. **Captions come from the transcript, not from memory.**
   - Pass 2 (`large-v3`, beam 5) gives the words.
   - Whisper makes mistakes in Gulf dialect. Every caption is listed on the review sheet for the owner to check by
     ear.
   - A caption may be corrected only to match what is heard. Never change what the speaker says.
5. **Cuts.**
   - Start and end only in a pause between sentences, never in the middle of a word or a thought.
   - Keep the clip's meaning intact: never cut so the speaker seems to say something he does not mean. Examples:
     dropping a "not", or keeping a question as if it were a statement.
6. **Never commit the audio, the video or the transcript** to this public repository: `media/` and `data/` are
   git-ignored.
   - Commit only code, docs, the clip plan (times and short titles in our own words) and storyboards.
   - Do not commit the Google Drive link to the audio either.

## 4. Files
| Path | Committed | What |
|---|---|---|
| `podcast/fanjan_277/source.json` | yes | episode facts, audio path + sha256, transcription settings |
| `podcast/fanjan_277/clips.json` | yes | clip plan: id, start, end, title (our words), idea, why, review notes, measured pauses, status |
| `podcast/fanjan_277/CLIPS.md` | yes | the same plan as a readable table (`podcast_clips.py fanjan_277 md`) |
| `pipeline/podcast_transcribe.py` | yes | pass 1 (whole episode) and pass 2 (one clip), resumable |
| `pipeline/podcast_clips.py` | yes | helpers: `find`, `show`, `list`, `snap` (cut points onto measured silences), `cut`, `md`, `previews` |
| `media/podcast/previews/*.mp3`, `media/podcast/fanjan_277_clip_previews.zip` | **no** | one MP3 per candidate clip, for the owner to listen to (`podcast_clips.py fanjan_277 previews`) |
| `media/podcast/fanjan_277_huzaimi.mp3` | **no** | the episode audio (owner's Google Drive) |
| `data/podcast/fanjan_277/chunks/*.json` | **no** | pass 1 checkpoints (10 min each) |
| `data/podcast/fanjan_277/transcript.{json,txt}` | **no** | pass 1 merged: segments + word timings |
| `data/podcast/fanjan_277/clips/<id>.words.json` | **no** | pass 2 words of one clip (captions) |
| `data/podcast/fanjan_277_huzaimi/rms10ms.npy` | **no** | loudness envelope (10 ms) used by `snap`, rebuilt in about 40 s |

## 5. How to resume in a new session
1. Run `bash scripts/cloud-setup.sh`, then check out the working branch (CLAUDE.md, "Working conventions").
2. **Get the audio.** Ask the owner for the Google Drive link of the episode MP3, then download it:
   `curl -L -o media/podcast/fanjan_277_huzaimi.mp3 'https://drive.usercontent.google.com/download?id=<FILE_ID>&export=download&confirm=t'`
   - YouTube and noTube links do **not** work from a cloud VM: YouTube asks to sign in, and noTube links are tied to
     the browser that made them.
   - Check the file: `sha256sum` must equal `audio.sha256` in `source.json`.
3. **Install Whisper:** `.venv/bin/pip install faster-whisper`.
   - Its PyAV decoder is skipped on purpose (PyAV 16 rejects `metadata_errors`). The script decodes with ffmpeg
     instead.
4. **Transcript (pass 1):** `.venv/bin/python -I -X utf8 pipeline/podcast_transcribe.py fanjan_277`.
   - It took 55 min on 4 CPU cores (about 3.3× real time) on 2026-12-18. It resumes from its chunks.
   - It ends with `TRANSCRIPT OK`.
5. **Listen:** `… pipeline/podcast_clips.py fanjan_277 previews` cuts every clip into `media/podcast/previews/`.
   - To change a cut, edit `start`/`end` in `clips.json` and re-check the edge by ear or by re-transcribing it. Then
     regenerate `CLIPS.md`.
   - Whisper word times are off by up to about 0.5 s. Never trust them alone for a cut.
6. **Clip words (pass 2), per chosen clip:** `… pipeline/podcast_transcribe.py fanjan_277 --clip <id>`.
7. Continue from section 6.

## 6. State and next steps

The live state is in **`podcast/fanjan_277/PROGRESS.md`**: one row per clip. Regenerate it with
`pipeline/podcast_progress.py`.

**Owner decisions, 2026-12-18 (second round):**
- each clip gets the style that fits it (table in `STORYBOARD.md` §5);
- women appear in an abaya and hijab, faceless;
- the series is «علاقات»;
- **all 38 clips are built now**, rich in objects, interactions, characters and scenes;
- they are published as Creative Hub drafts;
- the work runs without stopping, under the usage-limit rule in CLAUDE.md.

**Production pipeline** (all working):
1. **Pass-2 words:** `podcast_transcribe.py fanjan_277 --clip all` (large-v3, beam 5, about 1× real time, skips
   clips already done). It writes `data/podcast/fanjan_277/clips/<clip>.words.json`.
2. **Storyboards:** `podcast/fanjan_277/storyboard/<clip>.json`, following `docs/podcast_reels/STORYBOARD.md` and
   `renderer/js/podcast_catalog.json`. Sub-agents can write them in parallel: give each one its clips, the guide, the
   catalog and the words file.
3. **Gate:** `podcast_verify.py <clip>` must print PASSED.
4. **Thumbnail (owner, 2026-12-18):** every reel needs a thumbnail that says its subject before anyone opens it.
   - The video opens on a 1 s cover: the series, the title (2–4 words) and the credit sit at the top. Below them is
     the film's key moment (`thumb_at`).
   - `cover.jpg` is cut from that cover and uploaded with the video as its « Cover ».
5. **Build:** `podcast_build.py <clip>` writes into `out/podcast/<clip>/`:
   - `video.mp4`;
   - `preview.mp4`;
   - `cover.jpg`;
   - `sheet.png`;
   - `review_sheet.pdf`;
   - `release.json`, which records the storyboard and engine hashes.
6. **Queue:** `nohup bash scripts/podcast_queue.sh &` builds every clip that is ready. It rebuilds a clip when its
   storyboard or the engine (`renderer/js/podcast*.js`, `puppet.js`) changes, and logs to `out/podcast/queue.log`.
   It uses no tokens.
7. **Look at the sheets** (`out/podcast/<clip>/sheet.png`) before publishing. Put a file named `HOLD` in a clip's
   folder to keep it back.
8. **Publish:** `podcast_publish.py plan [--ids …]`, then `podcast_publish.py upload <plan>`.
   - It needs `CREATIVE_HUB_URL` (`https://creatives.abdocloud.com`) and `CREATIVE_HUB_TOKEN` exported in the shell.
     Never print or write the token.
   - Uploads are drafts only, on the platform `podcast_reels`, with the ledger `publish/ledger_podcast_reels.json`.
   - Never re-import an id that is in the ledger. A changed video goes up as « - v2 ».
9. **Commit and push** after each published batch: storyboards, ledger, `PROGRESS.md`, code. Push both the working
   branch and `production`.

**Renderer:**
- `renderer/podcast.html` and `js/podcast.js` hold the engine: timeline compiler, scenes and transitions, camera,
  moods, effects, bubbles, labels, counters, captions per style, cover and ending.
- `js/podcast_world.js` holds the 5 style palettes, 15 sets and about 60 props.
- `js/puppet.js` is the rig: men, women in abaya and hijab, children, elders with a cane, sitting and kneeling,
  28 gestures and hand props.
- The lab prototype (`podlab.html`) is kept for reference only.

## 7. Log
- **2026-12-22:** new episode `fahem_36` (Fahem Podcast 36, prayer). Pass 1 in 53 min, 28 clips picked by two agents
  and reviewed (3 dropped for accuracy), cuts snapped, pass 2, 28 storyboards by five agents (5 styles), gate, build in
  four lanes, all 28 uploaded as drafts with bilingual captions. Review points: `podcast/fahem_36/REVIEW.md`.
  - Found and fixed: the build dropped the first word of each clip from the captions (Fanjan c27 lost the negation
    «ما»); Quran phrases were captioned in Fanjan c03 and c25. Every Fanjan reel was rebuilt; 36 got a new version
    (c11 and c24 came out identical); the future calendar slots now post the newest versions
    (`podcast_reschedule.py`). c01 (21 Dec) and c02 (22 Dec) had already been posted with the old captions.
- **2026-12-18:**
  - Project started.
  - Audio downloaded from the owner's Google Drive (252 MB, 192 kbps, 10 988 s).
  - Whisper benchmark on 4 CPU cores: `large-v3-turbo` int8 beam 1 runs at about 4–5× real time with usable
    Arabic.
  - Pass 1 transcript started.
  - Pass 1 finished: 5 805 segments, 22 854 words.
  - The transcript was read in three one-hour parts, and **38 candidate clips** were written to
    `podcast/fanjan_277/clips.json`.
    - Each clip has an `idea`, a `why` and a `review` field listing the risks: recognition errors, Quran or hadith
      quoted, and sensitive points.
    - The cut times are snapped onto real pauses in the audio (`podcast_clips.py snap`). Whisper's word times run
      back to back, so they cannot show pauses.
    - Every start and end was re-transcribed to check that no word is cut.
  - **Avoided on purpose:**
    - segments that depend on verses (Adam in Paradise; rulings between men and women);
    - the passages on Nietzsche, the Nazi camps and globalisation;
    - the "welcome enmities" passage, because a cut would drop the guest's own qualifier.
  - **Next:** the owner picks the clips, then the renderer's `podcast` mode is built (section 6, steps 4–8).
  - **Animation styles:**
    - Built a faceless puppet rig with walk cycles, gestures, turns and props
      (`renderer/js/puppet.js`).
    - Rendered a 19 s excerpt of c28 in 5 styles with the real audio (`renderer/podlab.html`,
      `pipeline/podcast_lab.py`). The videos are in `out/lab/` and are not committed.
    - Details and the owner's open decisions are in `ANIMATION_STYLES.md`.
    - Rendering runs at about 0.1 s per frame.
  - **Waiting on the owner:**
    - which styles to use;
    - whether women may appear as covered, faceless figures;
    - the series title;
    - which clips to make first.
- **2026-12-18 (evening): all 38 reels built and published as Creative Hub drafts.**
  - Platform `podcast_reels`, ledger `publish/ledger_podcast_reels.json`.
  - Each reel has the video, a 720p preview, a cover thumbnail and a review sheet PDF.
  - **Process notes for next time:**
    - Background jobs die when a turn ends, so stay in the turn while the queue runs. Run two lanes:
      `SHARD=0/1 NSHARD=2 scripts/podcast_queue.sh`. Then publish with `scripts/podcast_checkin.sh`.
    - If an upload is cut off, read the import with the client's `status <id>`, then run
      `podcast_publish.py record <plan> <importId>`.
  - **Next (owner):**
    - review the drafts;
    - check the captions by ear (Whisper errors in dialect, listed on each review sheet).
    - Any clip to fix: edit its storyboard, then rebuild. It goes up as « - v2 ».
- **2026-12-19: Instagram / Facebook captions** (owner request).
  - Every creative now has two texts, « Instagram caption » and « Facebook caption ».
  - Each caption is Arabic first, then the same in English, with emojis, a question for comments, the credit (guest,
    Fanjan, Thmanyah) and hashtags. They are 720–954 characters.
  - The texts are in `podcast/fanjan_277/captions.json`; `pipeline/podcast_copy.py` sends them. The old internal
    « Note » is removed.
  - The rights note is kept in the description: the audio belongs to Thmanyah, so check before posting publicly.
  - The videos are unchanged.
- **2026-12-20: branding** (owner request): every «علاقات» reel now carries the round logo and **@without_riya2** at
  the top of every frame.
  - The old «علاقات» outro is replaced by the brand end card (`renderer/brand_card.html`): logo, the reel's title,
    «تابعنا على إنستغرام», the Instagram handle and the brand.
  - `pipeline/podcast_brand.py` does it. It keeps `video_unbranded.mp4`, and `podcast_build.py` runs it after every
    build.
  - The branded reels go up as « - v2 ». Every version gets the captions, which now include the Instagram line.

