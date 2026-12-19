---
name: faq-accordion-tab-limit
description: The shared v3 FaqAccordion tab bar overflows with more than 3 tabs (180px fixed segments from md); also RowList keys rows by href so duplicate hrefs warn
metadata:
  type: project
---

Found 2026-12-19 (HS-088, /jobs/faq with 4 groups): `FaqAccordion` tabs are `md:w-[180px] md:flex-none`, so 4 tabs need 720px and the FAQ half is only 640 at 1280 (80px sideways scroll; 1px at 375 from min-content labels). Fine at 1440 and wider, so a 1440-only check misses it; the e2e at Desktop Chrome 1280 catches it. Reported to the batch 0 owner as a shared-block change (wrap, or flexible segment width).

`RowList` keys rows by `href ?? title`: two rows with the same href give a React duplicate-key console error.

**Why:** both are shared blocks batches may not edit.
**How to apply:** check any FaqSplit with 3+ tabs at 1280 and 375; give RowList rows unique hrefs or none. See [[night-blocks-shared]].
