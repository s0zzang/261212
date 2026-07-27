# Repository Guidelines

## Project Structure & Module Organization
This repository is a Vite + React + TypeScript app for an invitation site.

- `src/`: application source code.
- `src/main.tsx`: React entry point.
- `src/App.tsx`: top-level page composition.
- `src/styles/`: global and app-specific CSS (`globals.css`, `App.css`).
- `src/assets/`: static assets used by the app (fonts, etc.).
- `public/`: publicly served files (images and other static resources).
- Root config: `vite.config.ts`, `eslint.config.js`, `tsconfig*.json`.

## Build, Test, and Development Commands
Use Yarn (lockfile is `yarn.lock`).

- `yarn dev`: start local dev server with HMR.
- `yarn build`: run TypeScript project build (`tsc -b`) and create production bundle.
- `yarn preview`: serve the built app locally for validation.
- `yarn lint`: run ESLint across the project.

Run from repository root: `cd /Users/sozzang/gits/invitation && yarn dev`.

## Coding Style & Naming Conventions
- Language: TypeScript + TSX for React components.
- Indentation: 2 spaces; keep files formatted consistently with existing code.
- Strings: current codebase uses both quote styles; prefer one style per file and avoid churn-only edits.
- Components: `PascalCase` for component names/files (for example, `InvitationHero.tsx`).
- CSS: kebab-case class names and scoped style files under `src/styles/`.
- Linting: follow `eslint.config.js` (TypeScript + React Hooks + React Refresh rules).

## Testing Guidelines
There is currently no automated test framework configured in `package.json`.

- Minimum gate today: `yarn lint` and `yarn build` must pass before PR.
- For UI changes, include manual verification notes (desktop + mobile).
- If adding tests, place them near source as `*.test.ts`/`*.test.tsx` and document the runner command in `package.json`.

## Commit & Pull Request Guidelines
Git history is minimal (`first commit`), so conventions are not yet strict.

- Commit messages: short, imperative, and scoped (for example, `feat: add schedule section`).
- Keep commits focused; avoid mixing refactors with feature work.
- PRs should include: summary, changed files/areas, verification steps, and screenshots/GIFs for UI changes.
- Link related issues/tasks when available.
