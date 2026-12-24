"""Free disk space: for films that are in the ledger (uploaded), remove the 10 s chunks and the copies made for the upload.
The film itself, its cover, preview and review sheet stay. A later change of such a film draws it again from the start.
A film that is being built again (new render data since its release, or the lock of a running build lane) is left alone.
    tales_clean.py [--dry]"""
import json, shutil, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
done = json.loads((ROOT / "publish/ledger_podcast_reels.json").read_text(encoding="utf-8"))
freed = 0
for d in sorted((ROOT / "out/tales").iterdir()):
    if d.name not in done or not (d / "video.mp4").exists() or (d / "REDO").exists():
        continue
    rd, rel, lock = d / "render_data.json", d / "release.json", d.parent / ".locks" / d.name
    if lock.exists() or not rel.exists() or (rd.exists() and rd.stat().st_mtime > rel.stat().st_mtime):
        continue
    for sub in ("chunks", "pub"):
        p = d / sub
        if p.is_dir():
            n = sum(f.stat().st_size for f in p.rglob("*") if f.is_file() and f.stat().st_nlink == 1)
            freed += n
            if "--dry" not in sys.argv:
                shutil.rmtree(p)
            print(f"{d.name}/{sub}: {n / 1e6:.0f} MB")
print(f"freed {freed / 1e9:.2f} GB")
