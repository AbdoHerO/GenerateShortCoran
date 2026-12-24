"""Where a reel is cut out of its story, the voice must be quiet: a cut in the voice leaves half a syllable of a sentence that is not in the reel.

  tales_cuts.py [t07,s01 | all]            every cut that is not quiet, with the nearest quiet moment
  tales_cuts.py t07 --write [18.28=18.26]  write these moments to the storyboard (`reel.cut_at`); time=time sets one by hand

Listen to the moments that are more than 0.1 s away before you trust them (hear the 3 s after a start, before an end)."""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import tales_common as T  # noqa: E402

QUIET, FAR = 0.30, 0.40                             # share of the way from silence to voice; s


def nearest(level, lo, hi, t):
    c = [(abs(k), t + k * 0.02) for k in range(-round(FAR / 0.02), round(FAR / 0.02) + 1) if level(t + k * 0.02) <= lo + QUIET * (hi - lo)]
    return round(min(c)[1], 2) if c else None


def main():
    a = [x for x in sys.argv[1:] if not x.startswith("--")]
    hand = {k: float(v) for k, v in (x.split("=") for x in a if "=" in x)}
    ids = [i for x in a if "=" not in x and x != "all" for i in x.split(",")]
    for project, clip in T.stories():
        if ids and clip["id"] not in ids:
            continue
        sb = T.board(project, clip["id"])
        keep = (sb.get("reel") or {}).get("keep") if sb else None
        if not keep:
            continue
        level, lo, hi = T.cut_levels(project, clip)
        dur, at = T.duration(clip), dict(sb["reel"].get("cut_at") or {})
        for (x, y), (x1, y1) in zip(keep, T.reel_parts(sb)):
            for t, now, side in ((x, x1, "start"), (y, y1, "end")):
                if not 0.1 < t < dur - 0.1:
                    continue
                if str(t) in hand:
                    at[str(t)] = hand[str(t)]
                elif level(now) > lo + 0.35 * (hi - lo):
                    q = nearest(level, lo, hi, t)
                    print(f"{clip['id']} {side} {t} (cut at {now}): {level(now):.0f} dB, quiet {lo:.0f}, voice {hi:.0f} -> {q if q else 'no quiet moment within 0.4 s'}")
                    if q:
                        at[str(t)] = q
        if "--write" in sys.argv and at:
            sb["reel"]["cut_at"] = dict(sorted(at.items(), key=lambda kv: float(kv[0])))
            f = T.ROOT / "podcast" / project / "storyboard" / f"{clip['id']}.json"
            raw = f.read_text(encoding="utf-8")
            old = json.loads(raw)["reel"]
            i = raw.index('"reel"'); j = raw.index("{", i); d = 0
            for k in range(j, len(raw)):
                d += {"{": 1, "}": -1}.get(raw[k], 0)
                if not d:
                    break
            raw = raw[:j] + json.dumps({**old, "cut_at": sb["reel"]["cut_at"]}, ensure_ascii=False) + raw[k + 1:]
            assert json.loads(raw) == sb or json.loads(raw)["reel"]["cut_at"] == sb["reel"]["cut_at"]
            f.write_text(raw, encoding="utf-8")
            print(f"{clip['id']}: written")


if __name__ == "__main__":
    main()
