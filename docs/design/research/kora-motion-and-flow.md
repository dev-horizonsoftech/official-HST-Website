# Kora reference: motion, page flow, scroll effects and hero

Ticket: HS-025. Researched 2026-11-24. Reference: the "Kora" Framer consulting template, live preview at `kora.framer.media` (home page only).

Purpose: describe how the reference page behaves so hs-cdo can specify an original implementation in our stack (Next.js, Tailwind v4, `motion/react`, transform and opacity only, reduced motion respected). This is a behavioural description. No code, copy, images, font files or brand colours were taken from the reference, and none may be. Colours and type are described in words on purpose.

## How this was measured

- Playwright with system Chrome, headless, viewports 1440x900 and 390x844 (mobile emulation, DPR 2).
- Computed `opacity`, `transform`, `filter`, `clip-path` and bounding boxes sampled every 50 to 100 px of scroll down the whole page, and per animation frame after page load and after each scroll trigger.
- The page's own appear-animation configuration (a JSON block Framer embeds) was read for exact spring values on the hero elements.
- Hover and click states were diffed before and after, sampled at 80 to 1100 ms.
- All pixel values below are at 1440x900 unless marked mobile. "vh" conversions assume 900 px.
- Times after page load are from navigation start in headless Chrome on a fast connection. They depend on hydration time, so treat absolute values as indicative and the gaps between steps as reliable.

## 1. Page flow

Total height 23,504 px at 1440 wide (26 viewports). 22,488 px at 390 wide. One `main`, 16 `section` elements, one `h1`, 14 `h2`, 21 `h3`.

Palette in words: warm off-white page, cream card surfaces, near-black charcoal for text and dark panels, one mint-green accent. Type: a single geometric grotesque variable sans. Headings are weight 400 with tight tracking (about -4% of font size), body runs at weight 600 with about -3% tracking. Display sizes: 120 px (two section titles), 80 px (h1 and most h2), 45 px (h3 statements), 30 px (card titles), 20 px lead, 15 to 17 px body. Corner radius is consistently 40 px on panels and 30 px on inner cards.

| # | Section | Top (px) | Height | Background | Layout | Content slots |
|---|---|---|---|---|---|---|
| 0 | Navigation (fixed) | 0 | 60 (pill) | White pill floating over content | Pill 592 wide at 30,30 on the left; separate dark "book a call" pill top right that is absolute and scrolls away | Logo, 4 links; CTA pill with avatar |
| 1a | Hero (sticky) | 0 | 900 (100vh) | Soft blurred floral photo inside a frame inset 20 px with 40 px radius, 40% dark overlay | Left column 60 px gutter; card bottom right | h1, lead, 2 CTAs, avatar stack with rating, logo ticker, floating case-study card |
| 1b | Problem statement (sticky) | 900 | 900 | Same hero photo, now blurred and darkened | Centred, single line pair | One h2 statement, nothing else |
| 1c | Spacer | 1,800 | 900 | Transparent (hero still showing) | Empty | Gives the pinned statement dwell time |
| 1d | Before/after comparison | 2,700 | 3,270 | Opaque off-white, slides over the pinned hero | Pinned 900 px stage inside a tall track | h2, then two 500x650 cards (before in cream, after in accent) each with label, logo, heading, 4-item list |
| 2 | Services | 5,970 | 5,456 | Off-white | 60 px gutters; title, then sticky column | 120 px title, lead with accent phrase, footnote, horizontal 2-bar chart, 5 stacked service cards (tag, number, heading, text, chip list, photo, glass quote card) |
| 3 | How we work | 11,426 | 2,256 | Off-white | Two blocks stacked | h2 with muted second half, lead, 4-panel horizontal accordion (400 high), video poster card with play button and duration badge, h3 statement, 3 benefit tiles |
| 4 | Team | 13,682 | 1,552 | Accent-green panel inset 20 px, 40 px radius | 2-column list, then media row | h2, 6 expandable person rows (avatar, name, role, index, plus icon), hiring block (photo, h3, text, CTA) |
| 5 | Testimonials | 15,234 | 1,956 | Off-white with one full-width photo panel | Photo panel 758 high, then cards, then stat band, then CTA row | Oversized title overlapping the photo, glass quote card, rating figure; 3-card testimonial accordion; 4-column stat band with hairlines; founder quote with avatar and button |
| 6 | Case study | 17,191 | 870 | Off-white, content in one cream bento frame | 2 columns of tiles with 10 px gaps | Title, 3 meta rows, 2 stat tiles, tag chips, mini quote, image with client logo, full-width button |
| 7 | Pricing | 18,060 | 1,004 | Charcoal panel inset 20 px, 40 px radius | Selector left (516 wide), detail right (784 wide) | h2, avatar stack, 3 plan selector cards, price, CTA, description, 5-item checklist, reassurance line with person |
| 8 | FAQ | 19,064 | 1,134 | Off-white | Centred 600 px column | Display title, 4 category tabs, 4 accordion items, contact strip with avatars and email |
| 9 | Insights | 20,197 | 791 | Off-white | Text left, 2 tall image cards right (413x551) | Title, lead, button; each card has tag, date, title over photo |
| 10 | Final CTA | 20,988 | 1,265 | Hero floral photo again, panel inset 20 px | Text left, glass form right (480 wide) | h2, 3 bullet benefits, client quote, form with text fields, chip multi-select, radio chips, textarea, consent, submit |
| 11 | Footer | 22,253 | 1,251 | Accent colour floods in behind a cream card | Card 1,190 wide centred | Newsletter field, link columns, 2 stats, giant fitted wordmark |

