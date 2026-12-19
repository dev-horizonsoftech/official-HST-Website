---
name: review-mode
description: Local review mode (HS_REVIEW=1 / tags) - two gate tiers in src/lib/content.ts, which helpers stay strict, and why a second dev server cannot verify it
metadata:
  type: project
---

Review mode (built 2026-11-25, sponsor request via coordinator): `HS_REVIEW=1` in development reveals unconfirmed and `confirm: "sample content"` items with no per-item tag plus one `ReviewIndicator` pill (src/components/review/); `HS_REVIEW=tags` adds an "Unconfirmed" badge per piece. Production ignores both (NODE_ENV inlined).

Two tiers on purpose: strict `confirmed/isShown/shown/richParts/resolveText` never reveal (metadata, JSON-LD, sitemap, and components that cannot tag such as footer address, PageHeader lead, CtaBand body); review-aware `reveal/revealFact/revealed/reviewParts` are used only by renderers that can tag (Gate, FactValue, RevealList, RichTextView, FeatureList, FaqList, ProcessSteps, FactRows).

**Why:** a sponsor judging design must not mistake an untagged revealed fact for a confirmed one; tags everywhere wrecked the design, hence the two levels.
**How to apply:** a page gating a block itself uses `<Gate>`; never call strict helpers for visible gated copy you want reviewable. Only one `next dev` can run per folder (lock), so review mode is verified by unit tests (renderToStaticMarkup) unless the sponsor's 5001 server runs with the flag. See [[confirm-gating-model]].
