# Production: three podcasts in the cinematic styles (owner request 2026-12-23)

**Task:** like the previous podcasts, in full: clips, storyboards, builds, branded Creative Hub **drafts**, bilingual captions.
Styles: the first three (`cinematic_25d`, `shadow_play`, `diorama_3d`); each clip takes the one that fits it.

| Project | Ids | Episode | Length | Series |
|---|---|---|---|---|
| `badwaraq_qalb` | `q01`… | كيف نصل إلى القلب السليم؟, Dr Ahmed Al-Arabi, Bidoon Waraq | 101 min | «صفاء القلب» |
| `glassroom_calm` | `h01`… | كيف تعيش حياة هادئة؟, Mo Gawdat, Glassroom | 147 min | «حياة هادئة» |
| `badwaraq_compass` | `b01`… | البوصلة القرآنية في تربية النفس, Dr Nayef bin Nahar, Bidoon Waraq 159 | 180 min | «تربية النفس» |

The audio is on the owner's Google Drive (links not in this public repo; check `audio.sha256` in each `source.json`).

## How it works
1. Pass 1: `podcast_transcribe.py <project>` (resumable). 2. Clips: `clips.json`, about 20 per episode, chosen for story and
accuracy, then `podcast_clips.py <project> snap`. 3. Pass 2: `podcast_transcribe.py <project> --clip all`.
4. Storyboards: writers read **only** `CINEMATIC_STORYBOARD.md` and the output of `podcast_brief.py <clips>`.
5. Gate: `podcast_verify.py`. 6. Build: `PREFIX=q SHARD=0 NSHARD=2 bash scripts/podcast_queue.sh` (and `SHARD=1`).
7. `podcast_publish_current.py`, then `podcast_copy.py --project <project>` (`captions.json` with a `meta` block).
The engine: `CINEMATIC_ENGINE.md`. Test films without voice: `pipeline/cine_test.py`.

## Limits
The 5-hour and the weekly usage windows are shared with the other session. At 95 % of either: stop the token work, leave
transcription and builds running, schedule the resume at that window's reset + 1 minute. The weekly window resets on Saturday
26 Dec 2026, 17:00 UTC. Keep the writers' reading short and give one writer 8–10 clips.

## State
Updated 2026-12-23 06:35 UTC. The engine (core and the three drawing styles) is finished; every framing was lowered by
112 px on 23 December, and all reels are built with that version.

| Project | Clips | Storyboards | Captions | Builds and uploads |
|---|---|---|---|---|
| `badwaraq_qalb` | 19 | 19, all PASSED | 19 | **done, all 19 uploaded**: see `podcast/badwaraq_qalb/PROGRESS.md` |
| `glassroom_calm` | 16 | 16, all PASSED | 16 | in progress: see `podcast/glassroom_calm/PROGRESS.md` |
| `badwaraq_compass` | 17 | to write | to write | accurate transcription running |

What to do next:
1. Keep two build lanes running (`scripts/podcast_queue.sh` with `SHARD=0` and `SHARD=1`, `NSHARD=2`), and publish what is
   finished with `pipeline/podcast_publish_current.py`, then `pipeline/podcast_copy.py --project <p> --ids <ids>`.
2. When `data/podcast/badwaraq_compass/transcript.json` exists: `podcast_text.py`, choose clips, `podcast_assemble.py`,
   `podcast_clips.py <p> snap`, `podcast_transcribe.py <p> --clip all`, check the edges, storyboards, captions.
3. If the accurate transcription turns a dialect into MSA, run that clip again with
   `podcast_transcribe.py <p> --clip <id> --prompt "<a sentence in the dialect>"`, then fix its `caption_fix` list.
4. Sound: the build lifts a quiet recording to -14 LUFS by itself; `podcast_build.py --loud <clip>` does it for a reel that is
   already rendered (nothing changes if it is loud enough).
5. Notes for the human reviewer: `podcast/<project>/REVIEW.md`.
