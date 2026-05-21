# Recordly

A browser-based screen recording and video editing app — free, open-source, runs entirely in the browser. Features auto-zoom, cursor effects, styled backgrounds, webcam overlays, and a full timeline editor. No account, no cloud, no compromise.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, Tailwind CSS v3, Pixi.js v8, GSAP, PixiJS Filters
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/recordly-app/` — React + Vite frontend (screen recorder + video editor)
- `artifacts/api-server/` — Express API server
- `lib/db/src/schema/index.ts` — DB schema (projects table)
- `lib/api-spec/openapi.yaml` — OpenAPI spec (source of truth for API contracts)
- `lib/api-client-react/src/generated/` — Generated React Query hooks
- `lib/api-zod/src/generated/` — Generated Zod validators

## Architecture decisions

- Tailwind v3 (not v4) — the Recordly UI was built with Tailwind v3 config (.cjs format). Requires postcss.config.js.
- Pixi.js for canvas rendering in the video editor viewport and annotation overlays.
- PixiJS filters (`@pixi/filter-drop-shadow`, `@pixi/filter-motion-blur`) for real-time effects.
- Electron-free web build — `electronMock.ts` stubs out the `window.electronAPI` for browser compatibility.
- Projects saved server-side via REST API (name, videoFileName, thumbnailDataUrl, projectData JSON blob).

## Product

- **BrowserHome**: Landing page with upload, try demo, and project browser
- **VideoEditor**: Full timeline-based video editor with playback, annotations, captions, zoom, cursor effects, webcam overlay, export (MP4, GIF)
- **Project management**: Save/load projects server-side

## User preferences

_Populate as needed._

## Gotchas

- `vite-env.d.ts` must NOT reference `../electron/electron-env` — this is a web-only build
- Tailwind v3 requires `postcss.config.js` — do not switch to `@tailwindcss/vite` plugin
- `@pixi/filter-*` packages have peer dep warnings about `@pixi/core@^7` but work fine with pixi.js v8 via `pixi-filters`
- Run `pnpm --filter @workspace/api-spec run codegen` after any OpenAPI spec change

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
