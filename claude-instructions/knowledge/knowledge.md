# Knowledge

Why we chose what we chose. The code shows _what_ we did; this file keeps the _reason_.
Keep entries short and in plain words: explain a term the first time, give an example, stay technically correct.

## Where a component goes

Copied from the boilerplate (its decisions 0001 and 0002). Ask in this order; the first yes wins:

- One visual unit built from tokens (a button, a badge) → `components/atoms/`.
- A few atoms working as one unit (a search box, pagination) → `components/molecules/`.
- A layout with slots and no content of its own → `components/templates/`.
- A section used by one page → that page's `Parts/` (`pages/admin/Users/Parts/UserTools`).
- A section used by two or more pages → `components/organisms/`. The change that adds the second page moves it.

The tokens (colors, type, spacing) are the foundations under all of these, in `src/styles/tokens/`.

Why: Cupcake copies the boilerplate's structure so the two read the same. Counting pages is a check anyone can run with a search; a part that changes with its one page can't break another.
This replaced an earlier rule that decided by what a component knows (business rules → a feature's `parts/`), with `features/` folders and no atoms folder.
We dropped a `ui/shared/` folder: everything in `components/` is already shared, so the name added nothing.

## Molecules take a variant or tone prop, never a className

A look a molecule doesn't cover is a new variant. Business values (plan, status) are mapped to a tone inside the part or organism.
The boilerplate gives every component a `className` prop; Cupcake keeps this rule instead (decided 2026-12-19, during the move to the boilerplate layout).
Why: the molecule stays free of business knowledge, and every look lives in one place.

## Class strings live in `X.Styles.ts`, not in JSX

Each component's Tailwind classes sit in a sibling file, `export const styles = tw({ root: '...' })`, and the JSX reads `className={styles.root}`.
Why:

- The JSX stays readable. Class strings of 200+ characters used to hide the markup.
- CSS Modules were planned and dropped, so Tailwind and its tokens stay: the same utility classes, nothing translated into plain CSS.
- `tw()` returns its argument unchanged. It exists only so Prettier keeps sorting the classes: the Tailwind plugin sorts strings inside functions listed in `tailwindFunctions`, and leaves a plain object unsorted.

## The router only picks the page

The router maps a URL to a page and loads no data. We don't use loaders (functions the router runs to fetch data before showing a page).

Why:

- A loader runs again whenever the URL's query changes (`?page=2` → `?page=3`), so data we already have gets fetched again.
- A loader runs outside React, so it can't read our Context cache. We'd end up with two copies of the same data.

Pages live in `components/pages/admin/<Name>/`; `routes/` only wires them up (the path → page list in `AppRouter.tsx`, the shell in `RootLayout.tsx`, the paths in `routes.config.ts`).
Why: each place has one job, so you always know where to look.

## Page number, filters and search live in the URL

Each page keeps them in the URL through its hook in `hooks/` (`useUsersUrlState`), not in `useState`. The boilerplate keeps filters in a Redux slice; Cupcake has no Redux, so the URL stays.
Why: a reload keeps your filters, the back button works, and a copied link opens the same view. One hook means one place that reads the URL and fills in defaults, since URL values are just text anyone can edit.

## Dependencies

After adding a package, run `pnpm audit --audit-level=high` yourself.
Why: nothing runs it automatically. pnpm 11 doesn't run our install script (`postinstall`) on `pnpm add`, and a check on every commit was turned down.
