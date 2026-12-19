# CupCake Dashboard — Design System & Component Rules

This file defines how UI is structured in this project. It follows **Zomato's Sushi design system** model of Atomic Design.

**Read this before creating, moving or editing any component.**

---

## 1. The five layers

```
atoms  →  molecules  →  organisms  →  templates  →  pages
```

Each layer is built only from the layers to its left. Nothing ever imports from a layer to its right.

| Layer         | What it is                                         | Example                                |
| ------------- | -------------------------------------------------- | -------------------------------------- |
| **Atoms**     | One visual unit built from tokens                  | Button, Badge                          |
| **Molecules** | A few atoms working as one unit                    | SearchBox, Pagination, Select, Popover |
| **Organisms** | A section of a screen used by 2+ pages             | UsersTable, StatusKey, Sidebar         |
| **Templates** | Content-free shapes with slots or placeholders     | AdminLayout, Panel, Modal              |
| **Pages**     | Template + organisms + parts + data, one per route | Users, Search, Dashboard               |

The tokens (colors, type, spacing, radius, shadows) sit under all five layers. See §3.

---

## 2. Import rules (who can import whom)

| Layer         | Can import                                                                                                                                    | Must NOT import                                                                    |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| **Atoms**     | `utils/`, `types/`                                                                                                                            | Every component layer                                                              |
| **Molecules** | Atoms, other molecules, `utils/`, `types/`                                                                                                    | Organisms, templates, pages, `mocks/`, hooks                                       |
| **Organisms** | Atoms, molecules, other organisms (`../X/X.Component`), `utils/`, `types/`, `assets/`                                                         | Templates, pages, `mocks/`, hooks, `config/` (app data arrives through props)      |
| **Templates** | Atoms, molecules, organisms, `utils/`, `types/`                                                                                               | Pages, `mocks/`. Content arrives through slots (`children`/props), never by import |
| **Pages**     | Its own `Parts/` and `X.Services.ts`, templates, organisms, molecules, atoms, `hooks/`, `utils/`, `types/`, `config/`, `routes/routes.config` | Other pages, `mocks/` (only `X.Services.ts` reads mocks)                           |

eslint-plugin-boundaries (`eslint.config.js`) and `pnpm check:structure` enforce this table.

**Golden rules:**

1. **Never import upward.** A molecule never imports an organism. A template never imports a page.
2. **Never import sideways across pages.** `pages/admin/Users` never imports from `pages/admin/Search`. If two pages need the same part, move it to `components/organisms/`.
3. **Only pages touch data.** Organisms, templates and molecules get data and callbacks as props. A page gets data through its `X.Services.ts`; when the API lands, the service calls `services/<domain>`, which uses `services/http`. Nothing else imports `@/mocks` or calls the API.
4. **Templates don't import their content.** A page puts organisms into a template's slots. For example, the page renders `UserEditForm` inside the `SidePanel` template. `UserEditForm` does not import `SidePanel`.

---

## 3. Foundations (tokens) and atoms

The **foundations** are design values, not components: colors, typography, spacing, icons, shadows and radius. They live in `src/styles/tokens/`, one file per group (`colors.css`, `theme.css`, `typography.css`, `spacing.css`, `radius.css`, `shadow.css`, `breakpoints.css`, `zIndex.css`): the raw palette (`colors.css`) and the layers (`zIndex.css`) as `:root` variables, every other group in Tailwind v4's `@theme inline static`. `src/index.css` reaches them through `src/styles/globals.css`.

In each `@theme` file, its reset (`--color-*: initial`, `--spacing-*: initial` …) comes first, above that group's values: a reset placed later wipes the tokens before it. `@import 'tailwindcss'` stays the first line of `src/index.css`. CSS isn't type-checked, so after editing a token file compare `pnpm build`'s CSS and the screenshots.

The **atoms** layer (`src/components/atoms/`) holds the smallest components built from those tokens: Button, Badge.

### Colors: two tiers

- **Primitive tokens** are raw shades on a 100-step scale (Sushi style): `orange-100` … `orange-900`, `grey-100` … `grey-900`, plus red, green and amber for statuses. The brand burnt orange is `orange-500`.
- **Semantic tokens** describe what a color is for: `--color-primary` → `orange-500`, `--color-text-muted` → `grey-600`, `--color-danger` → `red-500`.

**Components use semantic tokens only.** Never a primitive and never a raw hex. This is what lets a brand change or dark mode be a token edit instead of a find-and-replace.

**Why steps of 100:** you can insert a new shade later (`orange-150`) without renaming anything.

**Minimum semantic set:** primary, primary-subtle, background, surface, border, text, text-muted, danger, success, warning.

### Typography

Figtree. A small named scale (about 5–6 steps: page title, section title, body, small body, caption/label). Each step bundles size + line height + weight together.

### Spacing

One short list on a 4/8-point base, e.g. 2, 4, 6, 8, 12, 16, 24, 32. Every padding, margin and gap comes from this list.

### Icons

