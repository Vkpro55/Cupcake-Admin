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

## existsSync

version: 24.18.0

**Does:** from `node:fs`: whether something exists at a path.

**Input:** a path; relative paths resolve against the current directory.

**Output:** `true` or `false`; never throws, so a permission error also reads as `false`.

**Gotcha:** the answer can be stale by the next line (another process may create or delete the file), so don't rely on it alone where two writers race.

## readFileSync

version: 24.18.0

**Does:** from `node:fs`: reads a whole file into memory.

**Input:** a path and an encoding; with `'utf8'` you get a string, without one a `Buffer`.

**Output:** the file's content; throws `ENOENT` when the file is missing.

**Gotcha:** it blocks the thread until the read finishes, fine for small files, not for big ones in an extension that must stay responsive.

## writeFileSync

version: 24.18.0

**Does:** from `node:fs`: writes data to a file, creating it or replacing its content.

**Input:** a path and a string or `Buffer`; the folder must already exist.

**Output:** nothing; throws `ENOENT` when the folder is missing.

**Gotcha:** a reader can see the file half-written. Write to a temp file and `renameSync` it into place when another process reads it.

## renameSync

version: 24.18.0

**Does:** from `node:fs`: moves or renames a file in one step.

**Input:** the old path and the new path, on the same drive.

**Output:** nothing; replaces the target if it exists; throws on a missing source.

**Gotcha:** on Windows it can fail with `EPERM` or `EBUSY` while another program holds the target open.

## rmSync

version: 24.18.0

**Does:** from `node:fs`: deletes a file (or a folder, with `{ recursive: true }`).

**Input:** a path; `{ force: true }` ignores a missing path.

**Output:** nothing; throws `ENOENT` on a missing path unless `force` is set.

**Gotcha:** a folder without `recursive: true` throws, even when it's empty.

## statSync

version: 24.18.0

**Does:** from `node:fs`: facts about a file: size, times, file or folder.

**Input:** a path.

**Output:** a `Stats` object (`size` in bytes, `isFile()`, `ctimeMs`…); throws `ENOENT` on a missing path.

**Gotcha:** it follows symlinks; use `lstatSync` to look at the link itself.

## join

version: 24.18.0

**Does:** from `node:path`: glues path parts with the platform's separator and tidies the result (`a/../b` → `b`).

**Input:** any number of string parts.

**Output:** one normalised path; `'.'` when the result is empty.

**Gotcha:** unlike `resolve`, it never makes the path absolute: `join('src', 'a.ts')` stays relative.
