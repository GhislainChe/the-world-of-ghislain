# The World of Ghislain

A personal digital experience combining storytelling, software engineering, creative work, entrepreneurship, and purposeful interactive technology. The approved wordmark is `ghislain`; the tagline is “I build what people use and feel.” The current homepage is a temporary foundation page, not the final portfolio.

## Run locally

Requires Node.js 20.9+ and pnpm 10.33.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000. Stage 1B has no external service credentials. `.env.example` documents the current environment requirements.

## Checks

```sh
pnpm check
pnpm test:e2e
pnpm audit
```

`pnpm check` runs formatting, lint, TypeScript, unit/component tests, and a production build. Run `pnpm test:e2e` after a build; Playwright starts that build on port 3100. See [Development guide](docs/DEVELOPMENT_GUIDE.md), [Architecture](docs/ARCHITECTURE.md), and [Design system](docs/DESIGN_SYSTEM.md).
