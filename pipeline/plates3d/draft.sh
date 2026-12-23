#!/bin/bash
# A draft beside the render queue (Blender look, stills, checks):  bash pipeline/plates3d/draft.sh <command ...>
# One draft at a time on this machine, only when 4.5 GB are free (MEM_GB=n for another limit); if memory still runs out, the kernel stops the draft and never
# the film that is being exported (23 Dec 20:16: a draft took 5.9 GB and the export of a film was killed).
# While the queue renders (heavy.sh holds its lock) a draft gets one of the four cores: with more, the film beside it took twice as long.
exec 9>/tmp/draft3d.lock; flock 9; need=${MEM_GB:-4.5}; said=; here=$(dirname "$0")
until python3 "$here/freemem.py" | awk -v n="$need" '{exit !($1 >= n)}'; do [ -z "$said" ] && { echo "draft waits for $need GB of free memory" >&2; said=1; }; sleep 5; done
export DRAFT3D=1; { echo 900 > /proc/$$/oom_score_adj; } 2>/dev/null || choom -n 900 -p $$ >/dev/null || exit 9
flock -n /tmp/render3d.lock true || taskset -cp $(($(nproc) - 1)) $$ >/dev/null
"$@"
