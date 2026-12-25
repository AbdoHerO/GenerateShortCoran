"""One waiting line for everything heavy (plates of the places, shots of the films), so that several writers do not fight for the 4 processors.

  python3 pipeline/film3d/bake.py add <set> [view ...]        plates (and the light for the people) of a place
  python3 pipeline/film3d/bake.py film <id> [--shots 0-20]    the shots of a film (after its check)
  python3 pipeline/film3d/bake.py list                        what waits, runs, failed
  python3 pipeline/film3d/bake.py run                         the worker (started once by the director): plates first, then films; waits for new jobs
"""
import json
import os
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]; D = ROOT / "data/film3d/jobs"; BP = str(ROOT / "data/plates3d/_bvenv/bin/python"); HERE = ROOT / "pipeline/film3d"


def add(kind, name, args):
    D.mkdir(parents=True, exist_ok=True); n = f"{os.environ.get('BAKE_N', '7')}_{time.time():.2f}_{name}"; (D / f"{n}.json").write_text(json.dumps(dict(kind=kind, name=name, args=args))); print("queued", n)


def lines():
    return sorted(D.glob("*.json"))


def run():
    D.mkdir(parents=True, exist_ok=True); [p.rename(p.with_suffix(".json")) for p in D.glob("*.run") if not Path(f"/proc/{(p.with_suffix('.pid').read_text() if p.with_suffix('.pid').exists() else 0)}").exists()]
    while True:
        J = lines()
        if not J:
            time.sleep(3); continue
        p = J[0]; j = json.loads(p.read_text()); r = p.with_suffix(".run"); p.rename(r); r.with_suffix(".pid").write_text(str(os.getpid())); log = open(D / f"{j['name']}.log", "a"); t0 = time.time(); ok = True
        cmds = [[BP, "-I", "-X", "utf8", str(HERE / "stage.py"), "probe", j["name"]], [BP, "-I", "-X", "utf8", str(HERE / "stage.py"), "plate", j["name"], *j["args"]]] if j["kind"] == "set" else [[BP, "-X", "utf8", str(HERE / "build.py"), "frames", j["name"], "--jobs", "2", *j["args"]]]
        for c in cmds:
            q = subprocess.Popen(c, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, cwd=ROOT)
            for x in q.stdout:
                if not any(w in x for w in ("INFO", "Deprec", "use_nodes", "Saved:")):
                    log.write(x); log.flush()
            ok = q.wait() == 0 and ok
        log.write(f"{'END' if ok else 'FAILED'} {j['name']} {(time.time() - t0) / 60:.1f} min\n"); log.close(); r.with_suffix(".pid").unlink(missing_ok=True); r.rename(r.with_suffix(".done" if ok else ".failed")); print(time.strftime("%H:%M"), "ok" if ok else "FAILED", j["name"], f"{(time.time() - t0) / 60:.1f} min", flush=True)


if __name__ == "__main__":
    m, *a = sys.argv[1:]
    if m == "add":
        add("set", a[0], a[1:])
    elif m == "film":
        add("film", a[0], a[1:])
    elif m == "list":
        for s in ("run", "json", "failed"):
            print({"run": "running", "json": "waiting", "failed": "FAILED"}[s], [p.stem.split("_", 2)[2] for p in sorted(D.glob(f"*.{s}"))])
    else:
        run()