### Rhythm

- The first 2.7 viewports are one image. Hero, then a single sentence over the same image, then empty space. Very airy. It delays all dense content until the visitor has scrolled three screens.
- Dense blocks (comparison cards, service stack, case-study bento, pricing) alternate with airy title blocks. Every dense block is preceded by at least 120 px of padding and a large heading.
- Background changes are used sparingly and always as an inset rounded panel, never a full-bleed band: image (hero), off-white, off-white, off-white, green panel (team), photo panel (testimonials), off-white, charcoal panel (pricing), off-white, off-white, image panel (final CTA), green flood (footer). The 20 px inset with 40 px radius is the page's signature frame.
- Section vertical padding is 120 px top and bottom nearly everywhere. Gaps inside a section are 80 px between heading block and content.
- Pinned sections account for about 9,500 px of the 23,504 px total (hero track 2,700, comparison 3,270, service stack 4,540). Without pinning the page would be about 14 viewports.

## 2. Hero in detail

### Structure

- Navigation: a white pill fixed 30 px from top and left, 592x60, radius 30, no shadow, no blur. It never changes size, colour or position on scroll and never hides. A separate dark CTA pill sits top right, absolutely positioned, so it scrolls away with the page.
- Frame: the hero is 100vh. The photo sits in a frame inset 20 px on all sides with 40 px radius, so the off-white page shows as a border.
- Headline: 80 px on a 1440 viewport (5.6vw, 8.9vh), line height 1.05, two lines, max width 1,000 px, starting 80 px from the left and 160 px from the top. Near-white on the photo.
- Lead: 20 px, 400 px wide, two lines.
- CTAs: filled accent pill (150x43) with a small dot at the right end, and a text link with a small arrow.
- Bottom left: overlapping stack of 5 avatars, 5 rating dots, a short trust line, and below it a logo ticker 630 px wide with gradient-masked edges.
- Bottom right: a floating case-study card 630x218 (cream outer, radius 30): thumbnail left, tag pill, 2-line title, a stat and an arrow button.
- Background media: a still JPEG (1,400x787 source, 4 srcset widths), no video. The page loads no video files at all.

### Load-in sequence

