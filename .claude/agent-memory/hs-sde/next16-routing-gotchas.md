---
name: next16-routing-gotchas
description: Next 16.4 with cacheComponents + partialPrefetching - unknown dynamic slugs return 200 unless ensureStatic="navigation"; page openGraph objects drop the root opengraph-image
metadata:
  type: project
---

1. Dynamic routes: `dynamicParams` is banned under cacheComponents. With partialPrefetching on, an unlisted slug's first request gets the App Shell with a 200 and notFound() streams in later (noindex, but a soft 404). `export const ensureStatic = "navigation"` on the page makes the first request wait, so it returns a real 404. Used on src/app/services/[slug]/page.tsx (HS-014, 2026-11-24).
2. A page-level `openGraph` object replaces the root `opengraph-image.tsx` image; only Home kept og:image. `buildMetadata` now names `/opengraph-image` explicitly for og and twitter.
3. Redirects pass the request query through: `/?page_id=53` lands on `/about?page_id=53`; canonical tags cover it.

**Why:** both were found only by curling a `next start` build; lint, tsc and unit tests pass either way.
**How to apply:** any new dynamic route copies the ensureStatic line; after metadata changes, curl one inner page for og:image. See [[confirm-gating-model]].
