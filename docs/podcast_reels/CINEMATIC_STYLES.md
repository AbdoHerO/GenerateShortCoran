# Cinematic styles for the next podcasts: four samples (2026-12-22)

Owner request 2026-12-22: find modern video skills online, then make examples of a new cinematic, story-like style so
that the owner can choose one for **new** podcasts. The published reels keep their five cartoon styles.
**State: waiting for the owner's choice.** The craft itself, written for any session (and for the prophet stories), is in
`docs/CINEMATIC_STORY_SKILLS.md`. `pipeline/cine_demo.py` renders the samples without the guest's voice or words.

## The samples
The same excerpt for all four: the first 20.8 s of `f09` «مطرقة الحداد», the guest's voice, 1080×1920, 30 fps, 22.6 s.

| No. | Style | Page | What it is | Render |
|---|---|---|---|---|
| 1 | `cinematic_25d` | `renderer/cine_cinematic_25d.html` | painted planes, multiplane camera, depth of field, light shafts, embers (Canvas 2D) | 0.41 s/frame |
| 2 | `shadow_play` | `renderer/cine_shadow_play.html` | Arab shadow theatre: translucent cut-leather puppets on a lamp-lit cloth (Canvas 2D) | 0.34 s/frame |
| 3 | `diorama_3d` | `renderer/cine_diorama_3d.html` | a handmade miniature world in real 3D (Three.js, WebGL on the CPU) | 0.57 s/frame |
| 4 | `ink_watercolor` | `renderer/cine_ink_watercolor.html` | ink lines and washes that draw themselves on paper (Canvas 2D) | 0.32 s/frame |

The videos are in `out/cine/<style>/sample.mp4` (git-ignored). Rendering again:
1. Rebuild `out/cine/sample/` (`render_data.json` with `words` in video seconds, `title`, `series`, `credit`, `cover`,
   `duration`; `audio.wav` beside it) from `out/podcast/f09/`.
2. `CHROME_PATH=… node renderer/render.mjs video --page cine_<style>.html --data out/cine/sample/render_data.json --out …`

## What has to be done after the choice
- The samples are **staged by hand for this one story**. A whole podcast needs an engine for the chosen style: a set
  and prop library, characters with reusable actions, a storyboard format and its gate (like `podcast_catalog.json`
  and `podcast_verify.py`), then `podcast_build.py` support.
- Move the captions up. They sit at about y 1430–1580, and the HyperFrames caption guide gives y ≤ 1248 as safe under
  the buttons and text of TikTok and Reels.
- Lower the film grain (the raw files are 21–76 MB for 22 s) and add the brand end card.

## Rules every style keeps
- The hard rules of `STORYBOARD.md` and README §0 and §3: faceless, no act of worship acted out, no Quran text.
- The call to prayer is **light and sound only** (rings of light from a minaret), never a muezzin.
- Nothing may cross the face shape: a headband or turban line there reads as eyes or eyebrows. No hand beside the head
  or ear, apart from the arm that holds a tool. No deep bend that reads as a bow.

## Where the craft comes from
- **HyperFrames** (HeyGen, Apache-2.0, npm `hyperframes`): its skill guides on motion, characters, look, captions and
  vertical video. Only the guides were used. Its command-line tool was not run: it sends usage notes and can ask to
  read the coding tool's sign-in file.
- **Remotion** skill: the most used one; not needed, since our renderer already draws a page frame by frame.
- Rules taken from them: decide the look as numbers first; 3–5 transitions, each with a cause on screen; Arabic titles
  and captions appear word by word, never letter by letter; anticipation, offset body parts and held reactions.
- `renderer/vendor/three/` is Three.js (MIT, licence beside it) with the one add-on that is used.
