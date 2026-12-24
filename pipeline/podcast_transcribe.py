"""Transcribe a long podcast episode with word timings (faster-whisper), resumably.

Pass 1 (whole episode, fast):   podcast_transcribe.py <project>            -> data/podcast/<project>/transcript.json
Pass 2 (one clip, accurate):    podcast_transcribe.py <project> --clip <clip_id>|all
Repair pass 2 words:            podcast_transcribe.py <project> --clip <clip_id>|all --repair      (speech the recogniser jumped over)

The audio file and model are read from podcast/<project>/source.json. Work is checkpointed in chunks of about
10 minutes (data/podcast/<project>/chunks/), so a reclaimed VM resumes where it stopped. Each chunk ends on a
segment boundary: the next chunk starts where the last kept segment ended, so no word is cut in half.

Install once: .venv/bin/pip install faster-whisper
Run:          .venv/bin/python -I -X utf8 pipeline/podcast_transcribe.py fanjan_277
"""
import argparse, json, os, subprocess, sys, time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SR = 16000


def load_source(project):
    src = json.loads((ROOT / "podcast" / project / "source.json").read_text(encoding="utf-8"))
    audio = ROOT / src["audio"]["path"]
    if not audio.exists():
        sys.exit(f"audio missing: {audio}\nGet it from the owner (see podcast/{project}/README.md) and save it there.")
    return src, audio


def decode(audio, start, dur):
    """Decode [start, start+dur) to 16 kHz mono float32 with ffmpeg (avoids the PyAV version issue)."""
    import numpy as np
    raw = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{start:.3f}", "-t", f"{dur:.3f}", "-i", str(audio),
                          "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32)


def duration(audio):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(audio)],
                         capture_output=True, text=True, check=True).stdout
    return float(out.strip())


def run(model, audio, start, dur, beam, prompt=None):
    segs, _ = model.transcribe(decode(audio, start, dur), language="ar", beam_size=beam, word_timestamps=True,
                               vad_filter=True, condition_on_previous_text=False, initial_prompt=prompt)
    out = []
    for s in segs:
        words = [{"w": w.word.strip(), "s": round(start + w.start, 2), "e": round(start + w.end, 2),
                  "p": round(w.probability, 3)} for w in (s.words or []) if w.word.strip()]
        out.append({"s": round(start + s.start, 2), "e": round(start + s.end, 2), "text": s.text.strip(),
                    "words": words})
    return out


def model_for(cfg):
    from faster_whisper import WhisperModel
    m = WhisperModel(cfg["model"], device="cpu", compute_type=cfg.get("compute_type", "int8"),
                     cpu_threads=int(os.environ.get("ASR_THREADS") or os.cpu_count() or 4))   # ASR_THREADS=2 to run two lanes
    if sys.platform == "linux":                   # large-v3 is converted to int8 while loading: give the 3 GB it needed for that back
        import ctypes
        ctypes.CDLL("libc.so.6").malloc_trim(0)
    return m


def pass1(project, src, audio):
    cfg = src["transcribe"]["pass1"]
    work = ROOT / "data" / "podcast" / project
    chunks = work / "chunks"
    chunks.mkdir(parents=True, exist_ok=True)
    total = duration(audio)
    chunk_len, pad = cfg.get("chunk_seconds", 600), 30
    model = None
    pos, i = 0.0, 0
    while pos < total - 1:
        f = chunks / f"{i:04d}.json"
        if f.exists():
            done = json.loads(f.read_text(encoding="utf-8"))
            pos, i = done["next"], i + 1
            continue
        model = model or model_for(cfg)
        t0 = time.time()
        segs = run(model, audio, pos, min(chunk_len + pad, total - pos), cfg.get("beam_size", 1))
        last = pos + chunk_len >= total - 1
        keep = segs if last else [s for s in segs if s["s"] < pos + chunk_len]
        if not last and keep and len(keep) < len(segs):
            nxt = keep[-1]["e"]
        else:
            nxt = total if last else pos + chunk_len
        f.write_text(json.dumps({"start": pos, "next": nxt, "segments": keep}, ensure_ascii=False), encoding="utf-8")
        print(f"chunk {i:04d} {pos/60:6.1f}-{nxt/60:6.1f} min  {len(keep)} segments  {time.time()-t0:5.0f}s", flush=True)
        pos, i = nxt, i + 1
    merged = []
    for f in sorted(chunks.glob("*.json")):
        merged += json.loads(f.read_text(encoding="utf-8"))["segments"]
    meta = {"project": project, "model": cfg["model"], "beam_size": cfg.get("beam_size", 1), "duration": total,
            "segments": merged}
    (work / "transcript.json").write_text(json.dumps(meta, ensure_ascii=False, indent=0), encoding="utf-8")
    lines = [f"[{int(s['s']//3600)}:{int(s['s']%3600//60):02d}:{int(s['s']%60):02d}] {s['text']}" for s in merged]
    (work / "transcript.txt").write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"TRANSCRIPT OK: {len(merged)} segments, {sum(len(s['words']) for s in merged)} words -> {work}")


