"""Sounds of the story films: pipeline/tales_sound.py (wind, night, fire, car, rain, room, crowd, dread; knock, door, steps, heartbeat, thunder, dog, phone, boom, riser ...) and the ones below. All synthesised: no music, nothing of anybody else.

  A cue = ("typing", at, dur, gain) for an event, ("hum", at, to, gain) for a bed; shots carry them as sound=[...] with the times of the shot, films as FILM["sound"] with the times of the film.
  python sound.py demo <out.wav>
"""
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import tales_sound as T
from tales_sound import SR, bp, decay, hp, lp, slow, t, wet

BEDS = {"hum": -39, "tension": -31, "sea": -35, "insects": -41, "city": -38, "train": -36, "tv": -40, "drips": -37, "servers": -37, "forest": -38, "horse": -33}
EVENTS = {"typing": -24, "beep": -19, "glitch": -17, "power_down": -14, "power_up": -16, "tick": -27, "paper": -24, "sting": -10, "cloth": -27, "switch": -20, "digging": -18, "splash": -16, "breath": -25, "steps_gravel": -23, "cat": -22, "birds": -28, "keys": -22, "chair": -20, "cry": -26, "bell_shop": -20, "gun": -9, "coins": -21, "horn": -20, "low_hit": -12, "reverse": -17, "camera": -20, "steps_wood": -20, "run": -18}
T.LEVEL.update(BEDS); T.LEVEL.update(EVENTS); T.BEDS = tuple(T.BEDS) + tuple(BEDS); T.EVENTS = tuple(T.EVENTS) + tuple(EVENTS)
_bed, _event = T.bed, T.event
tau = 2 * np.pi


def saw(f):
    return ((np.cumsum(f) / SR) % 1) * 2 - 1


def bed(kind, r, d=48.0):
    if kind not in BEDS:
        return _bed(kind, r, d)
    n, m = int((d + 3) * SR), int(3 * SR); x = np.arange(n) / SR; N = lambda: r.standard_normal(n)   # noqa: E731
    if kind == "hum":                                             # a computer: fan and a thin electric tone
        ch = [bp(N(), 90, 420) * .9 + bp(N(), 700, 1500, 1) * .18 + .20 * np.sin(tau * 120 * x) + .05 * np.sin(tau * 4180 * x + i) * slow(r, n, .3) for i in range(2)]
    elif kind == "servers":
        ch = [bp(N(), 150, 900) * .8 + bp(N(), 1800, 4200, 1) * .28 + .22 * np.sin(tau * 98 * x) + .12 * np.sin(tau * 197 * x + i) for i in range(2)]
    elif kind == "tension":                                       # a dark tone that breathes; two notes that rub
        a = sum(saw(np.full(n, f)) * (.35 + .65 * slow(r, n, .09)) for f in (43.65, 43.95, 65.4, 87.3)); hi = np.sin(tau * 466.2 * x) + np.sin(tau * 493.9 * x); g = slow(r, n, .11) ** 3; ch = [lp(a, 210) + .05 * hi * g + bp(N(), 200, 500) * .25 * slow(r, n, .2) for _ in range(2)]
    elif kind == "sea":
        g = (.5 + .5 * np.sin(tau * x / 8.5 + 2 * slow(r, n, .08))) ** 2; ch = [lp(N(), 500) * (.5 + g) + bp(N(), 700, 4200, 1) * g ** 1.5 * .9 for _ in range(2)]
    elif kind == "insects":
        ch = [sum(np.sin(tau * f * x) * lp(((np.sin(tau * q * x + p) > .1) * (slow(r, n, .3) > .3)).astype(float), 60) for f, q, p in ((5210, 11, 0), (4890, 7.3, 1), (6120, 13, 2))) + lp(N(), 260) * .2 for _ in range(2)]
    elif kind == "city":
        ch = [lp(N(), 260) * 1.6 * (.5 + slow(r, n, .15)) + bp(N(), 300, 1100, 1) * .3 * slow(r, n, .2) ** 2 for _ in range(2)]
    elif kind == "train":
        k = np.zeros(n)
        for p in np.arange(0, d + 2, .74):
            for o in (0, .16):
                i = int((p + o) * SR); s = lp(r.standard_normal(int(.12 * SR)), 420) * np.exp(-np.arange(int(.12 * SR)) / 900); k[i:i + len(s)] += s[:n - i] * 5
        ch = [lp(N(), 330) * 1.2 + k for _ in range(2)]
    elif kind == "tv":
        ch = [bp(N(), 400, 1500, 1) * np.clip(slow(r, n, 4) * 2.2 - .8, 0, 1) for _ in range(2)]
    elif kind == "drips":
        y = np.zeros(n)
        for p in np.sort(r.uniform(0, d + 1, int(d * .55))):
            i = int(p * SR); f = r.uniform(700, 1500); z = t(.25); s = np.sin(tau * f * (z + z * z * 1.2)) * np.exp(-z / .035) * r.uniform(.4, 1); y[i:i + len(s)] += s[:n - i] * 6
        w = wet(y, r, 1.8, .7)[:n]; ch = [w[:, i] + lp(N(), 140) * .5 for i in range(2)]
    elif kind == "forest":
        g = .3 + slow(r, n, .2) ** 1.5; ch = [bp(N(), 500, 3200, 1) * .5 * g * (.6 + .4 * slow(r, n, 1.5)) + bp(N(), 90, 400) * g for _ in range(2)]
    elif kind == "horse":                                         # a horse at a trot before a cart
        y = np.zeros(n)
        for p in np.arange(0, d + 2, .36):
            for o in (0, .15):
                i = int((p + o + r.uniform(0, .015)) * SR); s = bp(r.standard_normal(int(.1 * SR)), 380, 1700) * np.exp(-np.arange(int(.1 * SR)) / 620); y[i:i + len(s)] += s[:n - i] * r.uniform(3, 5)
        ch = [y + lp(N(), 300) * .8 * (.6 + .4 * slow(r, n, 3)) for _ in range(2)]
    y = np.stack(ch, 1); k = np.linspace(0, 1, m)[:, None]; y[:m] = y[:m] * np.sqrt(k) + y[-m:] * np.sqrt(1 - k); y = y[:-m]; return (y / np.sqrt((y ** 2).mean()) * 10 ** (BEDS[kind] / 20)).astype("f4")


