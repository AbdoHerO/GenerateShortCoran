# Rules (short form; the full rules are in CLAUDE.md and docs/HANDOFF.md of the repository)

## Never
- Type, generate or "fix" Quran or hadith text, translation or tafsir: copy them from the APIs only.
- Let an AI voice read the Quran.
- Depict Allah, the Prophet Muhammad ﷺ in any form, angels as people, or the unseen literally (Paradise, Hell,
  Judgement, jinn, Iblis). People are always faceless. No violence.
- Add an event the hadith or the tafsir does not tell. When unsure, draw less.
- Publish a Quran reel on YouTube (copyright).
- Approve, delete or re-import creatives on Creative Hub; upload drafts only (`--confirm`, never `--approve`).
- Print, log, write or commit secrets (`CREATIVE_HUB_TOKEN`, `ELEVENLABS_API_KEY`, `.env`). The repository is public.
- Start new « بدون رياء » episodes or Quran surahs beyond the scope without the owner's request.

## Always
- Pass the gate before building: `verify.py` (Quran), `verify_hadith.py` (hadith), `podcast_verify.py` (podcast).
- Look at the frames (sheet) and hear the voice back before uploading.
- Open every reel on its cover and export `cover.jpg`; keep something moving in every 2-second window.
- Upload a changed reel as a new version « - vN »; re-run `pipeline/wr_status.py --apply` after hadith uploads.
- Commit and push to `production` after every finished batch.
- Answer the owner in Arabic, with a clear table of what is done and what is left.

## Ask the owner only about
Rights, public posting, content scope, money, and the decisions listed in `docs/progress/DECISIONS_NEEDED.md`.