One icon library (lucide-react), imported only inside the `Icon` atom (`components/atoms/Icon`); lint bans it everywhere else. Components draw `<Icon name="…" size="sm | md | lg" />`, and `IconName` is the one list of names. A custom icon (`verified`) is drawn inside the atom too, never pasted into a component. The icon takes its parent's text colour; a colour or rotation of its own goes on a wrapping `<span>`.

### Shadows and radius

Two or three of each, named by purpose (card, dropdown, modal).

---

## 4. Molecules

The smallest real UI component: atoms combined into one piece that does one job.

**A component is a molecule if ALL of these hold:**

1. Built only from atoms, or from one or two other molecules in a small fixed combination.
2. **No business knowledge.** It doesn't know what a user, ban or transaction is. Text, values and callbacks come through props.
3. Could be used unchanged on any page.
4. No API calls and no shared state. At most tiny UI state of its own (e.g. "is open").

**Examples:** SearchBox, Pagination, Select, Popover, CheckboxGroup, ChoicePills, SegmentedControl, NavItem; planned: Input, Toggle, ShimmerBlock, FormField (label + input + error), SearchField (icon + input + clear), the dumb Dropdown (handles open/close/positioning; the caller supplies the body and decides what clicks do).

**Lives in:** `src/components/molecules/`

---

## 5. Organisms

A section of the screen: several molecules plus their own layout, forming a recognisable part of a page. Organisms can hold more state than molecules (expanded row, unapplied filters).

### Parts or organisms: count the pages

- **Used by one page → a part** in that page's `Parts/` (`pages/admin/Users/Parts/UserTools`). It may know business rules (statuses, the 19 to 99 age range).
- **Used by two or more pages → an organism** in `src/components/organisms/`. The change that adds the second page moves it.
- An organism's children are organisms too (UserRow, RowActions, UserDetails sit beside UsersTable): organisms have no `Parts/`.

**Why:** a part changes with its page and nothing else breaks; once two pages share it, it needs one home both can import.

---

## 6. Templates

**A template is a shape with no meaning of its own.** Either it has **slots** for content, or it is a **placeholder** for content that hasn't loaded yet.

**Test:** if it shows real content or knows about the business, it is **not** a template.

| Template         | Slots / shape                                                        |
| ---------------- | -------------------------------------------------------------------- |
| AdminLayout      | Sidebar + main area (`routes/RootLayout` fills it with `<Outlet />`) |
| ListPageTemplate | `controls` on top + `content` below (shared by Users and Search)     |
| Modal            | header, body, footer                                                 |
| SidePanel        | header, body, footer; slides over content                            |
| TableShimmer     | rows/columns matching DataTable, shown while loading                 |

**Lives in:** `src/components/templates/`

### Modal and SidePanel must handle (once, in the template)

