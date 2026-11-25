# Home hero ruling, revision 2: reference B's hero and its animation, to the dot

Lead (PM), 2026-11-25. Sponsor instructions, verbatim, in order:

1. "I want you to build exactly same hero as Margin Advisory"
2. "I want it to look exactly like the colours from Margin advisory template but the Animation must be from Kora.. build the exact same animation we have in the margin page for us in the hero section. Go to that page and copy exactly and see how that animation is working and replicate it to dot"

So: the hero's layout, colours, type and load animation follow reference B exactly; the site's colours follow reference B (see `margin-system.md`); motion below the hero follows reference A (`motion.md`, unchanged).

This revision replaces revision 1. What changed from revision 1: exact measured colours instead of approximations; Geist replaces Instrument Sans; the illustration is the reference's concept (a white ribbon that rises into an arrow, with four walking figures), not the "route to a ring" motif; the headline uses the reference's blur fade. The sponsor's instruction overrides the transform-and-opacity-only rule for this hero.

Measured sources, both in `docs/design/research/`: `margin-hero-measured.md` (the lead's second pass: every colour, shadow, element style and the per-frame animation timeline) and `margin-hero-and-kvist-content.md` sections A2 to A7 (structure and 390px). Reference frames to look at with the Read tool: the load sequence at twelve timestamps in `/private/tmp/claude-501/-Users-varunmj-Downloads-Horizon-Softech/be7cfcf0-c759-4009-a9c6-512cd4019db2/scratchpad/margin/frames-sheet.jpg`, and the settled first screen in `/private/tmp/claude-501/-Users-varunmj-Downloads-Horizon-Softech/be7cfcf0-c759-4009-a9c6-512cd4019db2/scratchpad/framer/c-margin.png`. You may also open the live preview yourself to re-measure: https://essential-time-088020.framer.app/

## The line we do not cross

Matched exactly: layout, layer order, sizes, spacing, colours, shadows, fonts (all three are open-source Google fonts), animation technique, timing and easing, scroll and mobile behaviour.

Made by us, never taken from the reference: the code, the words, the illustration's vector drawing, the showcase image, the card's contents. The illustration is the same idea and composition, drawn fresh: do not download, extract or trace the reference's SVG path data, and do not embed its photo.

## Structure at 1440 (all values measured)

```
page              background #EFF0F2
header band       fixed, full width, 78 tall, transparent
  nav pill        centred, top 16, 46.4 tall, radius 999, #FFFFFF, padding 6, gap 4,
                  shadow 0 8px 30px rgba(14,16,21,.12); hugs its content (reference: 489.5 wide)
    wordmark      link, padding 6/12; the full stop after the name is the accent colour
    links         Geist 14/16.8 weight 400, #4D535D, padding 8/12, radius 999; hover = 5% ink tint pill
    CTA           #0E1015 pill, padding 8/16, label Geist 14/16.8 weight 600 #EFF0F2
hero              flex column, centred, padding 152/48/0, gap 72, overflow clip
  glow 1          absolute, 720x720 circle at x -280, y 120, opacity .30:
                  radial-gradient(50% 50%, #2442D8 0%, transparent 72%), blurred 60px
  glow 2          absolute, 1440x460 at y 200, opacity .24:
                  radial-gradient(50% 50%, #4A66F0 0%, transparent 70%), blurred 60px
  artwork         absolute, 1440x520 at top 96, behind the copy; inline SVG viewBox 0 0 1200 900
  copy            840 wide, flex column, gap 24, above the artwork
    h1            Fraunces 48/50.4, weight 400, tracking -0.48px, #0E1015, centred, 2 lines;
                  the whole last line in #2B47D9
    p             Geist 18/27.9, #4D535D, max-width 520, centred
    CTA field     500x60, radius 20, #FFFFFF, padding 6/6/6/20, shadow 0 8px 20px -12px rgba(14,16,21,.25)
      left        Geist 15/23.25 #4D535D
      right       #0E1015 pill, 48 tall, padding 6/6/6/22, gap 14, label Geist 14 weight 600 #FFFFFF,
                  circular light badge holding the arrow
  showcase        1040x560 natural, radius 20, padding 40, shadow 0 40px 80px -40px rgba(14,16,21,.45),
                  overflow clip, scale .919 at rest
    image         ours (see "Showcase")
    shade         gradient for card legibility
    card          380x328 natural, #FFFFFF, radius 20, padding 20/20/16,
                  shadow 0 24px 48px -32px rgba(14,16,21,.22), bottom right
  strip           96 tall
next section      left-aligned on the page grid, padding 104/48, no background change
```

The static blur on the two glows is part of the look. Bake it into the gradient stops if that reproduces the softness; otherwise keep `filter: blur(60px)` on those two static layers (they never animate).

## Words (all from `src/content/home.ts`)

- h1 parts: plain "We place IT professionals in U.S." and accent "contract and direct-hire roles." One sentence for assistive tech.
- Supporting line: "Employers bring us the role, we bring candidates. IT professionals bring us their skills, and we look for the role to fit."
- CTA field: left "Looking for work? Find jobs" as a real link (seeker door); right button "Request talent" (employer door).
- Card: mono label "FOR EMPLOYERS · THREE WAYS TO HIRE", serif title "How do you want to hire?", three rows from the engagement-models content (Contract, Contract-to-hire, Direct hire), mono footer link "HOW EACH MODEL WORKS". Same anatomy as the reference's card: 12px mono label, 22/26.4 Fraunces title, 14/18.2 Geist rows divided by hairlines, mono footer.
- Hrefs: sitemap routes once they exist; until then the nearest existing routes, listed in the report.

## Illustration

Same concept and composition as the reference, drawn by us: a broad white ribbon that enters low on the left, twists (showing a tinted underside at each twist), climbs to the right and ends in an arrowhead at the upper right; four small walking figures stand on it.

- Colours: ribbon #FFFFFF; underside #D2D9FF; figures #A3B0F8; cast shadows under two of the figures #D2D9FF.
- Composition in viewBox units (0 0 1200 900): entry segment in the lower left (about x 0 to 370, y 640 to 900); middle rise through the centre (about x 450 to 770, y 395 to 790); final rise ending in the arrowhead (about x 830 to 1065, y 80 to 500). Figures stand near x 240/y 625, x 540/y 705, x 655/y 385 and x 895/y 437, each about 35 wide and 76 to 90 tall.
- Draw your own paths to that composition. Simple, clean silhouettes for the figures.
- It must not make the supporting line or the CTA hard to read; the reference lets two figures sit under words, ours should keep text clear.
- `role="img"` with one sentence of label; nothing inside it is focusable.

## Load animation (replicate exactly)

Times count from the moment the animation starts. Start it from CSS at first paint so it does not wait for hydration.

| Element | Start | Duration | What changes | Easing |
|---|---|---|---|---|
| h1 line 1 | 0ms | about 0.9s (90% by 380ms) | opacity 0 to 1, blur 10px to 0, y 28px to 0 | `cubic-bezier(0.16, 1, 0.3, 1)` |
| h1 line 2 | 50ms | same | same | same |
| Card on showcase | 250ms | 1.0s | opacity 0 to 1, y 20px to 0 | same |
| Ribbon | 250ms | 2.6s | mask stroke draw, see below | `cubic-bezier(0.65, 0, 0.35, 1)` |
| Supporting line | 350ms | 1.0s | opacity 0 to 1, y 16px to 0 | headline curve |
| CTA field | 450ms | 1.0s | opacity 0 to 1, y 16px to 0 | headline curve |
| Strip | 600ms | 1.0s | opacity 0 to 1, y 16px to 0 | headline curve |
| Figure 1 | 1.05s | 0.5s | opacity 0 to 1 | linear to ease-out |
| Figure 2 | 1.40s | 0.5s | opacity 0 to 1 | same |
| Figure 3 | 1.60s | 0.5s | opacity 0 to 1 | same |
| Figure 4 | 1.77s | 0.5s | opacity 0 to 1 | same |
| Card rows | 0.2s to 2.1s | staged | one row at a time takes its marked state, then all settle | headline curve |

The headline animates as two lines, not character by character: every character in a line shares one timing (measured). So animate each line as a unit; do not split into per-character spans.

**Ribbon draw technique.** Put the whole ribbon group under one SVG `<mask>`. Inside the mask, a single centre-line path that follows the ribbon from its entry to the arrow tip: `fill="none"`, `stroke="#fff"`, `stroke-width="240"`, `stroke-linecap="round"`, `pathLength="1"`. Animate its `stroke-dasharray` from `0 1` to `1 1` over 2.6s. The ribbon is revealed along its own route, 240 units wide. Each figure fades in as the draw front reaches it. Nav, glows, showcase frame and image have no entrance.

LCP: the h1 starts at opacity 0 for a few frames by design. Measure LCP in Chrome on a production build. If the fade pushes LCP past 2.5s on the mobile profile, report it rather than change the animation; the sponsor decides.

## Scroll

Showcase scale .919 at scroll 0 to 1.0 at 390px, linear, CSS scroll-driven where supported and static at 1.0 where not. Nav pill fixed, unchanged on scroll. Illustration scrolls away with the copy, no parallax. Hover: nav links gain the tint pill; the CTA's arrow badge rotates 45 degrees upward.

## Showcase

The reference uses a greyscale office photograph scaled 1.4 inside the frame. We have no photograph we may use. Fill the frame with an original dark, low-contrast greyscale artwork built in CSS or inline SVG so the white card reads the same way against it (for example a soft-focus skyline or horizon in #0E1015 to #4D535D tones with fine grain). Not the colour-field sunset from `skin-delta.md`: the reference's showcase is monochrome and ours matches that.

## Strip

The reference closes the hero with a client-wordmark marquee (96 tall, 96px edge fades, about 36px per second). Horizon has no clients it may name. Build the strip with the three engagement models as quiet marks in a static centred row, styled like the reference's marks (50% ink). When real marks exist it becomes the marquee, with a pause control.

## 390 wide

As the first study, section A7: nav pill 374x52 with 8px inset, wordmark left, bordered "Menu" pill right, opening in place to a radius-20 panel with serif 22px links stacked and the dark CTA pill last. Hero padding 112 top, 20 sides, gap 40. h1 34/35.7 on 3 lines, accent phrase still the last line. Supporting line 17/26.35. The CTA field wrapper and its left text drop away and the dark button remains, centred; add the seeker link under it as a text link so both doors survive. Illustration about 470x352, bleeding 60px off the left edge. Showcase 350 wide natural, scale .935 at rest, stacked: image strip on top, card full width beneath on a dark panel. Strip 64 tall. No horizontal scroll.

## Do not inherit the reference's flaws

`main`, `header`, skip link and our heading order stay (the card title is not a heading above the page's first h2). The menu toggle is a real button with `aria-expanded`. Designed focus rings on every control: the reference's own ring is `0 0 0 3px #0E1015, 0 0 0 4px rgba(239,240,242,.9)`; use it. Card rows keep 4.5:1 in every state (the reference's struck-through rows fail). Under `prefers-reduced-motion`: no entrances, no draw, no blur fade, no scroll scale; everything in its final state.
