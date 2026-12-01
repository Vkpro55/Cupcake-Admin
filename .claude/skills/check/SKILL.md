---
name: check
description: Review all uncommitted code for problems TypeScript and ESLint miss, and show them as squiggles in VS Code (yellow for problems, blue for custom code that an installed or third-party library could replace). Use when the user says "check" or "check again".
---

The user writes the code and fixes it. You find what the compiler and linter cannot see and report it as squiggles. You never edit their code.

## Steps

1. **Collect the change set.** Run `git diff HEAD --name-only` (staged and unstaged edits) and `git ls-files --others --exclude-standard` (new files). Committed code is out of scope, even if not pushed yet. Read every changed or new file in full. Done when every file in both lists has been read.
2. **Collect the neighbours.** For each changed file, read the files it imports and grep `src` for files that import it. Done when every caller and every import of each changed file has been read once. For each library function the changed code calls, also read its card in `contracts/<package>.md` (scoped packages: `@scope__name.md`) if one exists.
3. **Get the red list.** Run `npx eslint src` and `npx tsc -b --noEmit`. Anything these report is already a red squiggle; leave it out of your findings.
4. **Review.** Apply every lens in the reference below to the change set, using the neighbours for context. Done when each lens has been applied to each changed file.
5. **Write the findings.** Overwrite `.review/findings.txt` and `.review/alternatives.md` in full (create `.review/` if missing). Empty files mean all clear. Every finding from an earlier check that still applies goes in again with its current line number.
6. **Reply in one line:** `N findings (M with alternatives) — see the squiggles.` or `All clear.` Explain a finding only when the user asks about it.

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
