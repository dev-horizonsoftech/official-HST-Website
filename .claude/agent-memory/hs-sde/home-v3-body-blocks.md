---
name: home-v3-body-blocks
description: HS-060 Home body blocks A-F live in src/components/home/night/; cross-file couplings (DoorButton tone, data-load-in noscript, LazyMotion strict) and how to screenshot full pages with browse
metadata:
  type: project
---

HS-060 (2026-12-14) put Home below the hero into `src/components/home/night/` (NightBody composes A-F). Couplings that are not obvious:
- `DoorButton` (NightHeroMotion.tsx) has `tone="day"`; it uses `m.span`, so anything rendering it must sit under `HeroMotionProvider` (LazyMotion `strict` throws otherwise). NightBody wraps the blocks in one.
- Head entrances (`HeadIn`) start at opacity 0.001; no-JS rest comes from a `[data-load-in]` noscript rule (NightHero and NightBody both emit it).
- Tabs/accordion no-JS readability: SSR keeps `hidden` on inactive panels and a `<noscript><style>` overrides `[data-*-panel][hidden]` to display:block. Closed FAQ answers get `inert` only after hydration.
- HomeDoors.resolveLinks and HomeFaq.homeFaqTabs are exported and reused by the new blocks; the old v2 Home files stay but HomeBody.tsx is no longer rendered.

**Why:** the next restyle or the footer/menu work may touch these and break Home silently.
**How to apply:** gstack browse `screenshot` full-page output is downscaled past ~2000px and `--clip` is viewport-relative; stitch viewport shots (scratchpad shoot.sh pattern: scroll, `screenshot --viewport`, PIL paste). PIL is only on the default-PATH python3 (not Homebrew, not /usr/bin). Statement now lives in night/DoorsBlock, not NightHero; Home section roots carry data-theme night/day.

HS-073 gotcha: Tailwind v4 `translate-x-*` sets the CSS `translate` property, which stacks with a WAAPI/Motion `transform` animation instead of being replaced by it (the pixel chevron showed an empty window, offset twice). Seed a WAAPI-animated element's start pose with an inline `transform`, not a translate class. Also: the gstack browse tab is shared; another agent can navigate it mid-check, so re-`goto` before each measurement.
