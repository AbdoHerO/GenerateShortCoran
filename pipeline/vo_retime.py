"""Make room for the voice-over in a story episode without touching its staging.
Where a caption's voice (data/h_<id>_P/vo/vo.json) is longer than the gap to the next voiced caption, the time between
the two caption starts is stretched (the shots play a little slower there). A piecewise-linear time map
new time -> old time is written into renderer/js/parables/h<id>.js (the scene's draw is wrapped, nothing else changes),
and every time in pipeline/parable_scenes/h<id>.json (hook, captions, pages, source, outro, duration, sfx, vo.intro_at)
is moved to the new time line.
  python vo_retime.py <hid> [--gap 0.12] [--dry]
Backups: out/wip/retime_bak/. Run once per episode (refuses if the scene is already warped)."""
import json, pathlib, re, shutil, sys

R = pathlib.Path("/home/user/GenerateShortCoran")
a = sys.argv[1:]
hid = a[0].lstrip("h")
gap = float(a[a.index("--gap") + 1]) if "--gap" in a else 0.12
dry = "--dry" in a
sp = R / f"pipeline/parable_scenes/h{hid}.json"
jp = R / f"renderer/js/parables/h{hid}.js"
cfg = json.loads(sp.read_text(encoding="utf-8"))
vo = json.loads((R / f"data/h_{hid}_P/vo/vo.json").read_text(encoding="utf-8"))
js = jp.read_text(encoding="utf-8")
if "__TW" in js:
    sys.exit(f"h{hid}: already warped")
vcfg = cfg.get("vo") or {}
lead = float(vcfg.get("lead", 0.25))
dur = {s["key"]: s["duration"] for s in vo["segments"] if s.get("part") != "intro"}
intro = [s for s in vo["segments"] if s.get("part") == "intro"]

# voiced events in old time: (start of the slot, voice length); the slot ends at the next voiced event's start
ev = []
if intro:
    ia = float(vcfg.get("intro_at", cfg["hook"][1] + 0.3))
    ev.append((ia - lead, intro[0]["duration"]))      # same arithmetic as a caption (its cue is at intro_at)
for lb in cfg["labels"]:
    if lb["key"] in dur:
        ev.append((lb["start"], dur[lb["key"]]))
ev.sort()
knots = [(0.0, 0.0)]                                  # (new, old)
shift = 0.0
for (s0, d0), (s1, _) in zip(ev, ev[1:]):
    need = d0 + gap
    old_gap = s1 - s0
    if old_gap < need:
        if not knots or knots[-1][1] < s0:
            knots.append((s0 + shift, s0))
        shift += need - old_gap
        knots.append((s1 + shift, s1))
        print(f"  stretch {s0:.2f}-{s1:.2f}: {old_gap:.2f} s -> {need:.2f} s (x{old_gap / need:.2f})")
if shift == 0:
    print(f"h{hid}: the voice fits, nothing to do")
    sys.exit(0)
T = float(cfg["duration"])
knots.append((T + shift, T))


def f(t_old):                                         # old -> new
    for (n0, o0), (n1, o1) in zip(knots, knots[1:]):
        if t_old <= o1:
            return round(n0 + (t_old - o0) * (n1 - n0) / (o1 - o0), 3) if o1 > o0 else n0
    return round(t_old + shift, 3)


print(f"h{hid}: +{shift:.2f} s ({T} -> {T + shift:.2f}); knots {len(knots)}")
# "counter" (h5516) is drawn by the scene itself on the scene's own (old) clock: the wrapped draw maps it like the shots
known = {"hid", "style", "theme", "labels", "split", "sfx", "vo", "counter"}
cfg["duration"] = round(T + shift, 2)
cfg["hook"] = [f(x) for x in cfg["hook"]]
cfg["pages"] = [f(x) for x in cfg["pages"]]
cfg["source_at"] = f(cfg["source_at"])
cfg["outro"] = [f(x) for x in cfg["outro"]]
labs = cfg["labels"]
for i, lb in enumerate(labs):
    lb["start"], lb["end"] = f(lb["start"]), f(lb["end"])
for i, lb in enumerate(labs):                         # a caption stays up until its voice has finished
    if lb["key"] in dur:
        nxt = labs[i + 1]["start"] - 0.05 if i + 1 < len(labs) else cfg["pages"][0] - 0.05
        lb["end"] = round(max(lb["end"], min(nxt, lb["start"] + lead + dur[lb["key"]] + 0.05)), 3)
for s in cfg["sfx"]:
    for k in ("start", "end", "offset"):
        if k in s:
            s[k] = f(s[k])
    if "at" in s:
        s["at"] = [f(x) for x in s["at"]] if isinstance(s["at"], list) else f(s["at"])
if intro:
    vcfg["intro_at"] = round(f(ia - lead) + lead, 3)
other = [k for k in cfg if k not in known | {"duration", "hook", "pages", "source_at", "outro"}]
if other:
    sys.exit(f"h{hid}: unknown timed fields {other}: retime by hand")

# the scene: wrap draw; the pointer under spoken lines compares the caption times (new time line)
pat = "t > L.start && t < L.end"
if js.count(pat) > 1:
    sys.exit(f"h{hid}: caption-time test found {js.count(pat)} times: retime by hand")
js2 = js.replace(pat, "__TN > L.start && __TN < L.end")
m = re.search(r"export default \{[^}]*?\bdraw\b(?!\s*:)", js2, re.S)
if not m:
    sys.exit(f"h{hid}: no `draw` in the default export: retime by hand")
if re.match(r"\s*\(", js2[m.end():]):   # `draw(ctx, t) { … }` method shorthand: wrapping it would break the file
    sys.exit(f"h{hid}: the default export defines draw as a method: retime by hand")
js2 = js2[:m.end()] + ": __twDraw" + js2[m.end():]
kn = ", ".join(f"[{n:.3f}, {o:.3f}]" for n, o in knots)
helper = f"""
// ------------------------------------------------------------------ time map (pipeline/vo_retime.py)
// The voice-over needs more time on some lines: the shots play slower between those caption starts.
// Pairs [new time, old time]; the shots keep their old times, the captions and sounds (scene json) use the new ones.
const __TW = [{kn}];
let __TN = 0;
function __tw(t) {{
  for (let i = 1; i < __TW.length; i++) if (t <= __TW[i][0]) {{
    const [n0, o0] = __TW[i - 1], [n1, o1] = __TW[i];
    return n1 > n0 ? o0 + (t - n0) * (o1 - o0) / (n1 - n0) : o0;
  }}
  return t - (__TW[__TW.length - 1][0] - __TW[__TW.length - 1][1]);
}}
function __twDraw(ctx, t, K) {{ __TN = t; return draw(ctx, __tw(t), K); }}
"""
i = js2.index("export default {")
js2 = js2[:i] + helper.lstrip("\n") + "\n" + js2[i:]
if pat not in js:
    print("  note: no caption-time test in the scene (nothing else uses caption times)")
if dry:
    print(json.dumps(knots))
    sys.exit(0)
bak = R / "out/wip/retime_bak"
bak.mkdir(exist_ok=True)
shutil.copy(sp, bak / sp.name)
shutil.copy(jp, bak / jp.name)
sp.write_text(json.dumps(cfg, ensure_ascii=False, indent=1), encoding="utf-8")
jp.write_text(js2, encoding="utf-8")
print("  written; now: parable_prepare.py h%s, then reel_build.py %s P" % (hid, hid))
