---
name: check
description: Review uncommitted code changed since the last check for problems TypeScript and ESLint miss, and show them as squiggles in VS Code (yellow for problems, blue for custom code that an installed or third-party library could replace). Use when the user says "check" or "check again".
---

The user writes the code and fixes it. You find what the compiler and linter cannot see and report it as squiggles. You never edit their code.

Each check reviews only code changed since the previous check, to save tokens. Findings on code that did not change are carried forward without re-reading it.

## Steps

1. **Snapshot.** From the repo root, in Bash:
   ```sh
   mkdir -p .review
   NEW=$(GIT_INDEX_FILE=.review/snapshot.index git add -A && GIT_INDEX_FILE=.review/snapshot.index git write-tree)
   BASE=$(cat .review/last-snapshot 2>/dev/null)
   git cat-file -e "$BASE" 2>/dev/null || BASE=$(git rev-parse 'HEAD^{tree}')
   echo "BASE=$BASE NEW=$NEW"
   ```
   Shell variables do not survive between commands: paste the two printed SHAs where later steps say `$BASE` and `$NEW`. The separate index keeps the user's staging area untouched; `-A` includes untracked files and respects `.gitignore`. `BASE` falls back to the last commit on the first check, or when git has pruned the old snapshot.
2. **Read the diff.** Run `git diff -W --no-color $BASE $NEW`. This output is the change set: read it, not whole files (`-W` shows each changed function in full). Read more of a file only when a hunk cannot be judged without it. Run `git diff --name-only HEAD $NEW` for the in-scope files: committed code is out of scope.
3. **Collect the neighbours, only when needed.** When a hunk changes an exported name's parameters, return value or what it throws, grep `src` for its importers and read only the lines that use it. For each library function the diff calls, read its card in `contracts/<package>.md` (scoped packages: `@scope__name.md`) if one exists.
4. **Get the red list.** Run `npx eslint src` and `npx tsc -b --noEmit`. Anything these report is already a red squiggle; leave it out of your findings.
5. **Review.** Apply every lens in the reference below to each hunk, using the neighbours for context.
6. **Carry forward old findings.** For each row in the old `.review/findings.txt`:
   - file no longer in scope, or `grep -nF` no longer finds the snippet in it → drop it (committed, fixed or deleted);
   - snippet sits inside a hunk of this diff → judge it again with the new code: keep or drop;
   - otherwise → keep it unchanged, with the line number from `grep`.

   Keep the `.review/alternatives.md` section of every kept `A` finding. New `A` IDs continue after the highest old one.

7. **Write the findings.** Write the kept and new findings to `.review/findings.txt` and `.review/alternatives.md`. Empty files mean all clear. Only after both are written, run `echo $NEW > .review/last-snapshot`: if the check stops early, the next check still diffs from the old snapshot, and edits made during the check fall into the next diff because `NEW` was taken before them.
8. **Reply in one line:** `N findings (M with alternatives) — see the squiggles.` or `All clear.` Explain a finding only when the user asks about it.

## Reference

### Lenses

- **Redundant:** conversions to a type the value already has, checks the type system already proves, wrappers that add nothing over what they wrap.
- **Dead:** conditions that are always true or always false, branches that can never run.
- **Side effects:** mutating an argument, work in a component body that runs on every render (remember `<StrictMode>` renders twice in dev).
- **Dishonest types:** `any`, or literal types that accept only one value by accident.
- **Contract:** a call that breaks its card's Input or Gotcha (e.g. the card says it throws and nothing catches it). Quote the card in the message so the squiggle and the hover say the same thing.
- **Project rules:** `docs/CODING_STANDARDS.md`, `docs/decisions.md`, and CLAUDE.md (naming, shared-folder placement, no real-looking personal data).
- **Reinvented:** a non-trivial function or block (parsing, validation, dates/time, money, security, anything with real edge cases; skip one-liners) whose job is already done by code elsewhere in the repo, an installed dependency, the platform, or a well-known library. Write its job in plain words ("validate email"), then search by behaviour, not just by name: similar regexes, same inputs and outputs, `package.json` deps. Report it as an alternative finding (format below), even when the code is correct.

### Alternative findings

Give each one an ID (`A1`, `A2`, …). The squiggle row starts its message with the ID, which makes the watcher show it as a blue `info` squiggle instead of a yellow warning:

```
src/app/app.tsx|13|function isValidPhone|[A1] Hand-rolled phone check; a library covers country rules. Tables in .review/alternatives.md#a1
```

The full comparison goes in `.review/alternatives.md`, one section per ID, two tables each:

```md
## A1 — src/app/app.tsx:13 `isValidPhone`

Job: decide if a string is a real phone number.

### Custom vs installed

|                                     | Custom (`isValidPhone`) | <installed dep or platform feature> |
| ----------------------------------- | ----------------------- | ----------------------------------- |
| Edge cases                          |                         |                                     |
| Cost (size / new dep / maintenance) |                         |                                     |
| Fits project rules                  |                         |                                     |
| Learning value                      |                         |                                     |
| **Pick when**                       |                         |                                     |

### Custom vs third-party

<same rows; 1-2 well-known libraries as columns>

**Recommendation:** <one line>. The user decides.
```

- No installed dep or platform feature does the job: replace the first table with one line saying so.
- Verify before claiming: confirm an installed dep's function exists in its `.d.ts` under `node_modules`. For third-party libraries, name only real public APIs and say what is unverified.
- Never add a dependency; suggesting one is the whole job.

### Finding format

One per line, `path|line|snippet|message`, path relative to the repo root:

```
src/app/app.tsx|6|res.toString()|<what is wrong and why, ending in a hint or question>
```

The **snippet** is the anchor: exact text copied from a single line, and it must be the code that has to change for the finding to be fixed. The squiggle follows the snippet when code moves and disappears when the snippet is gone, so the snippet is how the user's fix clears the squiggle. Pick one distinctive enough to appear only near the problem. `line` is where it sits now; it breaks ties between repeats. Keep `|` out of the snippet.

The hint points toward the fix without writing it: the user solves it. When the same pattern keeps showing up and an ESLint rule exists for it, add a finding that names the rule.

`.vscode/review-watch.mjs`, run by the `review: watch findings` task, turns these lines into squiggles.
