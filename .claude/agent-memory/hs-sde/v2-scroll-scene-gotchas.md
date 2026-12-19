---
name: v2-scroll-scene-gotchas
description: Design v2 CSS scroll scenes - hero scale overflow, sticky containing blocks, axe on StatementPin words, no-JS checks in Playwright
metadata:
  type: project
---

Found building HS-027 (2026-11-25):

1. HeroFramed scales the frame to 1.08; `body { overflow-x: clip }` does NOT stop it (body overflow propagates to the viewport as hidden, so scrollWidth grows and scrollTo can scroll sideways, and the frame's bottom peeks under the next section). Fix: `overflow-clip` on `[data-hero-track]` (clip, not hidden, so sticky still works).
2. Sticky needs a tall containing block: in StackingCards the `li` is sticky, not the `article` inside it. StatementPin's track must be the direct parent of the sticky stage, so `pb-section` goes on an outer wrapper (border-box height would eat the travel).
3. axe flags StatementPin's aria-hidden words at 0.2 opacity as color-contrast (serious). The smoke spec excludes `[data-statement-word]` with a comment citing motion.md 3.7.
4. Playwright `page.evaluate` hangs with `javaScriptEnabled: false`; check no-JS with a full-page screenshot instead.
5. A white card on an ink surface needs the semantic vars re-pointed (`lightScope` in Schematic.tsx); `meta`/`eyebrow` utilities read `--muted-foreground`/`--text-soft`, which are light grey on ink.

**Why:** none of these show up in lint, tsc or build; only in a browser.
**How to apply:** any new scroll scene or scaled panel: check scrollWidth at the scaled state and test sticky at lg in Chrome. See [[next16-routing-gotchas]].
