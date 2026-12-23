"""Demo data for the four cinematic style samples (renderer/cine_<style>.html): no voice and no transcript, so any
session can render the pictures. Guide: docs/CINEMATIC_STORY_SKILLS.md.

  python pipeline/cine_demo.py            -> data/cine_demo/{render_data.json, audio.wav (silence)}
  then, for style = cinematic_25d | shadow_play | diorama_3d | ink_watercolor:
  node renderer/render.mjs sheet --page cine_<style>.html --data data/cine_demo/render_data.json --t 0.5,4.6,5.8,13.8,16,21 --cols 6 --out out/cine/demo/<style>.png
  node renderer/render.mjs video --page cine_<style>.html --data data/cine_demo/render_data.json --out out/cine/demo/<style>.mp4 --crf 20 --preset veryfast

The pictures are staged on fixed times (22.62 s). With the real excerpt the captions appear over them; here `words` is
empty on purpose: the guest's words and voice are never committed.
"""
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "data" / "cine_demo"
DUR = 22.62

OUT.mkdir(parents=True, exist_ok=True)
data = {"kind": "cine", "id": "demo", "fps": 30, "W": 1080, "H": 1920, "cover": 1.0, "duration": DUR, "speech_end": 21.82,
        "title": "مطرقة الحداد", "series": "تذوق العبادات", "credit": "د. أحمد العربي · فاهم بودكاست",
        "handle": "@without_riya2", "words": [], "audio": {"file": "audio.wav"}}
(OUT / "render_data.json").write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo", "-t", str(DUR), str(OUT / "audio.wav")],
               check=True)
print(f"demo data: {OUT.relative_to(ROOT)}")