def event(kind, r, dur=None):
    if kind not in EVENTS:
        return _event(kind, r, dur)
    N = lambda d: r.standard_normal(int(d * SR))                  # noqa: E731

    def seq(d, step, make, first=0.0, wob=.3):
        y = np.zeros(int((d + 1) * SR)); p = first
        while p < d:
            s = make(); i = int(p * SR); y[i:i + len(s)] += s[:len(y) - i]; p += step * r.uniform(1 - wob, 1 + wob)
        return y
    if kind == "typing":
        y = seq(dur or 3.0, .125, lambda: (bp(N(.05), 1500, 5200) * decay(.05, .006) + lp(N(.05), 500) * decay(.05, .012) * .8) * r.uniform(.4, 1), wob=.75); y = wet(y, r, .4, .1)
    elif kind == "keys":
        y = seq(dur or 1.0, .08, lambda: sum(np.sin(tau * f * t(.18)) * decay(.18, .03) for f in r.uniform(3200, 7600, 3)) * r.uniform(.3, 1), wob=.7)
    elif kind == "beep":
        y = np.zeros(int(.7 * SR))
        for p, f in ((0, 880), (.11, 1174)):
            s = np.sin(tau * f * t(.35)) * decay(.35, .09, .004); i = int(p * SR); y[i:i + len(s)] += s
        y = wet(y, r, .6, .2)
    elif kind == "glitch":
        d = dur or .8; y = np.zeros(int(d * SR)); p = 0
        while p < len(y) - 3000:
            q = int(r.integers(600, 5200)); q = min(q, len(y) - p); y[p:p + q] += [lambda: np.sign(np.sin(tau * r.uniform(60, 2400) * np.arange(q) / SR)) * .5, lambda: r.standard_normal(q) * .4, lambda: np.zeros(q)][r.integers(0, 3)](); p += q
        y = lp(y, 5200)
    elif kind in ("power_down", "power_up"):
        d = dur or 1.8; x = t(d); u = x / d; u = u if kind == "power_down" else 1 - u; f = 40 + 420 * (1 - u) ** 2.2; y = lp(saw(f), 1500) * (1 - u) ** .5 * np.minimum(1, x / .02) * np.minimum(1, (d - x) / .05); y = wet(y + (lp(N(d), 220) * decay(d, .05) * 2.5 if kind == "power_down" else 0), r, 1.4, .3)
    elif kind == "tick":
        d = dur or 6.0; k = [0]
        def one():
            k[0] += 1; return (np.sin(tau * (2300 if k[0] % 2 else 1900) * t(.05)) + bp(N(.05), 1500, 6000)) * decay(.05, .005)   # noqa: E306
        y = wet(seq(d, 1.0, one, wob=0), r, .7, .25)
    elif kind == "paper":
        d = dur or 1.2; x = t(d); y = bp(N(d), 1400, 7800, 1) * np.clip(slow(r, len(x), 14) * 2 - .8, 0, 1) * np.sin(np.pi * x / d) ** .5
    elif kind == "cloth":
        d = dur or 1.0; x = t(d); y = bp(N(d), 300, 2600, 1) * slow(r, len(x), 7) ** 2 * np.sin(np.pi * x / d)
    elif kind == "sting":                                         # the shock: a hit and rubbing high notes
        d = dur or 2.6; x = t(d); y = sum(saw(np.full(len(x), f * (1 + .004 * np.sin(tau * 6 * x + p)))) for f, p in ((523, 0), (554, 1), (740, 2), (784, 3), (1109, 4))); y = bp(y, 250, 4200, 1) * np.minimum(1, x / .008) * np.exp(-x / .7) * .35 + np.sin(tau * np.cumsum(38 + 70 * np.exp(-x / .06)) / SR) * decay(d, .5, .003) * 1.6; y = wet(y, r, 2.0, .35)
    elif kind == "low_hit":
        x = t(2.2); y = wet(np.sin(tau * np.cumsum(31 + 40 * np.exp(-x / .09)) / SR) * decay(2.2, .45, .006) + lp(N(2.2), 150) * decay(2.2, .12), r, 2.0, .3)
    elif kind == "reverse":
        d = dur or 2.0; x = t(d); y = wet(bp(N(d), 200, 3000, 1) * np.exp(-x / .5), r, 1.0, .3)[:len(x)][::-1]
    elif kind == "switch":
        y = np.concatenate([bp(N(.06), 900, 5200) * decay(.06, .004), np.zeros(int(.03 * SR)), bp(N(.08), 500, 3000) * decay(.08, .01) * .8])
    elif kind == "digging":
        y = wet(seq(dur or 5.0, 1.55, lambda: np.concatenate([bp(N(.35), 500, 4200, 1) * np.sin(np.pi * t(.35) / .35) ** .6, np.zeros(int(.38 * SR)), lp(N(.3), 700) * decay(.3, .06) * 1.4]), wob=.08), r, .8, .15)
    elif kind == "splash":
        d = 1.8; x = t(d); y = wet(bp(N(d), 300, 5200, 1) * decay(d, .28, .01) + lp(N(d), 300) * decay(d, .1, .004) * 2, r, 1.0, .2)
    elif kind == "breath":
        d = dur or 4.0; x = t(d); y = bp(N(d), 500, 2100, 1) * np.clip(np.sin(tau * x / 1.9), 0, 1) ** 1.5 + bp(N(d), 300, 1300, 1) * np.clip(-np.sin(tau * x / 1.9), 0, 1) ** 1.5 * .8
    elif kind in ("steps_gravel", "steps_wood", "run"):
        g = dict(steps_gravel=lambda: bp(N(.2), 700, 6000, 1) * np.sin(np.pi * t(.2) / .2) ** .7 * (.3 + slow(r, int(.2 * SR), 60)), steps_wood=lambda: (np.sin(tau * 118 * t(.25)) * decay(.25, .035) * 1.6 + bp(N(.25), 300, 1500) * decay(.25, .015)), run=lambda: lp(N(.2), 320) * decay(.2, .03) * 2.4 + bp(N(.2), 700, 3600) * decay(.2, .02))[kind]; y = wet(seq(dur or 3.0, .31 if kind == "run" else .57, g, wob=.06), r, .7, .18)
    elif kind == "cat":
        d = .75; x = t(d); f = 520 + 260 * np.sin(np.pi * x / d) ** .8 + 12 * np.sin(tau * 9 * x); y = wet(bp(saw(f), 600, 3800, 1) * np.sin(np.pi * x / d) ** .7, r, 1.2, .3)
    elif kind == "birds":
        y = seq(dur or 5.0, .55, lambda: np.sin(tau * np.cumsum(r.uniform(2600, 4200) + r.uniform(-900, 900) * np.sin(np.linspace(0, r.uniform(3, 9), int(.16 * SR)))) / SR) * np.sin(np.pi * t(.16) / .16) * r.uniform(.2, 1), wob=.8); y = wet(y, r, 1.6, .4)
    elif kind == "chair":
        d = .55; x = t(d); y = wet(bp(saw(150 + 60 * slow(r, len(x), 12)), 250, 2600) * np.sin(np.pi * x / d) + lp(N(d), 300), r, .7, .2)
    elif kind == "cry":                                           # a child's cry, far away
        def one():
            d = r.uniform(.7, 1.1); x = t(d); f = 430 + 130 * np.sin(np.pi * x / d) + 14 * np.sin(tau * 6.5 * x); return (bp(saw(f), 800, 1500, 1) + .6 * bp(saw(f), 2400, 3600, 1)) * np.sin(np.pi * x / d) ** .5   # noqa: E702
        y = lp(seq(dur or 4.0, 1.35, one, wob=.12), 2300); y = wet(y, r, 2.6, 1.0)
    elif kind == "bell_shop":
        y = wet(sum(np.sin(tau * f * t(1.2)) * decay(1.2, q) * a for f, q, a in ((2093, .25, 1), (3322, .16, .6), (4186, .1, .4))), r, .6, .15)
    elif kind == "gun":                                           # always outside the frame, short
        x = t(1.6); y = wet(np.tanh(N(1.6) * decay(1.6, .035, .0005) * 4) + lp(N(1.6), 200) * decay(1.6, .12) * 2, r, 2.2, .5)
    elif kind == "coins":
        y = seq(dur or .9, .09, lambda: sum(np.sin(tau * f * t(.3)) * decay(.3, .05) for f in r.uniform(3000, 6800, 4)) * r.uniform(.3, 1), wob=.8)
    elif kind == "horn":
        d = dur or 1.6; x = t(d); y = wet(lp(saw(np.full(len(x), 311.0)) + saw(np.full(len(x), 392.0)), 1700) * np.minimum(1, x / .04) * np.minimum(1, (d - x) / .1), r, 2.4, .6)
    elif kind == "camera":
        y = np.concatenate([bp(N(.05), 1500, 7000) * decay(.05, .005), np.zeros(int(.07 * SR)), bp(N(.1), 900, 5000) * decay(.1, .012), sum(np.sin(tau * f * t(.7)) for f in (7800, 8100)) * .04 * (1 - t(.7) / .7)])
    y = np.asarray(y, float); y = np.stack([y, y], 1) if y.ndim == 1 else y; y = np.stack([hp(y[:, i], 28) for i in range(2)], 1); return (y / (np.abs(y).max() + 1e-9) * 10 ** (EVENTS[kind] / 20)).astype("f4")


