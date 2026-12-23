"""Render a 3D set (a module of this folder) with Blender.

  <bpy python> -I pipeline/plates3d/render3d.py look  <set> <out_dir> [shot ...]    quick looks (seconds each)
  <bpy python> -I pipeline/plates3d/render3d.py plate <set> [shot ...]              full layers -> data/plates3d/<set>/<shot>/
Finished layers are kept: delete a shot's folder to render it again. Full plates are heavy: run them through
pipeline/plates3d/heavy.sh (one heavy render at a time on this machine). Setup: docs/stories3d/BRIEF.md.
"""
import importlib
import sys
import time
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
sys.path.insert(0, str(HERE))
import lib3d  # noqa: E402

lib3d.ASSETS = ROOT / "data" / "plates3d" / "_assets"

if __name__ == "__main__":
    mode, name, rest = sys.argv[1], sys.argv[2], sys.argv[3:]
    out = Path(rest.pop(0)) if mode == "look" else ROOT / "data" / "plates3d" / name
    out.mkdir(parents=True, exist_ok=True)
    lib3d.gate(mode)
    t0 = time.time(); m = importlib.import_module(name); s = lib3d.Set(m, lib3d.ASSETS); print(f"built {time.time() - t0:.1f}s", flush=True)
    bad = []
    for shot in rest or m.SHOTS:
        t0 = time.time(); s.look(shot, out) if mode == "look" else s.plate(shot, out); print(f"{shot} done {time.time() - t0:.0f}s", flush=True)
        if mode == "plate" and not (out / shot / "meta.json").exists():
            bad.append(shot)
    if bad:
        raise SystemExit(f"INCOMPLETE: {bad}")
