---
name: e2e-against-dev-server
description: Running tests/e2e against the shared dev server on 5001 without triggering a build; parallel-worker flake on /contact
metadata:
  type: project
---

`playwright.config.ts` reuses a running server only if its URL answers OK. If `/` returns 500 (another engineer mid-refactor), Playwright runs its webServer command, which is `npm run build` — a build nobody asked for, which writes into `.next` beside the dev server.

**Why:** on 2026-12-18, `PW_PORT=5001 npx playwright test` started a build because Home was 500ing from another engineer's work.

**How to apply:**
- Use a no-webServer config instead (one exists at `.gstack/browse-reports/2026-12-18-v3-forms/pw.config.mjs`, with baseURL 5001 and both projects).
- Run with `--workers 1`. With parallel workers on the dev server, /contact can briefly carry two forms (the Suspense fallback plus the prefilled one; see [[searchparams-prefill-suspense]]), and the strict locators fail.
