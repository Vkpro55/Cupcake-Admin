# Coding standards

Rules a reviewer can check by pointing at one line or one function. Lint already enforces early return, nesting depth, function size, parameter count, nested ternaries, parameter reassignment, exhaustive switches, `const`, `??` and floating promises (see the "why" comments in `eslint.config.js`). This file holds only what lint can't check. When lint gains a rule that covers a line here, delete the line.

## Functions

- One job per function. If its name needs "and", split it.
- Guard clauses first: handle invalid, empty and error cases at the top and return early.
- Pure where possible: same input, same output, no hidden side effects. Business logic (filters, status → allowed actions) lives in plain functions, not in components.
- Pass time, randomness and the network in as parameters: `isExpired(user, now)`, not `Date.now()` inside.
- Always return the same shape. Don't return `null` in one case, `undefined` in another and `[]` in a third.

## Async and errors

- `async`/`await`, not `.then()` chains or callbacks. If a library only offers callbacks, wrap it in a Promise once, in `lib/`.
- Catch an error only where you can do something about it. Otherwise let it reach the one place that handles it.
- Show "request failed" and "no results" as different states. A failed request must never read as "no such user".

## React

- Components render; pages get data through their `X.Services.ts`; hooks hold state; plain functions decide.
- Derive values instead of syncing state: if it can be computed from props or state, compute it.
- `useEffect` only to sync with something outside React (DOM, subscriptions), never to compute data.

## Types and data

- Parse at the edges: API responses go through a zod schema. Inside the app, trust the types.
- Make invalid states unrepresentable: `{ status: 'loading' } | { status: 'error'; error } | { status: 'ready'; data }`, not `isLoading` + `isError` booleans.

## Styling and the design system

- Colors, spacing, type, radius and shadows come from the tokens in `src/styles/tokens/`. No hex values and no arbitrary Tailwind values (`p-[13px]`, `text-[#E8590C]`).
- Components use semantic tokens (`bg-primary`, `text-muted`), never raw shades (`bg-orange-500`).
- Icons come from the one icon import point, never pasted SVGs.
- Clickable things are `<button>` or `<Link>`, never a `<div onClick>`. Every input has a label.
- A control that can be disabled uses `enabled:hover:` (never bare `hover:`), so a disabled control shows no hover look.
- A class you can't read at a glance (`min-h-dvh`, `min-w-0`, `not-aria-pressed:hover:`, our own `popover-below`) gets a `//` above its key in `X.Styles.ts`: the class, then what it does. Spacing and colour tokens need none.

## Naming

- Names say what, not how: `allowedActions(status)`, not `getArr()`.
- Booleans read as questions: `isBanned`, `hasChanges`, `canDelete`.
- No magic values: `MAX_PAGE_SIZE`, not a bare `50`.

## Simplicity

- Map a value to a value with a lookup object (`statusLabel[status]`), not an if/else chain.
- Build new values with `map` / `filter` / `find`. Use `for…of` only when you need `break` or side effects.
- No abstraction until the third copy. This applies to logic and helpers; design-system components come from the design, not from repetition.
- Comments explain why, never what. No file opens with a header block. Open work goes in `code.followups.md`, not in a comment (no `ponytail:` notes).
- Building blocks (`atoms/`, `molecules/`, `organisms/`, `templates/`) carry no comments, except the class notes in `X.Styles.ts` (Styling). Each prop's note goes on its props type in `X.Types.ts` as `/** … */`, because that is what JSX hover shows.
- A contract goes on each pure function in `utils/`, each hook, and each page Part that takes props, written before its body so callers see it on hover. A Layout, a Part without props and a `.Services` file get none. It uses these headings, in this order:

  ```ts
  /**
   * Does: what it does, in one line.
   * Input: per argument, only what the type can't say: range, meaning, what bad input does.
   * Output: what it returns, including empty or null, and whether it throws.
   * Gotcha: what can still go wrong when the types are right.
   */
  ```

  `Does` is always there. Leave out any other heading that would only repeat the name or the type; never write "none". A long line continues on the next, indented two spaces. A Part skips `Input`: its props notes in `X.Types.ts` cover it.

## Routing

- Pagination → `push`; search typing and live filter edits → `replace`.
- Parse and validate search params in one place, with defaults. They're untrusted strings.
- Internal links use `<Link>` / `<NavLink>`, never `<a href>`. A full reload wipes the cache.
- All paths come from `paths` in `routes/routes.config.ts`. No hard-coded URL strings.

## Testing

- Tests live in `X.Tests.ts` next to the code they test.
- Every pure function with a business rule gets a unit test, including the empty and invalid inputs its contract names.
- Every component and page folder has an `X.Tests.ts`; it stays a marker (`export {}`) until a DOM test runner is chosen.
