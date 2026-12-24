# The cinematic podcast engine

Owner request 2026-12-23: new podcasts in the first three cinematic styles (`cinematic_25d`, `shadow_play`,
`diorama_3d`). One storyboard format, one core, three drawing backends.

| File | What it owns |
|---|---|
| `renderer/cine.html`, `renderer/js/cine/core.js` | storyboard timeline, film shots, focus, slowed clock, transitions, particles, captions, labels, icons, cover, grain |
| `renderer/js/cine/style_25d.js`, `style_shadow.js`, `style_3d.js` (and helper files `<style>_*.js`) | the picture: sets, people, props, light, moods |
| `renderer/js/cine/catalog.json` | the only names a storyboard may use |
| `renderer/js/cine/style_debug.js` | the smallest example of a backend |
| `pipeline/cine_test.py <story, sets, props, people or moods> <style> --frames` | test films and contact sheets without voice or words |

## 1. World and camera
- `x` 0–1080 is the stage width (540 = centre). `y` is the height above the floor in px. A standing man is 540 px tall
  (`K.CHAR_H`); children are 0.64 of that. `depth`: 0 = the actors' lane, positive = farther (1 is about a step back, 6 is
  the far background), negative = nearer than the actors (blurred foreground).
- `v.cam = {x, y, z, side, pitch, depth}`: the point looked at, the zoom (`wide` 1, `full` 1.22, `medium` 1.62, `close`
  2.35, `detail` 3), `side` −1..1 (a sideways camera offset: use it for parallax or for the yaw), `pitch` −1 low angle,
  1 high angle. In a wide shot the floor is at screen y about 1200 (`DROP` lowers every framing by 112 px).
- `K.project(v, x, y, depth)` is the flat projection. A backend with its own camera exports `project(v, x, y, depth)`
  returning `{x, y, k}` in screen px, so that icons stay on the heads.
- **Captions are drawn by the core at y 1244–1364.** Below y 1400 the apps put names, captions and buttons: fill it with ground,
  foreground shapes and darkness, never with something the viewer must see.

## 1b. Two windows on one stage (portrait reel and desktop film)
- `render_data.format: "wide"` = 1920×1080. The stage, the scale and all coordinates stay those of the portrait frame; only the **window** differs:
  portrait shows x 0–1080, y 0–1920; desktop shows x −420–1500, y 300–1380. `VIEW` (exported by `core.js`, also `K.V`) =
  `{wide, x0, y0, x1, y1, w, h, cap}` is filled before a backend is imported, so module constants may depend on it.
- Contexts made with `K.stageCtx(canvas)` (and the `g` given to `draw`) shift every `setTransform` by the window's origin: draw in stage coordinates.
- A backend must fill the whole window in every set and shot, and leave portrait pixel-identical when it changes something for desktop.
- `render_data.map = [[film s, story s, length s], …]`: a reel cut out of a longer story; scenes, beats and captions stay in story time, each cut is
  a short dark dip.
- `render_data.brand.mark` = path of the watermark picture, drawn by the engine. `render_data.card = {data, duration}`: the brand end card
  (`renderer/brand_card.html`, also in desktop format), added by `renderer/tales_render.mjs`.

Story additions to the core: a prop with `on: "head" | "shoulder"` and a holder stands in the stage at that height above the person (all backends draw it like any
free prop); `drop` then lets it fall. `scene.variant` reaches the backend as `v.variant`. Caption words may carry `br` (last word of a line): the lines are chosen by
`tales_common.break_lines` (no single words, no hanging negation or preposition); without `br` the old greedy rule applies, so older films stay the same.

