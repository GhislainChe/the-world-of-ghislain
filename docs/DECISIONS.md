# Decisions

| Decision                                         | Status                      | Reason                                                           |
| ------------------------------------------------ | --------------------------- | ---------------------------------------------------------------- |
| Modular monolith with Next.js App Router         | Approved direction          | One deployable product with clear feature boundaries             |
| Server Components by default                     | Approved principle          | Limit unnecessary client JavaScript                              |
| Burgundy `#800020`; `ghislain`; approved tagline | Approved product identity   | User-provided brand foundation                                   |
| Next.js 16 / React 19 / Tailwind 4               | Verified technical baseline | Frozen pnpm lockfile resolves compatible installed versions      |
| No 3D/backend packages in Stage 1A               | Approved scope              | Install only when those stages need them                         |
| Approved typefaces stored as local WOFF2 assets  | Implemented                 | Reproducible builds and no external browser font requests        |
| Security headers without CSP for now             | Proposed baseline           | CSP needs tested nonce/hash handling and future WebGL allowances |

Keep approved product requirements distinct from technical proposals and record material changes here.
