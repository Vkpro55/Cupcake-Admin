# CupCake Dashboard — Design System & Component Rules

This file defines how UI is structured in this project. It follows **Zomato's Sushi design system** model of Atomic Design.

**Read this before creating, moving or editing any component.**

---

## 1. The five layers

```
atoms  →  molecules  →  organisms  →  templates  →  pages
```

Each layer is built only from the layers to its left. Nothing ever imports from a layer to its right.

| Layer         | What it is                                      | Example                                |
| ------------- | ----------------------------------------------- | -------------------------------------- |
| **Atoms**     | Design values, not components                   | `orange-500`, Figtree 14px, spacing 16 |
| **Molecules** | Single controls built from atoms                | Button, Input, StatusDot, Dropdown     |
| **Organisms** | Sections of a screen built from molecules       | DataTable, UsersTable, UsersFilterBar  |
| **Templates** | Content-free shapes with slots or placeholders  | DashboardLayout, Modal, TableShimmer   |
| **Pages**     | Template + organisms + real data, one per route | UsersPage, SearchPage                  |

---

## 2. Import rules (who can import whom)

| Layer                 | Can import                                                                 | Must NOT import                                                                                         |
| --------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| **Atoms**             | Nothing                                                                    | Everything                                                                                              |
| **Molecules**         | Atoms (tokens), icons, other molecules (small fixed combos only), `utils/` | Organisms, templates, pages, `services/`, data-fetching hooks                                           |
| **Generic organisms** | Atoms, molecules, other generic organisms, `utils/`                        | Domain organisms, templates, pages, `services/`                                                         |
| **Domain organisms**  | Atoms, molecules, generic organisms, other parts of the **same** feature   | Templates, pages, other features' parts, `services/`                                                    |
| **Templates**         | Atoms, molecules, generic organisms                                        | Domain organisms, pages, `services/`. Content arrives through slots (`children`/props), never by import |
| **Pages**             | Everything above + the feature's own hooks                                 | Other pages, other features' parts                                                                      |

**Golden rules:**

1. **Never import upward.** A molecule never imports an organism. A template never imports a page.
2. **Never import sideways across features.** `features/users/` never imports from `features/search/`. If two features need the same thing, move it down into `components/`.
3. **Only pages touch data.** Organisms, templates and molecules get data and callbacks as props. Pages fetch through hooks; hooks call `services/`. Nothing else calls the API.
4. **Templates don't import their content.** A page (or the feature) puts organisms into a template's slots. For example, the page renders `UserEditForm` inside the `SidePanel` template. `UserEditForm` does not import `SidePanel`.

---

## 3. Atoms (foundations)

In Sushi, **atoms are the foundations**, not components: colors, typography, spacing, icons, shadows and radius. They live in `src/styles/index.css` (Tailwind `@theme` in v4, or `tailwind.config` in v3).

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

One icon library, imported from one place only. No mixing libraries, no pasted SVGs inside components.

### Shadows and radius

Two or three of each, named by purpose (card, dropdown, modal).

---

## 4. Molecules

The smallest real UI component: atoms combined into one piece that does one job.

**A component is a molecule if ALL of these hold:**

1. Built only from atoms, or from one or two other molecules in a small fixed combination.
2. **No business knowledge.** It doesn't know what a user, ban or transaction is. Text, values and callbacks come through props.
3. Could be used unchanged in any feature.
4. No API calls and no shared state. At most tiny UI state of its own (e.g. "is open").

**Examples:** Button, Input, Checkbox, Toggle, Tag/Badge, StatusDot, ShimmerBlock, FormField (label + input + error), SearchField (icon + input + clear), the dumb Dropdown (handles open/close/positioning; the caller supplies the body and decides what clicks do).

**Lives in:** `src/components/molecules/`

---

## 5. Organisms

A section of the screen: several molecules plus their own layout, forming a recognisable part of a page. Organisms can hold more state than molecules (expanded row, unapplied filters).

### Two kinds — always decide which one

**Test:** _"If I deleted the Users feature tomorrow, would this still make sense?"_

- **Yes → generic organism.** A section shape that could show anything.
  - Examples: DataTable, Sidebar shell (nav items come from outside), Menu
  - Lives in: `src/components/organisms/`
