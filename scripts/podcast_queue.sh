#!/usr/bin/env bash
# Background build queue for the podcast reels: builds every clip whose storyboard passes the gate and whose pass-2
# words exist, and rebuilds a clip when its storyboard changed. Uses no tokens. Stops when every clip is built
# (or after MAX_IDLE empty rounds). Log: out/podcast/queue.log
#   nohup bash scripts/podcast_queue.sh > /dev/null 2>&1 &
# PREFIX=f builds only clips whose id starts with f (one project). Two lanes in parallel (about 1.6x faster on 4 cores): SHARD=0 NSHARD=2 ... and SHARD=1 NSHARD=2 ...
cd "$(dirname "$0")/.."
export CHROME_PATH="${CHROME_PATH:-/opt/pw-browsers/chromium}"
PY=".venv/bin/python -I -X utf8"
LOG=out/podcast/queue.log; mkdir -p out/podcast
idle=0; MAX_IDLE=${MAX_IDLE:-120}
while true; do
  did=0; total=0; built=0
  declare -A ENG; for st in old cinematic_25d shadow_play diorama_3d; do ENG[$st]=$($PY pipeline/podcast_build.py --engine-sha $st); done
  for sb in podcast/*/storyboard/${PREFIX:-}*.json; do
    [ -e "$sb" ] || continue
    c=$(basename "$sb" .json)
    n=$((10#${c:1})); [ $(( n % ${NSHARD:-1} )) -eq ${SHARD:-0} ] || continue
    rel=out/podcast/$c/release.json
    # "final": true in source.json = finished and published: a newer engine is no reason to draw its reels again (REDO=1 does)
    [ -z "${REDO:-}" ] && grep -q '"final": true' "$(dirname "$(dirname "$sb")")/source.json" && continue
    sha=$(sha256sum "$sb" | cut -d' ' -f1)
    st=$(grep -oE '"style": *"[a-z0-9_]+"' "$sb" | head -1 | sed -E 's/.*"([a-z0-9_]+)"$/\1/'); eng=${ENG[$st]:-${ENG[old]}}
    if [ -f "$rel" ] && grep -q "$sha" "$rel" && grep -q "$eng" "$rel" && grep -q '"words_rule": 2' "$rel"; then
      grep -q '"brand"' "$rel" && continue
      $PY pipeline/podcast_brand.py "$c" >> $LOG 2>&1 && echo "$(date -u +%H:%M:%S) OK $c (brand step finished)" >> $LOG; did=1; continue   # the lane was stopped during the brand step
    fi
    proj=$(basename "$(dirname "$(dirname "$sb")")")
    [ -f data/podcast/$proj/clips/$c.words.json ] || continue
    [ -f out/podcast/$c/HOLD ] && continue
    [ -n "$(find "$sb" -mmin -${FRESH_MIN:-0})" ] && continue      # FRESH_MIN=12: leave a storyboard its writer may still be polishing
    [ -n "${STOP_AT:-}" ] && [ "$(date +%s)" -ge "$STOP_AT" ] && { echo "$(date -u +%H:%M:%S) time stop" >> $LOG; exit 0; }   # STOP_AT=<epoch>: start no new reel after it, so that none is killed half drawn
    if $PY pipeline/podcast_verify.py "$c" > /tmp/qv_$c.txt 2>&1; then
      echo "$(date -u +%H:%M:%S) build $c" >> $LOG
      if $PY pipeline/podcast_build.py "$c" >> $LOG 2>&1; then echo "$(date -u +%H:%M:%S) OK $c" >> $LOG; else echo "$(date -u +%H:%M:%S) FAIL $c" >> $LOG; fi
      did=1
    fi
  done
  n_sb=$(ls podcast/*/storyboard/${PREFIX:-}*.json 2>/dev/null | wc -l)
  n_ok=0; for sb in podcast/*/storyboard/${PREFIX:-}*.json; do c=$(basename "$sb" .json); [ -f out/podcast/$c/release.json ] && grep -q "$(sha256sum "$sb" | cut -d' ' -f1)" out/podcast/$c/release.json && grep -q '"words_rule": 2' out/podcast/$c/release.json && n_ok=$((n_ok+1)); done
  if [ "$n_ok" -ge "$n_sb" ] && [ "$n_sb" -gt 0 ]; then echo "$(date -u +%H:%M:%S) ALL BUILT" >> $LOG; exit 0; fi
  if [ $did = 0 ]; then idle=$((idle+1)); [ $idle -ge $MAX_IDLE ] && { echo "$(date -u +%H:%M:%S) idle stop" >> $LOG; exit 0; }; sleep 60; else idle=0; fi
done
