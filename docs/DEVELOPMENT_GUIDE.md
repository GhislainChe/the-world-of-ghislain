# Development guide

## Setup and commands

Use Node.js 20.9 or newer and pnpm 10.33.0. Install with `pnpm install --frozen-lockfile`; run the local app with `pnpm dev` at http://localhost:3000. The current foundation needs no external credentials. Keep local secrets out of Git; `.env.example` is the safe template.

- `pnpm check` — formatting, lint, TypeScript, Vitest component/unit tests, and production build.
- `pnpm test:e2e` — Playwright smoke tests against the production build. Run `pnpm build` first; Playwright serves it on port 3100.
- `pnpm audit` — dependency advisory check.
- `pnpm format` / `pnpm format:check` — write / verify Prettier formatting.

## Code conventions

Use `@/*` for cross-module imports from `src`, and adjacent relative imports within a small module. Component filenames are kebab-case; React exports are PascalCase. Tests use `*.test.ts(x)` for unit/component tests and `*.spec.ts` for browser tests.

Server Components are the default. Put `'use client'` at the smallest leaf that needs browser events, local interactive state, effects, or client-only APIs. Keep Server Component props serializable. Keep component prop types local to their component and feature-specific types/schemas with their feature. Promote shared logic only when more than one real module uses the same stable behavior.

Use local component state for transient interactions and URL state for shareable navigation state. Add a provider only for genuinely cross-tree state; there is no global state library in the foundation. Validate external, form, or route input at the boundary with Zod. Keep server diagnostics useful and user-facing error messages safe and actionable.

## Architecture and UI

See [Architecture](ARCHITECTURE.md) for feature ownership, server/client boundaries, error handling, data flow, and the planned 3D isolation. See [Design system](DESIGN_SYSTEM.md) for semantic color roles, local font roles, layout tokens, themes, motion, and primitive usage. Do not pre-create empty feature or experience modules. Do not put feature business logic in `components/ui`.

## Environment and security

Server and public environment schemas are separated in `src/lib/validation/env.ts`. Add an environment variable only when a feature needs it; secrets stay server-only. The current headers prevent MIME sniffing and framing, limit referrer data, and disable camera, microphone, and geolocation. A nonce/hash Content Security Policy is deferred until its Next.js and WebGL requirements can be designed and tested together.
