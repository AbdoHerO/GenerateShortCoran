"""Writes the storyboard of a long story with the Claude API (text in, JSON out: the model gets no tools). Billed to ANTHROPIC_API_KEY.

  tales_api_write.py cuts <story>              what to take out of the recording (greetings, adverts), who tells, what is delicate   -> data/…/api/cuts.json
  tales_api_write.py plan <story>              the director's plan: cast, places, curve, parts of 2-3 minutes                        -> data/…/api/plan.json
  tales_api_write.py scenes <story> [--only 1,2] [--workers 4]   every part of the plan, scene by scene                              -> data/…/api/part_NN.json
  tales_api_write.py join <story>              plan + parts -> podcast/<project>/storyboard/<story>.json, then the gate
  tales_api_write.py fix <story>               the gate's errors go back to the writer, part by part
  tales_api_write.py spend                     what has been spent (data/podcast/api_spend.jsonl)

Run it with a Python that has the `anthropic` package, the key and TALES_MODEL in the environment and --budget <usd> (default 49): it stops before the
sum of the ledger passes the budget. Everything it saves lies in data/ (git-ignored) except the storyboard."""
import datetime as dt
import json
import os
import re
import subprocess
import sys
import threading
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "pipeline"))
import tales_common as T  # noqa: E402

MODEL, EFFORT = os.environ.get("TALES_MODEL", ""), "xhigh"                                  # the owner names the model; its id stays out of this public repo
USD = {"input": 4.0, "w5": 5.0, "w1h": 8.0, "read": 0.20, "output": 20.0}                     # per million tokens
PY = str(ROOT / ".venv" / "bin" / "python")                                                  # the gate and the word lists run in the project's own environment
LEDGER, LOCK = ROOT / "data" / "podcast" / "api_spend.jsonl", threading.Lock()
DOCS = ROOT / "docs" / "podcast_reels"


def arg(name, default=None):
    return sys.argv[sys.argv.index(name) + 1] if name in sys.argv else default


def spent():
    return sum(json.loads(ln)["usd"] for ln in LEDGER.read_text(encoding="utf-8").splitlines()) if LEDGER.exists() else 0.0


def ask(name, system, user, max_tokens=64000, effort=EFFORT):
    """One request; returns the JSON object of the answer. The raw answer is kept next to the ledger entry's name."""
    import anthropic
    if spent() > float(arg("--budget", "49")):
        raise SystemExit(f"budget reached: {spent():.2f} USD spent")
    t0 = dt.datetime.now(dt.timezone.utc)
    for k in range(3):                                        # a stream can break in the middle: asked again (what was written until then is billed, but not in the ledger)
        try:
            with anthropic.Anthropic(max_retries=6, timeout=1800).messages.stream(model=MODEL, max_tokens=max_tokens, system=system, output_config={"effort": effort},
                                                                                  messages=[{"role": "user", "content": user}]) as s:
                msg = s.get_final_message()
            break
        except anthropic.APIConnectionError as e:
            print(f"{name}: the connection broke ({type(e).__name__}), try {k + 1}", flush=True)
            if k == 2:
                raise RuntimeError(f"{name}: no answer")
    u = msg.usage
    c = u.cache_creation
    w1, w5 = (c.ephemeral_1h_input_tokens or 0, c.ephemeral_5m_input_tokens or 0) if c else (0, u.cache_creation_input_tokens or 0)
    usd = (u.input_tokens * USD["input"] + w1 * USD["w1h"] + w5 * USD["w5"] + (u.cache_read_input_tokens or 0) * USD["read"] + u.output_tokens * USD["output"]) / 1e6
    with LOCK:
        LEDGER.parent.mkdir(parents=True, exist_ok=True)
        with LEDGER.open("a", encoding="utf-8") as f:
            f.write(json.dumps({"at": t0.isoformat(timespec="seconds"), "name": name, "usd": round(usd, 4), "in": u.input_tokens, "write": w1 + w5, "read": u.cache_read_input_tokens,
                                "out": u.output_tokens, "stop": msg.stop_reason, "s": round((dt.datetime.now(dt.timezone.utc) - t0).total_seconds())}) + "\n")
    text = "".join(b.text for b in msg.content if b.type == "text")
    print(f"{name}: {msg.stop_reason}, {u.output_tokens} tokens out, {usd:.2f} USD (sum {spent():.2f})", flush=True)
    if msg.stop_reason != "end_turn":
        raise RuntimeError(f"{name}: stopped with {msg.stop_reason}")
    a, b = text.find("{"), text.rfind("}")
    try:
        return json.loads(text[a:b + 1])
    except json.JSONDecodeError as e:
        (LEDGER.parent / f"api_bad_{name.replace(' ', '_')}.txt").write_text(text, encoding="utf-8")
        raise RuntimeError(f"{name}: answer is not JSON ({e})")


