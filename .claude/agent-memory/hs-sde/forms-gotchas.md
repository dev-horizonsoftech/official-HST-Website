---
name: forms-gotchas
description: Non-obvious constraints behind the Contact/Careers forms (HS-016/017): body size limit, form reset, timing check, delivery stub
metadata:
  type: project
---

- Server actions cap request bodies at 1MB by default. The 5 MB resume limit in src/lib/forms/limits.ts only works once next.config.ts sets `experimental.serverActions.bodySizeLimit` (about "6mb"); without it a larger upload throws before the action and lands on error.tsx. Set to "6mb" by 2026-11-24; a file over the cap still hits error.tsx without JS, so ApplicationForm also blocks oversize files client-side.
- Spam precedence in `toErrors`: honeypot always wins (generic error); too-fast only counts when no field has an error, so an early empty submit shows field errors.
- React 19 resets uncontrolled fields after a form action, so the actions echo text values back and inputs use `defaultValue={state.values.x}`. File inputs cannot be refilled.
- Too-fast check uses elapsed time measured on the client (onSubmit writes the hidden `elapsedMs`; React builds FormData after user onSubmit handlers). Client and server clocks are never compared. Missing value (no JS) is allowed; honeypot covers that path.
- `src/lib/forms/limits.ts` is zod-free on purpose: client forms import limits from it, so zod stays out of the client bundle.
- `deliverSubmission` in src/lib/forms/deliver.ts returns `not_configured` until the sponsor picks a mail route (kickoff question 30); actions never return success otherwise.

**Why:** found while building HS-016/017; each cost time or would silently break a real submit.
**How to apply:** when wiring email delivery or raising upload limits, change deliver.ts and next.config.ts together. See [[confirm-gating-model]] for why the not-live message shows no email yet.
