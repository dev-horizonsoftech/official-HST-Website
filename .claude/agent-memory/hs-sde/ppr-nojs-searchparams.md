---
name: ppr-nojs-searchparams
description: Under cacheComponents + PPR, any Suspense hole reading searchParams streams into <div hidden id="S:0"> and needs JS to show, even for crawler UAs; breaks "filters work without JS"
metadata:
  type: project
---

On Next 16.4 with `cacheComponents` and `partialPrefetching`, a page that awaits `searchParams` inside `<Suspense>` ships the static shell with the fallback, then streams the real content into `<div hidden id="S:0">` and swaps it in with an inline script. With JS disabled the visitor only sees the fallback. Googlebot UA gets the same output (no blocking render). `ensureStatic` does not help: it forbids request-time rendering.

Found 2026-11-25 (HS-027) on /system/content: the JobList GET forms and server filtering are correct (curl shows the right counts), but a no-JS browser never sees them.

**Why:** prd-jobs.md acceptance requires `/jobs` filters to work with JavaScript disabled.
**How to apply:** when building `/jobs`, raise this with the sponsor before choosing: e.g. render filters/results without a Suspense hole (check whether the build allows it), a `htmlLimitedBots`-style blocking config, or accept JS-only filtering with the GET URLs still crawlable. Verify with Playwright `javaScriptEnabled: false`, not curl. See [[next16-routing-gotchas]].