| Order | Element | Start (ms) | Properties | Duration and easing |
|---|---|---|---|---|
| 1 | Photo frame | about 1,200 | Starts as a small centred rounded thumbnail at 15% scale (210x129). Frame scales 0.15 to 1. Image inside counter-scales 3 to 1. Dark overlay opacity 0 to 0.4 | About 750 ms, slow start, fast middle, long tail |
| 2 | Headline words | about 1,480 | Per word: opacity 0 to 1, scale 0.9 to 1, y 2 px to 0, blur 5 px to 0 | Stagger about 20 ms per word (8 words in 134 ms). 50% at 120 ms, 90% at 200 ms, fully settled at 680 ms. Spring with 0.4% overshoot |
| 3 | Lead paragraph | about 1,700 | Per character: opacity 0 to 1, scale 0.95 to 1, y 2 to 0, blur 5 to 0 | All 60 characters start within a 100 ms sweep. Each runs about 880 ms |
| 4 | Primary CTA and case-study card | about 1,730 | opacity 0 to 1, scale 0.9 to 1, y 10 to 0 | Spring, bounce 0.29, duration 0.46 s (configured delay 1.5 s) |
| 5 | Secondary CTA | about 1,780 | Same | Same, configured delay 1.55 s |
| 6 | Avatar and rating row | about 1,830 | Same | Same, configured delay 1.6 s |

The navigation does not animate in. Everything is settled by about 2.3 s. Before step 1 the visitor sees the off-white page, the nav and a small thumbnail of the photo for over a second.

### Scroll-out

The hero is `position: sticky; top: 0` inside a 5,970 px track, so the photo stays pinned while four things happen:

| Scroll range | Element | Change | Type |
|---|---|---|---|
| 0 to 515 px | Hero content (headline, CTAs, card, ticker) | Translates up at 1.75x scroll speed (525 px for 300 px of scroll). Fully gone by about 515 px | Scroll-linked, linear |
| 0 to 515 px | Blur layer over the photo | Opacity 0 to 1. The layer is a 45% black fill with a 10 px backdrop blur | Scroll-linked, linear |
| 450 to 900 px | Whole hero | Scale 1 to 1.4 from centre. This pushes the 20 px inset and rounded corners off screen, so the framed photo becomes full bleed | Scroll-linked, linear (0.089 per 100 px) |
| 480 to 1,400 px | Statement words in the next sticky panel | Word-by-word reveal, see 3.2 | Scroll-linked |
| 2,700 px on | Comparison section | Opaque section with higher z-index slides up over the pinned photo like a curtain | Plain scroll, no transform |

Net effect: the headline leaves fast, the photo softens and darkens, the frame opens to full bleed, and one sentence writes itself across the blurred photo. No clip-path is used anywhere; the "frame opens" effect is scale only.

## 3. Motion inventory

Counts on the home page: 247 elements carry a `filter: blur()` (all are text-reveal spans, at 0 px when settled), 10 use `backdrop-filter`, 66 set `will-change`, 6 use the load-time appear system. Smooth scrolling is the Lenis library, active on desktop and mobile. No scroll-snap. No custom cursor. No horizontal scroll section. No number counters (stat figures are static). No video.

### 3.1 Text reveal on enter (the dominant pattern)

- Trigger: heading or paragraph enters the viewport. Plays once and does not replay on scroll back.
- Headings split by word: opacity 0 to 1, scale 0.9 to 1, y 2 to 0, blur 5 px to 0. Stagger about 20 ms per word. Starts about 110 ms after the trigger. 90% at 250 ms, settled at 680 to 880 ms. Spring with slight overshoot (peak scale 1.004).
- Paragraphs split by character: same properties but scale 0.95 to 1. The whole paragraph starts within a fixed 100 ms sweep regardless of length (57 characters and 126 characters both took 100 ms first to last). Each character runs about 880 ms. Some paragraphs omit the blur.
- Second half of many headings is set in muted grey as a static two-tone treatment. It is not animated.

