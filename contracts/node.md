# node

## test

version: 24.18.0

**Does:** `test(name, fn)` from `node:test` registers one test; `node --test <glob>` finds the files and runs them. Built into Node, no package.

**Input:** a name and a function; the test fails if the function throws or its promise rejects.

**Output:** a pass/fail line per test, and a non-zero exit code if any failed.

**Gotcha:** Node runs `.ts` files by stripping types only, so imports between them need the `.ts` extension (`./page-items.ts`), and TS-only syntax that emits JS (enum, namespace) won't run.

## deepStrictEqual

version: 24.18.0

**Does:** from `node:assert/strict`: throws an `AssertionError` unless the two values are deeply equal, using `Object.is` for primitives and checking prototypes.

**Input:** `actual`, `expected`, optional message.

**Output:** nothing when equal; throws otherwise, with a diff in the message.

**Gotcha:** `1` and `'1'` are different here (the loose `assert.deepEqual` would pass them).

## relative

version: 24.18.0

**Does:** from `node:path`: the path that leads from `from` to `to`, e.g. `relative('d:\\app', 'd:\\app\\src\\a.ts')` → `src\\a.ts`.

**Input:** two paths; both are resolved against the current directory first.

**Output:** a relative path; `''` when both are the same; a path starting with `..` when `to` is outside `from`.

**Gotcha:** on Windows, a `to` on another drive can't be reached relatively, so it comes back absolute (`C:\\...`). Drive letter and case are compared case-insensitively there.

## isAbsolute

version: 24.18.0

**Does:** from `node:path`: whether a path is absolute (`C:\\x`, `\\x`, `/x` on Windows; `/x` on POSIX).

**Input:** a path string.

**Output:** `true` or `false`; `''` gives `false`.

**Gotcha:** on Windows, `C:x` (drive without a slash) is relative, so it gives `false`.
