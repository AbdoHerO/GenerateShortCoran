"""Publish built podcast reels («علاقات», Fanjan 277) to Creative Hub as DRAFTS (never approved).

  podcast_publish.py plan [--ids c01,c03] [--max 10]     build + validate the plan and ZIP from out/podcast/<clip>/
  podcast_publish.py upload <plan.json>                   import it (--confirm, never --approve)
  podcast_publish.py record <plan.json> <importId>        write the ledger for an import whose client was cut off

Platform « podcast_reels », own ledger publish/ledger_podcast_reels.json (the other ledgers are never touched).
Each reel = one creative: MP4, 720p preview, cover, review sheet PDF. Rights: the audio belongs to Thmanyah; the owner
uses these reels privately (drafts and local copies, never YouTube), so no channel is marked for posting.
Needs CREATIVE_HUB_URL and CREATIVE_HUB_TOKEN in the environment (never in a file, never printed).
"""
import datetime, json, os, pathlib, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "pipeline"))
from publish_hub import TOOLS, sha256  # noqa: E402
import podcast_common as PC  # noqa: E402

PLATFORM = "podcast_reels"
LEDGER = ROOT / "publish" / "ledger_podcast_reels.json"
OUT = ROOT / "out" / "podcast"
STYLE_AR = {"parchment": "رق الحكايات", "flat": "ألوان مسطحة", "night": "ليل سينمائي", "painterly": "لوحة حية", "doodle": "خط يدوي",
            "cinematic_25d": "سينما بعمق", "shadow_play": "خيال الظل", "diorama_3d": "عالم مصغر"}
COLORS = {"series": "#7A2B2B", "style": "#B08A43", "status": "#CA8A04", "rights": "#475569"}


def load_ledger():
    return json.loads(LEDGER.read_text(encoding="utf-8")) if LEDGER.exists() else {}


def creative_for(rel, d, clip):
    src = PC.source(PC.project_of(rel["id"]))
    series = src["series"]
    ver = rel.get("_key", "").partition("@v")[2]
    name = f"{series} - {rel['title']} - {rel['id']}" + (f" - v{ver}" if ver else "")
    note = "\n".join([f"«{rel['title']}» · سلسلة {series}", src["credit"], src.get("title", ""),
                      f"Episode time {clip['start']:.1f}–{clip['end']:.1f} s · {clip['idea']}", "",
                      f"Audio rights: {src.get('rights', '')}",
                      "Check the captions by ear (Whisper errors in dialect) — see the review sheet."])
    return {
        "name": name[:190], "category": "MARKETING_VIDEO", "folder": f"reels/{series}/{STYLE_AR[rel['style']]}",
        "badges": [series[:40], STYLE_AR[rel["style"]], "Needs review", "Private use"],
        "channels": ["OTHER"],
        "copies": [{"label": "Note", "text": note}],
        "tags": ["podcast", PC.project_of(rel["id"]).replace("_", "-"), rel["style"], rel["id"]],
        "keywords": ["relationships", "podcast", "faceless cartoon"],
        "description": f"{rel['id']} · {PC.project_of(rel['id'])} · video sha256 {rel['video_sha256'][:12]}",
        "files": [{"source": str(unique(d, rel["video"], f"alaqat_{rel['id']}.mp4"))},
                  {"source": str(unique(d, rel["preview"], f"alaqat_{rel['id']}_preview.mp4")), "versionType": "PREVIEW"},
                  {"source": str(unique(d, rel["cover"], f"alaqat_{rel['id']}_cover.jpg")), "label": "Cover"},
                  {"source": str(unique(d, rel["review"], f"alaqat_{rel['id']}_review_sheet.pdf")), "label": "Review sheet"}],
    }


def unique(d, name, new):
    """Creative Hub needs a unique file name per folder: a hard link named after the clip (no copy)."""
    src, dst = d / name, d / "pub" / new
    dst.parent.mkdir(exist_ok=True)
    if dst.exists():
        dst.unlink()
    os.link(src, dst)
    return dst


def cmd_plan(ids=None, mx=10):
    ledger = load_ledger()
    plan_clips = {c["id"]: c for _, c in PC.all_clips()}
    rels = []
    for d in sorted(p for p in OUT.iterdir() if p.name in plan_clips):
        rf = d / "release.json"
        if not rf.exists() or (ids and d.name not in ids) or (d / "HOLD").exists():
            continue
        rel = json.loads(rf.read_text(encoding="utf-8"))
        key = rel["id"]
        if key in ledger:
            # a new render goes up next to the old draft as « - vN » (v2, v3…), never as a duplicate
            versions = [key] + [f"{key}@v{n}" for n in range(2, 20) if f"{key}@v{n}" in ledger]
            if any(ledger[k]["video_sha256"] == rel["video_sha256"] for k in versions):
                continue
            key = f"{rel['id']}@v{len(versions) + 1}"
        rel["_key"] = key
        if sha256(d / rel["video"]) != rel["video_sha256"]:
            print(f"SKIP {rel['id']}: the MP4 on disk does not match release.json"); continue
        rels.append((rel, d))
        if len(rels) >= mx:
            break
    if not rels:
        print("nothing to publish"); return None
    stamp = datetime.datetime.now(datetime.timezone.utc).strftime("%Y%m%d-%H%M%S")
    creatives, badges = [], {}
    for rel, d in rels:
        c = creative_for(rel, d, plan_clips[rel["id"]])
        creatives.append(c)
        for k, b in zip(["series", "style", "status", "rights"], c["badges"]):
            badges.setdefault(b, COLORS[k])
    zip_path = ROOT / "out" / "_publish" / f"pr-{stamp}.zip"
    zip_path.parent.mkdir(parents=True, exist_ok=True)
    plan = {"platform": PLATFORM, "zip": str(zip_path), "badges": [{"name": n, "color": col} for n, col in badges.items()],
            "creatives": creatives, "_ids": [r["_key"] for r, _ in rels], "_video_sha256": {r["_key"]: r["video_sha256"] for r, _ in rels}}
    pdir = ROOT / "publish" / "plans_podcast_reels"
    pdir.mkdir(parents=True, exist_ok=True)
    plan_path = pdir / f"pr-{stamp}.json"
    plan_path.write_text(json.dumps(plan, ensure_ascii=False, indent=1), encoding="utf-8")
    r = subprocess.run([sys.executable, str(TOOLS / "build_creative_zip.py"), str(plan_path)], capture_output=True, text=True, encoding="utf-8")
    print(r.stdout[-1200:])
    if r.returncode:
        raise SystemExit("the Creative Hub ZIP did not validate")
    print(f"plan {plan_path.relative_to(ROOT)}: {len(creatives)} reel(s)")
    return plan_path