### 3.2 Scroll-linked word reveal (pinned statement)

- Trigger: scroll progress while the statement panel approaches and pins.
- Per word: opacity 0 to 1, scale 0.9 to 1, y 0 to 2, blur 5 px to 0, with an S-curve over the word's own window.
- Each word's window is about 300 to 350 px of scroll. Successive words start about 65 px apart. Nine words span 480 to 1,400 px. The reveal starts when the panel top is about 45% down the viewport and finishes 500 px after it pins.
- Reversible: scrolling up un-reveals.

### 3.3 Card and tile entrance

- Trigger: enter viewport, once.
- opacity 0 to 1, scale 0.9 to 1, y 10 px to 0 (20 px on larger blocks such as the pricing panels and the form).
- Spring, about 480 ms, overshoot 0.4%. Matches the configured hero spring (bounce 0.29, duration 0.46 s).
- Sibling stagger exactly 100 ms (accordion panels started at 213, 313, 413, 513 ms; benefit tiles at 304, 405, 504 ms).
- Used on: accordion panels, benefit tiles, team rows, testimonial cards, pricing panels, FAQ items, insight cards, form, bullet lists, footer stats.

### 3.4 Tilted glass card entrance

- Trigger: enter viewport, once. Used on the quote card over each service photo and the featured testimonial card.
- opacity 0 to 1, scale 0.8 to 1, rotate -5 degrees to 0, x 30 to 0, y 30 to 0.
- About 580 ms, spring with 0.8% overshoot. 90% at 270 ms.
- The card is 35% white with a 10 px backdrop blur.

### 3.5 Pinned before/after comparison

A 900 px stage is sticky inside a 3,270 px section.

| Scroll | What happens | Type |
|---|---|---|
| 2,300 to 2,600 | Heading fades in: opacity 0 to 1, scale 1.1 to 1, drifts down 300 px to its resting place | Scroll-linked with spring smoothing (keeps settling for over a second after scroll stops) |
| 2,760 to 3,660 (one viewport) | Heading opacity 1 to 0. Card stage opacity 0 to 1 and scale 0.7 to 1. The "before" card grows from 350x455 to 500x650 through the heading | Scroll-linked, linear |
| About 4,150 | State change: "before" card slides 260 px left and its content dims to 50% opacity. "After" card, which was hidden behind it at 0.8 scale, moves right and scales to 1 | Triggered layout animation, about 600 ms. Dim takes about 800 ms. Reverses on scroll up |
| 4,560 to 5,970 | Stage unpins and scrolls away | Plain scroll |

### 3.6 Sticky stacking service cards

- Five items, each a 900 px sticky slot (`top: 0`) holding a 1,320x700 card, with z-index 1 to 5. Each new card slides up and covers the previous one completely.
- The covered cards do not scale, dim or blur. It is pure CSS sticky.
- The bar chart above them is also sticky (`top: 130px`). As the first card rises over it (6,300 to 7,200 px) the chart goes opacity 1 to 0 and scale 1 to 0.9, scroll-linked.
- On enter, the top bar of the chart grows from 30 px to 1,290 px wide in about 1,070 ms and its labels fade in at the end. This is a width (layout) animation.

### 3.7 Final CTA to footer hand-off

All scroll-linked and linear over 21,300 to 22,600 px, as the footer (higher z-index) rises over the CTA panel:

- CTA panel: scale 1 to 0.8 and y 0 to 500 px (it sinks and shrinks behind the footer).
- Accent circle, 600 px, behind the footer card: scale 1 to 10, flooding the viewport with accent colour.
- Footer card: scale 0.85 to 1.
- Giant wordmark (SVG fitted to card width): scale 0.1 to 1.

### 3.8 Loops

