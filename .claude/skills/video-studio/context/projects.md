# Projects (state on 2026-12-22)

Repository: https://github.com/AbdoHerO/GenerateShortCoran — work on the branch `production` only.

## 1. Quran recitation reels (platform « Coran »)
- **Goal:** animated 9:16 recitation reels, reciter Yasser ad-Dussary, surah by surah.
- **State:** surahs 1–15 and Al-Kahf (18) published as drafts on Creative Hub. 59 videos wait on the owner's
  decisions (`docs/progress/DECISIONS_NEEDED.md`): do not touch them.
- **Next:** surahs 16–114 later, only when the owner asks.

## 2. « بدون رياء » hadith story reels (platform `without_riyaa`)
- **Goal:** cartoon stories of authentic hadiths (graded «صحيح», confirmed in a second source), with an AI Arabic
  voice for the narration and the hadith (never the Quran), the logo and @without_riya2.
- **State:** finished — 104 reels, all with the ElevenLabs voice and the brand. **No new episodes** unless the owner
  asks (decision 2026-12-20).
- **Status tags on every creative:** `status-ready` (may be scheduled), `status-needs-review` (5 reels: 3055, 3441,
  3031, 3753 voice words; 3518 source text), `status-not-modified` (h5382_B), `status-superseded` (old versions).

## 3. «علاقات» podcast reels (platform `podcast_reels`)
- **Goal:** 38 faceless cartoon shorts cut from Fanjan podcast 277 (Thmanyah) with the guest's original voice.
- **State:** finished — 38 branded « - v2 » reels with captions. The owner decided to publish them publicly, YouTube
  included (2026-12-20), and stops any reel that gets a restriction.

## 4. Publishing calendar (Creative Hub)
- **4 reels a day (UTC):** 08:00 Quran · 12:00 hadith · 16:00 podcast (a hadith once they run out) · 20:00 Quran.
- **Planned:** 21 Dec 2026 → 31 Jan 2027 (84 Quran, 46 hadith, 38 podcast; podcast reels end on 27 Jan).
- **Next:** plan February with `pipeline/hub_schedule.py plan --from 2027-02-01 --to 2027-02-28` when the owner asks.

## Open items for the owner
- Check the 5 `status-needs-review` hadith reels.
- Set the Google Cloud OAuth app to « In production » (in « Testing » the YouTube connection ends every 7 days).
- TikTok: posts fail with a 403 until TikTok audits the app; leave it as it is.
- Rotate the ElevenLabs key and the Creative Hub token (both were pasted in chats).
- Decide on the 59 Quran videos in `DECISIONS_NEEDED.md`; choose the next project.
