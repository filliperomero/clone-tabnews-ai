# AGENTS.md

## Project

**curso-ia** is a Next.js app built as a course exercise ("curso de IA" = "AI course"). The goal is to build a clone of TabNews. The GitHub repository is `filliperomero/clone-tabnews-ai`.

## Stack

- Next.js (App Router, code lives in `app/`)
- React
- TypeScript
- Plain CSS for styling
- ESLint (`eslint-config-next`) for linting and Prettier for formatting
- Vitest for tests

## Commands

- `dev`: start the dev server (`next dev`)
- `build`: production build (`next build`)
- `start`: serve the production build (`next start`)
- `lint`: lint the project with ESLint (`eslint`)
- `format`: format all files with Prettier (`prettier --write .`)
- `format:check`: check formatting without changing files (`prettier --check .`)
- `test`: build the app, start it on a free port, run the Vitest tests in `tests/` and stop the server (`next build && vitest run`)

A Husky pre-commit hook runs lint-staged, which applies `eslint --fix` and `prettier --write` to staged files. Unfixable ESLint errors or warnings block the commit.

Use pnpm to run commands and manage dependencies (e.g. `pnpm lint`).
