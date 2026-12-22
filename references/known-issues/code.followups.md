# Code follow-ups

Open items in the code that are not runtime errors (those go in `runtime.issues.open.md`). One line each, with its file. Delete the line when the item is fixed.

- `src/components/organisms/RowActions/RowActions.Component.tsx`: Edit and the menu items do nothing yet. Wire them to the edit panel and the actions API.
- `src/components/organisms/UserDetails/UserDetails.Component.tsx`: shows only the fields `User` has. The design's swipe rate, photos, devices and email wait for the API.
- `src/components/organisms/UsersTable/UsersTable.Component.tsx`: no empty, loading or error state yet; they come with the users data hook.
- `src/components/pages/admin/Search/Search.Layout.tsx`: the search query and the `SearchFilters` picks filter nothing yet.
- `src/components/pages/admin/Users/Users.Layout.tsx`: rows ignore the filters and status tabs; `StatusTabs` doesn't read the pressed tab from the URL state.
- `src/components/pages/admin/*/*.Services.ts`: the three page services return mocks (Dashboard returns nothing). Call `services/<domain>` when the API lands. The users data hook then takes one page plus the total, clamps a stale page, keeps the old rows while loading and drops responses for a page that's no longer current.
- `src/types/user.types.ts`: `joinedOn` isn't checked. An invalid date makes `dateFormat.format` throw in UserRow and crashes the table; the API's zod schema must check it (a strict YYYY-MM-DD date).
- `src/**/*.Tests.ts`: 29 component and page Tests files are markers (`export {}`) until a DOM test runner is chosen.
