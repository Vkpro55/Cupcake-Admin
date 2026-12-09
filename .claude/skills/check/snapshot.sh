#!/usr/bin/env bash
# Folder snapshot for /check.
#   .review/snapshot/        plain copies of the code files as at the last check: the content, for the diff
#   .review/snapshot.ctimes  one "<ctime> <path>" line per file: the ORIGINAL's ctime when it was copied
#
#   snapshot.sh changes  → print what changed since the last check
#   snapshot.sh save     → update the snapshot (run only after findings are written)
#   snapshot.sh status   → one line with how many code files changed, no diffs (UserPromptSubmit hook)
#
# Why ctime, not modified time: the OS sets ctime on every write and tools cannot set it back,
# so an edit whose tool restores the old modified time is still caught.
# A copy gets its own fresh ctime, so the original's ctime is kept in the list, never read from the copy.
# Assumes nothing edits files while /check runs.
set -euo pipefail

SNAP=.review/snapshot
LIST=.review/snapshot.ctimes
CODE=('*.ts' '*.tsx' '*.js' '*.jsx' '*.mjs' '*.cjs')

# core.safecrlf=false silences "LF will be replaced by CRLF" warnings: they carry no information
# and would be sent to Claude as tokens. Real errors still print.
gdiff() {
  git -c core.safecrlf=false diff "$@"
}

# Code files that exist now: tracked + untracked, .gitignore respected.
code_files() {
  git -c core.quotePath=false ls-files -co --exclude-standard -- "${CODE[@]}" | while IFS= read -r f; do
    [ -f "$f" ] && printf '%s\n' "$f"
  done
}

# "<ctime> <path>" for every code file. One stat call for all files: reads labels, not contents.
current_ctimes() {
  code_files | tr '\n' '\0' | xargs -0 -r stat -c '%.9Z %n'
}

# Compares current ctimes with the list. Prints "NEW|MAYBE|DELETED <path>"; equal ctime prints nothing.
classify() {
  awk '
    { t = $1; sub(/^[^ ]+ /, "") }
    FILENAME == ARGV[1] { recorded[$0] = t; next }
    { seen[$0] = 1
      if (!($0 in recorded)) print "NEW " $0
      else if (recorded[$0] != t) print "MAYBE " $0 }
    END { for (p in recorded) if (!(p in seen)) print "DELETED " p }
  ' "$LIST" <(current_ctimes)
}

changes() {
  if [ ! -f "$LIST" ]; then
    echo "# first check: no snapshot yet, diffing against the last commit"
    gdiff -W --no-color --ignore-cr-at-eol HEAD -- "${CODE[@]}"
    git -c core.quotePath=false ls-files -o --exclude-standard -- "${CODE[@]}" | while IFS= read -r f; do
      gdiff --no-index --no-color /dev/null "$f" || true
    done
    return
  fi

  # git diff --no-index exits 1 when files differ, hence `|| true`.
  # --ignore-cr-at-eol: a CRLF <-> LF switch alone is not a change worth reading.
  classify | while IFS= read -r line; do
    status=${line%% *}
    f=${line#* }
    [ "$status" = MAYBE ] && [ ! -f "$SNAP/$f" ] && status=NEW
    case $status in
      NEW) gdiff --no-index --no-color /dev/null "$f" || true ;;
      MAYBE) gdiff --no-index -W --no-color --ignore-cr-at-eol "$SNAP/$f" "$f" || true ;;
      DELETED) echo "deleted: $f" ;;
    esac
  done
}

# Counts only, for the UserPromptSubmit hook: whatever it prints is sent to Claude on every prompt,
# so it prints nothing when nothing changed. A MAYBE file only counts if its content really differs.
status() {
  if [ ! -f "$LIST" ]; then
    echo "/check has not run in this project yet (no snapshot). Suggest running /check."
    return
  fi

  local changed=0 new=0 deleted=0
  while IFS= read -r line; do
    status=${line%% *}
    f=${line#* }
    case $status in
      NEW) new=$((new + 1)) ;;
      DELETED) deleted=$((deleted + 1)) ;;
      MAYBE)
        if [ ! -f "$SNAP/$f" ]; then
          new=$((new + 1))
        elif ! gdiff --no-index --quiet --ignore-cr-at-eol "$SNAP/$f" "$f"; then
          changed=$((changed + 1))
        fi
        ;;
    esac
  done < <(classify)

  local total=$((changed + new + deleted))
  [ "$total" -eq 0 ] && return
  echo "/check: $total code file(s) changed since the last check ($changed changed, $new new, $deleted deleted), not reviewed yet. Suggest running /check."
}

save() {
  # No list yet: start clean, so copies left by an older snapshot format cannot linger.
  if [ ! -f "$LIST" ]; then
    rm -rf "$SNAP"
    mkdir -p "$(dirname "$LIST")"
    : > "$LIST"
  fi

  classify | while IFS= read -r line; do
    status=${line%% *}
    f=${line#* }
    case $status in
      NEW | MAYBE)
        mkdir -p "$(dirname "$SNAP/$f")"
        cp "$f" "$SNAP/$f"
        ;;
      DELETED) rm -f "$SNAP/$f" ;;
    esac
  done
  [ -d "$SNAP" ] && find "$SNAP" -mindepth 1 -type d -empty -delete

  # Copying only reads the originals, so their ctimes are unchanged: record them now.
  # Temp file + rename: a crash cannot leave a half-written list.
  current_ctimes > "$LIST.tmp"
  mv "$LIST.tmp" "$LIST"
}

case "${1:-}" in
  changes) changes ;;
  save) save ;;
  status) status ;;
  *)
    echo "usage: snapshot.sh changes|save|status" >&2
    exit 2
    ;;
esac
