# Home hero ruling: build it to reference B, one to one

Lead (PM), 2026-11-25. Source: sponsor instruction, verbatim: "I want you to build exactly same hero as Margin Advisory". This supersedes `skin-delta.md` items 3 and 4 (the framed colour-field hero on Home) and the "serif retired everywhere" ruling **for the Home hero only**. Everything else in `skin-delta.md` stands until the sponsor rules on the rest of the page. hs-cdo reviews the built hero before merge.

Measured source: `docs/design/research/margin-hero-and-kvist-content.md`, sections A2 to A7. Build to those numbers. Where this file and that one differ, this file wins.

## What "exactly the same" covers, and what stays ours

Same: layout, layer order, proportions, spacing, type treatment, load sequence, scroll behaviour, mobile behaviour.

Ours (never taken from the reference): the code, the words, the line illustration artwork, the media image, the card contents, the logo strip contents. Fraunces is an open-source Google font and may be used.

## Structure (1440 wide)

```
header band      fixed, full width, 78px tall, transparent
  nav pill       centred, top 16, height 46, full radius, white, soft shadow, padding 6; hugs its content
                 wordmark, nav links (14px/16.8, weight 400, muted; hover = 5% ink tint pill), dark pill CTA (14px, weight 600)
hero             mist surface, flex column, centred, padding 152/48/0, gap 72, overflow clip
  glow           720px circle at the left edge, azure-soft, 30% opacity (radial-gradient, no filter blur)
  glow band      full width x 460, azure-soft, 24% opacity (gradient, no filter blur)
  artwork        absolute, full width x 520 at top 96, behind the copy; inline SVG, role=img + aria-label
  copy           840 wide, flex column, gap 24, above the artwork
    h1           serif, 2 lines, centred; line 2 is the accent phrase
    p            supporting line, max-width 520, centred
    CTA field    500x60, radius 20, white, soft shadow, padding 6/6/6/20
      left       15px/23.25 muted text that is a real link (seeker door)
      right      dark pill button 48 tall, padding 6/6/6/22, gap 14, label 14px weight 600, circular arrow badge (employer door)
  showcase       1040x560 natural, radius 20, large soft shadow, overflow clip
    image        our colour-field horizon artwork (skin-delta section 3), not a photo
    shade        gradient so the card stays legible
    card         380x328 white card, 40px from the right and bottom edges
  strip          96px tall row (see "Strip")
next section     left-aligned on the page grid, padding 104/48
```

## Type

| Element | 1440 | 390 |
|---|---|---|
| h1 | Fraunces 48 / 50.4, weight 400, tracking -0.01em | 34 / 35.7, 3 lines |
| Supporting line | sans 18 / 27.9, muted, max 520 | 17 / 26.35 |
| CTA field text | sans 15 / 23.25, muted | hidden |
| Button label | sans 14, weight 600 | same |

Accent: the whole last line of the h1 in one colour, same weight and style as line 1. No italic, underline or highlight. Used elsewhere only as the wordmark's full stop and the card's active marker.

## Tokens added for this hero (add to `docs/design/v2/tokens.css` and `src/app/globals.css`; hs-cdo may rename or retune at review)

- `--font-serif`: Fraunces via `next/font/google`, weight 400, used by the Home h1 and the card title only.
- `--color-azure: #2747D9` (accent text; 6.1:1 on mist, 6.9:1 on white) and `--color-azure-soft: #BFC9FF` (glows, illustration tint, never text).
- `--text-hero`: clamp from 34px at 390 to 48px at 1440, line-height 1.05.
- Buttons in the hero are ink pills with a white label, as the reference has them. Ember is not used in this hero.

## Content (all from `src/content/home.ts`; copy source `docs/copy-v2/home.md` section 1 and 4)

