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

The layout copies the boilerplate (`system-design-journey/season-1/7.Frontend/1.The-Boilerplate`). On structure the boilerplate decides. Cupcake differs on purpose in four places:

- Styles are Tailwind class strings in `X.Styles.ts`, not `X.Styles.module.css`. The tokens stay in CSS `@theme`.
- No Redux: a page has no `X.Slice.ts` or `X.Saga.ts`. Filters and the page number live in the URL (knowledge.md).
- Where a boilerplate component convention breaks a Cupcake rule, Cupcake's rule stands: no `className` prop on molecules, required props in `components/`, `<NavLink>` instead of `<a href onClick>`, `satisfies Record<…>` in Styles.
- The structure script is adapted: see the header of `scripts/check-structure.mjs`.

```
src/
  main.tsx               renders <App />
  App.tsx                renders <AppRouter />
  index.css              Tailwind, the font, styles/globals.css
  styles/                globals.css; tokens/ (colors, theme, typography, spacing, radius, shadow, breakpoints, zIndex)
  components/
    atoms/               one visual unit (Button, Badge)
    molecules/           a few atoms as one unit (SearchBox, Pagination)
    organisms/           a section used by 2+ pages (UsersTable, Sidebar)
    templates/           layout with slots, no content (AdminLayout, Panel)
    pages/admin/<Name>/  one per route: X.Layout.tsx, X.Services.ts, Parts/
  routes/                AppRouter, RootLayout, routes.config.ts (the paths)
  hooks/                 useX/useX.ts: state and URL state, even when one page uses it
  utils/                 pure functions and their constants (UserFilters, Format)
  types/                 shared shapes and unions (User, Plan, UserFilters)
  config/ mocks/ assets/
```

`services/`, `context/`, `store/` and `test/` are created on first use.

- `services/http` (when it exists) is the only place that calls fetch. `utils/` holds pure functions.
- A piece starts in its page's `Parts/`. When a second page needs it, it moves to `organisms/` in the same change.
- Boundaries are enforced by eslint-plugin-boundaries and `pnpm check:structure`. Fix the design; never disable the rule.
- Names: layer and page-area folders are lowercase (`atoms/`, `pages/admin/`); component and util folders are PascalCase (`UserRow/`, `utils/ClassNames/`). Files are `Name.Role.ext`: `.Component.tsx`, `.Layout.tsx`, `.Styles.ts`, `.Types.ts`, `.Tests.ts`, `.Services.ts`, `.Utils.ts`, `.Config.ts`. Hooks are `useX/useX.ts`. Mocks, config and types are lowercase dotted (`users.mock.ts`). Other folders are lowercase kebab-case (`known-issues/`). Markdown docs use lowercase words joined by dots, topic first (`knowledge.bugs.md`). `CLAUDE.md` and `SKILL.md` keep their case because Claude Code looks for those exact names.

### Component folder

Every component and part is a folder:

```
<Name>/
  <Name>.Component.tsx   header block, then the JSX and its logic; className={styles.x} only
  <Name>.Styles.ts       // Tokens only. No hex, no arbitrary values. then export const styles = tw({ root: '...' })
  <Name>.Types.ts        every props type, sub-components' too; required in components/, optional in parts and pages;
                         also a constant the component file can't export (react-refresh: a .tsx exports only components)
  <Name>.Tests.ts        unit tests; a marker (header + export {}) until a DOM test runner is chosen
  index.ts               the component and its types
```

A page folder has `<Name>.Layout.tsx` instead of `.Component.tsx`, plus `<Name>.Services.ts` (its data door) and `Parts/` (parts used only by this page). `Parts/` is flat: a part used only by another part of the same page sits beside it. `Parts/index.ts` starts with the comment "Parts used only by <Page>. A part needed by two pages moves to components/organisms."

A file the folder needs but has no content yet is a stub: `X.Types.ts` is `export {}`, `X.Styles.ts` is `tw({ root: '' })`, `X.Services.ts` is the header plus `export {}`.

The header block opens every `.Component`, `.Layout`, `.Services` and `.Tests` file:

```
/**
 * Layer: organisms > UserRow        (pages: pages > admin/Users; tests: tests)
 * Purpose: one line
 * Used by: who imports it
 * TODO: free text, or none
 */
```

The `TODO` is free text, as in the boilerplate. Real open work also gets a line in `references/known-issues/code.followups.md`, which stays the one list of open items.

| From                        | Import like                                              |
| --------------------------- | -------------------------------------------------------- |
| outside the layer           | `import { Button } from '@/components/atoms'`            |
| a sibling in the same layer | `import { UserRow } from '../UserRow/UserRow.Component'` |
| inside the folder           | `import { styles } from './Button.Styles'`               |

A layer barrel (`atoms/index.ts`) is `export * from './X'`, one line per folder. Barrels and cycles (`import-x/no-cycle` fails them):

- Never import your own layer's barrel.
- A part imports a sibling part by its folder (`../AgePicker`), never through `Parts/index.ts`.
- Outside `routes/`, import the paths from `@/routes/routes.config`, never `@/routes`: that barrel pulls in the router, which imports every page.

Styles:

- State goes through an attribute plus a Tailwind variant: `aria-pressed:`, `aria-expanded:`, `data-[state=pending]:`.
- A prop that picks a look is a map in `styles`: `variant: {...} satisfies Record<ButtonVariant, string>`, read as `styles.variant[variant]`.
- A boolean prop is a `cx` condition: `cx(styles.root, canWrap && styles.rootWrap)`.
- Tailwind sees only whole class strings: write `'bg-status-active'` in full, so a value maps to a whole class.
- `tw()` returns its argument; it exists so Prettier sorts the classes inside it.

New component: copy the closest existing folder (`components/atoms/Button`, `components/templates/Panel`, `components/organisms/StatusKey`, `components/pages/admin/Users`). Add its row to the registry in `design.system.md` §11.

### Where a component goes

1. One visual unit built from tokens (a button, a badge)? → `components/atoms/`
2. A few atoms working as one unit (a search box, pagination)? → `components/molecules/`
3. A layout with slots and no content of its own? → `components/templates/`
4. A section used by one page? → that page's `Parts/`
5. A section used by two or more pages? → `components/organisms/`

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
