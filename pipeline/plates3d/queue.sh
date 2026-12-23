#!/bin/bash
# One ordered queue of heavy renders, run in the background by the lead (no tokens while it works):
#   setsid nohup bash pipeline/plates3d/queue.sh --stay > data/plates3d/_queue.log 2>&1 &
# data/plates3d/_queue.txt, one job a line, first = next; edit it at any time (add, remove, reorder):
#   <set> <shot>              full layers of a shot (skipped when its meta.json exists)
#   video <story> <part>      story_movie.py render (motion check first); videoyt <story> <part>: prepare --yt, then render --yt
#   long <story> all / longyt <story> all: the uncut film of the whole story (after all its parts)
# Finished videos are listed in _queue_done.txt ("OK video musa_khidr 2 ..."): remove the line to render again.
# A failed job is tried twice, then left as FAILED.
cd "$(dirname "$0")/../.."
Q=data/plates3d/_queue.txt; D=data/plates3d/_queue_done.txt; touch "$Q" "$D"; MODE=$1
done_job() { case $1 in video|videoyt|long|longyt) grep -q "^OK $1 $2 $3 " "$D";; *) [ -f "data/plates3d/$1/$2/meta.json" ];; esac; }
failed() { [ "$(grep -c "^FAIL $*\$" "$D")" -ge 2 ]; }
run_job() {
  local H="bash pipeline/plates3d/heavy.sh" S=".venv/bin/python -I -X utf8 pipeline/story_movie.py"
  export CHROME_PATH=${CHROME_PATH:-/usr/bin/google-chrome}
  case $1 in
    video) $H $S render pipeline/story/$2.json $3 2>&1 | tail -3; return ${PIPESTATUS[0]};;
    long) $H $S long pipeline/story/$2.json 2>&1 | tail -3; return ${PIPESTATUS[0]};;
    longyt) $H $S long pipeline/story/$2.json --yt 2>&1 | tail -3; return ${PIPESTATUS[0]};;
    videoyt) { $S prepare pipeline/story/$2.json $3 --yt && $H $S render pipeline/story/$2.json $3 --yt; } 2>&1 | tail -3; return ${PIPESTATUS[0]};;
    *) $H data/plates3d/_bvenv/bin/python -I pipeline/plates3d/render3d.py plate "$1" "$2" 2>&1 | grep -E "Error|INCOMPLETE|waiting"; [ -f "data/plates3d/$1/$2/meta.json" ];;
  esac
}
while true; do
  next=""
  while read -r line; do j=($line); done_job ${j[@]} || failed ${j[@]} || { next="$line"; break; }; done < <(grep -v '^\s*\(#\|$\)' "$Q")
  [ -z "$next" ] && { [ "$MODE" = "--stay" ] || { echo "$(date -u +%H:%M) queue empty"; exit 0; }; sleep 20; continue; }
  t0=$(date +%s); echo "$(date -u +%H:%M) start $next"
  if run_job $next; then echo "OK $next $(( ($(date +%s) - t0) / 60 ))min" | tee -a "$D"; else echo "FAIL $next" >> "$D"; echo "$(date -u +%H:%M) FAILED $next"; fi
done
