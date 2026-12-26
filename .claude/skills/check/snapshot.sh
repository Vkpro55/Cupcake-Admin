#!/usr/bin/env bash
# Folder snapshot for /check, and a second, separate one for /test.
#   .review/snapshot/        plain copies of the code files as at the last check: the content, for the diff
#   .review/snapshot.ctimes  one "<ctime> <path>" line per file: the ORIGINAL's ctime when it was copied
#
#   snapshot.sh changes  → print what changed since the last check
#   snapshot.sh save     → update the snapshot (run only after findings are written)
#   snapshot.sh status   → for the UserPromptSubmit hook: names the code files changed since the last
#                          check, and suggests `pnpm audit` when package.json or the lockfile changed
#   changes and save take an optional name: `snapshot.sh changes test` uses .review/snapshot-test,
#   so a /check run never marks code as tested.
#
# Why ctime, not modified time: the OS sets ctime on every write and tools cannot set it back,
# so an edit whose tool restores the old modified time is still caught.
# A copy gets its own fresh ctime, so the original's ctime is kept in the list, never read from the copy.
# Assumes nothing edits files while /check runs.
set -euo pipefail

SNAP=.review/snapshot${2:+-$2}
LIST=$SNAP.ctimes
CODE=('*.ts' '*.tsx' '*.js' '*.jsx' '*.mjs' '*.cjs')
# Tracked only so `status` can suggest an audit when dependencies change; not reviewed as code.
DEPS=('package.json' 'pnpm-lock.yaml')

# core.safecrlf=false silences "LF will be replaced by CRLF" warnings: they carry no information
# and would be sent to Claude as tokens. Real errors still print.
gdiff() {
  git -c core.safecrlf=false diff "$@"
}

# Code and deps files that exist now: tracked + untracked, .gitignore respected.
tracked_files() {
  git -c core.quotePath=false ls-files -co --exclude-standard -- "${CODE[@]}" "${DEPS[@]}" | while IFS= read -r f; do
    [ -f "$f" ] && printf '%s\n' "$f"
  done
}

# "<ctime> <path>" for every tracked file. One stat call for all files: reads labels, not contents.
current_ctimes() {
  tracked_files | tr '\n' '\0' | xargs -0 -r stat -c '%.9Z %n'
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
    # ~5k lines (~45k tokens): the name is enough, package.json's diff shows which package changed.
    if [ "$f" = pnpm-lock.yaml ] && [ "$status" != DELETED ]; then
      if [ "$status" = NEW ] || ! gdiff --no-index --quiet --ignore-cr-at-eol "$SNAP/$f" "$f"; then
        echo "changed: $f (diff skipped: too large)"
      fi
      continue
    fi
    case $status in
      NEW) gdiff --no-index --no-color /dev/null "$f" || true ;;
      MAYBE) gdiff --no-index -W --no-color --ignore-cr-at-eol "$SNAP/$f" "$f" || true ;;
      DELETED) echo "deleted: $f" ;;
    esac
  done
}

# Shows one line to the user. Hook output as systemMessage JSON appears to the user; plain stdout
# would reach only Claude, which may not relay it.
tell_user() {
  local text=${1//\\/\\\\}
  text=${text//\"/\\\"}
  printf '{"systemMessage": "%s"}\n' "$text"
}

# For the UserPromptSubmit hook: it runs on every prompt, so it prints nothing when nothing changed.
# A MAYBE file only counts if its content really differs.
status() {
  if [ ! -f "$LIST" ]; then
    tell_user "/check has not run in this project yet (no snapshot). Run /check to start one."
    return
  fi

  local names=() deps=''
  while IFS= read -r line; do
    status=${line%% *}
    f=${line#* }
    [ "$status" = MAYBE ] && [ ! -f "$SNAP/$f" ] && status=NEW
    # ctime moved but content is the same (e.g. `pnpm install` rewrote an unchanged lockfile): not a change.
    if [ "$status" = MAYBE ] && gdiff --no-index --quiet --ignore-cr-at-eol "$SNAP/$f" "$f"; then
      continue
    fi
    case $f in
      package.json | pnpm-lock.yaml)
        deps="${deps:+$deps, }$f"
        continue
        ;;
    esac
    case $status in
      NEW) names+=("$f (new)") ;;
      MAYBE) names+=("$f") ;;
      DELETED) names+=("$f (deleted)") ;;
    esac
  done < <(classify)

  local msg=''
  if [ "${#names[@]}" -gt 0 ]; then
    # Five names are enough to recognise your own change; the rest become a count.
    local shown
    shown=$(printf '%s, ' "${names[@]:0:5}")
    msg="Changed since the last /check: ${shown%, }"
    if [ "${#names[@]}" -gt 5 ]; then
      msg+=" and $((${#names[@]} - 5)) more"
    fi
    msg+=". Run /check?"
  fi
  if [ -n "$deps" ]; then
    msg+="${msg:+ }Dependencies changed ($deps): run pnpm audit --audit-level=high."
  fi
  if [ -n "$msg" ]; then
    tell_user "$msg"
  fi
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
    echo "usage: snapshot.sh changes|save [name] | status" >&2
    exit 2
    ;;
esac
