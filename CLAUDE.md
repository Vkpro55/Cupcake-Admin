# cupcake-admin

Internal admin dashboard for the CupCake dating app. Admins search users and act on them (edit, ban, suspend, delete). The backend is `cupcakeserver`, a separate repo: it owns the API contract and enforces every permission.

## Commands

- `pnpm dev`: dev server
- `pnpm check`: typecheck + lint + format check + structure check. A step is done only when it passes.
- `pnpm check:structure`: folder, file-name and import-direction rules (`scripts/check-structure.mjs`)
- `pnpm test`: unit tests (`src/**/*.Tests.ts`)
- Pre-commit runs lint-staged (eslint + prettier on staged files) and `pnpm typecheck`, not the full `pnpm check`.

## Stack

React + TypeScript (strict) + Tailwind v4 + Vite + React Router v8 (data mode, SPA). pnpm. zod (planned, when the API lands).

## Structure

Folders, file names, the component folder, imports and where a component goes: @claude-instructions/architecture/architecture.structure.md

## Data and the API

- A page reads its data through its `X.Services.ts`. Nothing else imports `@/mocks`, and components never call fetch.
- When the API lands, responses are parsed with zod in the service. If a response doesn't match its schema, report the mismatch; never loosen the schema to make it pass. The backend contract decides, not the observed response.
- Never point the app at the production API.
- Destructive actions (ban, delete, refund, verify) get double-submit protection and no automatic retry.

## How we work

- Coding standards: @claude-instructions/coding-standards/coding.standards.md. On a code-style conflict, it wins over this file.
- Decisions and why: `claude-instructions/knowledge/knowledge.md`. Before proposing a change to architecture, data flow, routing or the design system, read its relevant section. Don't load the whole file for other tasks. Entries the user turned down are in `knowledge.rejected.md` next to it; check it before offering a new entry.
- Runtime errors: when running the app shows an error, add it to `references/known-issues/runtime.issues.open.md`. When it's fixed, move it to `runtime.issues.closed.md` with its root cause, and offer its lesson for `claude-instructions/knowledge/knowledge.bugs.md`.
- Code follow-ups: open items that are not runtime errors live in `references/known-issues/code.followups.md`, one line each with its file. Add one when you find a problem outside the current task; delete its line when it's fixed.
- Changing project files: propose first, following `.claude/skills/propose/SKILL.md`. The user writes most of the code and copies the blocks they want, so keep each step small.
- Contract cards: `contracts/<package>.md` holds one card (Does / Input / Output / Gotcha) per library function we use; `tools/contract-hover` shows them on hover. When you implement code, write the card for every library function that has none (read its code in node_modules; keep the `## name` + `version: x` format). End that reply with a `Used:` list of the functions you used and whether their card or JSDoc is new or existed.
- Never disable a lint rule or use `any` / `@ts-ignore` to make an error go away. Explain the error instead.

## Verify before you claim

- Don't say `pnpm check`, a test or the app ran unless it did. Name what you didn't verify.
- After changing an exported function, type, prop, route path or zod schema, grep its uses across the project and check each one in the same turn. TypeScript misses string paths, query keys and class names.
- When a bug gets past us, name the layer that should have caught it (type, lint, test, standard) and propose that guardrail.

## Gotchas

- Internal tool: no real user data in fixtures, screenshots or commits.
- `.env*` files with real values are never committed.
- Route guards are UX only. The backend enforces access.
- Case-only renames on Windows (`core.ignorecase=true`): `git mv select Select` records nothing. Go through a temp name (`select` → `Select.tmp` → `Select`) and check `git ls-files`.
- `pnpm test` runs `node --test` with type stripping, so a test and everything it imports use relative imports with the `.ts` extension and no `@/` alias (`import type` is erased, so it may use either). A `.Tests.ts` can't import a `.tsx`.
- Tailwind scans only `src/` (`source('.')` in `src/index.css`), so class names in docs don't reach the CSS.
