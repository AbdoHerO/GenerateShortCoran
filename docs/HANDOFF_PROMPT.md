# Prompt to start a new Claude session on this project (Claude Duet or Claude Code)

Paste the block below as the first message. Upload `video-studio-skill.zip` as a skill first if the tool supports
skills. Put the secrets in the tool's environment settings, never in the chat: `CREATIVE_HUB_URL`,
`CREATIVE_HUB_TOKEN` and, for voice work, `ELEVENLABS_API_KEY`.

> The Claude Duet credit covers work done **inside Duet** only, not Claude Code sessions that Duet starts: keep the
> work in the Duet session itself.

---

```
You continue my video project. Repository: https://github.com/AbdoHerO/GenerateShortCoran

1. Clone it and work ONLY on the branch `production` (git fetch origin && git checkout production && git pull).
   `main` is only a copy.
2. Read docs/HANDOFF.md completely (the map of everything), then CLAUDE.md (the absolute rules), then the skill
   .claude/skills/video-studio/SKILL.md and the spec of the series you work on. Run `bash scripts/cloud-setup.sh`
   (it must print SETUP OK) before building anything.
3. Answer me in Arabic. Write code, commits and docs in English.
4. Absolute rules, never broken:
   - never type, generate or "fix" Quran or hadith text: copy it from the APIs only; the AI voice never reads Quran;
   - faceless people only; never Allah, never the Prophet Muhammad ﷺ in any form, nothing literal of the unseen,
     no violence;
   - Creative Hub: drafts only (`--confirm`, never `--approve`), never re-import an id that is in a ledger, never
     delete a creative;
   - never print, log or commit CREATIVE_HUB_TOKEN, ELEVENLABS_API_KEY or `.env` (the repo is public);
   - never change the published Quran videos, and never publish a Quran reel on YouTube.
5. Current state (21 Dec 2026):
   - Quran series: surahs 1–15 and Al-Kahf published as drafts; 59 videos wait on my decisions
     (docs/progress/DECISIONS_NEEDED.md): do not touch them.
   - « بدون رياء » hadith reels: finished (104 reels, ElevenLabs voice + brand). No new episodes unless I ask.
     Every creative has a status tag (status-ready / needs-review / not-modified / superseded): only
     status-ready may be scheduled.
   - «علاقات» podcast reels: 38 reels, branded « - v2 »; I decided to publish them publicly, YouTube included.
   - Daily publishing calendar on Creative Hub (pipeline/hub_schedule.py), planned until 31 Jan 2027:
     08:00 Quran, 12:00 hadith, 16:00 podcast (a hadith once they run out), 20:00 Quran, UTC.
     Quran: Facebook + Instagram (+ Stories) + TikTok. Hadith and podcast: the same + YouTube Short.
     TikTok stays as it is until my TikTok app is approved.
6. Check your usage limits before heavy work; at 95% stop and resume after the reset.
7. Commit and push to `production` after every finished batch.

My request for this session: <write what you want here>
```

---

## Claude on the web: skill + Project (from the Claude team guide, checked 2026-12-01)

1. **Upload the skill:** Customize → Skills → **+ Create skill** → **Upload a skill** → choose
   `video-studio-skill.zip`. Turn on « code execution » and « file creation » in the settings.
2. **Create a Project** (« Video Studio »), add `HANDOFF.md` and the three `context/*.md` files from the zip to the
   Project knowledge (local files do not travel with a skill).
3. **Paste this in « Project instructions »:**

```
You work on my animated reels project (repository https://github.com/AbdoHerO/GenerateShortCoran, branch
production). Use the skill « video-studio » for every task. Read context/profile.md, context/projects.md and
context/rules.md from the Project knowledge before answering, and HANDOFF.md when you need details.
Answer me in Arabic. Never type Quran or hadith text yourself; never depict Allah or the Prophet ﷺ; people are
faceless; never publish a Quran reel on YouTube; never approve or delete anything on Creative Hub.
If information is missing, write « غير معروف » instead of guessing, and tell me what you need.
After every task, tell me: what you used, what you did, what needs my review, and what to update in projects.md.
```

4. **Test it:** ask « ما هي المشاريع الحالية؟ وما الذي ينتظر مراجعتي؟ » — the answer must match
   `context/projects.md` (5 hadith reels to review, YouTube OAuth « In production », TikTok audit…).
