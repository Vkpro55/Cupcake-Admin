# cupcake-admin — internal admin dashboard for the CupCake dating app

## Commands

- `pnpm dev` — dev server
- `pnpm check` — typecheck + lint + format check (also runs on pre-commit). Must pass before a step is done.

## Stack

React + TypeScript (strict) + Tailwind v4 + Vite. pnpm.

## Structure

- src/app — routes, layout, providers
- src/features/<name> — one folder per product area (search, users, notifications).
  Other code imports a feature only through its index.ts.
- src/shared — used by 2+ features (ui, lib, hooks)
  Boundaries are enforced by eslint-plugin-boundaries — fix the design, don't disable the rule.

## Rules

- Coding standards: @docs/CODING_STANDARDS.md
- Decisions and why: @docs/decisions.md
- Never disable a lint rule or use `any` / `@ts-ignore` to make an error go away; explain the error instead.

## Gotchas

- Internal tool: no real user data in fixtures, screenshots or commits.