T.bed, T.event = bed, event


def cues_of(F):
    """All cues of a film (script.Film) in film seconds; neighbouring shots with the same bed are joined so that the bed does not stop at every cut."""
    out = []
    def add(c, t0, lim):                                           # noqa: E306
        k, a, b = c[0], c[1], c[2] if len(c) > 2 else None; g = c[3] if len(c) > 3 else .7
        if k in T.BEDS:
            out.append(dict(kind=k, at=max(t0 + a, 0), to=min(t0 + b if b is not None else lim, F.duration), gain=g))
        else:
            out.append(dict(kind=k, at=max(t0 + a, 0), gain=g, **(dict(dur=b) if b else {})))
    for q in F.shots:
        for c in q.more.get("sound", []):
            add(c, q.t, q.t + q.d)
    for c in F.F.get("sound", []):
        add(c, 0.0, F.duration)
    beds = {}
    for c in sorted([c for c in out if c["kind"] in T.BEDS], key=lambda c: c["at"]):
        L = beds.setdefault((c["kind"], c["gain"]), [])
        if L and c["at"] - L[-1]["to"] < .3:
            L[-1]["to"] = max(L[-1]["to"], c["to"])
        else:
            L.append(c)
    return [c for L in beds.values() for c in L] + [c for c in out if c["kind"] not in T.BEDS]


