---
name: story-films
description: Make long 16:9 story films for YouTube (true stories, horror, crime, history, comic, never political) from a recorded Arabic voice-over in the GenerateShortCoran repo, with real 3D places (Blender), live 3D faceless actors, cinematic light, sound design and no running captions. Use it when the owner sends recordings of stories, asks for a desktop / YouTube story film, or wants to change, build or publish one of the films k01, k02 ….
---

# Story films (16:9, 3D)

A recording becomes one film: the original voice (music under it removed), about 6–8 s a shot, places drawn by Blender, people and
things drawn live in them. Everything runs on this machine; no paid generator.

**Read in this order:** `docs/story_films/DIRECTION.md` (rules, how to tell, the file format, checks) → `docs/story_films/ENGINE.md` (how
the pictures are made) → `docs/story_films/BENCHMARK.md` §7 (what works on YouTube) → an example: `pipeline/film3d/films/k02.py`.
State, open questions and how to resume: `docs/story_films/STATUS.md`. Actors, movements, licences: `docs/story_films/ASSETS.md`.

## The way of one film
1. **Listen:** `pipeline/podcast_transcribe.py <project>` (local, free) → read it all → decide the cuts (DIRECTION §1) and the hook.
2. **Voice:** `pipeline/film3d/voice.py` cleans it (`clean`) and cuts it (`Cut`); the words are never changed.
3. **Places:** one file per place in `pipeline/film3d/sets/` with 2–4 views; look with `lk.sh <set> <view…>` (`--clay` = forms only), then
   `bake.py add <set>`: one waiting line, 1–5 minutes a view.
4. **Script:** `pipeline/film3d/films/k<nn>.py` (`Shot`, `Actor`, `Thing`, `Pic`, `Cam`, texts, sounds).
5. **Check and look:** `build.py check k<nn>`, `build.py sheet k<nn> out.jpg --per 1` → look at every shot, correct.
6. **Build:** `build.py voice`, `build.py frames --jobs 3` (about 1 s of work a frame), `build.py join`.
7. **Second pair of eyes:** an independent agent looks at the finished film; then black/frozen frames, borders and sound are measured.
8. **Creative Hub draft** with cover, preview and review sheet; ledger; commit; tell the owner what was cut and why.

## Never
- Jinn, devils, ghosts, angels or anything of the unseen drawn; Quran as a caption; an act of worship or a ritual staged; method of
  sorcery, crime or hacking; gore; politics; private names on screen; a person with a face; a woman without modest cover.
- A static moment longer than 2 s; more than one strong shock in 2 minutes; the teller shown.
- Music with words, or music at all under the voice; a burned caption for the running speech.
- The recording, transcript or the link of the owner's folder in the repo (it is public).
