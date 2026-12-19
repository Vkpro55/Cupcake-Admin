# cupcake-admin

Internal admin dashboard for the CupCake dating app. Admins search users and act on them (edit, ban, suspend, delete). The backend is `cupcakeserver`, a separate repo: it owns the API contract and enforces every permission.

## Commands

- `pnpm dev`: dev server
- `pnpm check`: typecheck + lint + format check. Runs on pre-commit. A step is done only when it passes.

## Stack

React + TypeScript (strict) + Tailwind v4 + Vite + React Router v8 (data mode, SPA) + zod. pnpm.

## Structure

Migration in progress: `src/` is moving to the boilerplate layout in `claude-instructions/architecture/migration.boilerplate.md`. Until its batch 13 lands, that plan wins where it and this section disagree.

```
src/
  app/                   router (path → page), root layout, entry
  features/<name>/       one folder per product area (users, overview)
    <name>-page/         one per route: reads the URL, fetches through hooks, fills a template
    parts/<name>/        organisms that know this feature's rules
    hooks/  api/         this feature's data and URL state
    filters.ts ...       business rules and types, as plain functions
    index.ts             the only way other code imports this feature
  components/            shared UI, Sushi model of Atomic Design
    molecules/           smallest components, built only from tokens
    organisms/           generic sections (Sidebar)
    templates/           shapes with no content (DashboardLayout, Panel)
  hooks/ lib/ utils/ config/ types/ stores/
                         shared non-UI code, used by 2+ features
  index.css              design tokens in @theme: the atoms
```

- `lib/` wraps third-party libraries (the HTTP client). `utils/` holds our own pure helpers.
- Code starts inside its feature. It moves to a shared folder when a second feature needs it.
- Boundaries are enforced by eslint-plugin-boundaries. Fix the design; never disable the rule.
- Names: folders are lowercase kebab-case (`known-issues/`). Markdown docs use lowercase words joined by dots, topic first (`knowledge.bugs.md`). Code files stay kebab-case (`user-search-page.tsx`): in code, a dot marks a role (`.test.ts`, `.d.ts`). `CLAUDE.md` and `SKILL.md` keep their case because Claude Code looks for those exact names.

### Component folder

Every component, part and page is a folder:

```
<name>/
  <name>.tsx             the JSX and its logic; className={styles.x} only
  <name>.styles.ts       export const styles = tw({ root: '...' }); one key per element, the outer one is root
  <name>.types.ts        the props; required in components/, optional in parts and pages
  <name>.test.ts         only when the folder has a pure function with a business rule
  index.ts               the component and its types
```

| From                | Import like                                          |
| ------------------- | ---------------------------------------------------- |
| outside components/ | `import { Button } from '@/components/molecules'`    |
| inside components/  | `import { NavItem } from '../../molecules/nav-item'` |
| inside the folder   | `import { styles } from './button.styles'`           |

Styles:

- State goes through an attribute plus a Tailwind variant: `aria-pressed:`, `aria-expanded:`, `data-[state=pending]:`.
- A prop that picks a look is a map in `styles`: `variant: {...} satisfies Record<ButtonVariant, string>`, read as `styles.variant[variant]`.
- A boolean prop is a `cx` condition: `cx(styles.root, canWrap && styles.rootWrap)`.
- Tailwind sees only whole class strings: write `'bg-status-active'` in full, so a value maps to a whole class.
- `tw()` returns its argument; it exists so Prettier sorts the classes inside it.

New component: copy the closest existing folder (`components/molecules/button`, `components/templates/panel`, `features/users/parts/status-key`, `features/users/user-page`).

### Where a component goes

1. Knows a business rule (user statuses, the 19 to 99 age range)? → `features/<name>/parts/`
2. A shape with no content of its own (slots, or a loading placeholder)? → `components/templates/`
3. A section made of several molecules plus layout? → `components/organisms/`
4. Otherwise, one job built from tokens → `components/molecules/`

## Data and the API

- Every API read sits behind a hook in its feature (`useUsers(filters)`). Components never call fetch.
- API responses are parsed with zod where they arrive. If a response doesn't match its schema, report the mismatch; never loosen the schema to make it pass. The backend contract decides, not the observed response.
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
