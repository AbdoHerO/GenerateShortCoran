#!/bin/bash
# lk.sh <set> <view> [...] [--clay]   quick looks of a place (640x360) -> data/film3d/look/look_<set>_<view>.jpg
cd "$(dirname "$0")/../.."; mkdir -p data/film3d/look; timeout 115 data/plates3d/_bvenv/bin/python -I -X utf8 pipeline/film3d/stage.py look "$1" data/film3d/look "${@:2}" 2>&1 | grep -E "^built|^[a-z_0-9]+ [0-9]+s|Error|error|line [0-9]|assert" | tail -12
