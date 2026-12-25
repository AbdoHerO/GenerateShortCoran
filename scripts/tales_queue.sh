#!/usr/bin/env bash
# Background build queue of the true stories: builds both films of every story whose storyboard passes the gate and whose accurate
# words exist, and builds again when a storyboard changed. Uses no tokens. Several lanes share the work through lock files.
#   LANE=0 bash scripts/tales_queue.sh        (start 2 or 3 lanes; log: out/tales/queue.log; it stops after MAX_IDLE idle minutes)
# ONLY=reel|wide builds one format; PREFIX=m one project; FRESH_MIN=10 leaves a storyboard its writer may still be polishing;
# STOP_AT=<epoch> starts nothing new after it.
cd "$(dirname "$0")/.."
export CHROME_PATH="${CHROME_PATH:-/opt/pw-browsers/chromium}"
PY=".venv/bin/python -I -X utf8"; LOG=out/tales/queue.log; LOCKS=out/tales/.locks; mkdir -p $LOCKS
say() { echo "$(date -u +%H:%M:%S) [${LANE:-0}] $*" >> $LOG; }
idle=0
while true; do
  did=0
  for fmt in ${ONLY:-reel wide}; do for sb in $(ls -t -r podcast/stories_*/storyboard/${PREFIX:-}*.json 2>/dev/null); do
    c=$(basename "$sb" .json); id=$c$([ $fmt = wide ] && echo w || echo r); proj=$(basename "$(dirname "$(dirname "$sb")")"); rel=out/tales/$id/release.json
    [ -f "$rel" ] && grep -q "$(sha256sum "$sb" | cut -d' ' -f1)" "$rel" && [ ! -f out/tales/$id/REDO ] && continue
    [ -f data/podcast/$proj/clips/$c.words.json ] || continue
    [ -f out/tales/$id/HOLD ] && continue
    [ -n "$(find "$sb" -mmin -${FRESH_MIN:-0})" ] && continue
    [ -n "${STOP_AT:-}" ] && [ "$(date +%s)" -ge "$STOP_AT" ] && { say "time stop"; exit 0; }
    lock=$LOCKS/$id; [ -f $lock ] && ! kill -0 "$(cat $lock)" 2>/dev/null && rm -f $lock
    (set -C; echo $$ > $lock) 2>/dev/null || continue; rm -f out/tales/$id/REDO
    if $PY pipeline/tales_verify.py "$c" > $LOCKS/$c.gate 2>&1; then
      say "build $id"; s0=$(date +%s)
      if $PY pipeline/tales_build.py "$c" --only $fmt > out/tales/$id.log 2>&1; then say "OK $id ($(( ($(date +%s) - s0) / 60 )) min)"; did=1; else say "FAIL $id: $(tail -n 1 out/tales/$id.log | cut -c1-300)"; sleep 5; fi
    fi
    rm -f $lock
    [ $did = 1 ] && break 2                                      # look at the list again: a newer story may be ready
  done; done
  if [ $did = 0 ]; then                                          # nothing left to start: help with the films the other lanes are drawing
    for lock in $LOCKS/*[wr]; do id=$(basename "$lock"); rd=out/tales/$id/render_data.json
      [ -f "$rd" ] && kill -0 "$(cat "$lock" 2>/dev/null)" 2>/dev/null || continue
      crf=$([ "${id: -1}" = w ] && echo 19 || echo 20); out=$(node renderer/tales_render.mjs help --crf $crf --data "$rd" 2>&1 | tail -n 1)
      case "$out" in "helped: 0 frames") ;; helped:*) say "$id $out"; did=1; break;; *) say "help of $id stopped: ${out:0:200}";; esac
    done
  fi
  if [ $did = 0 ]; then idle=$((idle+1)); [ $idle -ge ${MAX_IDLE:-110} ] && { say "idle stop"; exit 0; }; sleep 60; else idle=0; fi
done
