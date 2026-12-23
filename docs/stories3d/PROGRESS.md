# 3D stories: progress

## «موسى والخضر» remake (owner 2026-12-23: remake all six parts, publish only when complete)
| Part | Sets | Scene | Reviewed | Video | YouTube video | Drafts |
|---|---|---|---|---|---|---|
| 1 | done (heal_p1.py after any new render of coast_p1 c1 k1 v1, coast_morn c2 m1) | mk_p1_3d final after the review, both checks passed | lead: yes; independent reviewer: all findings fixed. Note for the review sheet: the night after the rock (18:62) is in the hadith quoted by Ibn Kathir on 18:65, not in the two tafsirs | in the queue | in the queue | |
| 2 | done | mk_p2_3d final after the review, both checks passed | lead and independent reviewer: yes | done 23 Dec 06:54 and sent to the owner; exported once more at the end of the queue (lit text follows the voice) | in the queue | |
| 3 | 8 plates, last in the queue | mk_p3_3d written; sailors off (`CREW = false`) until the owner approves | | | | |
| 4 | done (after any new render: `heal.py all`) | mk_p4_3d final after the review, both checks passed | lead and independent reviewer: yes | done 23 Dec 07:54 (53 s, -15 LUFS, file checked, sent to the owner); once more at the end of the queue (a step on the plank, so that no light touches a name) | in the queue | |
| 5 | done (`heal_p5.py` after any new render of village_gold g2 l1, village_dusk d1) | mk_p5_3d final on the real plates, both checks passed; next: `VILLAGERS = true`, take the first door's sounds out of `sfx` (creak 11.12, thud 11.62), look at 7-14 s, both checks again, then the independent review | lead: yes, without the villagers | | | |
| 6 | done (after any new render: delete the shot's `*_raw`, then retouch_p6.py) | mk_p6_3d final after the review, both checks passed | lead and independent reviewer: yes (all findings fixed) | done 23 Dec 09:02 (86 s, -16 LUFS, file checked, sent to the owner) | in the queue | |

- People (sailors, villagers): **approved by the owner on 2026-12-23 (09:28 UTC)**, the look and the movements of the pictures sent. The full sequences are being built (villagers first, then sailors); then `VILLAGERS` (mk_p5_3d) and `CREW` (mk_p3_3d) go on.
- Then: new versions on Creative Hub (drafts), both versions, and ask the owner for the dates.

## Next (owner 2026-12-23, after the remake)
A new project in the same style: two or three prophet stories, each long and cut into six or seven parts, a YouTube version
and a social version. Gate: first the verses, the parts, the look and a shot list, then ONE test scene of 20–30 s shown to the
owner before the rest. Guide: `docs/CINEMATIC_STORY_SKILLS.md`.

## How the work runs
- Plates: `pipeline/plates3d/queue.sh` works through `data/plates3d/_queue.txt` alone (log `_queue.log`). The writers (sub-agents) are
  stopped while they wait; the lead wakes each one when its plates are done.
- For the independent reviewer, Part 1: the fish's way (open channel, no glow), the basket beside Yusha' (none in Part 2's approved
  opening), the hours of the long walk shown by light only.
