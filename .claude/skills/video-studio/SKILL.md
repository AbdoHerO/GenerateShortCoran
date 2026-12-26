---
name: video-studio
description: Produce and publish the owner's animated vertical Islamic and educational videos from the GenerateShortCoran repo. It covers three series - Quran recitation videos («Coran»), authentic-hadith story reels («بدون رياء»), and faceless-cartoon podcast reels («علاقات»), the last cut from a podcast with the guest's original voice. Use it for any work on these videos, on a new podcast or on prophet stories: setup, storyboards, rendering, review, Creative Hub drafts, captions, git and progress tracking.
---

# Video Studio (GenerateShortCoran)

The owner makes animated 9:16 reels. They review **drafts** in their Creative Hub and approve them themselves.
Accuracy and adab come first: one mistake in Quran or hadith text is unacceptable. Talk to the owner in
**Arabic**; write code, commits and docs in English.

## Start of every session
1. Get the repo: `git clone https://github.com/AbdoHerO/GenerateShortCoran`, then
   `git fetch origin && git checkout production && git pull`. `production` is the source of truth; `main` is stale.
2. `bash scripts/cloud-setup.sh` must print `SETUP OK`.
   - Podcast work also needs `.venv/bin/pip install faster-whisper numpy`.
   - Render with `CHROME_PATH=/opt/pw-browsers/chromium`, or your machine's Chromium.
3. Read `docs/HANDOFF.md` (the full map), then `CLAUDE.md` (the absolute rules), then the spec of the series you
   work on:
   - **Quran:** `docs/MASTER_DOCUMENTATION.md`, `docs/STORYBOARD_GUIDE.md`, `docs/progress/STATUS.md`.
   - **« بدون رياء »:** `docs/without_riyaa/SPEC.md`, `docs/without_riyaa/INVESTIGATION.md`.
   - **«علاقات» podcast:** `docs/podcast_reels/README.md`, `docs/podcast_reels/STORYBOARD.md`,
     `docs/podcast_reels/ANIMATION_STYLES.md`, `podcast/fanjan_277/PROGRESS.md`.
4. **No repository (Claude on the web or in a chat)?** Read the three files next to this skill first:
   `context/profile.md` (the owner), `context/projects.md` (state of every series) and `context/rules.md` (the rules
   in short). `HANDOFF.md` in the same zip is the full map.
5. Check the usage limit before token-heavy work. At 95% or more of the 5-hour window, stop the token work, schedule
   a resume at the reset + 1 minute, and end the turn.

## Absolute rules (never break them)
- **Text:** never type, generate or "fix" Quran text, translation, tafsir or hadith; copy them from the APIs only.
  The AI voice never reads the Quran.
- **People:** faceless always: no eyes, mouth, nose or eyebrows. Generic figures, never a real person's likeness.
- **Never depict:**
  - Allah;
  - the Prophet Muhammad ﷺ, in any form;
  - angels as people;
  - the unseen: Paradise, Hell, Judgement, jinn, Iblis.
- **Prophets and honoured people:**
  - prophets only as blue labelled light drops;
  - angels only as gold drops;
  - al-Khidr, Yusha', Dhul-Qarnayn and Maryam only as green drops.
- **Content:** no violence, no blood, no mocking. Never cut a sentence so its meaning changes.
- **Per series:**
  - « بدون رياء »: adult men only, hadiths graded «صحيح» only.
  - «علاقات»: women in an abaya and hijab, and no man-woman physical contact.
