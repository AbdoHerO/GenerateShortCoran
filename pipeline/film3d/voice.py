"""The narrator's voice of a story film: takes the music out from under it (MDX-Net « Kim Vocal 2 », open model, on the CPU), then cuts it to the film.

  python voice.py clean <in.mp3> <out.wav> [from to]     the voice alone, 44.1 kHz stereo -> mono 48 kHz (works in pieces of 60 s, starts again where it stopped)
  Cut([(a, b), 1.5, (c, d)]).write(clean.wav, out.wav)   pieces of the recording (seconds) and silences, in the order of the film; .at(source second) -> film second
"""
import subprocess
import sys
from pathlib import Path

import numpy as np

SR = 44100


def read(path, a=None, b=None, sr=SR, ch=2):
    c = ["ffmpeg", "-v", "error"] + (["-ss", str(a)] if a else []) + (["-t", str(b - (a or 0))] if b else []) + ["-i", str(path), "-f", "f32le", "-ac", str(ch), "-ar", str(sr), "-"]
    return np.frombuffer(subprocess.run(c, capture_output=True, check=True).stdout, "f4").reshape(-1, ch).T.copy()


def save(path, x, sr=48000):
    x = np.atleast_2d(x); subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ac", str(len(x)), "-ar", str(sr), "-i", "-", "-c:a", "pcm_s16le", str(path)], input=x.T.astype("f4").tobytes(), check=True)