def fill_holes(model, audio, segs, start, end, beam, prompt=None):
    """The recogniser sometimes jumps over several seconds of speech: the word before it then seems to last that long, or there is a gap.
    Listen again to every such place where the recording is not silent, and put the words found there back."""
    import numpy as np
    words = [w for s in segs for w in s["words"]]
    if not words:
        return segs
    pcm = decode(audio, start, end - start)
    rms = lambda a, b: float(np.sqrt(np.mean(pcm[int((a - start) * SR):max(int((a - start) * SR) + 1, int((b - start) * SR))] ** 2) + 1e-12))
    level = rms(start, end)
    holes = [(start, words[0]["s"], None)] + [(w["s"] + min(0.7, w["e"] - w["s"]), n["s"], w) for w, n in zip(words, words[1:])] + [(words[-1]["s"] + min(0.7, words[-1]["e"] - words[-1]["s"]), end, words[-1])]
    for a, b, w in holes:
        if b - a < 2.2 or rms(a, b) < 0.35 * level:
            continue
        found, _ = model.transcribe(decode(audio, max(start, a - 0.15), b - max(start, a - 0.15) + 0.1), language="ar", beam_size=beam, word_timestamps=True,
                                    vad_filter=False, condition_on_previous_text=False, initial_prompt=prompt, no_speech_threshold=None)
        o = max(start, a - 0.15)
        new = [{"w": x.word.strip(), "s": round(o + x.start, 2), "e": round(min(b, o + x.end), 2), "p": round(x.probability, 3)}
               for g in found for x in (g.words or []) if x.word.strip() and a - 0.1 <= o + x.start < b - 0.05]
        print(f"  hole {a:.2f}-{b:.2f} s: {' '.join(x['w'] for x in new) or 'nothing found'}", flush=True)
        if new:
            if w:
                w["e"] = round(min(w["e"], max(w["s"] + 0.25, new[0]["s"])), 2)
            segs.append({"s": new[0]["s"], "e": new[-1]["e"], "text": " ".join(x["w"] for x in new), "words": new, "refilled": True})
    # a segment that contained the hole is split so that the words stay in order of time
    allw = sorted((x for s in segs for x in s["words"]), key=lambda x: x["s"])
    out = []
    for x in allw:
        if out and x["s"] - out[-1]["words"][-1]["e"] < 0.5 and out[-1]["words"][-1]["w"][-1] not in ".؟?!" and len(out[-1]["words"]) < 40:
            out[-1]["words"].append(x)
        else:
            out.append({"words": [x]})
    return [{"s": s["words"][0]["s"], "e": s["words"][-1]["e"], "text": " ".join(x["w"] for x in s["words"]), "words": s["words"]} for s in out] if any(s.get("refilled") for s in segs) else segs


def pass2(project, src, audio, clip_id, model=None, prompt=None, repair=False):
    """clip_id may be "all": every clip without words yet, one model load."""
    cfg = src["transcribe"]["pass2"]
    plan = json.loads((ROOT / "podcast" / project / "clips.json").read_text(encoding="utf-8"))
    if clip_id == "all":
        model = model_for(cfg)
        for c in plan["clips"]:
            if (ROOT / "data" / "podcast" / project / "clips" / f"{c['id']}.words.json").exists() == repair:
                pass2(project, src, audio, c["id"], model, repair=repair)
        print("PASS2 ALL OK")
        return
    clip = next((c for c in plan["clips"] if c["id"] == clip_id), None)
    if not clip:
        sys.exit(f"no clip {clip_id} in podcast/{project}/clips.json")
    start, end = clip["start"], clip["end"]
    t0 = time.time()
    out = ROOT / "data" / "podcast" / project / "clips" / f"{clip_id}.words.json"
    model = model or model_for(cfg)
    segs = json.loads(out.read_text(encoding="utf-8"))["segments"] if repair else run(model, audio, start, end - start, cfg.get("beam_size", 5), prompt)
    segs = fill_holes(model, audio, segs, start, end, cfg.get("beam_size", 5), prompt)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps({"clip": clip_id, "start": start, "end": end, "model": cfg["model"], "segments": segs},
                              ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"CLIP WORDS OK: {clip_id} {sum(len(s['words']) for s in segs)} words in {time.time() - t0:.0f}s -> {out}", flush=True)


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("project")
    ap.add_argument("--clip")
    ap.add_argument("--prompt", help="with --clip <id>: a dialect hint, for when the recogniser turns a dialect into MSA")
    ap.add_argument("--repair", action="store_true", help="with --clip: keep the words and only listen again where speech was jumped over")
    a = ap.parse_args()
    src, audio = load_source(a.project)
    pass2(a.project, src, audio, a.clip, prompt=a.prompt, repair=a.repair) if a.clip else pass1(a.project, src, audio)
