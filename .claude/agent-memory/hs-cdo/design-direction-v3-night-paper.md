---
name: design-direction-v3-night-paper
description: 2026-12-14 sponsor ended the cream/green replica; v3 "Night and Paper" from the AI-agency template's visual family; key rulings and open decisions
metadata:
  type: project
---

On 2026-12-14 the sponsor wrote: "I dont like the current theme and hero of the horizon website we need to go the new theme from the website I shared with you." The v2 replica look (cream, green pills, framed photo hero) ended. The v3 spec is docs/design/v3/direction.md, which supersedes kora-replica.md and hero-ruling.md.

Rulings (hs-cdo, same day):
- Near-black `#060606` night and warm paper `#EDEDEA` sections. Semantic roles are set per `data-theme`. Radius 0. The mark is the only colour.
- Type: Manrope for everything plus Geist Mono for labels. Inter rejected. **Why:** Inter would read as the template; Manrope is the wordmark's face, so the wordmark and the page stay one hand.
- The hero index is the primary nav. The engagement-model mono row sits where the reference has its logo ticker. The doors are equal: both filled, as a mirrored pair.
- The CSS "First light" scene replaces video. It plays once; no infinite animation, so no pause control is needed. The menu uses the mono mark crop at 8%. **Why:** the gradient mark at large scale becomes a banned glowing orb.
- Header theme swap by observer, no blend mode.
- Study verdict: approved with 12 changes.

**Amendment, the same day.** The sponsor rejected the drawn scene: "nope I dont approve. I want you to do everything possible to grab the same animation inthat reference hero in our website."
- The Home hero now uses the reference video (hot-linked behind `useReferenceImages`, licence needed before launch), its measured load springs, a strip of model names at 25 px/s and the button spring.
- The no-loop law is lifted for the Home hero only. The drawn scene is kept as a fallback (§6b).
- Tokens were added to globals.css under new names because of collisions: `night*`, `on-night*`, `night-line`, `night-hairline`, `mist*`, `on-mist*`, `mist-hairline`, `--font-label`.
- HS-057 has a green signal for implementation; ship needs the licence.
- **Why:** this is the third time the sponsor has insisted on the reference's real look and motion over a reinterpretation. See [[sponsor-reference-means-look]].

**Second amendment, the same day.** The sponsor wrote: "not just hero , see if we can capture the other parts of the page. I dont like the green things in this current page".
- Home below the hero now uses the reference's own blocks (S2, S8, S9, S5, S13, S14, S15 and the 2x2 menu) with our content. See direction.md §9.0.
- Green is out of the page UI; the logo at header size keeps its colours. Light sections are white (`--color-day*`).
- **Why:** this is the fourth time he has said the same thing. When he names a reference, he wants its actual blocks, not our structures re-skinned.

**How to apply:** no token moves until the sponsor approves the first screen and the tree is committed. Open sponsor decisions: the short h1, inner-page nav, scene colour, and the open-roles card. Related: [[design-direction-v2-framed-signal]], [[logo-first-light-d2]], [[sponsor-review-on-running-site]].
