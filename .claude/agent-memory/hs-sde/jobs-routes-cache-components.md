---
name: jobs-routes-cache-components
description: How /jobs routes stay static with an empty jobs.ts under Cache Components (sentinel param, cached today, conditional searchParams in metadata)
metadata:
  type: project
---

Built 2026-11-25 (HS-035 to HS-038):

1. `generateStaticParams` must return at least one param under `ensureStatic = "navigation"`; with `jobs = []` the build would fail. `jobKeyParams()` in src/app/jobs/_lib/routes.ts returns `{ key: "none" }`, which fails the `j`+digits pattern and prerenders the 404.
2. Posted labels need "today"; a bare `new Date()` breaks prerender. `getToday()` in src/lib/date.ts is `"use cache"` + `cacheLife("days")`.
3. /jobs `generateMetadata` reads `searchParams` (for filtered-URL noindex) only when open jobs exist. With zero jobs the page is fully static, and dynamic metadata on a fully static page is a build error.
4. Filtered /jobs views stream into a hidden div (see [[ppr-nojs-searchparams]]); the Suspense fallback is the full unfiltered board, so no-JS visitors see roles but a no-JS filter submit shows the unfiltered list.
5. A `loading.tsx` in src/app/jobs made /jobs, /jobs/faq and /jobs/submit-resume stream into `<div hidden id="S:0">` even though the build marked them static: no-JS visitors saw an empty page. Removed it; JobResultsRegion gives the pending state instead.
6. The /jobs FAQ teaser links to FaqList's index ids (`${groupId}-${n}` of the items it renders), so gating a question shifts later anchors; `faqAnchors()` recomputes them.

**Why:** the >0-jobs path cannot be built locally without real roles (no fake jobs, ever), so items 3 and 4 have not been seen in a production build with roles.
**How to apply:** when the first real role lands, build and curl `/jobs`, `/jobs?type=contract`, a detail page and a stale-slug URL (expect 308) before shipping. See [[next16-routing-gotchas]].
