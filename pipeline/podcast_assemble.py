"""Turn a clip chooser's picks into podcast/<project>/clips.json (ids <prefix>01… by start time).

  podcast_assemble.py <project> <picks.json> [--drop <start>=<reason> …]
Then: podcast_clips.py <project> snap · podcast_transcribe.py <project> --clip all
Refuses to overwrite a plan whose clips already have storyboards. A clip's first or last words are never typed here.
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "pipeline"))
import podcast_common as PC  # noqa: E402

project, picks = sys.argv[1], json.loads(Path(sys.argv[2]).read_text(encoding="utf-8"))["clips"]
drops = dict(a.split("=", 1) for a in sys.argv[3:] if "=" in a)
d = ROOT / "podcast" / project
if any((d / "storyboard").glob("*.json")):
    sys.exit("storyboards exist: edit clips.json by hand")
keep = sorted((c for c in picks if str(int(c["start"])) not in drops), key=lambda c: c["start"])
prev, out = -1.0, []
for i, c in enumerate(keep, 1):
    s, e = round(float(c["start"]), 2), round(float(c["end"]), 2)
    if s < prev or not 30 <= e - s <= 76:
        sys.exit(f"bad clip at {s}: {e - s:.1f} s, previous end {prev}")
    if not 2 <= len(c["title"].split()) <= 4:
        sys.exit(f"title must have 2-4 words: {c['title']}")
    prev = e
    out.append({"id": f"{PC.source(project)['clip_prefix']}{i:02d}", "start": s, "end": e, "duration": round(e - s, 2), "title": c["title"], "style": c["style"],
                "idea": c["idea"], "visual": c.get("film", ""), "review": c.get("review", ""), "score": c.get("score"), "status": "candidate"})
plan = {"project": project, "made_by": "Chosen from the pass-1 transcript by a clip chooser (whole ideas of 33-72 s that can be told as a small film), then reviewed. "
        "Dropped after review: " + ("; ".join(drops.values()) or "none") + ". Titles and ideas are in our own words. Cuts are then snapped onto measured silences.",
        "statuses": "candidate -> words (pass 2 done) -> storyboard -> built -> published (draft)", "clips": out}
(d / "clips.json").write_text(json.dumps(plan, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print(f"{project}: {len(out)} clips, {sum(c['duration'] for c in out) / 60:.1f} min;", {s: sum(c['style'] == s for c in out) for s in PC.CINE})
