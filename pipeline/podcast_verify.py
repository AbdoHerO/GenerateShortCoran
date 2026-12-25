"""Gate for a podcast-reel storyboard (docs/podcast_reels/STORYBOARD.md). Must print PASSED before a build.

  podcast_verify.py <clip>          (the project is found from the clip id)

Checks: schema; every name exists in renderer/js/podcast_catalog.json; style; title; emphasis and label words come
from this clip's transcript; counters are digits; scene count, beat density (a beat at least every 3.2 s), prop
variety; times inside the clip; no man-woman handshake; women only as woman/elder_woman/girl. Never weaken a check
to make a storyboard pass: fix the storyboard.
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "pipeline"))
CAT = json.loads((ROOT / "renderer" / "js" / "podcast_catalog.json").read_text(encoding="utf-8"))
CINE_CAT = json.loads((ROOT / "renderer" / "js" / "cine" / "catalog.json").read_text(encoding="utf-8"))
HAND_PROPS = {"misbaha", "phone", "book", "cup", "money", "gift", "contract", "key", "ball", "bag", "balloon", "lightbulb", "heart", "crown", "glass",
              "toolbox", "dallah", "laptop", "sword", "shield", "stones", "calendar", "hourglass", "trophy", "magnet", "puzzle", "lock", "chain",
              "baby", "bread", "dates", "basket", "envelope", "photo", "scroll", "flowers", "cloak", "royal_cloak", "ring", "purse", "handbag", "honey", "medicine", "tray", "oil_lamp", "censer", "water_jar", "firewood", "shovel", "crutches", "bucket", "packet", "helmet", "dough", "coal", "mizmar", "musket", "finjan", "pick"}
FEMALE = {"woman", "elder_woman", "girl"}
DIAC = re.compile("[\u064B-\u0652\u0670]")
norm = lambda w: re.sub(r"[^\u0621-\u064A]", "", w)


def clip_words(project, cid, clip):
    p2 = ROOT / "data" / "podcast" / project / "clips" / f"{cid}.words.json"
    if p2.exists():
        d = json.loads(p2.read_text(encoding="utf-8"))
        return [w["w"] for s in d["segments"] for w in s["words"]], "pass2"
    T = json.loads((ROOT / "data" / "podcast" / project / "transcript.json").read_text(encoding="utf-8"))
    return [w["w"] for s in T["segments"] for w in s["words"] if clip["start"] - 0.1 <= w["s"] < clip["end"]], "pass1"


def cinematic(sb, scenes, cast, CAT, dur, E):
    """Film rules: known shots on known subjects, a new framing at least every 7 s, one slowed moment at most, the call to
    prayer only where a minaret can be, varied shot sizes and transitions."""
    frames, sizes, slows = [], set(), 0
    for i, sc in enumerate(scenes):
        ids = {p.get("id") for p in sc.get("props", [])}
        t1 = scenes[i + 1]["at"] if i + 1 < len(scenes) else dur
        shots = [dict(sc.get("camera") or {"shot": "wide"}, at=sc.get("at", 0))] + [b for b in sc.get("beats", []) if b.get("do") == "shot"]
        if not 0 <= sc.get("fear", 0) <= 1: E(f"scene {i}: fear {sc.get('fear')}")
        for s in shots:
            frames.append(s["at"]); sizes.add(s.get("shot", "wide"))
            if s.get("shot", "wide") not in CAT["shots"]: E(f"scene {i}: shot {s.get('shot')}")
            on = s.get("on"); on = on if isinstance(on, list) else [on] if on else []
            for o in on:
                if o not in cast and o not in ids: E(f"scene {i}: shot on unknown {o}")
            if s.get("shot") in ("medium", "close", "detail") and not on: E(f"scene {i}: a {s.get('shot')} shot needs 'on' (who or what)")
            if s.get("angle", "eye") not in ("eye", "low", "high"): E(f"scene {i}: angle {s.get('angle')}")
            if s.get("drift", "in") not in ("in", "out", "left", "right", "none"): E(f"scene {i}: drift {s.get('drift')}")
            if not -1 <= s.get("side", 0) <= 1: E(f"scene {i}: side {s.get('side')}")
        for b in sc.get("beats", []):
            slows += b.get("do") == "slow"
            if b.get("do") == "call" and sc.get("set") not in ("mosque_out", "street", "rooftop", "market", "home"): E(f"scene {i}: call in {sc.get('set')}")
            if b.get("do") == "focus" and b.get("on") not in cast and b.get("on") not in ids and b.get("on") != "set": E(f"scene {i}: focus on unknown {b.get('on')}")
            if b.get("do") == "light" and not 0 <= b.get("to", -1) <= 1.3: E(f"scene {i}: light to {b.get('to')}")
            if b.get("do") == "fear" and not 0 <= b.get("to", -1) <= 1: E(f"scene {i}: fear to {b.get('to')}")
    fs = sorted(frames) + [dur]
    for a, b in zip(fs, fs[1:]):
        if b - a > 7.0: E(f"the same framing for {b - a:.1f} s after {a:.1f} s (max 7): add a shot")
    if len(sizes) < 3: E(f"only {len(sizes)} shot sizes, need 3")
    if slows > 1 + dur // 120: E(f"{slows} slowed moments, at most {1 + dur // 120:.0f}")   # one per film, one more for every two minutes of a long story
    tr = [s.get("transition", "cut") for s in scenes[1:]]
    if len(tr) >= 3 and len(set(tr)) < 2: E("use at least 2 kinds of transitions")


def verify(cid, project=None, facts=None):
    """facts = (duration, words, pass): a true story (tales_verify.py) gives its own, because parts of the recording are cut out."""
    errs, warns = [], []
    import podcast_common as PC
    project = project or PC.project_of(cid)
    plan = json.loads((ROOT / "podcast" / project / "clips.json").read_text(encoding="utf-8"))
    clip = next((c for c in plan["clips"] if c["id"] == cid), None)
    if not clip:
        return [f"no clip {cid}"], []
    sb_path = ROOT / "podcast" / project / "storyboard" / f"{cid}.json"
    try:
        sb = json.loads(sb_path.read_text(encoding="utf-8"))
    except Exception as e:
        return [f"storyboard unreadable: {e}"], []
    cine = sb.get("style") in CINE_CAT["styles"]
    CAT = CINE_CAT if cine else globals()["CAT"]          # cinematic styles have their own catalogue (CINEMATIC_ENGINE.md)
    dur, words, src = facts or (clip["end"] - clip["start"], *clip_words(project, cid, clip))
    vocab = {norm(w) for w in words}
    E = errs.append
    if sb.get("clip") != cid: E(f"clip field {sb.get('clip')} != {cid}")
    if sb.get("style") not in CAT["styles"]: E(f"style {sb.get('style')}")
    title = sb.get("title", "")
    if not (2 <= len(title.split()) <= 4): E(f"title must be 2-4 words: {title!r}")
    if DIAC.search(title): E("title has diacritics")
    emph = sb.get("emphasis", [])
    if not (1 <= len(emph) <= max(6, dur / 12)): E(f"emphasis must list 1-{max(6, dur / 12):.0f} words")
    for w in emph:
        if norm(w) not in vocab: warns.append(f"emphasis word not in the {src} transcript: {w}")
    for a, b in sb.get("caption_fix", {}).items():
        if norm(a) not in vocab: E(f"caption_fix: {a} is not in the transcript")
        if DIAC.search(b) or " " in b.strip() or PC._ed(norm(a), norm(b)) > 2: E(f"caption_fix {a} -> {b}: only the spelling of the same word (at most 2 letters, no diacritics)")
    cast = sb.get("cast", {})
    for k, c in cast.items():
        if c.get("kind") not in CAT["kinds"]: E(f"cast {k}: kind {c.get('kind')}")
        if c.get("look", 1) not in CAT["looks"]: E(f"cast {k}: look {c.get('look')}")
        if c.get("look", 1) > 4 and (c.get("kind") != "man" or sb.get("style") not in ("cinematic_25d", "diorama_3d")): E(f"cast {k}: look {c['look']} is only for a man in the 2.5D style or the miniature style (5 to 7: robed men of an old story)")
    scenes = sb.get("scenes", [])
    need = 2 if dur < 40 else 3
    if len(scenes) < need: E(f"{len(scenes)} scenes, need {need}")
    if scenes and scenes[0].get("at") != 0: E("first scene must start at 0")
    times, kinds = [], set()
    for i, sc in enumerate(scenes):
        t0 = sc.get("at", -1)
        t1 = scenes[i + 1]["at"] if i + 1 < len(scenes) else dur
        if not (0 <= t0 < dur): E(f"scene {i} at {t0} outside the clip")
        if i and t0 <= scenes[i - 1]["at"]: E(f"scene {i} not after scene {i - 1}")
        if sc.get("set") not in CAT["sets"]: E(f"scene {i}: set {sc.get('set')}")
        if sc.get("set") in ("fort", "castle", "cell", "shelter") and sb.get("style") != "cinematic_25d": E(f"scene {i}: the place {sc['set']} exists only in the 2.5D style")
        if sc.get("mood", "day") not in CAT["moods"]: E(f"scene {i}: mood {sc.get('mood')}")
        if "blackout" in (sc.get("mood"), *(b.get("to") for b in sc.get("beats", []) if b.get("do") == "mood")) and sb.get("style") != "cinematic_25d": E(f"scene {i}: the mood blackout exists only in the 2.5D style")
        if sc.get("transition", "cut") not in CAT["transitions"]: E(f"scene {i}: transition {sc.get('transition')}")
        times.append(t0)
        for a in sc.get("cast", {}):
            if a not in cast: E(f"scene {i}: {a} not in cast")
        ids = set()
        for p in sc.get("props", []):
            if p.get("kind") not in CAT["props"]: E(f"scene {i}: prop kind {p.get('kind')}")
            if p.get("id") in ids: E(f"scene {i}: duplicate prop id {p.get('id')}")
            ids.add(p.get("id")); kinds.add(p.get("kind"))
            if p.get("held_by") and p.get("kind") not in HAND_PROPS and not (p.get("kind") == "lantern" and sb.get("style") == "cinematic_25d"): E(f"scene {i}: {p.get('kind')} cannot be held")
            if p.get("on") and (p["on"] not in ("head", "shoulder") or p.get("kind") not in HAND_PROPS): E(f"scene {i}: {p.get('kind')}: \"on\" is \"head\" or \"shoulder\", for things that people carry")
        last = t0
        shakes = []
        for b in sc.get("beats", []):
            v, t = b.get("do"), b.get("at", -1)
            if v not in CAT["verbs"]: E(f"scene {i}: verb {v}"); continue
            if not (t0 - 1e-6 <= t <= t1 + 1e-6): E(f"scene {i}: beat {v} at {t} outside the scene [{t0}, {t1}]")
            if t < last - 1e-6: E(f"scene {i}: beats not sorted at {t}")
            last = t; times.append(t)
            who = b.get("who")
            if who is not None and who not in cast: E(f"scene {i}: beat {v} names {who}, not in the cast")
            if v == "gesture" and b.get("g") not in CAT["gestures"]: E(f"scene {i}: gesture {b.get('g')}")
            if v == "gesture" and b.get("g") == "shake": shakes.append((t, t + b.get("dur", 1.6), who))
            if v == "pose" and b.get("p") not in CAT["poses"]: E(f"scene {i}: pose {b.get('p')}")
            if v == "bubble" and b.get("icon") not in CAT["icons"]: E(f"scene {i}: icon {b.get('icon')}")
            if v == "fx" and b.get("kind") not in CAT["fx"]: E(f"scene {i}: fx {b.get('kind')}")
            if v == "mood" and b.get("to") not in CAT["moods"]: E(f"scene {i}: mood {b.get('to')}")
            if v in ("prop", "move", "hold", "drop", "give") and b.get("id") not in ids: E(f"scene {i}: {v} on unknown prop {b.get('id')}")
            if v in ("hold", "give") and b.get("id") in ids:
                k = next(p["kind"] for p in sc["props"] if p["id"] == b["id"])
                if k not in HAND_PROPS and not (k == "lantern" and sb.get("style") == "cinematic_25d"): E(f"scene {i}: {k} cannot be held")
            if v == "give":
                for r in ("from", "to"):
                    if b.get(r) not in cast: E(f"scene {i}: give {r} {b.get(r)} not in the cast")
            if v == "label":
                lw = str(b.get("text", "")).split()
                if len(lw) >= 3 and any(PC.quran_mask(lw)):
                    E(f"scene {i}: label looks like Quran wording (never typed on screen): {b.get('text')}")
                for w in lw:
                    if norm(w) not in vocab: E(f"scene {i}: label word not in the transcript: {w}")
                if DIAC.search(str(b.get("text", ""))): E("label has diacritics")
            if v == "counter" and not isinstance(b.get("n"), int): E(f"scene {i}: counter n must be an integer")
            if v == "transition": E("use the scene's transition field, not a beat")
        # project rules (source.json "rules"): e.g. a worship episode never acts out a prayer
        R = PC.source(project).get("rules", {})
        calm = sc.get("set") in R.get("calm_sets", [])
        for b in sc.get("beats", []):
            if b.get("do") == "pose" and b.get("p") in R.get("forbid_poses", []): E(f"scene {i}: pose {b.get('p')} is not allowed in this project")
            if b.get("do") == "gesture" and b.get("g") in R.get("forbid_gestures", []): E(f"scene {i}: gesture {b.get('g')} is not allowed in this project")
            if calm and b.get("do") == "gesture" and b.get("g") in R.get("calm_forbid_gestures", []): E(f"scene {i}: gesture {b.get('g')} in {sc.get('set')}")
            if calm and b.get("do") == "fx" and b.get("kind") in R.get("calm_forbid_fx", []): E(f"scene {i}: fx {b.get('kind')} in {sc.get('set')}")
        for a in sc.get("cast", {}).values() if isinstance(sc.get("cast"), dict) else []:
            if isinstance(a, dict) and a.get("pose") in R.get("forbid_poses", []): E(f"scene {i}: pose {a.get('pose')} is not allowed in this project")
        for k in R.get("forbid_props", []):
            if any(p.get("kind") == k for p in sc.get("props", [])): E(f"scene {i}: prop {k} is not allowed in this project")
        # a man and a woman never shake hands
        for a0, a1, wa in shakes:
            for b0, b1, wb in shakes:
                if wa != wb and a0 < b1 and b0 < a1:
                    ka, kb = cast.get(wa, {}).get("kind"), cast.get(wb, {}).get("kind")
                    if (ka in FEMALE) != (kb in FEMALE): E(f"scene {i}: handshake between a man and a woman ({wa}, {wb})")
    if cine: cinematic(sb, scenes, cast, CAT, dur, E)
    if len(kinds) < (3 if cine else 4): E(f"only {len(kinds)} prop kinds, need {3 if cine else 4}")
    ts = sorted(times + [dur])
    gaps = [(b - a, a) for a, b in zip(ts, ts[1:])]
    worst = max(gaps) if gaps else (dur, 0)
    if worst[0] > 3.2: E(f"no beat for {worst[0]:.1f} s after {worst[1]:.1f} s (max 3.2)")
    return errs, warns


if __name__ == "__main__":
    cid = sys.argv[1]
    errs, warns = verify(cid)
    for w in warns: print("  warn:", w)
    for e in errs: print("  FAIL:", e)
    print("PASSED" if not errs else f"FAILED ({len(errs)})")
    sys.exit(1 if errs else 0)
