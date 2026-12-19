---
name: tailwind-theme-var-treeshake
description: Tailwind v4 drops @theme variables nothing references; var(--token) in an inline style alone leaves it undefined (logo tokens painted black)
metadata:
  type: project
---

Tailwind v4 emits a `@theme` variable into `:root` only if a scanned class or CSS references it. A `var(--color-logo-glow)` inside a React `style={{}}` does NOT count, so the variable is missing and SVG stops paint black. Fix used in HS-053 (Wordmark.tsx): write the token as a literal arbitrary-property class, e.g. `[stop-color:var(--color-logo-glow)]` or `[fill:var(--color-logo-deep)]`. That keeps the var emitted without using the generated `fill-logo-*` utilities (which logo.md forbids). Verified with `@tailwindcss/node` compile().

**Why:** the logo tokens are mark-only and have no utilities in use, so they were tree-shaken.
**How to apply:** any token used only through var() in TSX needs a scanned class reference. On 2026-12-14 the running dev server on 5001 still lacked the vars after the fix because its globals.css theme block was stale (see [[footer-flood-and-stale-css]]); a re-save of globals.css by its owner fixes that.
