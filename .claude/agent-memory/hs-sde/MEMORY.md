# hs-sde memory

One line per memory file: `- [Title](file.md) — hook`.
- [cn() token gaps](twmerge-type-scale.md) — tailwind-merge drops text-h1 next to text-soft; rounded-lg cannot override rounded-panel
- [Confirm gating model](confirm-gating-model.md) — Fact/RichText/Gated helpers and which sections are hidden at launch pending sponsor
- [Forms gotchas](forms-gotchas.md) — 1MB action body limit vs 5MB resume, form reset echo, client-side timing check, delivery stub
- [v2 scroll scene gotchas](v2-scroll-scene-gotchas.md) — hero scale overflow, sticky parents, axe on statement words, no-JS testing
- [PPR hides searchParams content without JS](ppr-nojs-searchparams.md) — Suspense hole streams into div hidden; no-JS /jobs filters invisible
- [Next 16 routing gotchas](next16-routing-gotchas.md) — ensureStatic for real 404s on [slug]; page openGraph drops root OG image; redirect query passthrough
- [Jobs routes under Cache Components](jobs-routes-cache-components.md) — empty-board sentinel param, cached today, conditional searchParams metadata, untested >0-jobs path
- [Review mode](review-mode.md) — HS_REVIEW=1 vs tags, strict vs review-aware helpers, why it is verified by unit tests
- [Query prefill on the client](searchparams-prefill-suspense.md) — useQueryParam replaced searchParams+Suspense; duplicate-form race that broke contact e2e
- [Measuring reference A](kora-reference-measuring.md) — live-measured comparison scene and stack numbers; Framer headings render ~585
- [About values/team (HS-052)](about-values-team.md) — team rows open a modal; dialog focus timing; /system hydration warning; CSS modules broken
- [Footer flood + stale CSS](footer-flood-and-stale-css.md) — flood wrapper clip and pointer-events; verify served CSS chunk after globals.css edits
- [Tailwind drops unreferenced theme vars](tailwind-theme-var-treeshake.md) — var() in style alone is not enough; use [prop:var(--x)] class
- [Verify with stale dev CSS](verify-with-stale-dev-css.md) — compile Tailwind offline and inject; global [data-statement-word] rule collision
- [CSS modules are global here](css-modules-broken-turbopack-rule.md) — turbopack *.css rule breaks *.module.css; styles.x undefined, ProofMotion dead
- [Home v3 body blocks (HS-060)](home-v3-body-blocks.md) — night/ folder, DoorButton tone needs LazyMotion, noscript panel rules, full-page screenshot stitching
- [e2e against the dev server](e2e-against-dev-server.md) — a 500 on / makes Playwright run npm run build; use the no-webServer config with --workers 1
- [Shared night blocks (batch 0b)](night-blocks-shared.md) — prop-driven v3 blocks, NightBlocks wrapper, byte-stable reduced-motion pixel diff
- [FaqAccordion tab limit](faq-accordion-tab-limit.md) — 4 tabs overflow at 1280; RowList keys by href, duplicates warn