## 2. Backend contract
```js
export default {
  sets: ['home', …],                      // every set of the catalogue it can draw (all of them)
  LOOK: { accent, ink, plate, call, mote, bird, sweep, cover, good, bad },   // colours the core uses (hex; plate may be rgba)
  CAP: { ink, key, plate, edge, radius }, // caption colours (optional: px, font)
  POST: { grain, vignette },              // 0..0.12, 0..0.7
  capPlate(ctx, cx, cy, w, h, alpha) {},  // optional: draws the plate behind captions and labels
  async init(K, D, scenes) {},            // K = toolkit of core.js; prepare textures, layers, meshes once (lazily per set used)
  draw(g, S, v) {},                       // draw the whole world of view v on the 2D context g (1080×1920)
  project(v, x, y, depth) {},             // optional, see above
  fx: { rain(g, v, e) {} },               // optional: replaces one of the core's particles (e = 0..1)
};
```
`draw` must be a **pure function of `v`**: no `Date`, no unseeded random, nothing kept from the previous frame (caches of
finished textures are fine). During a transition it is called twice in one frame, for two different scenes.

`v` contains:
- `t` (clip time) and **`tau` (world time)**. Everything airborne or alive in the world (fire, water, cloth, dust, light
  flicker) uses `tau`, so that the `slow` beat freezes it.
- `cam`, `shot`, `focus = {depth, k}`: blur what is far from `focus.depth`, more when `k` (0..1) is high.
- `light` 0..1.3: the level of the set's own light. `mood`: weights 0..1 of day, warm, cold, night, dim, dusk, dawn, gray.
  **Every set must look right in every mood**: the mood sets the hour, the colour and the strength of the light. `cold`
  and `gray` are for distance or a wrong idea, `warm` and `dawn` for good endings.
- `set`, `variant`, `extras` (0–4 passers-by far behind, optional to draw).
- `props`: `{id, kind, x, y, depth, s, dir, state, alpha, holder}`, farthest first. A prop with a `holder` is drawn in
  that person's hand. `v.byId[id]`.
- `actors`: `{id, kind, look, x, depth, dir, flip, h, ks, alpha, walking, run, phase, sit, seatH, pose, talk, gesture, two,
  held, seed}`, farthest first. `flip` goes from dir to −dir during a turn.
- `pose`: the joint angles of `renderer/js/puppet.js`, in radians. Limbs: 0 hangs straight down, positive swings forward;
  elbow and knee: positive = bent. `aNear/eNear` near arm, `aFar/eFar` far arm, `tNear/kNear/tFar/kFar` legs, `lean`,
  `head`, `nod`, `bob` (px of a 290 px figure), `shrug`, `drop` (how far the hips sank when sitting, in the same px).
  `K.hands(pose)` gives both hand points in the 290 px figure's units, from the feet, facing right.
- `waves`: the call to prayer (`{x, y, k}`), drawn by the core unless the backend sets `ownWaves: true`.

**All props must work.** The common ones deserve a drawing made for the style. For the others adapt the old catalogue:
`K.oldProp(g, kind, state, t, skin, dir, inHand)` draws any prop at the origin (up is −y); pass it through the style's
material (for example: draw it on an offscreen canvas, then relight it, or multiply it over the lit cloth, or put it as a
texture on a card in the 3D set).

## 3. Quality bar
The three samples (`docs/cinematic/four_styles.jpg`, `renderer/cine_<style>.html`, `renderer/js/cine_<style>*.js`) are the
look to reach; reuse their code by copying what you need into the new files. `docs/CINEMATIC_STORY_SKILLS.md` §4 is the craft.
- Depth in every set: something near and blurred, the actors' lane, a middle, a far background, and a light with a source.
- People must have weight: feet on the ground, contact shadows, cloth, a clear silhouette in every gesture. Two people side
  by side must be easy to tell apart (`look` 1–4: robe colour and headwear; boys and girls smaller).
- Speed: about 0.35 s per frame or less for one finished frame (1080×1920) on this machine.

## 4. Hard rules
- **Faceless always**: no eyes, mouth, nose or eyebrows; no line, band, seam or shadow across the face shape.
- Women and girls wear an abaya and hijab. No contact between a man and a woman.
- No text anywhere in the sets (blank boards, blank signs, blank screens). A crescent only on mosque architecture.
- Nothing religious is depicted: no prophet, Companion, angel or unseen thing; nobody prays.
- The files type no Arabic or English sentence.
