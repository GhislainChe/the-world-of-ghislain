# Application architecture

## Shape of the application

The product is a modular monolith: one Next.js application with clear feature and runtime boundaries. The App Router owns routing, metadata, route layouts, route loading/error states, and the public or private route groups. UI composition stays in React; data and interaction logic stay with the feature or server boundary that owns them.

```text
src/
  app/
    (public)/           Current public route group
    (studio)/           Add only if private management is approved
  components/
    ui/                 Cross-feature, brand-aware primitives
    layout/             Shared page composition when it becomes useful
    navigation/         Navigation components when navigation is designed
  features/<feature>/   Feature-owned components, schemas, and logic
  experience/           Isolated interactive 3D experiences, added later
  server/               Server-only application services and data access
  lib/                  Browser-safe utilities and shared validation
  config/               Public, non-secret application configuration
  hooks/                Reusable client hooks only when needed
```

The current implementation has `app/(public)`, `components/ui`, and `lib`; it does not pre-create empty layout, navigation, feature, experience, server, config, hook, or shared-type folders. Feature examples include home/story, projects, playground, journal, timeline, contact, and a future studio area; create each only when its first useful module exists. Add an `(studio)` route group only if private management is approved, with authentication and access policy defined before implementation. Keep route-specific files such as `not-found.tsx` in the route tree. Add route-specific `loading.tsx` and `error.tsx` only when that route has a real loading or recovery experience.

## Ownership and communication

- **Routes and layouts** compose features and set document-level metadata. They do not become general purpose data layers.
- **`components/ui`** contains small, stable interface primitives that can serve multiple features. It may depend on shared tokens and browser-safe utilities, not feature-specific business logic.
- **`features/<name>`** owns one user-facing capability. Keep its components, schemas, data shaping, and feature-only types together. Give other modules a small public entry point when cross-feature reuse becomes necessary; do not import another feature's internal files.
- **`components/layout`** owns repeated page framing and content composition, not domain rules. Add it when repeated layout needs appear.
- **`server`** owns server-only use cases, repositories, authentication, and external integrations when those capabilities are approved. Keep credentials out of client modules and validate data at boundaries.
- **`lib`** is for genuinely shared, browser-safe functions. Do not move a one-feature helper here just to make it look global.
- **`config`** is for static public settings. Secrets belong in validated server environment handling, never public config.
- **Types** live beside the feature or component that owns them. Add a shared type module only after multiple modules have the same stable contract.

Feature modules communicate through their exported UI, types, or server use cases. They do not reach into one another's private implementation. Shared visual behavior belongs in UI primitives; shared domain behavior belongs in an explicit domain or server module.

## Naming and imports

- Use kebab-case filenames (`section-heading.tsx`, `use-reduced-motion.ts`). Export React components in PascalCase and types with PascalCase names.
- Prefix actual React hooks with `use`; do not create hook wrappers around static values.
- Name unit/component tests `*.test.ts(x)` and browser tests `*.spec.ts`.
- Use the configured `@/` alias for imports across `src`; use relative imports only for adjacent files within the same small module.
- Group Node built-ins and packages before local imports, separated by a blank line. Prefer direct module imports to growing barrel files.
- Keep component props typed from React's element attributes and add only the feature-specific options that the component owns.

## Rendering, data flow, and state

React Server Components are the default. Keep layouts, route composition, content, and read-only feature views on the server. Add a `'use client'` boundary at the smallest component that needs browser APIs, event-driven state, effects, or client-only animation. Server modules must not enter a client import graph; client props should be serializable and contain only the data needed for that interaction.

Read flow: **route Server Component → owning server use case/repository when needed → validated, serializable view data → UI or a small Client Component**. Today the temporary home has no data dependency. Do not add repositories, fetch wrappers, or service abstractions until a real data source exists.

Keep transient interaction state in the component that owns it. Use URL state when a choice should be shareable or navigable. Use a provider only for a value that is genuinely needed across a subtree and cannot be expressed through composition. There is no app-wide client state requirement today, so no global state library or provider is installed.

Validate untrusted input at route, form, and integration boundaries with the existing Zod dependency. Use Next.js `notFound()` for missing resources and route `error.tsx` boundaries for recoverable route failures when those routes are added. Preserve useful server diagnostics, show a safe and specific recovery message to visitors, and never silently swallow an error or expose credentials in error output.

## Client and server boundaries

The current homepage, layout, not-found page, and new UI primitives are Server Components. A primitive can still appear inside a Client Component subtree; add `'use client'` to the primitive itself only if it starts owning browser behavior. Keep browser-safe validation and utilities separate from `src/server`. If a server-only module is added, make that boundary explicit and never export secrets through page props or public runtime configuration.

## Future 3D experience boundary

3D is a purposeful, optional experience inside the product, not the foundation every route must load. No 3D package or scene is included in this stage.

When the first experience is approved, add a focused module under `src/experience/<experience-name>/` with scene composition, objects/materials, asset manifest, and interaction adapter only as needed. Keep scene-specific components out of `components/ui`; share a 3D helper only after two scenes prove the abstraction is real. Keep story, project, and contact content in normal route/feature data rather than baking it into a scene.

Load an interactive scene behind a client boundary and lazy import so routes that do not use it pay no 3D bundle cost. Keep DOM content and controls as the accessible source of meaning: pair canvas-only information with headings, text, and keyboard-operable HTML controls; expose scene actions through a narrow callback contract. A scene may enhance navigation or storytelling but cannot be the only way to access essential information.

Use compressed, versioned model and texture assets under `public/models` and `public/textures` when those directories first have assets. Load assets on demand, avoid duplicating shared textures, and measure transfer size, frame time, and memory on target devices. Provide a static or reduced-detail fallback for narrow screens, low capability, failed WebGL, and `prefers-reduced-motion`. Respect visibility and motion preferences before running continuous animation. Do not add physics or a general scene framework unless the interaction needs it and a measured prototype supports the choice.

Three.js, React Three Fiber, Drei, GSAP, physics, and the actual scenes remain deliberately deferred. The future scene should express a specific part of Ghislain's story or creative practice; if removing 3D would not change the meaning, the scene has not earned its cost.
