"""Sound design of the long horror films (docs/podcast_reels/HORROR_STORYBOARD.md, section 5): a quiet bed and events under the voice.

Everything is synthesised here from noise and sine waves: no music, no recording of anybody else, nothing to license.
  tales_sound.py demo <out.wav>            every sound once, for a check
Used by tales_build.py when a storyboard has "sound": mix(voice.wav, cues, offset, out.wav)."""
import subprocess
import sys

import numpy as np
from scipy.signal import butter, sosfilt, sosfiltfilt

SR = 48000
BEDS = ("wind", "night", "fire", "car", "rain", "room", "crowd", "dread")
EVENTS = ("knock", "door", "door_slam", "steps", "steps_sand", "heartbeat", "thunder", "dog", "engine_start", "engine_fail", "brakes", "glass", "phone", "whoosh", "boom", "riser", "silence")
# level of each sound at gain 1, in dB below full scale (RMS of a bed, peak of an event); the voice is at about -16 LUFS
LEVEL = {"wind": -34, "night": -40, "fire": -36, "car": -36, "rain": -36, "room": -42, "crowd": -40, "dread": -33,
         "knock": -13, "door": -20, "door_slam": -11, "steps": -21, "steps_sand": -23, "heartbeat": -14, "thunder": -13, "dog": -26, "engine_start": -19, "engine_fail": -19, "brakes": -20,
         "glass": -18, "phone": -22, "whoosh": -18, "boom": -9, "riser": -17}


def bp(x, lo, hi, order=2):
    return sosfilt(butter(order, [lo, hi], "bandpass", fs=SR, output="sos"), x)


def lp(x, hi, order=2):
    return sosfilt(butter(order, hi, "lowpass", fs=SR, output="sos"), x)


def hp(x, lo, order=2):
    return sosfilt(butter(order, lo, "highpass", fs=SR, output="sos"), x)


