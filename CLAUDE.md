# cupcake-admin — internal admin dashboard for the CupCake dating app

## Commands

- `pnpm dev` — dev server
- `pnpm check` — typecheck + lint + format check (also runs on pre-commit). Must pass before a step is done.

## Stack

React + TypeScript (strict) + Tailwind v4 + Vite + React Router v8 (data mode, SPA). pnpm.

## Structure

- src/app — routes, layout, providers
- src/features/<name> — one folder per product area (search, users, notifications).
  Other code imports a feature only through its index.ts.
- src/components — shared UI; where a component goes is in docs/memory.md ("Where a component goes").
- src/hooks, src/lib, src/utils, src/config, src/types, src/stores — shared non-UI code, used by 2+ features.
  Boundaries are enforced by eslint-plugin-boundaries — fix the design, don't disable the rule.

## Rules

- Coding standards: @docs/CODING_STANDARDS.md
- Decisions and why: @docs/memory.md
- Contract cards: `contracts/<package>.md` holds one card (Does / Input / Output / Gotcha) per
  library function we use; `tools/contract-hover` shows them on hover. When you implement code,
  write the card for every library function that has none (read its code in node_modules; keep
  the `## name` + `version: x` format), and end your reply with a `Used:` list of the functions
  you used and whether their card / JSDoc is new or existed.
- Never disable a lint rule or use `any` / `@ts-ignore` to make an error go away; explain the error instead.
- Changing project files: propose first, following `.claude/skills/propose/SKILL.md`. The user reads every
  changed file side by side and copies the blocks they want into the project.

## Gotchas

- Internal tool: no real user data in fixtures, screenshots or commits.
