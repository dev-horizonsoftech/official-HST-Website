---
name: verify-with-stale-dev-css
description: When the lead's dev server serves stale Tailwind CSS and may not be restarted, compile globals.css offline and inject it into the headless tab to verify
metadata:
  type: project
---

HS-057 (2026-12-14): the running dev server on 5001 served a CSS chunk without the new night tokens/utilities (bg-night, text-on-night), so the hero rendered transparent. Rule from the lead: never restart their server. Verification that worked: a script using `compile` from `@tailwindcss/node` plus `Scanner` from `@tailwindcss/oxide` (sources: src/**/*), run from a copy placed in the repo root (so node resolves node_modules), then delete the copy; wrap the output CSS in a JS file that appends a `<style>` and run it with `browse eval <file>` after each `goto`.

Also: globals.css has a global `[data-statement-word]` rule (StatementPin) that hijacks any element with that attribute (animation-name hs-word-on, timeline --statement). Use a distinct data attribute for new scroll words.

**Why:** lint, tsc and unit tests pass while the browser shows an unstyled page; the stale chunk is invisible to them.
**How to apply:** after adding token-based classes, curl the served CSS and grep the selector (see [[footer-flood-and-stale-css]]); if stale, verify with injected CSS and tell the lead a restart is needed.
