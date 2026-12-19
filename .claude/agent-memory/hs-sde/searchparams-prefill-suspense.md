---
name: searchparams-prefill-suspense
description: Form query prefills (?topic=, ?type=) are read on the client via useQueryParam, not searchParams under Suspense; why the Suspense version was removed
metadata:
  type: project
---

Since HS-089 (2026-12-19), /contact (`?topic=`) and /hire-talent/request-talent (`?type=`) render one form and read the prefill on the client with `src/components/forms/useQueryParam.ts` (useSyncExternalStore, server snapshot undefined). ContactForm adjusts its controlled topic when the value changes, so a soft navigation from the page's own topic links works. RequestTalentForm remounts its uncontrolled engagement select via `key` once a prefill arrives.

**Why:** the earlier `<Suspense fallback={<Form />}>` + awaited searchParams streamed a second form into a hidden div; both forms (duplicate ids) coexisted about 100 ms after the load event, so smoke.spec "contact form" failed up to 5 of 12 runs on strict-mode locators. Do not use `useSearchParams` either: on a prerendered route it needs a Suspense boundary and brings the duplicate back. See [[ppr-nojs-searchparams]].
**How to apply:** for any new query prefill, use useQueryParam in the form; without JS there is no prefill, which is accepted.
