# The site follows reference A, exactly

Lead (PM), 2026-11-25. Sponsor, verbatim: "I want you to replicate the exact design on Cora's page, exactly... replicate the entire thing... Copy the exact images from Cora's page and use those assets on our page."

This file supersedes `hero-ruling.md`, `margin-system.md`, `skin-delta.md` and the palette and type in `direction.md`. Reference B is out. What still stands: the motion mechanics in `motion.md` wherever they implement reference A's patterns, component props in `components.md`, and all product and copy documents.

**Standard:** a visitor who puts our Home page beside the reference should see the same design: same type, colours, shapes, spacing, section order, scroll behaviour and animation. Only the words, the brand name and the images' final licensing differ.

**Sources.** Measured structure, motion and timings: `docs/design/research/kora-motion-and-flow.md` (read it in full; sections 1 to 7 are the build reference). Element styles from the lead's pass: this file. Screens of every section of the reference, to look at with the Read tool while building and to compare against when done: `/private/tmp/claude-501/-Users-varunmj-Downloads-Horizon-Softech/be7cfcf0-c759-4009-a9c6-512cd4019db2/scratchpad/kora/sheet0.jpg`, `sheet1.jpg`, `sheet2.jpg` (thirty viewport captures, 800px apart) and the individual frames `s-NN-<scrollY>.jpg` in the same folder. The live page may be opened with Playwright to measure anything missing: https://kora.framer.media/

## 1. Tokens (exact, measured)

| Role | Value |
|---|---|
| Page | #FCFCFA |
| Cream (card frames, pills, footer card) | #F5F5E9 |
| Card inner (white tile inside a cream frame) | #FFFFFA |
| White (nav pill, FAQ item) | #FFFFFF |
| Ink (text, dark pills, dark panels) | #242424 |
| Deep panels | #3D3D3D (pricing-style tile), #1F1F1F, #0D0D0D |
| Muted text and the grey half of two-tone headings | #616161 |
| Hairline / light tile | #E6E6E6 |
| Accent green (buttons, the "after" card, green panel, footer flood, wordmark) | #5DC39B |
| Text on photo and dark | #FFFFFA; secondary on dark rgba(255,255,255,.75) |
| Glass | background rgba(255,255,255,.35) or rgba(227,227,227,.45), `backdrop-filter: blur(10px)`, ring `0 0 0 1px rgba(255,255,255,.75)` |
| Photo overlay in the hero | 40% dark over the image |

Radii: 40px for frames and panels (hero frame, cream card frames, green panel, dark panel, footer card, big buttons), 30px for inner tiles, nav pill, chips, inputs and small pills, 20px for the small floating tile, 15px for tight elements. Rings instead of drop shadows: `0 0 0 2px #242424`, `0 0 0 2px #F5F5E9`, `0 0 0 1px/2px rgba(255,255,255,.75)`. The reference uses almost no drop shadow.

Layout: page gutter 60px; framed panels inset 20px from the viewport (1400 wide at 1440); section padding 120px top and bottom; 80px between a heading block and its content; 10px gaps between tiles inside a cream frame, and a cream frame has 10px padding around its tiles.

## 2. Type: Manrope only (`next/font/google`, variable)

| Use | Size / line | Weight | Tracking |
|---|---|---|---|
| Display ("Services.", "FAQ") | 120 / 120 | 400 | -4.8px (-0.04em) |
| h1 and section h2 | 80 / 84 | 400 | -3.2px |
| Panel title on photo ("How we work") | 60 / 63 | 600 | -2.4px |
| h3 statement, card heading | 45 / 49.5 | 400 | -1.8px |
| Card title, large nav link in footer | 30 / 39 | 400 (600 in footer) | -1.2px |
| Emphasis line (email, quote) | 25 / 33.75 | 600 | -0.75px |
| Small heading, list name | 20 / 27 | 400 or 600 | -0.6px |
| Lead, "What we offer", FAQ question, big button label | 17 / 25.5 | 600 | -0.51px |
| Body, nav links, button label | 15 / 22.5 | 600 | -0.45px |
| Small, chips, labels | 13 / 19.5 | 600 | -0.325px |

