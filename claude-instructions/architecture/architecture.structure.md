# Structure

The layout copies the boilerplate (`system-design-journey/season-1/7.Frontend/1.The-Boilerplate`). On structure the boilerplate decides. Cupcake differs on purpose in five places:

- Styles are Tailwind class strings in `X.Styles.ts`, not `X.Styles.module.css`. The tokens stay in CSS `@theme`.
- No Redux: a page has no `X.Slice.ts` or `X.Saga.ts`. Filters and the page number live in the URL (knowledge.md).
- Where a boilerplate component convention breaks a Cupcake rule, Cupcake's rule stands: no `className` prop on molecules, required props in `components/`, `<NavLink>` instead of `<a href onClick>`, `satisfies Record<…>` in Styles.
- No header block (`Layer` / `Purpose` / `Used by` / `TODO`): a file starts with its imports. Comments and contracts follow coding.standards.md (Simplicity).
- The structure script is adapted: see the header of `scripts/check-structure.mjs`.

```
src/
├── main.tsx                      // App entry. Mounts <App/> in #root, imports index.css once
├── App.tsx                       // Root component. Today: demo page switcher (PAGES map). Later: mounts AppRouter
├── App.Styles.module.css         // Styles for App.tsx only (the switcher bar)
├── index.css                     // Global entry stylesheet. Only @imports styles/globals.css
├── App.css                       // ⚠ Vite template leftover, not imported anywhere
├── assets/                       // ⚠ Vite template leftovers (hero.png, react.svg, vite.svg), not imported
│
├── styles/                       // DESIGN SYSTEM FOUNDATION: how everything looks
│   ├── tokens/                   // Fixed design values. The ONLY place a raw hex or px lives
│   │   ├── colors.css            //   brand, text, border, surface, success/error colors
│   │   ├── theme.css             //   light and dark maps built from colors
│   │   ├── spacing.css           //   spacing scale, 1 = 4px
│   │   ├── typography.css        //   font family, size, weight, line height
│   │   ├── radius.css            //   corner sizes (sm, md, pill)
│   │   ├── shadow.css            //   elevation levels
│   │   ├── breakpoints.css       //   mobile, tablet, desktop widths
│   │   ├── zIndex.css            //   stacking order (modal above header, toast above modal)
│   │   └── index.css             //   one import point for all tokens
│   ├── globals.css               // Turns tokens into CSS variables (--color-brand, --space-4) for both themes
│   └── mixins.ts                 // Shared snippets: media queries, focus ring
│
├── components/                   // UI: everything the user sees. Atomic Design, imports go DOWN only
│   │
│   ├── atoms/                    // Smallest UI unit, cannot be broken down further. One visual job. No API, no state
│   │   ├── Button/               //   one example folder, every component has the same 5 files:
│   │   │   ├── Button.Component.tsx     // the JSX, the only file with markup
│   │   │   ├── Button.Styles.module.css // scoped CSS, uses only var(--tokens), no hex
│   │   │   ├── Button.Types.ts          // props type
│   │   │   ├── Button.Tests.ts          // test next to its target
│   │   │   └── index.ts                 // barrel, the public door of this folder
│   │   ├── ...                   //   14 total: Icon, Text, Heading, Button, Badge, Chip, Avatar, Image,
│   │   │                         //   Spinner, Divider, ProgressBar, Skeleton, Link, Tooltip
│   │   └── index.ts              //   exports all atoms, used as '@/components/atoms'
│   │
│   ├── molecules/                // 2-3 atoms working as ONE small unit. No API, no store
│   │   ├── ...                   //   24 total: Input, Textarea, Select, Checkbox, RadioGroup, Switch,
│   │   │                         //   FormField (label + Input + error), SearchBox (input + Button),
│   │   │                         //   ButtonGroup, PriceTag, Rating, QuantityStepper, Breadcrumb, TabBar,
│   │   │                         //   Pagination, Menu, Dropdown, Toast, Alert, Accordion, Carousel,
│   │   │                         //   FilePicker, DatePicker, ColorSwatch
│   │   └── index.ts
│   │
│   ├── organisms/                // A full SECTION of a page, built from atoms + molecules. Shared by 2+ pages
│   │   ├── HeroBanner/
│   │   │   ├── ...the same 5 files
│   │   │   └── HeroBanner.Service.ts    // an organism may have its own small data call
│   │   ├── ...                   //   29 total: Header, Footer, Sidebar, SearchBar, AutoComplete,
│   │   │                         //   ProductCard, ProductGrid, ProductGallery, ProductSummary,
│   │   │                         //   CartLineItem, CartSummary, CheckoutAddress, CheckoutPayment,
│   │   │                         //   OrderCard, OrderTracker, OrderSupport, FilterPanel, SortBar,
│   │   │                         //   Dialog, UserMenu, AuthForm, DataTable, StatsCard, KpiRow, ...
│   │   └── index.ts
│   │
│   ├── templates/                // Page SKELETON with slots (header / body / footer). Layout only, no data fetching
│   │   ├── MainLayout/           //   public and customer shell
│   │   ├── AuthLayout/           //   centered shell for signin / signup
│   │   ├── AdminLayout/          //   shell with sidebar
│   │   ├── Modal/ Drawer/ ConfirmDialog/     // overlay shells
│   │   ├── Shimmer/ EmptyState/ ErrorView/   // page states: loading, empty, error
│   │   ├── ErrorBoundary/        //   catches render crashes
│   │   └── index.ts
│   │
│   └── pages/                    // One folder per ROUTE. Real data + state. A page never imports another page
│       ├── public/               //   anyone can open: Home ✓, NotFound, Forbidden
│       ├── customer/             //   logged-in shopper
│       │   ├── Cart/             //   full page folder example:
│       │   │   ├── Cart.Layout.tsx        // the screen: picks a template, places organisms
│       │   │   ├── Cart.Styles.module.css // page-level layout CSS
│       │   │   ├── Cart.Types.ts          // shapes of this page's data
│       │   │   ├── Cart.Tests.ts          // page test
│       │   │   ├── Cart.Services.ts       // page data door: mocks today, services/ later
│       │   │   ├── Cart.Slice.ts          // page state + selectors (Redux, comment-only now)
│       │   │   ├── Cart.Saga.ts           // async side effects (Redux-Saga, comment-only now)
│       │   │   ├── Parts/                 // bits ONLY this page uses. A 2nd user → move to organisms
│       │   │   └── index.ts
│       │   ├── Checkout/ ✓  Dashboard/
│       │   ├── Catalog/          //   ProductList ✓, ProductDetails, SearchResults, Wishlist
│       │   ├── Orders/           //   OrderList, OrderDetails, OrderSuccess, OrderTracking, OrderSupport, ReturnRequest
│       │   └── account/          //   Signin, Signup, ResetPassword, VerifyOtp, Profile, Addresses, PaymentMethods
│       ├── admin/                //   Dashboard ✓, Products, Orders, Customers, Inventory, Coupons, Reviews, Settings
│       └── seller/               //   Dashboard, Products, Orders, Payouts, Settings
│                                 //   ✓ = built end to end (5). The rest are folder markers, planned
│
├── context/                      // App-wide shared values (many unrelated pages need them)
│   ├── Auth/                     //   logged-in user. Auth.Context.tsx + Auth.Types.ts + index.ts
│   ├── Theme/                    //   light / dark. The ONLY owner of data-theme
│   ├── Cart/                     //   cart count in the header
│   ├── Toast/                    //   show a message from anywhere
│   └── index.ts
│
├── hooks/                        // Reusable stateful logic. Returns values, never JSX. Pattern: useX/useX.ts (stubs now)
│   ├── useMediaQuery/ useDeviceInfo/        // screen and device info
│   ├── useRouteLocation/                    // current URL
│   ├── useLocalStorage/ useSession/         // read/write browser storage (via services/storage)
│   ├── useAuth/ useTheme/ useCart/ useToast/ // easy access to each context
│   ├── useRBAC/                             // "can this user do X?" role checks
│   ├── useI18N/                             // translations
│   ├── useDebounce/ useClickOutside/ useIntersection/ usePagination/  // UI helpers
│   └── index.ts
│
├── utils/                        // PURE functions: same input → same output. No React, no app imports
│   ├── Date/                     //   Date.Utils.ts, wraps the date lib so a swap = 1 file
│   ├── Array/ Object/            //   collection helpers
│   ├── Format/                   //   price, number, text formatting
│   ├── Validation/               //   email, phone, form rules
│   ├── Compression/              //   compress / decompress data
│   ├── Id/                       //   unique id generation
│   ├── ClassNames/               //   cx() to join CSS class names
│   └── index.ts
│
├── services/                     // The ONLY layer that talks to the outside world. No React here
│   ├── http/                     //   INFRA: the ONLY module that calls fetch (base URL, headers, retry, errors). Real
│   │   ├── http.service.ts
│   │   ├── http.config.ts        //     reads VITE_API_URL from config
│   │   └── index.ts
│   ├── storage/                  //   INFRA: the ONLY module that touches localStorage. Real
│   ├── session/ socket/ logger/ analytics/   // INFRA: session, realtime, error log, tracking
│   ├── cart/                     //   DOMAIN example, one folder per business area:
│   │   ├── cart.service.ts       //     listCartLines(), calls services/http
│   │   ├── cart.types.ts         //     API shapes for cart
│   │   └── index.ts              //     (+ cart.mapper.ts when API shape ≠ app shape)
│   ├── auth/ user/ product/ search/ order/ payment/ coupon/ review/
│   ├── address/ wishlist/ upload/ pdf/ notifications/ i18n/ device/ rbac/   // DOMAIN, stubs now
│   └── index.ts
│
├── mocks/                        // Typed fake data, so UI is built before the backend exists
│   ├── products.mock.ts  cart.mock.ts  orders.mock.ts  orders-admin.mock.ts
│   ├── users.mock.ts  categories.mock.ts  search.mock.ts  stats.mock.ts
│   ├── site.mock.ts              //   brand name, nav links, footer
│   └── index.ts                  //   only page X.Services.ts read mocks, never components
│
├── types/                        // Shared data shapes used across many folders
│   ├── api.types.ts              //   common API response / error shape
│   ├── product.types.ts  order.types.ts  user.types.ts  site.types.ts
│   └── index.ts
│
├── routes/                       // URL → page mapping + access guards (comment-only, react-router not installed)
│   ├── routes.config.ts          //   one row per route: { path, role, lazy }
│   ├── AppRouter.tsx             //   builds the router from routes.config
│   ├── ProtectedRoute.tsx        //   not logged in → /signin
│   ├── RoleRoute.tsx             //   wrong role → /forbidden
│   └── index.ts
│
├── store/                        // Redux WIRING only, feature slices live in page folders (comment-only now)
│   ├── index.ts                  //   creates the store
│   ├── rootReducer.ts            //   combines all page slices
│   ├── rootSaga.ts               //   starts all page sagas
│   ├── middleware/logger.ts      //   logs actions in dev
│   └── types.ts                  //   RootState, AppDispatch
│
├── config/                       // App settings
│   ├── env.ts                    //   the ONLY file that reads import.meta.env, validated + typed
│   ├── app.config.ts             //   app constants
│   └── index.ts
│
└── test/                         // Test setup, not tests (tests sit next to code as X.Tests.ts)
    ├── setup.ts                  //   global test setup
    └── render.tsx                //   custom render with providers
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

## Find an existing file

Don't read `src/` folder by folder. Work out the path from the names, search file names, and read only what matches.

| Looking for                | Look here                                                                                                 |
| -------------------------- | --------------------------------------------------------------------------------------------------------- |
| the page behind a URL      | `routes/AppRouter.tsx` (URL → page), then `components/pages/<area>/<Name>/<Name>.Layout.tsx`              |
| a page by name (Users)     | `components/pages/*/<Name>/`                                                                              |
| any other file by name     | search file names for `<Name>.`; the role in the name (`.Layout`, `.Services`, `.Styles`) says what it is |
| a word, not a name ("ban") | search file contents for the word; read only the files that match                                         |

More than one match: ask, or say which one you picked. Never pick silently.

## Read what a task touches

From the files you found, read outward in three directions. Each has its own stop:

- **Down**, what a file imports: stop at the import's contract (`Does` / `Input` / `Output` / `Gotcha`) once it answers your question. Open the body only when it doesn't.
- **Up**, who uses what you change: CLAUDE.md "Verify before you claim".
- **Sideways**, the precedent: before new code uses a component, hook or util, search its other uses (`<SegmentedControl`, `useUsersUrlState(`) and handle the same case the way they do. Example: `AgePicker` ignores a click on the already-pressed `SegmentedControl` option, so a new caller copies that guard.