def mix(F, voice, out):
    """The same mix as tales_sound.mix, piece by piece: a film of half an hour must not fill the memory."""
    cues = cues_of(F); e = T.check(cues, F.duration); assert not e, "\n".join(e)
    raw = T.subprocess.run(["ffmpeg", "-v", "error", "-i", str(voice), "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True).stdout; v = np.frombuffer(raw, np.float32).reshape(-1, 2)
    n, hop = len(v), SR // 100; lev = np.sqrt((v[:n // hop * hop].mean(1).reshape(-1, hop) ** 2).mean(1)); talk = np.clip(T.sosfiltfilt(T.butter(1, 1.4, "lowpass", fs=100, output="sos"), (lev > .012).astype(float)), 0, 1)
    duck = 10 ** (-5 * talk / 20); r, loops, back, x = np.random.default_rng(7), {}, np.zeros((n, 2), "f4"), np.arange(len(duck)) / 100
    for c in cues:
        if c["kind"] == "silence":
            a, b = c["at"], c["at"] + c.get("dur", 1.5); duck = duck * 1.0; hush = np.clip(np.maximum((a - x) / .25, (x - b) / 1.2), 0, 1); loops.setdefault("_hush", np.ones(len(duck))); loops["_hush"] = np.minimum(loops["_hush"], hush)
    duck = duck * loops.pop("_hush", 1.0); env = lambda i, j: np.interp(np.arange(i, j), np.arange(len(duck)) * hop, duck).astype("f4")[:, None]   # noqa: E731
    for c in cues:
        if c["kind"] in T.BEDS:
            if c["kind"] not in loops:
                loops[c["kind"]] = T.bed(c["kind"], r).astype("f4")
            L = loops[c["kind"]]; i, j = max(0, int(c["at"] * SR)), min(n, int(c["to"] * SR)); f = min(int(1.6 * SR), (j - i) // 2)
            for p in range(i, j, 30 * SR):
                q = min(j, p + 30 * SR); k = np.arange(p, q); back[p:q] += L[k % len(L)] * np.minimum(1, np.minimum((k - i) / f, (j - k) / f)).astype("f4")[:, None] * c.get("gain", .7) * env(p, q)
    loops.clear()
    for c in cues:
        if c["kind"] in T.EVENTS and c["kind"] != "silence":
            e = T.event(c["kind"], r, c.get("dur")) * c.get("gain", .7); i = int(c["at"] * SR); j = min(n, i + len(e))
            if i < n:
                back[i:j] += e[:j - i]
    w = T.subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ac", "2", "-ar", str(SR), "-i", "-", "-c:a", "pcm_s16le", str(out)], stdin=T.subprocess.PIPE); sv = sb = top = 0.0
    for p in range(0, n, 30 * SR):
        y = v[p:p + 30 * SR] + back[p:p + 30 * SR]; pk = np.abs(y); over = pk > .89; y[over] = np.sign(y[over]) * (.89 + .1 * np.tanh((pk[over] - .89) / .1)); w.stdin.write(y.astype("f4").tobytes())
        sv += float((v[p:p + 30 * SR].astype(float) ** 2).sum()); sb += float((back[p:p + 30 * SR].astype(float) ** 2).sum()); top = max(top, float(np.abs(y).max()))
    w.stdin.close(); assert w.wait() == 0; s = lambda z: round(20 * np.log10(np.sqrt(z / (2 * n)) + 1e-9), 1)   # noqa: E731
    return {"voice_db": s(sv), "bed_db": s(sb), "peak": round(top, 3)}


if __name__ == "__main__":
    r = np.random.default_rng(3); y = [bed(k, r, 6)[:3 * SR] * 3 for k in BEDS] + [event(k, r)[:3 * SR] for k in EVENTS]; T.subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ac", "2", "-ar", str(SR), "-i", "-", sys.argv[2]], input=np.concatenate(y).astype("f4").tobytes(), check=True); print({k: round(len(q) / SR, 1) for k, q in zip([*BEDS, *EVENTS], y)}, all(np.isfinite(q).all() for q in y))
