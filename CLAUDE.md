# Quran Video Studio: rules for every Claude session

Animated vertical Quran recitation videos (reciter Yasser ad-Dussary, QF id 97), surah by surah. Finished videos go
as DRAFTS to the owner's Creative Hub (platform « Coran »).
- **New session? Start with `docs/HANDOFF.md`**: the map of all three series, setup, publishing and current state.
  The skill `.claude/skills/video-studio/SKILL.md` gives the workflow.
- Full documentation: `docs/MASTER_DOCUMENTATION.md` (read it before working).
- Storyboards: `docs/STORYBOARD_GUIDE.md`.
- Progress: `docs/progress/STATUS.md`.
- Mission prompt: `CLOUD_AGENT_PROMPT.md`.

## Absolute rules (accuracy is critical; one mistake is unacceptable)
1. **Never type, generate or "fix" Quranic text.** All verse text, words, numbers, translation, tafsir and timings
   come from the API data. Storyboards reference words as `[verse, word]` only. Captions reference surah and verse
   numbers, never verse text.
2. `python pipeline/verify.py storyboard/<id>.json` must print **PASSED** before anything is built. Never weaken a
   check to make something pass.
3. **Audio:**
   - Run `pipeline/audit_surah.py` before planning a surah.
   - Never start or end a video at a JOINED boundary (the reciter joins the verses).
   - Never guess a word timing.
   - `prepare.py` aligns verse changes to the measured pauses.
   - Short-timing flags must be listed for the human reviewer.
