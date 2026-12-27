"""Publishing strategy 2027: builds the proposed day-by-day calendar from the live stock. Writes a file only, never the Hub.

  python pipeline/strategy_plan.py <posts.json> [--from 2026-12-27]      # -> publish/schedule/strategy-2027.json + a summary

  python pipeline/strategy_plan.py extra-tales 2026-12-29,2026-12-31,… 2027-07-01,…   # edits the plan file: see extra_tales(); run it again after a rebuild

`posts.json` is the full list of the Hub's posts (GET /posts, every page). Times are UTC, which is Morocco's time since
20 Sep 2026 (Egypt +2, Gulf +3). Rules and reasons: docs/PUBLISHING_STRATEGY.md.
Normal day: 08:00 Quran · 13:00 hadith or podcast · 18:00 the best film of the day · 21:00 Quran; long films Tue, Fri, Sun 17:00.
Ramadan: 10:00 Quran · 16:00 « تذوق العبادات » · 21:30 prophet story · 23:00 Quran; long films Fri and Sun 22:30, no horror.
"""
import collections
import datetime as dt
import itertools
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import hub_schedule as H  # noqa: E402

RAMADAN = (dt.date(2027, 2, 8), dt.date(2027, 3, 9))
CINE = ["صمم حياتك", "حياة هادئة", "صفاء القلب", "تربية النفس", "القوة النفسية", "التحرر من الغفلة", "حكاية العلم", "القضاء والقدر"]
MORNING = [12, 10, 11, 14, 15, 13, 7, 8]                # surahs told as stories first
EVENING = [3, 4, 5, 6, 9]
# films a scholar or the owner should hear first: never earlier than the date they had on 26 Dec 2026
NOT_BEFORE = {"j01": "2027-01-19", "j02": "2027-01-20", "j04": "2027-01-21", "j09": "2027-01-22", "j05": "2027-01-23", "j16": "2027-01-24",
              "j14": "2027-01-17", "m01": "2027-02-12", "s05": "2027-02-12", "t05": "2027-02-12", "m04": "2027-02-12", "s01": "2027-02-12", "m07": "2027-02-12"}
HORROR_3D = ["k03", "k04", "k02", "k06", "k01", "k08", "k07", "k05"]