class Separator:
    N, HOP, F, T, COMP = 7680, 1024, 3072, 256, 1.009

    def __init__(s, model, threads=2):
        import onnxruntime as ort
        o = ort.SessionOptions(); o.intra_op_num_threads = threads; o.inter_op_num_threads = 1; o.enable_cpu_mem_arena = False; o.enable_mem_pattern = False; s.net = ort.InferenceSession(str(model), o, providers=["CPUExecutionProvider"]); s.w = np.hanning(s.N + 1)[:-1].astype("f4")

    def _fwd(s, x):
        x = np.pad(x, ((0, 0), (s.N // 2, s.N // 2)), "reflect"); i = np.arange(s.T)[:, None] * s.HOP + np.arange(s.N); z = np.fft.rfft(x[:, i] * s.w, axis=-1)[..., :s.F]; return np.stack([z.real, z.imag], 1).transpose(0, 1, 3, 2).reshape(4, s.F, s.T).astype("f4")

    def _inv(s, y, n):
        y = y.reshape(2, 2, s.F, s.T); z = np.zeros((2, s.T, s.N // 2 + 1), "c8"); z[..., :s.F] = (y[:, 0] + 1j * y[:, 1]).transpose(0, 2, 1); f = np.fft.irfft(z, axis=-1) * s.w; L = s.N + s.HOP * (s.T - 1); o, q = np.zeros((2, L)), np.zeros(L)
        for t in range(s.T):
            o[:, t * s.HOP:t * s.HOP + s.N] += f[:, t]; q[t * s.HOP:t * s.HOP + s.N] += s.w ** 2
        return (o / np.maximum(q, 1e-8))[:, s.N // 2:s.N // 2 + n]

    def __call__(s, x):
        n = s.HOP * (s.T - 1); tr = s.N // 2; g = n - 2 * tr; m = x.shape[1]; P = np.pad(x, ((0, 0), (tr, tr + g))); out = np.zeros((2, m + g), "f4"); name = s.net.get_inputs()[0].name
        for a in range(0, m, g):
            c = P[:, a:a + n]; c = np.pad(c, ((0, 0), (0, n - c.shape[1]))); y = s._fwd(c); y[:, :3] = 0; r = s.net.run(None, {name: y[None]})[0][0]; w = s._inv(r, n)[:, tr:tr + g]; e = min(g, out.shape[1] - a); out[:, a:a + e] = w[:, :e]
        return out[:, :m] * s.COMP


def clean(src, out, a=0.0, b=None, model=None, threads=2):
    out = Path(out); tmp = out.with_suffix(".parts"); tmp.mkdir(parents=True, exist_ok=True); d = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(src)], capture_output=True, text=True).stdout); b = min(b or d, d); S = Separator(model, threads); k, t = 0, a
    while t < b - .01:
        f = tmp / f"{k:04d}.npy"; e = min(t + 60, b)
        if not f.exists():
            p = max(t - 1.0, 0); y = S(read(src, p, min(e + 1.0, d)))[:, int(round((t - p) * SR)):]; y = y[:, :int(round((e - t) * SR))]; np.save(tmp / "w.npy", y.mean(0).astype("f4")); (tmp / "w.npy").rename(f); print(f"{out.name} {e - a:.0f}/{b - a:.0f}s", flush=True)
        k += 1; t = e
    x = np.concatenate([np.load(tmp / f"{i:04d}.npy") for i in range(k)]); subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ac", "1", "-ar", str(SR), "-i", "-", "-af", "aresample=48000:resampler=soxr", "-c:a", "pcm_s16le", str(out)], input=x.astype("f4").tobytes(), check=True); print("CLEAN", out, flush=True)


class Cut:
    """pieces = (a, b) seconds of the recording, or a number = silence; `lead` seconds of silence first."""

    def __init__(s, pieces, lead=0.0):
        s.map, t = [], lead; s.lead = lead
        for p in pieces:
            if isinstance(p, (int, float)):
                t += p
            else:
                s.map.append((p[0], p[1], t)); t += p[1] - p[0]
        s.duration = t

    def at(s, x, n=0):
        """Film second of a second of the recording (n-th use, when a piece is used twice)."""
        hit = [t + (x - a) for a, b, t in s.map if a - .05 <= x <= b + .05]
        if not hit:
            raise KeyError(f"{x} s is not in the film: {s.map}")
        return hit[min(n, len(hit) - 1)]

    def write(s, src, out, tail=0.0, lufs=-16.0):
        x = read(src, sr=48000, ch=1)[0]; y = np.zeros(int((s.duration + tail) * 48000) + 1, "f4"); f = int(.012 * 48000); r = .5 - .5 * np.cos(np.linspace(0, np.pi, f))
        for a, b, t in s.map:
            p = x[int(a * 48000):int(b * 48000)].copy(); p[:f] *= r; p[-f:] *= r[::-1]; i = int(t * 48000); y[i:i + len(p)] += p[:len(y) - i]
        p = Path(out).with_suffix(".raw.wav"); save(p, y); subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(p), "-af", f"highpass=f=70,acompressor=threshold=-22dB:ratio=2.2:attack=8:release=140:makeup=1.6,loudnorm=I={lufs}:TP=-1.5:LRA=9", "-ar", "48000", "-ac", "1", "-c:a", "pcm_s16le", str(out)], check=True); p.unlink(); return out


def mute(f, spans):
    """Words that must not be heard: (from, to) seconds of the FILM become quiet, with a very soft digital crackle in their place."""
    if not spans:
        return
    sr = 48000; x = read(f, sr=sr, ch=1); g = np.random.default_rng(7); e = int(.018 * sr)
    for a, b in spans:
        i, j = int(a * sr), int(b * sr); w = np.ones(j - i, "f4"); r = .5 - .5 * np.cos(np.linspace(0, np.pi, e)); w[:e] = r; w[-e:] = r[::-1]; n = (j - i) // 1200 + 1
        k = np.repeat(g.standard_normal(n * 60) * np.repeat(g.random(n) > .45, 60), 20)[:j - i].astype("f4") * .022; x[:, i:j] = x[:, i:j] * (1 - w) + k * w
    save(f, x)


if __name__ == "__main__":
    if sys.argv[1] == "clean":
        q = [float(v) for v in sys.argv[4:6]]; clean(sys.argv[2], sys.argv[3], *(q or (0.0, None)), model=Path(__file__).resolve().parents[2] / "data/film3d/kim_vocal_2.onnx")
