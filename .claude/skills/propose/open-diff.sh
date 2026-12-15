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

# The `code` on PATH opens Cursor, so call VS Code by its full path.
"$LOCALAPPDATA/Programs/Microsoft VS Code/bin/code" -r --diff "$proposal" "$target"
