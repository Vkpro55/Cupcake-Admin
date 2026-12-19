# cupcake-admin

Internal admin dashboard for the CupCake dating app. Admins search users and act on them (edit, ban, suspend, delete). The backend is `cupcakeserver`, a separate repo.

## Commands

```sh
pnpm install
pnpm dev        # dev server
pnpm check      # typecheck + lint + format check + check:structure (pre-commit runs lint-staged + pnpm typecheck)
pnpm test       # unit tests
pnpm format     # format every file with Prettier
pnpm build      # typecheck, lint and production build
```

## Contributing

Rules for contributors and Claude: [CLAUDE.md](CLAUDE.md).
