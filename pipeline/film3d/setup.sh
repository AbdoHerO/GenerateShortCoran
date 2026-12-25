#!/bin/bash
# What the story films need on a new machine, after pipeline/plates3d/setup.sh. Run once. The people library: see "People" in docs/story_films/MODELS.md.
set -e
cd "$(dirname "$0")/../.."
apt-get install -y -q libegl1 libegl-mesa0 >/dev/null
uv pip install -q --python data/plates3d/_bvenv/bin/python moderngl uharfbuzz oidn tbb zstandard
mkdir -p data/film3d/geo data/film3d/voice
M=data/film3d/kim_vocal_2.onnx                                    # separates the voice from the music (onnxruntime in the speech environment)
[ -s $M ] || curl -fsSL -o $M https://huggingface.co/Politrees/UVR_resources/resolve/main/models/MDXNet/Kim_Vocal_2.onnx
for f in ne_50m_land ne_50m_admin_0_boundary_lines_land ne_50m_admin_1_states_provinces_lines ne_50m_lakes ne_50m_rivers_lake_centerlines ne_10m_populated_places_simple; do   # maps, public domain
  [ -s data/film3d/geo/$f.json ] || curl -fsSL -o data/film3d/geo/$f.json https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/$f.geojson
done
data/plates3d/_bvenv/bin/python -X utf8 pipeline/film3d/props.py >/dev/null
echo "FILM3D SETUP OK"