def cmd_upload(plan_path):
    for k in ("CREATIVE_HUB_URL", "CREATIVE_HUB_TOKEN"):
        if not os.environ.get(k):
            raise SystemExit(f"{k} is not set in the environment")
    plan = json.loads((ROOT / plan_path).read_text(encoding="utf-8"))
    ledger = load_ledger()
    already = [i for i in plan["_ids"] if i in ledger]
    if already:
        raise SystemExit(f"refusing: {already} are already in the ledger (would create duplicates)")
    r = subprocess.run(["node", str(TOOLS / "creative-hub-agent.mjs"), "import", plan["zip"], "--confirm"],
                       capture_output=True, text=True, encoding="utf-8")
    sys.stderr.write(r.stderr[-2000:])
    try:
        res = json.loads(r.stdout)
    except json.JSONDecodeError:
        raise SystemExit(f"client failed (exit {r.returncode}); nothing recorded. stdout: {r.stdout[-500:]}")
    if r.returncode != 0 or res.get("status") != "COMPLETED":
        raise SystemExit(f"import did not complete (exit {r.returncode}, status {res.get('status')}, importId {res.get('importId')}); nothing recorded")
    counts = res.get("counts", {})
    files = sum(len(c["files"]) for c in plan["creatives"])
    ok = counts.get("failed", 0) == 0 and counts.get("rejected", 0) == 0 and counts.get("imported") == files and counts.get("newCreatives") == len(plan["creatives"])
    urls = {c.get("name"): c.get("url") for c in res.get("creatives", []) if isinstance(c, dict)}
    now = datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds")
    for pid, c in zip(plan["_ids"], plan["creatives"]):
        ledger[pid] = {"creative": c["name"], "url": urls.get(c["name"]), "import_id": res.get("importId"),
                       "video_sha256": plan["_video_sha256"][pid], "status": "DRAFT (needs human review)", "published_at": now}
    LEDGER.parent.mkdir(exist_ok=True)
    LEDGER.write_text(json.dumps(ledger, ensure_ascii=False, indent=1, sort_keys=True), encoding="utf-8")
    pathlib.Path(plan["zip"]).unlink(missing_ok=True)
    print(json.dumps({"importId": res.get("importId"), "status": res.get("status"), "counts": counts, "all_ok": ok, "reels": len(plan["creatives"])}, ensure_ascii=False))
    if not ok:
        raise SystemExit("import COMPLETED but the counts do not match the plan - check it (ledger updated)")


def cmd_record(plan_path, import_id):
    """Recover the ledger after an upload whose client was cut off: read the finished import and record it."""
    plan = json.loads((ROOT / plan_path).read_text(encoding="utf-8"))
    r = subprocess.run(["node", str(TOOLS / "creative-hub-agent.mjs"), "status", import_id, "--items", "none"], capture_output=True, text=True, encoding="utf-8")
    res = json.loads(r.stdout)
    if res.get("status") != "COMPLETED" or res.get("archiveFilename", pathlib.Path(plan["zip"]).name) != pathlib.Path(plan["zip"]).name:
        raise SystemExit(f"import {import_id} is {res.get('status')} / {res.get('archiveFilename')}: not recorded")
    ledger = load_ledger()
    urls = {c.get("name"): c.get("url") for c in res.get("creatives", []) if isinstance(c, dict)}
    now = datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds")
    for pid, c in zip(plan["_ids"], plan["creatives"]):
        if pid in ledger:
            continue
        ledger[pid] = {"creative": c["name"], "url": urls.get(c["name"]), "import_id": import_id,
                       "video_sha256": plan["_video_sha256"][pid], "status": "DRAFT (needs human review)", "published_at": now, "recorded_after_cutoff": True}
    LEDGER.write_text(json.dumps(ledger, ensure_ascii=False, indent=1, sort_keys=True), encoding="utf-8")
    pathlib.Path(plan["zip"]).unlink(missing_ok=True)
    print(f"recorded {len(plan['_ids'])} reel(s) from import {import_id}")


if __name__ == "__main__":
    a = sys.argv[1:]
    if a and a[0] == "record":
        cmd_record(a[1], a[2]); sys.exit(0)
    if not a or a[0] not in ("plan", "upload"):
        print(__doc__); sys.exit(2)
    if a[0] == "plan":
        cmd_plan(a[a.index("--ids") + 1].split(",") if "--ids" in a else None, int(a[a.index("--max") + 1]) if "--max" in a else 10)
    else:
        cmd_upload(a[1])