**Correction after a second measurement (2026-11-25): the weights in the table above are the reported `font-weight`, not what renders.** The reference sets the variable axis directly. True values: headings at 80, 45, 30 and 20px and the footer wordmark render at **weight 585** with `font-feature-settings: "liga" 0, "ss01"`; the 120px display renders at **weight 500** with the same features (the large rating figure at 575); running text at 15, 17, 20, 25, 30 and 60px is weight 600 with `"ss01"`; 13px text is weight 600 with features normal; 12px and 11px labels are weight 700. The hero lead is 20/27 weight 600, tracking -0.6px, 400px wide. Use the tokens, which carry these; do not set `font-normal` on a heading.

Headings have -0.04em tracking; running text about -0.03em. Two-tone headings: first part #242424, second part #616161, same size and weight. Fraunces, Geist, Geist Mono, Instrument Sans and Newsreader all leave `fonts.ts`. Scale the large sizes down for 390 as the reference does (research file, section 6).

## 3. Primitives

- **Green pill button:** #5DC39B, radius 40, padding 10/15, gap 25, height 43, label 15/22.5 weight 600 #242424, with the small dot at the right as in the reference. Large version: height 56, padding 15/20, label 17px.
- **Dark pill:** #242424, same geometry, label #F5F5E9.
- **Cream pill:** #F5F5E9 with ink label (on dark panels).
- **Chip:** radius 30, 13px label; on cream tiles a white or hairline chip; on glass `rgba(255,255,255,.35)`, padding 10/13/10/10, height 40.
- **Cream frame + tile:** frame #F5F5E9 radius 40 padding 10; inner tile #FFFFFA radius 30 padding 50, gap 30. This pairing is the reference's card everywhere (service card, process accordion, FAQ, case-study bento).
- **Glass card:** as the token row above, radius 30.
- **Nav:** two separate pills. Left: white, 592x60 at 30,30, radius 30, padding 0/17, gap 20: logo, then links 15/22.5 weight 600 #242424; it stays fixed. Right: dark pill 60 tall at top 30, right 30, radius 40, padding 15/20, label #F5F5E9; it is absolute and scrolls away. Mobile per the research file section 6.

## 4. Home page, section by section

Same order and construction as the reference. Words come from `docs/copy-v2/home.md` (hs-cmo). Sections of the reference that need proof Horizon does not have (testimonials, statistics, case study, pricing, team, insights) are left out; nothing is invented to fill them.

