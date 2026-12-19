---
name: confirm-gating-model
description: How [confirm] copy is gated (Fact/RichText/Gated + confirmed()), and which whole sections are hidden at launch pending sponsor
metadata:
  type: project
---

Unconfirmed facts are `Fact<T>` `{ value, confirm?, fallback? }`; sentences are `RichText` segment arrays; sections and items are `Gated` (`confirm?`). `confirmed()` / `resolveText()` / `isShown()` / `shown()` in src/lib/content.ts are the only gates. Company facts feed copy through `fromFact()` so the note travels with them. To ship a fact, delete its `confirm` field.

Hidden at launch (2026-11-24, HS-011): all six service "How an engagement runs" sections (copy says the engagement-step confirm applies to every service), Home way-of-working and About principles (commitments need sponsor acceptance), Home history (heading itself claims "two decades"; no fallback heading in copy), proof, people, benefits, and both legal docs (counsel approval).

**Why:** CLAUDE.md rule 9: an unconfirmed fact does not ship.
**How to apply:** one sponsor confirmation unhides a whole block; check here before assuming a missing section is a bug. See [[twmerge-type-scale]] for the other HS-010 gotcha.
