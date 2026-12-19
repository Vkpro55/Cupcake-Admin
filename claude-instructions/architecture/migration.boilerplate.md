# Migration plan: copy the boilerplate structure

Status: done 2026-12-19, batches 1 to 13 on `refactor/src-structure`; section 7 lists where the run differs from this plan. Approved 2026-12-19. Every NEEDS USER OK item is decided: OK-2 and OK-7 changed as written below, the others approved as proposed (OK-10: the full token split; OK-17: registry table in `design.system.md`). Batches run in order, one commit each.
Source: `system-design-journey/season-1/7.Frontend/1.The-Boilerplate` (read-only), called "the boilerplate" below.
Decision (user, 2026-12-19): Cupcake copies the boilerplate's folders, file names (`Name.Role.ext`, PascalCase) and content conventions. Where it can't be copied literally, the boilerplate's `docs/architecture-verdict.md` decides:

| Topic  | Ruling                                                                                                    |
| ------ | --------------------------------------------------------------------------------------------------------- |
| Styles | Tailwind stays: `X.Styles.ts` (verdict Path 1), not `X.Styles.module.css`                                 |
| Tokens | stay in CSS `@theme` (Tailwind v4 reads CSS), moved into `src/styles/`                                    |
| Redux  | none: a page without state drops `X.Slice.ts` and `X.Saga.ts` (boilerplate `docs/02-folder-structure.md`) |

Read for this plan: boilerplate docs 01–05, 09, 13, decisions 0001/0002/0004, `architecture-verdict.md`, `scripts/check-structure.mjs`, `pages/customer/Catalog/ProductList/`, `atoms/Badge`, `atoms/Button`, `molecules/Pagination`, `organisms/Sidebar`, `templates/AdminLayout`, `routes/`, `mocks/`, `types/`, `hooks/usePagination/`, plus `App.tsx`, `main.tsx`, `index.css`, `config/`, `utils/ClassNames`, an admin page with `Parts/`.

Items marked **NEEDS USER OK** are proposals, not decisions. Section 2 lists them all.

## 1. File map

Paths are relative to `src/`. Counts: **119 files today → 199 files after**. Of the 119, 117 get a target in 1a (two of them, `filters.ts` and `index.css`, split; their other halves are counted in 1b) and 2 are deleted. 1b lists the 82 new files.

### 1a. Every current file

**Entry, router, config, assets, CSS, utils**

| Current                      | Target                                       | Note                                                                |
| ---------------------------- | -------------------------------------------- | ------------------------------------------------------------------- |
| `app/main.tsx`               | `main.tsx`                                   | renders `<App />`; `RouterProvider` moves to AppRouter (OK-7)       |
| `app/router.tsx`             | `routes/AppRouter.tsx`                       | exports only the `AppRouter` component; `router` stays module-local |
| `app/routes/root-layout.tsx` | `routes/RootLayout.tsx`                      | OK-7                                                                |
| `config/paths.ts`            | `routes/routes.config.ts`                    | OK-7                                                                |
| `config/nav.ts`              | `config/nav.config.ts`                       | OK-7                                                                |
| `assets/logo.svg`            | `assets/logo.svg`                            | stays                                                               |
| `index.css`                  | `index.css` (imports only) + `styles/` files | split, see 1b and OK-10                                             |
| `utils/class-names.ts`       | `utils/ClassNames/ClassNames.Utils.ts`       | `cx` and `tw`; boilerplate has the same folder                      |

**`components/molecules/` → `atoms/` and `molecules/`**

| Current                                                              | Target                                                                 | Note                                       |
| -------------------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------ |
| `components/molecules/badge/badge.tsx`                               | `components/atoms/Badge/Badge.Component.tsx`                           |                                            |
| `components/molecules/badge/badge.styles.ts`                         | `components/atoms/Badge/Badge.Styles.ts`                               |                                            |
| `components/molecules/badge/badge.types.ts`                          | `components/atoms/Badge/Badge.Types.ts`                                |                                            |
| `components/molecules/badge/index.ts`                                | `components/atoms/Badge/index.ts`                                      |                                            |
| `components/molecules/button/button.tsx`                             | `components/atoms/Button/Button.Component.tsx`                         |                                            |
| `components/molecules/button/button.styles.ts`                       | `components/atoms/Button/Button.Styles.ts`                             |                                            |
| `components/molecules/button/button.types.ts`                        | `components/atoms/Button/Button.Types.ts`                              |                                            |
| `components/molecules/button/index.ts`                               | `components/atoms/Button/index.ts`                                     |                                            |
| `components/molecules/checkbox-group/checkbox-group.tsx`             | `components/molecules/CheckboxGroup/CheckboxGroup.Component.tsx`       |                                            |
| `components/molecules/checkbox-group/checkbox-group.styles.ts`       | `components/molecules/CheckboxGroup/CheckboxGroup.Styles.ts`           |                                            |
| `components/molecules/checkbox-group/checkbox-group.types.ts`        | `components/molecules/CheckboxGroup/CheckboxGroup.Types.ts`            |                                            |
| `components/molecules/checkbox-group/index.ts`                       | `components/molecules/CheckboxGroup/index.ts`                          |                                            |
| `components/molecules/choice-pills/choice-pills.tsx`                 | `components/molecules/ChoicePills/ChoicePills.Component.tsx`           |                                            |
| `components/molecules/choice-pills/choice-pills.styles.ts`           | `components/molecules/ChoicePills/ChoicePills.Styles.ts`               |                                            |
| `components/molecules/choice-pills/choice-pills.types.ts`            | `components/molecules/ChoicePills/ChoicePills.Types.ts`                |                                            |
| `components/molecules/choice-pills/index.ts`                         | `components/molecules/ChoicePills/index.ts`                            |                                            |
| `components/molecules/index.ts`                                      | `components/molecules/index.ts`                                        | drops Badge, Button; `export *` per folder |
| `components/molecules/nav-item/nav-item.tsx`                         | `components/molecules/NavItem/NavItem.Component.tsx`                   |                                            |
| `components/molecules/nav-item/nav-item.styles.ts`                   | `components/molecules/NavItem/NavItem.Styles.ts`                       |                                            |
| `components/molecules/nav-item/nav-item.types.ts`                    | `components/molecules/NavItem/NavItem.Types.ts`                        |                                            |
| `components/molecules/nav-item/index.ts`                             | `components/molecules/NavItem/index.ts`                                |                                            |
| `components/molecules/pagination/pagination.tsx`                     | `components/molecules/Pagination/Pagination.Component.tsx`             | case-only folder rename                    |
| `components/molecules/pagination/pagination.styles.ts`               | `components/molecules/Pagination/Pagination.Styles.ts`                 |                                            |
| `components/molecules/pagination/pagination.types.ts`                | `components/molecules/Pagination/Pagination.Types.ts`                  |                                            |
| `components/molecules/pagination/index.ts`                           | `components/molecules/Pagination/index.ts`                             |                                            |
| `components/molecules/pagination/page-items.ts`                      | `utils/PageItems/PageItems.Utils.ts`                                   | OK-6                                       |
| `components/molecules/pagination/page-items.test.ts`                 | `utils/PageItems/PageItems.Tests.ts`                                   | OK-6; the only real test today             |
| `components/molecules/popover/popover.tsx`                           | `components/molecules/Popover/Popover.Component.tsx`                   | case-only folder rename                    |
| `components/molecules/popover/popover.styles.ts`                     | `components/molecules/Popover/Popover.Styles.ts`                       |                                            |
| `components/molecules/popover/popover.types.ts`                      | `components/molecules/Popover/Popover.Types.ts`                        |                                            |
| `components/molecules/popover/index.ts`                              | `components/molecules/Popover/index.ts`                                |                                            |
| `components/molecules/search-box/search-box.tsx`                     | `components/molecules/SearchBox/SearchBox.Component.tsx`               |                                            |
| `components/molecules/search-box/search-box.styles.ts`               | `components/molecules/SearchBox/SearchBox.Styles.ts`                   |                                            |
| `components/molecules/search-box/search-box.types.ts`                | `components/molecules/SearchBox/SearchBox.Types.ts`                    |                                            |
| `components/molecules/search-box/index.ts`                           | `components/molecules/SearchBox/index.ts`                              |                                            |
| `components/molecules/segmented-control/segmented-control.tsx`       | `components/molecules/SegmentedControl/SegmentedControl.Component.tsx` |                                            |
| `components/molecules/segmented-control/segmented-control.styles.ts` | `components/molecules/SegmentedControl/SegmentedControl.Styles.ts`     |                                            |
| `components/molecules/segmented-control/segmented-control.types.ts`  | `components/molecules/SegmentedControl/SegmentedControl.Types.ts`      |                                            |
| `components/molecules/segmented-control/index.ts`                    | `components/molecules/SegmentedControl/index.ts`                       |                                            |
| `components/molecules/select/select.tsx`                             | `components/molecules/Select/Select.Component.tsx`                     | case-only folder rename                    |
| `components/molecules/select/select.styles.ts`                       | `components/molecules/Select/Select.Styles.ts`                         |                                            |
| `components/molecules/select/select.types.ts`                        | `components/molecules/Select/Select.Types.ts`                          |                                            |
| `components/molecules/select/index.ts`                               | `components/molecules/Select/index.ts`                                 |                                            |

