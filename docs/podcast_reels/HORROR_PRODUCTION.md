# Horror stories («قصص رعب»): state and how to resume

Owner request 2026-12-24. Six recordings of a storyteller (owner's Drive folder; the link stays out of this public repo) → one **desktop film (16:9)** each for
YouTube's Videos tab, with the original voice, animated scenes, quiet self-made sound effects, the brand, and Creative Hub **drafts**. No reels.

| id | project | recording | length | state |
|---|---|---|---|---|
| j01 | `stories_ifrit` | 114 | 23.9 min → film 18.8 min | «سجن القلعة المهجورة» |
| j02 | `stories_taxi` | 141 | 33.9 min | |
| j03 | `stories_sahra` | 163 | 29.4 min → film 9.4 min | «النور الذي يبتعد»: only the horror story of this recording; its three other stories (an endowment in Buraydah, the watch and the fly, al-Mansur and the old man) can become a film of their own (`j07`) |
| j04 | `stories_sham` | 306 | ? | the file on Drive is empty (4 bytes): the owner must upload it again |
| j05 | `stories_e318` | 318 | 28.5 min | |
| j06 | `stories_aras` | gn | 38.6 min | |

## Rules for this job
- **Usage:** at **90 %** of the five-hour window stop the token work, leave renders running, schedule the resume at the reset + 1 minute, keep one pending resume.
- **The owner's API credit is used first** (`pipeline/tales_api_write.py`, text only, spend log `data/podcast/api_spend.jsonl`), then the subscription. The key is never
  written into the repo, a log or a message; when the credit is used up, delete it and tell the owner to revoke it.
- Direction and picture rules: `HORROR_STORYBOARD.md`. Nothing of the unseen is ever drawn.

## Steps
1. Audio in `media/podcast/horror/`; `podcast_transcribe.py <project> --clip <id>` (accurate words), then `podcast_transcribe.py <project>` (second hearing for the captions).
2. `tales_api_write.py cuts <id>` → check, snap with `tales_snap.py`, write `cut`, `title`, `style`, `idea` into `clips.json`.
3. `tales_api_write.py plan <id>` → read the plan; `scenes <id>`; `join <id>`; `fix <id>` until `tales_verify.py <id>` prints PASSED.
4. `tales_look.py` sheets: look at every scene, correct, second reader for religion and logic.
5. `PREFIX=j ONLY=wide LANE=n bash scripts/tales_queue.sh`; look at frames of the film; copy file; `tales_publish.py` (drafts only).

Narrator of 114 and 163: **Ali Al-Tamimi** (credit «يرويها علي التميمي»); series on the cover «قصص رعب» (`series` in `clips.json`). `idea`, copy and labels never carry the family name of the person whose story it is.

New for these films: the places `fort`, `cell`, `shelter` (`style_25d_dark.js`), men's `look` 5 soldier, 6 shirt and trousers, 7 officer, the prop `truck` (camel lorry), standing lanterns, beat and scene field `fear`, the 2.5D saloon car with `look`, `"sound"` cues (`tales_sound.py`), `"only": "wide"`.
