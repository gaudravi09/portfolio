<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Portfolio

Personal portfolio of Ravi Gaud: a single page built with Next.js 16 (App Router), React 19 and strict TypeScript. See `README.md` for the project structure and how to update content.

## Commands

- `npm run dev` starts the development server
- `npm run lint`, `npm run typecheck`, `npm run format:check` and `npm run build` should all pass before committing

## Conventions

- Plain CSS only, no UI or styling libraries. Icons and illustrations are inline SVG.
- Site content lives in `src/data/resume.ts`, not in components.
- Prettier settings are in `.prettierrc.json`.
