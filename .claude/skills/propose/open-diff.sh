#!/usr/bin/env bash
# Opens one propose diff in VS Code: Claude's proposal on the left, the project file on the right.
# VS Code's arrow on each changed block copies it left → right only, so this order applies it to the project.
# Usage: bash .claude/skills/propose/open-diff.sh <proposal> <project file>
set -euo pipefail

proposal=${1:?usage: open-diff.sh <proposal> <project file>}
target=${2:?usage: open-diff.sh <proposal> <project file>}

# A new file: create it empty, so the right side is the real project file the arrows write into.
if [ ! -e "$target" ]; then
  mkdir -p "$(dirname "$target")"
  : > "$target"
fi

# The review-done extension (tools/review-done) turns this list into .review/proposal.done once
# every proposal diff is closed; wait-review.sh waits for that file. A new diff clears an old one.
mkdir -p .review
rm -f .review/proposal.done
grep -qxF -- "$target" .review/proposal.list 2>/dev/null || printf '%s\n' "$target" >>.review/proposal.list

# The `code` on PATH opens Cursor, so call VS Code by its full path.
"$LOCALAPPDATA/Programs/Microsoft VS Code/bin/code" -r --diff "$proposal" "$target"
