# Production: podcasts in the cinematic styles (owner requests 2026-12-23)

**Task:** like the previous podcasts, in full: clips, storyboards, builds, branded Creative Hub **drafts**, bilingual captions.
Styles: the first three (`cinematic_25d`, `shadow_play`, `diorama_3d`); each clip takes the one that fits it.

| Project | Ids | Episode | Length | Series |
|---|---|---|---|---|
| `badwaraq_qalb` | `q01`… | كيف نصل إلى القلب السليم؟, Dr Ahmed Al-Arabi, Bidoon Waraq | 101 min | «صفاء القلب» |
| `glassroom_calm` | `h01`… | كيف تعيش حياة هادئة؟, Mo Gawdat, Glassroom | 147 min | «حياة هادئة» |
| `badwaraq_compass` | `b01`… | البوصلة القرآنية في تربية النفس, Dr Nayef bin Nahar, Bidoon Waraq 159 | 180 min | «تربية النفس» |

**Second batch (owner request 2026-12-23, 12:30 UTC): five more, treated the same way.**

| Project | Ids | Episode | Length | Series |
|---|---|---|---|---|
| `fahem_54` | `g01`… | لازم تتحرر (1): التحرر من الغفلة, Sheikh Amjad Samir, Fahem 54 | 99 min | «التحرر من الغفلة» |
| `badwaraq_quwwa` | `n01`… | بناء القوة النفسية, Dr Khalid bin Hamad Al-Jaber, Bidoon Waraq 112 | 120 min | «القوة النفسية» |
| `fanjan_design` | `l01`… | كيف تصمم حياتك وتعيش راضيًا, Al-Baraa Al-Ohali, Fanjan 295 | 134 min | «صمم حياتك» |
| `fanjan_hadara` | `a01`… | لماذا خسر المسلمون الحضارة العربية, Dr George Saliba, Fanjan 287 | 127 min | «حكاية العلم» |
| `harami_qadar` | `d01`… | القضاء والقدر: بين الإيمان والعمل, Dr Abdulrahman Al-Harami, Mahfoof 113 | 150 min | «القضاء والقدر» |

Care: `harami_qadar` is about creed (divine decree): choose only what is clear and agreed, nothing where scholars or schools
differ, and nothing is ever drawn for Allah or the unseen. `fanjan_hadara` is history: no claim about living people, states or
religious groups, and facts are checked before a caption repeats them.

The audio is on the owner's Google Drive (links not in this public repo; check `audio.sha256` in each `source.json`).

## How it works
1. Pass 1: `podcast_transcribe.py <project>` (resumable). 2. Clips: `clips.json`, about 20 per episode, chosen for story and
accuracy, then `podcast_clips.py <project> snap`. 3. Pass 2: `podcast_transcribe.py <project> --clip all`.
4. Storyboards: writers read **only** `CINEMATIC_STORYBOARD.md` and the output of `podcast_brief.py <clips>`.
5. Gate: `podcast_verify.py`. 6. Build: `PREFIX=q SHARD=0 NSHARD=2 bash scripts/podcast_queue.sh` (and `SHARD=1`).
7. `podcast_publish_current.py`, then `podcast_copy.py --project <project>` (`captions.json` with a `meta` block).
The engine: `CINEMATIC_ENGINE.md`. Test films without voice: `pipeline/cine_test.py`.

## Limits
The 5-hour and the weekly usage windows are shared with the other session. For the second batch the owner asked to be told at
**99 %**, so that they can use a free reset from Anthropic: tell them at once, then stop the token work, leave
transcription and builds running, schedule the resume at that window's reset + 1 minute. The weekly window resets on Saturday
26 Dec 2026, 17:00 UTC. Keep the writers' reading short and give one writer 8–10 clips.

## State of the second batch
Updated 2026-12-24 01:10 UTC: **all five podcasts are finished** (81 reels, checked on Creative Hub: 81 current drafts, both
captions on each, same video as the local build; the first versions of a06, a11 and n12 are superseded by « - v2 »). Live numbers: `podcast/<project>/PROGRESS.md`.

| Project | Series | Clips | Storyboards | Captions | Builds and uploads |
|---|---|---|---|---|---|
| `fahem_54` | «التحرر من الغفلة» | 17 | 17, all PASSED | 17 | **done, all 17 uploaded** |
| `badwaraq_quwwa` | «القوة النفسية» | 17 | 17, all PASSED | 17 | **done, all 17 uploaded** (n12 « - v2 ») |
| `fanjan_hadara` | «حكاية العلم» | 16 | 16, all PASSED | 16 | **done, all 16 uploaded** (a06 and a11 « - v2 ») |
| `fanjan_design` | «صمم حياتك» | 16 | 16, all PASSED | 16 | **done, all 16 uploaded** |
| `harami_qadar` | «القضاء والقدر» | 15 | 15, all PASSED | 15 | **done, all 15 uploaded** |

