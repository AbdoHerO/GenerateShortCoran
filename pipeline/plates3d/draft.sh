#!/bin/bash
# A draft beside the render queue (Blender look, stills, checks):  bash pipeline/plates3d/draft.sh <command ...>
# One draft at a time on this machine, only when 7 GB are free (MEM_GB=n for another limit); if memory still runs out, the kernel stops the draft and never the
# film that is being exported (23 Dec 20:16: a draft took 5.9 GB and the export of a film was killed).
exec 9>/tmp/draft3d.lock; flock 9; need=${MEM_GB:-7}; said=
until [ "$(awk '/MemAvailable/{print int($2/1048576)}' /proc/meminfo)" -ge "$need" ]; do [ -z "$said" ] && { echo "draft waits for $need GB of free memory" >&2; said=1; }; sleep 5; done
echo 900 > /proc/self/oom_score_adj; "$@"