def slow(r, n, hz):
    """A smooth random curve 0..1 that changes about `hz` times a second."""
    k = max(4, int(n / SR * hz) + 4)
    y = np.interp(np.linspace(0, k - 1, n), np.arange(k), r.random(k))
    w = max(3, int(SR / hz / 6)) | 1
    c = np.cumsum(np.concatenate([np.full(w, y[0]), y, np.full(w, y[-1])]))
    return ((c[w:] - c[:-w]) / w)[w // 2:w // 2 + n]


def t(d):
    return np.arange(int(d * SR)) / SR


def decay(d, tau, attack=0.002):
    x = t(d)
    return np.minimum(1, x / attack) * np.exp(-x / tau)


def bed(kind, r, d=48.0):
    """A stereo loop of d seconds; its last 3 s melt into its first."""
    n, m = int((d + 3) * SR), int(3 * SR)
    noise = lambda: r.standard_normal(n)
    x = np.arange(n) / SR
    if kind == "wind":
        g = 0.25 + slow(r, n, 0.22) ** 1.6
        ch = [bp(noise(), 90, 420) * g + bp(noise(), 380, 900) * 0.5 * slow(r, n, 0.3) ** 2 * g + bp(noise(), 1100, 1500, 1) * 0.12 * slow(r, n, 0.5) ** 3 for _ in range(2)]
    elif kind == "night":
        def cricket(f, rate, ph):
            chirp = (np.sin(2 * np.pi * rate * x + ph) > 0.2) * (0.5 + 0.5 * np.sin(2 * np.pi * 31 * x)) * (slow(r, n, 0.4) > 0.35)
            return np.sin(2 * np.pi * f * x) * lp(chirp.astype(float), 90)
        a, b, c = cricket(4180, 1.7, 0), cricket(4630, 1.25, 1.1), cricket(3890, 0.8, 2.2)
        air = lp(noise(), 300) * 0.25
        ch = [a + 0.45 * b + 0.2 * c + air, 0.4 * a + b + 0.3 * c + air]
    elif kind == "fire":
        hiss = bp(noise(), 300, 2600) * (0.3 + 0.7 * slow(r, n, 2.5))
        cr = np.zeros(n)
        for p in r.integers(0, n - 4000, int(d * 9)):
            q = r.integers(200, 1800); cr[p:p + q] += r.standard_normal(q) * np.exp(-np.arange(q) / (q / 5)) * r.random() ** 2 * 2.6
        rumble = lp(noise(), 120) * 1.6 * (0.4 + slow(r, n, 1.2))
        ch = [hiss * 0.35 + hp(cr, 700) + rumble, hiss * 0.35 + 0.7 * hp(np.roll(cr, 70), 700) + rumble]
    elif kind == "car":
        f = 41 + 3 * slow(r, n, 0.2); ph = 2 * np.pi * np.cumsum(f) / SR
        eng = np.sin(ph) + 0.5 * np.sin(2 * ph + 0.4) + 0.25 * np.sin(3 * ph) + 0.12 * np.sin(4.02 * ph)
        ch = [eng * 0.8 + lp(noise(), 240) * 1.7 + bp(noise(), 300, 900, 1) * 0.22 * (0.5 + slow(r, n, 0.3)) for _ in range(2)]
    elif kind == "rain":
        dr = np.zeros(n); dr[r.integers(0, n, int(d * 260))] = r.standard_normal(int(d * 260)) * 6
        ch = [bp(noise(), 700, 7500, 1) * 0.6 + bp(np.roll(dr, 900 * i), 900, 5000) for i in range(2)]
    elif kind == "room":
        hum = np.sin(2 * np.pi * 50 * x) + 0.4 * np.sin(2 * np.pi * 100 * x + 1) + 0.12 * np.sin(2 * np.pi * 150 * x)
        ch = [hum * 0.6 * (0.8 + 0.2 * slow(r, n, 0.2)) + lp(noise(), 180) * 0.9 for _ in range(2)]
    elif kind == "crowd":
        ch = []
        for _ in range(2):
            y = np.zeros(n)
            for f0 in (118, 142, 171, 205, 131):
                syl = np.clip(slow(r, n, 4.2) * 2.4 - 0.9, 0, 1) * (slow(r, n, 0.35) > 0.4)
                pit = f0 * (0.94 + 0.12 * slow(r, n, 1.5)); w = ((np.cumsum(pit) / SR) % 1) * 2 - 1
                y += bp(w, 280 + 260 * r.random(), 900 + 700 * r.random(), 1) * lp(syl, 12)
            ch.append(lp(y, 1300) + lp(noise(), 300) * 0.15)
    elif kind == "dread":
        a = sum(np.sin(2 * np.pi * f * x + p) * (0.5 + 0.5 * slow(r, n, 0.13)) for f, p in ((36.7, 0), (38.9, 1), (55.1, 2), (73.6, 3)))
        ch = [a + bp(noise(), 60, 190) * 0.9 * slow(r, n, 0.2) + 0.04 * bp(noise(), 1700, 2100) * slow(r, n, 0.15) ** 3 for _ in range(2)]
    else:
        raise SystemExit(f"FAILED: no bed {kind}")
    y = np.stack(ch, 1)
    k = np.linspace(0, 1, m)[:, None]
    y[:m] = y[:m] * np.sqrt(k) + y[-m:] * np.sqrt(1 - k)
    y = y[:-m]
    return (y / np.sqrt((y ** 2).mean()) * 10 ** (LEVEL[kind] / 20)).astype("f4")


def wet(y, r, size=0.9, mix=0.25):
    """A small dark room or a far valley around a dry sound."""
    n = int(size * SR); ir = r.standard_normal((n, 2)) * np.exp(-np.arange(n) / (n / 4.5))[:, None]
    ir = np.stack([lp(ir[:, i], 2600) for i in range(2)], 1); N = len(y) + n; F = 1 << (N - 1).bit_length()
    dry = np.zeros((N, 2)); dry[:len(y)] = y[:, None] if y.ndim == 1 else y
    rv = np.stack([np.fft.irfft(np.fft.rfft(dry[:, i], F) * np.fft.rfft(ir[:, i], F), F)[:N] for i in range(2)], 1)
    return dry + rv / (np.abs(rv).max() + 1e-9) * np.abs(dry).max() * mix * 2


def event(kind, r, dur=None):
    N = lambda d: r.standard_normal(int(d * SR))
    if kind in ("knock", "door_slam"):
        hit = lambda a: (np.sin(2 * np.pi * 96 * t(.4)) * decay(.4, .045) + 0.6 * np.sin(2 * np.pi * 187 * t(.4)) * decay(.4, .03) + bp(N(.4), 250, 1600) * decay(.4, .012) * 0.8) * a
        if kind == "door_slam":
            y = np.zeros(int(1.2 * SR)); y[:int(.4 * SR)] += hit(1); y += lp(N(1.2), 160) * decay(1.2, .14) * 2.4; y = wet(y, r, 1.4, .4)
        else:
            y = np.zeros(int(1.5 * SR))
            for i, p in enumerate((0, .27, .53)): y[int(p * SR):int(p * SR) + int(.4 * SR)] += hit((.8, .9, 1)[i])
            y = wet(y, r, .9, .25)
    elif kind == "door":
        d = dur or 1.7; x = t(d); f = 260 + 190 * slow(r, len(x), 2.2) + 120 * np.sin(np.pi * x / d)
        grains = (np.sin(2 * np.pi * np.cumsum(28 + 40 * slow(r, len(x), 3)) / SR) > .55) * 1.0
        y = wet(bp((((np.cumsum(f) / SR) % 1) * 2 - 1) * lp(grains, 700), 300, 3200) * np.sin(np.pi * x / d) ** .6, r, 1.1, .35)
    elif kind in ("steps", "steps_sand"):
        d = dur or 2.4; y = np.zeros(int((d + .4) * SR)); p = 0.0; k = 0
        while p < d:
            if kind == "steps":
                s = lp(N(.22), 210) * decay(.22, .035) * 3 + bp(N(.22), 900, 3200) * decay(.22, .012) * .5
            else:
                s = bp(N(.34), 500, 4200, 1) * np.sin(np.pi * t(.34) / .34) ** 2 * (.5 + .5 * slow(r, int(.34 * SR), 30))
            i = int(p * SR); y[i:i + len(s)] += s * (1 if k % 2 else .82); p += .56 + .05 * r.random(); k += 1
        y = wet(y, r, .7, .15)
    elif kind == "heartbeat":
        d = dur or 4.0; y = np.zeros(int((d + .5) * SR)); p = 0.0
        while p < d:
            for o, a, f in ((0, 1, 52), (.27, .7, 61)):
                i = int((p + o) * SR); s = np.sin(2 * np.pi * f * t(.3)) * decay(.3, .06, .012) * a; m = min(len(s), len(y) - i); y[i:i + m] += s[:m]
            p += .92
        y = np.stack([y, y], 1)
    elif kind == "thunder":
        y = np.zeros(int(5 * SR))
        for p, a in ((0, 1), (.35, .7), (.9, .55), (1.7, .35)):
            i = int(p * SR); s = lp(N(5 - p), 190 - 60 * p) * decay(5 - p, .8, .03) * a; y[i:i + len(s)] += s
        y = wet(y + np.concatenate([bp(N(.5), 400, 2200) * decay(.5, .07, .01) * .25, np.zeros(len(y) - int(.5 * SR))]), r, 2.4, .5)
    elif kind == "dog":
        y = np.zeros(int(2.6 * SR))
        for p in (0, .34, 1.25, 1.58):
            x = t(.2); f = 520 - 900 * x + 160 * np.sin(np.pi * x / .2); s = (np.sin(2 * np.pi * np.cumsum(f) / SR) + .6 * np.sin(4 * np.pi * np.cumsum(f) / SR) + N(.2) * .35) * np.sin(np.pi * x / .2) ** .7
            i = int(p * SR); y[i:i + len(s)] += bp(s, 350, 2400)
        y = wet(lp(y, 1500), r, 2.2, .9)
    elif kind in ("engine_start", "engine_fail"):
        d = 2.0 if kind == "engine_start" else 3.0; x = t(d); crank = (np.sin(2 * np.pi * 9.5 * x) > -.2) * 1.0
        y = lp((((x * 74) % 1) * 2 - 1) * crank + N(d) * .4 * crank, 900) * np.minimum(1, (d - x) / .15)
        if kind == "engine_start":
            z = t(2.6); f = 28 + 52 * np.exp(-z / .5) + 8; ph = 2 * np.pi * np.cumsum(f) / SR; run = (np.sin(ph) + .6 * np.sin(2 * ph) + .3 * np.sin(3 * ph) + lp(N(2.6), 300) * .8) * np.minimum(1, z / .1) * np.exp(-z / 1.5) * 1.6
            y = np.concatenate([y[:int(1.2 * SR)], run])
        y = np.stack([y, y], 1)
    elif kind == "brakes":
        d = 1.6; x = t(d); f = 1150 - 330 * x + 25 * np.sin(2 * np.pi * 27 * x); y = wet((np.sin(2 * np.pi * np.cumsum(f) / SR) * .5 + bp(N(d), 700, 2600) * .9) * np.minimum(1, x / .08) * np.exp(-x / .9), r, 1.2, .3)
    elif kind == "glass":
        y = np.zeros(int(1.3 * SR))
        for _ in range(16):
            i = int(r.random() ** 2 * .45 * SR); f = r.uniform(2100, 7200); s = np.sin(2 * np.pi * f * t(.5)) * decay(.5, r.uniform(.02, .1)) * r.random(); y[i:i + len(s)] += s
        y = wet(y + np.concatenate([hp(N(.25), 1800) * decay(.25, .03) * .7, np.zeros(len(y) - int(.25 * SR))]), r, .8, .2)
    elif kind == "phone":
        d = dur or 2.0; x = t(d); y = (np.sin(2 * np.pi * 1318 * x) + np.sin(2 * np.pi * 1568 * x)) * ((x * 14 % 1) < .6) * ((x % 2) < 1.1); y = wet(lp(y, 3500), r, .5, .15)
    elif kind == "whoosh":
        d = dur or .9; x = t(d); y = N(d) * np.sin(np.pi * x / d) ** 2; y = np.stack([bp(y, 250, 1500) * np.linspace(1, .3, len(x)), bp(y, 300, 1900) * np.linspace(.3, 1, len(x))], 1)
    elif kind == "boom":
        x = t(3.0); f = 34 + 60 * np.exp(-x / .07); y = wet(np.tanh(np.sin(2 * np.pi * np.cumsum(f) / SR) * decay(3, .55, .004) * 2.2) + lp(N(3), 400) * decay(3, .05) * 1.2, r, 2.2, .3)
    elif kind == "riser":
        d = dur or 4.0; x = t(d); u = x / d; f = 70 * 2 ** (2.0 * u); y = np.sin(2 * np.pi * np.cumsum(f) / SR) * .5 + np.sin(2 * np.pi * np.cumsum(f * 1.503) / SR) * .3 + bp(N(d), 300, 2400) * u
        y = np.stack([y, np.roll(y, 500)], 1) * (u ** 2.2 * np.minimum(1, (d - x) / .03))[:, None]
    else:
        raise SystemExit(f"FAILED: no event {kind}")
    y = np.asarray(y, float); y = np.stack([y, y], 1) if y.ndim == 1 else y
    y = np.stack([hp(y[:, i], 28) for i in range(2)], 1)
    return (y / (np.abs(y).max() + 1e-9) * 10 ** (LEVEL[kind] / 20)).astype("f4")


def check(cues, dur):
    """Errors of a storyboard's sound list (for the gate)."""
    err = []
    for i, c in enumerate(cues):
        k, a = c.get("kind"), c.get("at", -1)
        if k not in BEDS + EVENTS: err.append(f"sound {i} at {a}: no such sound: {k}")
        elif k in BEDS and not (isinstance(c.get("to"), (int, float)) and a < c["to"] <= dur + 0.3): err.append(f"sound {i} at {a}: the bed {k} needs \"to\" after \"at\", inside the story")
        if not 0 <= a <= dur: err.append(f"sound {i} at {a} is outside the story")
        if not 0 <= c.get("gain", 0.7) <= 1: err.append(f"sound {i} at {a}: gain is 0..1")
    return err


def mix(voice_wav, cues, offset, out_wav, seed=7):
    """Voice + beds + events -> out_wav. `offset` = the cover's seconds before story time 0. Beds sink by 5 dB while the voice speaks; nothing clips."""
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(voice_wav), "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    v = np.frombuffer(raw, np.float32).reshape(-1, 2)
    n, hop = len(v), SR // 100
    lev = np.sqrt((v[:n // hop * hop].mean(1).reshape(-1, hop) ** 2).mean(1)); talk = (lev > 0.012).astype(float)
    sos = butter(1, 1.4, "lowpass", fs=100, output="sos"); talk = np.clip(sosfiltfilt(sos, talk), 0, 1)
    duck = 10 ** (-5 * talk / 20)                                                     # one value every 10 ms
    r, loops, back = np.random.default_rng(seed), {}, np.zeros((n, 2), "f4")
    hush = np.ones(len(duck))
    for c in cues:                                                                     # silence: every bed goes away
        if c["kind"] == "silence":
            a, b = c["at"] + offset, c["at"] + offset + c.get("dur", 1.5); x = np.arange(len(hush)) / 100
            hush = np.minimum(hush, np.clip(np.maximum((a - x) / 0.25, (x - b) / 1.2), 0, 1))
    env = lambda i, j: np.interp(np.arange(i, j), np.arange(len(duck)) * hop, duck * hush).astype("f4")[:, None]
    for c in cues:
        if c["kind"] not in BEDS:
            continue
        L = loops.setdefault(c["kind"], bed(c["kind"], r)) if c["kind"] not in loops else loops[c["kind"]]
        i, j = max(0, int((c["at"] + offset) * SR)), min(n, int((c["to"] + offset) * SR)); f = min(int(1.6 * SR), (j - i) // 2)
        for p in range(i, j, 30 * SR):
            q = min(j, p + 30 * SR); k = np.arange(p, q)
            g = np.minimum(1, np.minimum((k - i) / f, (j - k) / f)).astype("f4")[:, None] * c.get("gain", 0.7)
            back[p:q] += L[k % len(L)] * g * env(p, q)
    for c in cues:
        if c["kind"] in EVENTS and c["kind"] != "silence":
            e = event(c["kind"], r, c.get("dur")) * c.get("gain", 0.7); i = int((c["at"] + offset) * SR); j = min(n, i + len(e))
            if i < n: back[i:j] += e[:j - i]
    y = v + back; pk = np.abs(y); over = pk > 0.89
    y[over] = np.sign(y[over]) * (0.89 + 0.1 * np.tanh((pk[over] - 0.89) / 0.1))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ac", "2", "-ar", str(SR), "-i", "-", "-c:a", "pcm_s16le", str(out_wav)], input=y.astype("f4").tobytes(), check=True)
    s = lambda z: 20 * np.log10(np.sqrt(float((z ** 2).mean())) + 1e-9)
    return {"voice_db": round(s(v), 1), "bed_db": round(s(back), 1), "peak": round(float(np.abs(y).max()), 3)}


if __name__ == "__main__":
    r = np.random.default_rng(3); seq = []
    for k in BEDS: seq += [(k, bed(k, r)[:4 * SR] * 3)]
    for k in EVENTS[:-1]: seq += [(k, event(k, r))]
    pos = 0
    for k, y in seq:
        print(f"{pos / SR:6.1f} s {k:13} {len(y) / SR:4.1f} s  peak {np.abs(y).max():.3f}  rms {20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9):.1f} dB  centre {np.sum(np.abs(np.fft.rfft(y[:, 0])) * np.fft.rfftfreq(len(y), 1 / SR)) / np.sum(np.abs(np.fft.rfft(y[:, 0]))):.0f} Hz"); pos += len(y) + SR // 2
    z = np.concatenate([np.concatenate([y, np.zeros((SR // 2, 2), "f4")]) for _, y in seq])
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ac", "2", "-ar", str(SR), "-i", "-", "-c:a", "pcm_s16le", sys.argv[2]], input=np.clip(z, -1, 1).astype("f4").tobytes(), check=True)