- **No → domain organism.** Knows business rules.
  - Examples: UsersTable (uses DataTable, decides columns), UsersFilterBar, AgeFilter body (Exact/Range, 19–99), RowActionsMenu (status → allowed-actions logic), UserEditForm, ConfirmActionContent (reason box + confirm tick)
  - Lives in: `src/features/<feature>/parts/`

**Why split them:** generic organisms are built once and reused (Transactions and Matches will need DataTable). Product-rule changes stay inside the feature folder instead of leaking into shared code.

---

## 6. Templates

**A template is a shape with no meaning of its own.** Either it has **slots** for content, or it is a **placeholder** for content that hasn't loaded yet.

**Test:** if it shows real content or knows about the business, it is **not** a template.

| Template         | Slots / shape                                                     |
| ---------------- | ----------------------------------------------------------------- |
| DashboardLayout  | Sidebar + main area (React Router layout route with `<Outlet />`) |
| ListPageTemplate | `controls` on top + `content` below (shared by Users and Search)  |
| Modal            | header, body, footer                                              |
| SidePanel        | header, body, footer; slides over content                         |
| TableShimmer     | rows/columns matching DataTable, shown while loading              |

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
2. **Fetches data** through a feature hook (e.g. `useUsers(filters, page)`). It never calls axios directly.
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

**Lives in:** `src/features/<feature>/<Name>Page.tsx`. Routes are mapped in `src/app/`.

---

## 8. Folder structure

```
src/
├── app/                  # entry, providers, router (route → page)
├── styles/
│   └── index.css         # ATOMS: primitive + semantic tokens, type, spacing, radius, shadows
├── components/
│   ├── molecules/        # Button, Input, StatusDot, Dropdown, ShimmerBlock, FormField
│   ├── organisms/        # generic only: DataTable, Sidebar, Menu
│   └── templates/        # DashboardLayout, ListPageTemplate, Modal, SidePanel, TableShimmer
├── features/
│   ├── users/
│   │   ├── UsersPage.tsx
│   │   ├── UserDetailPage.tsx
│   │   ├── parts/        # domain organisms: UsersTable, UsersFilterBar, RowActionsMenu, UserEditForm
│   │   ├── hooks/        # useUsers, useUserActions
│   │   ├── api/          # users.service.ts (uses services/http)
│   │   └── users.types.ts
│   └── search/
│       ├── SearchPage.tsx
│       └── parts/ hooks/ api/
├── hooks/                # used by 2+ features only
├── services/             # http.ts (axios instance + interceptors), storage.ts
├── utils/                # pure helpers: date, format, array
└── types/                # shared types: ApiResponse, Pagination
```

Note: there is **no `components/atoms/` folder**. In the Sushi model atoms are tokens and live in `styles/index.css`.

**Placement rule:** code starts inside its feature. It moves to `components/` or `hooks/` only when a **second** feature needs it.

---

## 9. Checklist for every prompt / every new component

Before writing code:

1. **Check what exists.** Search `components/` and the feature's `parts/` first. Reuse or extend before creating.
2. **Classify the layer** using the tests above:
   - Is it a value? → atom (token)
   - One control, no business knowledge? → molecule
   - A section? → generic organism (survives deleting the feature) or domain organism (doesn't)
   - A content-free shape or placeholder? → template
   - A route? → page
3. **Put it in the right folder** for that layer.
4. **Check imports against Section 2.** No upward imports, no cross-feature imports, no API calls outside feature hooks.

While writing code:

5. **Only semantic tokens.** No raw hex, no primitive tokens in components, no arbitrary values (`p-[13px]`, `text-[15px]`). If a value is missing, propose a new token instead of hardcoding.
6. **Data comes in as props** (except in pages). Actions go out as callbacks.
7. **Handle all states** where data is shown: loading (shimmer), error, empty, success.
8. **Laptop-only CSS for now.** No responsive breakpoint classes until a mobile design exists. Mobile-safe choices (`min-h-dvh`) are fine.

If unsure which layer something belongs to, **stop and ask** instead of guessing.

---

## 10. Open decisions

- Tailwind version (v4 `@theme` vs v3 config): decides where tokens are written.
- Dark mode: not planned yet, but semantic tokens are mandatory so it stays cheap later.
- Exact template rule to be confirmed with the senior (broad definition: Modal, SidePanel, Shimmer are templates).
