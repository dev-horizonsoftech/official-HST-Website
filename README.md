# Horizon Softech website

Next.js App Router site for horizonsoftech.net. Project rules are in `CLAUDE.md`; tickets are in `docs/backlog.md`.

```bash
npm install
npm run dev        # http://localhost:4500
npm run lint && npm run typecheck && npm run test && npm run build
npm run e2e        # Playwright with axe; builds and starts the site on port 4500
```

Copy and company facts live in `src/content/*.ts`. Design tokens live in `src/app/globals.css`; the spec is in `docs/design/`.