def lines(sid, how="--both", a=0.0, b=1e9):
    out = subprocess.run([PY, "-I", "-X", "utf8", str(ROOT / "pipeline" / "tales_words.py"), sid, how], capture_output=True, text=True, encoding="utf-8", check=True).stdout.splitlines()
    keep, on = [out[0]], False
    for ln in out[1:]:
        m = re.match(r"\s*(\d+\.\d+)-", ln)
        if m:
            on = a - 0.02 <= float(m[1]) < b - 0.02
        if on:
            keep.append(ln.rstrip())
    return "\n".join(keep)


def guide():
    g = "\n\n".join((DOCS / f).read_text(encoding="utf-8") for f in ("CINEMATIC_STORYBOARD.md", "STORIES_STORYBOARD.md", "HORROR_STORYBOARD.md"))
    return ("You are the director and storyboard writer of animated films. A storyteller's recording is the only sound of speech; you direct the picture. "
            "You answer with ONE JSON object and nothing else (no Markdown, no comments). Follow these guides exactly; a program (the gate) refuses any name that is not in the catalogue. "
            "You cannot run the commands that the guides mention: a colleague does. These films are desktop films only (16:9): never write \"reel\".\n\n" + g
            + "\n\n# The catalogue (renderer/js/cine/catalog.json)\n" + (ROOT / "renderer" / "js" / "cine" / "catalog.json").read_text(encoding="utf-8"))


def system(*more):
    return [{"type": "text", "text": t, "cache_control": {"type": "ephemeral", "ttl": "1h"}} for t in (guide(), *more)]


CUTS = """Below is the speech recogniser's text of a recording from an Arabic storytelling channel (times in seconds). Read all of it.
Return {"narrator": "name if he says it, else empty", "stories": [{"from", "to", "what"}] (one entry if the recording is one story),
"cut": [{"from", "to", "why"}] (everything that is not the story and must go: adverts, sponsors, requests to subscribe, greetings to followers, talk about the channel, long comments on
other episodes, dead repetitions; keep the teller's own fear, humour and remarks on the story; keep one short sentence of opening only if it makes the listener curious; be generous where the talk is not the story, but
never remove something the story needs later), "people": ["who they are"], "synopsis": "12-20 English sentences: the whole story in order, with times",
"teller": "in one sentence: whose experience it is, how it is told (first person, letter read aloud ...), dialect",
"delicate": [{"at", "what", "why"}] (named persons, tribes, peoples, religion, magic instructions, insults, politics, violence, sexual content, unproven claims),
"best_hook": {"at", "text"}, "scariest": [{"at", "what"}]}
Cut times lie in the silence between two words: use the start time of the first word taken out and the start time of the first word that stays."""

PLAN = """Plan the desktop film of this story (all times are story time, as in the list of words). Return
{"title": "2-4 words of MSA, no diacritics: concrete and gripping", "style": "cinematic_25d | shadow_play | diorama_3d (the one that serves this story best; its props and places must exist in it)", "why_style": "…",
 "summary": "two English sentences",
 "cast": {"<1-3 letters>": {"kind", "look", "who": "who it is, how he moves, how we recognise him"}} (4 to 12; two people who appear together never share kind and look),
 "places": {"<name>": {"set", "how": "variant, furniture and props with fixed x and depth, where the doors and the light are, which hours we see"}},
 "objects": ["the 3-6 things that carry the story, and what happens to them"],
 "unseen": "how the thing that frightens is made felt in this film: its own signs, growing from part to part, never drawn",
 "images": ["the five images nobody forgets, with their time"],
 "parts": [{"n": 1, "from": 0.0, "to": 131.4, "what": "what is told and what we see, in 4-8 sentences: beats of the action with their times, the leading images",
            "open": "the state at the first frame: place, hour, light, who stands where, what lies where", "close": "the same at the last frame",
            "fear": 0-10, "light": [from, to], "sound": "beds and events", "shock": "time and what, or empty"}],
 "chapters": [[0, "short name"], …] (6 to 12, at least 60 s each, names that make curious and do not tell the end),
 "thumb": {"at": time, "what": "the cover: one strong, readable picture at that moment"},
 "emphasis": ["20-60 key words exactly as in the list of words"],
 "copy": {"youtube": {"title": "40-85 letters, the most gripping true sentence", "ar": ["paragraph 1", "paragraph 2"], "en": "3-4 sentences", "tags": ["12-15"]}}}
The parts follow each other without a gap from 0 to the end of the story, 100 to 170 s each; every border is the start time of a word that begins a sentence. Different writers will write the parts at the same time and see
only this plan and the words: `open` of a part must equal `close` of the part before it, and everything that must match (who sits where, which lamp is lit, which car) must be written in the plan."""

