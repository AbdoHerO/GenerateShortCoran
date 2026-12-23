#!/bin/bash
# Blender as a Python package + the standard CC0 assets, for the 3D sets. Run once in a new container (needs `uv`).
set -e
cd "$(dirname "$0")/../.."
mkdir -p data/plates3d
[ -x data/plates3d/_bvenv/bin/python ] || uv venv -q --python 3.11 data/plates3d/_bvenv
uv pip install -q --python data/plates3d/_bvenv/bin/python bpy==5.0.1 numpy pillow scipy OpenEXR
python3 -I pipeline/plates3d/fetch_assets.py
[ -f data/plates3d/drop_prophet.png ] || data/plates3d/_bvenv/bin/python -I pipeline/plates3d/drop.py data/plates3d
echo "SETUP3D OK: data/plates3d/_bvenv/bin/python"
