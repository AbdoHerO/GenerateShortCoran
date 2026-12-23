# 3D stories: progress

## «موسى والخضر» remake (owner 2026-12-23: remake all six parts, publish only when complete)
| Part | Sets | Scene | Reviewed | Video | YouTube video | Drafts |
|---|---|---|---|---|---|---|
| 1 | 7 plates in the queue | mk_p1_3d complete on drafts; to do: keep «وما أنسانيه» sharp (no focus loss), then the three checks | | | | |
| 2 | done (coast, coast_p2, coast_eve) | mk_p2_3d final, SET3D OK, MOTION OK | lead: yes; independent review running | | | |
| 3 | 8 plates, last in the queue | mk_p3_3d written; sailors off (`CREW = false`) until the owner approves | | | | |
| 4 | done (cove, cove_gray, slope, slope_gold; healed with heal.py) | mk_p4_3d final, SET3D OK, MOTION OK | lead: yes, the calm of 18:74 checked frame by frame; independent review running | | | |
| 5 | village3d approved on looks; 7 plates in the queue | mk_p5_3d on stand-ins; villagers wait for the owner | | | | |
| 6 | harbour, house, cut-away approved on looks; 9 plates in the queue | mk_p6_3d on stand-ins | | | | |

- People (sailors, villagers): new look (no cord, earthy cloth, relaxed shoulders) and movement strips sent to the owner on 2026-12-23; full sequences wait for the answer.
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
