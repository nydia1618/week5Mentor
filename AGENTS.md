# AGENTS.md

## Purpose

Instructions for AI coding agents working in this repository.

## Project Snapshot

- Stack: React 19 + Vite 6 + plain CSS + Vitest + React Testing Library.
- App type: single-page auth UI with local state-based page switching (no router).
- Main requirement prompts live in [resources/prompts.md](resources/prompts.md).

## Runbook

- Install deps: `npm install`
- Dev server: `npm run dev`
- Test suite: `npm test`
- Lint: `npm run lint`
- Production build: `npm run build`
- Preview build: `npm run preview`

## Code Layout

- Entry point: [src/main.jsx](src/main.jsx)
- Root app shell and page switching: [src/App.jsx](src/App.jsx)
- Reusable UI components: [src/components](src/components)
- Page-level auth components: [src/pages/Auth](src/pages/Auth)
- Tests (top-level, not colocated): [tests](tests)

## Conventions To Follow

- Keep React components as default exports (current pattern).
- Prefer functional components and `useState` for local form state.
- Keep auth page styles in [src/pages/Auth/Auth.css](src/pages/Auth/Auth.css) unless a feature clearly needs a new CSS file.
- Keep component-specific styles in paired `Component.css` files in the same folder as the component.
- For tests, use Vitest + React Testing Library patterns shown in [tests/auth.test.jsx](tests/auth.test.jsx) and setup from [tests/setup.js](tests/setup.js).
- Place new tests in the top-level [tests](tests) directory.

## Known Gotchas

- [src/App.jsx](src/App.jsx) currently uses `setCurrentPAge` (capitalization typo in name). Preserve behavior if you refactor state naming.
- [src/components/Header/Header.jsx](src/components/Header/Header.jsx) uses a placeholder `isAuthenticated = false`; avoid introducing real auth logic unless requested.
- React StrictMode is enabled in [src/main.jsx](src/main.jsx), so some dev-only behavior can run twice.

## Working Agreement For Agents

- Prefer minimal, targeted edits over broad rewrites.
- Do not introduce new frameworks (router/state libs/CSS-in-JS) unless explicitly asked.
- If implementing tasks from [resources/prompts.md](resources/prompts.md), match existing project structure and testing placement.