def main(posts_file, d0):
    posts = json.loads(Path(posts_file).read_text(encoding="utf-8"))
    live = [p for p in posts if p["status"] == "QUEUED" and p.get("creative")]
    used = {p["creative"]["id"] for p in posts if p.get("creative") and p["status"] in ("QUEUED", "PUBLISHED", "FAILED", "RUNNING")}
    q = {}
    for p in sorted(live, key=lambda p: p["scheduledFor"]):
        e = q.setdefault(p["creative"]["id"], {"id": p["creative"]["id"], "name": p["creative"]["name"], "at": p["scheduledFor"], "kinds": [], "posts": []})
        e["kinds"].append(p["kind"]); e["posts"].append({"id": p["id"], "kind": p["kind"], "from": p["scheduledFor"][:16]})
    start = d0.isoformat()
    todo = [e for e in q.values() if e["at"][:10] >= start]
    S = collections.defaultdict(collections.deque)
    # --- stock by type, in the order it should go out
    quran = [dict(e, sv=re.search(r"(\d+):(\d+)", e["name"])) for e in todo if re.search(r"Dussary", e["name"]) and e["name"].startswith("Reel")]
    quran += [{"id": x["creative_id"], "name": x["name"], "sv": re.search(r"(\d+):(\d+)", x["name"]), "kinds": [], "new": "quran"} for x in H.quran_pool(used)]
    by = collections.defaultdict(list)
    for e in quran:
        s, v = int(e["sv"][1]), int(e["sv"][2])
        by[s].append((v, dict(e, sv=None, surah=s)))
    for s in by:
        by[s].sort(key=lambda x: x[0])
    S["kahf"].extend(e for _, e in by.get(18, []))
    S["morning"].extend(e for s in MORNING for _, e in by.get(s, []))
    S["evening"].extend(e for s in EVENING + [2, 1] for _, e in by.get(s, []))
    had_q = [e for e in todo if e["name"].startswith("Reel") and not re.search(r"Dussary", e["name"])]
    had_ids = {e["id"] for e in had_q}
    hname = {H.cid_of(e["url"]): e["creative"] for e in json.loads((H.ROOT / "publish" / "ledger_without_riyaa.json").read_text(encoding="utf-8")).values() if e.get("url")}
    S["hadith"].extend(had_q)
    S["hadith"].extend({"id": h["creative_id"], "name": hname.get(h["creative_id"], h["reel"]), "kinds": [], "new": "hadith"} for h in H.hadith_pool()
                       if h["creative_id"] not in used and h["creative_id"] not in had_ids)
    ser = lambda e: e["name"].split(" - ")[0]
    S["old"].extend(e for e in todo if ser(e) == "علاقات")
    S["worship"].extend(e for e in todo if ser(e) == "تذوق العبادات")
    S["ramadan_clip"].extend(e for e in todo if e["name"].rstrip().endswith("b09"))
    cine = {s: collections.deque(e for e in todo if ser(e) == s and not e["name"].rstrip().endswith("b09")) for s in CINE}
    # two series run side by side, so two days in a row never look the same; the creed series comes last
    for a, b in (CINE[0:2], CINE[2:4], CINE[4:6], CINE[6:8]):
        while cine[a] or cine[b]:
            for s in (a, b):
                if cine[s]:
                    S["cine"].append(cine[s].popleft())
    tales = {}
    for e in todo:
        m = re.search(r"([emrts]\d\d)([wr])(?: - v\d+)?$", e["name"].strip())
        if m:
            tales.setdefault(m[1], {})[m[2]] = e
    S["tale"].extend({"id": k, "reel": v.get("r"), "film": v.get("w"), "name": (v.get("r") or v.get("w"))["name"]} for k, v in tales.items())
    for e in todo:
        m = re.search(r"([jk]\d\d)w?(?: - v\d+)?$", e["name"].strip())
        if m:
            S["horror" if (ser(e) == "قصص رعب") else "oldtale"].append(e)
    # horror: the newest style (3D films) first, in turn with the drawn ones
    num = lambda e: re.search(r"([jk]\d\d)w?(?: - v\d+)?$", e["name"].strip())[1]
    k3d = sorted((e for e in S["horror"] if num(e)[0] == "k"), key=lambda e: HORROR_3D.index(num(e)))
    drawn = [e for e in S["horror"] if num(e)[0] == "j"]
    S["horror"] = collections.deque(e for pair in itertools.zip_longest(k3d, drawn) for e in pair if e)
    prophets = collections.defaultdict(list)
    for e in todo:
        if e["name"].startswith("Story"):
            m = re.search(r"(yunus|nuh|ibrahim|musa_khidr)_(?:yt_)?(part\d|long)", e["name"])
            prophets[(m[1], m[2])].append(e) if m else prophets[("?", e["name"])].append(e)
    stock0 = {k: len(v) for k, v in S.items()} | {"prophet_parts": sum(1 for k in prophets if k[1].startswith("part")), "prophet_uncut": sum(1 for k in prophets if k[1] == "long")}
    # --- the calendar
    out, last = [], {}

    def put(day, hh, typ, e, plat, note=""):
        out.append({"day": day.isoformat(), "at": hh, "type": typ, "name": e["name"], "creative_id": e.get("id"), "platforms": plat,
                    **({"posts": e["posts"]} if e.get("posts") else {}), **({"new": e["new"]} if e.get("new") else {}), **({"note": note} if note else {})})
        last[typ] = day.isoformat()
    SOC, ALL, YT = "FB IG", "FB IG YTS", "YT"
    seq = {}
    for st, first in (("musa_khidr", dt.date(2026, 12, 25)), ("yunus", dt.date(2027, 1, 1)), ("nuh", dt.date(2027, 1, 16)), ("ibrahim", dt.date(2027, 2, 8))):
        n = max([int(k[1][4:]) for k in prophets if k[0] == st and k[1].startswith("part")] or [0])       # Musa: parts 1 and 2 are out already
        for i in range(n):
            seq[first + dt.timedelta(days=i)] = (st, f"part{i+1}")
        seq[first + dt.timedelta(days=n)] = (st, "long")
    def take(pool, day):
        """The first film of the pool that may go out on this day."""
        for i, e in enumerate(pool):
            m = re.search(r"([a-z]\d\d)[wr]?(?: - v\d+)?$", e["name"].strip())
            if NOT_BEFORE.get(m and m[1], "") <= day.isoformat():
                del pool[i]
                return e
        return None
    day, odd = d0, 0
    end = d0 + dt.timedelta(days=330)
    while day <= end:
        wd = day.weekday()                                       # Mon 0 … Sun 6
        ram = RAMADAN[0] <= day <= RAMADAN[1]
        fri, sun, tue = wd == 4, wd == 6, wd == 1
        t = ("10:00", "16:00", "21:30", "23:00") if ram else ("08:00", "13:00", "18:00", "21:00")
        for hh, src in ((t[0], "morning"), (t[3], "evening")):   # Quran
            pool = S["kahf"] if fri and S["kahf"] else (S[src] or S["morning"] or S["evening"] or S["kahf"])
            if pool:
                put(day, hh, "quran", pool.popleft(), SOC)
        star = seq.get(day)
        tale_day = fri or sun
        if star:
            es = prophets[star]
            put(day, t[2], "prophet", {"name": f"{star[0]} {star[1]}", "id": "+".join(e["id"] for e in es), "posts": [p for e in es for p in e["posts"]]}, "FB IG " + ("YT" if star[1] == "long" else "YTS"))
        if ram:
            if day == dt.date(2027, 2, 8) and S["ramadan_clip"]:
                put(day, t[1], "cine", S["ramadan_clip"].popleft(), ALL)
            elif S["worship"]:
                put(day, t[1], "worship", S["worship"].popleft(), ALL)
            elif S["hadith"]:
                put(day, t[1], "hadith", S["hadith"].popleft(), ALL)
            if not star:
                put(day, t[2], "prophet_new", {"name": "قصة نبي جديدة (تنتج قبل 5 فبراير)"}, ALL)
            if tale_day and S["tale"]:
                x = take(S["tale"], day)
                put(day, "19:30", "tale", dict(x["reel"] or {}, name=x["name"]), ALL)
                if x["film"]:
                    put(day, "22:30", "tale_film", x["film"], YT)
        else:
            if not star:
                if tale_day and S["tale"]:
                    x = take(S["tale"], day)
                    put(day, t[2], "tale", dict(x["reel"] or {}, name=x["name"]), ALL)
                    if x["film"]:
                        put(day, "17:00", "tale_film", x["film"], YT)
                elif S["cine"]:
                    put(day, t[2], "cine", S["cine"].popleft(), ALL)
            elif tale_day and star[1] != "long" and S["oldtale"]:
                put(day, "17:00", "oldtale", take(S["oldtale"], day), YT)
            if tale_day and not star and not any(o["day"] == day.isoformat() and o["type"] == "tale_film" for o in out) and S["oldtale"]:
                put(day, "17:00", "oldtale", take(S["oldtale"], day), YT)
            if tue:
                src = "horror" if S["horror"] else "oldtale"
                if S[src]:
                    put(day, "19:30", src, take(S[src], day), YT)
            if wd in (0, 2, 5):                                  # podcast days of the 13:00 slot: old and new style in turn
                odd ^= 1
                src = "old" if (odd or not S["cine"]) and S["old"] else "cine"
                if S[src]:
                    put(day, t[1], src, S[src].popleft(), ALL)
                elif S["hadith"]:
                    put(day, t[1], "hadith", S["hadith"].popleft(), ALL)
            elif S["hadith"]:
                put(day, t[1], "hadith", S["hadith"].popleft(), ALL)
        day += dt.timedelta(days=1)
    left = {k: len(v) for k, v in S.items() if v}
    dest = H.OUTDIR / "strategy-2027.json"
    dest.write_text(json.dumps({"status": "owner's decision of 26 Dec 2026: apply from 27 Dec; pipeline/strategy_apply.py", "from": start, "ramadan": [d.isoformat() for d in RAMADAN], "stock": stock0,
                                "last_day": last, "left_after": left, "items": out}, ensure_ascii=False, indent=0), encoding="utf-8")
    print("stock", json.dumps(stock0, ensure_ascii=False)); print("last day", json.dumps(last)); print("left", left)
    seen = collections.Counter(o["creative_id"] for o in out if o.get("creative_id"))
    print("twice:", [k for k, v in seen.items() if v > 1][:5], "| items", len(out))
    un = [e["name"] for e in todo if e["id"] not in {i for o in out for i in str(o.get("creative_id")).split("+")}]
    print("queued today but not in the plan:", len(un), un[:12])


