---
name: check
description: Review all unpushed code for problems TypeScript and ESLint miss, and show them as yellow squiggles in VS Code. Use when the user says "check" or "check again".
---

The user writes the code and fixes it. You find what the compiler and linter cannot see and report it as squiggles. You never edit their code.

## Steps

1. **Collect the change set.** Run `git diff origin/main` and `git ls-files --others --exclude-standard`. Read every changed or new file in full. Done when every file in both lists has been read.
2. **Collect the neighbours.** For each changed file, read the files it imports and grep `src` for files that import it. Done when every caller and every import of each changed file has been read once.
3. **Get the red list.** Run `npx eslint src` and `npx tsc -b --noEmit`. Anything these report is already a red squiggle; leave it out of your findings.
4. **Review.** Apply every lens in the reference below to the change set, using the neighbours for context. Done when each lens has been applied to each changed file.
5. **Write the findings.** Overwrite `.review/findings.txt` in full (create `.review/` if missing). An empty file means all clear. Every finding from an earlier check that still applies goes in again with its current line number.
6. **Reply in one line:** `N findings — see the squiggles.` or `All clear.` Explain a finding only when the user asks about it.

## Reference

### Lenses

- **Redundant:** conversions to a type the value already has, checks the type system already proves, wrappers that add nothing over what they wrap.
- **Dead:** conditions that are always true or always false, branches that can never run.
- **Side effects:** mutating an argument, work in a component body that runs on every render (remember `<StrictMode>` renders twice in dev).
- **Dishonest types:** `any`, or literal types that accept only one value by accident.
- **Project rules:** `docs/CODING_STANDARDS.md`, `docs/decisions.md`, and CLAUDE.md (naming, shared-folder placement, no real-looking personal data).

### Finding format

One per line, `path|line|snippet|message`, path relative to the repo root:

```
src/app/app.tsx|6|res.toString()|<what is wrong and why, ending in a hint or question>
```

The **snippet** is the anchor: exact text copied from a single line, and it must be the code that has to change for the finding to be fixed. The squiggle follows the snippet when code moves and disappears when the snippet is gone, so the snippet is how the user's fix clears the squiggle. Pick one distinctive enough to appear only near the problem. `line` is where it sits now; it breaks ties between repeats. Keep `|` out of the snippet.

The hint points toward the fix without writing it: the user solves it. When the same pattern keeps showing up and an ESLint rule exists for it, add a finding that names the rule.

`.vscode/review-watch.mjs`, run by the `review: watch findings` task, turns these lines into squiggles.
