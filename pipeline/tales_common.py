"""True stories told by sheikhs («قصص حقيقية», owner request 2026-12-24): shared helpers.

One story = one storyboard = two films: the desktop film (16:9, the whole story, for YouTube's Videos tab) and the reel
(9:16, the whole story when it is short, else a cut of it). Ids: m01 = the story; its films are m01w (desktop) and m01r (reel).

Three clocks:
  source time  seconds in the sheikh's recording (clips.json start / end / cut, pass-2 words)
  story time   the story after the `cut` ranges are taken out: everything in the storyboard uses it
  film time    story time + the 1 s cover (desktop); for a reel with "keep" ranges, the kept parts joined + the cover

clips.json of a stories project: {"id", "start", "end", "cut": [[a, b], ...], "title", "style", "credit"?, "idea", "review", ...}
storyboard: as docs/podcast_reels/STORYBOARD.md, in story time, plus "reel": {"keep": [[a, b], ...], "title"?, "thumb_at"?}
"""
import json
from functools import lru_cache
from pathlib import Path

import podcast_common as PC

ROOT = PC.ROOT
COVER, TAIL = 1.0, 0.25
REEL_MAX = 178.0                                  # YouTube Shorts and Instagram reels end at 3 minutes; the end card needs none of it
PROJECTS = [p for p in PC.projects() if p.startswith("stories_")]


def stories():
    return [(p, c) for p in PROJECTS for c in PC.clips(p)]


def story(sid):
    for p, c in stories():
        if c["id"] == sid:
            return p, c
    raise SystemExit(f"no story {sid} in podcast/stories_*/clips.json")


def kept(clip):
    """The parts of the recording that make the story, in source time: [[a, b], ...]."""
    out, a = [], clip["start"]
    for x, y in sorted(clip.get("cut", [])):
        if not (clip["start"] <= x < y <= clip["end"]):
            raise SystemExit(f"{clip['id']}: cut [{x}, {y}] is outside the story")
        if x - a > 0.01:
            out.append([a, x])
        a = y
    if clip["end"] - a > 0.01:
        out.append([a, clip["end"]])
    return out


def duration(clip):
    return round(sum(b - a for a, b in kept(clip)), 3)


def to_story(clip, t):
    """Source time -> story time; None inside a cut."""
    o = 0.0
    for a, b in kept(clip):
        if a - 1e-6 <= t <= b + 1e-6:
            return o + t - a
        o += b - a
    return None


def board(project, sid):
    return json.loads((ROOT / "podcast" / project / "storyboard" / f"{sid}.json").read_text(encoding="utf-8"))


def raw_words(project, clip):
    """Pass-2 words (pass 1 while they are missing) in story time: [{"w", "s", "e"}], and which pass they come from."""
    f = ROOT / "data" / "podcast" / project / "clips" / f"{clip['id']}.words.json"
    src, name = (f, "pass2") if f.exists() else (ROOT / "data" / "podcast" / project / "transcript.json", "pass1")
    data, out = json.loads(src.read_text(encoding="utf-8")), []
    # Whisper sometimes glues several words into one token: they share its time
    for w in (w for s in data["segments"] for w in s["words"]):
        o = 0.0
        for a, b in kept(clip):
            s, e = max(w["s"], a), min(w["e"], b)
            # a word belongs to a part when at least half of it (or 80 ms) is heard there
            if e - s > min(0.08, (w["e"] - w["s"]) / 2) and w["s"] < b - 0.05:
                out.append({"w": w["w"], "s": round(o + s - a, 2), "e": round(o + e - a, 2)})
                break
            o += b - a
    return out, name


def words(project, clip, sb):
    """Caption words in story time: spelling corrected (caption_fix), Quran quotes and no_captions ranges marked `hide`."""
    ws, name = raw_words(project, clip)
    mask, fix, nc = PC.quran_mask([w["w"] for w in ws]), sb.get("caption_fix", {}), sb.get("no_captions", [])
    at = sb.get("caption_fix_at", [])             # [[time, heard, right], ...]: one place only, when the same heard form is right elsewhere
    for w, q in zip(ws, mask):
        k = w["w"].strip(".،؟?! ")
        one = next((r for t, h, r in at if h == k and abs(w["s"] - t) < 0.35), None)
        if one is not None or k in fix:
            w["asr"], w["w"] = w["w"], w["w"].replace(k, one if one is not None else fix[k])
        if q or any(a <= w["s"] <= b for a, b in nc):
            w["hide"] = True
    return ws, name


def reel_map(sb, dur):
    """The reel as [[film time, story time, length], ...], or None when the reel is the whole story."""
    keep = (sb.get("reel") or {}).get("keep")
    if not keep:
        return None
    out, o = [], 0.0
    for a, b in keep:
        out.append([round(o, 3), a, round(b - a, 3)])
        o += b - a
    return out


def reel_length(sb, dur):
    m = reel_map(sb, dur)
    return dur if m is None else round(sum(x[2] for x in m), 3)


@lru_cache(None)
def catalog():
    return json.loads((ROOT / "renderer" / "js" / "cine" / "catalog.json").read_text(encoding="utf-8"))
