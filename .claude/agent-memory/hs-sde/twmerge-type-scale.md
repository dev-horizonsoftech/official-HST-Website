---
name: twmerge-type-scale
description: cn() must know custom tokens - text-* (drops text-h1 next to text-soft) and radius (rounded-lg cannot override rounded-panel)
metadata:
  type: project
---

`cn()` in src/lib/utils.ts uses `extendTailwindMerge` with the type-scale names (display, h1..h4, lead, body, small, eyebrow, meta). Without it, tailwind-merge classifies `text-h1` as a text COLOR and drops it when `text-soft` (or any color) follows, so headings silently lose their size.

**Why:** found while building HS-010/012 (2026-11-24); tailwind-merge v3 treats unknown `text-*` values as colors.
**How to apply:** if hs-cdo adds or renames a `--text-*` token in globals.css, update the list in utils.ts in the same change.

Same family, radius (HS-051, 2026-11-25): utils.ts does not extend the `radius` theme, so `cn("rounded-panel", "rounded-lg")` keeps both and CSS order wins (panel, 40px). `<CreamFrame className="rounded-lg">` therefore rendered 40, not the 30 everyone believed; the hero card now uses a plain Link. Measure computed radius, do not trust the className. Fix belongs in utils.ts (blast radius: every cn caller with a token radius).
