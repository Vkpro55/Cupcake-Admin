# Code follow-ups

Open items in the code that are not runtime errors (those go in `runtime.issues.open.md`). One line each, with its file. Delete the line when the item is fixed.

- `eslint.config.js:78`: `components/` is one `shared` boundaries element. Add one element per layer, so a molecule importing an organism fails lint.
- `src/features/users/parts/user-results/user-results.tsx:2`: the part imports `FAKE_USERS` itself. Data should come from the page.
- `src/components/organisms/UserDetails/UserDetails.Styles.ts:6,7,11`: three arbitrary values, the two `grid-cols-[repeat(auto-fit,...)]` and `grid-cols-[140px_minmax(0,1fr)]`. Make tokens, or ask the user.
- `src/utils/UserFilters/UserFilters.Utils.ts`: no tests for `filterLabel`, `isSameFilter`, `filterButtonState`, though `coding.standards.md` asks for them.
- `src/hooks/useUsersUrlState/useUsersUrlState.ts`: no tests for the URL parsing (`parseAge`, `parseAgeFilter`, `parseFilters`, `parsePage`), though `coding.standards.md` asks for them.
- `src/components/organisms/Sidebar/Sidebar.Component.tsx:9`: imports `NAV_ITEMS` itself instead of taking the items as a prop.
- `src/components/organisms/UserRow/UserRow.Component.tsx:31`: draws its own verified-badge SVG; `coding.standards.md` says icons come from one import point, never pasted SVGs.
- `src/`: icons are imported from `lucide-react` in each file (`Pagination`, `SearchBox`, `NavItem.Types`, `config/nav.config`, `filter-button`, `RowActions`); the standard asks for one icon import point.
- `src/components/atoms/Button/Button.Styles.ts:13`: a disabled primary button ("Show results") still darkens on hover: the variant uses `hover:`, not `enabled:hover:`.
- `src/components/molecules/Pagination/Pagination.Styles.ts:7`: the hover border (`line-strong`) differs from Button's secondary variant (`fg`). Ask the user before changing either.
