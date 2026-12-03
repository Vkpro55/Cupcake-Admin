# Decisions

- **Import boundaries:** features don't import each other; shared (`components/`, `hooks/`, `lib/`, `utils/`, `types/`, `config/`, `stores/`) doesn't import features or `app/`; `app/` reaches a feature only through its `index.ts`. Enforced by: `eslint-plugin-boundaries` in `eslint.config.js`.
- **Routing: React Router v8, data mode, no loaders:**
  - Plain client-side SPA (`createBrowserRouter`). No SSR or framework mode: internal tool behind login, no SEO.
  - Import from `react-router` (`react-router-dom` was removed in v8).
  - Router decides _which page_ only. No loader / action / useFetcher / middleware for data; components fetch with plain React + the Context cache.
    Why: loaders re-run on every search-param change (breaks "no refetch for already-fetched pages"), run outside React (can't read Context), and would create a second source of truth.
  - Page, filters, search type and query live in the URL (`useSearchParams`), not useState.