| # | Reference section | Ours | Content |
|---|---|---|---|
| 0 | Two-pill nav | Same | Wordmark; Hire Talent, Find Jobs, Solutions, Company; right pill "Request talent" |
| 1a | Sticky hero, photo in a 20px-inset radius-40 frame, 40% overlay, h1 at 80,160 in a 1000-wide box, lead, green pill + text link, trust row bottom left, floating card bottom right | Same | h1 "We place IT professionals in U.S. contract and direct-hire roles"; lead "Horizon Softech is an IT staffing and consulting firm. Employers bring us the role, we bring candidates."; green pill "Request talent"; link "Find jobs"; trust row = the three engagement models as small marks (no avatars, no rating, no logos); floating card = cream frame 450x218 with one inner tile: the compact job search ("Search open roles") and a "Submit your resume" link |
| 1b | Pinned statement over the same photo, now blurred and darkened; words light in sequence | Same | "Employers bring us the role. IT professionals bring us their skills." |
| 1c | One viewport of dwell, hero still showing | Same | none |
| 1d | Off-white slides over the hero; pinned stage; two-tone h2; two cards (cream "before", green "after") that scale and swap | Same construction | h2 "Hiring, or looking?" with "Start here." as the grey half; cream card = employer door ("Hire IT talent", body, its three links as the list); green card = seeker door ("Find your next IT role", body, its three links) |
| 2 | 120px title with full stop; lead with an accent phrase; five sticky stacked cards: cream frame, left tile (tag chip, number, 30px title, text, "What we offer" chips, full-width green button), right photo with a glass quote card | Same, three cards | Title "Three ways to hire."; intro from the models section; one card per engagement model from `engagementModels.ts` (name, one line, the "when to use it" points as chips, button "How {name} works"); photo per card; no quote card (no testimonials): leave that slot empty. Skill areas, when confirmed, appear as the chip row under the lead |
| 3 | Two-tone h2 and lead; four-panel horizontal accordion in a cream frame (active panel dark); photo panel with a 60px title; h3 statement; dark tile of three benefits | Same | h2 "From requisition to start date" with intro "Four steps. You decide at the end of each one." as the grey half or the lead; panels Brief, Search, Shortlist, Start with their one-line texts; photo panel titled "How we work" linking to `/hire-talent/how-we-work`; omit the benefit tile unless the copy supplies three confirmed lines |
| 4 | Green panel inset 20px, radius 40: h2, list rows, then a photo with h3, text and a dark pill | Same | h2 "For IT professionals"; rows = Search jobs, Submit your resume, Job seeker FAQ, Fraud alert (label left, index and plus icon right, as the reference's rows); block: photo, h3 from the fallback sentence, dark pill "Submit your resume" |
| 5 | 120px "FAQ"; category tabs; accordion in a cream frame 600 wide; contact strip | Same | Tabs "Employers" and "Job seekers"; questions from `hire-talent.md` and `jobs.md`; contact strip shows the email only when confirmed |
| 6 | Final CTA: photo panel inset 20px with h2 left and a glass form right | Same | h2 "Hiring, or looking? Start here." is already used above, so use the request-talent form's own heading; glass form = the request-talent short form (existing schema and action), with chips for engagement model |
| 7 | Footer: green floods in behind a cream card 1190 wide, link columns, giant fitted wordmark | Same | Nav columns and legal bar from `nav.ts`, the EEO line, giant "horizon" wordmark in green |

### 4a. The reference's remaining sections (added 2026-11-25)

Sponsor, verbatim, after reading the image caveat: "we can use the same photos without any issue. Its not a full time project we are just trying to make a mini project for sample. So please go ahead and build the exact one." So the page carries every section of the reference, in the reference's order. Where Horizon has no real content for a slot, it holds **sample content that reads as sample** ("Sample client quote. Replace with a real, approved quote.", "Client name", "00", "Sample metric"), stored with a `confirm: "sample content"` note so it shows only in review mode and never in a production build.

| Reference section (after the green panel) | Ours | Content |
|---|---|---|
| Testimonials: photo panel with the 120px title overlapping it, glass quote card, rating figure; three-card testimonial accordion; four-column stat band; founder row with a dark pill | Same construction | Title "Testimonials"; sample quote cards; sample stat band; the founder row becomes one line from the copy with the dark pill "Request talent" |
| Case-study bento in a cream frame: title, three meta rows, two stat tiles, tag chips, mini quote, image, full-width green button | Same construction, as a featured role | A role flagged as featured: title, meta rows Location / Engagement / Duration, tiles for pay range and posted date, skill chips, image, button "View role". With no real role it shows the sample job from `preview-content.ts` in review mode only |
| Charcoal panel inset 20px: h2, selector cards left, detail tile right with a large figure, cream pill, checklist | Same construction, as skill areas | h2 "IT skill areas we recruit for"; selector = skill areas; detail = the area's name, one line, the roles covered as the checklist, cream pill "Request talent" |
| Insights: title, lead, dark pill, two tall image cards with tag, date and title over the photo | Same construction, as resources | Title "Resources."; cards "Job seeker FAQ" and "Fraud alert" linking to those pages |

Order on the page: comparison, three ways to hire, process, green panel, testimonials, featured role, skill panel, FAQ, resources, final CTA, footer.

**Images, revised.** By the sponsor's decision the reference's images are used as they are: hot-linked from their original URLs in every build, through `MediaSlot`, switched by one constant `useReferenceImages` in `src/content/media.ts` (true). Nothing is downloaded into the repo. If the site is ever published as Horizon's real site, that constant goes to false and licensed files replace them. Extra slots: `testimonials` `F1UsC3Qy2MBxr7spZdOv8SWIZpQ.jpg`; `featured` `qWS4BiNWHU6BsV03nquz3LOXcM.jpeg`; `resource-1` `ZUKAuHzqrTMon49eyQdZ9vuSDfY.jpeg`; `resource-2` `IXWqaCHPbvPQKcyZ9Mch2cWh9hU.jpg`. The paragraph in section 6 about development-only use and the production test is replaced by this.

The solutions teaser sits as one line with a link between sections 3 and 4. "Latest roles" appears between 2 and 3 only when three or more roles are open. "Where to find us" rows go in the footer card when confirmed.

## 5. Motion

Build every pattern in the research file's section 3 as measured: hero load sequence (photo expanding from a small tile, words, lead, cards, settled by about 2.3s); frame opening to full bleed with the content leaving faster than the page; the statement's scroll-linked word reveal; the off-white curtain; the comparison scene's scale and state swap; text reveal on enter (per word, opacity, scale .9, blur 5px, 20ms stagger); card entrance (opacity, scale .9, y 10, about 480ms spring, 100ms stagger); sticky stacking cards; the footer hand-off (green circle scaling up). Where `motion.md` already implements one of these, keep the code and retune it to the measured numbers.

Three deliberate differences from the reference, all required by this project's own rules:

1. The h1 is in the first paint. The reference holds its headline back about 1.5 seconds; ours may animate, but must be visible immediately.
2. `prefers-reduced-motion` is honoured (the reference ignores it): final states, no pinning tricks that hide content.
3. Text on #5DC39B is #242424, not white. White on that green is 2.2:1 and fails WCAG AA; ink is 7.3:1. This applies to the green card, the green panel and green buttons. Headings on the green panel use #242424 with the reference's lighter second tone replaced by rgba(36,36,36,.7).

## 6. Images

The reference's look depends on photographs: the soft-focus flower in the hero and the final CTA, and one photo per stacked card, the process panel and the green panel.

- Build one `MediaSlot` component and one content file, `src/content/media.ts`, with a named slot per image: `hero`, `cta`, `model-contract`, `model-contract-to-hire`, `model-direct-hire`, `process`, `seekers`.
- **Development only** (`process.env.NODE_ENV !== "production"`): each slot shows the reference's own image, hot-linked from its original URL, so the sponsor sees the design as he asked. Plain `<img>` with `loading` and `decoding` set, no `next/image` optimisation, and nothing downloaded into the repo.
- **Production builds** never reference those URLs. Each slot renders a licensed file from `public/images/` when one is set in `media.ts`, and otherwise the existing CSS colour-field artwork. A unit test asserts that no production bundle string contains the reference's image host.
- The images are placeholders until the sponsor either buys the template or approves licensed replacements. This is a launch blocker tracked in `docs/product/content-requests.md`; do not treat the placeholders as final.

Reference image URLs for the development placeholders (all under `https://framerusercontent.com/images/`): hero `IaiFRY4S4OYymE10NQ9ipQb5dwc.jpg`; cta `YLqSXPwuRjvZniqgw49AQYJMSzM.png`; cards `OqCGYrjHIzy11F9CWaDgfYAzKQ.jpg`, `Xg3naOB3jlkrgVdI79zfTGmUpxo.jpg`, `3NdwQXmM1SRuYwMwOwL4wEa9Y.jpg`; process `38NpwzghYIptRRbFZ6Soejx3wVY.jpeg`; seekers `vJ0BOWZIknJPSUQfc9t1XTrJIE.jpeg`. Portraits, avatars, client logos and testimonial photos from the reference are not used anywhere: they would be invented proof.

## 7. Other pages

Hire Talent, Jobs, Solutions, Company and the compliance pages take the same tokens, type and primitives through the shared components. Page headers use a cream frame or a photo panel in the reference's manner; job, form and legal pages get no scroll scenes.

## 8. Who builds what

- **Engineer 1:** tokens and fonts in `docs/design/v2/tokens.css` and `src/app/globals.css`; `src/lib/fonts.ts`; primitives in `src/components/ui/*`; header and footer in `src/components/layout/*`; `MediaSlot` and `src/content/media.ts`; `src/components/home/HomeHero.tsx` with `src/content/homeHero.ts` (sections 0, 1a, 1b, 1c and the curtain); the footer hand-off. Then a sweep of the shared section, job and form components so they read correctly under the new tokens.
- **Home body engineer:** `src/components/home/HomeBody.tsx` and new components beside it in `src/components/home/`; `src/content/home.ts`; sections 1d, 2, 3, 4, 5 and 6. Uses Engineer 1's primitives and `MediaSlot` as they land.
- `src/app/page.tsx` already renders `<HomeHero />` then `<HomeBody />`; neither engineer needs to edit it.
- The two assembly engineers (employer side; job-seeker and compliance side) keep composing pages and do not style.

## 9. Proving it matches

Before reporting, capture your section at 1440x900 at the same scroll positions as the reference frames, put ours and the reference's side by side, and list every visible difference in layout, size, colour, type and motion. Fix what is not one of the three deliberate differences in section 5 or a content difference. Save the comparison images under `/private/tmp/claude-501/-Users-varunmj-Downloads-Horizon-Softech/be7cfcf0-c759-4009-a9c6-512cd4019db2/scratchpad/compare/` for the lead, who checks them before the sponsor sees anything. Then check 390 wide against section 6 of the research file.
