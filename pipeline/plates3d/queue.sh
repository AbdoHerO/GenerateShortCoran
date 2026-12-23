#!/bin/bash
# One ordered queue of full layers, run in the background by the lead (no tokens while it works):
#   setsid nohup bash pipeline/plates3d/queue.sh > data/plates3d/_queue.log 2>&1 &
# data/plates3d/_queue.txt: one "<set> <shot>" a line, first = next; edit it at any time (add, remove, reorder).
# A finished shot (meta.json) is skipped; a failed one is tried twice, then listed as FAILED.
cd "$(dirname "$0")/../.."
Q=data/plates3d/_queue.txt; D=data/plates3d/_queue_done.txt; touch "$Q" "$D"
while true; do
  next=$(grep -v '^\s*\(#\|$\)' "$Q" | while read -r a b; do [ -f "data/plates3d/$a/$b/meta.json" ] || [ "$(grep -c "^FAIL $a $b\$" "$D")" -ge 2 ] || { echo "$a $b"; break; }; done)
  [ -z "$next" ] && { echo "$(date -u +%H:%M) queue empty"; [ "$1" = "--stay" ] || exit 0; sleep 30; continue; }
  set -- "$1" $next; t0=$(date +%s); echo "$(date -u +%H:%M) start $2 $3"
  bash pipeline/plates3d/heavy.sh data/plates3d/_bvenv/bin/python -I pipeline/plates3d/render3d.py plate "$2" "$3" 2>&1 | grep -E "Error|INCOMPLETE|waiting" 
  if [ -f "data/plates3d/$2/$3/meta.json" ]; then echo "OK $2 $3 $(( ($(date +%s) - t0) / 60 ))min" | tee -a "$D"; else echo "FAIL $2 $3" >> "$D"; echo "$(date -u +%H:%M) FAILED $2 $3"; fi
done
