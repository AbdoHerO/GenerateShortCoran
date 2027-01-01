# Publishing strategy 2027 (owner decision 26 Dec 2026, in force from 27 Dec 2026)

Page for the owner (Arabic, private): « خطة النشر 2027 ». Day-by-day file: `publish/schedule/strategy-2027.json`, written by `pipeline/strategy_plan.py
<posts.json>` from the live stock. `pipeline/strategy_apply.py apply` moves the planned posts and creates the missing ones (re-runnable: it
changes only what differs from the live calendar, 50 changes a minute because the Hub allows about 60); `check` compares the live calendar with the file.

Owner's answers of 26 Dec: start on 27 Dec; one YouTube channel and one page for everything (the programming courses will be made private); TikTok uploads
grouped at 21:00–21:15 every evening, the account private only from 20:55 to about 22:00, and the owner opens each video by hand; the failed TikTok videos go out again over the next days.

## Facts found on 26 Dec 2026
- Times: UTC is Morocco's time since 20 Sep 2026 (Egypt +2, Gulf +3).
- YouTube Shorts, public views of 13 videos: hadith median about 1050 (4), 3D prophet stories about 1000 (2, one in 9 h), old-style podcasts 604 (6, from 249 to 1100),
  true story 254 after 3 h (1). Small sample: measure again two weeks after the start. The Hub gives no view numbers; Facebook and Instagram need the owner's screenshots.
- **Instagram, owner's screenshots of 27 Dec 23:31 (views, age in hours).** Prophet stories 1,388 (59 h), 1,321 (35 h), 220 (5.5 h) · true story 1,269 (29 h) · old podcast 1,367 (55 h), 402 (79 h),
  143 (31 h) · hadith 24 (83 h), 54 (10 h) · Quran 52–310, median 204 (7 older than a day), 168 (15 h), 65 (2.5 h). Hadith is weak here and good on YouTube. YouTube at the same minute: Musa part 1 1,200,
  part 2 1,000, part 3 939 after only 5.5 h. The owner saw fewer views on 27 Dec than on the 26th: mostly the age of the posts, and one story reel less a day (the calendar before 27 Dec had
  a prophet part at 12:00 **and** a true story at 18:00). To compare: the same screenshot on 28 Dec at 23:30 (part 3 will be 29 h old, like the true story here).
- Audiences: YouTube 53 subscribers (the channel also holds French programming courses), Facebook page 2 followers, TikTok 3,231 followers.
- **TikTok:** the app is not audited: every post is « Only me » and the account must be private at that moment, else 403 (50 posts failed 12–26 Dec for this reason). About 15 posts
  per account in 24 h. To make such a video public the owner opens the account and changes each video by hand. TikTok's guidelines refuse apps that only upload to one's own
  accounts, so the audit will probably fail. An alternative kept in reserve: `TIKTOK_DRAFT` (the owner finishes the post in the app; at most 5 waiting in 24 h).
  The 40 videos still failed on 26 Dec are retried nine each evening after 21:15 (`pipeline/tiktok_retry.mjs 9`), so that the day's own four posts keep their places under the cap.
  **The cap is 15 app posts in any 24 hours** (29 Dec: the 16th was refused at 21:27), counted from the hour of each post: so the retries start at 21:30, 8 an evening, on 30 and 31 Dec.
