---
name: form-fast-submit-swallows-validation
description: Contact/Careers forms treat any submit within 3s of page load as spam, hiding per-field errors; e2e tests must wait ~3.5s
metadata:
  type: project
---

parseContact/parseApplication return spam before field errors, so an empty submit under limits.minSubmitMs (3000ms) shows the generic "Something went wrong" instead of field errors. Found in PR #3 pr-gate (2026-11-24), filed P2.

**How to apply:** Playwright form tests must `waitForTimeout(3500)` before submit. Axe tests also need ~1.2s for Reveal fades (half-faded text trips color-contrast on /about at 375).
