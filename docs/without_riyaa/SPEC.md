# « بدون رياء » reels: technical spec (v1)

Owner decisions (2026-12-18):
- grade **صحيح only**;
- sound = **ambience and sound effects only**: no voice, no music, no AI voice;
- subtitles in **English**;
- the hook is **always the HadeethEnc title**;
- Creative Hub platform **`without_riyaa`**, drafts only.
- 2026-12-18 (later): the reels need a **voice-over**. AI-generated Arabic voice is allowed for the narration and for
  the **hadith** text, but **never for the Quran**: Quran is only ever voiced by real reciters (Quran Foundation API),
  and a Quran quotation inside a hadith is never read by the AI. The AI voice reads the HadeethEnc text verbatim with its
  diacritics; every sentence is checked by speech recognition against the text; lines that do not match are
  regenerated, then listed for the owner to listen to before publishing.
- Style direction: real stories like a cartoon movie (series « قصص من السنة »), plus painted parables.
- 2026-12-20: **branding on every reel**: the logo and the Instagram handle **@without_riya2**
  (https://www.instagram.com/without_riya2/), plus a brand end card (logo, HadeethEnc title, Instagram, handle).
  - Parable reels: drawn by the renderer (`renderer/js/parable_core.js`). `parable_prepare.py` puts `brand` in the
    render data.
  - Other reel kinds: `pipeline/brand_reel.py`, which adds a top watermark pill and the `renderer/brand_card.html`
    end card. It keeps `*_unbranded.mp4`.
  - `reel_build.py` picks the right one. A re-rendered reel goes up as « - vN ».

## Accuracy rules (absolute)
1. No religious text is typed or edited. Every hadith, title, benefit, explanation, grade, attribution, reference and
   translation shown comes verbatim from the HadeethEnc API (`data/h_<id>/source.json`). The renderer draws only
   strings that `pipeline/hadith_prepare.py` copied from that file.
2. Only hadiths whose `grade` is exactly «صحيح», and whose text is confirmed in a second source (hadith-api, by book and
   number) by `pipeline/verify_hadith.py`. That script must print PASSED before anything is rendered.
3. The only text not taken from the API is a fixed list of UI labels (`LABELS` in `pipeline/hadith_prepare.py`),
   listed here:
   - «من فوائد الحديث» / "Lessons from the hadith";
   - «شرح الحديث» / "Explanation";
   - «الدرجة» / "Grade";
   - «المصدر: موسوعة الأحاديث النبوية المترجمة» / "Source: HadeethEnc.com";
   - the brand «بدون رياء» / "Without Riyaa".
4. Pictures are symbols only (the motif library): no people, no faces, nothing for Allah, never the Prophet ﷺ in any
   form, nothing literal of the unseen.
   - `fire`, `chains`, `lightning`, `crown`, `coins` and `scales` are not used in v1.
   - A motif is chosen only when its keyword is in the hadith or its explanation. Otherwise the default is `scroll` (a
     narration).

## render_data.json (written by `pipeline/hadith_prepare.py`, read by `renderer/reminder.html`)
```json
{
  "kind": "reminder", "format": "A|B|C", "id": "h2962_A", "fps": 30, "W": 1080, "H": 1920, "duration": 26.4,
  "theme": "ivory|night|dawn",
  "brand": {"ar": "بدون رياء", "en": "Without Riyaa"},
  "cover": {"title_ar": "...", "title_en": "...", "label_ar": "حديث صحيح", "label_en": "Authentic hadith"},
  "cards": [
    {"type": "hook",    "start": 1.0,  "end": 4.6,  "ar": "<title ar>", "en": "<title en>"},
    {"type": "hadith",  "start": 4.6,  "end": 15.0, "intro_ar": "<hadeeth_intro>", "ar": "<rest of hadeeth>", "en": "<hadeeth en>"},
    {"type": "benefit", "start": 15.0, "end": 20.0, "n": 1, "of": 3, "label_ar": "من فوائد الحديث", "label_en": "Lessons from the hadith", "ar": "...", "en": "..."},
    {"type": "explain", "start": 15.0, "end": 24.0, "label_ar": "شرح الحديث", "label_en": "Explanation", "ar": "...", "en": "..."},
    {"type": "source",  "start": 24.0, "end": 27.5, "attribution_ar": "متفق عليه", "grade_ar": "صحيح", "grade_label_ar": "الدرجة",
                        "attribution_en": "Agreed upon", "grade_en": "Authentic", "refs_ar": ["صحيح البخاري (6864)", "صحيح مسلم (1678)"],
                        "credit_ar": "المصدر: موسوعة الأحاديث النبوية المترجمة", "credit_en": "Source: HadeethEnc.com"},
    {"type": "outro",   "start": 27.5, "end": 29.0}
  ],
  "motifs": [{"motif": "river", "at": [4.6], "until": [15.0], "place": "center", "size": "l"}],
  "audio": {"file": "audio_master.wav"}
}
```
- Format **A** (card): hook → hadith → source → outro.
- Format **B** (lessons): hook → hadith → 2–4 benefits → source → outro.
- Format **C** (explanation): hook → hadith → explain → source → outro.
- Frame 0 to 1.0 s is the **cover frame**: title, brand and «حديث صحيح» over the theme picture. `cover.jpg` is cut
  from t = 0.5.
- **Motion:** something must move in every 2-second window. The background drifts, the motif lives, the text cards
  animate in and out, and a progress bar runs.
- Text: Arabic with full diacritics in Scheherazade New (`renderer/fonts`), titles in Aref Ruqaa, English in
  Montserrat. Long text wraps; nothing may leave the safe area (x 70..1010, y 220..1700).

## Sound (`pipeline/sfx.py`, deterministic, no music)
Ambience bed per theme:
- ivory: soft wind;
- night: deep night air;
- dawn: light breeze.

Plus non-melodic effects at card changes (soft whoosh, paper rustle) and a low "thud" on the source card. Loudness
is normalised to −16 LUFS.

## Publishing-status badges (owner request 2026-12-20)
The owner publishes the reels automatically, and a scheduling agent picks them from Creative Hub. Every creative on the
platform `without_riyaa` therefore carries exactly ONE status tag, set by `pipeline/wr_status.py --apply` (run it again
after every upload; it only touches drafts and never changes a creative's status, files, captions or name):

| tag | description prefix | meaning |
|---|---|---|
| `status-ready` | `[READY]` | latest version, ElevenLabs voice + brand, checked: the only creatives that may be scheduled |
| `status-needs-review` | `[NEEDS REVIEW]` | latest version, but the owner must check something first (reason in the text) |
| `status-not-modified` | `[NOT MODIFIED]` | not re-made with the new voice and brand: do not schedule |
| `status-superseded` | `[SUPERSEDED]` | an older version of a reel; the text names the creative to use instead: never publish |

Each creative also gets a « Publishing status » text (Arabic + English) with the reason. The machine-readable list is
`publish/without_riyaa_status.json` (`publish: true` only for `status-ready`). Open owner questions live in
`REVIEW` inside `pipeline/wr_status.py`: remove an entry when the owner clears it, then re-run with `--apply`.
