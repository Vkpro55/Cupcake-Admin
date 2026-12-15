---
name: propose
description: Propose code changes as side-by-side diffs in VS Code; the user copies the blocks they want into the project with the diff's arrows.
disable-model-invocation: true
---

Every project file you change goes through a **proposal**: you write the new versions outside the project and open each one beside its project file. The user copies the blocks they want into the project file and can edit it before or after. You never write the project file and never ask which blocks to apply: the user's copies reach the project on their own, and the "suggest /check" line on their next prompt picks them up.

## Steps

1. **Write every proposal.** For each file you would change or create, write its full new content to `<scratchpad>/propose/<repo-relative path>` (`<scratchpad>` is this session's scratchpad directory). Finish all of them before step 2. A file to delete gets no proposal; note it for step 3. Done when every file of the change has its proposal.
2. **Open every diff at once.** For each proposal run
   `"$LOCALAPPDATA/Programs/Microsoft VS Code/bin/code" -r --diff <proposal> <project file>`
   (the `code` on PATH opens Cursor). The proposal goes on the left and the project file on the right: the arrow VS Code shows on each changed block copies it left → right only, so this order makes the arrow apply the block to the project file. For a new file, first create it empty with Bash (`: > <project file>`), so the right side is the real file; the Write tool would make the Stop hook run `/check` on an empty file. Done when one diff tab per proposal is open.
3. **End the turn with one line per file**: the repo-relative path, what changed, and how it depends on other files ("A calls the new `formatAge(user, locale)` in B: skipping B's blocks breaks A."). List files to delete, and new files created empty ("delete it if you take nothing"). Then one line on how: click a block's arrow to take it, Ctrl+S to save.

If the user then asks to change a proposal, rewrite it against the project file as it is now (they may have taken some blocks already) and reopen its diff.
