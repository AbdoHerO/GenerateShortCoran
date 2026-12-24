"""Compares every finished film of the true stories with what its storyboard, words and texts give today.

    python pipeline/tales_check_builds.py [story ...]

A film that differs was drawn before a later change (scenes, captions, reel cuts, title): build it again
(touch out/tales/<film>/REDO, then the queue) and upload it as the next version. Draws nothing, takes a few seconds."""
import contextlib
import io
import json
import pathlib
import shutil
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "pipeline"))
import tales_build as B  # noqa: E402
import tales_common as T  # noqa: E402


def main():
    only, tmp, seen, bad = sys.argv[1:], ROOT / "out" / "tales" / ".compare", 0, []
    tmp.mkdir(parents=True, exist_ok=True)
    try:
        for f in sorted((ROOT / "podcast").glob("stories_*/storyboard/*.json")):
            sid = f.stem
            if only and sid not in only:
                continue
            project, clip = T.story(sid)
            sb = T.board(project, sid)
            for fmt, x in (("wide", "w"), ("reel", "r")):
                p = ROOT / "out" / "tales" / (sid + x) / "render_data.json"
                if not p.exists():
                    print(f"{sid + x}: not built here")
                    continue
                old = json.loads(p.read_text(encoding="utf-8"))
                with contextlib.redirect_stdout(io.StringIO()):
                    new = json.loads(json.dumps(B.render_data(project, clip, sb, fmt, tmp)))
                seen += 1
                diff = sorted(k for k in set(old) | set(new) if k != "card" and old.get(k) != new.get(k))
                if diff:
                    a, b = old.get("words", []), new.get("words", [])
                    shift = max((abs(u["s"] - v["s"]) for u, v in zip(a, b)), default=0) if len(a) == len(b) and [w["w"] for w in a] == [w["w"] for w in b] else None
                    bad.append(sid + x)
                    print(f"{sid + x}: {', '.join(diff)}" + ("" if "words" not in diff else f" (caption times moved, at most {shift:.2f} s)" if shift is not None else " (other caption words)"))
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    print(f"{seen} films compared, {len(bad)} differ from their storyboard of today")


if __name__ == "__main__":
    main()
