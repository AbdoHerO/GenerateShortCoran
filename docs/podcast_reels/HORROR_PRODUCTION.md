# Horror stories («قصص رعب»): state and how to resume

Owner request 2026-12-24. Six recordings of a storyteller (owner's Drive folder; the link stays out of this public repo) → one **desktop film (16:9)** each for
YouTube's Videos tab, with the original voice, animated scenes, quiet self-made sound effects, the brand, and Creative Hub **drafts**. No reels.

**Finished on 25 Dec 2026: the 17 films are drafts on the Creative Hub** (no reels). **Scheduled on YouTube at 18:00 UTC (owner, 25 Dec):** j03 on
8 Jan 2027, j07 on 9, j08 on 10, j11 on 11, j15 on 12 (`publish/schedule/plan-2027-01-08_2027-01-12_stories.json`). Then, by the owner's « do the recommend » of 25 Dec: j13 on 13, j17 on 14, j10 on 15, j12 on 16. j14 on 17, j06 on 18, j01 on 19,
j02 on 20, j04 on 21, j09 on 22, j05 on 23, j16 on 24: the owner asked to publish them without waiting for the review (« publish direct, I will see it later »),
so the films with the heaviest questions (j05, j16) come last. To stop one, cancel its post in the Hub calendar before its date. The questions that stay open: `HORROR_REVIEW.md`. To correct a film: change its
storyboard, let `tales_verify.py` pass, build it again (only the changed pieces are drawn) and upload it as « - v2 ».

Each recording holds one to four stories told one after the other, so there is **one film per story**: the horror story of each recording in the series « قصص رعب »
(j01–j06), the others in the series « قصص حقيقية » as extra desktop films (j07–j17). The owner can still ask for one video per recording: the films of a recording then
only need to be joined. State of every id: `python pipeline/tales_progress.py`; what is on the Hub: `publish/ledger_podcast_reels.json`.

| id | project | recording | film | title and what is special |
|---|---|---|---|---|
| j01 | `stories_ifrit` | 114 | 18.8 min | «سجن القلعة»: Iraq 1996, the deserted fort |
| j02 | `stories_taxi` | 141 | 7.3 min | «راكب المقعد المجاور»: the passenger in the taxi (no animal and no change of shape is shown) |
| j03 | `stories_sahra` | 163 | 9.4 min | «النور الذي يبتعد»: the driver and the light in the desert |
| j04 | `stories_sham` | 306 | 5.1 min | «رحلة جني من الشام»: a sheikh's journey with a companion on a donkey; no scholar of the story is drawn |
| j05 | `stories_e318` | 318 | 5.8 min | «نافذة الحصن»: a heart that turns; the added end (the woman's conversion) has no source and is cut; **a scholar must look at it** |
| j06 | `stories_aras` | gn | 11.3 min | «عرس خلف الجبل» (shadow theatre): the piper and the sack of coal |
| j07 | `stories_taxi` | 141 | 6.9 min | «دعاء عجوز»: the taxi driver and the old woman |
| j08 | `stories_sahra` | 163 | 3.8 min | «وصية منيرة»: a small shop as an endowment for 160 years |
| j09 | `stories_sahra` | 163 | 5 min | «الذبابة والساعة»: the watch repairer and the fly |
| j10 | `stories_sahra` | 163 | 5.7 min | «وشاية عند الخليفة»: al-Mansur and the old man |
| j11 | `stories_e318` | 318 | 4.7 min | «رسالة إلى كينيا»: a scholar's letter for a boy (no scholar is drawn) |
| j12 | `stories_e318` | 318 | 8.5 min | «ضيف على العشاء»: the mother in Ma'an and the judge |
| j13 | `stories_e318` | 318 | 4.9 min | «غلام في مجلس مالك»: Hisham ibn Ammar (Imam Malik is not drawn) |
| j14 | `stories_aras` | gn | 10.7 min | «رزقك في العراق»: the dream of the treasure in Iraq |
| j15 | `stories_aras` | gn | 7 min | «الشايب والسارق»: the old trader and the thief |
| j16 | `stories_sham` | 306 | 20.3 min | «قصاص الأثر»: the desert tracker; it holds a statement of fiqh (waiting period, marriage, lineage): **a scholar must look at it** |
| j17 | `stories_sham` | 306 | 7.1 min | «أسير في الجب»: the prince in the pit and the Bedouin's promise (Usama ibn Munqidh) |

Several stories share one project: `data/podcast/<project>/api/` belongs to the first clip of `clips.json`, the others have `api/<id>/`; the words of the whole recording
are copied as `clips/<id>.words.json`.

## Rules for this job
- **Usage:** at **90 %** of the five-hour window stop the token work, leave renders running, schedule the resume at the reset + 1 minute, keep one pending resume.
- **The owner's API credit is used first** (`pipeline/tales_api_write.py`, text only, spend log `data/podcast/api_spend.jsonl`), then the subscription. The key is never
  written into the repo, a log or a message; when the credit is used up, delete it and tell the owner to revoke it.
  **Used up on 25 Dec 2026, 01:00 UTC** (49.75 USD); the key file is deleted; the films j09, j10, j12–j14, j04, j16, j17 are written on the subscription.
- Direction and picture rules: `HORROR_STORYBOARD.md`. Nothing of the unseen is ever drawn.

## Steps
1. Audio in `media/podcast/horror/`; `podcast_transcribe.py <project> --clip <id>` (accurate words), then `podcast_transcribe.py <project>` (second hearing for the captions).
2. `tales_api_write.py cuts <id>` → check, snap with `tales_snap.py`, write `cut`, `title`, `style`, `idea` into `clips.json`.
3. `tales_api_write.py plan <id>` → read the plan; `scenes <id>`; `join <id>`; `fix <id>` until `tales_verify.py <id>` prints PASSED.
4. `tales_look.py` sheets: look at every scene, correct, second reader for religion and logic.
5. `PREFIX=j ONLY=wide LANE=n bash scripts/tales_queue.sh`; look at frames of the film; copy file; `tales_publish.py` (drafts only).

Narrator of 114 and 163: **Ali Al-Tamimi** (credit «يرويها علي التميمي»); series on the cover «قصص رعب» (`series` in `clips.json`). `idea`, copy and labels never carry the family name of the person whose story it is.

New for these films: the places `fort`, `castle` (a historic castle with a high lit window), `cell`, `shelter` (`style_25d_dark.js`), men's `look` 5 soldier, 6 shirt and trousers, 7 officer, the prop `truck` (camel lorry), standing lanterns, beat and scene field `fear`, the 2.5D saloon car with `look`, `"sound"` cues (`tales_sound.py`), `"only": "wide"`. In the shadow style: `coal` (a sack whose coal turns to gold) and `mizmar` (a reed pipe). The set `pit` with its variants `lid`, `marks`, `tunnel`, `outside` (`style_shadow_pit.js`). In 2.5D: `donkey`, with a rider (`"ride": "<id of the donkey>"` in the scene's cast). In the miniature style: `musket`.

**Scene variants for stories of the past or the wilderness** (texts in `renderer/js/cine/catalog.json`): 2.5D `desert` `{"bare": true}` (no tents; every scene where nobody lives); miniature style
`shop`, `market`, `shore`, `farm` `{"old": true}`, men's `look` 5 to 7 (robes; looks 2 and 4 are modern clothes, as are boys 1, 2 and 4), `bucket` `look: "copper"`; props `house_front` (2.5D: the front of an old stone house, put behind a `door` that would stand alone outdoors: door depth + 0.12), `stone_hut` (house of dry stones with a plank door) `plank_door` (old door, same size as `door`) and `finjan` (cup without a handle); 2.5D `door` `look: "old"` (arched plank door, in the wall of
`old_town` at x 1013, depth 3.1, s 1.5) and `book` `look: "bundle"`; shadow style `palace` `{"plain": true}`, `shore` `{"old": true}` (no lighthouse) and the prop `pick`.

**Redrawing little:** a film is drawn in pieces of 10 s named after what they show and after the version of the renderer. When a later change of the renderer does not touch a film, write the older
versions that drew it into `out/tales/<film>/ENGINES` (one hash per line; `node renderer/tales_render.mjs count --crf 19 --data out/tales/<film>/render_data.json` prints the current one and what
is still to be drawn). A long film is shared: a lane that finds
nothing left to start draws pieces of the films of the other lanes (`tales_render.mjs help`; every piece has a `.lock` while it is drawn). `tales_build.py <id> --only wide --finish` only redoes the cover, preview, review sheet and `release.json`. A file `out/tales/<film>/HOLD` keeps the queue away from a film, `REDO` builds it again.

**Reviews:** each film was read by an independent reviewer before it was drawn (25 Dec 2026). What they find most: a well-known scholar who is played by a figure on stage, modern things in old
stories, captions that the recogniser misheard.
