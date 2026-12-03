# Decisions

- **Import boundaries:** features don't import each other; shared (`components/`, `hooks/`, `lib/`, `utils/`, `types/`, `config/`, `stores/`) doesn't import features or `app/`; `app/` reaches a feature only through its `index.ts`. Enforced by: `eslint-plugin-boundaries` in `eslint.config.js`.
- **Routing: React Router v8, data mode, no loaders:**
  - Plain client-side SPA (`createBrowserRouter`). No SSR or framework mode: internal tool behind login, no SEO.
  - Import from `react-router` (`react-router-dom` was removed in v8).
  - Router decides _which page_ only. No loader / action / useFetcher / middleware for data; components fetch with plain React + the Context cache.
    Why: loaders re-run on every search-param change (breaks "no refetch for already-fetched pages"), run outside React (can't read Context), and would create a second source of truth.
  - Page, filters, search type and query live in the URL (`useSearchParams`), not useState.
- **Routing layers: router maps, features own pages and URL state:**
  - `app/router.tsx` is the only path → page map (`createBrowserRouter`). No parsing, no data.
  - `app/routes/` holds app-level wrappers only: `app-layout.tsx` (sidebar + `<Outlet />`, auth guard once auth exists) and `not-found.tsx`.
  - Feature pages live in `features/<x>/components/<x>-page.tsx`, exported through the feature's `index.ts`.
  - URL query state lives in one hook per feature: `features/<x>/hooks/use-<x>-url-state.ts` (reads/writes the URL, parses with defaults). Generic `hooks/use-table-url-state.ts` only on the third copy.
  - Every URL string lives in `config/paths.ts`.
    Why: each layer has one job. Hooks hold state (CODING_STANDARDS), and the URL is state, so parsing lives in a hook, not in route files.
- **Dependency checks: manual `pnpm audit`, no automation (for now):** run `pnpm audit --audit-level=high` after adding a package.
  Why: pnpm 11 doesn't run the root `postinstall` on `pnpm add` (tested on 11.15.1), so there's no install-time hook; a pre-commit check was declined. Revisit if a CVE slips through or the team grows.