- Render in a portal (so parent `overflow`/z-index can't clip it)
- Trap focus inside; return focus to the opener on close
- Close on Escape and overlay click (risky actions may disable overlay close)
- Lock page scroll behind it
- `role="dialog"`, `aria-modal="true"`, accessible label

### Shimmer rules

- Match the real layout's row heights and column widths exactly (no layout shift when data arrives).
- Show only after a short delay (~200–300ms) so fast responses don't flash a shimmer.
- Under `prefers-reduced-motion`, show static blocks with no animation.
- `aria-busy="true"` on the loading region; hide the blocks from screen readers.

### Building templates

Don't create a template from one screen. Build the pages first, see the shape they share, then extract the template. Responsive changes (when mobile designs arrive) should mostly land in templates.

---

## 7. Pages

A page = a template filled with organisms + real data. **One page per route.** It's the only layer that knows the route and where data comes from.

**A page does exactly four things:**

1. **Reads the URL:** filters, page number, IDs.
2. **Gets data** through its `X.Services.ts` (today `loadUsers()`, which returns mock rows). It never calls fetch directly.
3. **Picks what to show for each state:**
   - Loading → shimmer template
   - Error → error message + retry
   - Empty → "No users match these filters"
   - Success → the domain organism with data
4. **Fills the template's slots** with domain organisms.

**Rules:**

- **Pages stay thin.** No styling or layout of their own. Lots of JSX or Tailwind classes in a page means something should be an organism or template.
- **Filters and pagination live in the URL** (`/users?plan=gold&page=2`), so refresh, the back button and shared links all work. "Show results" writes to the URL; the page fetches from the URL.
- **Error ≠ empty.** Never show "No users" when the request failed.
- **Guard against stale responses** when filters change quickly (a query library handles this; hand-written fetching must cancel or ignore older requests).
- **Test with real content:** long names, wrapping cities, 0 results, the 100-result max.

**Lives in:** `src/components/pages/admin/<Name>/` (`<Name>.Layout.tsx`, `<Name>.Services.ts`, `Parts/`). Routes are mapped in `src/routes/`; paths come from `routes/routes.config.ts`.

---

## 8. Folder structure

```
src/
├── main.tsx              # renders <App />
├── App.tsx               # renders <AppRouter />
├── index.css             # Tailwind, the font, styles/globals.css
├── styles/
│   ├── globals.css       # @layer base, @utility popover-below
│   └── tokens/           # FOUNDATIONS: colors, theme, typography, spacing, radius, shadow, breakpoints, zIndex
├── components/
│   ├── atoms/            # Button, Badge
│   ├── molecules/        # SearchBox, Pagination, Select, Popover, CheckboxGroup, ChoicePills, SegmentedControl, NavItem
│   ├── organisms/        # used by 2+ pages: UsersTable, UserRow, RowActions, UserDetails, StatusKey, StatusDot, Sidebar
│   ├── templates/        # AdminLayout, Panel
│   └── pages/admin/
│       ├── Dashboard/
│       ├── Search/       # Search.Layout.tsx, Search.Services.ts, Parts/
│       └── Users/        # Users.Layout.tsx, Users.Services.ts, Parts/
├── routes/               # AppRouter, RootLayout, routes.config.ts
├── hooks/                # useUserFilters, useUsersUrlState
├── utils/                # ClassNames, Format, PageItems, UserFilters, UserStatus
├── config/               # nav.config.ts
├── types/                # user.types.ts
├── mocks/                # users.mock.ts, read only by X.Services.ts
└── assets/
```

`services/`, `context/`, `store/` and `test/` are created on first use.

**Placement rule:** a component starts in its page's `Parts/` and moves to `components/organisms/` when a **second** page needs it. Hooks always live in `hooks/useX/`, even when one page uses them: the boilerplate has no page-level hooks folder. Pure functions and their constants live in `utils/<Name>/`.

---

## 9. Checklist for every prompt / every new component

Before writing code:

1. **Check what exists.** Search `components/` (and the registry in §11) and the page's `Parts/` first. Reuse or extend before creating.
2. **Classify the layer** using the tests above:
   - Is it a value? → token
   - One visual unit? → atom
   - A few atoms as one unit, no business knowledge? → molecule
   - A section? → the page's `Parts/` (one page) or organism (2+ pages)
   - A content-free shape or placeholder? → template
   - A route? → page
3. **Put it in the right folder** for that layer.
4. **Check imports against Section 2.** No upward imports, no imports between pages, no data outside `X.Services.ts`.

While writing code:

5. **Only semantic tokens.** No raw hex, no primitive tokens in components, no arbitrary values (`p-[13px]`, `text-[15px]`). If a value is missing, propose a new token instead of hardcoding.
6. **Data comes in as props** (except in pages). Actions go out as callbacks.
7. **Handle all states** where data is shown: loading (shimmer), error, empty, success.
8. **Laptop-only CSS for now.** No responsive breakpoint classes until a mobile design exists. Mobile-safe choices (`min-h-dvh`) are fine.

If unsure which layer something belongs to, **stop and ask** instead of guessing.

---

## 10. Open decisions

- Dark mode: not planned yet, but semantic tokens are mandatory so it stays cheap later.
- Exact template rule to be confirmed with the senior (broad definition: Modal, SidePanel, Shimmer are templates).

---

## 11. Component registry

One row per component folder. `pnpm check:structure` fails a folder in `atoms/`, `molecules/`, `organisms/` or `templates/` that has no row here.

| Layer     | Name             | Purpose                                                   |
| --------- | ---------------- | --------------------------------------------------------- |
| atoms     | Button           | a button in one of the design system's looks              |
| atoms     | Badge            | small outlined pill with a short label                    |
| atoms     | Icon             | one icon by name, sm/md/lg, in its parent's colour        |
| molecules | CheckboxGroup    | checkboxes in two columns, pick many                      |
| molecules | ChoicePills      | row of round pills, pick one or Any                       |
| molecules | NavItem          | one sidebar link, highlighted while its page is open      |
| molecules | Pagination       | Prev, the page numbers getPageItems picks, Next           |
| molecules | Popover          | a native popover placed under its anchor                  |
| molecules | SearchBox        | text input with a search icon                             |
| molecules | SegmentedControl | row of toggle buttons on a track, exactly one pressed     |
| molecules | Select           | the browser's own dropdown, styled                        |
| organisms | Sidebar          | brand and the section links of the admin shell            |
| organisms | StatusKey        | legend of the user status colours                         |
| organisms | StatusDot        | the coloured dot for a user status                        |
| organisms | UsersTable       | the users table, one expanded row at a time               |
| organisms | UserRow          | one user's data row, plus its details row while open      |
| organisms | RowActions       | Edit button and the actions menu allowed for the status   |
| organisms | UserDetails      | the expanded details of one user                          |
| templates | AdminLayout      | shell with a fixed sidebar column and the page beside it  |
| templates | Panel            | white card with a header strip, a body and a footer strip |

| Page      | Path            | Layout      | Data                               | Parts                                          |
| --------- | --------------- | ----------- | ---------------------------------- | ---------------------------------------------- |
| Dashboard | admin/Dashboard | AdminLayout | none yet                           | none                                           |
| Search    | admin/Search    | AdminLayout | mock, through `Search.Services.ts` | SearchTypeSwitch, UserResults, SearchFilters   |
| Users     | admin/Users     | AdminLayout | mock, through `Users.Services.ts`  | StatusTabs, UserTools, AgePicker, FilterButton |