- **Titles:** 2–4 words of MSA, no diacritics, never Quran wording.
- **Branding (owner, 2026-12-20):** every « بدون رياء » and «علاقات» reel carries:
  - the round logo and **@without_riya2** (https://www.instagram.com/without_riya2/) on every frame;
  - a brand end card: logo, the reel's or the hadith's title, «تابعنا على إنستغرام», the Instagram glyph and the
    handle.

  It is done by `parable_core.js` (parable reels), `pipeline/podcast_brand.py` (podcast reels) and
  `pipeline/brand_reel.py` (other reels). The logo is in `renderer/brand/`. **Never change the Quran videos.**
- **Every video:**
  - opens on its cover frame (the thumbnail that tells the subject) and exports `cover.jpg`;
  - moves in every 2-second window.
- **Gates:** a gate must print PASSED before any build:
  - `pipeline/verify.py` (Quran);
  - `pipeline/verify_hadith.py` (hadith);
  - `pipeline/podcast_verify.py` (podcast).
  Never weaken a check: fix the storyboard.
- **Creative Hub:**
  - drafts only: `--confirm`, **never `--approve`**, always with the review sheet PDF;
  - never re-import an id that is in a ledger;
  - a changed video goes up as a new creative « - vN » (v2, v3…) next to the old draft;
  - never delete a creative yourself: deleting old drafts is the owner's call.
- **Secrets:**
  - `CREATIVE_HUB_TOKEN` lives only in an environment variable and is sent only to
    `https://creatives.abdocloud.com/api/agent/v1`;
  - never print, log, write or commit it;
  - never read it from the `.env` committed on `main`.
  - The ElevenLabs key (`ELEVENLABS_API_KEY`) follows the same rules: environment only, never in the repo.
- **The repo is public:**
  - never commit `media/`, `data/` (except `data/catalog.json`), `out/`, audio, video, transcripts, `.env` or Drive
    links;
  - commit plans, storyboards, ledgers, progress files and code, then push your branch and
    `git push origin HEAD:production`. Merge `origin/production` first; other sessions push too.

## Workflows (commands; details are in the docs)
**Quran series** (platform « Coran », ledger `publish/ledger.json`):

```
audit_surah.py <n>
produce.py new <ch> <from> <to> --reciter 97
verify.py storyboard/<id>.json
produce.py build <id>
node renderer/render.mjs sheet …
publish_hub.py plan <ch>
publish_hub.py upload <plan>
```

Scope: surahs 1–15 and 18 only, and 59 videos wait on owner decisions in `docs/progress/DECISIONS_NEEDED.md`.
Never change the published Quran videos (no branding there).

**« بدون رياء »** (platform `without_riyaa`, ledger `publish/ledger_without_riyaa.json`):

```
hadith_fetch.py <id>
verify_hadith.py
parable_prepare.py      # scene: pipeline/parable_scenes/h<id>.json + renderer/js/parables/h<id>.js
vo.py <id> --labels …   # ElevenLabs (ELEVENLABS_API_KEY; the owner's pool of 5 voices, never the Hijazi no. 6);
                        # hadith and narration only, never the Quran; every sentence checked by Whisper
vo_retime.py <id>
reel_build.py <id> P
publish_reels.py plan …
publish_reels.py upload …
```

- **No new episodes (owner decision 2026-12-20).** The series is finished: 104 reels on Creative Hub, every one
  re-made with the ElevenLabs voice and the brand (the three painted prototypes 3127, 4704, 5516 got their voice as
  « - v3 »). Start no new hadith episode unless the owner asks.
- **Publishing-status badges:** every without_riyaa creative carries ONE tag, set by `pipeline/wr_status.py --apply`
  (re-run it after every upload); `publish/without_riyaa_status.json` holds the same data:
  - `status-ready`: latest version, voice and brand checked: **the only ones that may be scheduled**;
  - `status-needs-review`: an open question for the owner (`REVIEW` in `wr_status.py`: 3055, 3441, 3031, 3753
    voice words; 3518 source text): do not schedule until the owner clears it;
  - `status-not-modified` (h5382_B, an old symbol card) and `status-superseded` (older versions): never publish.
- Before touching `parable_core.js`, `parable_prepare.py`, `reel_build.py`, `vo.py` or `publish_reels.py`, check
  `git log origin/production` for a session still working on them.

**Cinematic look, or a new prophet story:** read `docs/CINEMATIC_STORY_SKILLS.md` first (the craft with working code,
what must change for a prophet story, the steps and the review checklist).

**Podcast reels** («علاقات» = `fanjan_277`, «تذوق العبادات» = `fahem_36`; platform `podcast_reels`, ledger
`publish/ledger_podcast_reels.json`). A new episode gets its own `podcast/<project>/source.json` (copy `fahem_36`:
`clip_prefix`, `series`, `credit`, `rules`); see `docs/podcast_reels/README.md` §0 for the caption rules (Quran
runs hidden automatically, hadith and misheard meaning-changing words hidden with `no_captions`).
1. Get the audio from the owner's Google Drive:
   `curl -L 'https://drive.usercontent.google.com/download?id=<ID>&export=download&confirm=t'`. YouTube and noTube
   fail from cloud machines.
2. `podcast_transcribe.py <p>` (pass 1), then pick the clips into `podcast/<p>/clips.json`:
   `podcast_clips.py <p> snap|md|previews`.
3. `podcast_transcribe.py <p> --clip all` (pass 2: caption words).
4. Storyboards go in `podcast/<p>/storyboard/<clip>.json`:
   - follow `STORYBOARD.md` and use only names from `renderer/js/podcast_catalog.json`;
   - at least 3 scenes, a beat at least every 3 s, at least 4 prop kinds;
   - real interactions, mood and camera changes, and the style fitted to the clip.
5. `podcast_verify.py <clip>` (gate).
6. Build in two lanes: `PREFIX=<clip prefix> SHARD=0 NSHARD=2 bash scripts/podcast_queue.sh` and the same with `SHARD=1`. Each video takes
   about 3.5 min. Look at `out/podcast/<clip>/sheet.png`.
7. `CREATIVE_HUB_URL=… CREATIVE_HUB_TOKEN=… bash scripts/podcast_checkin.sh` publishes the current builds, then
   commits and pushes.
8. Branding is automatic: `podcast_build.py` runs `podcast_brand.py`, which adds the top watermark, swaps the old
   outro for the brand end card and keeps `video_unbranded.mp4`. Existing builds: `podcast_brand.py --all`, then the
   check-in uploads them as « - v2 ».
9. Captions: write `podcast/<p>/captions.json` (with a `meta` block for a new episode), then run `podcast_copy.py --project <p>`, which writes them on every version. After a fix uploaded as « - vN », `podcast_reschedule.py <calendar plan>` moves the planned posts to it.
   - Arabic first, then the same in English;
   - emojis and a question;
   - the credit (guest, show, publisher) and `📲 تابعنا على إنستغرام: @without_riya2`;
   - hashtags;
   - at most 2,200 characters, with no Quran or hadith text.
10. State on 2026-12-20: all 38 «علاقات» reels are uploaded, plus their branded « - v2 », with captions on both.
11. **Rights (owner decision 2026-12-20):** the audio is Thmanyah's. The owner chose to publish the « - v2 » reels
    publicly, YouTube included, and stops any reel that gets a restriction. Do not re-open the question.

## Creative Hub API essentials
- **Base URL:** `https://creatives.abdocloud.com/api/agent/v1`.
- **Importing:** build a ZIP with `tools/creative-hub/build_creative_zip.py` (file names must be unique per folder),
  then run `node tools/creative-hub/creative-hub-agent.mjs import <zip> --confirm`.
- **Editing:**
  - `GET /creatives?q=…` and `GET /creatives/:id` read creatives;
  - `PATCH /creatives/:id` changes name, description, tags or keywords;
  - `POST /creatives/:id/texts {label, body}` adds or replaces a text with that label;
  - `DELETE /creatives/:id/texts/:id` removes one.
  - From Python, send a `User-Agent` header and retry on 429 or 5xx.
- **Publishing (admin token):** `POST /creatives/:id/plan {when, targets, checkOnly}` plans one creative to several
  accounts (always `checkOnly: true` first); `PATCH /posts/:id {scheduledFor}` moves a planned post;
  `GET /calendar?from=&to=` (100 days at most) and `GET /posts` read the plan. The guide is
  `https://creatives.abdocloud.com/agent/README.md` §8.
- **There is no download API:** keep the built media until the drafts are final.
- **If an upload is cut off:** list `GET /imports?limit=5`. If yours is COMPLETED, record it with
  `podcast_publish.py record <plan> <importId>`; never upload it again.

## Publishing calendar
**In force since 27 Dec 2026: `CLAUDE.md` → "Publishing style".** The table below is the old calendar (20–26 Dec 2026), kept for the tools it explains.

Four reels a day, planned on Creative Hub with `pipeline/hub_schedule.py` (`plan --from … --to …`, then `apply` and
`check`; plans and state files in `publish/schedule/`). Times are UTC, as the hub shows them:

| time | reel | platforms |
|---|---|---|
| 08:00 | Quran | Facebook Reel + Instagram Reel (+ their Stories) + TikTok — **never YouTube** (copyright) |
| 12:00 | hadith, `status-ready` only | the same + **YouTube Short** |
| 16:00 | podcast « - v2 » (a hadith once they run out) | the same + **YouTube Short** |
| 20:00 | Quran | as at 08:00 |

- Planned so far: 21 Dec 2026 → 31 Jan 2027 (84 Quran, 46 hadith, 38 podcast; the podcast reels end on 27 Jan).
  For February, run `plan` for the new month: it only takes reels never published nor planned.
- TikTok keeps its current behaviour (« Only me » videos; some fail with a 403) until the owner's TikTok app is
  audited: do not try to fix it.
- Instagram keeps 5 hashtags: the tool keeps the first five in the Instagram caption only.
- The owner publishes the hadith and podcast reels without approving each one first; they stop any they dislike.

## Long jobs in cloud sessions
- Background processes can die when a turn ends. Stay in the turn while queues run: sleep about 9 minutes, then
  check and publish, and repeat.
- After any restart, run `pgrep` and restart the jobs.
- Foreground commands time out at about 10 minutes.

## When unsure
Draw less, quote nothing, and ask the owner only for decisions that are really theirs: rights, public posting,
content scope. Everything else follows these rules and the docs.