What to do next: the owner reviews the drafts (`podcast/<project>/REVIEW.md`). The 81 reels are in the publishing calendar
(owner request, 2026-12-24), one a day at 16:00 UTC: g01–g17 from 21 April to 7 May 2027, n01–n17 from 8 to 24 May, a01–a16 from
25 May to 9 June, l01–l16 from 10 to 25 June, d01–d15 from 26 June to 10 July. A reel replaced by a « - vN » must have its
posts moved to the new version (`pipeline/podcast_reschedule.py <plan>`). Lessons of this batch:
- **Caption lines:** a new line starts after 4 words, 24 letters, a pause over 0.35 s, or a word ending in `.` `؟` `!`. Read the
  captions line by line: the name of Allah must not hang from the previous sentence («ولا أعرف الساساني الله»). A `caption_fix`
  that adds «.» to the word before it forces the break (a06, n12, d06).
- **Shadow theatre, set `void`:** its wall has a big rosette in the middle. A person standing at the centre seems to wear a
  halo: use another set or move the person (d13, a11).
- Before starting a lane again, check `out/podcast/queue.log`: a clip that the other lane has just redrawn must not be built twice.
- After each writer: print the captions, view the previews, write `captions.json` (Arabic first) and `REVIEW.md`, commit.
- `fanjan_hadara`: the facts were checked outside (notes in each clip's `review`); a caption must give his own theories as his.
- `harami_qadar`: creed. A scholar should hear d01, d04, d08, d13 and d15 before publication (see each clip's `review`). In d04 the
  first transcription dropped a comma: he says «لا، يجب أن آخذ بالأسباب»; the caption must never read as the opposite.
- Egyptian speech (`fahem_54`): the accurate pass gives cleaner sentences with a hint in dialect (`--prompt`), but it broke
  g09 (22 s of mixed scripts). After every accurate pass, look for Latin or Chinese letters and a mean probability under
  0.8, and run such a clip again without the hint.
- Never run more than one accurate transcription at a time beside two first passes: the machine ran out of memory.

## State of the first batch
Updated 2026-12-23 11:55 UTC: **all three podcasts are finished** (52 reels, checked on Creative Hub: 52 drafts, both
captions on each, same video as the local build). The engine (core and the three drawing styles) is finished; every framing was lowered by
112 px on 23 December, and all reels are built with that version.

| Project | Clips | Storyboards | Captions | Builds and uploads |
|---|---|---|---|---|
| `badwaraq_qalb` | 19 | 19, all PASSED | 19 | **done, all 19 uploaded**: see `podcast/badwaraq_qalb/PROGRESS.md` |
| `glassroom_calm` | 16 | 16, all PASSED | 16 | **done, all 16 uploaded**: see `podcast/glassroom_calm/PROGRESS.md` |
| `badwaraq_compass` | 17 | 17, all PASSED | 17 | **done, all 17 uploaded**: see `podcast/badwaraq_compass/PROGRESS.md` |

What to do next:
1. The owner reviews the drafts (notes: `podcast/<project>/REVIEW.md`). A changed reel goes up as « - vN ».
2. The 52 reels are in the publishing calendar (owner request, 2026-12-23): one a day at 16:00 UTC from 1 March to 20 April
   2027, and b09 (Ramadan) on 7 February at 18:00 UTC. Details: `docs/HANDOFF.md` → « Publishing calendar ». A reel that is
   replaced by a « - vN » must have its posts moved to the new version (`pipeline/podcast_reschedule.py <plan>`).

For another podcast in these styles:
1. If the accurate transcription turns a dialect into MSA, run that clip again with
   `podcast_transcribe.py <p> --clip <id> --prompt "<a sentence in the dialect>"`, then fix its `caption_fix` list.
   If it skips a few seconds of speech (the word times jump), transcribe only that stretch and put the words back in
   `data/podcast/<p>/clips/<clip>.words.json` (done for b03).
2. Sound: the build lifts a quiet recording to -14 LUFS by itself; `podcast_build.py --loud <clip>` does it for a reel that is
   already rendered (nothing changes if it is loud enough).
3. Two build lanes run side by side: `scripts/podcast_queue.sh` with `SHARD=0` and `SHARD=1`, `NSHARD=2`.
4. Notes for the human reviewer: `podcast/<project>/REVIEW.md`.
