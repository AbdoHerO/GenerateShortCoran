# « بدون رياء » (without_riyaa): investigation of the new video types

Date: 2026-12-18 (9 Rajab 1448). Input: the owner's 10 sample reels (`reels.zip`). Status: **proposal, waiting for the
owner's decisions (section 8).** Nothing has been built or published yet.

## 1. The 10 sample reels

| # | Length | Brand on screen | Subject | Look | Sound | Source shown |
|---|---|---|---|---|---|---|
| 1 | 73 s | من الصفر | Advert for a course: 3D story videos "written as code by Claude" (claims 33 M views in 5 days) | Low-poly 3D desert, bright purple UI | Voice-over (Gulf dialect) | none |
| 2 | 51 s | — | The 14 pillars of prayer (أركان الصلاة) | Flat cartoon, one man praying, counter 1→14, progress squares | Voice-over reading a fiqh text | none |
| 3 | 103 s | Taqwa Lantern / قنديل التقوى | Al-Kahf 18:79-82 (the ship, the boy, the wall) + reflection | Silhouettes, warm lamp light | Quran recitation + spoken reflection | reciter + translation named |
| 4 | 51 s | @wamd.moments | Rajab is a sacred month; 60 days to Ramadan | Flat cartoon, a man carrying stones (sins), a scale (reward vs sin) | Voice-over | 9:36 + Ibn Abbas (تفسير ابن كثير) |
| 5 | 42 s | أثر وأجر | The righteous wife / husband; keeping old bonds | Night cliff climb with a rope, 2D painted | Ambience only, no voice | «إن حسن العهد من الإيمان» رواه الحاكم |
| 6 | 14 s | — | «دعوت ولم يحدث شيء.. انظر إلى ما لم يحدث» (night 1 → 90 → 400) | One house at night, lanterns = harms turned away | Sound design, no voice | جامع الترمذي 3573 |
| 7 | 92 s | درب الفجر / Abdelrahman Belal | 11 virtues of the Fajr prayer, each with its hadith | Warm parchment, lit niches numbered 1→11 | Voice-over reading hadiths | each hadith + 17:78 |
| 8 | 40 s | Abdelrahman Belal | Advert for his course/app (claims 200 → 84 000 followers in 30 days) | Same parchment style | Voice-over (Egyptian) | none |
| 9 | 10 s | — | The five prayers are a river at your door | Painted landscape, day cycle Fajr→Isha, two men and a river | Sound effects, no voice | البخاري 528 |
| 10 | 15 s | XENO | CEO / management / employee money pipe (not religious) | Stick figures on black, gold coins | Sound effects | none |

Contact sheets (12 frames each) and transcripts were made locally for this analysis; they are not committed.

## 2. What works in these reels (benchmark)

1. **One idea per reel and one picture metaphor:** sins are stones you carry (4), harms turned away are lanterns that
   never fell (6), the five prayers are a river (9), marriage is a climb on one rope (5). The metaphor *explains* the
   hadith without words.
2. **A hook in the first second**, as a question or a warning: «انتبه.. بعد هذا الخميس», «دعوت ولم يحدث شيء»,
   «اختر منها اثنتين فقط».
3. **Very short loops do best:** 10–15 s (6, 9, 10) with no voice, only text and sound. Lists (2, 7) run 50–90 s
   with a counter that keeps people watching.
4. **The source is always on screen**, small, at the end: book + number (البخاري 528, الترمذي 3573, رواه الحاكم).
5. **Bilingual:** big Arabic line, small English line under it (2, 3, 5, 7). This doubles the audience.
6. **One brand style per account** (parchment for 7/8, ivory-cartoon for 4, night-lantern for 3/6) and a fixed
   signature at the end.
7. **A call to share** at the end: «أرسلها لمن تحب» (4).
8. Reels 1 and 8 are adverts for courses that sell this exact method: write the idea, let an AI program the animation
   as code, review, publish. **This is what our studio already does** (our renderer draws every frame from code).
   Their view counts are their own claims and were not verified.

**Risks seen in the samples:**
- Hadiths are read aloud by a voice-over, where a slip of the tongue changes the words.
- Reflections are written by the creator.
- Faces are drawn. In sample 2 a calligraphy medallion with the Prophet's ﷺ name hangs over a praying man, which can
  read as the object of the prayer; our renderer already forbids any plate over people praying.
- Sample 5's source «رواه الحاكم» gives no grade.

Our version must avoid all of these.

## 3. Proposed formats for « بدون رياء »