SCENES = """Write part {n} of the film: story time {a} to {b}. The plan above is binding; the part before and the part after are written by others.
Return {{"scenes": [...], "sound": [...], "caption_fix_at": [...], "caption_text": [...], "no_captions": [...]}}, all in story time.
- The first scene begins at exactly {a}; the last one ends at {b} (no scene and no beat at or after {b}). A scene lasts at most 24 s, usually 5 to 15 s; a new framing (`shot`) at least every 7 s; a beat at least every 3 s; beats sorted, inside their scene.
- Every picture shows what is being said at that moment, on the word (times of the words below). Think about each sentence: who does what, where, seen from where, what moves in the background, what is new against the last three scenes.
- Use the whole richness of the catalogue: acting (several gestures per scene, reactions of the listeners), props that change state, vehicles, animals, weather, foreground, depth, extras, transitions with a reason. Nothing decorative that says nothing.
- `label` at most once in this part, only with words that are said there.
- Captions: read every line of this part. Correct what the recogniser misheard as guide 5 says (`caption_fix_at`, `caption_text`, `no_captions`); the «other hearing» helps. Keep the dialect.
- `sound`: cues as in the horror guide, section 5. A bed that goes on from the part before starts again at {a}, one that goes on into the next part ends at {b}.

The words of this part with their times:
{words}

The same lines with a second hearing:
{both}"""

FIX = """This is part {n} (story time {a} to {b}) as you wrote it:
{part}

The gate refuses it:
{errors}
(Scene numbers in the messages count from the first scene of the film; the first scene of this part is number {first}.)
Return {{"scenes": {{"<index in this part, from 0>": <the whole corrected scene>, …}}, "sound": null, "caption_fix_at": null, "caption_text": null, "no_captions": null}} with only the scenes that change; for the four lists give the
whole corrected list when it must change, else null. To split a scene that is too long, give a list of scenes instead of one. Correct the cause and keep the direction; do not make the film poorer.

The words of this part:
{words}"""


def work(project, sid):                             # the first story of a recording keeps the folder itself
    d = ROOT / "data" / "podcast" / project / "api"; first = json.loads((ROOT / "podcast" / project / "clips.json").read_text(encoding="utf-8"))["clips"][0]["id"]
    if sid != first: d = d / sid
    d.mkdir(parents=True, exist_ok=True)
    return d


def save(p, x):
    p.write_text(json.dumps(x, ensure_ascii=False, indent=1), encoding="utf-8")


def load(p):
    return json.loads(p.read_text(encoding="utf-8"))


def story_block(sid, plan=None):
    t = f"# The story {sid}: every line with its times\n" + lines(sid, "--both")
    return t + ("\n\n# The director's plan\n" + json.dumps({k: v for k, v in plan.items() if k != "copy"}, ensure_ascii=False, indent=0) if plan else "")


def cmd_cuts(sid, project, clip):
    save(work(project, sid) / "cuts.json", ask(f"{sid} cuts", "You edit recordings of Arabic storytellers for film. You answer with one JSON object and nothing else.", CUTS + "\n\n" + lines(sid, "--both"), effort="high"))


def cmd_plan(sid, project, clip):
    note = arg("--note")
    save(work(project, sid) / "plan.json", ask(f"{sid} plan", system(), story_block(sid) + "\n\n" + lines(sid, "--words").split("\n", 1)[0] + "\n\n" + PLAN + (f"\n\nFrom the producer: {Path(note).read_text(encoding='utf-8')}" if note else "")))


def cmd_scenes(sid, project, clip):
    d, only = work(project, sid), arg("--only")
    plan = load(d / "plan.json")
    todo = [p for p in plan["parts"] if (str(p["n"]) in only.split(",") if only else not (d / f"part_{p['n']:02d}.json").exists())]
    sysb = system(story_block(sid, plan))

    def one(p):
        a, b = p["from"], p["to"]
        for k in range(2):
            try:
                x = ask(f"{sid} part {p['n']}", sysb, SCENES.format(n=p["n"], a=a, b=b, words=lines(sid, "--words", a, b), both=lines(sid, "--both", a, b)))
                assert x["scenes"], "no scenes"
                save(d / f"part_{p['n']:02d}.json", x)
                return True
            except (RuntimeError, AssertionError, KeyError) as e:
                print(f"{sid} part {p['n']}: {e}", flush=True)
        return False
    if todo:
        first = one(todo[0])                                  # alone: it writes the cache that the others read
        with ThreadPoolExecutor(int(arg("--workers", "4"))) as x:
            ok = [first, *x.map(one, todo[1:])]
        print(f"{sid}: {sum(ok)}/{len(todo)} parts written")


