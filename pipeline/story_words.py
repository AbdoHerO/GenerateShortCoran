"""When each word of a story's narration is spoken, so that the lit text on screen follows the voice (story_movie.py prepare).

    <env with faster-whisper>/bin/python -I -X utf8 pipeline/story_words.py pipeline/story/<story>.json

Hears every voiced piece (data/story/<id>/vo/<key>.wav) with word times and lines them up with the script. Only words heard as
written give a time; the words between them are spread evenly, by letters. The text itself is never changed.
Writes data/story/<id>/vo/words.json: {key: {"text", "matched": share of words, "marks": [[share of letters before the word, time]]}}.
Narration only: the times of the Quran's words come from the API, never from here.
"""
import difflib, json, re, subprocess, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent


def canon(w):
    w = re.sub(r"[\u0610-\u061A\u064B-\u065F\u0670\u0640\u200c\u200d]", "", w)
    w = re.sub(r"[إأآٱٲٳ]", "ا", w).replace("ى", "ي").replace("ة", "ه").replace("ؤ", "و").replace("ئ", "ي")
    return re.sub(r"[^\u0621-\u064A]", "", w)


def marks(text, heard, dur):
    """heard = [(word, start, end)]; returns the marks and the share of the script's words that were heard as written."""
    ws = text.split(); lens = [len(w) + 1 for w in ws]; tot = sum(lens); before = [sum(lens[:i]) / tot for i in range(len(ws))]
    a, b = [canon(w) for w in ws], [canon(h[0]) for h in heard]
    out, n = [], 0
    for tag, i0, i1, j0, j1 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if tag == "equal" or (tag == "replace" and i1 - i0 == j1 - j0):
            for i, j in zip(range(i0, i1), range(j0, j1)):
                if tag == "equal" or difflib.SequenceMatcher(None, a[i], b[j]).ratio() >= 0.6:
                    out.append([before[i], heard[j][1]]); n += 1
    first, last = (heard[0][1], heard[-1][2]) if heard else (0.0, dur)
    pts = [[0.0, max(0.0, first)]]
    for f, t in out:
        if f > pts[-1][0] and t > pts[-1][1] + 0.02:
            pts.append([f, t])
    pts.append([1.0, max(pts[-1][1] + 0.05, min(dur, last))])
    return [[round(f, 4), round(t, 3)] for f, t in pts], n / max(1, len(ws))


if __name__ == "__main__":
    import numpy as np
    from faster_whisper import WhisperModel
    story = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8")); vo = ROOT / "data" / "story" / story["id"] / "vo"
    meta = json.loads((vo / "vo.json").read_text(encoding="utf-8")); out_p = vo / "words.json"
    old = json.loads(out_p.read_text(encoding="utf-8")) if out_p.exists() else {}
    m = WhisperModel("small", device="cpu", compute_type="int8", cpu_threads=2); out = {}
    for k, p in meta["pieces"].items():
        wav = vo / p["wav"]
        if old.get(k, {}).get("text") == p["text"] and old[k].get("mtime") == int(wav.stat().st_mtime):
            out[k] = old[k]; continue
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(wav), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
        segs, _ = m.transcribe(np.frombuffer(raw, np.float32), language="ar", beam_size=5, word_timestamps=True)
        mk, share = marks(p["text"], [(w.word, w.start, w.end) for s in segs for w in s.words], p["duration"])
        out[k] = {"text": p["text"], "mtime": int(wav.stat().st_mtime), "matched": round(share, 2), "marks": mk}
        print(k, f"{share:.0%} of {len(p['text'].split())} words", flush=True)
    out_p.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8"); print("OK", out_p)
