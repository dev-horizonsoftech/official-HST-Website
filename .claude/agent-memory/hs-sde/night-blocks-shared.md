---
name: night-blocks-shared
description: Batch 0b (2026-12-18) made the Home v3 blocks prop-driven for every page; how to pixel-diff Home and check blocks without a route
metadata:
  type: project
---

Home's v3 blocks in `src/components/home/night/` take content as props and export from `night/index.ts`. `NightBody` is now only Home's content mapping. Every page must wrap its blocks in `NightBlocks`, which supplies the motion provider the DoorButton needs and the no-JS `[data-load-in]` rule.

**Why:** the sponsor wants every page built from the landing page's components (pages.md, hs-cdo, 2026-12-18).

**How to apply:**
- To pixel-diff Home, take full-page Playwright captures with `reducedMotion: "reduce"` and the hero paused. They are byte-stable: before vs before gave 0 px.
- Captures with motion carry about 0.5% video noise in the hero, the models half and the close band.
- Scripts: `.gstack/browse-reports/2026-12-14-armory-template/round3/batch0b/`.
- Blocks with no route yet: render them with `renderToStaticMarkup` in a vitest `.ts` test, then inject the markup into Home's `<main>` in Playwright so the served CSS applies. Heads stay invisible because nothing hydrates.
- Related: [[home-v3-body-blocks]]

HS-087 (2026-12-19, Hire Talent):
- The coordinator asked for a strict gate on the v3 pages. Unconfirmed items go through `shown`, `confirmed` or `resolveText`, and FAQs through `strictFaqTab`, so the 5001 review server hides them too. Expect gated blocks to be absent in review mode.
- PageHero now uses min-heights, so a long h1 grows the hero instead of running under the header. Its index sits beside the title only from lg.
- smoke.spec's skill-areas 404 test fails against 5001 because review mode makes the page exist. That failure is expected.
- To run e2e without starting a server, use `round3/hs087/pw-noserver.config.ts`.

hs-cdo review (2026-12-19), the decisions that are not obvious from the code:
- Outside Home, ModelsSplit is never used. With no video it reads as broken, so inner pages use `Cells artSize="small"`, with the art 120 wide.
- Prose links are not segments. `LegalSection.links` lists phrases that must match the text exactly, and each is linked at its first occurrence, so the legal text stays unchanged.
- Day doors keep a 170 minimum, because a 200 minimum changes Home's "Contact us" door.
- Night doors with a label over 17 characters stack on phone. The rule is a React 19 hoisted `<style href>` plus `data-door-long`.