**`components/organisms/`, `components/templates/`**

| Current                                                            | Target                                                       | Note                                        |
| ------------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------- |
| `components/organisms/index.ts`                                    | `components/organisms/index.ts`                              | adds the six shared parts below             |
| `components/organisms/sidebar/sidebar.tsx`                         | `components/organisms/Sidebar/Sidebar.Component.tsx`         | case-only folder rename                     |
| `components/organisms/sidebar/sidebar.styles.ts`                   | `components/organisms/Sidebar/Sidebar.Styles.ts`             |                                             |
| `components/organisms/sidebar/index.ts`                            | `components/organisms/Sidebar/index.ts`                      |                                             |
| `components/templates/index.ts`                                    | `components/templates/index.ts`                              |                                             |
| `components/templates/dashboard-layout/dashboard-layout.tsx`       | `components/templates/AdminLayout/AdminLayout.Component.tsx` | renamed component                           |
| `components/templates/dashboard-layout/dashboard-layout.styles.ts` | `components/templates/AdminLayout/AdminLayout.Styles.ts`     |                                             |
| `components/templates/dashboard-layout/dashboard-layout.types.ts`  | `components/templates/AdminLayout/AdminLayout.Types.ts`      | `DashboardLayoutProps` → `AdminLayoutProps` |
| `components/templates/dashboard-layout/index.ts`                   | `components/templates/AdminLayout/index.ts`                  |                                             |
| `components/templates/panel/panel.tsx`                             | `components/templates/Panel/Panel.Component.tsx`             | case-only folder rename                     |
| `components/templates/panel/panel.styles.ts`                       | `components/templates/Panel/Panel.Styles.ts`                 |                                             |
| `components/templates/panel/panel.types.ts`                        | `components/templates/Panel/Panel.Types.ts`                  |                                             |
| `components/templates/panel/index.ts`                              | `components/templates/Panel/index.ts`                        |                                             |

**`features/overview/` → Dashboard page**

| Current                                             | Target                                                  | Note                               |
| --------------------------------------------------- | ------------------------------------------------------- | ---------------------------------- |
| `features/overview/index.ts`                        | deleted                                                 | `pages/admin/index.ts` replaces it |
| `features/overview/overview-page/index.ts`          | `components/pages/admin/Dashboard/index.ts`             |                                    |
| `features/overview/overview-page/overview-page.tsx` | `components/pages/admin/Dashboard/Dashboard.Layout.tsx` | `OverviewPage` → `Dashboard`       |

**`features/users/` shared files**

| Current                                       | Target                                                             | Note                               |
| --------------------------------------------- | ------------------------------------------------------------------ | ---------------------------------- |
| `features/users/index.ts`                     | deleted                                                            | `pages/admin/index.ts` replaces it |
| `features/users/user.ts`                      | `types/user.types.ts`                                              |                                    |
| `features/users/fake-users.ts`                | `mocks/users.mock.ts`                                              | read only by page `X.Services.ts`  |
| `features/users/filters.ts`                   | `utils/UserFilters/UserFilters.Config.ts` + `UserFilters.Utils.ts` | split, OK-1                        |
| `features/users/statuses.ts`                  | `utils/UserStatus/UserStatus.Config.ts`                            | OK-2                               |
| `features/users/user-format.ts`               | `utils/Format/Format.Utils.ts`                                     | OK-12 (name)                       |
| `features/users/hooks/use-user-filters.ts`    | `hooks/useUserFilters/useUserFilters.ts`                           |                                    |
| `features/users/hooks/use-users-url-state.ts` | `hooks/useUsersUrlState/useUsersUrlState.ts`                       |                                    |

