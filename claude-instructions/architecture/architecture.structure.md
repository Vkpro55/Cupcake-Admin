# Structure

The layout copies the boilerplate (`system-design-journey/season-1/7.Frontend/1.The-Boilerplate`). On structure the boilerplate decides. Cupcake differs on purpose in five places:

- Styles are Tailwind class strings in `X.Styles.ts`, not `X.Styles.module.css`. The tokens stay in CSS `@theme`.
- No Redux: a page has no `X.Slice.ts` or `X.Saga.ts`. Filters and the page number live in the URL (knowledge.md).
- Where a boilerplate component convention breaks a Cupcake rule, Cupcake's rule stands: no `className` prop on molecules, required props in `components/`, `<NavLink>` instead of `<a href onClick>`, `satisfies Record<…>` in Styles.
- No header block (`Layer` / `Purpose` / `Used by` / `TODO`): a file starts with its imports. Comments and contracts follow coding.standards.md (Simplicity).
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

## Component folder

Every component and part is a folder:

```
<Name>/
  <Name>.Component.tsx   the JSX and its logic; className={styles.x} only
  <Name>.Styles.ts       export const styles = tw({ root: '...' }); tokens only, no hex, no arbitrary values
  <Name>.Types.ts        every props type, sub-components' too; required in components/, optional in parts and pages;
                         also a constant the component file can't export (react-refresh: a .tsx exports only components)
  <Name>.Tests.ts        unit tests; a marker (export {}) until a DOM test runner is chosen
  index.ts               the component and its types
```

A page folder has `<Name>.Layout.tsx` instead of `.Component.tsx`, plus `<Name>.Services.ts` (its data door) and `Parts/` (parts used only by this page). `Parts/` is flat: a part used only by another part of the same page sits beside it. `Parts/index.ts` starts with the comment "Parts used only by <Page>. A part needed by two pages moves to components/organisms."

A file the folder needs but has no content yet is a stub: `X.Types.ts` is `export {}`, `X.Styles.ts` is `tw({ root: '' })`, `X.Services.ts` is `export {}`.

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

## Where a component goes

1. One visual unit built from tokens (a button, a badge)? → `components/atoms/`
2. A few atoms working as one unit (a search box, pagination)? → `components/molecules/`
3. A layout with slots and no content of its own? → `components/templates/`
4. A section used by one page? → that page's `Parts/`
5. A section used by two or more pages? → `components/organisms/`
