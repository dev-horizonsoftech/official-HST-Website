---
name: logo-first-light-d2
description: 2026-12-14 First light logo adopted provisionally for D2; rulings on variants, Manrope wordmark, logo tokens, favicon
metadata:
  type: project
---

On 2026-12-14 the sponsor said "I think I like the first light logo" (round 4, concept 15). It is a tentative D2 lead. hs-cdo approved implementation the same day. Spec: docs/design/v2/logo.md.

Rulings:
- The name stays in **Manrope 600, -0.035em, 20 px**, not Geist (the boards used Geist). **Why:** one-family system, no second font request. The mark is the identity.
- Four variants: default (ink ground), on-ink (#0E5C4D ground), on-green (ink mono, because the gradient's green stop dissolves into the panel), mono (currentColor). The wide-gap geometry is for mono and anything under 24 px.
- New mark-only tokens: --color-logo-glow/lime/mid/deep, added to globals.css and tokens.css. The stop at 0.715 reuses --color-green.
- Header and footer box 28 px, gap 10 px, clear space 0.25 x box, minimum 16 px.
- Gradient ids unique per instance (defs inside display:none fail to paint).

**How to apply:** the tones are provisional pending a token pass on the running site. No trademark search has been done (needed before Gate 3). See [[sponsor-review-on-running-site]].