- Logo ticker in the hero: continuous horizontal translate at 50 px per second, linear, 9 items, edges faded with a gradient mask. Runs forever.
- Submit buttons contain a small conic spinner that rotates continuously, including while idle and hidden.

### 3.9 Not present

Scroll-snap, horizontal scroll sections, clip-path reveals, custom cursor, parallax on in-page photos, number count-up, autoplay video, hide-on-scroll nav.

## 4. Navigation behaviour

- Desktop: fixed pill, static. Same white fill, radius, size and position at every scroll offset. No background change, no shadow, no hide-on-scroll, no shrink. Because it is a small opaque pill on the left it works over photo, off-white, green and charcoal without adapting.
- Link hover: a dark pill appears behind the hovered link and the label inverts to light, about 320 ms.
- The top-right CTA is not sticky. After the first viewport the only persistent CTA is whatever is in the content.
- Mobile: full-width white pill 350x60 with logo and a 34x34 round menu button. Opening it expands the same pill downward into a 350x423 panel (links 41 px tall each). Top corners stay 30 px, the panel grows via a layout animation that settles in about 800 ms. Links fade 0 to 1 while sliding down 40 px. The three bars morph to an X (top and bottom rotate 45 degrees, middle fades out, icon rotates 180 degrees). No overlay, no scroll lock: the page still scrolls behind the open menu.
- Accessibility gaps seen: the menu button is a `div` with `tabindex=0` and no role, label or `aria-expanded`. The nav comes after the hero in DOM order, so the first Tab stop is the hero CTA, not the nav. No skip link.

## 5. Hover and micro-interactions

| Element | Behaviour | Timing |
|---|---|---|
| Filled pill button | Label rolls: current label rotates 30 degrees, scales to 0.78 and fades out upward while a duplicate rotates in from -30 degrees below. A 10 px dot at the right end scales 1 to 10 to flood the pill with a second colour, inverting text colour | About 400 to 500 ms, spring |
| Text link with arrow | Same label roll at 15 degrees. Arrow gets a filled accent circle and scales 1.3 | About 410 ms |
| Nav link | Dark pill behind, label inverts | About 320 ms |
| Case-study card | Thumbnail scales 1.1 and blurs 8 px. Arrow icon swaps by sliding 23 px with a crossfade | About 410 ms |
| Process accordion panel | On hover (not click) the panel widens from 212 to 635 px and the open one narrows. Fill crossfades cream to charcoal, text inverts, hidden label and body fade in | About 800 ms layout animation |
| FAQ item | Click toggles. Plus rotates into a minus, panel height animates | About 650 ms |
| Video play button | Glass circle scales 1.1 | About 330 ms |
| Service cards, stat tiles | No hover state | n/a |

Buttons and cards rely on the browser default focus ring (1 px auto outline). There is no designed focus state.

## 6. Mobile (390 px)

- Hero grows to 994 px (taller than the 844 viewport). Headline drops to 35 px on three lines. The case-study card stacks below the ticker at full width, so it starts below the fold.
- Still sticky. Still blurs and darkens on scroll. Hero scale is reduced to 1 to 1.1 (over about 590 to 1,050 px) instead of 1 to 1.4.
- The pinned statement and its scroll-linked word reveal are kept (words reveal over about 1,050 to 1,950 px).
- Comparison: no pinning. The two cards stack vertically and are simply there. The heading still fades and drifts in.
- Service stack: no sticky stacking. Five cards in normal flow, each photo on top and text below. Services section is 4,732 px.
- Process accordion becomes stacked cards. Testimonial accordion becomes three stacked cards.
- Enter animations (text reveal, card entrance with 100 ms stagger, tilted card) are unchanged. The tilted testimonial card loses its glass effect and becomes a solid cream card.
- Still 247 blur-filter spans and 4 backdrop-blur layers. Lenis is still attached.
- No horizontal overflow (scroll width 390).

## 7. Simplified DOM outlines

Names are inferred component names, not the reference's class names.

Hero track:

