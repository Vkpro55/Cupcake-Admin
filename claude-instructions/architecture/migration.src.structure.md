# Migration: src structure and CSS Modules

Plan to move `src/` to the atomic folder structure and take every style out of JSX.
Scope: files inside `src/` only. Anything outside `src/` is listed at the end as follow-up, not done here.

Written from the code as of 2026-12-18 (36 files, about 1,800 lines). Re-check the "Current" column before each step.

## 1. Goal

| Today                                                                  | After                                                                                                             |
| ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Tailwind class strings in JSX, some 200+ characters long               | JSX holds `className={styles.x}` only                                                                             |
| `components/ui/`, `components/layout/`, `components/pagination/`       | `components/molecules/`, `organisms/`, `templates/` (Sushi model, as `CLAUDE.md` and `design.system.md` describe) |
| `features/users/components/` mixes pages and parts                     | pages at the feature root, domain organisms in `parts/`                                                           |
| One component per file                                                 | One folder per component: logic, styles, types, barrel                                                            |
| The same segmented control written 3 times, buttons and selects copied | One molecule each                                                                                                 |

Atoms stay what Sushi says they are: the tokens in `src/index.css`. There is no `components/atoms/` folder.

## 2. Rules for the migration

1. One step = one small change. After each step: `pnpm check`, `pnpm test`, and the app looks the same.
2. Follow the propose flow in `CLAUDE.md`. The user accepts each step.
3. Move first, restyle later. A move step changes paths and imports only, so the diff stays readable and git keeps file history.
4. Extract shared molecules before converting styles, so each style is converted once, not three times.
5. Convert styles bottom up: molecules, organisms, templates, parts, pages.
6. Keep names unless a name is wrong. Renames are listed below; nothing else gets renamed.
7. Never loosen lint or types to make a step pass. Explain the error instead.
8. `images/` and `templates/` next to this doc come from a learning boilerplate. They are not Cupcake rules; see `boilerplate.reference.md`.

## 3. Target tree

```
src/
├── index.css                         ATOMS: primitives (:root) + tokens (@theme inline static) + base
├── assets/logo.svg
├── app/                              wiring only
│   ├── main.tsx
│   ├── router.tsx                    path → page
│   └── routes/root-layout.tsx        fills the dashboard-layout template: sidebar + <Outlet/>
├── config/
│   ├── nav.ts
│   └── paths.ts
├── utils/
│   └── class-names.ts                cx(): joins class names, skips false/null/undefined
├── components/                       shared UI, knows no business
│   ├── molecules/                    one job, built from tokens
│   │   ├── button/                   NEW  primary | secondary | ghost | icon
│   │   ├── segmented-control/        NEW  from status-tabs, age-picker, search-type switch
│   │   ├── select/                   NEW  from age-picker and search filters
│   │   ├── badge/                    NEW  from the plan pill and the "Not yet" label
│   │   ├── popover/                  NEW  native popover + anchor + placement (was @utility popover-below)
│   │   ├── search-box/
│   │   ├── choice-pills/
│   │   ├── checkbox-group/
│   │   ├── nav-item/
│   │   ├── pagination/               + page-items.ts + page-items.test.ts
│   │   └── index.ts                  layer barrel
│   ├── organisms/                    generic sections
│   │   ├── sidebar/
│   │   └── index.ts
│   └── templates/                    shapes with slots, no content
│       ├── dashboard-layout/         NEW  sidebar slot + main area
│       ├── panel/                    NEW  card with header / body / footer slots (users list + search results)
│       └── index.ts
└── features/
    ├── overview/
    │   ├── overview-page/
    │   └── index.ts
    ├── search/
    │   └── index.ts                  unchanged (empty public API)
    └── users/
        ├── index.ts                  public API: the pages only
        ├── user-page/                route /users
        ├── user-search-page/         route /search
        ├── parts/                    domain organisms: know users, statuses, filters
        │   ├── users-table/
        │   ├── user-row/
        │   ├── user-details/         NEW  split from user-row (Field, Tile inside)
        │   ├── row-actions/
        │   ├── status-dot/           NEW  status → colour, used by status-key and user-row
        │   ├── status-key/
        │   ├── status-tabs/
        │   ├── user-tools/
        │   ├── filter-button/
        │   ├── age-picker/
        │   ├── search-type-switch/   NEW  split from user-search-page
        │   ├── search-filters/       NEW  split from user-search-page
        │   └── user-results/         NEW  split from user-search-page
        ├── hooks/
        │   ├── use-user-filters.ts
        │   └── use-users-url-state.ts
        ├── filters.ts                business rules + filter types
        ├── statuses.ts               business rules (no class names after step 4)
        ├── user.ts
        └── fake-users.ts
```