**`features/users/` pages**

| Current                                                      | Target                                            | Note                                                       |
| ------------------------------------------------------------ | ------------------------------------------------- | ---------------------------------------------------------- |
| `features/users/user-page/user-page.tsx`                     | `components/pages/admin/Users/Users.Layout.tsx`   | `UserPage` → `Users`; reads rows from `Users.Services.ts`  |
| `features/users/user-page/index.ts`                          | `components/pages/admin/Users/index.ts`           |                                                            |
| `features/users/user-search-page/user-search-page.tsx`       | `components/pages/admin/Search/Search.Layout.tsx` | `UserSearchPage` → `Search`; passes `users` to UserResults |
| `features/users/user-search-page/user-search-page.styles.ts` | `components/pages/admin/Search/Search.Styles.ts`  |                                                            |
| `features/users/user-search-page/index.ts`                   | `components/pages/admin/Search/index.ts`          |                                                            |

**`features/users/parts/`**, placed by who uses them (import graph read 2026-12-19):

- Users only: StatusTabs, UserTools, and AgePicker + FilterButton (used by UserTools).
- Search only: SearchTypeSwitch, UserResults, and SearchFilters (used by UserResults).
- Both pages: StatusKey and UsersTable (Search reaches them through UserResults), so they and their children UserRow, RowActions, UserDetails, StatusDot go to `organisms/` (OK-3).

| Current                                                                | Target                                                                                                |
| ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `features/users/parts/status-tabs/status-tabs.tsx`                     | `components/pages/admin/Users/Parts/StatusTabs/StatusTabs.Component.tsx`                              |
| `features/users/parts/status-tabs/index.ts`                            | `components/pages/admin/Users/Parts/StatusTabs/index.ts`                                              |
| `features/users/parts/user-tools/user-tools.tsx`                       | `components/pages/admin/Users/Parts/UserTools/UserTools.Component.tsx`                                |
| `features/users/parts/user-tools/user-tools.styles.ts`                 | `components/pages/admin/Users/Parts/UserTools/UserTools.Styles.ts`                                    |
| `features/users/parts/user-tools/index.ts`                             | `components/pages/admin/Users/Parts/UserTools/index.ts`                                               |
| `features/users/parts/age-picker/age-picker.tsx`                       | `components/pages/admin/Users/Parts/AgePicker/AgePicker.Component.tsx`                                |
| `features/users/parts/age-picker/age-picker.styles.ts`                 | `components/pages/admin/Users/Parts/AgePicker/AgePicker.Styles.ts`                                    |
| `features/users/parts/age-picker/index.ts`                             | `components/pages/admin/Users/Parts/AgePicker/index.ts`                                               |
| `features/users/parts/filter-button/filter-button.tsx`                 | `components/pages/admin/Users/Parts/FilterButton/FilterButton.Component.tsx`                          |
| `features/users/parts/filter-button/filter-button.styles.ts`           | `components/pages/admin/Users/Parts/FilterButton/FilterButton.Styles.ts`                              |
| `features/users/parts/filter-button/index.ts`                          | `components/pages/admin/Users/Parts/FilterButton/index.ts`                                            |
| `features/users/parts/search-type-switch/search-type-switch.tsx`       | `components/pages/admin/Search/Parts/SearchTypeSwitch/SearchTypeSwitch.Component.tsx`                 |
| `features/users/parts/search-type-switch/search-type-switch.styles.ts` | `components/pages/admin/Search/Parts/SearchTypeSwitch/SearchTypeSwitch.Styles.ts`                     |
| `features/users/parts/search-type-switch/search-types.ts`              | `components/pages/admin/Search/Parts/SearchTypeSwitch/SearchTypeSwitch.Types.ts` (OK-5)               |
| `features/users/parts/search-type-switch/index.ts`                     | `components/pages/admin/Search/Parts/SearchTypeSwitch/index.ts`                                       |
| `features/users/parts/user-results/user-results.tsx`                   | `components/pages/admin/Search/Parts/UserResults/UserResults.Component.tsx` (takes `users` as a prop) |
| `features/users/parts/user-results/user-results.styles.ts`             | `components/pages/admin/Search/Parts/UserResults/UserResults.Styles.ts`                               |
| `features/users/parts/user-results/index.ts`                           | `components/pages/admin/Search/Parts/UserResults/index.ts`                                            |
| `features/users/parts/search-filters/search-filters.tsx`               | `components/pages/admin/Search/Parts/SearchFilters/SearchFilters.Component.tsx`                       |
| `features/users/parts/search-filters/search-filters.styles.ts`         | `components/pages/admin/Search/Parts/SearchFilters/SearchFilters.Styles.ts`                           |
| `features/users/parts/search-filters/index.ts`                         | `components/pages/admin/Search/Parts/SearchFilters/index.ts`                                          |
| `features/users/parts/status-key/status-key.tsx`                       | `components/organisms/StatusKey/StatusKey.Component.tsx`                                              |
| `features/users/parts/status-key/status-key.styles.ts`                 | `components/organisms/StatusKey/StatusKey.Styles.ts`                                                  |
| `features/users/parts/status-key/index.ts`                             | `components/organisms/StatusKey/index.ts`                                                             |
| `features/users/parts/users-table/users-table.tsx`                     | `components/organisms/UsersTable/UsersTable.Component.tsx`                                            |
| `features/users/parts/users-table/users-table.styles.ts`               | `components/organisms/UsersTable/UsersTable.Styles.ts`                                                |
| `features/users/parts/users-table/index.ts`                            | `components/organisms/UsersTable/index.ts`                                                            |
| `features/users/parts/user-row/user-row.tsx`                           | `components/organisms/UserRow/UserRow.Component.tsx`                                                  |
| `features/users/parts/user-row/user-row.styles.ts`                     | `components/organisms/UserRow/UserRow.Styles.ts`                                                      |
| `features/users/parts/user-row/index.ts`                               | `components/organisms/UserRow/index.ts`                                                               |
| `features/users/parts/row-actions/row-actions.tsx`                     | `components/organisms/RowActions/RowActions.Component.tsx`                                            |
| `features/users/parts/row-actions/row-actions.styles.ts`               | `components/organisms/RowActions/RowActions.Styles.ts`                                                |
| `features/users/parts/row-actions/index.ts`                            | `components/organisms/RowActions/index.ts`                                                            |
| `features/users/parts/user-details/user-details.tsx`                   | `components/organisms/UserDetails/UserDetails.Component.tsx`                                          |
| `features/users/parts/user-details/user-details.styles.ts`             | `components/organisms/UserDetails/UserDetails.Styles.ts`                                              |
| `features/users/parts/user-details/index.ts`                           | `components/organisms/UserDetails/index.ts`                                                           |
| `features/users/parts/status-dot/status-dot.tsx`                       | `components/organisms/StatusDot/StatusDot.Component.tsx`                                              |
| `features/users/parts/status-dot/status-dot.styles.ts`                 | `components/organisms/StatusDot/StatusDot.Styles.ts`                                                  |
| `features/users/parts/status-dot/index.ts`                             | `components/organisms/StatusDot/index.ts`                                                             |

