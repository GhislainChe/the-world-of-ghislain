# Design system foundation

Approved palette: burgundy `#800020`, deep burgundy `#450013`, crimson `#AB193F`, soft burgundy `#E9CED5`, muted rose `#B68B96`, obsidian `#0B0B0F`, graphite `#19191D`, ivory `#F5F3EE`, white `#FFFFFF`, silver `#B8B8C0`.

`src/app/globals.css` centralizes semantic surface, text, border, action, accent, focus, status, disabled, typography, spacing, container, radius, shadow, motion, and stacking tokens. Light and dark schemes are supported; sections can opt into either environment with `data-theme="light"` or `data-theme="dark"`. Focus indicators and reduced motion are included. The approved font families are self-hosted as Latin WOFF2 assets and loaded with `next/font/local`; license texts are kept beside the assets in `public/fonts`.

Tokens are a base, not a fully audited design system; check contrast for each actual foreground/background pairing as new components are introduced.
