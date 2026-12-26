"""Builds a story film: voice, sound, pictures shot by shot (several programs at once; stops and goes on), checks, one mp4.

  $BP -X utf8 pipeline/film3d/build.py check  <film>            the script alone: places, people, movements, times, lengths of the shots
  $BP -X utf8 pipeline/film3d/build.py sheet  <film> <out.jpg> [--per 1] [--shots 3,4,9-12]     one picture (or more) of every shot, to look at
  $BP -X utf8 pipeline/film3d/build.py voice  <film>            the cut voice (from data/film3d/voice/<name>.wav)
  $BP -X utf8 pipeline/film3d/build.py frames <film> --jobs 3   the shots -> out/film3d/<film>/shots/NNN_<mark>.mp4 (a shot is drawn again only when its content changed)
  $BP -X utf8 pipeline/film3d/build.py join   <film>            sound + shots -> out/film3d/<film>/<film>.mp4 and its checks
"""
import copy
import functools
import hashlib
import importlib
import json
import os
import subprocess
import sys
import time
from pathlib import Path

import numpy as np

import engine as eg
import script

ROOT = eg.ROOT
FPS = eg.FPS


def out(film):
    p = ROOT / "out/film3d" / film; (p / "shots").mkdir(parents=True, exist_ok=True); return p


def load(film, gl=True):
    F = script.Film(eg.Engine() if gl else None, importlib.import_module(f"films.{film}")); f = Path(__file__).resolve().parent / "films" / f"{film}.leash.json"
    if f.exists():                                                # how far the camera may go where the plate ends (tear.py --fix)
        L = json.loads(f.read_text())
        for q in F.shots:
            if leash_key(q) in L:
                q.cam = copy.copy(q.cam); q.cam.leash = L[leash_key(q)]
    return F


def leash_key(q):
    return f"{q.set}/{q.plate}@{q.t:.2f}"


class Pen:
    """Stands in for the engine to write down what the texts would draw."""

    def __init__(s, w, h):
        s.w, s.h, s.log = w, h, []

    def text(s, key, img, x, y, op=1.0):
        s.log.append((str(key), x, y, round(op, 2)))


@functools.lru_cache(None)
def content(f, stamp):
    return hashlib.sha1(Path(f).read_bytes()).hexdigest()[:12]


def mark(F, i):
    """A fingerprint of the content of a shot: the state at a few moments, its texts, its plates and people."""
    q = F.shots[i]; pl = eg.PLATES / q.set / q.plate if hasattr(eg, "PLATES") else ROOT / "data/film3d/plates" / q.set / q.plate; h = hashlib.sha1(); files = [pl / "meta.json", pl.parent / "probes.npz"] + [eg.LIB / f"{n}.npz" for n in sorted({a.name for a in q.actors} | {t.name for t in q.things})]
    h.update(json.dumps([[f.name, content(f, os.path.getmtime(f)) if f.exists() else 0] for f in files] + [[f.name, f.stat().st_size] for f in sorted(pl.glob("*.zst"))]).encode()); n = max(3, int(q.d / 1.5))
    for t in np.linspace(0.02, q.d - .02, n):
        S = F.moment(q, float(t)); d = dict(cam=[np.round(np.asarray(v, float), 4).tolist() for v in S["cam"]], lv={k: np.round(v, 3).tolist() for k, v in S["levels"].items()}, rest=[repr(S[k]) if not isinstance(S[k], float) else round(S[k], 3) for k in ("focus", "aperture", "fog", "haze", "haze_col", "grade", "exposure", "fade")], more=[repr(np.round(np.asarray(S[k], float), 3).tolist()) for k in ("bloom", "vignette", "grain", "fill", "flash", "glow_from") if k in S], b=[(np.round(b["X"], 3).tolist(), np.round(b["bones"], 3).sum().item() if b.get("bones") is not None else 0, repr(b.get("tint")), repr(b.get("emit"))) for b in S["bodies"]], L=repr(S["lamps"])); h.update(json.dumps(d).encode())
        for p in [*q.pics, *[g for g in q.things if g.pics]]:
            for v in ([p.img] if hasattr(p, "img") else p.pics.values()):
                h.update(str(v(float(t))[0] if callable(v) else v).encode())
        e = Pen(eg.W, eg.H)
        for f in ([q.over] if callable(q.over) else q.over or []):
            f(e, float(t), q.d)
        for f in F.F.get("over", []):
            f(e, q.t + float(t), F.duration)
        h.update(json.dumps(e.log).encode())
    h.update(repr((round(q.d, 3), q.join, F.shots[i + 1].join if i + 1 < len(F.shots) else "", round(q.t, 3))).encode()); return h.hexdigest()[:10]


