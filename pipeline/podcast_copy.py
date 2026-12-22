"""Set the Instagram / Facebook captions of the published «علاقات» reels in Creative Hub (the videos stay as they are).

  CREATIVE_HUB_URL=… CREATIVE_HUB_TOKEN=… podcast_copy.py [--project fanjan_277] [--dry] [--ids c01,c02]

Each caption = the Arabic text first, then the same in English, with emojis, a question for the comments, the credit
(guest, show, publisher) and hashtags. Texts come from podcast/fanjan_277/captions.json. The creative gets two texts,
« Instagram caption » and « Facebook caption » (same body; Creative Hub replaces a text with the same label), and the
old internal « Note » is removed. The token is read from the environment only and sent only to the agent API.
"""
import json, os, sys, time, urllib.error, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "pipeline"))
import podcast_common as PC  # noqa: E402
PROJECT = sys.argv[sys.argv.index("--project") + 1] if "--project" in sys.argv else "fanjan_277"
_CAPF = json.loads((ROOT / "podcast" / PROJECT / "captions.json").read_text(encoding="utf-8"))
CAP = _CAPF["clips"]
# per-project credit lines and base hashtags (Fanjan 277 defaults when captions.json has no "meta")
META = {"credit_ar": "🎙️ أ. ياسر الحزيمي · بودكاست فنجان (ثمانية)", "credit_en": "🎙️ Yasser Al-Huzaimi · Fanjan Podcast (Thmanyah)",
        "series_ar": "علاقات", "series_en": "Alaqat · Relationships",
        "tags_ar": ["#علاقات", "#ياسر_الحزيمي", "#بودكاست_فنجان", "#تطوير_الذات"], "tags_en": ["#Relationships", "#SelfDevelopment", "#FanjanPodcast", "#Psychology"],
        **_CAPF.get("meta", {})}
LEDGER = json.loads((ROOT / "publish" / "ledger_podcast_reels.json").read_text(encoding="utf-8"))
ORDER = [c["id"] for c in PC.clips(PROJECT)]
SEP = "━━━━━━━━━━━━"


def caption(cid):
    c, n = CAP[cid], ORDER.index(cid) + 1
    ar = "\n\n".join([c["ar"][0], c["ar"][1], c["ar"][2],
                      f"{META['credit_ar']}\n🎬 سلسلة «{META['series_ar']}» · {n}/{len(ORDER)}\n📲 تابعنا على إنستغرام: @without_riya2",
                      " ".join(META["tags_ar"] + c["tags_ar"])])
    en = "\n\n".join([c["en"][0], c["en"][1], c["en"][2],
                      f"{META['credit_en']}\n🎬 «{META['series_en']}» series · {n}/{len(ORDER)}\n📲 Follow us on Instagram: @without_riya2",
                      " ".join(META["tags_en"] + c["tags_en"])])
    text = f"{ar}\n\n{SEP}\n\n{en}"
    assert len(text) <= 2200, (cid, len(text))      # Instagram's caption limit
    return text


def api(method, path, body=None):
    base = os.environ["CREATIVE_HUB_URL"].rstrip("/") + "/api/agent/v1"
    req = urllib.request.Request(base + path, method=method, data=None if body is None else json.dumps(body).encode(),
                                 headers={"Authorization": "Bearer " + os.environ["CREATIVE_HUB_TOKEN"], "Content-Type": "application/json", "User-Agent": "creative-hub-agent/1.0"})
    for attempt in range(6):
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                raw = r.read()
            return json.loads(raw) if raw else {}
        except urllib.error.HTTPError as e:
            if e.code not in (429, 500, 502, 503, 504) or attempt == 5:
                raise
            time.sleep(int(e.headers.get("Retry-After") or 0) or 5 * (attempt + 1))   # rate limit or server hiccup


def main():
    ids = sys.argv[sys.argv.index("--ids") + 1].split(",") if "--ids" in sys.argv else ORDER
    dry = "--dry" in sys.argv
    for cid in ids:
        text = caption(cid)
        if dry:
            print(f"===== {cid} ({len(text)} chars)\n{text}\n"); continue
        # every uploaded version of the clip gets the same captions (v1 and the branded v2…)
        keys = [k for k in [cid] + [f"{cid}@v{n}" for n in range(2, 20)] if k in LEDGER]
        if not keys:
            print(f"{cid}: not published, skipped"); continue
        for key in keys:
            set_texts(cid, key, text)
        print(f"{cid}: captions set on {', '.join(keys)} ({len(text)} chars)")


def set_texts(cid, key, text):
        entry = LEDGER[key]
        crid = entry["url"].rstrip("/").split("/")[-1]
        cur = api("GET", f"/creatives/{crid}")
        for label in ("Instagram caption", "Facebook caption"):
            api("POST", f"/creatives/{crid}/texts", {"label": label, "body": text})
        for t in cur.get("texts", []):
            if t.get("label") == "Note":
                api("DELETE", f"/creatives/{crid}/texts/{t['id']}")
        api("PATCH", f"/creatives/{crid}", {"description": f"{key} · {PROJECT} · audio rights: see the note in the repo (check before public posting) · video sha256 {entry['video_sha256'][:12]}"})


if __name__ == "__main__":
    main()
