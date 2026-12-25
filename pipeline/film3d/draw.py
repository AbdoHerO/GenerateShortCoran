"""The drawing queue: draws, film after film, every shot whose place is baked AND was seen and approved, so that the machine never waits.

  $BP -X utf8 pipeline/film3d/draw.py run [jobs]           works until it is stopped (films/approved.json is read again before each batch)
  $BP -X utf8 pipeline/film3d/draw.py ok <film> <set> ...  approves the places of a film after their sheet was seen ("*" = all of them)
  $BP -X utf8 pipeline/film3d/draw.py list                 what is drawn, ready, waiting for a look, waiting for its place

films/approved.json: {"order": [films], "ok": {film: [sets]}}"""
import json
import subprocess
import sys
import time
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
sys.path.insert(0, str(HERE))
FILE = HERE / "films" / "approved.json"
read = lambda: json.loads(FILE.read_text()) if FILE.exists() else {"order": [], "ok": {}}   # noqa: E731


def state(film):
    """{shot: drawn | ready | look | place}; a drawn shot has a file (that its content is still the same is checked by the last `build.py frames <film>` before the join)."""
    r = subprocess.run([sys.executable, "-X", "utf8", __file__, "_state", film], capture_output=True, text=True, cwd=ROOT); L = [x for x in r.stdout.splitlines() if x.startswith("STATE")]
    if not L:
        print("  ", film, "cannot be read:", r.stderr[-300:], flush=True); return []
    ok = read()["ok"].get(film, []); return [(i, s, "drawn" if d else "place" if not b else "ready" if s in ok or "*" in ok else "look", n) for i, s, b, d, n in json.loads(L[0][5:])]


def _state(film):
    import build
    F = build.load(film, gl=False); D, P = build.out(film) / "shots", ROOT / "data/film3d/plates"; R = []
    for i, q in enumerate(F.shots):
        base = (P / q.set / q.plate / "meta.json").exists(); have = [f for f in D.glob(f"{i:03d}_*.mp4") if ".part" not in f.name]; f0, f1 = build.span(F, i)
        R.append([i, q.set, base, bool(have), f1 - f0])
    print("STATE" + json.dumps(R))


def main(a):
    if a[0] == "_state":
        return _state(a[1])
    if a[0] == "ok":
        J = read(); J["ok"][a[1]] = sorted(set(J["ok"].get(a[1], [])) | set(a[2:])); J["order"] += [a[1]] if a[1] not in J["order"] else []; FILE.write_text(json.dumps(J, indent=1, sort_keys=True) + "\n"); print(J["ok"][a[1]]); return
    if a[0] == "list":
        for f in read()["order"]:
            S = state(f); T = {k: (sum(1 for x in S if x[2] == k), sum(x[3] for x in S if x[2] == k)) for k in ("drawn", "ready", "look", "place")}; print(f, " ".join(f"{k} {n} ({m} fr)" for k, (n, m) in T.items()), "| look:", ",".join(sorted({x[1] for x in S if x[2] == "look"})))
        return
    jobs = a[1] if len(a) > 1 else "3"; bad = {}
    while True:
        for f in read()["order"]:
            L = [i for i, s, k, n in state(f) if k == "ready" and bad.get((f, i), 0) < 2][:24]        # small batches: a film that comes earlier in the order does not wait long
            if L:
                print(time.strftime("%H:%M"), f, len(L), "shots", flush=True); [bad.update({(f, i): bad.get((f, i), 0) + 1}) for i in L]
                subprocess.run([sys.executable, "-X", "utf8", str(HERE / "build.py"), "frames", f, "--shots", ",".join(map(str, L)), "--jobs", jobs], cwd=ROOT); break
        else:
            time.sleep(15)


if __name__ == "__main__":
    main(sys.argv[1:] or ["list"])
