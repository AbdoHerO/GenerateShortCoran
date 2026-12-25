"""Checks the cuts of the voice of a story film without ears: at every place where two pieces of the recording meet,
  1. does a word of the transcript lie across the cut (it would be broken)?     2. how loud is the voice at the cut (a click, a half breath)?
  3. (--listen) speech recognition hears the finished voice again around the cut: are the last words before and the first words after still there?

  <python with faster_whisper> -I -X utf8 pipeline/film3d/hear.py <film> [--listen]     -> a list; "LOOK" = a cut to correct
"""
import difflib
import json
import re
import subprocess
import sys
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[2]; sys.path[:0] = [str(ROOT / "pipeline/film3d")]
import voice  # noqa: E402

BP = ROOT / "data/plates3d/_bvenv/bin/python"


def bare(s):
    s = re.sub(r"[\u064b-\u0652\u0640\W]", "", s); return re.sub("[أإآ]", "ا", s).replace("ة", "ه").replace("ى", "ي")


def like(a, b):
    return difflib.SequenceMatcher(None, a, b).ratio()


def main(film, listen):
    d = json.loads(subprocess.run([str(BP), "-X", "utf8", "-c", f"import sys, json; sys.path.insert(0, 'pipeline/film3d'); import build; F = build.load('{film}').F; print('@@' + json.dumps(dict(map=F['cut'].map, voice=F['clean'], done=F['audio'], project='horror_' + F['clean'].split('/')[-1][:-4])))"], cwd=ROOT, capture_output=True, text=True, check=True).stdout.split("@@")[1])
    words = [w for s in json.loads((ROOT / f"data/podcast/{d['project']}/transcript.json").read_text(encoding="utf-8"))["segments"] for w in s["words"]]
    src, done, model, bad = ROOT / d["voice"], ROOT / d["done"], None, 0

    def loud(x):
        if not src.exists(): return -40.0
        y = voice.read(src, max(0, x - .02), x + .02, sr=16000, ch=1)[0]; return 20 * np.log10(np.sqrt(np.mean(y ** 2)) + 1e-6)

    def quiet(x, side):
        """The middle of the nearest breath: for the start of a piece first to the left, for its end first to the right."""
        y = voice.read(src, max(0, x - 1.0), x + 1.0, sr=16000, ch=1)[0]; n = 320; o = max(0, x - 1.0); v = np.array([20 * np.log10(np.sqrt(np.mean(y[i:i + n] ** 2)) + 1e-6) for i in range(0, len(y) - n, n)]); runs, i = [], 0
        while i < len(v):
            j = i
            while j < len(v) and v[j] < -44: j += 1
            if j - i >= 3: runs.append((o + i * .02, o + j * .02))
            i = max(j, i + 1)
        best = sorted(runs, key=lambda r: abs(np.clip(x, *r) - x) + (.25 if (r[0] > x) == (side == "in") else 0)); return ", ".join(f"{a:.2f}-{b:.2f}" for a, b in best[:2])

    def hears(a, b):
        nonlocal model
        if model is None:
            from faster_whisper import WhisperModel
            model = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8", cpu_threads=1)
        x = voice.read(done, max(0, a), b, sr=16000, ch=1)[0]
        return [bare(w.word) for s in model.transcribe(x, language="ar", beam_size=1, word_timestamps=True, condition_on_previous_text=False)[0] for w in s.words]

    for a, b, t in d["map"]:
        for x, side in ((a, "in"), (b, "out")):
            cross = [w["w"].strip() for w in words if w["s"] + .06 < x < w["e"] - .06]; v = loud(x); note = []
            if cross and v > -45: note.append(f"inside « {' '.join(cross)} »")
            if v > -38 and src.exists(): note.append(f"loud {v:.0f} dB")
            if listen:
                near = [bare(w["w"]) for w in words if (a - .05 <= w["s"] < a + 2.6 if side == "in" else b - 2.6 < w["e"] <= b + .15)]; T = t if side == "in" else t + b - a
                got = hears(T - .4, T + 3.6) if side == "in" else hears(T - 3.6, T + .4)
                w = [near[0]] if side == "in" else near[-1:]; part = got[:3] if side == "in" else got[-3:]
                if near and max([like(w[0], g) for g in part] or [0]) < .6: note.append(f"heard « {' '.join(got)} », awaited « {' '.join(near)} »")
            if note and src.exists(): note.append("quiet: " + (quiet(x, side) or "none near"))
            bad += bool(note); print(f"{side:3} {x:8.2f}  film {t if side == 'in' else t + b - a:7.2f}  {v:5.0f} dB  {'LOOK ' + '; '.join(note) if note else 'ok'}", flush=True)
    print(film, len(d["map"]), "pieces,", bad, "to look at")


if __name__ == "__main__":
    main(sys.argv[1], "--listen" in sys.argv)
