# Design system

This is a practical visual grammar for the product, not a component catalog for its own sake. Preserve the approved identity: **The World of Ghislain**, wordmark **ghislain**, tagline **“I build what people use and feel.”**, and burgundy **`#800020`**. Burgundy is a deliberate signal for actions and selected emphasis; large surfaces should come from the light/dark neutral palette.

The temporary homepage remains an engineering verification page. These foundations should allow future storytelling sections to vary in composition and visual tone without turning every section into a card.

## Color roles and themes

Palette values are centralized in `src/app/globals.css`:

- **Brand:** burgundy `#800020`, deep burgundy `#450013`, crimson `#AB193F`, soft burgundy `#E9CED5`, muted rose `#B68B96`.
- **Neutrals:** obsidian `#0B0B0F`, graphite `#19191D`, ivory `#F5F3EE`, white `#FFFFFF`, silver `#B8B8C0`.
- **Semantic roles:** background, surface, elevated/sunken surface, primary/secondary/disabled text, subtle/default/strong border, action/hover/action text, accent, focus ring, status, and disabled foreground/background.

Use the semantic role (`--background`, `--surface`, `--text-secondary`, `--action`) in components rather than hard-coded palette values. Theme-specific values map the same roles onto readable light and dark environments. The dark action is a light rose-burgundy for contrast; do not force the light-mode burgundy onto dark surfaces.

The root follows `prefers-color-scheme` by default. Declare `data-theme="light"` or `data-theme="dark"` on a section to override just that subtree. A nested element inherits its nearest semantic variables, so children do not need theme props. `Section` provides this contract with an optional `theme` prop. No visible theme switch is part of this stage.

Use the focus token for visible keyboard rings. Foreground, muted text, and action combinations are checked against WCAG AA text contrast in the browser test; continue checking any new color pair, disabled treatment, or overlay at the actual rendered size. Status tokens communicate state alongside text or an icon, never by color alone.

## Typography

Four approved typefaces are self-hosted with `next/font/local`; the individual license notices are in `public/fonts` and documented in [FONT_LICENSES.md](FONT_LICENSES.md).

| Role           | Typeface         | Use                                                |
| -------------- | ---------------- | -------------------------------------------------- |
| Display        | Space Grotesk    | Wordmarks, display titles, strong short headings   |
| Editorial      | Instrument Serif | Expressive titles, narrative emphasis, pull quotes |
| Body/interface | Inter            | Reading text, controls, and interface copy         |
| Technical      | JetBrains Mono   | Short labels, metadata, and code-related text      |

Use the semantic font roles `--font-display`, `--font-editorial`, `--font-body`, and `--font-mono`. Font assets declare a swap fallback so text stays available while fonts load. Only Space Grotesk and Inter are preloaded on the current temporary page; the editorial and mono assets load when used.

Typography tokens provide fluid display, editorial, section, subsection, body, supporting, and label sizes, plus tight/heading/body line heights and tracking. `Heading` separates semantic heading level from display style; use real heading levels in document order, choosing `variant="display"`, `"editorial"`, `"section"`, or `"subsection"` for visual role. `Text` variants are body, supporting, label, and technical. Avoid one-off pixel sizes and heading jumps; add or adjust a shared token when a true new role appears.

## Spacing and layout

Spacing uses a four-pixel base with named steps from `--space-1` through `--space-32`. Apply those steps for component gaps and padding. Page gutters and section rhythm use fluid `clamp()` tokens so editorial layouts can breathe on wide screens and stay usable on small ones.

Use `Container` for a predictable content edge, with `narrow`, `content`, `wide`, and `full` widths. Use `Section` to express semantic section spacing (`compact`, `default`, or `loose`) and an optional local theme. These are starting points: a feature can use grids, asymmetry, overlap, or full-bleed media when the content calls for it.

Tailwind v4 breakpoints are extended in `@theme`: `xs` 30rem, `sm` 40rem, `md` 48rem, `lg` 64rem, `xl` 80rem, and `2xl` 96rem. Prefer content-driven wrapping and fluid type before adding a breakpoint-specific exception.

## Surfaces and depth

`Surface` offers three intentional treatments: default, elevated, and glass. Default uses a quiet border and semantic surface; elevated adds one restrained shadow; glass uses a translucent semantic surface and a modest blur. Do not stack these treatments by default. Use `Divider` for a quiet structural break. Radius and shadow tokens define the available depth; reserve floating depth for actual overlays, not every content group.

## Motion

Motion tokens are `--motion-instant` (100ms), `--motion-fast` (140ms), `--motion-normal` (240ms), and `--motion-slow` (420ms), with standard, emphasis, and entrance easing curves. The current button uses a short color/border/press transition. Use CSS for small state changes. Future multi-step or scroll-driven animation should be selected after its motion design is known; no animation library is installed.

Always preserve a clear non-animated final state and honor `prefers-reduced-motion`. Avoid motion that blocks reading, essential controls, or route navigation. 3D motion and scroll-driven sequences follow the performance and fallback requirements in [ARCHITECTURE.md](ARCHITECTURE.md).

## Reusable primitives

The initial primitives live in `src/components/ui` and remain Server Components:

- `Button`: native button with primary, secondary, and quiet variants; small, medium, and large sizes; native disabled behavior. Every size preserves a 44px minimum touch height.
- `Container`: responsive content width and gutters.
- `Section`: semantic section, optional spacing, and local light/dark theme.
- `Heading`: semantic `h1`–`h6` level independent of its display/editorial/section style.
- `Text`: paragraph styles for body, supporting, label, and technical content.
- `Divider`: decorative semantic horizontal rule.
- `Surface`: default, elevated, or glass visual treatment without implicit padding or content semantics.

Prefer native links for navigation and native buttons for actions. Keep primitives focused on markup and token-backed presentation; feature decisions, data, and content belong above them. Do not add a UI library or another primitive until repeated product use demonstrates the need.
