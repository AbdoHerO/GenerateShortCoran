#!/bin/bash
# One heavy render at a time on this machine:  bash pipeline/plates3d/heavy.sh <command ...>
export RENDER_HEAVY=1
exec flock /tmp/render3d.lock "$@"
