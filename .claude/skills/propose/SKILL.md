---
name: propose
description: Propose code changes as side-by-side diffs in VS Code; the user ticks which files to apply.
disable-model-invocation: true
---

Every project file you change goes through a **proposal**: you write the new versions outside the project, the user reads all of them together, and only the files they tick reach the project. One file's change often depends on another's, so the user decides with every change in view. The project stays untouched until step 5.

## Steps

1. **Write every proposal.** For each file you would change or create, write its full new content to `<scratchpad>/propose/<repo-relative path>` (`<scratchpad>` is this session's scratchpad directory). Finish all of them before step 2. A file to delete gets no proposal; note it for step 3. Done when every file of the change has its proposal.
2. **Open every diff at once.** For each proposal run
   `"$LOCALAPPDATA/Programs/Microsoft VS Code/bin/code" -r --diff <project file> <proposal>`
   (the `code` on PATH opens Cursor). For a new file, the left side is an empty file in the scratchpad. Done when one diff tab per proposal is open.
3. **Ask with the dependencies.** Call AskUserQuestion, `multiSelect: true`, one option per file (label: repo-relative path, description: what changed in it). Put the dependencies between files in the question text, since the user may see only the dialog: "A calls the new `formatAge(user, locale)` in B: rejecting B breaks A." Name deletions there too, as their own options. More than 4 files: split them over several questions. Tell the user to save any proposal they edit before answering.
4. **Read the answer.** Ticked files are accepted; a typed answer ("accept A and C") counts the same. Re-read each accepted proposal: the user may have edited it.
5. **Apply.** Write each accepted proposal's current content to its project file with the Write tool, so the `/check` hook sees the change; delete accepted deletions. Leave the rest untouched.
6. **Report** in one line per file: applied or rejected, and any dependency the user broke by rejecting (e.g. "applied A, rejected B: A's call to `formatAge` will not compile").