4. **Glosses:**
   - They are verbatim tafsir excerpts (Al-Muyassar 16 / As-Sa'di 91), at most 64 characters.
   - They must keep their meaning when cut out: never drop a negation or condition, never present a
     disbeliever's claim as a statement, never take a side where the tafsirs differ.
   - Every surah gets an independent reviewer sub-agent pass (`pipeline/gloss_audit_dump.py`).
5. **Pictures:**
   - Allah is never depicted.
   - Prophets appear only as blue labelled light drops, angels only as gold drops.
   - Honoured or disputed-status people appear only as green labelled drops: al-Khidr, Yusha' bin Nun,
     Dhul-Qarnayn, Maryam.
   - People are always faceless.
   - No literal depiction of the unseen (Paradise, Hell, Judgement, jinn, Iblis).
   - No violence.
   - Never show a countable group where the Quran leaves the number to Allah.
   - No pyramids outside Egypt.
   - Gog and Magog are never drawn.
6. **Titles and covers:** 2–4 words of MSA, no diacritics, never repeating Quran wording. Watch modern meanings
   («الرحلة غربا», not «رحلة المغرب»).
7. **Every video opens on its cover frame** (series, title, surah and verses, reciter over a picture). The export
   includes `cover.jpg`.
8. **Every video must be motion graphics, animated, never static** (section 8 of the master documentation:
   motifs, continuous motion, designed transitions). Something must move in every 2-second window.
   - Storyboards carry `"motion": 3`, with `params.motifs` and `params.transition` (STORYBOARD_GUIDE.md →
     "Motion graphics v3").
   - `verify.py` enforces an action at least every 6 s; `renderer/tests/motion_check.mjs` checks the frames.
   - Motifs are symbols only: never for Allah, prophets or angels; nothing literal for the unseen. No `fire`, river
     or gold motif in a Paradise or Hell passage, and no scales at the Mizan.
   - **Staging v4 (owner decision 2026-11-21):** every this-world passage is a `stage` scene with a place, faceless
     people and gestures, like Al-Kahf. `ambient` is only for Allah's names and attributes, the unseen and battles
     (STORYBOARD_GUIDE.md → "Staging v4").
   - Every person, place, object, number and gesture on stage comes from the verse or the Al-Muyassar / As-Sa'di
     tafsir. Nothing is invented. When unsure, check official sources or draw less.
   - The Prophet Muhammad ﷺ is never shown, not even as a drop.
   - Every restaged surah gets an independent picture review.
   - Videos already published are re-published as new versions « - v2 »
     (`publish_hub.py plan <ch> --ids … --version 2`).
9. **Human review is mandatory.**
   - Upload to Creative Hub only as drafts (`--confirm`, **never `--approve`**), with the review sheet PDF.
   - Never re-import an id that is in `publish/ledger.json`: duplicates become « (2) ».
10. **Secrets:** never print, log, write or commit `CREATIVE_HUB_TOKEN` or `.env`. The token lives only in
    environment variables and is sent only to `https://creatives.abdocloud.com/api/agent/v1/…`.

## Autonomous operation and usage limits (owner decision 2026-11-22)
The owner wants the production to run without stopping and without their action:
- **Check the usage limit** at the start of every turn and before starting any token-consuming work (sub-agents,
  reviews, long writing). Read the newest `rate_limit_event` with `list_events(session_id=<this session>,
  kinds=["rate_limit_event"])`. Look at `unifiedWindows.five_hour.utilization` and `seven_day.utilization`, and
  `resetsAt` (epoch seconds).
- **At 95% or more in a window:**
  - Stop every token-consuming task (TaskStop the running sub-agents; their work is saved and they are resumed
    later with SendMessage).
  - Leave background renders and builds running: they use no tokens.
  - Schedule the resume with `send_later` at that window's reset + 1 minute (reset 05:00 → 05:01, UTC), then end
    the turn.
- **Under 95%:** continue the work.
- Always keep one pending resume `send_later` at the current five-hour window's reset + 1 minute, so the work
  restarts by itself even if the limit is hit in the middle of a task.
- After each resume, check again and repeat for the next reset. Continue until every surah in scope is done; never
  wait for the owner's approval to resume.

## Current scope (owner decision 2026-11-22): surahs 1–15 and Al-Kahf (18) only
- Finish all the work on surahs **1 to 15** and on **Al-Kahf (18)**, then **stop**.
  - The work includes: restage with Staging v4, independent picture reviews, fixes, builds, frame checks and
    publishing drafts.
  - Al-Kahf needs its v2 with all the renderer fixes (Name plates, desert, prayer and plate rules, quiet words, light
    mood).
- **Do not start surah 16 or any later surah:** the owner will do 16 to 114 later.
- **Videos waiting on owner decisions (owner decision 2026-11-22):** the 59 videos blocked by DECISIONS_NEEDED are
  deferred to the next phase, together with surahs 16–114. Do not work on them now. This phase is: render the rest
  and upload everything that needs uploading.
- When surahs 1–15 and 18 are all published with their final pictures (except the videos blocked by the owner's
  pending decisions in DECISIONS_NEEDED), do these steps:
  - commit and push;
  - cancel the pending resume `send_later`, and do not schedule a new one;
  - report the final state to the owner.

## Side project: podcast reels (owner request 2026-12-18)
- The project cuts Fanjan 277 («كيف تنجح العلاقات مع ياسر الحزيمي») into faceless cartoon shorts that keep the
  original voice. It is separate from the Quran scope above.
- **Read `docs/podcast_reels/README.md` first.** It holds the rules, the files, how to resume and the current state.
- Its output was for private use only (2026-12-18). **Owner decision 2026-12-20:** the « - v2 » reels are now
  published (Facebook, Instagram, TikTok and YouTube) by the calendar (section "Publishing style"); the owner accepted the risk on Thmanyah's audio.
- Never commit its audio, video or transcript (`media/` and `data/` are git-ignored), nor the Drive link.
- **Owner decisions (2026-12-18, second round):**
  - each clip gets the style that fits it;
  - women appear in an abaya and hijab, faceless;
  - the series title stays «علاقات»;
  - **build all 38 clips now**, with many objects, interactions, characters and scene changes so that no video is
    boring;
  - publish them as Creative Hub drafts.
- **Autonomous operation applies to this project too** (section "Autonomous operation and usage limits"):
  - check the 5-hour usage before token work;
  - at 95% or more, stop the token work, leave background renders running, and resume with `send_later` at the
    reset + 1 minute;
  - always keep one pending resume;
  - never wait for the owner.
  - Progress is in `podcast/fanjan_277/PROGRESS.md`.

## Cinematic styles and the three new podcasts (owner request 2026-12-23)
- **Remember the four cinematic styles** (skill `cinematic-reels`, craft in `docs/CINEMATIC_STORY_SKILLS.md`):
  1 `cinematic_25d`, 2 `shadow_play`, 3 `diorama_3d`, 4 `ink_watercolor`. New podcasts use **the first three**; each clip
  takes the one that fits it.
- **Three podcasts to do in full, like the previous ones** (clips, storyboards, builds, Creative Hub drafts, captions):
  - `badwaraq_qalb` (ids `q…`): Dr Ahmed Al-Arabi, Bidoon Waraq podcast; series «صفاء القلب»;
  - `glassroom_calm` (ids `h…`): Mo Gawdat, Glassroom podcast; series «حياة هادئة»;
  - `badwaraq_compass` (ids `b…`): Dr Nayef bin Nahar, Bidoon Waraq 159; series «تربية النفس».
- State, plan and how to resume: `docs/podcast_reels/CINEMATIC_PRODUCTION.md`.
- When a usage window is nearly used up (95 %), stop the token work and schedule the next resume at its reset + 1 minute
  (5-hour window, or the weekly one if that is the limit reached). Keep one pending resume until all three are done.

- **Second batch (owner request 2026-12-23): five more podcasts, same treatment:** `fahem_54` (`g…`), `badwaraq_quwwa` (`n…`),
  `fanjan_design` (`l…`), `fanjan_hadara` (`a…`), `harami_qadar` (`d…`). For this batch the owner wants to be **told at 99 %**
  of a usage window, so that they can use a free reset; then stop the token work and keep one pending resume.

## True stories told by sheikhs: reel + desktop film (owner request 2026-12-24)
- Nine recordings (« قصص حقيقية ») → **every** real story becomes a 9:16 reel **and** a 16:9 desktop film for YouTube's Videos tab, in the
  three cinematic styles, with the original voice, the brand and Creative Hub drafts. Projects `stories_*`, ids `e m r t s` + number.
- Read `docs/podcast_reels/STORIES_PRODUCTION.md` (state, steps, how to resume) and `STORIES_STORYBOARD.md` (writers).
- **Finished on 24 Dec 2026:** 36 stories, 72 films, all scheduled at 18:00 UTC, one story a day: 13 from 26 Dec 2026 to 7 Jan 2027, the other 23 from 25 Jan to 17 Feb 2027
  (owner, 25 Dec). The open questions stay in `docs/podcast_reels/STORIES_REVIEW.md`. New recordings of this kind: the same steps.
- The owner wants perfect quality and creativity, no stopping, and the tokens used before the weekly reset (Saturday 26 Dec 2026, 17:00 UTC).

## Horror stories told by a narrator: desktop films (owner request 2026-12-24)
- Six recordings → one **16:9 film each for YouTube**, no reels, original voice, animated scenes, quiet synthesised sound effects (no music), Creative Hub drafts.
  Ids `j01`–`j17` (one film per story told). Read `docs/podcast_reels/HORROR_PRODUCTION.md` (state, steps) and `HORROR_STORYBOARD.md` (direction: jinn and the unseen are never drawn).
- **Finished on 25 Dec 2026:** 17 films on the Creative Hub, all scheduled on YouTube, one a day (8–24 Jan 2027, 18:00 UTC). The owner asked to publish them without waiting for the review (« publish direct, I will see it later »); the open questions stay in `docs/podcast_reels/HORROR_REVIEW.md`.
- Usage rule for this job: stop the token work at **90 %** of the five-hour window and resume at the reset + 1 minute. The owner's API credit is used
  first (text requests only), then the subscription; the key is never written anywhere in the repo.

## Side project: « بدون رياء » hadith reels (owner requests 2026-12-18)
- A separate series, published as Creative Hub **drafts** on the platform **`without_riyaa`**. Its ledger is
  `publish/ledger_without_riyaa.json`.
- Read `docs/without_riyaa/SPEC.md` (rules, owner decisions) and `docs/without_riyaa/INVESTIGATION.md`.
- **Content:**
  - only HadeethEnc hadiths graded exactly «صحيح», with the text confirmed word for word in a second source
    (`pipeline/verify_hadith.py` must PASS);
  - every on-screen religious string is a verbatim slice of the API data;
  - the hook and title are the HadeethEnc title.
- **Format the owner wants:** real STORIES like a cartoon movie: several shots, characters who interact, dialogue
  captions taken verbatim from the hadith, and the full hadith and source at the end (`renderer/parable.html`,
  `renderer/js/parables/h<id>.js`, `pipeline/parable_scenes/h<id>.json`, `pipeline/reel_build.py <id> P`).
- **Every reel** opens on its cover (a thumbnail that shows the subject: title over the scene), and the upload
  includes `cover.jpg`.
- **Branding (owner, 2026-12-20):** every reel carries the logo and **@without_riya2**, and ends on the brand end
  card (logo, HadeethEnc title, Instagram, handle).
  - Parable reels (format P) are branded by the renderer itself (`parable_core.js`, render_data `brand`).
  - `pipeline/brand_reel.py` is only for other reel kinds. `reel_build.py` skips it when the renderer already
    branded the reel.
- **Voice-over** (`pipeline/vo.py`):
  - an AI Arabic voice may read the narration and the hadith text, but **never the Quran**;
  - every voiced piece must be heard back at the match threshold by speech recognition, and anything flagged is
    listed for the owner.
- **Pictures:**
  - faceless adult men only: no women, no children;
  - never the Prophet ﷺ;
  - nothing for Allah;
  - nothing literal of the unseen;
  - no violence;
  - the staging adds no event that the hadith does not tell.
- **No more new episodes (owner decision 2026-12-20, supersedes the 2026-12-18 "maximise new episodes" rule):**
  finish the episodes already in progress (the last six: 3342, 3588, 3599, 3518, 3718, 3135) and everything already
  built, plus the re-voice (ElevenLabs) + branding of the older reels uploaded as « - v2 »; after that, start no new
  hadith episode. Never change the Quran videos.
- **Publishing-status badges (owner request 2026-12-20):** every without_riyaa creative carries one tag
  (`status-ready`, `status-needs-review`, `status-not-modified`, `status-superseded`) for the scheduling agent.
  Re-run `pipeline/wr_status.py --apply` after every upload (docs/without_riyaa/SPEC.md → "Publishing-status badges").
- **Publishing:** section "Publishing style" below (it replaces the calendar of 2026-12-20).
- **Autonomous operation** (owner, 2026-12-18): renders, voices and builds run in background queues and may finish
  later.
  - Check the 5-hour usage at every turn.
  - At ≥95%: stop the token work, leave background jobs running, and `send_later` or `update_trigger` the resume at
    reset + 1 min.
  - Always keep one pending resume.
  - Never wait for the owner.
  - State and queues: scratchpad `WR_PENDING.md`.

## Publishing style (owner decision 2026-12-26, in force from 27 Dec 2026)
Every session that makes or schedules videos follows this. Details, stock and sources: `docs/PUBLISHING_STRATEGY.md`. Times are UTC, which is Morocco's time.
- **One place for everything:** one Facebook page, one Instagram, one TikTok, one YouTube channel. Never propose a second channel or page. The owner will make the
  programming courses on the channel private.
- **Every type has its fixed place** (hours for Facebook and Instagram; everything except the Quran also as a YouTube Short):
  - 08:00 and 21:00 Quran, surah by surah, Al-Kahf on Fridays. **Never on YouTube.**
  - 13:00 hadith (Tue, Thu, Fri, Sun) or podcast, old and new style in turn (Mon, Wed, Sat).
  - **18:00 the best and newest:** cinematic podcast; true story on Fri and Sun; a prophet story every night while it runs.
  - Long films, YouTube only: Fri and Sun 17:00 (the film of the day's true story, or an old tale), Tue 19:30 (horror and crime).
- **Ramadan** (about 8 Feb – 9 Mar 2027): 10:00 Quran, 16:00 « تذوق العبادات », 19:30 true story (Fri, Sun), 21:30 prophet story, 23:00 Quran. No horror or crime.
- **A new type or a new series** takes a turn in the 18:00 slot if it is the newest style, else in the 13:00 slot; its long films take a free long-film day. Four reels a
  day at most (five on the Fridays and Sundays of Ramadan). Keep the best first: a strong episode opens each series.
- **Every YouTube post carries its cover:** `POST /creatives/:id/posts` with `thumbnailFileId`, or `pipeline/yt_cover.py` after planning. The `/plan` route cannot send it.
- **TikTok (owner, 26 Dec): all uploads of a day go up together in the evening, 21:00, 21:05, 21:10, 21:15 UTC**, whatever the hour on the other platforms, in Ramadan too. The app
  may only post « Only me » and only while the account is private: the owner makes it private from 20:55 to about 22:00, then public again, and opens the new videos by
  hand. Late or failed videos: from 21:20, never at another hour. At most about 15 posts in 24 hours. `strategy_apply.py` sets these hours itself.
- **The plan file** is `publish/schedule/strategy-2027.json`. Change the calendar only through it: `pipeline/strategy_plan.py` builds it, `strategy_apply.py apply` puts it on the
  Hub, `strategy_apply.py check` compares. The older `plan-*.json` files are history: their `check` no longer agrees.
- **Make new videos when four weeks of a type are left** (table in the strategy document). First need: Yusuf, Sulayman and Ayyub
  (owner, 27 Dec) for the nights of 16 Feb – 9 Mar, ready by 5 Feb 2027: `docs/stories3d/PLAN_RAMADAN.md`.
- **Every two weeks** compare the views per type: a type under half of the average loses a weekly slot, one over 1.5 times gains one. Tell the owner before changing it.

## Working conventions
- **Start of a session:** `bash scripts/cloud-setup.sh` must print `SETUP OK`. Then work on the branch
  `production`: `git fetch origin && git checkout production && git pull` (create it from `main` the first time).
- **Python:**
  - Linux / cloud: `.venv/bin/python -I -X utf8 pipeline/<script>.py`
  - Windows: `.venv/Scripts/python -I -X utf8 …`
- **One video at a time:** `pipeline/produce.py new|build|status`.
- **Look at frames before publishing:** `node renderer/render.mjs sheet …`.
- **Commit and push** (`git push origin HEAD:production`) after every published batch:
  `plans/`, `storyboard/`, `publish/ledger.json`, `docs/progress/STATUS.md` (from `pipeline/progress.py`) and code.
  Never commit media, `data/*` (except `data/catalog.json`), `out/` or `.env`.
- Cloud VMs can be reclaimed: build → check → publish → commit in small units. Never end a session with built but
  unpublished videos.
