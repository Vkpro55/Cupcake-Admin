#!/usr/bin/env bash
# Claude starts this in the background after opening a proposal's diffs (see SKILL.md next to it).
# It waits with no deadline until the review-done extension writes .review/proposal.done, which
# happens when you close the last proposal diff. Then it prints the changed code files and exits;
# Claude Code wakes Claude in the same chat with that output.
# Checking whether one file exists every 5 s costs no tokens and next to no CPU.
# Usage: bash .claude/skills/propose/wait-review.sh
set -euo pipefail

done_file=.review/proposal.done

until [ -f "$done_file" ]; do
  sleep 5
done

cat "$done_file"
rm -f "$done_file"
