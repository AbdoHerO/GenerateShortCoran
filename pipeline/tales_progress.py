"""Write podcast/STORIES_PROGRESS.md: one row per true story (words, storyboard, gate, texts, films built and uploaded).

  tales_progress.py
"""
import datetime, hashlib, json, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "pipeline"))
import tales_common as T  # noqa: E402
from tales_verify import verify  # noqa: E402

led = json.loads((ROOT / "publish" / "ledger_podcast_reels.json").read_text(encoding="utf-8"))
rows, n = [], dict(story=0, words=0, gate=0, copy=0, built=0, up=0)
for project, c in T.stories():
    sid, base = c["id"], ROOT / "podcast" / project
    sbp = base / "storyboard" / f"{sid}.json"
    words = (ROOT / "data" / "podcast" / project / "clips" / f"{sid}.words.json").exists()
    gate, style, rl = "-", c.get("style", "-"), "-"
    if sbp.exists():
        errs, _ = verify(sid)
        gate, sb = "PASSED" if not errs else f"{len(errs)} errors", T.board(project, sid)
        style, rl = sb.get("style", "-"), f"{T.reel_length(sb, T.duration(c)):.0f} s"
    copy, films = (base / "copy" / f"{sid}.json").exists(), []
    for s in "wr":
        rf, keys = ROOT / "out" / "tales" / (sid + s) / "release.json", [k for k in [sid + s] + [f"{sid}{s}@v{i}" for i in range(2, 20)] if k in led]
        cur = rf.exists() and sbp.exists() and json.loads(rf.read_text(encoding="utf-8"))["storyboard_sha256"] == hashlib.sha256(sbp.read_bytes()).hexdigest()
        n["built"] += cur; n["up"] += bool(keys)
        films.append(("draft" + (f" v{len(keys)}" if len(keys) > 1 else "")) if keys else "built" if cur else "-")
    n["story"] += 1; n["words"] += words; n["gate"] += gate == "PASSED"; n["copy"] += copy
    rows.append(f"| {sid} | {c['title']} | {T.duration(c):.0f} s | {rl} | {style} | {'yes' if words else '-'} | {gate} | {'yes' if copy else '-'} | {films[0]} | {films[1]} |")
now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
md = [f"# True stories: progress (generated {now} by `pipeline/tales_progress.py`)", "",
      "`built` counts films on this machine (out/ is not committed); `draft` = uploaded to Creative Hub (`publish/ledger_podcast_reels.json`).", "",
      f"**Totals:** stories {n['story']} · accurate words {n['words']} · storyboards PASSED {n['gate']} · texts {n['copy']} · films built here {n['built']} · uploaded {n['up']} of {2 * n['story']}", "",
      "| id | title | desktop | reel | style | words | gate | texts | desktop film | reel |", "|---|---|---|---|---|---|---|---|---|---|", *rows]
(ROOT / "podcast" / "STORIES_PROGRESS.md").write_text("\n".join(md) + "\n", encoding="utf-8")
print(md[4])
