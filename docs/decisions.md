# Decisions

- **Import boundaries:** features don't import each other; shared (`components/`, `hooks/`, `lib/`, `utils/`, `types/`, `config/`, `stores/`) doesn't import features or `app/`; `app/` reaches a feature only through its `index.ts`. Enforced by: `eslint-plugin-boundaries` in `eslint.config.js`.
