"""AI Arabic voice-over for « بدون رياء » reels (owner decision 2026-12-18: AI voice allowed for narration and hadith,
NEVER for the Quran).

  python pipeline/vo.py <hadeethenc_id> [--parts title,hadeeth] [--out data/h_<id>_P/vo]
  python pipeline/vo.py <hadeethenc_id> --labels data/h_<id>_P/render_data.json     (story mode: narrator line + captions)

What it voices: only HadeethEnc strings, verbatim (title, the hadith with its diacritics). Formatting marks that are
not words are removed before synthesis («», ZWNJ). A Quran quotation ({…} or ﴿…﴾) is NEVER sent to the voice: the
script refuses the hadith.

Each sentence is synthesised separately (SILMA TTS, Apache-2.0, local CPU), then transcribed back with Whisper and
compared word by word with its text (diacritics and hamza forms ignored). A sentence below the threshold is
regenerated with another seed (up to 4 tries); the best take is kept and, if still below, flagged for the owner to
listen to. Output: <out>/seg_NN.wav (24 kHz mono) and <out>/vo.json (text, duration, heard text, match, flagged).
"""
import contextlib, fcntl, json, os, pathlib, re, subprocess, sys, time

ROOT = pathlib.Path(__file__).resolve().parents[1]
SP = pathlib.Path("/tmp/claude-0/-home-user-GenerateShortCoran/ac00f74d-5f06-5bc9-9c25-6de3cddad070/scratchpad")
TTS_PY = SP / "ttsvenv" / "bin" / "python"      # SILMA TTS environment (torch CPU)
ASR_PY = SP / "wvenv" / "bin" / "python"        # faster-whisper environment
THRESH, TRIES = 0.95, 4
# the CPU is shared by several voice jobs: each TTS / ASR worker takes one of SLOTS slots and THREADS threads, so
# parallel jobs queue instead of oversubscribing the cores (which slows every job)
SLOTS = max(1, (os.cpu_count() or 4) // 2)
THREADS = max(1, (os.cpu_count() or 4) // SLOTS)


@contextlib.contextmanager
def cpu_slot():
    d = SP / "vo_slots"
    d.mkdir(parents=True, exist_ok=True)
    while True:
        for i in range(SLOTS):
            f = open(d / f"slot{i}.lock", "w")
            try:
                fcntl.flock(f, fcntl.LOCK_EX | fcntl.LOCK_NB)
            except OSError:
                f.close()
                continue
            try:
                yield
            finally:
                fcntl.flock(f, fcntl.LOCK_UN)
                f.close()
            return
        time.sleep(5)


def worker_env():
    e = dict(os.environ)
    for k in ("OMP_NUM_THREADS", "MKL_NUM_THREADS", "OPENBLAS_NUM_THREADS", "CT2_INTER_THREADS"):
        e[k] = str(THREADS)
    return e
QURAN = r"[{}﴿﴾]"

TTS_WORKER = r'''
import json, sys
from silma_tts.api import SilmaTTS
job = json.load(open(sys.argv[1]))
tts = SilmaTTS()
for it in job["items"]:
    tts.infer(ref_file=job["ref"], ref_text=job["ref_text"], gen_text=it["text"], file_wave=it["wav"], seed=it["seed"], speed=job.get("speed", 0.95))
    print("done", it["wav"], flush=True)
'''
ASR_WORKER = r'''
import json, sys, subprocess, re, difflib, numpy as np
from faster_whisper import WhisperModel
import os
m = WhisperModel("small", device="cpu", compute_type="int8", cpu_threads=int(os.environ.get("OMP_NUM_THREADS", "0")))
def canon(s):
    s = re.sub(r"[\u0610-\u061A\u064B-\u065F\u0670\u0640\u200c\u200d]", "", s)
    s = re.sub(r"[إأآٱٲٳ]", "ا", s).replace("ى", "ي").replace("ة", "ه").replace("ؤ", "و").replace("ئ", "ي")
    return re.sub(r"[^\u0621-\u064A\s]", " ", s).split()
out = []
for it in json.load(open(sys.argv[1])):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", it["wav"], "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True).stdout
    segs, _ = m.transcribe(np.frombuffer(raw, np.float32), language="ar", beam_size=5)
    hyp = " ".join(s.text for s in segs).strip()
    a, b = canon(it["text"]), canon(hyp)
    out.append({"wav": it["wav"], "heard": hyp, "match": round(difflib.SequenceMatcher(None, a, b).ratio(), 3)})
json.dump(out, open(sys.argv[2], "w"), ensure_ascii=False)
'''


def sentences(text):
    """Split at sentence and clause ends, keeping each piece's own punctuation; drop formatting marks."""
    t = re.sub(r"[«»\u200c\u200d]", "", text).strip()
    parts = re.split(r"(?<=[.!؟?:؛])\s+|(?<=،)\s+(?=\S{2,})", t)
    out, buf = [], ""
    for p in parts:                       # merge very short pieces so the voice keeps its flow
        buf = (buf + " " + p).strip() if buf else p.strip()
        if len(re.sub(r"[^\u0621-\u064A]", "", buf)) >= 28:
            out.append(buf); buf = ""
    if buf:
        if out and len(re.sub(r"[^\u0621-\u064A]", "", buf)) < 14:
            out[-1] = out[-1] + " " + buf
        else:
            out.append(buf)
    return out


def ref_voice():
    ref = next((SP / "ttsvenv").rglob("ar.ref.24k.wav"))
    return str(ref), "ويدقق النظر في القرآن الكريم وسائر الكتب السماوية ويتبع مسالك الرسل العظام عليهم الصلاة والسلام."


def run_tts(items, ref, ref_text, d):
    job = d / "_tts_job.json"
    job.write_text(json.dumps({"ref": ref, "ref_text": ref_text, "items": items}, ensure_ascii=False), encoding="utf-8")
    w = d / "_tts_worker.py"; w.write_text(TTS_WORKER, encoding="utf-8")
    with cpu_slot():
        r = subprocess.run([str(TTS_PY), "-I", str(w), str(job)], capture_output=True, text=True, env=worker_env())
    if r.returncode:
        raise SystemExit("TTS failed: " + r.stderr[-1500:])


# ElevenLabs (owner 2026-12-20: the SILMA voice sounded robotic). The owner picked samples 1-5; no. 6 (Hijazi) is never
# used for hadith. Each episode gets one narrator voice from this pool, rotating over the episodes ("mix them").
# The API key lives only in the environment (ELEVENLABS_API_KEY), never in a file of the repo.
EL_VOICES = {"Jeddawi": "yXEnnEln9armDCyhkXcA", "Mazen": "rPNcQ53R703tTmtue1AT", "Chaouki": "G1HOkzin3NMwRHSq60UI",
             "Anas": "R6nda3uM038xEEKi7GFl", "Omar": "xvhpbk8otnNHtT3fjCpr"}
EL_MODEL, EL_TRIES = "eleven_multilingual_v2", 3


def engine():
    return os.environ.get("VO_ENGINE") or ("elevenlabs" if os.environ.get("ELEVENLABS_API_KEY") else "silma")


def el_voice(hid):
    names = list(EL_VOICES)
    name = os.environ.get("VO_VOICE") or names[int(re.sub(r"\D", "", str(hid)) or 0) % len(names)]
    return name, EL_VOICES[name]


def run_tts_eleven(items, voice_id, d):
    import urllib.error
    import urllib.request
    key = os.environ["ELEVENLABS_API_KEY"]
    for it in items:
        body = json.dumps({"text": it["text"], "model_id": EL_MODEL, "seed": int(it["seed"]) % 4294967295,
                           "voice_settings": {"stability": 0.5, "similarity_boost": 0.75, "style": 0.0, "use_speaker_boost": True}}).encode()
        mp3 = it["wav"][:-4] + ".mp3"
        for k in range(5):
            req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{voice_id}?output_format=mp3_44100_128", data=body,
                                         headers={"xi-api-key": key, "Content-Type": "application/json", "Accept": "audio/mpeg",
                                                  "User-Agent": "vo-pipeline/1.0"})
            try:
                with urllib.request.urlopen(req, timeout=120) as r:
                    pathlib.Path(mp3).write_bytes(r.read())
                break
            except urllib.error.HTTPError as e:
                if e.code in (429, 500, 502, 503, 504) and k < 4:
                    time.sleep(5 * (k + 1)); continue
                raise SystemExit(f"ElevenLabs TTS failed (HTTP {e.code}): {e.read()[:300]!r}")
            except urllib.error.URLError as e:
                if k < 4:
                    time.sleep(5 * (k + 1)); continue
                raise SystemExit(f"ElevenLabs TTS failed: {e.reason}")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", mp3, "-ac", "1", "-ar", "44100", it["wav"]], check=True)
        pathlib.Path(mp3).unlink()


def run_asr(items, d):
    job, res = d / "_asr_job.json", d / "_asr_res.json"
    job.write_text(json.dumps(items, ensure_ascii=False), encoding="utf-8")
    w = d / "_asr_worker.py"; w.write_text(ASR_WORKER, encoding="utf-8")
    with cpu_slot():
        r = subprocess.run([str(ASR_PY), "-I", str(w), str(job), str(res)], capture_output=True, text=True, env=worker_env())
    if r.returncode:
        raise SystemExit("ASR failed: " + r.stderr[-1500:])
    return {x["wav"]: x for x in json.loads(res.read_text(encoding="utf-8"))}


def duration(wav):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", wav],
                                capture_output=True, text=True).stdout.strip() or 0)


