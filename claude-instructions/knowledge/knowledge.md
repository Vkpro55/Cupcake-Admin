# Knowledge

Why we chose what we chose. The code shows _what_ we did; this file keeps the _reason_.
Keep entries short and in plain words: explain a term the first time, give an example, stay technically correct.

## Where a component goes

Decide by **what the component knows**, not by how many places use it. Ask in this order; the first yes wins:

- Knows our business (users, plans, the 19 to 99 age range) → `features/<name>/parts/`, a domain organism.
- Is a shape with no content of its own (slots, a loading placeholder) → `components/templates/`.
- Is a section made of several molecules plus its own layout (a sidebar, a data table) → `components/organisms/`.
- Does one job, built from tokens (a button, pills, a search box) → `components/molecules/`.

These are the layers of the Sushi model of Atomic Design. Atoms are the tokens in `src/index.css`, so there is no atoms folder.

Why: you can check what a component knows by reading its props and imports. How many places will reuse it is only a guess.
We dropped a `ui/shared/` folder: everything in `components/` is already shared, so the name added nothing.

## Molecules take a variant or tone prop, never a className

A look a molecule doesn't cover is a new variant. Business values (plan, status) are mapped to a tone inside the part.
Why: the molecule stays free of business knowledge, and every look lives in one place.

## Class strings live in `<name>.styles.ts`, not in JSX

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

Pages belong to their feature; `app/` only wires them up (the path → page list, the layout, the not-found page).
Why: each place has one job, so you always know where to look.

## Page number, filters and search live in the URL

Each feature keeps them in the URL through one hook, not in `useState`.
Why: a reload keeps your filters, the back button works, and a copied link opens the same view. One hook means one place that reads the URL and fills in defaults, since URL values are just text anyone can edit.

## Dependencies

After adding a package, run `pnpm audit --audit-level=high` yourself.
Why: nothing runs it automatically. pnpm 11 doesn't run our install script (`postinstall`) on `pnpm add`, and a check on every commit was turned down.