def cmd_join(sid, project, clip):
    d = work(project, sid)
    plan, dur = load(d / "plan.json"), T.duration(clip)
    sb = {"clip": sid, "style": plan["style"], "title": plan["title"], "summary": plan["summary"], "emphasis": plan["emphasis"], "thumb_at": plan["thumb"]["at"], "only": "wide",
          "no_captions": [], "caption_fix_at": [], "caption_text": [], "cast": {k: {"kind": v["kind"], "look": v["look"]} for k, v in plan["cast"].items()}, "sound": [], "scenes": []}
    first = {}
    for p in plan["parts"]:
        x = load(d / f"part_{p['n']:02d}.json")
        first[p["n"]] = len(sb["scenes"])
        x["scenes"][0]["at"] = p["from"]
        for s in x["scenes"]:
            s["beats"] = sorted(s.get("beats") or [], key=lambda z: z["at"])
        sb["scenes"] += x["scenes"]
        for k in ("no_captions", "caption_fix_at", "caption_text", "sound"):
            sb[k] += x.get(k) or []
    sb["scenes"][0]["at"] = 0.0
    out = ROOT / "podcast" / project / "storyboard" / f"{sid}.json"
    save(out, sb)
    cp = ROOT / "podcast" / project / "copy" / f"{sid}.json"
    if not cp.exists():                                       # the texts for YouTube: written with the plan, polished by hand afterwards
        cp.parent.mkdir(exist_ok=True)
        save(cp, {"youtube": {**plan["copy"]["youtube"], "chapters": plan["chapters"]}})
    gate = subprocess.run([PY, "-I", "-X", "utf8", str(ROOT / "pipeline" / "tales_verify.py"), sid], cwd=ROOT, capture_output=True, text=True, encoding="utf-8")
    text = gate.stdout + gate.stderr
    save(d / "gate.json", {"first": first, "text": text})
    print(f"{sid}: {len(sb['scenes'])} scenes for {dur:.0f} s, {len(sb['sound'])} sounds\n" + text[-3500:])


def part_of(ln, plan, first, n):
    m = re.search(r"\bscene (\d+)\b", ln)
    if m:
        return max((k for k in first if first[k] <= int(m[1])), key=lambda k: first[k])
    m = re.search(r"(?:\bat |\[|between |gap |from )(\d+(?:\.\d+)?)", ln)
    t = float(m[1]) if m else None
    return next((p["n"] for p in plan["parts"] if t is not None and p["from"] - 0.01 <= t < p["to"]), None)


def cmd_fix(sid, project, clip):
    d = work(project, sid)
    plan, gate = load(d / "plan.json"), load(d / "gate.json")
    first, by, rest = {int(k): v for k, v in gate["first"].items()}, {}, []
    for ln in gate["text"].splitlines():
        if ln.strip().startswith(("-", "ERROR", "✗", "*")) or "scene" in ln or "caption" in ln or "framing" in ln or "still" in ln:
            n = part_of(ln, plan, first, 0)
            by.setdefault(n, []).append(ln.strip()) if n else rest.append(ln)
    print(f"{sid}: errors in parts {sorted(by)}; for the producer: {rest}")
    sysb, P = system(story_block(sid, plan)), {p["n"]: p for p in plan["parts"]}

    def one(n):
        f, p = d / f"part_{n:02d}.json", P[n]
        part = load(f)
        try:
            x = ask(f"{sid} fix {n}", sysb, FIX.format(n=n, a=p["from"], b=p["to"], part=json.dumps(part, ensure_ascii=False), errors="\n".join(by[n]), first=first[n], words=lines(sid, "--words", p["from"], p["to"])), effort="high")
        except RuntimeError as e:
            print(e); return
        out = []
        for i, s in enumerate(part["scenes"]):
            s = (x.get("scenes") or {}).get(str(i), s)
            out += s if isinstance(s, list) else [s]
        part["scenes"] = out
        for k in ("no_captions", "caption_fix_at", "caption_text", "sound"):
            if x.get(k) is not None:
                part[k] = x[k]
        save(f, part)
    with ThreadPoolExecutor(int(arg("--workers", "4"))) as x:
        list(x.map(one, sorted(by)))
    cmd_join(sid, project, clip)


if __name__ == "__main__":
    if sys.argv[1] == "spend":
        print(f"{spent():.2f} USD")
    else:
        proj, cl = T.story(sys.argv[2])
        {"cuts": cmd_cuts, "plan": cmd_plan, "scenes": cmd_scenes, "join": cmd_join, "fix": cmd_fix}[sys.argv[1]](sys.argv[2], proj, cl)
