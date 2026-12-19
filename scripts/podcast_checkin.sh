#!/usr/bin/env bash
# One check-in of the podcast reels production: publish current builds, then commit and push the ledger and progress.
# Needs CREATIVE_HUB_URL and CREATIVE_HUB_TOKEN in the environment of this command only.
cd "$(dirname "$0")/.."
.venv/bin/python -I -X utf8 pipeline/podcast_publish_current.py 2>&1 | grep -v -i "chub_"
grep -E '^[0-9:]+ (OK|FAIL)' out/podcast/queue.log | tail -2
pgrep -f podcast_queue.sh >/dev/null || echo "QUEUE NOT RUNNING"
git add publish/ledger_podcast_reels.json publish/plans_podcast_reels podcast/fanjan_277/PROGRESS.md 2>/dev/null
if ! git diff --cached --quiet; then
  git commit -q -m "Podcast reels: drafts published ($(grep -c '"creative"' publish/ledger_podcast_reels.json) total)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01R2ciRg8X4TiCC7QsHuZqX1"
  git push -q origin HEAD:claude/adoring-goodall-vog2t6 2>&1 | tail -1
  git fetch -q origin production && { git merge-base --is-ancestor origin/production HEAD || git merge --no-edit -q origin/production; } && git push -q origin HEAD:production && git push -q origin HEAD:claude/adoring-goodall-vog2t6
fi
date -u +%H:%M
