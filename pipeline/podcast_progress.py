"""Write podcast/<project>/PROGRESS.md: one row per clip (style, storyboard, gate, words, built, published).

  podcast_progress.py [fanjan_277]
"""
import json, subprocess, sys, hashlib, datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
project = sys.argv[1] if len(sys.argv) > 1 else "fanjan_277"
plan = json.loads((ROOT / "podcast" / project / "clips.json").read_text(encoding="utf-8"))
ledger = json.loads((ROOT / "publish" / "ledger_podcast_reels.json").read_text(encoding="utf-8")) if (ROOT / "publish" / "ledger_podcast_reels.json").exists() else {}
sys.path.insert(0, str(ROOT / "pipeline"))
from podcast_verify import verify  # noqa: E402
rows, tot = [], {"sb": 0, "gate": 0, "words": 0, "built": 0, "pub": 0}
for c in plan["clips"]:
    cid = c["id"]
    sbp = ROOT / "podcast" / project / "storyboard" / f"{cid}.json"
    sb = json.loads(sbp.read_text(encoding="utf-8")) if sbp.exists() else None
    words = (ROOT / "data" / "podcast" / project / "clips" / f"{cid}.words.json").exists()
    gate = "-"
    if sb:
        errs, _ = verify(cid, project)
        gate = "PASSED" if not errs else f"{len(errs)} errors"
    rel = ROOT / "out" / "podcast" / cid / "release.json"
    built = "-"
    if rel.exists() and sb:
        r = json.loads(rel.read_text(encoding="utf-8"))
        built = "yes" if r.get("storyboard_sha256") == hashlib.sha256(sbp.read_bytes()).hexdigest() else "old"
    pub = "draft" if cid in ledger else ("draft v2" if f"{cid}@v2" in ledger else "-")
    tot["sb"] += bool(sb); tot["gate"] += gate == "PASSED"; tot["words"] += words; tot["built"] += built == "yes"; tot["pub"] += pub != "-"
    rows.append(f"| {cid} | {c['title']} | {c['duration']:.0f} s | {(sb or {}).get('style', '-')} | {'yes' if sb else '-'} | {gate} | {'yes' if words else '-'} | {built} | {pub} |")
now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
md = [f"# Podcast reels «علاقات» (Fanjan 277): progress (generated {now} by `pipeline/podcast_progress.py`)", "",
      "`built` only counts videos on this machine (out/ is not committed); `published` (publish/ledger_podcast_reels.json) is the durable record.", "",
      f"**Totals:** clips {len(plan['clips'])} · storyboards {tot['sb']} · gate passed {tot['gate']} · pass-2 words {tot['words']} · built {tot['built']} · published {tot['pub']}", "",
      "| clip | title | length | style | storyboard | gate | words | built | published |", "|---|---|---|---|---|---|---|---|---|"] + rows
(ROOT / "podcast" / project / "PROGRESS.md").write_text("\n".join(md) + "\n", encoding="utf-8")
print("\n".join(md[:5]))
