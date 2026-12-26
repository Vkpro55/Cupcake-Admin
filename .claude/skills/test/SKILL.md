---
name: test
description: Run every saved test, then write tests for the code changed since the last test run and for whatever uses that code. Use when the user says "test", "test again" or asks to test an area.
---

Saved tests are the memory: old cases are run, never generated again. New thinking goes only to changed code. The user decides the rules the code can't answer; you do the rest.

## Steps

1. **Run every saved test:** `pnpm test`. For each failure, find out whether the rule changed on purpose: if the change doesn't say so, ask. On purpose → update the test in step 5. Otherwise it is a bug: report it and leave the test red until the code is fixed.
2. **Find what changed:** `bash .claude/skills/check/snapshot.sh changes test`. The `test` argument gives this skill its own snapshot, so running /check never marks code as tested.
   - A diff → its files are the scope.
   - Output starting with `# first check` → there is no earlier test run. The scope is one untested area (see Gaps): the one the user named, else ask which.
   - No output → nothing changed. Unless the user named an area, skip to step 8.
3. **Follow the change up.** Grep `src` for what uses each changed export, and repeat up to the page. `getPageItems` changed → `Pagination` → the Users page. Done when every user of a changed export is in scope or named as unaffected with a reason.
4. **List the cases** for each rule in scope: normal, both sides of each limit, empty, invalid. Take the expected result from what was written down, not from what the code does: the contract comment (`Does / Input / Output / Gotcha`), the types, `coding.standards.md`, `knowledge.md`. When none of them answers, ask the user, all questions in one message, each with its options.
5. **Write the tests in a copy.** Copy `src/` and `package.json` to `<scratchpad>/test-copy/`, write the tests there and run `node --test "<scratchpad>/test-copy/src/**/*.Tests.ts"`. Then prove each new test can go red: break the rule in the copy, see that test fail, restore it. Done when every new test has been seen red and green, or red because of a bug you will report.
6. **Explore in the browser** when the change is visible on screen: open the page with `pnpm dev` and try what the tests can't see (layout, focus, Back button, odd click order). Log an error as `CLAUDE.md` (Runtime errors) says. With no browser tool in the session, report "not explored".
7. **Propose the test files** as `.claude/skills/propose/SKILL.md` says. When the user closes the last diff, run `pnpm test` again. Then run `bash .claude/skills/check/snapshot.sh save test`, but only if every changed area is tested or was reported as having nothing to test; an unsaved snapshot shows the same change again next time.
8. **Report**, in this order: bugs, saved tests (passed / failed), new tests, cases waiting for a level that isn't set up, gaps, what you didn't run.

## Levels

Test each rule once, at the first level that can catch it.

| Level     | Catches                                   | File                                     | Set up when                                   |
| --------- | ----------------------------------------- | ---------------------------------------- | --------------------------------------------- |
| Unit      | a wrong rule in a plain function or table | `X.Tests.ts` beside the code             | now (`node --test`; limits in CLAUDE.md)      |
| Component | a click or a prop that shows the wrong UI | `X.Tests.ts` of the component or page    | a DOM test runner is installed                |
| E2E       | a journey across pages that breaks        | `e2e/<journey>.spec.ts` at the repo root | Playwright is installed; 3 to 5 journeys only |

A case whose level isn't set up is reported as waiting. Adding the runner needs the user's OK.

## Gaps

An area is untested when its folder in `src/utils/` has no `X.Tests.ts`, or its `X.Tests.ts` is only `export {}`. Name the `utils/` gaps in the report, and count the component and page markers.

## Safety

- Tests run on fake data. A test that needs a real server uses staging, after reading `claude-instructions/testing/testing.credentials.md`; never production.
- A test that bans, suspends or deletes acts only on a test user made for it.
- Fixtures use invented people.
