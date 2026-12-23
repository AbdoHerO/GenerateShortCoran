# 3D stories: progress

## «موسى والخضر» remake (owner 2026-12-23: remake all six parts, publish only when complete)
| Part | Sets | Scene | Reviewed | Video | YouTube video | Drafts |
|---|---|---|---|---|---|---|
| 1 | done (heal_p1.py after any new render of coast_p1 c1 k1, coast_morn c2 m1) | mk_p1_3d: review fixes running (the fish's way narrow and unseen by Musa, order of 18:63-64) | reviewer: four must-fix, all accepted | | | |
| 2 | done | mk_p2_3d final after the review, both checks passed | lead and independent reviewer: yes | done 23 Dec 06:54 and sent to the owner; exported once more at the end of the queue (lit text follows the voice) | in the queue | |
| 3 | 8 plates, last in the queue | mk_p3_3d written; sailors off (`CREW = false`) until the owner approves | | | | |
| 4 | done (after any new render: `heal.py all`) | mk_p4_3d final after the review, both checks passed | lead and independent reviewer: yes | in the queue | in the queue | |
| 5 | village3d approved on looks; 7 plates in the queue | mk_p5_3d on stand-ins; villagers wait for the owner | | | | |
| 6 | five to render again (harbour3d h1 h2 h3 without fortress and net, home3d h and home_morn h without moon and blossom) | mk_p6_3d: review fixes running; the end is now in the night street, not at the rock | reviewer: nobody pictured; two must-fix, others decided | | | |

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
