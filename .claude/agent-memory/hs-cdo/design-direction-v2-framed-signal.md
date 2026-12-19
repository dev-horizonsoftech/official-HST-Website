---
name: design-direction-v2-framed-signal
description: v2 system "Framed Signal" (HS-026 part 1, 2026-11-24) for the prime-vendor staffing repositioning: key rulings and why
metadata:
  type: project
---

Written to docs/design/v2/ (direction, tokens.css, motion, components, build-plan). Page layouts are part 2, waiting on the new sitemap from hs-pm/hs-cmo.

Rulings and reasons:
- Ember shifted #C4461B -> #F25A1D and became a FILL with ink text (5.34:1); ember text only at 24px+ on paper/white, never on stone (2.82). New ember-hover #FF7A42, ember-mark #FFC9AB (Highlight). Why: staffing brand needs an energetic action colour; orange is unclaimed among staffing firms (blue/green).
- SUPERSEDED 2026-11-25 by [[skin-v2-1-bright]]: serif retired. Was: Serif display kept (Newsreader, weight 400 -> 500, display up to 96px). Why: distinction from all-sans staffing competitors; 3 of 4 sponsor references use serif.
- IBM Plex Mono retired; labels = Instrument Sans wdth 75 (needs next/font axes ["wdth"]; fallback is keep Plex Mono). Why: two families max.
- Pill buttons/header, framed panels radius 20->32px inset 8->16px. Header = floating pill that never hides; offset lives on <main>, HeroFramed cancels it.
- Scroll effects are CSS scroll-driven only (no JS); Firefox/older Safari get static layout. Reveal = server markup + one RevealObserver; content visible without JS.
- Budget: max 2 pinned scenes and 150svh pinned travel per page; job/form/legal pages have no reveals or scroll effects.
- Sponsor references are named "reference A-D" in specs, never by name.

How to apply: review HS-027 work against docs/design/v2/*; tokens.css compiled clean with the project's Tailwind on 2026-11-24. Open sponsor items: orange accent, pay range on job cards, nav labels from sitemap. Related: [[sponsor-review-on-running-site]].
