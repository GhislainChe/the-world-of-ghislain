# Decisions

| Decision                                            | Status                      | Reason                                                           |
| --------------------------------------------------- | --------------------------- | ---------------------------------------------------------------- |
| Modular monolith with Next.js App Router            | Approved direction          | One deployable product with clear feature boundaries             |
| Server Components by default                        | Approved principle          | Limit unnecessary client JavaScript                              |
| Burgundy `#800020`; `ghislain`; approved tagline    | Approved product identity   | User-provided brand foundation                                   |
| Next.js 16 / React 19 / Tailwind 4                  | Verified technical baseline | Frozen pnpm lockfile resolves compatible installed versions      |
| Server Components by default                        | Approved principle          | Keep browser JavaScript and interaction at the smallest boundary |
| Small token-backed UI primitives in `components/ui` | Stage 1B implementation     | Reuse brand semantics without adding a component library         |
| No global state provider or state library           | Current implementation      | No cross-route client state requirement exists yet               |
| No 3D/backend packages in Stage 1B                  | Approved scope              | Install only when an approved feature justifies them             |
| Future 3D loads as an isolated, lazy experience     | Architecture convention     | Keep ordinary routes fast, accessible, and independent of WebGL  |
| Approved typefaces stored as local WOFF2 assets     | Implemented                 | Reproducible builds and no external browser font requests        |
| Security headers without CSP for now                | Proposed baseline           | CSP needs tested nonce/hash handling and future WebGL allowances |

Keep approved product requirements distinct from technical proposals and record material changes here.
