# Code follow-ups

Open items in the code that are not runtime errors (those go in `runtime.issues.open.md`). One line each, with its file. Delete the line when the item is fixed.

- `src/components/organisms/UserDetails/UserDetails.Styles.ts:6,7,11`: three arbitrary values, the two `grid-cols-[repeat(auto-fit,...)]` and `grid-cols-[140px_minmax(0,1fr)]`. Make tokens, or ask the user.
- `src/utils/UserFilters/UserFilters.Utils.ts`: no tests for `filterLabel`, `isSameFilter`, `filterButtonState`, though `coding.standards.md` asks for them.
- `src/hooks/useUsersUrlState/useUsersUrlState.ts`: no tests for the URL parsing (`parseAge`, `parseAgeFilter`, `parseFilters`, `parsePage`), though `coding.standards.md` asks for them.
- `src/components/organisms/Sidebar/Sidebar.Component.tsx:9`: imports `NAV_ITEMS` itself instead of taking the items as a prop.
- `src/components/organisms/UserRow/UserRow.Component.tsx:31`: draws its own verified-badge SVG; `coding.standards.md` says icons come from one import point, never pasted SVGs.
- `src/`: icons are imported from `lucide-react` in each file (`Pagination`, `SearchBox`, `NavItem.Types`, `config/nav.config`, `FilterButton`, `RowActions`); the standard asks for one icon import point.
- `src/components/atoms/Button/Button.Styles.ts:13`: a disabled primary button ("Show results") still darkens on hover: the variant uses `hover:`, not `enabled:hover:`.
- `src/components/molecules/Pagination/Pagination.Styles.ts:7`: the hover border (`line-strong`) differs from Button's secondary variant (`fg`). Ask the user before changing either.
- `src/components/organisms/RowActions/RowActions.Component.tsx:45`: Edit and the menu items do nothing yet. Wire them to the edit panel and the actions API.
- `src/components/pages/admin/Search/Search.Layout.tsx`: the search query and the `SearchFilters` picks filter nothing yet.
- `src/components/pages/admin/Users/Users.Layout.tsx`: rows ignore the filters and status tabs; `StatusTabs` doesn't read the pressed tab from the URL state.
- `src/components/pages/admin/*/*.Services.ts`: the three page services return mocks (Dashboard returns nothing). Call `services/<domain>` when the API lands.
- `src/**/*.Tests.ts`: 29 component and page Tests files are markers (`export {}`) until a DOM test runner is chosen.