def make(hid, parts=("title", "hadeeth"), out=None, labels_rd=None):
    src = json.loads((ROOT / "data" / f"h_{hid}" / "source.json").read_text(encoding="utf-8"))
    ar = src["ar"]
    d = pathlib.Path(out) if out else ROOT / "data" / f"h_{hid}_P" / "vo"
    d.mkdir(parents=True, exist_ok=True)
    segs = []
    if labels_rd:
        # story mode: the narrator reads the narrator line, then exactly the captions of the reel (verbatim slices of
        # the hadith made by parable_prepare.py), each at its caption's time
        rd = json.loads(pathlib.Path(labels_rd).read_text(encoding="utf-8"))
        intro = (ar.get("hadeeth_intro") or "").strip()
        if intro:
            segs.append({"part": "intro", "key": "intro", "text": re.sub(r"[«»\u200c\u200d]", "", intro)})
        for lb in rd.get("labels", []):
            t = re.sub(r"[«»\u200c\u200d]", "", lb["ar"]).strip()
            if re.search(QURAN, lb["ar"]):
                raise SystemExit(f"h{hid}: label {lb['key']} contains a Quran quotation - never voiced by the AI")
            if t not in re.sub(r"[«»\u200c\u200d]", "", ar["hadeeth"]):
                raise SystemExit(f"h{hid}: label {lb['key']} is not a verbatim slice of the hadith")
            segs.append({"part": "label", "key": lb["key"], "text": t})
        parts = ()
    for part in parts:
        text = (ar.get(part) or "").strip()
        if re.search(QURAN, text):
            raise SystemExit(f"h{hid}: the {part} contains a Quran quotation - the AI voice never reads the Quran")
        for s in (sentences(text) if part != "title" else [re.sub(r"[«»\u200c\u200d]", "", text)]):
            segs.append({"part": part, "text": s})
    eng = engine()
    if eng == "elevenlabs":
        vname, vid = el_voice(hid)
        tries, eng_label = EL_TRIES, f"ElevenLabs {EL_MODEL}, voice {vname}"
    else:
        ref, ref_text = ref_voice()
        tries, eng_label = TRIES, "SILMA TTS v1 (Apache-2.0), local CPU"
    best = {}
    todo = list(range(len(segs)))
    for attempt in range(tries):
        items = [{"text": segs[i]["text"], "wav": str(d / f"seg_{i:02d}_t{attempt}.wav"), "seed": 7 + 101 * attempt + i} for i in todo]
        if eng == "elevenlabs":
            run_tts_eleven(items, vid, d)
        else:
            run_tts(items, ref, ref_text, d)
        heard = run_asr([{"wav": it["wav"], "text": it["text"]} for it in items], d)
        for i, it in zip(todo, items):
            h = heard[it["wav"]]
            if i not in best or h["match"] > best[i]["match"]:
                best[i] = {**h, "take": attempt}
        todo = [i for i in todo if best[i]["match"] < THRESH]
        print(f"try {attempt + 1}: {len(segs) - len(todo)}/{len(segs)} sentences at >= {THRESH:.0%}", flush=True)
        if not todo:
            break
    for i, s in enumerate(segs):
        b = best[i]
        final = d / f"seg_{i:02d}.wav"
        pathlib.Path(b["wav"]).replace(final)
        s.update(wav=final.name, duration=round(duration(str(final)), 3), heard=b["heard"], match=b["match"],
                 flagged=b["match"] < THRESH)
    for f in d.glob("seg_*_t*.wav"):
        f.unlink()
    for f in d.glob("_*"):
        f.unlink()
    meta = {"hadeethenc_id": str(hid), "engine": eng_label, "check": f"faster-whisper small, threshold {THRESH}",
            "segments": segs, "flagged": [i for i, s in enumerate(segs) if s["flagged"]]}
    (d / "vo.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"h{hid}: {len(segs)} sentences, {sum(s['duration'] for s in segs):.1f} s of voice, flagged {meta['flagged']}")
    return meta


if __name__ == "__main__":
    a = sys.argv[1:]
    parts = a[a.index("--parts") + 1].split(",") if "--parts" in a else ("title", "hadeeth")
    out = a[a.index("--out") + 1] if "--out" in a else None
    labels_rd = a[a.index("--labels") + 1] if "--labels" in a else None
    make(a[0], parts, out, labels_rd)
