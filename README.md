# Studio (Keizersgracht)

Marketing and portfolio site for **Studio** — custom software, automations, and AI built around how teams already operate.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack, Cache Components)
- **UI:** React 19, Tailwind CSS v4, TypeScript
- **Testing & Linting:** Vitest, ESLint (`eslint-config-next`)

## Getting Started

Requires **Node.js 22+** (matches CI).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

> **Windows PowerShell note:** If execution policy blocks `.ps1` shims (`npm`, `npx`, `next`), run `npm.cmd`, `npx.cmd`, or `.\node_modules\.bin\next.cmd`.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local Next.js dev server (Turbopack) |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint across the repository |
| `npm test` | Run Vitest unit and data smoke tests |
| `npx tsc --noEmit` | Run TypeScript typechecking |

## Repository Layout

```text
src/
  app/                  App Router entrypoints, metadata, and global styles
  components/
    layout/             Navbar, footer, and intro splash
    sections/           Page sections and interactive project diagrams
    ui/                 Shared UI primitives (buttons, badges, sliders, etc.)
  data/                 Structured site content (projects, principles, team) & tests
  lib/                  Shared utilities & tests
public/assets/          Static images, partner logos, and SVG icons used by the site
docs/brand/             Brand system and illustration guidelines (PDF & HTML)
scripts/brand/          Generator scripts for the brand guideline PDFs
.github/                CI workflow (test, lint, typecheck, build) and Dependabot config
```
