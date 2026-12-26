# HANDOFF: everything a new Claude session needs to continue this project

> **To the new session:** read this whole file first, then `CLAUDE.md`.
> - This file is the map; the detailed specs it points to live in the repo.
> - The owner speaks **Arabic**: answer in Arabic. Keep code, commits and docs in English.
> - Written 2026-12-19 by the session that built the «علاقات» podcast reels; updated 2026-12-20 (branding, the
>   end of new « بدون رياء » episodes, ElevenLabs voices, versioned re-uploads) and 2026-12-21 (publishing-status
>   badges, the daily publishing calendar, podcast reels public and on YouTube, painted hadith reels voiced).
>
> **ملخص للمالك:** هذا الملف يشرح لأي جلسة Claude جديدة كل شيء عن المشروع:
> - المستودع والفروع، وتجهيز الجهاز؛
> - السلاسل الثلاث (القرآن، «بدون رياء»، «علاقات»)، وقواعد كل سلسلة وأساليبها؛
> - طريقة إنتاج الفيديوهات ورفعها إلى Creative Hub؛
> - حالة العمل الآن، وما تعلمناه.

---

## 0. Quick start (do these in order)

1. Clone the repo: `git clone https://github.com/AbdoHerO/GenerateShortCoran && cd GenerateShortCoran`.
2. `git fetch origin && git checkout production && git pull`. **`production` is the source of truth**: never work
   from `main`.
3. `bash scripts/cloud-setup.sh` must print `SETUP OK` (§3).
4. Read `CLAUDE.md` (the absolute rules) and the section below for the series you are asked to work on.
5. Check the usage limit before any token-heavy work (§10).
6. After every published batch: commit the durable files and push both your working branch and `production` (§2).

---

## 1. The owner and how they work

- **Who:** a software engineer in Morocco. They work **without a PC**, from the Claude app.
  - Talk to them in **Arabic**, short and clear.
  - Ask only when a decision is really theirs.
- **Autonomy:** they want the production to run **without stopping and without their action** (CLAUDE.md,
  "Autonomous operation"). They have said so repeatedly.
  - Never wait for approval to continue work they already asked for.
  - **Do** ask before anything public, destructive or rights-sensitive.
- **Human review:** everything goes to their Creative Hub as **drafts**. They review and approve; you never approve.
- **Quality bar:**
  - accuracy above everything: one mistake in Quran or hadith text is unacceptable;
  - videos must be animated, never static;
  - the podcast and story reels must be real cartoon stories, never boring.

---

## 2. Repository and git

| Item | Value |
|---|---|
| Repo | `https://github.com/AbdoHerO/GenerateShortCoran` |
| Main working branch | **`production`**: all progress lands here |
| `main` | updated from `production` at the owner's request (merge of 2026-12-20). It may lag behind, and it still contains a committed `.env` with secrets (see §4) |
| Session branches | `claude/<name>`. Push your branch **and** `git push origin HEAD:production` |

> ⚠️ **The repository is PUBLIC** (checked 2026-12-18). Older docs call it private. Treat every committed file as
> public. That is why audio, video, transcripts and Drive links are never committed.

**Commit rules:**
- Commit durable files after every batch:
  - code;
  - `plans/`, `storyboard/`, `podcast/`, `pipeline/parable_scenes/`, `renderer/js/parables/`;
  - the ledgers `publish/ledger*.json`;
  - `docs/progress/STATUS.md`, `podcast/fanjan_277/PROGRESS.md`.
- **Never commit:**
  - media: `*.mp4`, `*.mp3`, `*.wav`;
  - `out/`, `data/*` (except `data/catalog.json`), `media/`;
  - `.env` or any token.
- **Other sessions push to `production` at the same time** (the « بدون رياء » work runs in parallel). Before pushing:
  `git fetch origin production && git merge --no-edit origin/production`, then push. Never force-push
  `production`.
- End commit messages with the attribution lines your harness gives you.

---

## 3. Machine setup

- **OS:** Ubuntu (Claude Code cloud VM: 4 vCPU, 16 GB RAM).
- **Tools needed:**
  - git, Python 3.12+, Node 22, ffmpeg;
  - Chromium for Playwright. On Claude Code cloud it is `/opt/pw-browsers/chromium`; set
    `CHROME_PATH=/opt/pw-browsers/chromium` when rendering.
- **`bash scripts/cloud-setup.sh`:** creates `.venv` (fonttools, anthropic), runs `npm ci` in `renderer/`
  (playwright-core), checks the data APIs and the Creative Hub token, builds `data/catalog.json`. Then:
  - **Podcast work:** `.venv/bin/pip install faster-whisper numpy`. Whisper models download from huggingface.co the
    first time: large-v3 is about 3 GB, large-v3-turbo about 1.6 GB.
  - **« بدون رياء » voice-over:** `pipeline/vo.py`.
    - **ElevenLabs** (owner, 2026-12-20): model `eleven_multilingual_v2`, the owner's pool of five voices rotating
      per episode; never the Hijazi sample no. 6.
    - It needs `ELEVENLABS_API_KEY` in the environment and access to `api.elevenlabs.io`.
    - Without the key it falls back to SILMA TTS on the local CPU, which the owner found robotic.