### Component folder

Every component, page or part is a folder. Names stay kebab-case; a dot marks a role.

```
components/molecules/button/
├── button.tsx              the JSX and its logic. No class strings
├── button.module.css       the styles. Tokens only, no hex, no raw px
├── button.types.ts         props. Required in components/ (it is the shared contract); optional in parts/ and pages
├── button.test.ts          only when the folder has a pure function with a rule
└── index.ts                export { Button } from './button'; export type { ButtonProps } from './button.types'
```

### Imports

| From                 | Import like                                       | Why                                                                  |
| -------------------- | ------------------------------------------------- | -------------------------------------------------------------------- |
| a feature, app       | `import { Button } from '@/components/molecules'` | one door per layer                                                   |
| inside `components/` | `import { Button } from '../../molecules/button'` | a layer barrel importing itself creates cycles (`import-x/no-cycle`) |
| inside one folder    | `import styles from './button.module.css'`        | relative only inside the folder                                      |
| app → feature        | `import { UserPage } from '@/features/users'`     | already enforced by `eslint-plugin-boundaries`                       |

## 4. File map: every current file

| Current                                                                                                                                         | Target                                 | Change                                                                                                   |
| ----------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `app/main.tsx`                                                                                                                                  | same                                   | none                                                                                                     |
| `app/router.tsx`                                                                                                                                | same                                   | import paths                                                                                             |
| `app/routes/root-layout.tsx`                                                                                                                    | same                                   | renders `DashboardLayout` (step 3.1)                                                                     |
| `assets/logo.svg`, `config/*`                                                                                                                   | same                                   | none                                                                                                     |
| `index.css`                                                                                                                                     | same                                   | step 0.2 and phase 5                                                                                     |
| `components/ui/checkbox-group.tsx`                                                                                                              | `components/molecules/checkbox-group/` | move                                                                                                     |
| `components/ui/choice-pills.tsx`                                                                                                                | `components/molecules/choice-pills/`   | move                                                                                                     |
| `components/ui/search-box.tsx`                                                                                                                  | `components/molecules/search-box/`     | move                                                                                                     |
| `components/layout/nav-item.tsx`                                                                                                                | `components/molecules/nav-item/`       | move                                                                                                     |
| `components/layout/sidebar.tsx`                                                                                                                 | `components/organisms/sidebar/`        | move; `export default function sidebar` becomes named `export function Sidebar`                          |
| `components/pagination/*` (3 files)                                                                                                             | `components/molecules/pagination/`     | move; the test keeps its `./page-items.ts` import                                                        |
| `features/overview/components/overview-page.tsx`                                                                                                | `features/overview/overview-page/`     | move                                                                                                     |
| `features/users/components/user-page.tsx`                                                                                                       | `features/users/user-page/`            | move; layout goes to the `panel` template                                                                |
| `features/users/components/user-search-page.tsx`                                                                                                | `features/users/user-search-page/`     | move; split into 3 parts                                                                                 |
| `features/users/components/` `users-table`, `user-row`, `row-actions`, `status-key`, `status-tabs`, `user-tools`, `filter-button`, `age-picker` | `features/users/parts/<name>/`         | move                                                                                                     |
| `features/users/components/apply-bar.tsx`                                                                                                       | deleted                                | becomes one `<Button variant="primary">` inside `user-tools`                                             |
| `features/users/user.ts`, `filters.ts`, `statuses.ts`, `fake-users.ts`, `hooks/*`                                                               | same                                   | `filters.ts` stops importing a type from a component (step 2.8); `statuses.ts` loses `dotClass` (step 4) |

## 5. Phases

### Phase 0: prepare (no visual change)

| Step | Do                                                        | Check                            |
| ---- | --------------------------------------------------------- | -------------------------------- |
| 0.1  | New branch `refactor/src-structure`                       | clean `git status`               |
| 0.2  | `index.css`: `@theme inline {` → `@theme inline static {` | `pnpm check`; app looks the same |
| 0.3  | Add `utils/class-names.ts` with `cx()` and its JSDoc      | `pnpm check`                     |

