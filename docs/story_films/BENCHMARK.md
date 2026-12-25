# Benchmark: animated crime, horror and mystery films for the YouTube Videos tab

Researched on 25 December 2026. How to read it:
- **[S]** = a source says it (link given). **[O]** = we observed it ourselves on public listings or preview stills.
- **[J]** = our own judgement, a starting value to test. No source gives that number.
- "Weak evidence" = vendor blog, freelancer page, auto-made summary or a single anecdote.

**Limits.** YouTube blocked our automated watch-page requests as "unusual traffic", so we stopped and did not work around it. **No film was
played: shot length, camera speed and sound of fern and the others were NOT measured.** What we saw: channel listings, search results, and 48 fern
images (12 thumbnails and 36 stills, at about 25/50/75 % of 12 films from 2026).

---
## 1. What the best channels do

### 1.1 fern (the closest reference)
Facts
- Founders of the German channel Simplicissimus with the Dutch essayist Hoog; Blender is the main tool
  ([S, article](https://sigmastory.in/fern-proves-high-end-3d-animation-and-documentaries-are-the-future-of-youtube/), [S, media monitor](https://germany.mom-gmr.org/en/media/socialmedia/outlet/simplicissimus-115035/)).
- Scale: about 60 people, "500 to 1,000 hours" per film, two to four months for animation, music and sound
  ([auto-made summary of fern's own video, weak evidence](https://gist.ly/youtube-summarizer/the-origin-story-of-fern-behind-the-scenes)). We cannot match the
  amount of work, so we copy the decisions, not the detail.
- Length: the 30 newest films run 12:53 to 1:57:16, **median about 29.6 min** [O, [channel](https://www.youtube.com/@fern-tv/videos)].
- A reviewer notes that most films open on a "distinctly animated intro sequence and music" ([S](https://www.pluggedin.com/youtube-reviews/fern/)).

**Correction to our idea of fern: in 2026 its people are not faceless.** [O] Two looks appear in the stills:
- *Plaster mannequin* (jewel-thief film): matte white head with modelled eyes, nose and hair, blank eyes, in real coloured clothes and a real room.
- *Likeness* (most films): skin, painted or real hair, glasses, beard, shallow focus. One film uses a deliberate low-poly look.
- Tutorials call the style "mannequins" ([example](https://www.youtube.com/watch?v=QWn9mwlL-7I), title only, weak evidence). Our faceless figure is **our** choice. It
  removes fern's strongest tool, the face in close-up, so hands, posture, objects and light must do that work.

The look in numbers [O, 15 rendered stills]

| Item | fern | Apply it |
|---|---|---|
| Frame | 2.00:1 inside 16:9 in 12 of 15 (two at 2.35:1, one 2.12:1) | Render 1920×960, black bars 60 px top and bottom |
| Mean brightness | median 64 of 255 | 45–80 for night and interiors |
| Dark area (below 40 of 255) | median 51 % of the picture | 40–60 %, never above 85 % |
| Highlights (95th percentile) | median 177 | At least one small area above 170, or the shot looks muddy |
| Palette | near-black, one warm or red accent, cool or neutral rest | One accent colour per film |
| Light | one hard side or top source, soft rim, black falloff | Section 2, light rules |
| Focus | head or object sharp, room blurred | f/1.8–2.8 look on close shots |
| Size | medium close-up and close-up lead | At least half the shots medium-close or closer [J] |

Honesty devices worth copying [O]: a tiny source credit bottom left on archive pictures, and an **"Abstract visualization"** tag top right when the picture is an
interpretation. Real footage, interviews, laptop screens and photos in a frame are mixed with 3D, so the eye gets a change of material.

Thumbnails [O, 12]: black or very dark ground, **one** object or person, red as the accent in 10 of 12, overlaid text in 6 of 12 and then only **1–3 words** (ROOM 1046, FAT SUIT,
DEADLY), sometimes one arrow or hand-drawn circle. Two show a pool of blood: do not copy that.
Titles [O, 30]: median **6 words, 36 characters**, longest 50. Superlative or paradox plus a concrete noun ("The Unsolved Murder in Room 1046", "The Kid Who Hacked America").

### 1.2 Others [O from listings unless linked]
| Channel | What we saw | Take |
|---|---|---|
| [Llama Arts](https://www.youtube.com/@LlamaArts/videos) | 22 single stories, median 5.3 min; the top items are compilations (55 min 5.2M, 64 min 4.2M views) | Publish singles, then a compilation, each film with its own places |
| [LEMMiNO](https://www.youtube.com/@LEMMiNO/videos) | Mysteries of 17–98 min, sober titles ("The Vanishing of Flight 370", 30M) | Maps, documents and timelines can carry a mystery; the title names the case |
| [Reality-horror channel «واقع مرعب»](https://www.youtube.com/@wa9i3mor3ib) | Narration, 13 films, median 26 min, 0.04–0.9M views, mostly 6–10 years old | Arabic audiences do accept 20–50 min narration |
| Arabic animated horror (14 search results) | 8–28 min, median about 16 min; the best had 28M views (13:40, a school story) | 12–20 min is a normal length; familiar local places win |
| Arabic crime channels | Words broken in titles («قـــ,,ـــتل») | Not needed for non-graphic wording (section 4), hard to read and search [J] |

Wansee, Kaspi, Mr. Nightmare and Horror Stories Animated: not checked, so nothing is claimed about them.

### 1.3 Shot rules for us
1. **Shot length** (15–25 min film): average 6–8 s, normal range 3–14 s, about 8 shots a minute [J]. For comparison: contemporary films about 4 s in their middle acts
   ([S, Cutting](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5256470/)); horror films 15.7 s, or 8.4 s without one outlier, action 4 s ([S, Follows](https://stephenfollows.com/many-shots-average-movie/)).
2. **Rhythm:** hold shots longer in the setup, cut faster into the climax, then lengthen again at the end. Films also darken through the middle and brighten across the climax
   ([S, Cutting](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5256470/)).
3. **Never the same size twice running.** Pattern per scene: place (wide) → person → object or hand → what they see → person again [J].
4. **Change of material** every 45–75 s: map, document, phone screen, floor plan, clock, timeline [J]. An inset is a real object in the 3D place (paper on a desk under a lamp), not a flat slide.
5. **Map:** start high and wide, push to one lit point, draw one route line in the accent colour, at most 3 labels, 5–8 s [J].
6. **On-screen text:** only names of places, dates, times, amounts and one short key phrase; at most 6 Arabic words, 2.5 s minimum, off the lower 12 % (subtitles) [J].
7. **People without faces:** introduce each person with a fixed costume colour, one prop and one posture, and keep them all film long [J]. Show thought through delay: stop, turn
   the head, then act.

---
## 2. Suspense craft as numbers

| Tool | Source says | Rule for a shot |
|---|---|---|
| Bomb under the table | "fifteen seconds of surprise" against "fifteen minutes of suspense"; "whenever possible the public must be informed", except when the surprise is a twist ([S](https://www.futilitycloset.com/2023/12/20/hitchcocks-bomb-theory/), [context](https://www.davidbordwell.net/blog/2013/11/29/hitchcock-lessing-and-the-bomb-under-the-table/)) | If the narrator has already told the danger, show the object **before** the person sees it, return to it 2–3 times, closer each time |
| Clock in the scene | The same passage puts "a clock in the decor" | Put time in the place: wall clock, phone, dusk, a candle getting shorter |
| Slow push-in | "enhancing tension or intimacy"; it works because the camera was still before ([S](https://www.studiobinder.com/blog/different-types-of-camera-movements-in-film/)) | Move 5–12 % of the distance over 6–12 s, ease in and out; the shot before is static [J] |
| Negative and off-screen space | No number found | Person in one third, 50–65 % empty dark on the side they do not watch. Hold 1.5–2 s after they leave. Never draw what is in the dark [J] |
| Motivated light | Light should seem to come from a source in the world ([S](https://www.studiobinder.com/blog/what-is-motivated-lighting-in-film/)) | Name the lamp, window or screen for each shot. No source, no light |
| Low key | Key to fill about 8:1, against 1:1 for high key ([S](https://en.wikipedia.org/wiki/Low-key_lighting)) | Fill = key ÷ 8 in dangerous scenes, ÷ 3 in normal life |
| Practical lamps | No number found | 1–3 in frame, warm 2200–3000 K against a cool room. One may fail once per film, at a story point [J] |
| Day for night | Underexpose about 2 stops ([S](https://en.wikipedia.org/wiki/Day_for_night)) or 2–3 stops, white balance 3200 K, desaturate, more blue ([S](https://www.videomaker.com/how-to/lighting/day-for-night-shooting-shooting-night-scenes-on-a-budget/)) | Exposure −2 to −2.5, saturation ×0.6–0.7, lamps stay warm, sky darker than the ground |
| Haze | No number found | Thin volume, only where a beam crosses the frame. Costly on 4 CPU cores: bake it into the plate or add depth fog in the compositor [J] |
| Lens | Wide 23–35 mm, standard 35–70, telephoto 70–200 ([S](https://www.studiobinder.com/blog/focal-length-camera-lenses-explained/)) | 24–28 lonely places, 35–50 people, 85–100 hands, objects, someone watched from far [J] |
| Dutch tilt | Signals "something is wrong"; 20° feels different from 45°, more is stronger ([S](https://www.studiobinder.com/blog/dutch-angle-shot-camera-movement/)) | 4–8° as a slow roll, 10–15° at most, 1–2 times per film, only at the moment the world breaks [J] |
| Silence before a shock | A lull of "say 15 seconds" or "a brief pause" ([S, sound designer](https://asoundeffect.com/horror-sound-design)); a study argues that silence makes the startle stronger ([S](https://www.sciencegate.app/document/10.3167/proj.2019.130104), abstract only) | Remove layers one by one over 6–15 s, keep one tiny sound (fridge, insects), then 0.5–1 s of nothing. Never cover the voice |
| J-cut / L-cut | J: next scene's sound first. L: last scene's sound stays ([J](https://en.wikipedia.org/wiki/J_cut), [L](https://en.wikipedia.org/wiki/L_cut)) | Default between places: next ambience enters 0.5–1.5 s early (J). After a death or bad news: old ambience stays 1–2 s (L) [J] |

**Violence stays outside the frame:** door closing, light going out, object falling, silence, then the place afterwards without the body [J].
**Jinn and the unseen:** show only effects in this world that the narrator tells (a door, a lamp, a person's reaction), never a shape or a shadow.

---
## 3. Retention

What YouTube itself says
- The key measure "tells you what percentage of your audience still watched your video after the first 30 seconds". It is high when the opening "matched the viewer's expectation of the
  video's thumbnail and title". If the best moments come late, "consider introducing the compelling content earlier" ([S](https://support.google.com/youtube/answer/9314415?hl=en)).
- Titles: "Be accurate", and "put the most important words near the beginning"; "save episode numbers and branding for the end" ([S](https://support.google.com/youtube/answer/12340300?hl=en)).
- Chapters: the first timestamp is 00:00, "at least three timestamps listed in ascending order", at least 10 seconds each ([S](https://support.google.com/youtube/answer/9884579?hl=en)).
- End screen: the last 5–20 seconds, up to four elements; keep the last 20 seconds free for it ([S](https://support.google.com/youtube/answer/6388789?hl=en)).

Weak evidence (tool vendors, and they disagree): 60 %+ still watching at 0:30 is a fair target, 65 %+ strong ([vidIQ](https://vidiq.com/blog/post/increase-audience-retention-youtube/)); others say 40–50 % is solid
and 70 %+ strong ([Uppbeat](https://uppbeat.io/blog/youtube-growth/youtube-analytics/youtube-audience-retention)). **We found no controlled study linking shot length to retention.** Use our own YouTube Studio curves.

Rules [J]
1. **0:00–0:05:** the strongest *picture* of the story (place + object + wrong detail). No logo, no greeting. The cover may be frame 0, but it must already move.
2. **0:05–0:30:** person, place, danger and one open question, cut 2.5–5 s per shot. Series title 2–3 s, only after the question. If the recorded voice opens slowly, use a true line from later in the same
   recording as a cold open, only with the owner's agreement and never changing its meaning.
3. **Re-hook every 2–3 min:** a new question, place, person or proof. Mark them in the storyboard.
4. **Chapters** every 2–5 min, with titles that raise a question and do not give the ending.
5. **Ending:** answer the opening question, last image 4–6 s, then a calm moving plate of 20 s with free space for two videos.

---
## 4. YouTube rules (exact quotes, checked 25 December 2026)

### 4.1 Advertiser-friendly guidelines ([page](https://support.google.com/youtube/answer/6162278?hl=en); they cover title, thumbnail, description and tags too)
- **Can earn:** "Dramatized content depicting non-graphic violence or graphic violence." / "People mourning as a result of a death in scripted content." / "Implied moment of death or severe bodily harm in
  an educational, documentary, journalistic reporting or music video context."
- **Limited ads:** "description of graphic details of tragedies; dramatized content displaying severe and shocking injuries" / "**A documentary on a recent homicide featuring descriptive language of the
  circumstances of death.**" The narration alone can cause this: read each transcript before deciding.
- **No ads:** "Focus on blood, guts, gore, bodily fluids (human or animal), crime scenes or accident photos with little to no context." / "Dramatized shocking elements presented with little context, solely
  with the intent to shock."
- **Suicide, abuse** can earn when: "Non-graphic but descriptive or dramatized content related to domestic abuse, self-harm, suicide, adult sexual abuse, abortion, and sexual harassment."
  ([January 2026 change](https://support.google.com/youtube/answer/9725604?hl=en): "now eligible to earn ad revenue when the context is non-graphic and dramatized"). Child abuse as the main topic stays limited or gets none.
- Title and thumbnail: "References to controversial issues that are non-graphic" can earn; "Graphic depictions of controversial issues in the thumbnail, including real, dramatized, and artistic depictions" is limited.
- **The "7 seconds" rule** on this page concerns profanity and game violence. Keeping violence out of our first 15 s is only our caution [J].

### 4.2 What gets removed or age-restricted
- Instructions: "Instructions that show or tell viewers how to perform activities that are meant to kill or severely harm others" are not allowed ([page](https://support.google.com/youtube/answer/2801964?hl=en)). Never show a method,
  dose, tool preparation or how police were deceived, step by step.
- Suicide, YouTube's own advice: "Do not use sensationalist language or dramatic visuals." / "Provide context, but avoid discussing how the victim died by suicide. Do not mention the methods or locations." / "Include
  information and resources for suicide and self-harm prevention" in the video and the description ([page](https://support.google.com/youtube/answer/2802245?hl=en)).
- Drama: not allowed "where the viewer is not given enough context to understand that the footage is dramatized or fictional". Helpful: "Generally, we do not remove dramatized violence when the content or metadata lets us
  know that the content is fictional, or when it's apparent from the content itself, such as with animated content or video games." ([page](https://support.google.com/youtube/answer/2802008?hl=en))
- **Occult, jinn, curses:** the words occult, supernatural, witchcraft and curse do not appear on any of the four pages above. The shock, harm and misinformation rules still apply. Show no ritual as a recipe [J].

### 4.3 Reused and inauthentic content ([page](https://support.google.com/youtube/answer/1311392?hl=en))
- 15 July 2025: "We are also renaming this policy from “repetitious content” to “inauthentic content.”"
- 16 July 2026: split into three groups ([TechCrunch](https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/)). The page now names "Generic or Repetitive Content", "Unsatisfying or Off-putting Content" and
  "AI Personas Related to Sensitive Topics".
- Not allowed: "Image slideshows, templated storylines, or scrolling text with minimal or no narrative" / "Content that repeatedly uses disturbing themes (such as violence or loss) without building a cohesive narrative" / "realistic
  visuals tricking viewers into believing a fake celebrity death or natural disaster has occurred".
- Allowed: "Same intro and outro for your videos, but the bulk of your content is different" / "Content with a cohesive storyline that doesn't rely solely on shock value".
- **Biggest risk for us, the narration belongs to somebody else.** "Taking someone else's content, making minimal changes, and calling it your own original work would be a violation … **This policy applies even if you have permission from
  the original creator.**" Not allowed: "Content uploaded many times by other creators" and "Content that exclusively features readings of other materials you did not originally create". The judgement covers the **whole channel**.
- What helps: "Edited footage with audio and visual effects on top … that demonstrates substantive editing", and content where the creator "explains how the creator added to the content". So: new places and staging for each film,
  own sound design, a description line on how the film was made, the storyteller's credit, and written permission.

### 4.4 AI disclosure ([page](https://support.google.com/youtube/answer/14328491?hl=en), now "Disclosing use of GenAI content")
- To disclose: content that "Makes a real person appear to say or do something they didn't do", "Alters footage of a real event or place", "Generates a realistic scene that didn't actually occur". Example: "Making it look like a real person has
  been arrested or imprisoned".
- Not needed: "Using an AI-generated or altered animation of a missile in a fully animated video". Also: "Disclosing AI content alone won't limit a video's audience or impact its eligibility to earn money."
- YouTube may add the label itself (its own tools, C2PA metadata, or its detection). In most cases it can be corrected in Studio.
- Our reading [J]: a Blender render with faceless figures and no generative AI does not need the "AI use" answer Yes. Answer **Yes** if any realistic picture, scene or voice is AI-made, or in doubt. In every true story, show
  «إعادة تمثيل بالرسوم المتحركة» in the first 30 s and in the description.

### 4.5 Content ID ([page](https://support.google.com/youtube/answer/2797370?hl=en))
- "When a video is uploaded to YouTube, it's automatically scanned by Content ID." A match "Blocks a video", "Monetizes the video by running ads against it" or "Tracks the video's viewership statistics", possibly by country. A storyteller or their network may have registered the
  audio, and new pictures do not prevent an audio match. Upload **private first**, wait for the checks, and keep the written permission ready for a dispute.

---
## 5. Free assets (tested with plain curl from this machine, no login)

| Asset | Licence | Direct URL that answered 200 | Formats |
|---|---|---|---|
| **Mesh2Motion** animations and people (`idle-lantern`, `walk-cautious`, `walk-stealth`, `knock`, `open-door`, `laytoidle`, `sleeping`, `sitting-idle`, `sitting-writing`, `sit-ground-crying`, `idle-talkingphone`, `driving`; `mannequin-female`) | Art CC0, code MIT ([README](https://raw.githubusercontent.com/Mesh2Motion/mesh2motion-app/main/README.md)) | `https://app.mesh2motion.org/assets/human/animations/idle-lantern.glb`, `…/assets/human/model.glb`, `…/assets/human/variations/mannequin-female.glb` | GLB |
| **Quaternius** Universal Animation Library 1 and 2 | CC0 ([1](https://quaternius.com/packs/universalanimationlibrary.html), [2](https://quaternius.com/packs/universalanimationlibrary2.html)) | `https://opengameart.org/sites/default/files/universal_animation_librarystandard.zip` (14.5 MB), `…/universal_animation_library_2standard.zip` (10 MB) | Opened zip 1: one GLB (6.7 MB) and two FBX, plus the licence |
| Quaternius Universal Base Characters (6 bodies, 20 hairstyles, same rig family) | CC0 ([page](https://quaternius.com/packs/universalbasecharacters.html)) | **None found:** itch.io answered 403, a person must click once | FBX, OBJ, Blend, glTF |
| **MakeHuman / MPFB** system assets, skins, suits, hair, poses | Core assets CC0 ([licence](https://static.makehumancommunity.org/about/license.html)); some packs are CC-BY ([list](https://static.makehumancommunity.org/assets/assetpacks.html)) | `https://files.makehumancommunity.org/asset_packs/makehuman_system_assets/makehuman_system_assets_cc0.zip` (281 MB); pattern `…/asset_packs/<name>/<name>_cc0.zip` with skins01, suits01, hair01, poses01, poses02 | MakeHuman files, need MPFB |
| **CMU mocap** as BVH | "free for use in research and commercial projects worldwide"; the converter adds no limits ([text](https://raw.githubusercontent.com/una-dinosauria/cmu-mocap/master/READMEFIRST.txt)) | `https://raw.githubusercontent.com/una-dinosauria/cmu-mocap/master/data/002/02_01.bvh` | BVH, 120 fps. CMU's own site answered 503. Avoid the 4TU FBX copy: a search listing shows CC BY-NC |
| **Poly Haven**: 522 models, 1,087 HDRIs | CC0 ([page](https://polyhaven.com/license)) | List `https://api.polyhaven.com/assets?t=models`; links `https://api.polyhaven.com/files/<id>`; HDRI `https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/2k/moonless_golf_2k.hdr` | blend, glTF, FBX, USD, HDR, EXR, JPG |
| **ambientCG** materials | CC0 ([page](https://docs.ambientcg.com/license/)) | `https://ambientcg.com/get?file=Plaster001_2K-JPG.zip`; list `https://ambientcg.com/api/v2/full_json?type=Material&q=plaster` | JPG/PNG PBR zips |
| **Blender demo files** | Differs per file; licence page answered 403, so **check before use** ([page](https://www.blender.org/download/demo-files/)) | Folder `https://download.blender.org/demo/cycles/` (`loft.blend`, `flat-archiviz.blend`, `lone-monk_cycles_and_exposure-node_demo.blend`) | blend |
| **Kenney** sounds, kits | CC0, no credit needed ([page](https://kenney.nl/support)) | None confirmed: after a few requests the site answered 403. Download by hand | zip (OGG, GLB, FBX) |
| **Sonniss GDC** sounds | Own licence, not CC0: commercial use, no credit, synchronisation with films allowed; no selling of the raw sounds; **no AI training** ([text](https://archive.org/download/sonniss-gdc-2026-game-audio-bundle-normalized/License_djvu.txt)) | List `https://archive.org/metadata/sonniss-gdc-2026-game-audio-bundle-normalized`, files `https://archive.org/download/<id>/<path>` (an unofficial copy; the official site refused our tool) | WAV, FLAC, MP3, 12 GB: take single files |
| **Freesound** | Per sound: CC0, BY or BY-NC ([FAQ](https://freesound.org/help/faq/)). Take only CC0 | Original files need a login (OAuth2, [docs](https://freesound.org/docs/api/authentication.html)) | WAV, FLAC and others |
| Smithsonian 3D | CC0 items may be used commercially, other rights can remain ([FAQ](https://www.si.edu/openaccess/faq), read as a search excerpt) | Not tested | GLB, OBJ |
| Sketchfab CC0 | Shown per model | Not tested; we expect a login to be needed | glTF, GLB |

Useful Poly Haven ids [O]
- Night HDRIs: `narrow_moonlit_road`, `cobblestone_street_night`, `courtyard_night`, `modern_buildings_night`, `night_bridge`, `creepy_bathroom`, `metro_noord`.
- Props: `Lantern_01`, `desk_lamp_arm_01`, `caged_hanging_light`, `ClassicNightstand_01`, `Television_01`, `cassette_player`, `ceiling_fan`, `exterior_aircon_unit`, `drawer_cabinet`.

Rules: keep a `credits.json` (file, URL, licence, date); save the licence text with the file; no `psx-killer`, zombie or monster variation from Mesh2Motion; no real brand, face or number plate in a texture.

---
## 6. Skills and repos worth learning from (read only; nothing was installed or run)

| Repo | Licence | Take this |
|---|---|---|
| [EL4CTEO/blender-skills](https://github.com/EL4CTEO/blender-skills) | MIT | **The best match:** headless tools, camera framing check over all frames (safe area, `min-fill`, "tightest frames"), retargeting, weather, asset checks, clear exit codes |
| [princeton-vl/infinigen](https://github.com/princeton-vl/infinigen) | BSD-3 | Procedural rooms (its "Indoors" part): ideas for furnished homes without hand placing |
| [DLR-RM/BlenderProc](https://github.com/DLR-RM/BlenderProc) | GPL-3 | Script pattern: load scene, set lights, sample cameras, render many. Read for ideas, do not copy code |
| [makehumancommunity/mpfb2](https://github.com/makehumancommunity/mpfb2) | Several, see its LICENSE | Building varied bodies from Python: age, weight, height |
| [CloudAI-X/threejs-skills](https://github.com/CloudAI-X/threejs-skills) | MIT | Animation mixer, clip tools, glTF loading, post-processing for the WebGL2 layer |
| [three.js skinning example](https://github.com/mrdoob/three.js/blob/dev/examples/webgl_animation_skinning_blending.html) | See the repo | Cross-fading idle, walk and run: the base for people who do not slide |
| [badgids/Story-Film-Skills](https://github.com/badgids/Story-Film-Skills) | Apache-2.0 | Long films: stable scene and shot ids, one sequence at a time, continuity checks between far scenes. Ignore its AI video parts |
| [guia-matthieu/clawfu-skills, sound-design-film](https://skills.sh/guia-matthieu/clawfu-skills/sound-design-film) | MIT (listing) | Sound planned as a cue sheet: voice first, then story sounds, ambience, small body sounds |

---
## 7. The ten decisions to apply first [J]
1. Picture 2:1 inside 16:9, one accent colour per film, 40–60 % of the frame dark, always one real highlight.
2. Average shot 6–8 s; first 30 s cut at 2.5–5 s; no two shots of the same size in a row.
3. Every light has a visible or named source; 8:1 in danger, 3:1 in normal life.
4. Static shot, then slow push: that contrast makes the tension, not constant movement.
5. Show the danger to the viewer before the person sees it, unless it is the final twist.
6. Violence happens outside the frame and is told by sound, light and the empty place.
7. J-cut between places; remove sound layers before a shock.
8. A map, document or object insert every 45–75 s, as a real object in the 3D world.
9. «إعادة تمثيل بالرسوم المتحركة» in every true story; no suicide method or place; no crime method.
10. Written permission and credit for each narration, private upload first, new places for each film so that the channel never looks made from a template.
