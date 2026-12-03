# Coding standards

## Functions

- One job per function. If its name needs "and", split it.
- Guard clauses first: handle invalid / empty / error cases at the top and return early.
- Pure where possible: same input → same output, no hidden side effects.
  Business logic (filters, status → allowed actions) lives in plain functions, not components.

## React

- Components render; hooks fetch and hold state; plain functions decide.
- Derive values instead of syncing state: if it can be computed from props/state, compute it.
- useEffect only to sync with something outside React (DOM, subscriptions) — not to compute data.
- Model UI states as a union: { status: 'loading' } | { status: 'error' } | { status: 'ready', data }.

## Types & data

- Parse at the edges: API responses go through a zod schema; inside the app, trust the types.
- Make invalid states unrepresentable (unions over booleans like isLoading + isError).

## Naming

- Names say what, not how: `allowedActions(status)`, not `getArr()`.
- Booleans read as questions: `isBanned`, `hasChanges`, `canDelete`.

## Simplicity

- No abstraction until the third copy. Duplicate twice, abstract on the third.
- Comments explain _why_, never _what_. One exception: every exported function gets a JSDoc
  contract, written before its body, so callers see it on hover:
  what it does, `@param` (including empty / invalid input), `@returns` (null? throws?), and its gotcha.

## Routing

- Pagination → `push`; search typing and live filter edits → `replace`.
- Parse and validate search params in one place, with defaults (they're untrusted strings).
- Internal links use `<Link>`/`<NavLink>`, never `<a href>` (a full reload wipes the cache).
- All paths come from the `paths` config; no hard-coded URL strings.
- Route guards are UX only; the backend enforces access.
