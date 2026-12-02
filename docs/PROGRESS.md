# Project progress

## Current status — Stage 1B

Stage 1B architecture and design system foundations are implemented and verified. The project now has documented module ownership and server/client rules, seven shared UI primitives, semantic design tokens, theme-aware sections, primitive adoption on the temporary homepage and 404 route, `.gitattributes` LF line-ending normalization, `vitest.config.mts` ESM configuration, and a future 3D boundary. No dependency was added, no 3D or backend feature was built, and no Stage 1B commit has been created yet.

- `pnpm check` — passed; formatting, lint, type check, 4 Vitest files / 11 tests, and production build.
- `pnpm test` — passed; 4 files / 11 tests with zero ESM loader warnings.
- `pnpm test:e2e` — passed; 2 browser smoke tests across all five viewports (`1440×900`, `1366×768`, `768×1024`, `390×844`, `320×568`).
- `pnpm audit` — passed; no known vulnerabilities reported.
- Browser coverage confirms the primitive-backed temporary page, local font behavior, themes, contrast, reduced motion, zero horizontal overflow at five viewport sizes, and 404 keyboard navigation.
- The worktree contains the current Stage 1B changes. No commit has been created for this stage.

## Stage 1A.1 recovery and verification

## Current assessment

Stage 1A.1 verification completed before the current Stage 1B work. The repository has a valid frozen lockfile, approved locally hosted fonts, passing project checks, and passing production-browser smoke tests.

## Environment and dependency baseline

- Windows, Node.js 24.22.3, pnpm 10.33.0, Git 2.52.0.windows.1.
- `pnpm-lock.yaml` and `node_modules` were already present in the inspected workspace, contrary to the previous handoff report.
- `pnpm install --frozen-lockfile` succeeds from the current workspace. The prior registry and symlink failures could not be reproduced from this state; their original cause is undetermined.
- Installed direct versions: Next.js 16.4.6, React/React DOM 19.3.1, Tailwind CSS/PostCSS 4.3.5, Zod 4.6.7, TypeScript 5.9.3, ESLint 9.39.5, Vitest 4.1.12, Testing Library React 16.3.3, Playwright 1.65.1, Prettier 3.10.1.
- Official Next.js documentation sets Node.js 20.9 as its minimum; installed Node.js is supported. pnpm's compatibility table supports pnpm 10 on Node.js 24.
- `pnpm audit`: no known vulnerabilities found (current registry advisory data).

## Corrections made

- Replaced the undeclared `@eslint/eslintrc` import with the installed `eslint-config-next` flat config exports.
- Corrected the homepage test to use the heading's actual accessible name (`ghislain`, with decorative punctuation hidden from assistive technology).
- Formatted the existing scaffold and removed lint warnings.
- Added licensed Latin WOFF2 assets for Space Grotesk, Instrument Serif, Inter, and JetBrains Mono. `next/font/local` serves them without browser requests to an external font host. License notices and details are in `public/fonts` and `docs/FONT_LICENSES.md`.
- Added section-level light/dark token overrides and ignored generated TypeScript build info.
- Expanded Playwright coverage to five viewport sizes, font loading, section themes, browser errors, and not-found navigation.

## Checks completed so far

| Check                                                                     | Result                                                                                                                   |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `pnpm install --frozen-lockfile`                                          | Pass; lockfile current, dependencies already installed                                                                   |
| `pnpm format:check`                                                       | Pass after formatting                                                                                                    |
| `pnpm lint`                                                               | Pass, no warnings after cleanup                                                                                          |
| `pnpm typecheck`                                                          | Pass                                                                                                                     |
| `pnpm test`                                                               | Pass: 4 files, 11 tests                                                                                                  |
| `pnpm build`                                                              | Pass; home and not-found statically generated                                                                            |
| `pnpm audit`                                                              | Pass; no known vulnerabilities reported                                                                                  |
| `pnpm test:e2e`                                                           | Pass: 2 browser tests                                                                                                    |
| Chromium viewport checks                                                  | Pass at 1440×900, 1366×768, 768×1024, 390×844, and 320×568 using viewport emulation; these are not physical-device tests |
| Browser fonts, themes, contrast, reduced motion, keyboard, title, and 404 | Pass; no browser errors                                                                                                  |

`pnpm test` emits a non-failing Vitest/Vite config-loader warning on this Windows setup.

## Security and Git

No external service credentials are required. `.env.example` contains only safe comments; `.env` and `.env.local` are ignored. Baseline response headers disable MIME sniffing and framing, limit referrer data, and disable camera, microphone, and geolocation. A nonce/hash-based Content Security Policy remains a later security-stage decision so it can accommodate Next.js and future WebGL needs.

The lockfile, docs, source, tests, font assets, and licenses are present. `node_modules`, `.next`, local environment files, Playwright output, and `*.tsbuildinfo` are ignored. Git's local identity is configured. The initial commit is recorded after successful verification. No remote CI run has been claimed.