Afterwards `src/app/` and `src/features/` no longer exist.

### 1b. New files (80)

"Stub" = a file the convention requires but that has nothing to hold yet (OK-11). "Marker" = the boilerplate's test marker: header comment plus `export {}`.

| Where                                    | New files                                                                                                                                                                                                                                                                                                                                | Count |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----- |
| `components/atoms/`                      | `index.ts`; `Badge/Badge.Tests.ts`, `Button/Button.Tests.ts` (markers)                                                                                                                                                                                                                                                                   | 3     |
| `components/molecules/`                  | `X.Tests.ts` marker in CheckboxGroup, ChoicePills, NavItem, Pagination, Popover, SearchBox, SegmentedControl, Select                                                                                                                                                                                                                     | 8     |
| `components/organisms/`                  | `Sidebar.Types.ts` (stub), `Sidebar.Tests.ts`; for StatusKey, UsersTable, UserRow, RowActions, UserDetails, StatusDot: `X.Types.ts` (props moved out of the component; StatusKey's is a stub) + `X.Tests.ts`                                                                                                                             | 14    |
| `components/templates/`                  | `AdminLayout.Tests.ts`, `Panel.Tests.ts`                                                                                                                                                                                                                                                                                                 | 2     |
| `components/pages/admin/`                | `index.ts` (area barrel, as the boilerplate's `pages/admin/index.ts`)                                                                                                                                                                                                                                                                    | 1     |
| `components/pages/admin/Users/`          | `Users.Services.ts`, `Users.Types.ts` (stub), `Users.Styles.ts` (stub), `Users.Tests.ts`, `Parts/index.ts`; `StatusTabs.Styles.ts` (stub), `StatusTabs.Types.ts` (stub), `StatusTabs.Tests.ts`; `UserTools.Types.ts`, `UserTools.Tests.ts`; `AgePicker.Types.ts`, `AgePicker.Tests.ts`; `FilterButton.Types.ts`, `FilterButton.Tests.ts` | 14    |
| `components/pages/admin/Search/`         | `Search.Services.ts`, `Search.Types.ts` (stub), `Search.Tests.ts`, `Parts/index.ts`; `SearchTypeSwitch.Tests.ts`; `UserResults.Types.ts`, `UserResults.Tests.ts`; `SearchFilters.Types.ts` (stub), `SearchFilters.Tests.ts`                                                                                                              | 9     |
| `components/pages/admin/Dashboard/`      | `Dashboard.Services.ts` (marker), `Dashboard.Types.ts` (stub), `Dashboard.Styles.ts` (stub), `Dashboard.Tests.ts`, `Parts/index.ts`                                                                                                                                                                                                      | 5     |
| `routes/`, `config/`, `mocks/`, `types/` | `App.tsx` (renders `<AppRouter />`, OK-7); `routes/index.ts`, `config/index.ts`, `mocks/index.ts`, `types/index.ts`                                                                                                                                                                                                                      | 5     |
| `hooks/`                                 | `index.ts`, `useUserFilters/index.ts`, `useUsersUrlState/index.ts`                                                                                                                                                                                                                                                                       | 3     |
| `utils/`                                 | `index.ts`; `index.ts` in ClassNames, Format, PageItems, UserFilters, UserStatus; `UserFilters/UserFilters.Utils.ts` (second half of the split); `UserFilters/UserFilters.Tests.ts` (marker; real tests are an open follow-up)                                                                                                           | 8     |
| `styles/`                                | `globals.css`; `tokens/index.css`, `tokens/colors.css`, `theme.css`, `typography.css`, `spacing.css`, `radius.css`, `shadow.css`, `breakpoints.css`, `zIndex.css` (OK-10)                                                                                                                                                                | 10    |

### 1c. Content conventions copied from the boilerplate

| File                                                             | Convention                                                                                                                                                                              |
| ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `X.Component.tsx`, `X.Layout.tsx`, `X.Services.ts`, `X.Tests.ts` | starts with the header block: `/**` ` * Layer: <layer> > <Name or area/Name>` ` * Purpose: …` ` * Used by: …` ` * TODO: …` ` */`. Tests use `Layer: tests`, `Purpose: unit tests for X` |
| `X.Styles.ts`                                                    | first line `// Tokens only. No hex, no arbitrary values.` (the boilerplate's CSS line, adapted), then `export const styles = tw({ root: … })`                                           |
| `X.Types.ts`                                                     | every prop type, including private sub-component props (`AgeSelectProps`, `FilterPanelProps`, `FilterGroupProps`): the review checklist fails inline props                              |
| `index.ts` in a folder                                           | `export { X } from './X.Component'` (or `./X.Layout`) plus `export type { … } from './X.Types'`                                                                                         |
| layer barrel (`atoms/index.ts` …)                                | `export * from './X'`, one line per folder                                                                                                                                              |
| `Parts/index.ts`                                                 | the boilerplate comment "Parts used only by <Page>. A part needed by two pages moves to components/organisms." plus exports (or `export {}` when empty)                                 |
| `X.Services.ts`                                                  | the page's data door: `loadUsers(): User[]` returns the mock rows. Layout and Parts never import `@/mocks`                                                                              |
| imports                                                          | `@/` across folders through the layer barrel; `./X.Types` inside a folder; a sibling in the same layer through `../Sibling/Sibling.Component` (OK-14)                                   |

## 2. NEEDS USER OK

Each item: the proposal, the boilerplate rule it follows, the main cost.

1. **`filters.ts` → `utils/UserFilters/`**, split by role: `UserFilters.Config.ts` holds the constants and the types made from them (`PLANS`…`FILTER_TITLES`, `Plan`, `Gender`, `City`, `AgeFilter`, `UserFilters`, `FilterKey`, `FilterButtonState`); `UserFilters.Utils.ts` holds `filterLabel`, `isSameFilter`, `filterButtonState` and their helpers. Rule: 0002 "shared logic → `hooks` or `utils`"; 05 names `X.Utils.ts` and `X.Config.ts` ("util config"). Cost: business rules in `utils/`, which the boilerplate describes with generic examples (Date, Format); `UserFilters.Utils.ts` must import `./UserFilters.Config.ts` with the extension (gotcha 3).
2. **`statuses.ts` → `utils/UserStatus/UserStatus.Config.ts`** (decided: same pattern as UserFilters; the plan first proposed `config/user-status.config.ts`). Rule: 05 "util config `X.Config.ts`"; both user-rule files live under `utils/`. Cost: a util folder with a Config file and no Utils file, since statuses have no functions.
3. **The children of a shared organism become organisms too**: UserRow, RowActions, UserDetails, StatusDot get their own `organisms/` folders, though only UsersTable or StatusKey uses them. Rule: 0001 lets an organism import other organisms; organisms have no `Parts/`; the structure script rejects a second `.Component.tsx` whose prefix doesn't match the folder. Cost: four organisms that no page uses directly.
4. **A part used only by another part of the same page sits flat in that page's `Parts/`**: `Users/Parts/AgePicker`, `Users/Parts/FilterButton`, `Search/Parts/SearchFilters`. Rule: 0002 "parts used by one page only stay in `pages/<Name>/Parts/`"; the boilerplate shows no nesting. Cost: none beyond a flat list.
5. **`search-types.ts` → `SearchTypeSwitch.Types.ts`** (the `SEARCH_TYPES` array and `SearchType`). Rule: none exact; `Types` is the role for shapes, and the type is derived from the array. It can't sit in `Search.Layout.tsx` (as `PRICE_BANDS` does in ProductList) because the part would then import the page: a cycle. Cost: one runtime constant in a `Types` file.
6. **`page-items.ts` → `utils/PageItems/PageItems.Utils.ts`**, test beside it. Rule: a component folder holds only Component/Styles/Types/Tests/index; 0002 puts shared logic in `utils`. Not `hooks/usePagination`: it holds no state. Cost: a util used by one molecule.
7. **`routes/` holds the router, the shell and the paths, and `App.tsx` stays** (decided: the plan first proposed no `App.tsx`): `main.tsx` renders `<App />` as the boilerplate's does; `App.tsx` renders `<AppRouter />`; `routes/AppRouter.tsx` exports only the `AppRouter` component, which renders `RouterProvider`; `routes/RootLayout.tsx` (AdminLayout + Sidebar + `<Outlet />`); `routes/routes.config.ts` (the `paths` object); `config/nav.config.ts`. Rule: the boilerplate's `main.tsx` → `App.tsx`, and its `routes/` holds components (`AppRouter.tsx`, `ProtectedRoute.tsx`) and `routes.config.ts`.
8. **Pages import molecules and atoms directly** (`Users.Layout` uses Pagination). Rule: the boilerplate's built ProductList does this, although 0001 lists only templates, organisms and Services for pages (see 6, contradiction c).
9. **The Dashboard page gets `Dashboard.Services.ts` as a marker** (header + `export {}`): it has no data yet. Rule: the boilerplate's Slice/Saga markers.
10. **Tokens split by the boilerplate's file names**: `styles/tokens/colors.css` (the `:root` raw palette), `theme.css` (semantic colours, the `--color-*: initial` reset, motion), `typography.css`, `spacing.css`, `radius.css`, `shadow.css`, `breakpoints.css`, `zIndex.css` (the `:root` layers), `tokens/index.css` importing them in that order; `styles/globals.css` gets `@layer base` and `@utility popover-below`; `src/index.css` keeps only `@import 'tailwindcss'`, the font and `./styles/globals.css`. Rule: 03 file list; verdict "tokens in `@theme`". Cost: eight `@theme inline static` blocks instead of one (gotcha 5). Cheaper option: only `colors.css` + `theme.css`.
11. **Files the convention requires but that are empty get stubs**: `X.Types.ts` with `export {}` for prop-less components (Sidebar, StatusKey, StatusTabs, SearchFilters, three pages), `X.Styles.ts` with `tw({ root: '' })` for StatusTabs, Users, Dashboard. Rule: the boilerplate's own markers; its structure script fails a folder without a Styles file. Cost: 10 files with no content.
12. **Util names**: `user-format.ts` → `utils/Format/` (the boilerplate's existing name), not `utils/UserFormat/`.
13. **Boilerplate folders Cupcake doesn't use yet** (`services/`, `context/`, `store/`, `test/`) are not created; CLAUDE.md lists them as "created on first use". Rule: verdict "every folder has an `index.ts`" versus an empty folder. Cost: the tree differs until each is needed.
14. **A sibling in the same layer is imported by relative path to its Component file** (`'../UserRow/UserRow.Component'`), copying the boilerplate's `KpiRow`; never through the layer's own barrel. Rule: the boilerplate's code, against its own 05 ("relative only inside one component folder"). Cost: none; the barrel would create a cycle (gotcha 4).
15. **Boilerplate content conventions that contradict a Cupcake rule keep Cupcake's rule** until you overturn it: no `className` prop on molecules (knowledge.md); required props in `components/` (CLAUDE.md), where the boilerplate makes all props optional with defaults; `<NavLink>`, never `<a href onClick>` as the boilerplate's Sidebar does; `satisfies Record<Variant, string>` in Styles (see contradiction k).
16. **Header block vs coding.standards.md**: the block is required, so "comments explain why, never what" gets an exception for it. The `TODO:` line points to `code.followups.md` or says `none`, so follow-ups stay in one list; exported functions in `X.Services.ts` keep their JSDoc contract under the header.
17. **The structure check's registry**: the boilerplate fails a component folder that has no row in `docs/04-components.md`. Proposal: a "Component registry" table (layer, name, purpose) in `design.system.md`, and the script reads that. Alternative: leave it out, which the script already does when the file is missing.

## 3. Outside `src/`

### 3a. `eslint.config.js` (boundaries)

Today: elements `app`, `feature`, `shared` (where `src/components` is one element). Target elements and what each may import. eslint-plugin-boundaries@7.4.5 has file-mode elements and `importKind` (both in its `dist/`); read jsboundaries.dev for the exact syntax when writing it. List `page-services` before `page`, since the first matching element wins.

| Element         | Pattern                                         | May import                                                                                                                                         |
| --------------- | ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `entry`         | `src/main.tsx`, `src/App.tsx` (files)           | entry, routes                                                                                                                                      |
| `routes`        | `src/routes`                                    | routes, page (its `index.ts` only), templates, organisms                                                                                           |
| `page-services` | `src/components/pages/*/*/*.Services.ts` (file) | mocks, types                                                                                                                                       |
| `page`          | `src/components/pages/*/*`, capture area + page | the same page (its Parts and its own `page-services`), templates, organisms, molecules, atoms, hooks, utils, types, config, `routes/routes.config` |
| `templates`     | `src/components/templates/*`                    | organisms, molecules, atoms, utils, types                                                                                                          |
| `organisms`     | `src/components/organisms/*`                    | organisms, molecules, atoms, utils, types, config, assets                                                                                          |
| `molecules`     | `src/components/molecules/*`                    | molecules, atoms, utils, types                                                                                                                     |
| `atoms`         | `src/components/atoms/*`                        | utils, types                                                                                                                                       |
| `hooks`         | `src/hooks`                                     | hooks, utils, types, config                                                                                                                        |
| `config`        | `src/config`                                    | config, types, molecules (`importKind: type` only, for `NavItemProps`), `routes/routes.config`                                                     |
| `mocks`         | `src/mocks`                                     | types                                                                                                                                              |
| `types`         | `src/types`                                     | types, utils and config (`importKind: type` only)                                                                                                  |
| `utils`         | `src/utils/*`                                   | its own folder only                                                                                                                                |
| `assets`        | `src/assets`                                    | none                                                                                                                                               |

`page → another page` and `anything → mocks` except `page-services` stay denied by default. `import-x/no-cycle` stays. While batches run, the old `app` and `feature` elements stay next to the new ones; batch 10 removes them.

### 3b. `package.json`, `tsconfig.*`, `index.html`, Prettier

| File                 | Change                                                                                                                           |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `package.json`       | `"test": "node --test \"src/**/*.Tests.ts\""`; add `"check:structure": "node scripts/check-structure.mjs"`; `check` runs it last |
| `tsconfig.app.json`  | `exclude`: `src/**/*.Tests.ts`                                                                                                   |
| `tsconfig.node.json` | `include`: `vite.config.ts`, `src/**/*.Tests.ts`                                                                                 |
| `index.html`         | `<script type="module" src="/src/main.tsx">`                                                                                     |
| `.prettierrc`        | no change: `tailwindStylesheet` stays `./src/index.css`, which still imports every token; check it still sorts (gotcha 5)        |

### 3c. `scripts/check-structure.mjs` (new, copied from the boilerplate, then adapted)

1. `X.Styles.module.css` → `X.Styles.ts` in `checkComponentFolder` and `checkPageFolder`; the header comment says Tailwind Path 1.
2. **Windows bug fix**: `relative(src, file).split('/')` → `.split(sep)` (from `node:path`). On Windows `relative()` returns backslashes, so `layerOf()` returns `null` for every file and the import-direction check never runs.
3. Add `@/mocks` to `FORBIDDEN` for atoms, molecules, organisms, templates, and for `pages` except files ending in `.Services.ts` (verdict: "components never import `@/services` or `@/mocks`"; the boilerplate script doesn't check it).
4. Add the check from `13-review-checklist.md`: a component or page folder without `X.Tests.ts` fails.
5. Registry: read the table proposed in OK-17, or keep the "skipped" note.
6. Keep: barrel check, prefix check, page `X.Layout.tsx` check, hex check (now on `.Styles.ts`), page-to-page check. Relative imports aren't matched (it only reads `@/` specifiers); eslint boundaries cover those.

### 3d. `CLAUDE.md`

| Section                          | Becomes                                                                                                                                                                                                                                                                                                   |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Commands                         | add `pnpm check:structure`                                                                                                                                                                                                                                                                                |
| Structure tree                   | the boilerplate tree: `main.tsx`, `App.tsx`, `index.css`, `styles/`, `components/{atoms,molecules,organisms,templates,pages/admin}`, `routes/`, `hooks/`, `utils/`, `config/`, `types/`, `mocks/`, `assets/`; `services/`, `context/`, `store/`, `test/` created on first use                             |
| `lib/` / `utils/` line           | `services/http` (when it exists) is the only place that calls fetch; `utils/` holds pure functions                                                                                                                                                                                                        |
| "Code starts inside its feature" | a piece starts in its page's `Parts/`; a second page using it moves it to `organisms/` in the same change (0002)                                                                                                                                                                                          |
| Names                            | layer and page-area folders lowercase; component folders PascalCase; files `Name.Role.ext` (`.Component`, `.Layout`, `.Styles`, `.Types`, `.Tests`, `.Services`, `.Utils`, `.Config`); hooks `useX/useX.ts`; mocks, config, types lowercase dotted (`users.mock.ts`). Markdown doc names stay as they are |
| Component folder                 | the five files of 1c, plus the page folder (`X.Layout.tsx`, `X.Services.ts`, `Parts/`)                                                                                                                                                                                                                    |
| Import table                     | outside components: `@/components/<layer>`; same layer: `../Sibling/Sibling.Component`; inside the folder: `./X.Styles`                                                                                                                                                                                   |
| "New component: copy…"           | `components/atoms/Button`, `components/templates/Panel`, `components/organisms/StatusKey`, `components/pages/admin/Users`                                                                                                                                                                                 |
| Where a component goes           | the boilerplate layers: atom = one visual unit; molecule = a few atoms as one unit; organism = a section used by 2+ pages; template = layout with slots; page part = used by one page                                                                                                                     |
| Data and the API                 | a page reads data through its `X.Services.ts`; nothing else imports `@/mocks`; zod parsing happens in the service when the API arrives                                                                                                                                                                    |

### 3e. `claude-instructions/architecture/design-system/design.system.md`

| Section             | Wrong after the move                                                                                                                                                                                                    |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| §1 layers table     | examples: Button and StatusDot listed as molecules (now an atom and an organism); UsersTable "organism" is fine                                                                                                         |
| §2 import rules     | "Generic organisms" vs "Domain organisms" rows; rule 2 "never import sideways across features"; rule 3 data path (feature hooks → `api/` → `lib/`) becomes page `X.Services.ts` → `services/<domain>` → `services/http` |
| §3 atoms            | "atoms are the foundations… live in `src/index.css`" and "no atoms folder": atoms are now Button and Badge; tokens are in `src/styles/tokens/`                                                                          |
| §5 organisms        | "two kinds" (generic in `components/`, domain in `features/<feature>/parts/`) becomes one rule: 2+ pages → `organisms/`, 1 page → `Parts/`                                                                              |
| §6 templates        | DashboardLayout → AdminLayout                                                                                                                                                                                           |
| §7 pages            | "Lives in `src/features/<feature>/<name>-page/`. Routes are mapped in `src/app/`" → `components/pages/admin/<Name>/`, `routes/`                                                                                         |
| §8 folder structure | the whole tree, and the note at line 207                                                                                                                                                                                |
| §9 checklist step 1 | "the feature's `parts/`" → the page's `Parts/` and `organisms/`                                                                                                                                                         |
| new                 | Component registry table, if OK-17                                                                                                                                                                                      |

### 3f. `claude-instructions/knowledge/knowledge.md`, entry by entry

| Entry                                                    | After the move                                                                                                                                                                                               |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Where a component goes                                   | **wrong.** It decides by what a component knows, "not by how many places use it"; the boilerplate decides parts vs organisms by how many pages use it. "Atoms are the tokens… no atoms folder" is also wrong |
| Molecules take a variant or tone prop, never a className | **contradicts the boilerplate** (every boilerplate component takes `className`). Stays true only if OK-15 is accepted                                                                                        |
| Class strings live in `<name>.styles.ts`                 | title and file name wrong (`X.Styles.ts`); the reasons stay true and match verdict Path 1                                                                                                                    |
| The router only picks the page                           | first half stays; "Pages belong to their feature; `app/` only wires them up" is wrong: pages live in `components/pages/`, `routes/` wires them                                                               |
| Page number, filters and search live in the URL          | "each feature keeps them… through one hook" becomes "each page, through its hook in `hooks/`". The boilerplate's 01 puts filters in a page slice; no Redux here, so the URL decision stands                  |
| Dependencies                                             | unchanged                                                                                                                                                                                                    |

Also wrong: `claude-instructions/architecture/boilerplate.reference.md` says Cupcake's docs win "when an image disagrees with them"; for structure the boilerplate now wins.

### 3g. `claude-instructions/coding-standards/coding.standards.md`

| Line                                              | Change                                                                                                                  |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Styling: "tokens in `index.css`"                  | tokens in `src/styles/tokens/`                                                                                          |
| Simplicity: "Comments explain why, never what"    | add the header-block exception (OK-16)                                                                                  |
| React: "Components render; hooks fetch…"          | pages get data through `X.Services.ts`; hooks hold state; plain functions decide                                        |
| Routing: "All paths come from the `paths` config" | from `routes/routes.config.ts`                                                                                          |
| Testing                                           | tests live in `X.Tests.ts` next to the code; every component folder has one, a marker until a DOM test runner is chosen |

### 3h. Other files

| File                                        | Change                                                                                                                                 |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `references/known-issues/code.followups.md` | each batch updates the paths of the lines for the files it moves; the `user-results` `FAKE_USERS` line is fixed by batch 9 and deleted |
| `.claude/skills/check/SKILL.md`             | no change: its `src/app/app.tsx` paths are format examples                                                                             |

## 4. Gotchas

1. **Case-only renames on Windows** (`core.ignorecase=true`): `molecules/select → Select`, `molecules/popover → Popover`, `molecules/pagination → Pagination`, `organisms/sidebar → Sidebar`, `templates/panel → Panel`. A single `git mv` doesn't record the change. Two steps: `git mv …/select …/Select.tmp`, then `git mv …/Select.tmp …/Select`. Proof: `git ls-files src/components | grep -i select` shows `Select/`. An import still spelled `./select` resolves on Windows and breaks on Linux; `tsc` flags it through `forceConsistentCasingInFileNames` (on by default), and a grep for the old names confirms it. Restart the dev server and the TS server after these batches.
2. **react-refresh** (`reactRefresh.configs.vite`): a `.tsx` file that exports anything besides components gets a warning, and lint-staged runs `--max-warnings=0`, so the commit fails. So `AppRouter.tsx` keeps `router` unexported, `Users.Layout.tsx` keeps `PAGE_SIZE` unexported, and `SEARCH_TYPES` leaves the component file for `SearchTypeSwitch.Types.ts`. Run lint to see whether the rule also reads `index.ts` barrels that re-export constants (unverified).
3. **`node --test` glob**: Node 24.18 expands `"src/**/*.Tests.ts"` itself (keep the quotes). It runs `.ts` by stripping types, so a test and everything it imports need relative imports with the `.ts` extension (`./UserFilters.Config.ts`) and no `@/` alias. `tsconfig.node.json` (nodenext) type-checks those files too. A `.Tests.ts` that imports a `.tsx` can't run there, so component tests stay markers. Each marker is one more process in `pnpm test`: slower, still green.
4. **Barrel cycles** (`import-x/no-cycle` is on): (a) a component importing its own layer's barrel (`UsersTable` → `@/components/organisms` → `UsersTable`) is a cycle, so siblings use `../X/X.Component` (OK-14); (b) a part importing `../index` (Parts barrel) is a cycle, so it uses `../AgePicker`; (c) `routes/index.ts` exports `AppRouter`, which imports every page, so `config/nav.config.ts` and pages import `@/routes/routes.config`, never `@/routes`. Otherwise Sidebar → nav → routes → AppRouter → RootLayout → Sidebar; (d) `types/user.types.ts` imports types from `utils/UserFilters` and `utils/UserStatus`, which never import `types/` back.
5. **Tailwind token split**: every block keeps `@theme inline static`; each `--<group>-*: initial` reset goes at the top of its own group file and before that group's values, or a later reset wipes earlier tokens. `@import 'tailwindcss'` stays first in `src/index.css`. Check that `pnpm build`'s CSS matches the CSS from before the split, compare screenshots, and confirm `pnpm format:check` still sorts classes in `.Styles.ts` (Prettier reads `./src/index.css`, which now reaches the tokens through imports).
6. **Header block and JSDoc**: a `X.Services.ts` function carries both, header first. Components keep no JSDoc (their Types file documents them), so `UserSearchPage`'s JSDoc moves into the header's `Purpose:` line and the gotcha into a comment.

## 5. Batches

Each batch is one commit on `refactor/src-structure`, and is done when:

- `pnpm check` and `pnpm test` pass;
- the screenshot comparison from the last migration passes: the same 43 shots (6 agreed, 9 extra states, 9 molecule states, every status dot, a row menu per status, an expanded row with reports, the filter button idle / pending / applied, `/search` at 600 px with the switch wrapped), served from a worktree of the parent commit, pixel-identical;
- the lines in `code.followups.md` for the files it moved point to the new paths.

| #   | Batch                                                                                                                                                                                                                                                | Risk                                     |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| 1   | `utils/ClassNames`, `utils/Format`, `utils/PageItems` (+ its test); test glob and both tsconfigs switch to `*.Tests.ts`; one line in CLAUDE.md pointing to this plan                                                                                 | low: many import lines, all type-checked |
| 2   | `types/user.types.ts`, `mocks/users.mock.ts`, `utils/UserStatus/` (Config), `config/nav.config.ts`, `utils/UserFilters/` (Config, Utils, Tests marker), barrels; boundaries: add `mocks`, `types`, `config` rules, features may import mocks for now | low                                      |
| 3   | `hooks/useUsersUrlState`, `hooks/useUserFilters`, `hooks/index.ts`                                                                                                                                                                                   | low                                      |
| 4   | `atoms/` (Button, Badge) and molecule renames, Tests markers, headers, `export *` barrels; case-only two-step for Select, Popover, Pagination                                                                                                        | medium: case-only renames                |
| 5   | `organisms/Sidebar` (case-only), `templates/AdminLayout`, `templates/Panel` (case-only), markers, headers                                                                                                                                            | medium: case-only renames                |
| 6   | StatusKey, StatusDot, UsersTable, UserRow, RowActions, UserDetails → `organisms/`, props → `X.Types.ts`                                                                                                                                              | low                                      |
| 7   | `routes/` (AppRouter, RootLayout, routes.config, index), `main.tsx` to `src/`, new `App.tsx`, `index.html`; routes still import pages from `features/*/index.ts`                                                                                     | medium: app entry changes                |
| 8   | Dashboard page                                                                                                                                                                                                                                       | low                                      |
| 9   | Search page + its Parts; `Search.Services.ts`; UserResults takes `users`                                                                                                                                                                             | medium: data now flows through props     |
| 10  | Users page + its Parts; `Users.Services.ts`; delete `features/` and `app/`; boundaries: drop `app`/`feature`, `@/mocks` only from `page-services`                                                                                                    | medium                                   |
| 11  | token split into `styles/`; also run `pnpm build` and compare its CSS                                                                                                                                                                                | high: CSS isn't type-checked             |
| 12  | `scripts/check-structure.mjs`, `check:structure` in `package.json`, registry if OK-17                                                                                                                                                                | low                                      |
| 13  | docs: CLAUDE.md, design.system.md, knowledge.md, coding.standards.md, boilerplate.reference.md                                                                                                                                                       | low                                      |

## 6. Where the boilerplate contradicts itself

| #   | Contradiction                                                                                                                                                                                     | Plan follows                                       |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| a   | 02's table lists Button under molecules; 04's registry and the code put it in atoms                                                                                                               | atoms (code, and your ruling)                      |
| b   | 05 says util folders are lowercase (`utils/date`); the code and 0004 use `utils/Date`, `@/utils/ClassNames`                                                                                       | PascalCase (code)                                  |
| c   | 0001 lets pages import only templates, organisms and own Services, and molecules only atoms, hooks, context; ProductList imports atoms and molecules, and Pagination imports `@/utils/ClassNames` | the code (OK-8)                                    |
| d   | 0001 lets atoms import `context`; `check-structure.mjs` forbids `@/context` for atoms                                                                                                             | moot: no `context/` yet                            |
| e   | The verdict forbids components importing `@/mocks`; the script doesn't check it, and `App.tsx` imports `navLinks` from `@/mocks`                                                                  | the verdict (3c item 3)                            |
| f   | `check-structure.mjs` splits paths on `/`, so on Windows its import-direction check never runs                                                                                                    | fixed in the copy (3c item 2)                      |
| g   | 05: "relative only inside one component folder"; `KpiRow` imports `../StatsCard/StatsCard.Component`                                                                                              | the code (OK-14)                                   |
| h   | 09 and 13: every folder has `X.Tests.ts`, utils included; no `utils/*` or `hooks/*` has one, and the built ProductList page has none                                                              | your ruling: every component and page folder       |
| i   | 02 and the verdict: every folder has `index.ts`; `pages/`, `components/` and `customer/Catalog/` have none                                                                                        | barrels where the boilerplate has them             |
| j   | 02: `routes/` holds "path, element, guard", not components; `routes/` has `AppRouter.tsx`, `ProtectedRoute.tsx`, `RoleRoute.tsx`                                                                  | the code (OK-7)                                    |
| k   | The verdict's Path 1 example derives prop types from styles (`keyof typeof styles.variant`); the code declares the unions in `Button.Types.ts`                                                    | the code: Styles use `satisfies Record<…>` (OK-15) |
| l   | 01 puts filters and sort in a page slice; ProductList keeps them in `useState`                                                                                                                    | neither: the URL (knowledge.md)                    |
| m   | 03 keeps tokens as TS objects plus `globals.css`; the verdict keeps them in the Tailwind theme                                                                                                    | the verdict (your ruling)                          |
| n   | `src/App.css` holds the Vite starter's `.counter` styles and nothing imports it                                                                                                                   | not copied                                         |

Not read: the PNG diagrams and `architecture.drawio` in its `docs/`, and docs 06–08, 11, 12, 14 (not on the reading list).

## 7. Where the run differs from this plan

1. **Boundaries file rules** (3a): `entry` and `page-services` are `boundaries/files` categories, not file-mode elements (`mode` is deprecated in 7.4.5). `utils/index.ts` is its own element, `utils-barrel`.
2. **JSDoc on components** (gotcha 6): existing component JSDoc stays under the header block instead of moving into `Purpose:`.
3. **Structure script** (3c): `pages: []` added to `FORBIDDEN`; without the key the boilerplate's page checks (page-to-page, mocks) never run. Registry rows are matched by a regex, so Prettier's table padding doesn't break them.
4. **Registry** (OK-17): a pages table sits under the component table.
5. **Screenshots**: the 43-shot list was rebuilt, since the last migration's list wasn't saved. Batch 9 had one focus-ring timing flake (`11-popover-age-range`, 20 px); two re-shoots were identical.
6. **Tests**: `pnpm test` counts each Tests marker as one passing file.
7. **Follow-ups**: the `eslint.config.js` line (one `shared` element) was deleted in batch 13; batch 10's per-layer elements fixed it.