- h1 as two parts so the accent phrase is data: `{ plain: "We place IT professionals in U.S.", accent: "contract and direct-hire roles." }`. Screen readers get one sentence.
- Supporting line: the hero `lead`, shortened by hs-cmo's own words to fit two lines at 520px: "Employers bring us the role, we bring candidates. IT professionals bring us their skills, and we look for the role to fit."
- CTA field: left link "Looking for work? Find jobs" (seeker door), right button "Request talent" (employer door). Both doors are in the first screen and the field is not a fake input.
- Card: label "For employers", title "Three ways to hire", three rows from the engagement-models content (name plus one line), footer link "How each model works". Rows render through the gating helpers.
- Hrefs: use the sitemap's routes once they exist; until the next build round, point at the nearest existing routes and list them in the report.

## Illustration (original artwork)

One continuous band, drawn in white with azure-soft shading, that runs behind the copy from the lower left to the upper right. Motif: a route that leaves the horizon line and climbs in two soft curves to end in a ring (a rising sun), with four small azure waypoint markers set on the band. Not a ribbon ending in an arrowhead, no human figures. It must not sit under the words of the supporting line at 1440 or 390. Decorative for assistive tech beyond its one-line label.

## Load sequence (times from first paint, CSS-driven so it does not wait for hydration)

| Order | Element | Start | Duration | Properties |
|---|---|---|---|---|
| 1 | h1, per word, line 2 lagging 50ms | 0ms | 90% by 450ms | y 28 to 0 with opacity; no blur |
| 2 | Card on the showcase | 250ms | 1.0s | opacity, y 20 to 0 |
| 3 | Illustration band | 290ms | 2.6s | path draw (`pathLength` / stroke dash) |
| 4 | Supporting line | 350ms | 1.0s | opacity, y 16 to 0 |
| 5 | CTA field | 450ms | 1.0s | opacity, y 16 to 0 |
| 6 | Strip | 600ms | 1.0s | opacity, y 16 to 0 |
| 7 | Four waypoint markers | 1.05s, 1.4s, 1.6s, 1.77s | 0.5s each | opacity, in path order |
| 8 | Card rows | 0.2s to 2.1s | staged | one row at a time takes the active marker, then all settle |

Easing for every fade: `cubic-bezier(0.16, 1, 0.3, 1)`. Nav, glows, showcase frame and image are present at first paint with no entrance.

LCP guard: measure the LCP element and time in Chrome. If the h1's opacity fade delays LCP past first paint, keep the h1 at opacity 1 and animate transform only inside a clipped line wrapper.

## Scroll

- Showcase scale tied to scroll: 0.92 at 0, 1.0 from 390px, linear. CSS scroll-driven where supported; where not, static at 1.0.
- Illustration: no parallax. Nav pill: fixed, no change on scroll.
- Hover: nav links gain the tint pill; the button's arrow badge rotates 45 degrees upward.

## Strip

The reference closes its hero with a client-wordmark marquee. Horizon has no clients it may name, so the strip shows the three engagement models as quiet text marks in a static centred row. No marquee until there are real marks to show; when there are, it needs a pause control.

## 390 wide

Nav pill 52 tall, 8px inset, wordmark left and a bordered "Menu" pill right; it opens in place to a rounded panel (radius 20) with the links stacked and the dark CTA pill last. Hero padding 112 top, 20 sides, gap 40. The CTA field wrapper and its left text drop away; the dark button remains, centred, and the seeker link sits under it as a text link (both doors must survive on mobile). Illustration about 470x352, bleeding off the left edge. Showcase 350 wide natural (scale 0.935 at rest), stacked: image strip on top, card full width beneath. Strip 64px tall. No horizontal scroll.

## Do not inherit (the reference's flaws)

- Keep `main`, `header`, the skip link and our heading order; the card title is not a heading above the page's first h2.
- Mobile menu toggle is a real button with `aria-expanded`.
- Designed focus rings on every control, visible on the dark pills.
- Text at 4.5:1 or better everywhere, including card rows in every state.
- Reduced motion: no entrances, no draw, no scroll scale; everything in its final state.