- **YouTube connection (28 Dec):** the 18:00 Short went out at 20:30, right after the owner connected YouTube again in the Hub (20:29:39). Most likely cause: the Google app is in « Testing », whose
  connections end after 7 days ([Google](https://developers.google.com/identity/protocols/oauth2#expiration)): 21 Dec 16:26 + 7 days. Next end: 4 Jan 2027, 20:29. Lasting fix, by the owner: Google Cloud
  console, Google Auth Platform, Audience, « Publish app », then connect YouTube once more. `GET /connectors` shows `connectedAt`. A post that fails for more than an hour needs `POST /posts/:id/retry`.
- **Facebook cuts Reels at 90 s (29 Dec):** the Hub sends `FB_REEL` through Meta's Reels API and cuts the video at 90 seconds. Two true stories lost their end there: « وعد الطبيب » (26 Dec) and
  « أرض بربع الثمن » (29 Dec). In the calendar 131 more were longer: 99 Quran, 25 true stories, 7 of the prophet stories. `pipeline/fb_long.py` makes each of them a `FB_VIDEO` (whole film, same hour and
  caption, Story kept). Run it after every new plan. Instagram takes 15 minutes, so nothing is cut there.
  First one, 30 Dec 08:00 (96 s): published at 08:01 without the « cut » warning, its Story at 08:07. The length on Facebook itself is not visible without an account: the owner looks (1:36).
  The two cut stories go out again whole, on the owner's word (30 Dec), Facebook only, no second Story: « أرض بربع الثمن » 30 Dec 19:30, « وعد الطبيب » 31 Dec 15:30 (`again` in the plan file).
  **Too big for this way (31 Dec, 1 Jan):** the uncut Musa film was refused twice, « Meta 413 Request Entity Too Large ». The Hub converts every film itself before sending it in one request, so only the
  size after ITS conversion counts (`pipeline/story_fb.py` measures it): 124 MB was refused. A 720p film (68 MB) passed on 1 Jan at 19:33. At risk, sizes as sent: Yunus film 90 MB (7 Jan),
  Nuh part 5 104 MB (20 Jan), Nuh film (23 Jan) and Ibrahim film (15 Feb) above 124 MB. The lasting fix is in the Hub: send the video in pieces (upload_phase start / transfer / finish); else 720p films.
- **YouTube covers:** `POST /creatives/:id/plan` always sends `thumbnailFileId: null`; only `POST /creatives/:id/posts` takes it. `pipeline/yt_cover.py --from … --to …` replaces
  queued posts by the same post with its cover (state `publish/schedule/yt_covers.json`). Done for 27 Dec as a test; the rest after the first one is seen on YouTube.
  Every future YouTube post must be planned with its cover.
  - **Test of 27 Dec, 13:00, a Short: the cover arrives but not where Shorts are shown.** The Hub sent it at 13:00:18, right after the upload; YouTube finished processing about 13:03.
    The 16:9 picture (`maxresdefault.jpg`) is our cover, but the channel's Shorts page shows an automatic frame (`oar2.jpg`): the Shorts picture (`sardefault.jpg`) does not exist.
    Shorts whose cover was set by hand in Studio have it. YouTube's rule: for a Short, call `thumbnails.set` only after `processingDetails.processingStatus` is `succeeded`
    ([thumbnails.set](https://developers.google.com/youtube/v3/docs/thumbnails/set)). The fix is in the Creative Hub's own code (wait for the processing, then send the cover); the agent API
    has no call to send a cover later. Until then: by hand in YouTube Studio.
    **Fix written on 27 Dec** (owner's word) in the Hub's repository `cdn_creative_platfo`, branch `claude/youtube-shorts-cover` (from `main-abdou`, the live version 1.10.1): it waits for the
    processing, and a Short can take a cover in the dialog and in the `/plan` template (`"thumbnail": true`). Merged into `main-abdou` the same day at 16:09 UTC (commit `514be8b`, owner's word). Not live before the owner deploys it with Jenkins (`GET /api/version` shows the running commit).
    After that: `yt_cover.py` for the queued posts, then check `sardefault.jpg` of the next Short.
    **Live since 27 Dec, 16:47 UTC** (deployed by the owner; `/api/version` = `514be8b`).
  - **Long films: good.** The film of 27 Dec, 17:00 shows our cover (stored at 17:03:36, with the upload). The same evening `yt_cover.py` puts the cover on every queued YouTube post from 30 Dec on.
  - **Shorts: good since the fix.** First real test, 27 Dec, 18:00 (Musa and al-Khidr, part 3): `sardefault.jpg` = our cover, stored at 18:00:56, and the channel's Shorts page shows it. All 392 YouTube posts
    queued from 30 Dec to 30 Jun were given their cover the same evening (`strategy_apply.py check`: 0 different, no post twice).
  - How to check a video: the `etag` of each picture on `i.ytimg.com/vi/<id>/` is the time it was stored; `sardefault.jpg` = a Short's own cover.

## The plan (UTC)
- Normal day, Facebook + Instagram: 08:00 Quran · 13:00 hadith (Tue Thu Fri Sun) or podcast, old and new style in turn (Mon Wed Sat) · 18:00 the best film: new cinematic podcast, true story on
  Fri and Sun, a prophet story every night while it runs · 21:00 Quran. Friday Quran: Al-Kahf. Quran runs surah by surah.
- YouTube: Shorts at 13:00 and 18:00, never Quran; long films Fri and Sun 17:00 (with the reel of the same story) and Tue 19:30 (horror and crime).
- Ramadan (about 8 Feb – 9 Mar): 10:00 Quran · 16:00 « تذوق العبادات » · 19:30 true story Fri and Sun · 21:30 prophet story · 23:00 Quran. No horror or crime: k01–k08 (18–25 Feb today) move out.
- **Extra true stories (owner, 27 Dec 2026):** on 29 and 31 Dec, 1, 3, 5 and 7 Jan a true story takes the 13:00 slot of the hadith on Facebook, Instagram and TikTok, because stories bring the views
  there and a prophet story holds 18:00. YouTube is unchanged: the hadith Short stays at 13:00 and each true story keeps its date there with its film. So the social pages run six true stories ahead of
  YouTube and end on 23 Apr instead of 14 May; the six hadiths go to 1–9 Jul on the social pages. `strategy_plan.py extra-tales …` made it (run it again if the plan is ever rebuilt).
- Never earlier than their dates of 26 Dec: j01 j02 j04 j05 j09 j16 (scholar), j14 (family name), m01 s05 t05 m04 s01 m07 (scholar). The builder enforces it.

## Stock and production (with this plan)
| Type | Last day | Start making new ones |
|---|---|---|
| Prophet stories | 15 Feb | Yusuf, Sulayman, Ayyub (owner, 27 Dec): 19 parts and 3 uncut films for 16 Feb – 9 Mar, ready by 5 Feb: `docs/stories3d/PLAN_RAMADAN.md` |
| True stories (reels: Facebook, Instagram, TikTok) | 23 Apr | 20 Mar |
| True stories (YouTube: Short and film) | 14 May | 10 Apr |
| Horror and crime (then 6 old tales until 25 May) | 4 May | 5 Apr |
| Old-style podcast | 21 Jun | none |
| Cinematic podcast | 22 Jun | 20 May (two episodes) |
| Hadith | 30 Jun (social pages 9 Jul) | owner's decision of 20 Dec: no new episodes |
| Quran | 11 Aug | 1 Jul (surahs 16 and later) |

Rule: start when four weeks are left. Every two weeks compare the median views per type: under half of the average loses one slot a week, over 1.5 times gains one.
