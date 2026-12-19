---
name: footer-flood-and-stale-css
description: Footer flood circle must be clipped by a tall wrapper (HS-050); dev server and build can serve stale globals.css after a scripted write
metadata:
  type: project
---

HS-050 (2026-11-25): the footer's 600px circle scales to 6000px; with only `overflow-x-clip` its lower half added ~2,400px of scroll below the footer. Fix: `[data-footer-flood]` wrapper (globals.css 4e) at `inset: -2800px 0 0`, `overflow: clip`, `pointer-events: none`, circle `top: 2800px` inside it. The wrapper sits at z-30 over the previous section, so `pointer-events: none` is load-bearing (the request-talent form underneath must stay clickable). If the circle size or scale ever changes, `--flood-reach` must stay >= size x scale / 2 - size / 2. Guarded by the "Home footer" tests in tests/e2e/home.spec.ts.

Wordmark matches reference A (measured live): baseline on the card's bottom edge, only round overshoot cut; copyright beside the baseline 20px off the edge from md, stacked above the word on phones.

Gotcha: a python in-place write to globals.css was not picked up by the running `next dev` (Turbopack) AND a fresh `npm run build` minutes later still compiled the old CSS (shared .next/cache/turbopack). Re-saving the file with the Edit tool fixed both. **How to apply:** after editing globals.css, curl the served `[root-of-the-server]*.css` chunk and grep for the new selector before measuring anything.
