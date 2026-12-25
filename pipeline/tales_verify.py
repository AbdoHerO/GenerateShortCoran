"""Gate for the storyboard of a true story (docs/podcast_reels/STORIES_PRODUCTION.md). Must print PASSED before a build.

  tales_verify.py <story> [<story> ...]

All the checks of podcast_verify.py (names of the catalogue, beats, framings, titles, labels, handshakes, project rules),
in story time, and those of a long film and of its reel: scenes that change, places that vary, a reel of at most 175 s
whose cuts fall in silences between two words, captions that say no line of the Quran. Never weaken a check to make a
storyboard pass: fix the storyboard.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "pipeline"))
import podcast_common as PC  # noqa: E402
import podcast_verify as PV  # noqa: E402
import tales_common as T  # noqa: E402

SCENE_MAX = 24.0                                  # s
# things that only the miniature style can build, and those with several looks
ONLY_3D = ("bucket", "packet", "puddle", "salt", "flood", "litter", "spill", "dough", "building", "crane", "helmet", "hen", "coop", "train",
           "fly", "pocket_watch", "screws", "glue_pot", "musket", "stone_hut", "finjan", "plank_door")
ONLY_25D = ("donkey", "house_front")
LOOK_3D = {"musket": ("wrapped",), "bucket": ("copper",), "building": ("house", "block", "tower"), "hen": ("hen", "chick")}


def film(sb, dur, ws, other, E):
    sc = sb.get("scenes", [])
    for i, s in enumerate(sc):
        t1 = sc[i + 1]["at"] if i + 1 < len(sc) else dur
        if t1 - s["at"] > SCENE_MAX: E(f"scene {i} at {s['at']} lasts {t1 - s['at']:.0f} s (max {SCENE_MAX:.0f}): the picture must move on")
        for b in s.get("beats", []):
            if b.get("do") == "enter" and b.get("from") not in ("left", "right"): E(f"scene {i}: enter without from left|right at {b.get('at')}")
            if b.get("do") == "hug":
                ka, kb = (sb["cast"].get(b.get(k), {}).get("kind") for k in ("who", "with"))
                if not ka or not kb: E(f"scene {i}: hug at {b.get('at')} needs who and with")
                elif "boy" not in (ka, kb) and "girl" not in (ka, kb) and (ka in PV.FEMALE) != (kb in PV.FEMALE): E(f"scene {i}: a man and a woman never touch (hug at {b.get('at')})")
            if b.get("do") == "exit" and b.get("to") not in ("left", "right"): E(f"scene {i}: exit without to left|right at {b.get('at')}")
        for who, c in s.get("cast", {}).items():
            if not (isinstance(c, dict) and "ride" in c): continue
            m = next((p for p in s.get("props", []) if p.get("id") == c["ride"]), None)
            if not m or m.get("kind") != "donkey" or sb.get("style") != "cinematic_25d": E(f"scene {i}: {who} rides {c['ride']!r}: only a donkey of the same scene, in the 2.5D style")
            elif abs(c.get("x", 540) - m.get("x", 540)) > 60: E(f"scene {i}: {who} rides {c['ride']}: his x is the donkey's x - 10")
            if any(b.get("who") == who and b.get("do") in ("walk_to", "run_to", "enter", "exit", "sit", "stand", "crouch", "lie") for b in s.get("beats", [])): E(f"scene {i}: {who} rides for the whole scene: move the donkey, not him")
        gone = {}
        for b in sorted(s.get("beats", []), key=lambda b: b.get("at", 0)):
            if b.get("do") == "exit": gone[b.get("who")] = b.get("at")
            elif b.get("do") == "enter": gone.pop(b.get("who"), None)
            elif b.get("who") in gone: E(f"scene {i}: {b['who']} left at {gone[b['who']]} and is invisible at {b.get('at')} ({b.get('do')}): bring him back with enter")
        for p in s.get("props", []):
            k, look, text = p.get("kind"), p.get("look"), p.get("text")
            if (k in ("censer", "handbag", "truck") or look and k not in LOOK_3D or text) and sb.get("style") != "cinematic_25d": E(f"scene {i}: {k}: censer, handbag, truck, \"look\" and \"text\" exist only in the 2.5D style")
            if k in ("mail_coat", "mudbrick", "date", "royal_cloak", "coal", "mizmar", "pick") and sb.get("style") != "shadow_play": E(f"scene {i}: {k} exists only in the shadow style")
            if k in ONLY_25D and sb.get("style") != "cinematic_25d": E(f"scene {i}: {k} exists only in the 2.5D style")
            if k in ONLY_3D and sb.get("style") != "diorama_3d": E(f"scene {i}: {k} exists only in the miniature style")
            if k == "moon" and sb["clip"][0] == "j" and sb.get("style") == "cinematic_25d": E(f"scene {i}: moon: the night sky of the places has its own moon, two would hang there")
            if k in LOOK_3D:
                if look is not None and look not in LOOK_3D[k]: E(f"scene {i}: {k}: look is one of {', '.join(LOOK_3D[k])}")
                if not (isinstance(p.get("count", 1), int) and 1 <= p.get("count", 1) <= 8): E(f"scene {i}: {k}: count is 1..8")
            elif look is not None and (k, look) not in (("door", "iron"), ("door", "old"), ("book", "bundle")) and not (k == "car" and look in ("taxi", "white", "red", "black")) and (k, look) != ("truck", "camel"): E(f"scene {i}: {k}: \"look\" is only \"iron\" or \"old\", for a door, bundle, for a book, taxi, white, red or black, for a car, and camel, for a truck")
            if text is not None and (k != "contract" or not re.fullmatch("[0-9]{1,4}", str(text))): E(f"scene {i}: {k}: \"text\" is a number of 1 to 4 digits, for a contract")
        # people on stage at once: each needs room to be seen
        xs = sorted((c.get("x", 540), k) for k, c in s.get("cast", {}).items() if not c.get("hidden"))
        for (a, ka), (b, kb) in zip(xs, xs[1:]):
            if b - a < 90 and abs(s["cast"][ka].get("depth", 0) - s["cast"][kb].get("depth", 0)) < 0.5: E(f"scene {i}: {ka} and {kb} stand on the same spot (x {a}, {b})")
    sets = [s.get("set") for s in sc]
    need = min(6, 2 + int(dur // 45))
    if len(set(sets)) < need: E(f"only {len(set(sets))} different places for {dur:.0f} s, need {need}")
    for t, a, b in sb.get("caption_fix_at", []):
        near = [w for w in ws if abs(w["s"] - t) < 0.35 and w["w"].strip(".،؟?! ") == a]
        if not near: E(f"caption_fix_at: «{a}» is not heard at {t}")
        # one place, the same word: at most 2 letters differ (a missing space between two words is not a letter)
        if PV.DIAC.search(b) or PC._ed(PV.norm(a), PV.norm(b)) > 2: E(f"caption_fix_at {a} -> {b}: only the spelling of the same word")
    last = -1
    for a, b, text in sorted(sb.get("caption_text", [])):
        old = [w for w in ws if a - 0.02 <= w["s"] < b - 0.02]
        heard = " ".join(w["w"] for w in old)
        second = " ".join(w["w"] for w in other if a - 0.12 <= w["s"] < b - 0.12)
        if not old or b - a > 9 or a < last - 1e-6: E(f"caption_text [{a}, {b}]: no words there, longer than 9 s, or two ranges overlap"); continue
        last = b
        if PV.DIAC.search(text) or not text.strip(): E(f"caption_text at {a}: no diacritics, not empty")
        d = min(T.unlike(heard, text), T.unlike(second, text) if second else 1)
        if d > 0.45: E(f"caption_text at {a}: «{text}» does not sound like what was heard («{heard}»" + (f" / «{second}»" if second else "") + f", {d:.0%} different, max 45 %): only the words that were spoken")


def reel(sb, dur, ws, E, cut=None):
    if sb.get("sound"):                                                            # HORROR_STORYBOARD.md, section 5
        import tales_sound as S
        for x in S.check(sb["sound"], dur): E(x)
    if sb.get("only") == "wide": return                                            # a long desktop film without a reel
    R = sb.get("reel") or {}
    keep = R.get("keep")
    if not keep:
        if dur > T.REEL_MAX: E(f"the story lasts {dur:.0f} s: give a reel (\"reel\": {{\"keep\": [[a, b], ...]}}) of at most {T.REEL_MAX:.0f} s")
        return
    last = -1
    for a, b in keep:
        if not (0 <= a < b <= dur + 0.05) or a < last - 1e-6: E(f"reel part [{a}, {b}] is outside the story or not in order"); return
        if b - a < 1.5: E(f"reel part [{a}, {b}] is shorter than 1.5 s")
        for x in (a, b):
            hit = next((w for w in ws if w["s"] + 0.04 < x < w["e"] - 0.04), None)
            if hit and 0.05 < x < dur - 0.05: E(f"reel cut at {x} is inside the word «{hit['w']}» ({hit['s']}-{hit['e']})")
        last = b
    parts, heard = T.reel_parts(sb), R.get("cut_heard") or []                     # where the film is really cut: the voice must be quiet there
    names = {round(x, 2) for p in keep for x in p}
    for k, v in (R.get("cut_at") or {}).items():
        if round(float(k), 2) not in names: E(f"reel cut_at {k}: `keep` has no such time")
        elif abs(float(k) - v) > 0.41: E(f"reel cut_at {k} -> {v}: more than 0.4 s away")
    for (a, b), nxt in zip(parts, parts[1:] + [[dur + 1, 0]]):
        if b - a < 1.4 or nxt[0] < b - 1e-6: E(f"reel part [{a}, {b}]: cut_at makes it too short or puts it over the next part")
        for x in (a, b) if cut else ():
            level, lo, hi = cut
            if 0.1 < x < dur - 0.1 and x not in heard and level(x) > lo + 0.45 * (hi - lo):
                E(f"reel cut at {x} is in the voice ({level(x):.0f} dB; quiet is {lo:.0f}): run tales_cuts.py, or listen to it and list it in reel.cut_heard")
    n = sum(b - a for a, b in parts)
    if n > T.REEL_MAX: E(f"the reel lasts {n:.0f} s, max {T.REEL_MAX:.0f}")
    if n < 25: E(f"the reel lasts only {n:.0f} s")
    th = R.get("thumb_at")
    if th is not None and not 0 <= th < dur: E(f"reel thumb_at {th} outside the story")
    ti = R.get("title")
    if ti and not 2 <= len(ti.split()) <= 4: E(f"reel title must be 2-4 words: {ti!r}")


def verify(sid):
    project, clip = T.story(sid)
    dur = T.duration(clip)
    try:
        sb = T.board(project, sid)
    except Exception as e:
        return [f"storyboard unreadable: {e}"], []
    ws, name = T.raw_words(project, clip)
    errs, warns = PV.verify(sid, project, (dur, [w["w"] for w in ws], name))
    notices = clip.get("notices") or []                           # clips.json: an honest note of the editor («الحوار بأبيات قصيدة»), shown word for word
    for i, sc in enumerate(sb.get("scenes") or []):
        labels = [str(b.get("text", "")) for b in sc.get("beats", []) if b.get("do") == "label"]
        free = {w for x in labels if x in notices for w in x.split()} - {w for x in labels if x not in notices for w in x.split()}
        errs = [e for e in errs if not any(e == f"scene {i}: label word not in the transcript: {w}" for w in free)]
    if "السيرة" in (clip.get("series") or ""):                     # the title of a Sira story over any person reads as one of its people: the cover shows none
        for th in {sb.get("thumb_at"), (sb.get("reel") or {}).get("thumb_at")} - {None}:
            sc = [s for s in sb.get("scenes") or [] if s["at"] <= th + 1e-6]
            if sc and sc[-1].get("cast"): errs.append(f"cover at {th}: a Sira story opens on a picture without people")
        if sb.get("thumb_at") is None: errs.append("a Sira story needs thumb_at, on a picture without people")
    if sb.get("scenes"):
        film(sb, dur, ws, T.other_hearing(project, clip), errs.append)
        reel(sb, dur, ws, errs.append, T.cut_levels(project, clip) if (sb.get("reel") or {}).get("keep") else None)
    if name != "pass2":
        warns.append("words are from the fast first pass: transcribe the story accurately before building")
    return errs, warns


if __name__ == "__main__":
    bad = 0
    for sid in sys.argv[1:]:
        errs, warns = verify(sid)
        for w in warns: print("  warn:", w)
        for e in errs: print("  FAIL:", e)
        print(f"{sid} " + ("PASSED" if not errs else f"FAILED ({len(errs)})"))
        bad += bool(errs)
    sys.exit(1 if bad else 0)
