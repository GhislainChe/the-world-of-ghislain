# Project overview

## Product direction

The World of Ghislain is a personal digital experience combining storytelling, software engineering, creative expression, entrepreneurship, and purposeful interactive technology. The wordmark is `ghislain`; the tagline is “I build what people use and feel.” The approved primary brand color is burgundy `#800020`. The visual direction balances editorial light and dark environments with expressive typography and meaningful interaction.

## Current implementation

The application uses the Next.js App Router, React Server Components by default, strict TypeScript, Tailwind CSS v4, semantic local fonts, light/dark section tokens, and a small token-backed UI primitive set. The existing homepage remains a temporary engineering page. The design system and module boundaries are being established before building the final public experience.

Stage 1A and Stage 1A.1 foundations are complete. Stage 1B architecture and design system foundations are implemented. No 3D engine, backend integration, authentication, administration, or final homepage has been implemented.

## Engineering approach

Use a modular monolith and add feature modules when they own real user-facing capabilities. Keep routes server-rendered unless browser interaction requires a small Client Component. Keep UI, stories, data access, and future 3D experiences separate, while letting editorial sections choose different compositions and themes. Consult [Architecture](ARCHITECTURE.md), [Design system](DESIGN_SYSTEM.md), and [Roadmap](ROADMAP.md) for current conventions and stage boundaries.