def extra_tales(days, hadith_days):
    """Owner, 27 Dec 2026: while a prophet story holds the 18:00 slot, a true story takes the 13:00 slot of the hadith on Facebook, Instagram and TikTok
    (stories bring the views there). YouTube does not change: hadith Short at 13:00, each true story with its film. So on the social pages the
    true stories run ahead of YouTube by len(days) and end earlier; the hadiths taken out go to `hadith_days`, 13:00."""
    dest = H.OUTDIR / "strategy-2027.json"
    plan = json.loads(dest.read_text(encoding="utf-8")); items = plan["items"]
    assert len(days) == len(hadith_days) and not any(o["type"] == "tale" and o["at"] == "13:00" for o in items), "already done, or lists of different length"
    yt = lambda p: p["kind"].startswith("YT")
    split = lambda o: ([p for p in o["posts"] if not yt(p)], [p for p in o["posts"] if yt(p)])
    tales = sorted((o for o in items if o["type"] == "tale"), key=lambda o: o["day"])
    queue = [{"name": o["name"], "creative_id": o["creative_id"], "posts": split(o)[0]} for o in tales]
    for d, late in zip(days, hadith_days):
        h = next(o for o in items if o["day"] == d and o["at"] == "13:00" and o["type"] == "hadith")
        soc, tube = split(h)
        assert len(soc) == 3 and len(tube) == 1 and not any(o["day"] == late and o["at"] == "13:00" for o in items), (d, late)
        items.append({**h, "day": late, "platforms": "FB IG", "posts": soc}); h.update(platforms="YTS", posts=tube)
    slots = sorted([(d, "13:00") for d in days] + [(o["day"], o["at"]) for o in tales])
    for o in tales:
        o.update(type="tale_short", platforms="YTS", posts=split(o)[1])
    for d, at in slots:
        i = next((i for i, e in enumerate(queue) if NOT_BEFORE.get(e["name"].split(" - ")[2][:3], "") <= d), None)
        if i is not None:
            items.append({"day": d, "at": at, "type": "tale", **queue.pop(i), "platforms": "FB IG"})
    assert not queue, queue
    items.sort(key=lambda o: (o["day"], o["at"]))
    for t in ("tale", "tale_short", "hadith"):
        plan["last_day"][t] = max(o["day"] for o in items if o["type"] == t)
    dest.write_text(json.dumps(plan, ensure_ascii=False, indent=0), encoding="utf-8")
    print("last day", json.dumps(plan["last_day"]), "| items", len(items))


if __name__ == "__main__":
    a = sys.argv[1:]
    if a[0] == "extra-tales":
        extra_tales(a[1].split(","), a[2].split(","))
        sys.exit()
    main(a[0], dt.date.fromisoformat(a[a.index("--from") + 1]) if "--from" in a else dt.date(2026, 12, 27))