```
section ScrollTrack (5,970 px, overflow clip)
  section Hero (sticky top 0, 100vh, will-change transform, scales on scroll)
    div HeroBackground (absolute, inset 0)
      div BlurLayer (45% black + backdrop blur, opacity scroll-linked)
      div PhotoFrame (inset 20, radius 40, scales in on load)
        div DarkOverlay (40%)
        img Photo
    div HeroContent (translated up at 1.75x scroll)
      h1 (words as inline-block spans)
      p Lead (characters as spans)
      div Actions > a PrimaryButton, a TextLink
      div SocialProof > AvatarStack, Rating, ul LogoTicker (masked)
      a CaseStudyCard > Thumb, Tag, Title, Stat, ArrowButton
  section Statement (sticky top 0, 100vh, z 1)
    h2 (words as divs, scroll-linked)
  div Spacer (100vh)
  section Comparison (z 1, opaque) ...
```

Comparison:

```
section Comparison (3,270 px, opaque background, z 1)
  div Track
    div Stage (sticky top 0, 100vh)
      div Heading (absolute, centred, fades out)
      div Cards (scale and opacity scroll-linked)
        article BeforeCard (label, logo, h3, ul of 4)
        article AfterCard (same slots, accent fill)
    div Trigger1 (100vh marker)
    div Trigger2 (100vh marker)
```

Service stack:

```
section Services (pad 120)
  h2 Title (120 px)
  div StickyColumn (gap 30)
    div ChartBlock
      div Chart (sticky top 130; lead, footnote, 2 bars, axis)
    div ServiceList (gap 10)
      div ServiceItem x5 (sticky top 0, 100vh, pad 20 0, z 1..5)
        article ServiceCard (1,320x700, radius 40, pad 10)
          div ContentColumn (tag, number, h3, p, chip list)
          div Media (radius 30; photo, glass QuoteCard)
```

Process accordion:

```
section HowWeWork
  header (h2 two-tone, lead)
  div Accordion (row, 400 high, cream tray radius 40, pad 10)
    div Panel x4 (active 635 wide, inactive 212 wide)
      div Fill (charcoal, opacity toggled)
      div Top (phase label, number, progress dots)
      div Body (icon, title, text; visible when active)
```

CTA and footer hand-off:

```
div CTAWrap (will-change transform; scales down and sinks)
  section CTA > div Panel (inset 20, radius 40) > PhotoBackground, Content (copy left, glass form right)
div FooterWrap (z 1)
  footer
    div AccentCircle (absolute, 600 px, scales 1 to 10)
    div FooterCard (radius 40, scales 0.85 to 1) > links, stats, FittedWordmark (svg)
```

## 8. Cost and risk

### Cheap (transform and opacity only)

- Card entrance with 100 ms stagger.
- Tilted card entrance, without the backdrop blur.
- Hero content leaving at a faster scroll rate.
- Hero scale 1 to 1.4.
- Sticky stacking cards (pure CSS, no JavaScript).
- Curtain reveal of an opaque section over a sticky one (pure CSS).
- Footer circle flood and card scale.
- Button label roll and dot flood.
- Logo ticker.

### Costly

- `filter: blur()` on every word and every character. 247 animated blur layers. A 126-character paragraph creates 126 composited spans that each animate a filter. This is the heaviest thing on the page and violates our transform-and-opacity rule.
- Full-viewport `backdrop-filter: blur(10px)` over the hero photo, faded by scroll while the layer underneath is also scaling. Repaints a 1,400x860 blur on every scroll frame.
- Layout animations: accordion width, menu height, comparison card reflow, chart bar width. Framer projects these through transforms; a naive `width` transition in our stack would trigger layout every frame.
- Lenis smooth scrolling: extra main-thread work on every frame, changes native scroll feel, and conflicts with reduced-motion expectations.
- Page weight seen on load: 53 script modules (about 670 KB transferred), 21 images (about 880 KB), 4 font files (about 150 KB), 3,032 DOM nodes.