def span(F, i):
    a = F.shots[i].t; b = a + F.shots[i].d; return round(a * FPS), round(b * FPS)


def pick(a, F):
    if "--shots" not in a:
        return list(range(len(F.shots)))
    o = []
    for p in a[a.index("--shots") + 1].split(","):
        x = p.split("-"); o += range(int(x[0]), int(x[-1]) + 1)
    return o


def frames(film, a):
    """One worker: takes the next shot nobody works on."""
    try:                                                          # the kernel shares the processor between sessions first: `nice` alone does nothing
        Path("/proc/self/autogroup").write_text("-8")
    except OSError:
        pass
    F = load(film); d = out(film) / "shots"; n = 0; t0 = time.time()
    wait = []
    for i in pick(a, F):
        if not (ROOT / "data/film3d/plates" / F.shots[i].set / F.shots[i].plate / "meta.json").exists():
            wait.append(i); continue
        lock = d / f"{i:03d}.lock"
        try:
            fd = os.open(lock, os.O_CREAT | os.O_EXCL | os.O_WRONLY)
        except FileExistsError:
            continue
        os.write(fd, str(os.getpid()).encode()); os.close(fd)
        try:
            f = d / f"{i:03d}_{mark(F, i)}.mp4"
            if f.exists():
                continue
            f0, f1 = span(F, i); tmp = f.with_suffix(".part.mp4"); ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{eg.W}x{eg.H}", "-r", str(FPS), "-i", "-", "-vf", "scale=out_color_matrix=bt709:out_range=tv", "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p", "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", "-g", "48", "-threads", "1", str(tmp)], stdin=subprocess.PIPE); s0 = time.time(); prev = None; still = 0; dark = 0
            for k in range(f0, f1):
                F.draw(max(k / FPS, F.shots[i].t)); im = F.E.read(); ff.stdin.write(im.tobytes()); s = im[::27, ::27].astype(int); still = still + 1 if prev is not None and abs(s - prev).mean() < .25 else 0; dark += s.mean() < 5; prev = s
            ff.stdin.close(); assert ff.wait() == 0
            for old in d.glob(f"{i:03d}_*.mp4"):
                old.unlink() if old != tmp else None
            tmp.rename(f); n += f1 - f0; print(f"shot {i:03d} {f1 - f0} frames {(time.time() - s0) / max(f1 - f0, 1) * 1000:.0f} ms{' STILL' if still > 40 else ''}{' DARK' if dark > (f1 - f0) * .6 else ''}", flush=True)
        finally:
            lock.unlink()
    print(f"worker done: {n} frames in {(time.time() - t0) / 60:.1f} min" + (f"; places not baked yet for shots {wait}" if wait else ""), flush=True)


def names(film, F=None):
    """Fast (no places needed): every movement, thing, grip and person of the film exists."""
    F = F or load(film, gl=False); bad = []
    from script import Moves
    grips = json.loads((Path(__file__).parent / "grips.json").read_text())
    for i, q in enumerate(F.shots):                               # the names, before any place is baked
        for a in q.actors:
            for d in a.do:
                try:
                    Moves.get(d[1], a.kind)
                except KeyError as x:
                    bad.append(f"shot {i} ({q.t:.1f} s) {a.name}: {x}")
            for v in a.hold.values():
                th, gr = v if isinstance(v, (tuple, list)) and len(v) == 2 else (v, v); bad += [f"shot {i} ({q.t:.1f} s): no thing {th!r}"] if isinstance(th, str) and not (eg.LIB / f"{th}.npz").exists() else []; bad += [f"shot {i} ({q.t:.1f} s): no grip {gr!r}"] if isinstance(gr, str) and gr not in grips else []
        bad += [f"shot {i} ({q.t:.1f} s): no {n!r} in the library" for n in {a.name for a in q.actors} | {t.name for t in q.things} if not (eg.LIB / f"{n}.npz").exists()]
    return bad


