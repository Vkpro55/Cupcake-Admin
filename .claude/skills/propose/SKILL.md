---
name: propose
description: Propose code changes as side-by-side diffs in VS Code; the user accepts, rejects or updates each file.
disable-model-invocation: true
---

Every project file you change goes through a **proposal**: you write the new versions outside the project, the user reads all of them together, and only the files they accept reach the project. One file's change often depends on another's, so the user decides with every change in view. The project stays untouched until step 5.

Don't end the turn while any file is unanswered. When the turn ends, the Stop hook runs `/check` on what changed, so accepted files must already be applied by then. If the AskUserQuestion call is rejected, fix the call and ask again. Don't fall back to asking in text.

## Steps

1. **Write every proposal.** For each file you would change or create, write its full new content to `<scratchpad>/propose/<repo-relative path>` (`<scratchpad>` is this session's scratchpad directory). Finish all of them before step 2. A file to delete gets no proposal; note it for step 3. Done when every file of the change has its proposal.
2. **Open every diff at once.** For each proposal run
   `"$LOCALAPPDATA/Programs/Microsoft VS Code/bin/code" -r --diff <project file> <proposal>`
   (the `code` on PATH opens Cursor). For a new file, the left side is an empty file in the scratchpad. Done when one diff tab per proposal is open.
3. **Ask one question per file.** Call AskUserQuestion with a single-select question for each file, deletions included. Header: the file name, cut to 12 characters. Question: the repo-relative path, what changed, and how it depends on other files, since the user may see only the dialog ("A calls the new `formatAge(user, locale)` in B: rejecting B breaks A."). Options:
   - **Accept**: apply it as it is, including any edits the user saved.
   - **Reject**: leave the project file untouched.
   - **Update**: the user says what to change in the notes or the "Other" text.

   A call holds at most 4 questions; for more files, make more calls. Tell the user to save any proposal they edit before answering.

4. **Read the answers.** Accept: re-read the proposal, because the user may have edited it. Reject: drop it. Update: change the proposal as the user asked, reopen its diff, and ask again about that file only. Repeat until every file is accepted or rejected.
5. **Apply.** Write each accepted proposal's current content to its project file with the Write tool, so the `/check` hook sees the change; delete accepted deletions. Leave the rest untouched.
6. **Report** in one line per file: applied or rejected, and any dependency the user broke by rejecting (e.g. "applied A, rejected B: A's call to `formatAge` will not compile").