| Format | Length | Structure | Model |
|---|---|---|---|
| **A. Hadith in one picture** | 10–20 s, loops | hook (HadeethEnc title) → metaphor scene → hadith text → source line | 6, 9 |
| **B. Numbered list** | 45–90 s | «N فضائل…» → counter 1..N, one hadith or one benefit per step, each with its source | 2, 7 |
| **C. Season reminder** | 30–50 s | date hook («بينك وبين رمضان ٥٢ يوما») → Quran verse or hadith → one benefit → share | 4 |
| **D. Morning and evening adhkar** | 20–60 s | one dhikr, its virtue, its source, with the Hisn al-Muslim recording | — |

All formats: 9:16, 1080×1920, Arabic text big, English small, the source line on screen, the brand signature, and a
cover frame first. This is the same as the Quran series rule 7.

## 4. Trusted content: where it comes from and how

The principle is the same as for the Quran videos: **no religious sentence is typed or "fixed" by AI.** Every hadith,
grade, reference, explanation and translation is downloaded from an API, saved untouched, and checked by a
verification gate before anything is drawn.

| Content | Source (tested 2026-12-18) | What it gives | How we use it |
|---|---|---|---|
| **Hadith** (main source) | [HadeethEnc](https://hadeethenc.com) API `https://hadeethenc.com/api/v1/…`, free, no key. Made by the same team as QuranEnc. | about 4 000 selected hadiths (40 000+ translations): full text with diacritics, **grade** (صحيح/حسن), **attribution** (متفق عليه, رواه البخاري…), **references** with book numbers, a simplified **explanation**, **benefits** (فوائد), word meanings, a scholar-written **title**, translations into 50+ languages (English, French…) | The text, title, benefits, grade, reference and translation are shown **verbatim**. Only hadiths graded صحيح (and حسن if the owner agrees). |
| **Hadith** (second source, for checking) | [hadith-api](https://github.com/fawazahmed0/hadith-api) by book and number (Bukhari, Muslim, Abu Dawud, Tirmidhi, Nasa'i, Ibn Majah, Malik), Arabic + English | The full hadith from the book, by number | The gate checks that the text we show appears word for word in the book at the number HadeethEnc cites. The comparison ignores diacritics, like `verify.py` does for the Quran with Tanzil. |
| **Adhkar and duas** | [Hisn al-Muslim](https://www.hisnmuslim.com) API `https://www.hisnmuslim.com/api/ar/…` | The adhkar by chapter (morning/evening, sleep…), with an audio recording per chapter | Format D. Any Quran verse inside a dhikr (e.g. Ayat al-Kursi) is taken from the Quran Foundation API instead. The reciter of the audio must be confirmed before use. |
| **Quran verses** | Quran Foundation API (already in use) | Text, recitation, timings, Al-Muyassar / As-Sa'di | Formats C and D, with the same rules as the Quran series. |
| **Fiqh lists** (pillars and conditions of prayer, wudu…) | [Dorar.net](https://dorar.net/en/api-services) fiqh and hadith encyclopedias. Their API needs a free token, and the public endpoint is blocked by Cloudflare from our server. | Fiqh articles with evidence | Later, if the owner requests a Dorar API token. Until then, lists are built only from HadeethEnc hadiths and benefits. |
| **Dates** (Rajab, Ramadan, Arafah…) | Umm al-Qura calendar, computed (`hijri-converter`) | Hijri ↔ Gregorian dates | The countdowns are computed, never typed. A sighting can shift a date by a day, so the wording stays approximate («نحو»). |

The HadeethEnc about page says its content is provided free for everyone. **Before the first publication** we must
read their exact republishing conditions (credit and no change to the text are expected). Every video and caption
credits « HadeethEnc.com » and the book reference.

## 5. Rules to add (proposal)

1. Never type, generate or "fix" a hadith, a grade, a reference, an explanation or a translation. Storyboards
   reference them by HadeethEnc id and by excerpt, and the gate checks every excerpt is verbatim.
2. Only hadiths graded **صحيح** (owner decision on **حسن**). Never a weak or fabricated hadith, even a famous one.
3. Every hadith on screen carries its source line: attribution + book + number, from the API.
4. No fatwas and no personal reflections written by AI. The hook line is the HadeethEnc title, or the owner writes it.
5. **No AI voice.** Sound is ambience and sound effects only, or a human recording (the owner's own voice, or the
   Hisn al-Muslim recordings), or Quran recitation from the API.
6. Music: **none** (proposal, to suit the page's name and audience). The samples without music show it works.
7. Pictures: the same rules as the Quran series. The Prophet ﷺ is never shown, not even his name in a medallion over a
   person. Prophets appear as drops, people are faceless, nothing literal of the unseen, no violence.
8. Every reel passes a gate (`verify_hadith.py`) and an independent review pass before upload, then goes to Creative
   Hub as a **draft** only, with its review sheet.

## 6. Themes and calendar

**Seasons ahead** (Umm al-Qura dates, computed; a sighting can move them by a day):

| Season | Starts | Reels to prepare |
|---|---|---|
| Rajab (sacred month) | now, 1 Rajab = 10 Dec 2026 | sacred months, countdown to Ramadan |
| Sha'ban | 9 Jan 2027 | fasting in Sha'ban, preparing for Ramadan |
| **Ramadan** | **8 Feb 2027** | fasting, night prayer, Quran, laylat al-qadr, the last ten nights, zakat al-fitr: a daily series of 30 |
| Eid al-Fitr / Shawwal | 9 Mar 2027 | the six days of Shawwal |
| Dhul-Hijjah | 7 May 2027 | the first ten days, Arafah (15 May 2027), the sacrifice |
| Muharram / Ashura | Ashura ≈ 15 Jun 2027 | fasting Ashura |

**Every week:** Friday (Surat al-Kahf, sending blessings on the Prophet ﷺ, the hour of answered dua), and fasting on
Monday and Thursday.

**Evergreen series**, mapped to the HadeethEnc categories (counts from the API today):
- الفضائل والآداب (1022 hadiths): the virtues of deeds, such as prayer, Fajr, dhikr, istighfar, charity, kindness to
  parents, good character, the tongue, patience, dua.
- الفقه وأصوله (1820): short practical lists, such as the pillars of prayer, how to make wudu, and the adhkar after
  prayer.
- العقيدة (725): the names and attributes of Allah through text and symbols only, sincerity (الإخلاص), and the danger
  of riyaa. That last one is the page's name and its natural first series.
- السيرة والتاريخ (353): the Companions' moments. People are drawn as faceless figures and prophets as drops.

## 7. How to build it on our studio

We reuse everything that already works: the canvas renderer and its motion engine, the stage scenes, the faceless
people, the motifs, the cover frame, the frame checks, the review sheets and the Creative Hub publisher.

1. `pipeline/hadith_fetch.py`: downloads a HadeethEnc hadith (Arabic + English, optionally French), and its
   cross-check text from hadith-api, into `data/h_<id>/source.json`, untouched.
2. `pipeline/verify_hadith.py`, the gate:
   - grade in the allowed list;
   - every on-screen excerpt verbatim in the API text;
   - the reference number exists, and the second source contains the text;
   - fonts cover every character;
   - no Quran wording outside a verse fetched from the Quran API.
3. Storyboards `storyboard/h_<id>.json` (format A/B/C/D) that reference text by id and position, never by typing it.
4. Renderer templates:
   - **A:** one looping metaphor scene plus text cards;
   - **B:** a counter plus one card per item;
   - **C:** a countdown plus a verse panel (reused);
   - **D:** a dhikr card synchronised with the recording.
5. A new brand theme: the ivory, green and gold of the « بدون رياء » logo, the Ruqaa / Amiri fonts, and the signature
   « بدون رياء » at the end.
6. `publish_hub.py` gets a `--platform` option, set to **`without_riyaa`**. The platform doesn't exist yet in
   Creative Hub; the publishing account is allowed to create it on the first upload. The ledger is kept separate, so
   the Quran ledger is never touched. Uploads are drafts only, never approved.

**Pilot proposal:** three reels, one per format A, B and C (for example the five-prayers river, «فضائل الفجر», and the
Ramadan countdown), built, checked and sent to you as drafts. Then we decide the rhythm, for example one reel a day.

## 8. Decisions needed from the owner

1. **Grades:** only صحيح, or صحيح + حسن?
2. **Sound:** ambience and sound effects only, your own recorded voice, or both? (No AI voice, no music, as proposed.)
3. **Languages under the Arabic:** English only, or English + French?
4. **The hook line:** always the HadeethEnc title (fully sourced), or may you write hooks yourself?
5. **Dorar API token** for fiqh lists: shall we request one?
6. **First series and rhythm:** start with « رمضان » (8 Feb 2027) and the virtues of deeds, at one reel a day?
7. **Creative Hub:** create the platform « without_riyaa » with the first pilot upload?

## 9. Inspiration to look at

- Instagram: @wamd.moments (cartoon metaphors, seasons), @abdo.bel99 « درب الفجر » (numbered virtues, parchment
  style), Taqwa Lantern (Quran stories, lamp light), « أثر وأجر » (painted metaphors).
- YouTube (leads from a web search, not verified): « Adam – Islamic Animation », « Voice of ISLAMM » (Shorts with
  Quran and hadith), « Hadith FM » (daily hadith).