### Would hurt Lighthouse mobile or accessibility if copied naively

- The headline is held at opacity 0.001 for about 1.5 s and the hero photo is shown at 15% scale for about 1.2 s. Either one is likely the LCP element. A deliberate 1.2 to 1.5 s delay before the largest element paints at full size puts LCP at risk against our 2.5 s budget before any network cost.
- `prefers-reduced-motion` is ignored. With reduced motion set, the intro, word reveals, hero scale and Lenis all still ran.
- Per-character and per-word spans fragment text for assistive technology unless the parent carries a label and the spans are hidden. The reference does neither (no `aria-label` on the h1).
- Content that starts at opacity 0 and depends on JavaScript to appear is invisible if the script fails or is slow.
- Hover-only accordion: three of four process panels are unreachable by keyboard and by touch (mobile gets a different stacked layout to compensate).
- Interactive `div`s without roles, labels or expanded state (menu button, FAQ items, team rows). 20 of 49 images have no alt text.
- White text directly on a photo depends on a 40% overlay for contrast; contrast varies with the image.
- 9,500 px of pinned scrolling. On a consulting site, a visitor who wants the service list has to scroll through 6.6 viewports first. Keyboard and screen-reader users get no benefit from the pinning and pay the scroll cost.
- The open mobile menu does not lock scroll or trap focus.
- Idle infinite animations (ticker, hidden spinner) keep the compositor busy and need a pause control under WCAG 2.2.2 if they run longer than 5 seconds.

## Patterns worth adopting

Ranked by value to a consulting site against cost. Each can be built with transform and opacity only.

1. **Staggered card entrance.** Trigger: enter viewport, once. Properties: opacity 0 to 1, scale 0.9 to 1 (suggest 0.96 for restraint), y 10 to 0. Timing: about 480 ms spring with minimal overshoot, 100 ms sibling stagger. Earns its place on service grids, proof tiles, FAQ items and job listings. It gives every grid a sense of order at near-zero cost.

2. **Word-staggered heading reveal, without blur.** Trigger: enter viewport, once. Properties: per word opacity 0 to 1 and y 2 to 0 (optionally scale 0.9 to 1). Timing: 20 ms per word, 90% in 250 ms. Earns its place on the h1 and section h2s only. Render the real text for assistive technology and hide the split spans from it. Drop the per-character paragraph variant and fade the paragraph as one block.

3. **Framed hero that opens to full bleed.** Trigger: scroll-linked. Properties: hero scale 1 to about 1.4 from centre over the second half of the first viewport, content translating out at about 1.75x scroll speed. Earns its place once, on the home hero. It is the reference's most recognisable move and it is transform only. The inset frame (20 px, 40 px radius) is a layout idea, not a motion one, and can carry through the site as panel styling.

4. **Curtain reveal over a sticky hero.** Trigger: plain scroll. Properties: none animated; the hero is sticky and the next section is opaque with a higher z-index. Earns its place as the hero exit. Zero JavaScript, no performance cost, and degrades to normal scrolling.

5. **Sticky stacking cards for services.** Trigger: plain scroll with CSS sticky. Properties: none animated. Each card pins and the next covers it. Earns its place for a short list (the reference uses 5) where each item deserves a full card with an image. Use on desktop only and fall back to normal flow on mobile, as the reference does. Keep the slot shorter than 100vh so the list does not cost 5 viewports.

6. **Pinned single-sentence statement with scroll-linked word reveal.** Trigger: scroll progress. Properties: per word opacity 0 to 1 (drop the blur). Timing: each word over about 300 px, offset about 65 px. Earns its place once, for the positioning statement between hero and services. Keep the pin to one viewport, not two.

