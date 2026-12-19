---
name: kora-reference-measuring
description: How to measure reference A (kora.framer.media) live and what its comparison scene really does; numbers the docs lacked
metadata:
  type: reference
---

Reference A (Kora Framer template) is measured with the repo's Playwright + system Chrome from a script outside the repo. Framer reports `font-weight: 400` on headings but renders ~585 on the variable axis (spec section 2 now says so).

Comparison scene (HS-027), measured 2026-11-25 at 1440x900: track 3150px (350vh) with one 100vh sticky stage; heading enters at -0.51 to -0.18 viewports (opacity, scale 1.1, y -300); over the first pinned viewport its two lines fly apart (x +-2000px, rotateY +-60deg in perspective 1200, scale to 1.5, opacity 1-p) while the stage scales 0.7 to 1; swap at 1.55 viewports (cards 500x650, +-260px, second waits behind at scale 0.8). The doc's "card grows 350 to 500" is just the stage scale.

Services stack: lead is 30px weight-600 grey (not 17px); oversized 912x954 img nodes in the media box are a hidden variant, the visible photo is a plain cover fill.

**How to apply:** reuse the scratchpad scripts pattern (tree dump of rects/styles per y range; text-anchored sampler across scroll) rather than reading screenshots. See [[v2-scroll-scene-gotchas]].
