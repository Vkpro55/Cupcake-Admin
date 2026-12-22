---
name: propose
description: Propose code changes as side-by-side diffs in VS Code; the user copies the blocks they want into the project with the diff's arrows.
disable-model-invocation: true
---

Every project file you change goes through a **proposal**: you write the new versions outside the project and open each one beside its project file. The user copies the blocks they want into the project file and can edit it before or after. You never write the project file and never ask which blocks to apply: the user's copies reach the project on their own. When the user closes the last diff, the review-done extension (`tools/review-done`) tells you which code files changed, and you offer /check.

Run no shell command in this skill except `open-diff.sh` and `wait-review.sh`: they are the only ones `.claude/settings.json` allows without a permission prompt, and the user doesn't want to approve one-liners.

## Steps

1. **Write every proposal** with the Write tool: for each file you would change or create, its full new content goes to `<scratchpad>/propose/<repo-relative path>` (`<scratchpad>` is this session's scratchpad directory). Finish all of them before step 2. A file to delete gets no proposal; note it for step 4. Done when every file of the change has its proposal.
2. **Open every diff at once.** For each proposal run
   `bash .claude/skills/propose/open-diff.sh <proposal> <repo-relative project file>`
   It puts the proposal on the left and the project file on the right, creates a new file empty first, and adds the project file to `.review/proposal.list`. Done when one diff tab per proposal is open.
3. **Start the wait**, unless one you started is still running in this session: run `bash .claude/skills/propose/wait-review.sh` in the background (`run_in_background`). It has no deadline; it ends when the user closes the last proposal diff.
4. **End the turn with one line per file**: the repo-relative path, what changed, and how it depends on other files ("A calls the new `formatAge(user, locale)` in B: skipping B's blocks breaks A."). List files to delete, and new files created empty ("delete it if you take nothing"). Then one line on how: click a block's arrow to take it, Ctrl+S to save, close the diff when done with it.
5. **When the wait ends**, you are woken with its output, one `changed: <path>` line per code file that differs from the /check snapshot:
   - one or more lines → reply `Review done. Changed: <paths>. Run /check?` and run it only on a yes;
   - no lines → reply `Review done. No code changed.`

If the user then asks to change a proposal, rewrite it against the project file as it is now (they may have taken some blocks already) and reopen its diff.
