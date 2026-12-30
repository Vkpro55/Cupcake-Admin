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
- Decisions and why: before proposing a change to architecture, data flow, routing or the design system, read all of `claude-instructions/knowledge/knowledge.md`. Before offering a new entry, check `knowledge.rejected.md` next to it.
- New knowledge: when a discussion settles a decision or a bug lesson, or finds a better answer than an entry gives, offer the entry in that same reply without being asked. First read `knowledge.md`, or search the headings of `knowledge.bugs.md` for a bug lesson: a better answer to the same question updates the old entry; only a new question gets a new one.
- Design system: before building or restyling a component, read the matching section of `claude-instructions/architecture/design-system/design.system.md`; a new component also goes through its §9 checklist and gets a §11 registry row.
- Bug lessons: before fixing a bug, search the headings of `claude-instructions/knowledge/knowledge.bugs.md` for a rule that already covers it.
- React Router: before using a router feature, check `references/react-router/react.router.v8.md` for what we use and what we skip.
- Boilerplate diagrams: `claude-instructions/architecture/boilerplate.reference.md` says what `images/` shows; open it only when explaining the boilerplate.
- Runtime errors: when running the app shows an error, first search `references/known-issues/runtime.issues.closed.md` for the same error fixed before, then log it in `runtime.issues.open.md` next to it; that file says how.
- Testing: before writing or changing a test, read `.claude/skills/test/SKILL.md`. Before a test logs in or calls a real server, read `claude-instructions/testing/testing.credentials.md`.
- Testing these instructions: after changing `CLAUDE.md` or a skill, name the cases in `claude-instructions/testing/architecture.test.cases.md` that the user should run.
- A problem you find outside the current task: name it and its file in your reply. Don't fix it in the same change.
- Changing project files: propose first; `.claude/skills/propose/SKILL.md` says how.
- Contract cards: when you implement code that calls a library function, check its card in `contracts/<package>.md`; `contracts/contracts.format.md` says how.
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