def check(film):
    F = load(film); bad = []; L = [q.d for q in F.shots]
    bad += names(film, F)
    for i, q in enumerate(F.shots):
        p = ROOT / "data/film3d/plates" / q.set / q.plate / "meta.json"
        if not p.exists():
            bad.append(f"shot {i} ({q.t:.1f} s): no plates {q.set}/{q.plate}"); continue
        try:
            for t in (0.0, q.d / 2, q.d - .01):
                F.moment(q, t); e = Pen(eg.W, eg.H); [f(e, t, q.d) for f in ([q.over] if callable(q.over) else q.over or [])]
        except Exception as x:                                     # noqa: BLE001 (reported with its shot)
            bad.append(f"shot {i} ({q.t:.1f} s) {q.set}/{q.plate}: {type(x).__name__} {x}")
        if q.d > 14:
            bad.append(f"shot {i} ({q.t:.1f} s) lasts {q.d:.1f} s (14 at most)")
        if i and (F.shots[i - 1].set, F.shots[i - 1].plate) == (q.set, q.plate) and q.cam.start == F.shots[i - 1].cam.start and q.cam.zoom == F.shots[i - 1].cam.zoom:
            bad.append(f"shot {i} ({q.t:.1f} s): the same view as the shot before it (jump cut)")
    import sound
    c = sound.cues_of(F); bad += sound.T.check(c, F.duration); print(f"{film}: {len(F.shots)} shots, {F.duration:.1f} s, mean {np.mean(L):.1f} s, first 30 s {np.mean([q.d for q in F.shots if q.t < 30]):.1f} s, {len({(q.set, q.plate) for q in F.shots})} views of {len({q.set for q in F.shots})} places, {len(c)} sounds"); print("\n".join(bad) if bad else "CHECK PASSED"); return not bad


def sheet(film, path, a):
    from PIL import Image, ImageDraw
    Path("/proc/self/oom_score_adj").write_text("600")            # when the memory is full, a quick look dies, not the drawing
    F = load(film); per = int(a[a.index("--per") + 1]) if "--per" in a else 1; im = []
    for i in pick(a, F):
        q = F.shots[i]
        if not (eg.PLATES / q.set / q.plate / "meta.json").exists():
            print(f"shot {i}: {q.set}/{q.plate} is not baked yet"); continue
        for k in range(per):
            t = q.t + q.d * ((k + .5) / per if per > 1 else .6); F.draw(t); m = Image.fromarray(F.E.read()).resize((640, 360), Image.LANCZOS); ImageDraw.Draw(m).text((8, 6), f"{i}  {t:.1f}s  {q.set}/{q.plate}", fill="yellow"); im.append(m)
    n = 3; W = Image.new("RGB", (640 * n, 360 * -(-len(im) // n))); [W.paste(m, (j % n * 640, j // n * 360)) for j, m in enumerate(im)]; W.save(path, quality=88); print(path, len(im))


def voice(film):
    import voice as V
    m = importlib.import_module(f"films.{film}").FILM; p = ROOT / m["audio"]; p.parent.mkdir(parents=True, exist_ok=True); m["cut"].write(ROOT / m["clean"], p, tail=max(m["duration"] - m["cut"].duration, 0)); V.mute(p, m.get("mute")); print("VOICE", p)


def _mix(film, a):
    """The sound of a film, in a program of its own (memory)."""
    import sound
    F = load(film, gl=False); print(sound.mix(F, ROOT / F.F["audio"], out(film) / "sound.wav"))


def join(film, a):
    F = load(film); d = out(film); files = []
    for i in range(len(F.shots)):
        f = d / "shots" / f"{i:03d}_{mark(F, i)}.mp4"
        if not f.exists():
            raise SystemExit(f"FAILED: shot {i} is not drawn (frames first)")
        files.append(f)
    subprocess.run([sys.executable, "-X", "utf8", __file__, "_mix", film], check=True); (d / "list.txt").write_text("".join(f"file '{f}'\n" for f in files)); v = d / f"{film}.mp4"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(d / "list.txt"), "-i", str(d / "sound.wav"), "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-t", f"{F.duration:.3f}", "-movflags", "+faststart", str(v)], check=True)
    q = json.loads(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "stream=codec_type,duration,nb_frames", "-of", "json", str(v)], capture_output=True, text=True).stdout)["streams"]; print(v, q); assert abs(float(q[0]["duration"]) - F.duration) < .2 and abs(float(q[1]["duration"]) - F.duration) < .3, "picture and sound differ in length"; print("JOINED", v, f"{v.stat().st_size / 1e6:.0f} MB")