Why 0.2 is required (verified with this project's tailwindcss 4.3.5): with `@theme inline`, Tailwind writes the value straight into each utility class and emits **no** `--color-*`, `--text-*`, `--spacing-*` variables. A CSS Module that writes `var(--color-primary)` would get nothing, with no error. `inline static` emits every token as a variable on `:root` and leaves the utility classes unchanged.

`cx`:

```ts
/**
 * Joins CSS class names, skipping empty ones.
 * @param names - class names; false, null, undefined and '' are skipped.
 * @returns the names joined by one space; '' when none is left.
 * Gotcha: it does not merge or dedupe; the CSS order decides which rule wins.
 */
export function cx(...names: (string | false | null | undefined)[]): string {
  return names.filter(Boolean).join(' ')
}
```

### Phase 1: move (Tailwind still in JSX)

Pure moves. Each step: create the folder, move the file as `<name>/<name>.tsx`, add `index.ts`, update imports, run `pnpm check` and `pnpm test`.

| Step | Move                                                                                                                   |
| ---- | ---------------------------------------------------------------------------------------------------------------------- |
| 1.1  | `components/ui/*` → `components/molecules/*`; add `molecules/index.ts`                                                 |
| 1.2  | `components/layout/nav-item` → `molecules/nav-item`                                                                    |
| 1.3  | `components/layout/sidebar` → `organisms/sidebar` (named export `Sidebar`); add `organisms/index.ts`                   |
| 1.4  | `components/pagination/` → `molecules/pagination/`                                                                     |
| 1.5  | `features/overview/components/overview-page` → `features/overview/overview-page/`                                      |
| 1.6  | `features/users/components/<part>` → `features/users/parts/<part>/` (8 parts)                                          |
| 1.7  | `features/users/components/user-page`, `user-search-page` → `features/users/<page>/`; update `features/users/index.ts` |
| 1.8  | Delete the empty `components/ui`, `layout`, `pagination`, `features/*/components` folders                              |

### Phase 2: extract shared pieces (still Tailwind)

| Step | Extract                                                                                                                  | Replaces                                            |
| ---- | ------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------- |
| 2.1  | `molecules/button` (variants: primary, secondary, ghost, icon; sizes: sm, md)                                            | ApplyBar, Edit, Done, Clear, the ⋯ button           |
| 2.2  | `molecules/segmented-control` (options, value, onChange, aria-label)                                                     | StatusTabs, AgePicker mode switch, SearchTypeSwitch |
| 2.3  | `molecules/select` (size sm, md)                                                                                         | AgeSelect's select, SearchFilters' selects          |
| 2.4  | `molecules/badge`                                                                                                        | plan pill, "Not yet" label                          |
| 2.5  | `molecules/popover` (native popover + anchor; the caller fills it)                                                       | FilterPanel frame, ActionsMenu frame                |
| 2.6  | `parts/status-dot` (prop: `status`)                                                                                      | dots in StatusKey and DataCells                     |
| 2.7  | `parts/user-details` out of `user-row`; `search-type-switch`, `search-filters`, `user-results` out of `user-search-page` | files over 150 lines                                |
| 2.8  | Move `FilterButtonState` from `filter-button` into `filters.ts`                                                          | business file importing from a UI file              |
| 2.9  | Delete `apply-bar`; `user-tools` renders `<Button variant="primary">`                                                    | a wrapper with one button                           |

### Phase 3: templates

| Step | Template                                                    | Used by                      |
| ---- | ----------------------------------------------------------- | ---------------------------- |
| 3.1  | `templates/dashboard-layout` (slots: `sidebar`, `children`) | `app/routes/root-layout.tsx` |
| 3.2  | `templates/panel` (slots: `header`, `children`, `footer`)   | `user-page`, `user-results`  |

After 3.2, pages hold no layout of their own (`design.system.md`, section 7). `user-search-page` keeps a small `user-search-page.module.css` for its column gap until a second page shares that shape; then extract a template.

### Phase 4: convert to CSS Modules (bottom up)

Order: molecules → organisms → templates → parts → pages. One component per step.

Per component:

1. Create `<name>.module.css`. Write one class per element; the outer element is `.root`. Class names are camelCase, so the JSX reads `styles.label`.
2. Translate each Tailwind class with the table below. Keep the exact token.
3. State goes in an attribute, not a class switch: `aria-pressed`, `aria-current`, `aria-expanded`, `disabled`, or `data-state` / `data-status` / `data-variant`. CSS styles the attribute.
4. Delete the class string constants (`BUTTON`, `CELL`, `HEAD`, `STATE_CLASSES`, `PLAN_BORDER`, `SECTION_TITLE`).
5. Compare before and after: default, hover, focus-visible, pressed, disabled, open popover, expanded row.

Example, `choice-pills`:

```tsx
// before
className="h-control-sm rounded-full border border-line-input bg-surface px-3 text-sm font-medium text-fg-secondary not-aria-pressed:hover:border-fg aria-pressed:border-accent-line aria-pressed:bg-accent-subtle aria-pressed:text-accent-fg"

// after
className={styles.pill}
```

```css
.pill {
  height: var(--spacing-control-sm);
  padding-inline: calc(var(--spacing) * 3);
  border: 1px solid var(--color-line-input);
  border-radius: var(--radius-full);
  background: var(--color-surface);
  color: var(--color-fg-secondary);
  font-size: var(--text-sm);
  line-height: var(--text-sm--line-height);
  font-weight: var(--font-weight-medium);
}

.pill:not([aria-pressed='true']):hover {
  border-color: var(--color-fg);
}

.pill[aria-pressed='true'] {
  border-color: var(--color-accent-line);
  background: var(--color-accent-subtle);
  color: var(--color-accent-fg);
}
```

State through a data attribute, `filter-button`:

```tsx
<button data-state={state} className={styles.trigger}>
```

```css
.trigger[data-state='pending'] {
  border-style: dashed;
  border-color: var(--color-primary);
}
.trigger[data-state='applied'] {
  border-color: var(--color-accent-line);
  background: var(--color-accent-subtle);
}
```

#### Translation table (this project's tokens)

| Tailwind                                      | CSS                                                                                              |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `bg-surface`                                  | `background: var(--color-surface)`                                                               |
| `text-fg-muted`                               | `color: var(--color-fg-muted)`                                                                   |
| `border border-line`                          | `border: 1px solid var(--color-line)` (Tailwind's `border` alone sets only the width)            |
| `px-4.5`                                      | `padding-inline: calc(var(--spacing) * 4.5)`                                                     |
| `gap-2.5`                                     | `gap: calc(var(--spacing) * 2.5)`                                                                |
| `h-control-md`                                | `height: var(--spacing-control-md)`                                                              |
| `w-sidebar`, `w-popover`                      | `width: var(--spacing-sidebar)`, `width: var(--spacing-popover)`                                 |
| `size-4`                                      | `width: calc(var(--spacing) * 4); height: calc(var(--spacing) * 4)`                              |
| `text-sm`                                     | `font-size: var(--text-sm); line-height: var(--text-sm--line-height)` (both: Tailwind sets both) |
| `font-medium`                                 | `font-weight: var(--font-weight-medium)`                                                         |
| `tracking-tight`                              | `letter-spacing: var(--tracking-tight)`                                                          |
| `rounded-md`                                  | `border-radius: var(--radius-md)`                                                                |
| `shadow-popover`                              | `box-shadow: var(--shadow-popover)`                                                              |
| `z-(--z-popover)`                             | `z-index: var(--z-popover)`                                                                      |
| `hover:x`                                     | `.a:hover { x }`                                                                                 |
| `aria-pressed:x` / `not-aria-pressed:hover:x` | `.a[aria-pressed='true'] { x }` / `.a:not([aria-pressed='true']):hover { x }`                    |
| `aria-[current=page]:x`                       | `.a[aria-current='page'] { x }`                                                                  |
| `group-aria-expanded:rotate-180`              | `.trigger[aria-expanded='true'] .chevron { rotate: 180deg }`                                     |
| `enabled:hover:x` / `disabled:opacity-50`     | `.a:enabled:hover { x }` / `.a:disabled { opacity: 0.5 }`                                        |
| `focus-within:shadow-focus`                   | `.a:focus-within { box-shadow: var(--shadow-focus) }`                                            |
| `open:flex` (popover)                         | `.a:popover-open { display: flex }`                                                              |
| `tabular` (global class)                      | `font-variant-numeric: tabular-nums` inside the module                                           |
| `popover-below` (`@utility`)                  | its rules move into `popover.module.css`                                                         |
| `sr-only`                                     | a `.srOnly` class in the module that needs it                                                    |

Pure numbers with no token today (`w-70`, `min-w-205`, `h-75`, `w-52.5`, `h-9.5`, `grid-cols-[140px_minmax(0,1fr)]`): write them with `calc(var(--spacing) * n)` or propose a named token. Do not leave raw px.

#### Business data that holds class names

| File          | Today                              | After                                                                                                                         |
| ------------- | ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `statuses.ts` | `dotClass: 'bg-status-active'`     | removed; `status-dot` renders `data-status={status}` and its CSS maps `[data-status='active']` → `var(--color-status-active)` |
| `user-row`    | `PLAN_BORDER` map of class strings | `data-plan={user.plan}` on the badge; the part's CSS maps the plan tokens                                                     |

### Phase 5: Tailwind out of `src/`

Start only when this finds nothing:

```
grep -rnE 'className="|className=\{`' src
```

| Step | Do                                                                                                                                                                                                  |
| ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 5.1  | `index.css`: remove `@import 'tailwindcss'`                                                                                                                                                         |
| 5.2  | Rename `@theme inline static { ... }` to `:root { ... }`. Delete the `--color-*: initial` lines (only Tailwind reads them). Move `@keyframes sheet-up` out of the block as plain CSS                |
| 5.3  | Replace `@apply bg-canvas font-sans text-sm text-fg` in `body` with plain CSS from the same tokens                                                                                                  |
| 5.4  | Add a small reset in `@layer base`. Removing the import also removes Tailwind's Preflight (box-sizing, margin and border resets, button and input resets). Without it buttons and lists change look |
| 5.5  | Delete `.tabular` and `@utility popover-below` from `index.css` (moved into modules in phase 4)                                                                                                     |
| 5.6  | Full visual pass on `/`, `/users`, `/search`, every popover, an expanded row                                                                                                                        |

## 6. Done when

- No Tailwind class string anywhere in `src/` (the grep above is empty).
- Every component is a folder with `index.ts`; every shared component has `.module.css` and `.types.ts`.
- `components/` has only `molecules/`, `organisms/`, `templates/`.
- `features/*/components/` folders are gone; pages sit at the feature root, domain organisms in `parts/`.
- `pnpm check` and `pnpm test` pass; screens look the same as before phase 0.

## 7. Gotchas

| Gotcha                                                                                                                                                                                          | Status                                      |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `@theme inline` emits no CSS variables; `inline static` does, utilities unchanged                                                                                                               | verified (tailwindcss 4.3.5)                |
| `CSSModuleClasses` is an index type and `noUncheckedIndexedAccess` is on, so `styles.typo` is `undefined` with no error. Prefer attributes for state; review class names in JSX against the CSS | verified (`vite/client.d.ts`)               |
| `text-sm` sets font-size and line-height; translate both                                                                                                                                        | from this project's `@theme`                |
| `border` in Tailwind v4 sets width only; write the colour too                                                                                                                                   | general (Tailwind v4)                       |
| Each filter button and ⋯ menu needs its own `anchor-name`; keep the inline `style={{ anchorName }}` / `positionAnchor`, it is a runtime value, not a style                                      | from `filter-button.tsx`, `row-actions.tsx` |
| Removing `@import 'tailwindcss'` removes Preflight                                                                                                                                              | general                                     |

## 8. Out of scope: outside `src/`, decide separately

These must change when the migration lands. Each needs its own decision.

| File                                                              | Why                                                                                                             |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `package.json`                                                    | `tailwindcss`, `@tailwindcss/vite`, `prettier-plugin-tailwindcss` unused after phase 5                          |
| `vite.config.ts`                                                  | `tailwindcss()` plugin unused after phase 5                                                                     |
| `eslint.config.js`                                                | `components/` is one `shared` element; add one element per layer so a molecule importing an organism fails lint |
| `CLAUDE.md`                                                       | "Stack" names Tailwind; "Structure" shows `<Name>Page.tsx` files                                                |
| `claude-instructions/coding-standards/coding.standards.md`        | "Styling" talks in Tailwind classes (`p-[13px]`, `bg-primary`)                                                  |
| `claude-instructions/architecture/design-system/design.system.md` | section 3 and 10 name Tailwind; section 8 shows `styles/index.css` and `services/`                              |
| `claude-instructions/knowledge/knowledge.md`                      | "Where a component goes" still says `components/ui/` and `components/<pattern>/`                                |

The last three disagree with each other today on folder names (`ui/` vs `molecules/`, `lib/` vs `services/`, `index.css` vs `styles/index.css`). This plan follows `CLAUDE.md` plus the enforced `eslint.config.js`: `molecules/organisms/templates`, `lib/` for wrappers, `src/index.css`.

## 9. Found while reading, not part of this migration

- `user-row.tsx` draws its own verified-badge SVG; `coding.standards.md` says icons come from one import point, never pasted SVGs.
- Icons are imported from `lucide-react` in each file; the standard asks for one icon import point.
- `status-tabs.tsx` hard-codes `aria-pressed={s.id === 'active'}` (its TODO: read it from the URL).