7. **Before/after comparison as a state change.** Trigger: scroll position crossing a marker, reversible. Properties: first card translates aside and dims to 50%, second card scales 0.8 to 1 into the freed space. Timing: about 600 ms. Earns its place for "how most firms work versus how we work". Build with transforms on absolutely positioned cards rather than a layout reflow, and present both cards statically on mobile.

8. **Button label roll with dot flood.** Trigger: hover and focus-visible. Properties: label y and rotate with opacity crossfade, dot scale 1 to 10. Timing: about 400 ms. Earns its place on primary CTAs only. Add a real focus ring; the reference has none.

9. **Footer hand-off.** Trigger: scroll-linked. Properties: final CTA panel scale 1 to 0.8, accent circle scale 1 to 10, footer card scale 0.85 to 1. Earns its place as a closing flourish if budget allows. Lowest priority; it is decoration.

10. **Tilted card entrance.** Trigger: enter viewport, once. Properties: opacity, scale 0.8 to 1, rotate -5 degrees to 0, x and y 30 to 0. Timing: about 580 ms. Earns its place on one featured quote at most. Use a solid or semi-opaque fill instead of backdrop blur.

For all of the above: under `prefers-reduced-motion: reduce`, render the final state immediately, keep sticky layout only where it does not move content unexpectedly, and never gate visibility on JavaScript.

## Patterns to avoid

- **Blur in text reveals.** 247 animated filter layers. Breaks our transform-and-opacity rule and is the main jank risk on mid-range phones.
- **Per-character paragraph animation.** High DOM cost, fragments text for screen readers, and the visible result is nearly identical to a block fade because the sweep is only 100 ms.
- **Delayed hero intro.** Holding the headline invisible for 1.5 s and the photo at thumbnail size for 1.2 s. Directly threatens the LCP budget. If an intro is wanted, the headline must be painted at full opacity in the first frame.
- **Full-viewport backdrop blur tied to scroll.** Use a pre-blurred second image crossfaded by opacity, or a plain dark overlay.
- **Smooth-scroll library.** Native scrolling with `motion/react` `useScroll` is enough for every effect listed above.
- **Three viewports before any substance.** Hero, statement and an empty spacer total 2,700 px. A CIO evaluating a consultancy should reach services or proof within about 1.5 viewports.
- **Long pinned tracks.** 3,270 px for one comparison and 4,540 px for five services. Cap any pinned sequence at about 1.5 to 2 viewports of travel.
- **Hover-only disclosure.** The process accordion opens on hover. Use click and keyboard with proper button semantics and `aria-expanded`.
- **Layout-property animation.** Width on the chart bar, accordion panels and mobile menu. Use `scaleX` with a fixed transform origin, or Motion layout animations sparingly and only on small elements.
- **Static pill nav with the CTA scrolling away.** The reference loses its only header CTA after the first viewport. Our nav needs a persistent contact action.
- **Ignoring reduced motion, no focus styles, unlabelled controls, missing alt text.** All present in the reference; all fail our quality bar.
- **Always-running loops without a pause.** The logo ticker and idle spinners. If a ticker is used, pause it on hover, focus and reduced motion, and only run it while in view.
- **Photo-dependent text contrast.** White headline on a variable photo. Use a guaranteed scrim or a solid surface behind text so 4.5:1 holds regardless of image.

## Not measured

- Lenis configuration (lerp, duration, wheel multiplier). Only its presence was confirmed.
- Exact easing curves of scroll-linked values that use spring smoothing (the comparison heading). Ranges are given, curve shape is approximate.
- Click transitions on team rows, the testimonial accordion and the pricing plan selector. Synthetic clicks did not produce a measurable state change in headless Chrome.
- Video playback. Only a poster and play button exist on the home page; no video element was loaded.
- Whether the play button follows the cursor inside the video card (its transform suggests it might).
- Real-device frame rate, touch scrolling on iOS Safari, and a Lighthouse run. Cost assessments above are from structure and computed styles, not from profiling.
- Inner pages. Only the home page was studied.
