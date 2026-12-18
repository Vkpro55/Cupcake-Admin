# Migration: src structure and styles files

Plan to move `src/` to the atomic folder structure and take every Tailwind class string out of JSX into a sibling `<name>.styles.ts`. Tailwind stays.
Scope: files inside `src/` only. Anything outside `src/` is listed at the end as follow-up, not done here.

Written from the code as of 2026-12-18 (36 files, about 1,800 lines). Re-check the "Current" column before each step.

## 1. Goal

| Today                                                                  | After                                                                                                             |
| ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Tailwind class strings in JSX, some 200+ characters long               | JSX holds `className={styles.x}` only; the strings live in `<name>.styles.ts`                                     |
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
├── button.styles.ts        the Tailwind class strings: export const styles = tw({ root: '...' }). Token classes only, no arbitrary values
├── button.types.ts         props. Required in components/ (it is the shared contract); optional in parts/ and pages
├── button.test.ts          only when the folder has a pure function with a rule
└── index.ts                export { Button } from './button'; export type { ButtonProps } from './button.types'
```

### Imports

| From                 | Import like                                       | Why                                                                  |
| -------------------- | ------------------------------------------------- | -------------------------------------------------------------------- |
| a feature, app       | `import { Button } from '@/components/molecules'` | one door per layer                                                   |
| inside `components/` | `import { Button } from '../../molecules/button'` | a layer barrel importing itself creates cycles (`import-x/no-cycle`) |
| inside one folder    | `import { styles } from './button.styles'`        | relative only inside the folder                                      |
| app → feature        | `import { UserPage } from '@/features/users'`     | already enforced by `eslint-plugin-boundaries`                       |

## 4. File map: every current file

| Current                                                                                                                                         | Target                                 | Change                                                                                                    |
| ----------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `app/main.tsx`                                                                                                                                  | same                                   | none                                                                                                      |
| `app/router.tsx`                                                                                                                                | same                                   | import paths                                                                                              |
| `app/routes/root-layout.tsx`                                                                                                                    | same                                   | renders `DashboardLayout` (step 3.1)                                                                      |
| `assets/logo.svg`, `config/*`                                                                                                                   | same                                   | none                                                                                                      |
| `index.css`                                                                                                                                     | same                                   | step 0.2                                                                                                  |
| `components/ui/checkbox-group.tsx`                                                                                                              | `components/molecules/checkbox-group/` | move                                                                                                      |
| `components/ui/choice-pills.tsx`                                                                                                                | `components/molecules/choice-pills/`   | move                                                                                                      |
| `components/ui/search-box.tsx`                                                                                                                  | `components/molecules/search-box/`     | move                                                                                                      |
| `components/layout/nav-item.tsx`                                                                                                                | `components/molecules/nav-item/`       | move                                                                                                      |
| `components/layout/sidebar.tsx`                                                                                                                 | `components/organisms/sidebar/`        | move; `export default function sidebar` becomes named `export function Sidebar`                           |
| `components/pagination/*` (3 files)                                                                                                             | `components/molecules/pagination/`     | move; the test keeps its `./page-items.ts` import                                                         |
| `features/overview/components/overview-page.tsx`                                                                                                | `features/overview/overview-page/`     | move                                                                                                      |
| `features/users/components/user-page.tsx`                                                                                                       | `features/users/user-page/`            | move; layout goes to the `panel` template                                                                 |
| `features/users/components/user-search-page.tsx`                                                                                                | `features/users/user-search-page/`     | move; split into 3 parts                                                                                  |
| `features/users/components/` `users-table`, `user-row`, `row-actions`, `status-key`, `status-tabs`, `user-tools`, `filter-button`, `age-picker` | `features/users/parts/<name>/`         | move                                                                                                      |
| `features/users/components/apply-bar.tsx`                                                                                                       | deleted                                | becomes one `<Button variant="primary">` inside `user-tools`                                              |
| `features/users/user.ts`, `filters.ts`, `statuses.ts`, `fake-users.ts`, `hooks/*`                                                               | same                                   | `filters.ts` stops importing a type from a component (step 2.8); `statuses.ts` loses `dotClass` (phase 4) |

## 5. Phases

### Phase 0: prepare (no visual change)

| Step | Do                                                        | Check                            |
| ---- | --------------------------------------------------------- | -------------------------------- |
| 0.1  | New branch `refactor/src-structure`                       | clean `git status`               |
| 0.2  | `index.css`: `@theme inline {` → `@theme inline static {` | `pnpm check`; app looks the same |
| 0.3  | Add `utils/class-names.ts` with `cx()` and its JSDoc      | `pnpm check`                     |

Why 0.2 was done (verified with this project's tailwindcss 4.3.5): with `@theme inline`, Tailwind emits **no** `--color-*`, `--text-*`, `--spacing-*` variables, and the dropped CSS Modules plan needed them. `inline static` emits every token as a variable on `:root` and leaves the utility classes unchanged, so it stays: harmless, and useful when a runtime value needs a token.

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

After 3.2, pages hold no layout of their own (`design.system.md`, section 7). `user-search-page` keeps its column gap in `user-search-page.styles.ts` until a second page shares that shape; then extract a template.

### Phase 4: move class strings to `.styles.ts` (bottom up)

Order: molecules → organisms → templates → parts → pages. One component per step.

| Layer                                     | Status                                                               |
| ----------------------------------------- | -------------------------------------------------------------------- |
| molecules (10)                            | done (batch 3); wrapped in `tw()` and props in `.types.ts` (batch 4) |
| organisms: `sidebar`                      | done (batch 4)                                                       |
| templates: `dashboard-layout`, `panel`    | done (batch 4)                                                       |
| parts (12) and pages (`user-search-page`) | done (batch 5); `statuses.ts` lost `dotClass`                        |

Class-free `.tsx`, so no styles file: `main.tsx`, `router.tsx`, `root-layout.tsx`, `overview-page.tsx`, `status-tabs.tsx`, `user-page.tsx`.

Per component:

1. Create `<name>.styles.ts` next to the `.tsx`: `export const styles = tw({ root: '...', label: '...' })`. One key per element; the outer element is `root`. Keys are camelCase, so the JSX reads `className={styles.label}`.
2. `tw()` (in `utils/class-names.ts`) returns its argument unchanged. It is listed in `tailwindFunctions` in `.prettierrc`, so Prettier sorts every class string inside it, nested maps included. A plain object is not sorted.
3. Prop-driven maps (`VARIANT_CLASSES`, `SIZE_CLASSES`, `TONE_CLASSES`, a `layout` prop) move in as keys of `styles`, typed with the existing types: `variant: { ... } satisfies Record<ButtonVariant, string>`. The component reads `styles.variant[variant]`. An entry may be `''` when that value adds no class. A boolean prop stays a `cx` condition: `canWrap && styles.rootWrap`.
4. `cx()` stays in the `.tsx` and composes keys: `cx(styles.root, styles.size[size])`. Only string literals move.
5. State goes in an attribute plus a Tailwind variant, never a JS class switch: `aria-pressed:`, `aria-[current=page]:`, `aria-expanded:`, `disabled:`, `data-[state=pending]:`.
6. Keep the exact classes; no restyling in a move step. Keep the inline `style={{ anchorName }}` / `positionAnchor`: it is a runtime value.
7. A `.tsx` with no classes gets no styles file.
8. Delete the class string constants. None left after batch 5. A shared base string (`CELL`, `HEAD`) became one key, and each column adds a small key through `cx(styles.cell, styles.cellFirst)`.
9. Compare before and after: default, hover, focus-visible, pressed, disabled, open popover, expanded row.

Example, `choice-pills`:

```tsx
// before
className="h-control-sm rounded-full border border-line-input bg-surface px-3 text-sm font-medium text-fg-secondary not-aria-pressed:hover:border-fg aria-pressed:border-accent-line aria-pressed:bg-accent-subtle aria-pressed:text-accent-fg"

// after
className={styles.pill}
```

```ts
// choice-pills.styles.ts
import { tw } from '@/utils/class-names'

export const styles = tw({
  root: 'flex flex-wrap gap-1.5',
  pill: 'h-control-sm rounded-full border border-line-input bg-surface px-3 text-sm font-medium text-fg-secondary not-aria-pressed:hover:border-fg aria-pressed:border-accent-line aria-pressed:bg-accent-subtle aria-pressed:text-accent-fg',
})
```

A prop-driven map, `button`:

```ts
// button.styles.ts
export const styles = tw({
  root: 'rounded-sm text-sm whitespace-nowrap disabled:cursor-default disabled:opacity-50',
  size: {
    sm: 'h-control-sm min-w-control-sm',
    md: 'h-control-md min-w-control-md',
  } satisfies Record<ButtonSize, string>,
  variant: { ... } satisfies Record<ButtonVariant, string>,
})
```

```tsx
// button.tsx
className={cx(styles.root, styles.size[size], styles.variant[variant])}
```

State through a data attribute, `filter-button` (was `STATE_CLASSES[state]`, a JS class switch; done in batch 5):

```tsx
<button data-state={state} className={styles.trigger}>
```

```ts
// part of the trigger string
'... data-[state=pending]:border-dashed data-[state=pending]:border-primary data-[state=applied]:border-accent-line data-[state=applied]:bg-accent-subtle'
```

#### Business data that holds class names

| File          | Today                                                                                      | After                                                                                                                                                                                |
| ------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `statuses.ts` | `dotClass: 'bg-status-active'` on each status                                              | done (batch 5): removed; `status-dot.styles.ts` holds `dot: { active: 'bg-status-active', ... } satisfies Record<UserStatus, string>`, read as `cx(styles.root, styles.dot[status])` |
| `user-row`    | `PLAN_TONE: Record<Plan, BadgeTone>` maps the plan to the Badge's `tone` (done in phase 2) | no change: it holds tones, not class strings, so it stays in the `.tsx`; `Badge` owns the classes                                                                                    |

## 6. Done when

All checked in batch 5 (2026-12-18); the proof follows each item.

- [x] No class string literal left in any `.tsx`. This prints nothing (proof: empty output, exit 1):

  ```
  grep -rnE "className=(\"|\{['\"\`])|cx\([^)]*['\"\`]|cx\(\$|= \`[a-z]|^const [A-Z_]+ = ['\"\`]|^const [A-Z_]+ =\$|^const [A-Z_]+_CLASSES\b" src --include='*.tsx'
  ```

  It finds `className="..."` and `className={'...'}`, a string inside `cx(...)`, every multi-line `cx(` call (read those by eye), a template literal that starts with a class (`` `size-2 ${x}` ``), and `const NAME = '...'` / `const NAME_CLASSES` constants.

- [x] No `.ts` file outside a `.styles.ts` holds class strings. This prints nothing (proof: empty output; on the old `statuses.ts` it finds the five `dotClass` lines):

  ```
  grep -rnE "['\"\`][^'\"\`]*\b(bg|text|border)-[a-z]" src --include='*.ts' --exclude='*.styles.ts'
  ```

- [x] Every component is a folder with `index.ts`; every component that renders classes has `<name>.styles.ts`; every shared component with props has `<name>.types.ts`, exported from its `index.ts`. Proof: a script found no `.tsx` outside `app/` without an `index.ts` beside it, no `.tsx` with `className` without a `.styles.ts` beside it (26 styles files), and only `organisms/sidebar` without `.types.ts`; it has no props.
- [x] `components/` has only `molecules/`, `organisms/`, `templates/`. Proof: `ls src/components`.
- [x] `features/*/components/` folders are gone; pages sit at the feature root, domain organisms in `parts/`. Proof: `find src/features -type d -name components` prints nothing.
- [x] `pnpm check` and `pnpm test` pass; screens look the same as before phase 0. Proof: `pnpm check` passes, `pnpm test` 24/24. 43 screenshots are pixel-identical to `66accb3`, served from a worktree: the 6 agreed shots, 9 extra states, 9 molecule states, every status dot, a row menu per status, an expanded row with reports, the filter button idle / pending / applied, and `/search` at 600 px with the search-type switch wrapped. The 2 px at x=329 that sometimes shows while a popover is open is noise.

## 7. Gotchas

| Gotcha                                                                                                                                                                | Status                                                                                                                                           |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Tailwind only sees whole class strings in the files it scans. v4 scans every file git doesn't ignore, `.ts` included. Never build a class from parts (`'bg-' + tone`) | verified for `.styles.ts`: `min-w-control-sm`, only in `button.styles.ts`, is in the dev server CSS and a fresh `vite build` (tailwindcss 4.3.5) |
| Each filter button and ⋯ menu needs its own `anchor-name`; keep the inline `style={{ anchorName }}` / `positionAnchor`, it is a runtime value, not a style            | from `filter-button.tsx`, `row-actions.tsx`                                                                                                      |
| `@theme inline static` (step 0.2) was added for the dropped CSS Modules plan. It stays harmless: it adds `:root` variables and changes no utility class               | verified (tailwindcss 4.3.5)                                                                                                                     |

## 8. Out of scope: outside `src/`, decide separately

These must change when the migration lands. Each needs its own decision.

| File                                                              | Why                                                                                                             |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `eslint.config.js`                                                | `components/` is one `shared` element; add one element per layer so a molecule importing an organism fails lint |
| `CLAUDE.md`                                                       | "Structure" shows `<Name>Page.tsx` files                                                                        |
| `claude-instructions/architecture/design-system/design.system.md` | section 8 shows `styles/index.css` and `services/`                                                              |
| `claude-instructions/knowledge/knowledge.md`                      | "Where a component goes" still says `components/ui/` and `components/<pattern>/`                                |

The last three disagree with each other today on folder names (`ui/` vs `molecules/`, `lib/` vs `services/`, `index.css` vs `styles/index.css`). This plan follows `CLAUDE.md` plus the enforced `eslint.config.js`: `molecules/organisms/templates`, `lib/` for wrappers, `src/index.css`.

## 9. Found while reading, not part of this migration

- `user-row.tsx` draws its own verified-badge SVG; `coding.standards.md` says icons come from one import point, never pasted SVGs.
- Icons are imported from `lucide-react` in each file; the standard asks for one icon import point.
- `status-tabs.tsx` hard-codes `aria-pressed={s.id === 'active'}` (its TODO: read it from the URL).
- The disabled "Show results" button still darkens on hover: Button's primary variant uses `hover:`, not `enabled:hover:`. Pre-existing.
- Pagination's hover border (`line-strong`) differs from Button's secondary variant (`fg`). Ask the user before changing either.
