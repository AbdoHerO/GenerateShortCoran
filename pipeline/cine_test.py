"""Test films for the cinematic engine (renderer/cine.html): no voice, no transcript.

  cine_test.py story|sets|props|people|moods|shots <style> [--wide] [--sets a,b] [--mood m] [--frames]
                                                          -> data/cine_test/<what>_<style>[_wide].json
  --frames also renders a contact sheet: out/cine/test/<what>_<style>[_wide].jpg   (CHROME_PATH must be set)
  --wide = the desktop frame (1920x1080); --sets limits `sets` and `shots` to some sets; --mood changes their hour

story  = a 24 s film that uses every shot size, a cut inside a scene, a slowed moment, each transition, talk, give, labels
sets   = every set of the cinematic catalogue, 2 s each, with one person; shots = each set in five framings (wide with the
camera at both sides, medium on a person at the left edge and at the right edge, low angle); props / people / moods = the same idea
"""
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CAT = json.loads((ROOT / "renderer/js/cine/catalog.json").read_text(encoding="utf-8"))
OUT = ROOT / "data" / "cine_test"
GEST = [g for g in CAT["gestures"]]


def film(what):
    cast = {"A": {"kind": "man", "look": 1}, "B": {"kind": "man", "look": 2}, "W": {"kind": "woman", "look": 1}, "E": {"kind": "elder", "look": 3}, "C": {"kind": "boy", "look": 2}, "G": {"kind": "girl", "look": 1}, "O": {"kind": "elder_woman", "look": 2}}
    sc = []
    only = sys.argv[sys.argv.index("--sets") + 1].split(",") if "--sets" in sys.argv else list(CAT["sets"])
    mood = sys.argv[sys.argv.index("--mood") + 1] if "--mood" in sys.argv else "day"
    if what == "shots":
        for s in only:
            for cam in ({"shot": "wide", "side": -1}, {"shot": "wide", "side": 1, "drift": "right"}, {"shot": "medium", "on": "A"}, {"shot": "medium", "on": "B"}, {"shot": "full", "on": "A", "angle": "low"}):
                sc.append({"at": len(sc) * 2.0, "set": s, "mood": mood, "transition": "cut", "cast": {"A": {"x": 200, "dir": -1}, "B": {"x": 900, "dir": 1}}, "props": [], "camera": cam, "beats": []})
        times = [i * 2.0 + 1.0 for i in range(len(sc))]
    elif what == "sets":
        for i, s in enumerate(only):
            sc.append({"at": i * 2.0, "set": s, "mood": mood, "transition": "cut", "cast": {"A": {"x": 430, "dir": 1}}, "props": [], "camera": {"shot": "wide", "side": 0.3}, "beats": [{"at": i * 2.0 + 0.4, "do": "gesture", "who": "A", "g": "open", "dur": 1.4}]})
        times = [i * 2.0 + 1.0 for i in range(len(sc))]
    elif what == "props":
        ks = sys.argv[sys.argv.index("--props") + 1].split(",") if "--props" in sys.argv else list(CAT["props"])
        for i in range(0, len(ks), 4):
            t = i / 4 * 2.0
            sc.append({"at": t, "set": "void", "mood": "day", "transition": "cut", "cast": {}, "camera": {"shot": "wide"}, "beats": [],
                       "props": [{"id": f"p{i+j}", "kind": k, "x": 170 + 250 * j, "y": 0 if j % 2 == 0 else 40, "state": 0.8, "x2": 300 + 250 * j, "y2": 160} for j, k in enumerate(ks[i:i + 4])]})
        times = [s["at"] + 1.0 for s in sc]
    elif what == "people":
        for i in range(0, len(GEST), 2):
            t = i / 2 * 2.0
            a, b = GEST[i], GEST[(i + 1) % len(GEST)]
            who = [("A", "W"), ("B", "E"), ("C", "G"), ("A", "O")][(i // 2) % 4]
            sc.append({"at": t, "set": "void", "mood": "day", "transition": "cut", "cast": {who[0]: {"x": 330, "dir": 1}, who[1]: {"x": 760, "dir": -1}}, "camera": {"shot": "full", "on": list(who)},
                       "props": [], "beats": [{"at": t + 0.2, "do": "gesture", "who": who[0], "g": a, "dur": 1.7}, {"at": t + 0.2, "do": "gesture", "who": who[1], "g": b, "dur": 1.7}]})
        t = len(sc) * 2.0
        sc.append({"at": t, "set": "home", "mood": "day", "transition": "cut", "cast": {"A": {"x": 330, "dir": 1, "pose": "sit"}, "W": {"x": 760, "dir": -1, "pose": "sit"}}, "camera": {"shot": "full"}, "props": [{"id": "c1", "kind": "chair", "x": 330}, {"id": "c2", "kind": "chair", "x": 760}, {"id": "cup", "kind": "cup", "held_by": "A"}, {"id": "bk", "kind": "book", "held_by": "W", "state": 1}], "beats": [{"at": t + 0.1, "do": "gesture", "who": "A", "g": "drink", "dur": 1.8}, {"at": t + 0.1, "do": "gesture", "who": "W", "g": "read", "dur": 1.8}]})
        sc.append({"at": t + 2, "set": "road", "mood": "day", "transition": "cut", "cast": {"A": {"x": 200, "dir": 1}, "C": {"x": 900, "dir": -1}}, "camera": {"shot": "wide"}, "props": [], "beats": [{"at": t + 2.05, "do": "walk_to", "who": "A", "x": 640, "dur": 2}, {"at": t + 2.05, "do": "run_to", "who": "C", "x": 420, "dur": 2}]})
        times = [s["at"] + 1.0 for s in sc]
    elif what == "poses":                                                 # lying on a bed, crouching, hugging, holding a baby, sitting in a car
        lie = lambda set_, who, x: {"at": len(sc) * 3.0, "set": set_, "mood": mood, "transition": "cut", "cast": {who: {"x": x, "dir": 1, "pose": "lie"}, "B": {"x": 860, "dir": -1}}, "camera": {"shot": "full"},
                                    "props": [{"id": "bd", "kind": "bed", "x": x}] if set_ == "home" else [], "beats": [{"at": len(sc) * 3.0 + 2.0, "do": "pose", "who": who, "p": "sit", "dur": 0.8}]}
        sc.append(lie("bedroom", "A", 480)); sc.append(lie("hospital", "W", 480)); sc.append(lie("home", "C", 420))
        sc.append({"at": 9.0, "set": "home", "mood": mood, "transition": "cut", "cast": {"A": {"x": 300, "dir": 1}, "C": {"x": 760, "dir": -1}}, "camera": {"shot": "full"}, "props": [], "beats": [{"at": 9.2, "do": "hug", "who": "A", "with": "C", "dur": 2.4}]})
        sc.append({"at": 12.0, "set": "home", "mood": mood, "transition": "cut", "cast": {"W": {"x": 330, "dir": 1}, "G": {"x": 760, "dir": -1, "pose": "crouch"}}, "camera": {"shot": "full"}, "props": [{"id": "b", "kind": "baby", "held_by": "W"}, {"id": "c", "kind": "cradle", "x": 560, "state": 1}], "beats": [{"at": 12.1, "do": "gesture", "who": "W", "g": "cradle", "dur": 2.6}]})
        sc.append({"at": 15.0, "set": "car", "mood": mood, "transition": "cut", "cast": {"A": {"x": 830, "dir": 1, "pose": "sit"}, "W": {"x": 540, "dir": 1, "pose": "sit"}, "C": {"x": 250, "dir": 1, "pose": "sit"}}, "camera": {"shot": "wide"}, "props": [], "beats": [{"at": 15.1, "do": "gesture", "who": "A", "g": "drive", "dur": 2.8}]})
        times = [1.0, 2.6, 4.0, 5.6, 7.0, 8.6, 9.6, 11.0, 13.0, 16.0]
    elif what == "moods":
        i = 0
        for s in ("home", "desert"):
            for m in CAT["moods"]:
                sc.append({"at": i * 2.0, "set": s, "mood": m, "transition": "cut", "cast": {"A": {"x": 430, "dir": 1}}, "props": [], "camera": {"shot": "wide"}, "beats": []}); i += 1
        times = [i * 2.0 + 1.0 for i in range(len(sc))]
    else:
        sc = [{"at": 0.0, "set": "street", "mood": "dusk", "transition": "cut", "extras": 2, "camera": {"shot": "wide", "side": -0.4}, "cast": {"A": {"x": 180, "dir": 1}, "B": {"x": 800, "dir": -1}},
               "props": [{"id": "ph", "kind": "phone", "held_by": "A", "state": 1}, {"id": "g", "kind": "gift", "held_by": "B"}],
               "beats": [{"at": 0.1, "do": "walk_to", "who": "A", "x": 560, "dur": 2.6}, {"at": 1.0, "do": "fx", "kind": "motes", "dur": 5}, {"at": 2.8, "do": "shot", "shot": "medium", "on": ["A", "B"]}, {"at": 3.0, "do": "give", "from": "B", "to": "A", "id": "g"}, {"at": 4.4, "do": "shot", "shot": "close", "on": "A", "dur": 1.2}, {"at": 4.6, "do": "bubble", "who": "A", "icon": "heart", "dur": 1.6}]},
              {"at": 6.5, "set": "office", "mood": "cold", "transition": "whip", "camera": {"shot": "medium", "on": "A"}, "cast": {"A": {"x": 420, "dir": 1, "pose": "sit"}, "W": {"x": 900, "dir": -1}}, "props": [{"id": "ch", "kind": "chair", "x": 420}, {"id": "cl", "kind": "clock", "x": 760, "y": 560, "state": 6}, {"id": "lp", "kind": "laptop", "x": 580, "y": 150, "state": 1}],
               "beats": [{"at": 6.9, "do": "gesture", "who": "A", "g": "type", "dur": 2.4}, {"at": 8.6, "do": "shot", "shot": "detail", "on": "cl"}, {"at": 9.8, "do": "shot", "shot": "full", "on": ["A", "W"]}, {"at": 10.0, "do": "talk", "who": "W", "dur": 1.6}, {"at": 10.4, "do": "gesture", "who": "A", "g": "head_in_hands", "dur": 2}]},
              {"at": 12.6, "set": "desert", "mood": "dawn", "transition": "push", "camera": {"shot": "wide", "angle": "low"}, "cast": {"E": {"x": 300, "dir": 1}, "C": {"x": 200, "dir": 1}}, "props": [{"id": "t", "kind": "tree", "x": 820, "state": 1, "depth": 1}, {"id": "ln", "kind": "lantern", "held_by": None, "x": 640, "y": 200, "state": 1}],
               "beats": [{"at": 12.8, "do": "walk_to", "who": "E", "x": 560, "dur": 3}, {"at": 12.9, "do": "walk_to", "who": "C", "x": 420, "dur": 3}, {"at": 13.4, "do": "fx", "kind": "dust", "dur": 5}, {"at": 15.2, "do": "slow", "dur": 2.0, "to": 0.05}, {"at": 15.2, "do": "shot", "shot": "close", "on": "E", "dur": 1.4}, {"at": 17.4, "do": "counter", "n": 40, "dur": 1.4}]},
              {"at": 19.0, "set": "home", "mood": "warm", "transition": "light", "camera": {"shot": "medium", "on": "W"}, "cast": {"W": {"x": 700, "dir": -1}, "A": {"x": 300, "dir": 1, "hidden": True}, "G": {"x": 860, "dir": -1}}, "props": [{"id": "d", "kind": "door", "x": 200, "state": 0}, {"id": "l", "kind": "lamp", "x": 960, "state": 1}, {"id": "p", "kind": "plant", "x": 560, "state": 0.2}],
               "beats": [{"at": 19.8, "do": "prop", "id": "d", "state": 1, "dur": 0.7}, {"at": 20.2, "do": "enter", "who": "A", "from": "left", "x": 420}, {"at": 20.8, "do": "shot", "shot": "wide", "drift": "out"}, {"at": 21.4, "do": "gesture", "who": "W", "g": "open", "dur": 1.6}, {"at": 21.8, "do": "prop", "id": "p", "state": 1, "dur": 1.6}, {"at": 22.0, "do": "focus", "on": "p"}]}]
        times = [0.5, 2.0, 3.6, 5.4, 6.62, 7.6, 9.2, 10.8, 12.9, 14.4, 16.4, 18.0, 19.3, 20.4, 22.0, 23.5]
    dur = {"story": 24.0, "poses": len(sc) * 3.0}.get(what, len(sc) * 2.0)
    words = [{"w": w, "s": round(0.2 + i * 0.42, 2), "e": round(0.58 + i * 0.42, 2)} for i, w in enumerate((["تجربة", "الكتابة", "هنا."] * 40)[: int(dur / 0.42) - 2])] if what == "story" else []
    return {"kind": "podcast", "fps": 24, "W": 1080, "H": 1920, "cover": 1.0, "clip_duration": dur, "duration": dur + 1.0, "thumb_at": 3.2 if what == "story" else 0.5,
            "title": "تجربة الأسلوب", "series": "تجربة", "credit": "تجربة", "emphasis": ["الكتابة"], "cast": cast, "scenes": sc, "words": words, "audio": {"file": "audio.wav"}}, [round(t + 1.0, 2) for t in times]


def main():
    what, style = sys.argv[1], sys.argv[2]
    d, times = film(what)
    wide = "--wide" in sys.argv
    d.update(style=style, id=f"test_{what}", **({"format": "wide", "W": 1920, "H": 1080} if wide else {}))
    OUT.mkdir(parents=True, exist_ok=True)
    f = OUT / f"{what}_{style}{'_wide' if wide else ''}.json"
    f.write_text(json.dumps(d, ensure_ascii=False), encoding="utf-8")
    if not (OUT / "audio.wav").exists():
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo", "-t", "80", str(OUT / "audio.wav")], check=True)
    print(f.relative_to(ROOT), f"{d['duration']} s")
    if "--frames" in sys.argv:
        o = ROOT / "out/cine/test"
        o.mkdir(parents=True, exist_ok=True)
        cols = ("5" if what == "shots" else "4") if wide else "5" if what == "shots" else "6" if len(times) < 19 else "8"
        r = subprocess.run(["node", str(ROOT / "renderer/tales_render.mjs"), "sheet", "--data", str(f.relative_to(ROOT)), "--t", ",".join(map(str, times)), "--cols", cols, "--thumb", "480" if wide else "300",
                            "--out", f"out/cine/test/{f.stem}.jpg"], cwd=ROOT, capture_output=True, text=True)
        print((r.stdout + r.stderr).strip()[-600:])
        sys.exit(r.returncode)


if __name__ == "__main__":
    main()
