# React Router v8 — feature map

> Reference map only. We don't use loaders/actions/middleware for data — see `claude-instructions/knowledge/knowledge.md`.

## Route definition

- Nested routes: child routes render inside the parent's `<Outlet />`
- Layout routes: a route with no path that only wraps children (auth guard, sidebar shell)
- Index routes: the default child for a parent's path
- Dynamic segments: `/users/:userId`
- Optional segments: `/users/:userId/:tab?`
- Splat / catch-all routes: `*` for 404 pages
- Relative routing: links and paths resolve relative to the current route
- Lazy routes: `lazy()` loads a route's code only when it's visited (code-splitting)
- `handle`: custom data attached to a route, e.g. breadcrumb labels

## Navigation

- `<Link>`: client-side navigation without a page reload
- `<NavLink>`: a link that knows when it's active, for sidebar highlighting
- `<Navigate>`: redirect while rendering
- `useNavigate()`: navigate from code, with `replace` and `state` options
- `redirect()`: redirect from a loader, action or middleware

## Reading the URL

- `useParams()`: dynamic segment values
- `useSearchParams()`: read and write the query string
- `useLocation()`: the current pathname, search, hash and state
- `useMatch()`: check whether a pattern matches the current URL
- `useMatches()`: all matched routes, with their `handle` (for breadcrumbs)

## Data (data and framework modes) — not used by us, see knowledge.md

- `loader`: fetch data before a route renders
- `useLoaderData()`: read the loader's result
- `action`: handle form submissions and mutations
- `<Form>`: a form that submits to a route's action
- `useActionData()`: read the action's result (e.g. validation errors)
- `useFetcher()`: call loaders or actions without navigating (inline edits)
- `useNavigation()`: global pending state (idle, loading, submitting)
- `useRevalidator()`: re-run loaders by hand
- `shouldRevalidate`: control when a loader re-runs
- `<Await>`: stream slow data that a loader returns as a promise

## Middleware (on by default in v8) — not used by us

- Route middleware: runs before and after loaders and actions (auth, logging, headers)
- Context: pass values from middleware down to loaders and actions

## Errors

- `errorElement` / `ErrorBoundary`: a fallback UI for each route
- `useRouteError()`: read the error that was thrown
- `isRouteErrorResponse()`: tell HTTP-style errors (404, 401) from crashes

## UX helpers

- `<ScrollRestoration>`: restores scroll position on Back and Forward
- `useBlocker()`: block navigation, e.g. for an unsaved-changes prompt
- `useBeforeUnload()`: warn before the tab closes or reloads
- View transitions: being phased out in v8 in favour of React's `<ViewTransition>`

## Other routers

- `createHashRouter`: URLs with `#/` for hosts that can't rewrite paths
- `createMemoryRouter`: routes held in memory, for tests and Storybook