- **Python:** always run it as `.venv/bin/python -I -X utf8 pipeline/<script>.py`.
- **Hosts the work needs:**
  - `api.quran.com`, `api.alquran.cloud`, `download.quranicaudio.com`, `verses.quran.com`;
  - `hadeethenc.com`, `cdn.jsdelivr.net`;
  - `creatives.abdocloud.com`;
  - `huggingface.co` (Whisper models);
  - `drive.usercontent.google.com` (podcast audio from the owner's Drive);
  - the package registries.
- **Environment variables:** `CREATIVE_HUB_URL=https://creatives.abdocloud.com` and `CREATIVE_HUB_TOKEN` (§4).

---

## 4. Secrets (absolute)

- `CREATIVE_HUB_TOKEN` lives **only in an environment variable**.
  - Never print it, log it, write it to a file, put it in a commit or a doc, or echo it in a summary.
  - Send it only to `https://creatives.abdocloud.com/api/agent/v1/…`.
- **Where it comes from:**
  - best: the environment settings of the session (set by the owner);
  - otherwise the owner gives it in the chat. Then use it only inline as an environment variable of the publish
    command.
  - Never read it out of the `.env` committed on `main`. Automatic safety checks block that, and that token is
    exposed anyway.
- **Pending for the owner:**
  - rotate the token: the old one is in the public `main` history, and the current one was pasted in a chat;
  - make the repo private, or purge `.env` from history;
  - save the new token in the environment settings.

---

## 5. Rules that apply to every series

1. **No typed religious text.** Quran text, translation, tafsir and hadith come only from their APIs, copied
   verbatim; the gates check it. **AI voice never reads the Quran.**
2. **Faceless people always.** No eyes, mouth, nose or eyebrows. Generic figures, never the likeness of a real person.
3. **Never depict:**
   - Allah;
   - the Prophet Muhammad ﷺ in any form, not even as a light;
   - angels;
   - the unseen: Paradise, Hell, Judgement, jinn, Iblis.
4. **Other prophets:**
   - only as **blue labelled light drops**;
   - angels only as gold drops;
   - al-Khidr, Yusha', Dhul-Qarnayn and Maryam only as green drops (Quran series).
5. **No violence**, no blood, no mocking of bodies, tribes, colours or jobs.
6. **Meaning first.** Never cut so a negation or condition is lost, never present a rejected claim as a statement,
   never take a side where scholars differ.
7. **Titles:** 2–4 words of MSA, no diacritics, **never repeating Quran wording**.
8. **Every video opens on its cover frame** (the thumbnail that says the subject), and the export includes
   `cover.jpg`.
9. **Motion:** something moves in every 2-second window.
10. **Creative Hub:** drafts only (`--confirm`, **never `--approve`**), always with the review sheet PDF.
    - Never re-import an id that is in a ledger: duplicates become « (2) ».
    - A changed video goes up as « - v2 ».
11. **Gates before builds:** a gate script must print PASSED before anything is built. Never weaken a check to pass.
12. **Branding (owner, 2026-12-20)** on every « بدون رياء » and «علاقات» reel:
    - the round logo and the Instagram handle **@without_riya2** (https://www.instagram.com/without_riya2/) on every
      frame;
    - a brand end card: logo, the reel's or the hadith's title, «تابعنا على إنستغرام» / "Follow us on Instagram",
      the Instagram glyph and the handle.
    - Logo files: `renderer/brand/`. **Never change the Quran videos** (no branding there).

---

## 6. Series A: Quran recitation videos (platform « Coran »)

- **What:** animated vertical videos of Quran passages, recited by **Yasser ad-Dussary** (Quran Foundation
  recitation 97). Each video has:
  - the Uthmani text, each word lit as recited;
  - the Saheeh International translation;
  - verbatim tafsir glosses (Al-Muyassar, As-Sa'di), at most 64 characters;
  - symbolic staging;
  - a cover frame and an outro.
- **Read:**
  - `docs/MASTER_DOCUMENTATION.md`: the full spec;
  - `docs/STORYBOARD_GUIDE.md` (Staging v4, motion v3);
  - `docs/PIPELINE.md`;
  - `docs/progress/STATUS.md`;
  - `docs/progress/DECISIONS_NEEDED.md`;
  - `docs/progress/JOURNAL.md`;
  - `CLOUD_AGENT_PROMPT.md`.
- **Pipeline:**

  ```
  pipeline/audit_surah.py <n>
  pipeline/produce.py new <ch> <from> <to> --reciter 97
  pipeline/verify.py storyboard/<id>.json
  pipeline/produce.py build <id>
  node renderer/render.mjs sheet …
  pipeline/publish_hub.py plan <ch>
  pipeline/publish_hub.py upload <plan>
  ```

  The renderer is `renderer/index.html` with `js/main.js`, `scenes_lib.js` and `scenes_musa.js`. The independent
  review passes use `pipeline/gloss_audit_dump.py` and `pipeline/motif_audit_dump.py`.
- **Status (STATUS.md, 2026-11-24):**
  - 641 videos planned, 582 written, 576 built, 576 published; ledger `publish/ledger.json`, 919 entries including
    v2 versions.
  - Scope decided by the owner: surahs 1–15 and Al-Kahf (18). Do **not** start surah 16+.
  - 59 videos wait on owner decisions (`DECISIONS_NEEDED.md`).
- **Audio rules:**
  - never start or end at a JOINED boundary;
  - never guess a word timing;
  - `prepare.py` aligns verse changes to measured pauses;
  - list short-timing flags for the reviewer.

---

## 7. Series B: « بدون رياء » hadith reels (platform `without_riyaa`)

- **What:** reels of authentic hadiths only (HadeethEnc grade exactly «صحيح», with the text confirmed word for word in
  a second source).
  - Older formats A/B/C: a card, lessons, an explanation, with a motif.
  - **Current format "P":** story episodes, series « قصص من السنة »: a real cartoon story with shots, characters and
    dialogue captions cut verbatim from the hadith, then the full hadith and its source at the end.
  - An AI Arabic voice-over may read the narration and the hadith, **never the Quran**.
- **Read:** `docs/without_riyaa/SPEC.md` (rules and owner decisions), `docs/without_riyaa/INVESTIGATION.md`, and the
  « بدون رياء » section of `CLAUDE.md`.
- **Pictures:**
  - faceless **adult men only**: no women, no children;
  - never the Prophet ﷺ;
  - nothing for Allah;
  - nothing literal of the unseen;
  - no violence;
  - staging adds no event the hadith does not tell.
- **Pipeline:**

  ```
  pipeline/hadith_select.py            # catalog: plans/without_riyaa/catalog.json
  pipeline/hadith_fetch.py <id>
  pipeline/verify_hadith.py            # gate
  pipeline/parable_prepare.py
  pipeline/vo.py <id> --labels …        # every voiced sentence is heard back by Whisper; failures listed for the owner
  pipeline/vo_retime.py
  pipeline/reel_build.py <id> P         # scenes: pipeline/parable_scenes/h<id>.json + renderer/js/parables/h<id>.js
                                        # renderer: renderer/parable.html
  pipeline/publish_reels.py plan …
  pipeline/publish_reels.py upload …
  ```

- **Branding (2026-12-20):** the logo and @without_riya2 on every reel, plus a brand end card.
  - Parable reels are branded by their own renderer (`renderer/js/parable_core.js`, render_data `brand`).
  - `pipeline/brand_reel.py` covers any other reel kind. `reel_build.py` picks the right one.
- **Voices:** ElevenLabs (§3). Every reel was re-voiced and re-branded, then uploaded next to its first draft as
  « - v2 » (`publish_reels.py` versions re-renders as « - vN »). The three painted prototypes (3127, 4704, 5516) got
  their voice later and are « - v3 ».
- **No more new episodes (owner decision 2026-12-20).**
  - Finish only what was already in progress: the last six episodes (3342, 3588, 3599, 3518, 3718, 3135), the
    re-voice and branding v2 uploads, and everything already built.
  - **Start no new hadith episode** unless the owner asks again.
- **State (2026-12-20):** finished. The ledger `publish/ledger_without_riyaa.json` has 176 entries for 104 reels; every
  reel's latest version has the ElevenLabs voice and the brand, except the old symbol card h5382_B (replaced by the
  story h5382_P).
- **Publishing-status badges (for the agent that schedules the posts):** every without_riyaa creative carries exactly
  one tag, set by `pipeline/wr_status.py --apply` (re-run it after every upload):
  - `status-ready`: the reel's latest version, voice and brand checked. **Only these may be scheduled.**
  - `status-needs-review`: latest version, but an open question for the owner (the reason is in the creative's
    « Publishing status » text). Do not schedule until the owner clears it.
  - `status-not-modified`: not re-made with the new voice and brand. Do not schedule.
  - `status-superseded`: an older version; the text names the version to use instead. Never publish it.
  - The same data, machine-readable: `publish/without_riyaa_status.json` (`publish: true` only for `status-ready`).
  - The description also starts with `[READY]`, `[NEEDS REVIEW]`, `[NOT MODIFIED]` or `[SUPERSEDED]`.
- **Another session owns this series** (« بدون رياء » production) and runs long background chains on its machine.
  - Do not edit `parable_core.js`, `parable_prepare.py`, `reel_build.py`, `vo.py` or `publish_reels.py` without
    telling it first (`send_message`).
  - The built MP4s live only on its machine: Creative Hub has no download API.

---

## 8. Series C: «علاقات» podcast reels (platform `podcast_reels`)

**Full spec:** `docs/podcast_reels/README.md` (rules, files, how to resume, log), `docs/podcast_reels/STORYBOARD.md`
(schema, craft rules, style per clip) and `docs/podcast_reels/ANIMATION_STYLES.md` (why and how the cartoon engine
works, the 5 styles).

### 8.0 Several episodes (2026-12-22)
- One folder per episode: `podcast/<project>/` (`source.json` holds `clip_prefix`, `series`, `credit` and gate
  `rules`). Clip ids are unique across projects; every script finds the project from the clip id
  (`pipeline/podcast_common.py`). Table and rules: `docs/podcast_reels/README.md` §0.
- **`fahem_36`** (owner request 2026-12-22): Fahem Podcast 36, «سلسلة تذوق العبادات - (1) الصلاة» with Dr Ahmed
  Al-Arabi; 28 reels `f01`–`f28`, series **«تذوق العبادات»**, drafts with the brand and bilingual captions
  (`podcast/fahem_36/captions.json`, `podcast_copy.py --project fahem_36`). A worship episode: no act of worship is
  acted out (no kneeling, raised hands, ablution or prayer on screen); Companions and early scholars praying are told
  with places and objects only.
- **Captions never show Quran text** (CLAUDE.md rule 1): the build hides every Quran run of 3+ words (and a 4-word run
  with one misheard letter); hadith, unverified sayings and misheard words that change the meaning are hidden with the
  storyboard field `no_captions`. «إن شاء الله», «ما شاء الله» and «الله أكبر» + one word stay captioned.
- **2026-12-22 caption fix:** builds before that day dropped the first word of each clip from the captions (c27 lost
  the negation «ما»). Every Fanjan reel was rebuilt (`words_rule: 2` in `release.json`) and uploaded as a new
  version; `pipeline/podcast_reschedule.py <plan>` moved each future calendar slot to the newest version (c01 and c02
  had already been posted).
- Build one project: `PREFIX=f SHARD=0 NSHARD=2 bash scripts/podcast_queue.sh` (and `SHARD=1`).
- **Three cinematic podcasts (owner, 2026-12-23), finished:** «صفاء القلب» (`badwaraq_qalb`, 19 reels), «حياة هادئة»
  (`glassroom_calm`, 16) and «تربية النفس» (`badwaraq_compass`, 17), all uploaded as drafts with captions and, at
  the owner's request (2026-12-23), **in the calendar** at 16:00 UTC on Facebook, Instagram, TikTok and YouTube: q01–q19 on
  1–19 March 2027, h01–h16 from 20 March to 4 April, b01–b17 without b09 on 5–20 April. b09 (Ramadan) posts on 7 Feb 2027
  at 18:00 UTC, beside the usual slots. Plans: `publish/schedule/plan-2027-0[234]-…`. State and method: `docs/podcast_reels/CINEMATIC_PRODUCTION.md`; notes for the human reviewer:
  `podcast/<project>/REVIEW.md`.
- **Five more cinematic podcasts (owner, 2026-12-23), finished on 2026-12-24:** «التحرر من الغفلة» (`fahem_54`, 17 reels),
  «القوة النفسية» (`badwaraq_quwwa`, 17), «حكاية العلم» (`fanjan_hadara`, 16), «صمم حياتك» (`fanjan_design`, 16) and
  «القضاء والقدر» (`harami_qadar`, 15): 81 drafts with captions, **in the calendar** at the owner's request (2026-12-24), one a day at
  16:00 UTC on the same four platforms: g on 21 April–7 May 2027, n on 8–24 May, a on 25 May–9 June, l on 10–25 June, d on
  26 June–10 July. A scholar should hear d01, d04, d08, d13 and d15 before they go out (26 June, 29 June, 3, 8 and 10 July). State: `docs/podcast_reels/CINEMATIC_PRODUCTION.md`.
- **Calendar (owner, 2026-12-22):** the 28 «تذوق العبادات» reels post one a day at 16:00 UTC from 1 to 28 Feb 2027,
  after the Fanjan reels (c38 on 27 Jan), on Facebook, Instagram, TikTok and YouTube (title «<reel title> | تذوق
  العبادات»). `pipeline/podcast_schedule.py <project> --from <date>` planned them; plan and state:
  `publish/schedule/plan-2027-02-01_2027-02-28_fahem_36.json`. Nothing else in the calendar was moved.

### 8.1 What it is
- **Source:** Fanjan podcast (Thmanyah) episode 277, «كيف تنجح العلاقات مع ياسر الحزيمي», YouTube `pJ0auP7dbcY`,
  3 h 3 min. Facts and the audio hash are in `podcast/fanjan_277/source.json`.
- **The reels:** 38 reels of 35–73 s, each one complete idea. They keep the **guest's original voice**, and the
  picture is a **faceless cartoon short film** that acts the idea out.
- **Rights:**
  - The audio belongs to Thmanyah.
  - The owner first decided private use only (drafts and local copies), then asked for Instagram and Facebook
    captions.
  - **2026-12-20:** the owner decided to publish the « - v2 » reels publicly, YouTube included (the daily calendar,
    §9), knowing the audio is Thmanyah's; they stop any reel that gets a restriction. Do not re-open the question.

### 8.2 Owner decisions
- Each clip gets the style that fits it (`STORYBOARD.md` §5 has the table).
- Women appear in an **abaya and hijab**, faceless. There is **no physical contact between a man and a woman**.
- The series title is **«علاقات»**.
- Many objects, interactions, characters and scene changes: never boring.
- Every reel has a **thumbnail cover**: the title block on top and the film's key moment below.
- **Branding (2026-12-20):**
  - the logo and @without_riya2 at the top of every frame;
  - the brand end card replaces the old «علاقات» outro (`pipeline/podcast_brand.py`, run by `podcast_build.py` after
    every build).
- Captions for Instagram and Facebook: **Arabic first, then the same in English**, with emojis (§8.6).

### 8.3 The 5 styles (renderer `renderer/podcast.html`)
| Style | Look | Clips |
|---|---|---|
| `parchment` رق الحكايات | parchment, arches, lanterns, maroon frame, Aref Ruqaa header, yellow marker under keywords | c01 c04 c05 c10 c17 c20 c24 c35 |
| `flat` ألوان مسطحة | flat colours, city skyline, orange ground, Lalezar words popping | c02 c06 c07 c16 c19 c21 c22 c23 |
| `night` ليل سينمائي | night sky, moon low-left, city lights, silhouettes with rim light, glass caption card | c03 c26 c30 c31 c33 c34 c38 |
| `painterly` لوحة حية | painted sky, time of day, diorama soil, lanterns, Scheherazade captions on a soft dark band | c09 c13 c14 c18 c25 c27 c28 c29 |
| `doodle` خط يدوي | hand-drawn outlines with line boil, pastel floor, progress squares, white caption card at the bottom | c08 c11 c12 c15 c32 c36 c37 |

**Engine files:**
- `renderer/js/podcast.js`:
  - timeline compiler and scenes with 8 transitions (cut, fade, wipe, iris, slide, rewind, zoom, page);
  - camera, moods (day, warm, cold, night, dim, dusk, dawn, gray) and particles;
  - icon bubbles, labels, counters, captions per style, cover and outro.
- `renderer/js/podcast_world.js`: the palettes, 15 sets, about 60 props and the character looks.
- `renderer/js/puppet.js`: the jointed rig:
  - men, women, boys, girls, elders with a cane;
  - walk and run cycles, sitting on chairs or the floor, kneeling;
  - 28 gestures and props held in the hands.
- `renderer/js/podcast_catalog.json`: the only names a storyboard may use.
- Lab prototype (reference only): `renderer/podlab.html`.

### 8.4 Pipeline (all in `pipeline/`)
1. **Audio:**
   - The owner gives a Google Drive link. Download it with
     `curl -L -o media/podcast/<file>.mp3 'https://drive.usercontent.google.com/download?id=<ID>&export=download&confirm=t'`.
     YouTube and noTube do not work from a cloud VM.
   - Check the sha256 against `source.json`.
2. **Transcript, pass 1** (fast, whole episode): `podcast_transcribe.py <project>`, model large-v3-turbo int8. It is
   resumable in 10-minute chunks, under `data/podcast/<p>/`.
3. **Clip candidates** go in `podcast/<p>/clips.json`.
   - In the first project, three one-hour parts were read by sub-agents. Clips are 30–75 s, one complete idea each.
     Avoid segments that depend on verses or contain sensitive material.
   - Cut points are snapped to **measured silences**: `podcast_clips.py <p> snap`. Whisper word times run back to
     back, so they cannot show pauses.
   - Each edge was re-checked by transcribing the first and last 4 s.
   - `podcast_clips.py <p> md` writes `CLIPS.md`; `previews` writes MP3s for the owner.
4. **Transcript, pass 2** (accurate, per clip; used for captions): `podcast_transcribe.py <p> --clip all` (large-v3,
   beam 5).
5. **Storyboards** go in `podcast/<p>/storyboard/<clip>.json`.
   - Written by 5 sub-agents, one per style. Give each one `STORYBOARD.md`, the catalog and the clip's word timings.
   - Rules: at least 3 scenes (2 if the clip is under 40 s), a beat at least every 3 s, at least 4 prop kinds, real
     interactions, mood and camera changes.
   - Label words must be transcript words, spelled as in pass 2.
6. **Gate:** `podcast_verify.py <clip>` must print PASSED.
7. **Build:** `podcast_build.py <clip>` writes into `out/podcast/<clip>/`:
   - `video.mp4` (1080×1920, 30 fps: 1 s cover, then the clip, then a 1.6 s outro);
   - `preview.mp4` (720p);
   - `cover.jpg`;
   - `sheet.png`;
   - `review_sheet.pdf` (captions with times for the check by ear, the review notes, 10 frames);
   - `release.json` (storyboard and engine hashes).
8. **Queue:** `SHARD=0 NSHARD=2 bash scripts/podcast_queue.sh` and `SHARD=1 …` run two build lanes, each video
   taking about 3.5 min. A clip is rebuilt when its storyboard or the engine changes. The log is
   `out/podcast/queue.log`.
9. **Publish:** `scripts/podcast_checkin.sh`, with `CREATIVE_HUB_URL` and `CREATIVE_HUB_TOKEN` in that command's
   environment.
   - It runs `pipeline/podcast_publish_current.py`, which publishes every **current** build not in the ledger.
   - It then commits and pushes the ledger and `PROGRESS.md`.
   - Underneath it are `podcast_publish.py plan --ids …` and `podcast_publish.py upload <plan>`, plus
     `podcast_publish.py record <plan> <importId>` when an upload was cut off (§9).
10. **Brand:** `podcast_brand.py <clip>|--all`.
    - It cuts the old outro, lays the watermark over the film, appends `renderer/brand_card.html` and keeps
      `video_unbranded.mp4`. Then it redoes the cover and preview and updates `release.json`.
    - A changed video goes up as « - vN » next to the old draft.
11. **Captions:** `podcast_copy.py`, from `podcast/<p>/captions.json` (§8.6). It writes them on **every** uploaded
    version.
12. **Progress:** `podcast_progress.py` writes `podcast/<p>/PROGRESS.md`.

### 8.5 State (2026-12-20)
- **All 38 «علاقات» reels are published twice as drafts** (ledger `publish/ledger_podcast_reels.json`, 76 entries):
  - the first upload;
  - the **branded « - v2 »**, with the logo, the handle and the brand end card.
- Each creative has 4 files (FULL mp4, PREVIEW, Cover, Review sheet) and two texts, « Instagram caption » and
  « Facebook caption », the same on both versions.
- **Owner to do:**
  - review the v2 drafts and delete the old unbranded drafts if they are no longer needed (never delete them
    yourself);
  - check the captions by ear (Whisper errors in Gulf dialect).
- **To fix a clip:** edit its storyboard, rebuild it (it comes out branded), and publish it as the next « - vN ».

### 8.6 Captions (social copy)
- **Template** (`pipeline/podcast_copy.py`):
  1. an Arabic hook line with an emoji;
  2. 2–3 Arabic lines with the idea;
  3. a question for the comments 👇;
  4. the credit: `🎙️ أ. ياسر الحزيمي · بودكاست فنجان (ثمانية)` and `🎬 سلسلة «علاقات» · n/38`, then
     `📲 تابعنا على إنستغرام: @without_riya2`;
  5. Arabic hashtags;
  6. `━━━━` and then **the same in English**, with English hashtags.
- At most 2,200 characters (Instagram). The captions written so far are 720–954.
- No Quran or hadith text is quoted in captions: paraphrase the idea.
- Creative Hub replaces a text that has the same label, so re-running is safe.

---

### 8.7 Story films for YouTube's Videos tab (owner request 2026-12-25): films `k01`–`k08`
Eight more recorded stories (horror, crime, a hacker, a fantastic tale) → one **16:9 film** each, 4 to 30 minutes, original voice, no running captions, real 3D places
(Blender) with live faceless 3D actors, drafts on the Creative Hub. This is another engine than the first horror batch (`j01`–`j17`): `pipeline/film3d/`.
- Skill: `.claude/skills/story-films`. State and how to go on: `docs/story_films/STATUS.md`. Direction rules: `DIRECTION.md`; engine: `ENGINE.md`; benchmark: `BENCHMARK.md`.
- Each film = `pipeline/film3d/films/<id>.py` (cuts, shots, sounds, labels), its places in `pipeline/film3d/sets/`, its texts in `pipeline/film3d/copy/<id>.json`.
- Never in the repo: the recordings, transcripts, rendered places and the Drive link (`media/`, `data/`, `out/`).

## 9. Creative Hub (the owner's media library)

- **Web:** `https://creatives.abdocloud.com`.
- **Agent API:** `https://creatives.abdocloud.com/api/agent/v1`. The guide is at
  `https://creatives.abdocloud.com/agent/README.md`; the client is `tools/creative-hub/creative-hub-agent.mjs`.
- **Importing new creatives:**
  1. Build a plan (`publish_hub.py`, `publish_reels.py` or `podcast_publish.py`).
  2. `tools/creative-hub/build_creative_zip.py` makes a ZIP with a manifest. **File names must be unique per folder.**
     The podcast publisher hard-links files to `alaqat_<clip>….`
  3. Run `node creative-hub-agent.mjs import <zip> --confirm`. Never use `--approve`.
- **Platforms** (the client calls them applications):
  - `Coran` (Quran series);
  - `without_riyaa`;
  - `podcast_reels`.
- **Ledgers** (committed, the only protection against duplicates):
  - `publish/ledger.json`;
  - `publish/ledger_without_riyaa.json`;
  - `publish/ledger_podcast_reels.json`.
- **Editing existing creatives** (API §8 of the guide):
  - `GET /creatives?q=<text>` and `GET /creatives/:id` read them;
  - `PATCH /creatives/:id` changes name, description, tags or keywords;
  - `POST /creatives/:id/texts {label, body}` adds a text or replaces the one with the same label;
  - `DELETE /creatives/:id/texts/:textId` removes a text;
  - `POST /creatives/:id/files` adds or replaces files.
  - From Python, send a `User-Agent` header (for example `creative-hub-agent/1.0`): Python's default one gets a
    403. Retry on 429 or 5xx (`podcast_copy.py` shows how).
- **No download API:** the agent API cannot give back a creative's files. Keep the built media until the drafts are
  final, and re-render from the source when needed.
- **Versions:** a re-render of an id already in a ledger goes up as a new creative « … - vN » (v2, v3…, computed from
  the ledger). It is never a duplicate, and the old draft is never deleted by an agent.
- **If an upload gets cut off** (a timeout or a restart), the import may still finish on the server:
  1. List the latest imports: `GET /imports?limit=5`, with a Bearer token, using curl.
  2. If yours is COMPLETED, record it: `podcast_publish.py record <plan> <importId>`.
  3. **Never upload the same plan twice.**
- **PUBLISHING IN FORCE since 27 Dec 2026** (owner's decision of 26 Dec): `CLAUDE.md` → "Publishing style", details in `docs/PUBLISHING_STRATEGY.md`, day by day in
  `publish/schedule/strategy-2027.json` (`pipeline/strategy_plan.py`, `strategy_apply.py apply|check`, `yt_cover.py`). Dates and hours in the notes below and elsewhere in this
  file are the old calendar, kept as history.
- **Old publishing calendar (20 – 26 Dec 2026, replaced):** 4 reels a day, planned with `pipeline/hub_schedule.py`
  (`plan --from … --to …`, then `apply <plan>` and `check <plan>`; plans and their state files are in
  `publish/schedule/`). Times are UTC:
  - 08:00 Quran and 20:00 Quran: Facebook Reel + Instagram Reel (with their Stories) + TikTok. **Never YouTube**
    (the recitation's copyright).
  - 12:00 a hadith reel (`status-ready` only) and 16:00 a podcast reel « - v2 »: the same platforms **plus a YouTube
    Short**. When the podcast reels run out, a hadith reel takes the 16:00 slot.
  - The owner accepted the risks: podcast reels (Thmanyah's audio) go public and to YouTube, and hadith reels are
    published before the owner reviews them; they stop any that gets a restriction.
  - TikTok keeps its current behaviour (« Only me » videos, some failing with 403) until the owner's TikTok app is
    audited: do not try to fix it.
  - First plan: 21 Dec 2026 → 31 Jan 2027 (`publish/schedule/plan-2026-12-21_2027-01-31.json`).
  - Prophet stories come in **two versions** (owner, 2026-12-22): the Quran version (ad-Dussary's recitation, verse
    text word by word) for Facebook, Instagram and TikTok, and a **narration-only version for YouTube**
    (`story_movie.py prepare|render|long|publish|schedule … --yt`: no recitation and no verse text, the same film on a
    time map). Reason: Content ID blocks every ad-Dussary (and Husary) passage longer than about 20 s in a Short.
  - Prophet stories (owner, 2026-12-22): `hub_schedule.py insert <plan> publish/ledger_stories.json --ids … --from …`
    puts one part a day in the 12:00 slot. The hadith reel that held the slot is moved (not cancelled) to the first
    free 12:00 slot after the plan. Stories hold Quran recitation, so they **never go to YouTube**. Musa and al-Khidr:
    the 2D version was postponed on 2026-12-23 (`hub_schedule.py postpone`) and stays on the hub as drafts: do not
    schedule it. **The 3D version (« - v2 ») is in the calendar since 2026-12-24 at the owner's request:** Parts 1–6 on
    25–30 Dec and the uncut film on 31 Dec, 12:00 UTC, Facebook, Instagram and TikTok; seven hadith reels moved to
    1–7 Feb 2027. Its YouTube version (narration only): Shorts on 25–30 Dec 12:00, the uncut film on 30 Dec 20:00 UTC
    (`publish/schedule/youtube_musa_khidr.json`).
  - **Yunus (3D cinematic style, 2026-12-24):** 14 films on the hub (6 parts and the uncut film, with recitation and for
    YouTube), **in the calendar at the owner's request (24 Dec)**: Parts 1–6 on 1–6 Jan 2027 and the uncut film on 7 Jan, 12:00 UTC, both
    versions; seven hadith reels moved to 8–14 Feb 2027 (`publish/schedule/youtube_yunus.json`).
  - **Nuh (3D cinematic style, 2026-12-24):** 16 films on the hub (7 parts and the uncut film, both versions), **in the calendar at the owner's
    request (24 Dec)**: Parts 1–7 on 8–14 Jan 2027 and the uncut film on 15 Jan, 12:00 UTC; eight hadith reels moved to 15–22 Feb 2027
    (`publish/schedule/youtube_nuh.json`).
  - **Ibrahim (3D cinematic style, 2026-12-25):** 16 films on the hub (7 parts and the uncut film, both versions), **in the calendar at the
    owner's request (25 Dec)**: Parts 1–7 on 16–22 Jan 2027 and the uncut film on 23 Jan, 12:00 UTC; eight hadith reels moved to 23 Feb –
    2 Mar 2027 (`publish/schedule/youtube_ibrahim.json`). State, how to go on: `docs/stories3d/PROGRESS.md` (last lines first).
  - **True stories (owner, 2026-12-24): a slot of their own, 18:00 UTC, one story a day** from 26 Dec 2026, planned with
    `pipeline/tales_schedule.py plan --ids … --from …` (then `check <plan>`): the desktop film on YouTube as a normal video
    (`YT_VIDEO`), the reel on Facebook, Instagram, TikTok and YouTube Shorts. Twelve stories until 6 Jan 2027
    (`plan-2026-12-26_2027-01-06_stories.json`), e04 on 7 Jan (`plan-2027-01-07_2027-01-07_stories.json`). The other 23 follow from 25 Jan to 17 Feb 2027
    (`plan-2027-01-25_2027-02-06_stories.json`, `plan-2027-02-08_2027-02-17_stories.json`; 7 Feb belongs to b09), decided by the owner on 25 Dec; the open questions stay in
    `docs/podcast_reels/STORIES_REVIEW.md` (the script refuses its stories unless `--decided` names them). A reel longer than 180 s is
    not a Short and is left off YouTube.
  - **Horror stories and more true stories as desktop films (owner, 2026-12-24):** 16:9 only, for YouTube, ids `j01`–`j17`, one film per story of six recordings.
    State, steps, titles: `docs/podcast_reels/HORROR_PRODUCTION.md`; direction: `HORROR_STORYBOARD.md`. All 17 are drafts since 25 Dec 2026;
    j03, j07, j08, j11 and j15 are on YouTube's calendar 8–12 Jan 2027 at 18:00 UTC
    (`plan-2027-01-08_2027-01-12_stories.json`), j13, j17, j10 and j12 on 13–16 Jan, j14, j06, j01, j02, j04, j09, j05 and j16 on 17–24 Jan (one plan file per group). The owner chose to publish them before the review;
    the open questions are in `HORROR_REVIEW.md`.
  - **Story films in 3D (owner, 2026-12-26):** `k01`–`k08`, 16:9, YouTube only, 18–25 Feb 2027 at 18:00 UTC (dates confirmed by the owner on 26 Dec), planned with
    `pipeline/film3d/calendar_plan.py --ids k01,…,k08 --from 2027-02-18` (`plan-2027-02-18_2027-02-25_films3d.json`). State: `docs/story_films/STATUS.md`. The 18:00 slot is free again from 26 Feb.
- **Problems:**
  - 401: the token is wrong. Stop and tell the owner.
  - 403: not allowed. Report what was refused.
  - A name ending « (2) »: a duplicate. Tell the owner and never delete anything.

---

## 10. Autonomous operation and usage limits

- **Usage:** the owner is on **Claude Max**. Claude Code sessions count toward the plan's **5-hour** and **weekly**
  limits.
  - "Extra usage" is disabled for the organization, so work just stops at a limit; no money is charged.
  - The promotional **Claude Duet credit** ($500 a week until 2027-01-08) covers work done **inside Claude Duet**. It
    does **not** cover Claude Code sessions, not even ones Duet starts.
- **Check usage at the start of every turn** and before token-heavy work: read the latest `rate_limit_event` (in
  Claude Code cloud: `list_events(kinds=["rate_limit_event"])`). The fields are
  `unifiedWindows.five_hour.utilization`, `seven_day.utilization` and `resetsAt`.
- **At 95% or more:**
  - stop token work;
  - leave renders running;
  - schedule the resume at the reset + 1 minute (`send_later`);
  - end the turn.
- **Under 95%:** continue.
- Always keep one pending resume until the work is done, then cancel it and report.
- **Lesson learned (Claude Code cloud):**
  - Background processes started with `nohup` **die when the turn ends** and the worker restarts.
  - While a long queue runs, **stay in the turn**: sleep for about 9 minutes, then check and publish, and repeat.
  - After any restart, check `pgrep` and restart the queue and the transcription. Remove leftover
    `video.silent.tmp.mp4`.
  - Foreground commands time out at 10 min, so keep each check-in command under about 9 minutes.

---

## 11. Starting something new

### 11.1 Another podcast
1. Ask the owner for the episode's audio (Google Drive link) and its title. Remind them once about rights if it will
   be public.
2. Create `podcast/<project>/source.json` (copy the shape of `fanjan_277`), then download the audio to
   `media/podcast/` and record its sha256.
3. Run pass 1, then pick the clips (sub-agents, one per hour of audio), then snap the cuts, check the edges, and
   write `CLIPS.md` and the MP3 previews. **Ask the owner which clips** (or all of them).
4. Run pass 2, then the storyboards (sub-agents per style, following `STORYBOARD.md`), then the gate, then the
   two-lane queue, then sheet checks, publishing, captions (a new `captions.json`) and commits.
5. Watch the cost: the first project used most of a weekly limit (shared with the other series). Plan about **one
   long episode a week**.

### 11.2 Stories of the prophets (عليهم السلام)
- **Cinematic craft and the steps of a new story:** `docs/CINEMATIC_STORY_SKILLS.md` (camera, focus, light, acting with
  a light figure, transitions, checklist), with the four style samples in `docs/cinematic/four_styles.jpg`.
- **Rules:**
  - prophets are **never drawn as people**: only labelled blue light drops;
  - the Prophet Muhammad ﷺ is **never shown at all**;
  - every event comes from the Quran or the approved tafsir (Al-Muyassar, As-Sa'di), with nothing invented;
  - verse text only from the API.
- **Option A (ready):** use Series A's pipeline. The story's verses are recited by ad-Dussary, with glosses and
  Staging v4. Al-Kahf (Musa and al-Khidr, the cave, Dhul-Qarnayn) and Yusuf are already done this way.
- **Option B:** the owner provides a recording of a scholar telling the stories, treated like a podcast. Every fact
  is checked against tafsir, and prophets are drops only.
- **Avoid AI narration of prophet stories** unless every sentence comes from a verified source text. The AI voice
  never reads the Quran.

---

## 12. Known issues and lessons
- **Whisper:**
  - word times are off by up to about 0.5 s, and segments touch;
  - spellings differ between pass 1 and pass 2 (مسؤولية / مسئولية), so labels must use the pass-2 spelling.
  - The `PyAV` decoder in faster-whisper breaks on PyAV 16 (`metadata_errors`). The scripts decode with ffmpeg to a
    numpy array instead.
- **Huggingface:** anonymous downloads warn about a quota. The models are cached in `~/.cache/huggingface` per
  machine.
- **Seeking in long MP3s with ffmpeg is slow** (about 6 s per seek). `podcast_clips.py` caches a 10 ms loudness
  envelope (`rms10ms.npy`).
- **Creative Hub:**
  - Python needs a `User-Agent` header;
  - file names must be unique per folder;
  - a cut-off upload can still complete on the server (§9).
- **Builds are rebuilt automatically when the engine changes.** Finish engine fixes **before** big batches, or every
  video renders twice.
- **The night style:** keep the moon low-left (y ≈ 720) so it is never behind the captions. The silhouettes need
  the rim layer to be readable.
- **The painterly style:** its light captions need the dark band behind them.
- **Two sessions share `production`.**
  - Merge `origin/production` before every push.
  - Tell the other session before touching its files: it once branded the parable reels in the renderer at the same
    moment this session added `brand_reel.py`, and the reels came out branded twice until `reel_build.py` learned to
    skip one.

---

## 13. File map (podcast project and shared tools)
```
CLAUDE.md                          absolute rules (all series) + autonomy + scopes
docs/HANDOFF.md                    this file
docs/podcast_reels/                README (rules, resume, log) · STORYBOARD.md · ANIMATION_STYLES.md
podcast/fanjan_277/                source.json · clips.json · CLIPS.md · storyboard/*.json · captions.json · PROGRESS.md
pipeline/podcast_*.py              transcribe · clips · verify · build · publish · publish_current · copy · progress · lab
scripts/podcast_queue.sh           background build queue (SHARD/NSHARD lanes)
scripts/podcast_checkin.sh         publish current builds + commit + push
renderer/podcast.html, js/podcast*.js, js/puppet.js   the cartoon engine
renderer/render.mjs                headless renderer (video | sheet | stills) — --page <file> --data <render_data.json>
renderer/pdf.mjs                   HTML → PDF (review sheets)
renderer/brand/ · brand_card.html  logo files · animated brand end card
pipeline/brand_reel.py             brand any non-parable reel · pipeline/podcast_brand.py: brand a podcast reel
tools/creative-hub/                build_creative_zip.py · creative-hub-agent.mjs
publish/ledger_podcast_reels.json  what is in Creative Hub (never delete entries)
media/ data/ out/                  NOT committed (audio, transcripts, videos)
```

## 14. Open items
- **Owner:**
  - the reels now go out on the daily calendar (§9) until 31 Jan 2027; plan February with `hub_schedule.py plan`
    (the podcast reels are all used by 27 Jan: the 16:00 slot then takes a hadith reel);
  - check the 5 hadith reels tagged `status-needs-review` (3055, 3441, 3031, 3753 voice words; 3518 source text),
    then remove them from `REVIEW` in `pipeline/wr_status.py` and re-run it with `--apply`;
  - rotate the ElevenLabs API key (it was pasted in a chat);
  - TikTok: the app audit is pending; until then TikTok posts stay « Only me » and some fail with a 403;
  - delete the old unbranded drafts if they are no longer wanted;
  - send a larger logo (1000 px or more, transparent background) to replace the 320 px one in `renderer/brand/`;
  - rotate the Creative Hub token and save the new one in the environment settings;
  - decide on making the repo private and purging `.env`;
  - decide on the 59 Quran videos in `DECISIONS_NEEDED.md`;
  - choose the next project (another podcast, or prophet stories by option A or B).
- **Next session:** check `git log origin/production` for what the parallel session pushed. Start no new
  « بدون رياء » episode unless the owner asks. Never put a Quran reel on YouTube.