def sample(film, a):
    """A part of the film with its sound: build.py sample k02 --shots 0-17 → out/film3d/k02/sample.mp4 (faded at both ends)."""
    import sound
    F = load(film); d = out(film); I = pick(a, F); files = [d / "shots" / f"{i:03d}_{mark(F, i)}.mp4" for i in I]; no = [i for i, f in zip(I, files) if not f.exists()]
    if no:
        raise SystemExit(f"FAILED: not drawn: {no}")
    w = d / "sound.wav"
    if "--keep-sound" not in a or not w.exists():
        print(sound.mix(F, ROOT / F.F["audio"], w))
    t0 = F.shots[I[0]].t; t1 = F.shots[I[-1] + 1].t if I[-1] + 1 < len(F.shots) else F.duration; L = t1 - t0; (d / "slist.txt").write_text("".join(f"file '{f}'\n" for f in files)); v = d / "sample.mp4"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(d / "slist.txt"), "-ss", f"{t0:.3f}", "-t", f"{L:.3f}", "-i", str(w), "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-af", f"afade=t=out:st={L - 1.2:.2f}:d=1.2", "-c:a", "aac", "-b:a", "192k", "-t", f"{L:.3f}", "-movflags", "+faststart", str(v)], check=True); print("SAMPLE", v, f"{L:.1f}s {v.stat().st_size / 1e6:.0f} MB")


if __name__ == "__main__":
    mode, film, *a = sys.argv[1:]
    if mode == "frames" and "--jobs" in a:
        n = int(a[a.index("--jobs") + 1]); d = out(film) / "shots"; [f.unlink() for f in d.glob("*.lock") if not Path(f"/proc/{f.read_text() or 0}").exists()]; k = a.index("--jobs"); rest = a[:k] + a[k + 2:]
        go = lambda: subprocess.Popen([sys.executable, "-X", "utf8", __file__, "frames", film, *rest]); P = [go() for _ in range(n)]; r = []; again = 0   # noqa: E731
        while P:                                                  # a worker that the system stopped (memory) starts again and draws its shot anew
            time.sleep(2)
            for p in [p for p in P if p.poll() is not None]:
                P.remove(p)
                if p.returncode < 0 and again < 12:
                    again += 1; [f.unlink() for f in d.glob("*.lock") if f.read_text() == str(p.pid)]; print(f"a worker was stopped ({p.returncode}): starts again", flush=True); time.sleep(20); P.append(go())
                else:
                    r.append(p.returncode)
        print("FRAMES", film, "OK" if not any(r) else f"FAILED {r}", flush=True); sys.exit(any(r))
    dict(frames=lambda: frames(film, a), check=lambda: sys.exit(not check(film)), names=lambda: print(*(names(film) or ['NAMES OK']), sep=chr(10)), sheet=lambda: sheet(film, a[0], a), voice=lambda: voice(film), join=lambda: join(film, a), _mix=lambda: _mix(film, a), sample=lambda: sample(film, a))[mode]()
