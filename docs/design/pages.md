# Horizon Softech page designs

Owner: hs-cdo. Ticket: HS-009. Version 1.0, 2026-11-24. Tokens and component specs: `docs/design/design-system.md`. Copy comes from hs-cmo via `src/content/*.ts`; slot names below are content fields, not copy.

Notation: grid spans are `base / md / lg` on 4 / 8 / 12 columns (section 4 of the system). "Section" = `<Section>` with `py-section` unless noted. All text sizes are type tokens.

---

## 1. Reusable components (build each once)

Layout primitives (HS-012): `Container`, `Section`, `Grid`. Sections live in `src/components/sections/`; primitives in `src/components/ui/` and `src/components/layout/`.

| Component | Server/Client | Props | Used on |
|---|---|---|---|
| `Section` | server | `surface?: "paper" \| "stone" \| "ink"` (default paper; adds `.surface-stone`/`.surface-ink`), `spacing?: "default" \| "sm" \| "none"`, `id?`, `labelledBy?`, `children` | everywhere |
| `Grid` | server | `children`, `className?`; renders `grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-x-4 md:gap-x-6 lg:gap-x-8` | everywhere |
| `Eyebrow` | server | `index?: string` ("01"), `children` | section heads |
| `Reveal` | **client** | `children`, `as?`, `delay?: number` (s), `stagger?: boolean` | below-the-fold content only |
| `HorizonField` | server | `variant: "hero" \| "compact"`, `marker: number \| null` | Hero, PageHeader, footer, 404 |
| `HorizonRule` | server | `marker?: number` | dividers, footer top |
| `Hero` | server | `eyebrow`, `title`, `lead`, `primaryCta: {label, href}`, `secondaryCta?: {label, href}`, `marker` | Home |
| `PageHeader` | server | `eyebrow`, `title`, `lead?`, `cta?: {label, href}`, `meta?: string` (e.g. "Last updated 2027-02-01"), `marker?: number \| null`, `field?: boolean` (default true) | all interior pages |
| `SectionHeading` | server | `eyebrow?`, `index?`, `title`, `lead?`, `align?: "split" \| "stack"` (default stack), `id` (for `aria-labelledby`) | most sections |
| `SplitStatement` | server | `eyebrow`, `statement` (display text), `body: string[]` | Home, About |
| `ServiceGrid` | server | `services: Service[]`, `variant: "cards" \| "list"`, `excludeSlug?` | Home, Services, detail |
| `ServiceCard` | server | `service`, `index` | inside ServiceGrid |
| `FeatureList` | server | `items: {title, body}[]`, `columns: 2 \| 3`, `numbered?: boolean` | outcomes, principles, engagement models |
| `CapabilityList` | server | `items: string[]` | service detail "what we deliver" |
| `ProcessSteps` | server | `steps: {title, body}[]` (3 to 5) | Home, Services, detail |
| `Timeline` | server | `milestones: {year, title, body}[]` | About (only confirmed facts) |
| `FactList` | server | `facts: {label, value}[]` | About, Contact aside |
| `FaqList` | server | `items: {question, answer}[]`, `id` | service detail, Careers |
| `CtaBand` | server | `title`, `body?`, `cta: {label, href}`, `secondary?: {label, href}` | end of every marketing page |
| `JobList` | server | `jobs: Job[]`, `empty: {title, body}` | Careers |
| `JobCard` | server | `job` | inside JobList |
| `EmptyState` | server | `title`, `body`, `action?` | Careers, 404 |
| `ContactForm` | **client** | `topics: string[]` | Contact |
| `ApplicationForm` | **client** | `roles: {slug, title}[]`, `defaultRole?` | Careers, job detail |
| `FormField` | server-safe | `id`, `label`, `optional?`, `help?`, `error?`, `children` | both forms |
| `FormStatus` | **client** | `state: "idle" \| "submitting" \| "success" \| "error"`, `message?` | both forms |
| `Prose` | server | `children` (rendered legal content) | Privacy, Terms |

Shared rules: every section has `aria-labelledby` pointing at its heading; components take content as props and never import copy except the page file reading `src/content`.

---

## 2. Site header

Spec in design-system section 8 (Navigation). Layout specifics:

- `<header>` sticky `top-0 z-50 bg-paper border-b border-transparent data-[scrolled=true]:border-border`, height `h-header lg:h-header-lg`.
- Inside `Container`, `flex items-center justify-between`.
- Below `lg`: wordmark + Menu button. From `lg`: wordmark + `<nav aria-label="Primary">` + CTA.
- First focusable element on the page: skip link to `#main` (style in tokens).
- Focus order: skip link, wordmark (home link, `aria-label="Horizon Softech home"`), Services, About, Careers, Contact, Book a consultation. Mobile: skip link, wordmark, Menu; inside the sheet: Close, links 01–04, CTA, email.
- No motion on the header itself. The scrolled border transitions color over 120ms.

## 3. Site footer

Intent: a calm, complete close; the horizon returns.

- `Section surface="ink" spacing="none"` with `pt-20 lg:pt-24 pb-10`.
- Top: `HorizonField variant="compact" marker={96}` full-bleed above the content (lines in paper at 0.8× opacity), `mb-16`.
- Grid row 1:
  - Col A (4 / 8 / span 5): wordmark (paper), `mt-5` one-line positioning (`lead`, `soft`, `max-w-measure`), `mt-8` email as ArrowLink (`mailto:`).
  - Col B Services (4 / 4 / span 3 at `lg:col-start-7`): `eyebrow` "Services", `mt-5` list of the six services, `text-small` `soft`, row gap 12px, hover `foreground` + underline.
  - Col C Company (2 / 2 / span 2): About, Careers, Contact.
  - Col D Legal (2 / 2 / span 2): Privacy, Terms.
  - Mobile: A full width; then B full; then C and D side by side (2 + 2 columns). Row gap 48px.
- Row 2 (`mt-16 pt-6 border-t border-border`, i.e. `ink-line`): `meta` `soft`: "© {year} Horizon Softech {legal entity}" left, registered address (from `company.ts`, `confirm` until verified) right; stacked on mobile, gap 8px.
- No social icons until accounts are confirmed. No newsletter.

## 4. Home

Feeling: "This firm is precise, current and senior; I can see exactly what they do in ten seconds."

| # | Section | Surface | Component |
|---|---|---|---|
| 1 | Hero | paper | `Hero` + `HorizonField hero marker=62` |
| 2 | Positioning statement | paper (separated by the field) | `SplitStatement` |
| 3 | Services | stone | `SectionHeading` + `ServiceGrid cards` |
| 4 | How we work | paper | `SectionHeading` + `ProcessSteps` |
| 5 | Engagement models | paper after `HorizonRule marker=62` | `SectionHeading` + `FeatureList columns=3 numbered` |
| 6 | Proof band (hidden until confirmed) | stone | `FactList`/stats; render nothing while content is unconfirmed |
| 7 | Close | ink | `CtaBand` |

**1. Hero.** Intent: the position in one sentence and one action.
- Slots: `eyebrow` (e.g. "Enterprise consulting, AI-first"), `title` (h1, `text-display`, max 16ch, one italic phrase allowed), `lead` (`text-lead`, `soft`, `max-w-measure`), primary CTA "Book a consultation", secondary ArrowLink to `/services`.
- Spacing: `pt-14 md:pt-20 lg:pt-24` below the header; eyebrow → h1 `mt-6`; h1 → lead `mt-6 lg:mt-8`; lead → CTA row `mt-8 lg:mt-10`; CTA row gap 16px horizontal from `sm`, stacked full-width below `sm` (gap 12px). Field `mt-14 md:mt-16 lg:mt-20`, full-bleed, bottom of the hero; no padding below the field (the next section's top padding follows).
- Grid: text spans 4 / 7 / 9 columns from col 1. Lead 4 / 6 / 6.
- Motion: none on text or CTAs (LCP). Field draws per spec.

**2. SplitStatement.** Intent: from talent partner to AI-first engineering firm, said plainly.
- Slots: `eyebrow` "Who we are", `statement` (display face, `text-h2`), `body` (1 or 2 paragraphs `text-body` `soft`).
- Grid: statement 4 / 8 / cols 1–7; body 4 / 8 / cols 8–12 aligned to the statement's first baseline (`lg:pt-2`). Mobile: body `mt-8`.
- Motion: `Reveal` on the body only.

**3. Services.** Intent: six things, scannable, each a door.
- `SectionHeading align="split"`: eyebrow "Services", title (h2) cols 1–6, lead cols 8–12 (`lg`); stacked below `lg`.
- `ServiceGrid variant="cards"`: 1 / 2 / 3 columns (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`), `gap-x-8`, `gap-y-10 lg:gap-y-14`. Index numerals 01–06.
- Below grid `mt-12`: ArrowLink "All services" → `/services`.
- Motion: `Reveal stagger` on the cards.

**4. ProcessSteps.** Intent: we have a method, and it is short.
- `ProcessSteps` layout: mobile = vertical list, each step `grid-cols-[3rem_1fr]`: numeral in display face `text-h2` `signal-text` left, title `h3` + body `soft` right, steps separated by `border-t` with `pt-6`, gap 32px. From `lg`: steps in a row of N equal columns, each with a 1px top rule; on the rule above step 1 sits a 7px `signal` dot at the left edge (the HorizonRule dot, signalling "start here"). Numeral `mt-6`, title `mt-4`, body `mt-3`.
- Motion: `Reveal stagger`.

**5. Engagement models.** Intent: how a buyer can work with us (advisory, delivery team, staff augmentation). Factual, no claims.
- `FeatureList columns=3 numbered`: 1 / 2 / 3 columns; each item: numeral (`eyebrow`, `signal-text`), `h3` `mt-4`, body `mt-3` `soft`. `gap-y-10`, `gap-x-8`.

**6. Proof band.** Slot reserved for confirmed metrics or client names. Layout when populated: stone, 2 / 4 / 4 stats, each value `text-h1` display tabular, label `text-small soft` `mt-2`, `border-t` above each. Renders nothing while any item carries a `confirm` note.

**7. CtaBand** (shared spec, section 13).

## 5. Services index

Feeling: "They cover the full path from AI strategy to the people who deliver it."

1. `PageHeader` eyebrow "Services", h1, lead, `marker=50`.
2. Services list: `ServiceGrid variant="list"`. Each row is one link, `border-t` (last row also `border-b`), `py-8 lg:py-10`.
   - Mobile: numeral, `mt-3` title (`h2` size but rendered as `h2` element, display face), `mt-3` summary `soft`, `mt-5` arrow.
   - `md`: numeral col 1, title cols 2–8, summary cols 2–8 `mt-3`, arrow cols 2–8 `mt-5`.
   - `lg`: numeral col 1, title cols 2–6, summary cols 7–11, arrow col 12 right-aligned, all vertically top-aligned.
   - Hover: arrow `translateX(4px)`; a 2px ember bar on the top border `scaleX(0→1)` (same as ServiceCard). Row bg does not change.
3. `ProcessSteps` on stone.
4. `CtaBand`.

## 6. Service detail template (`/services/[slug]`, six instances)

Feeling: "They understand this problem the way my team describes it, and they know what to do first."

1. `PageHeader`: eyebrow `Service 0n / 06` (mono), h1 service name, lead (the problem in the buyer's words), primary CTA "Discuss your {service} needs" (copy from content), `marker = n/7 × 100`.
2. **Outcomes** (paper): `SectionHeading` title; `FeatureList columns=3` (3 outcomes) 1 / 2 / 3 columns. Not numbered.
3. **What we deliver** (stone): `SectionHeading align="split"`; `CapabilityList`: two columns from `md` (`md:grid-cols-2 gap-x-8`), each item a row `py-4 border-t` with a 12px × 1px `signal` rule at the left (`w-3 h-px mt-[0.8em]`), gap 16px, text `body`. 6 to 10 items.
4. **How an engagement runs** (paper): `ProcessSteps` (service-specific steps from content; falls back to the shared four).
5. **FAQ** (paper, after `HorizonRule marker={n/7×100}`): `SectionHeading` cols 1–4 (`lg`), `FaqList` cols 5–12 (`lg`), stacked below. 4 to 6 items.
6. **Other services** (stone): `SectionHeading` "Related services"; `ServiceGrid variant="cards" excludeSlug` showing the next three services in order (wrapping), 1 / 2 / 3 columns.
7. `CtaBand`.

Talent & Staffing adds one `ArrowLink` to `/careers` in section 2 ("For candidates"), below the outcomes, `mt-10`.

## 7. About

Feeling: "A real firm with history, now pointed at the right future."

1. `PageHeader` eyebrow "About", h1, lead, `marker=30`.
2. `SplitStatement` (who we are, the evolution from staffing to AI-first).
3. **Timeline** (stone), only confirmed milestones (render the section only if 3+ confirmed). Mobile: vertical, a 1px `border` line at left 6px, each milestone `pl-8`, a 9px `signal` dot on the line aligned to the year; year in `meta` `signal-text`, title `h3` `mt-2`, body `soft` `mt-2`, gap 40px. From `lg`: horizontal; a full-width 1px line with dots at equal intervals (`grid-cols-{n}`), year above the line `mb-4`, title and body below `mt-6`. Last milestone dot is `signal` filled; earlier ones are `ink` filled 7px (the present is the accent).
4. **Principles** (paper): `FeatureList columns=2 numbered` (4 items) 1 / 2 / 2 columns.
5. **Company facts** (paper after `HorizonRule`): `FactList` as a `<dl>`: rows `border-t py-4`, label `eyebrow` cols 1–3, value `body` cols 4–9 (`lg`); stacked on mobile (label, `mt-2` value). Founded, headquarters, offices, legal entity — each from `company.ts`; unconfirmed facts do not render.
6. `CtaBand` (primary "Book a consultation", secondary "See open roles").

No team headshots at launch. If leadership is later shown: names and roles as text in a ruled list, no photos until owned photography exists.

## 8. Careers

Feeling (candidate): "A serious engineering firm that respects my time."

### 8.1 `/careers`
1. `PageHeader` eyebrow "Careers", h1, lead, `marker=75`.
2. **Open roles** (paper): `SectionHeading` with the count in the eyebrow (`Open roles · 04`). `JobList`:
   - `JobCard` = BoxedCard link, full width, stacked, gap 16px. Inside: mobile = title `h3`, `mt-3` row of badges (location, type, "Remote"/"Hybrid"), `mt-4` ArrowLink "View role" (visual only). `lg`: one row, title cols 1–6, badges cols 7–10, arrow col 12. Padding 24 / 32.
   - Sort: newest first. No filters at launch (add filters only above 12 roles).
3. **Empty state** (when `jobs.length === 0`): `EmptyState` in a BoxedCard, `max-w-narrow`, padding 40px: `h3` title ("No open roles right now"), `body` `soft` `mt-3`, `mt-6` ArrowLink to `#apply`. No illustration.
4. **General application** (stone, `id="apply"`): `SectionHeading` stack, then `ApplicationForm` with `roles` = open roles + "General application" (default when no role). Container `max-w-narrow`.
5. **FAQ** about hiring (paper): `FaqList`, same layout as service detail.

### 8.2 `/careers/[slug]`
`PageHeader` (eyebrow = location · type, h1 = role, `field=false`, meta = posted date) → two-column body from `lg`: description `Prose` cols 1–7; sticky aside cols 9–12 (`lg:sticky lg:top-28`) BoxedCard with FactList (location, type, experience), primary "Apply for this role" → `#apply`. Mobile: aside after the title, before the description. Then `ApplicationForm defaultRole={slug}` on stone.

### 8.3 ApplicationForm
Fields (order = focus order): first name, last name (pair from `md`), email, phone (optional) (pair), role (select), location (city, country), LinkedIn or portfolio URL (optional), résumé (file, required, PDF/DOC/DOCX ≤ 5 MB), message (optional, textarea), consent checkbox (links to Privacy), submit "Submit application". States as ContactForm (8.4/9).

## 9. Contact

Feeling: "Writing to them will reach a person who answers."

1. `PageHeader` eyebrow "Contact", h1, short lead (one sentence), `marker=88`.
2. Body (paper), `Grid`:
   - Form: 4 / 8 / cols 1–7.
   - Aside: 4 / 8 / cols 9–12, `mt-14 lg:mt-0`: BoxedCard with `FactList` (email, phone, address, response expectation from content), then `mt-6` a `meta` line about candidates: "Looking for a job? See Careers" ArrowLink.
3. No CtaBand (the page is the CTA).

**ContactForm fields:** first name, last name; work email, company; role/title (optional); topic (select: the six services + "Something else"); message (textarea, min 20 characters); consent checkbox; honeypot field (visually hidden, `tabindex=-1`, `autocomplete="off"`); submit "Send message".

**States (`FormStatus`, single `aria-live="polite"` region above the submit button):**
- **idle:** all fields enabled, submit `primary`.
- **submitting:** submit shows spinner + "Sending…", `aria-busy`, all fields `readOnly` (not disabled, so values stay visible and focus is not lost); no overlay.
- **validation error (client or server):** each invalid field gets the error treatment; a summary BoxedCard at the top of the form, bg `error-soft`, 1px `error` border, `text-small`: "Check {n} fields" + a list of links to each field; focus moves to the summary (`tabIndex=-1`).
- **success:** the form is replaced (same height minimum `min-h-[28rem]`) by a BoxedCard, bg `success-soft`, 1px `success` border: 20px check icon in `success`, `h3` "Message sent" (copy from content), body with the response expectation, ArrowLink "Back to home". Focus moves to the `h3` (`tabIndex=-1`). Motion: `Reveal` (opacity + 12px) unless reduced.
- **error (server/network):** form stays filled; a BoxedCard above the submit, bg `error-soft`, `error` border, `text-small`: what failed + the email address as a `mailto:` fallback; submit returns to idle label "Try again".

## 10. Legal template (Privacy, Terms)

1. `PageHeader` with `field=false`, `spacing="sm"`: eyebrow "Legal", h1, `meta` "Last updated {date}" (mono, `soft`). A `HorizonRule` (no marker) closes the header.
2. Body: from `lg`, table of contents cols 1–3 (`lg:sticky lg:top-28`, `text-small`, list of h2 anchors, current section `foreground` + 2px `signal` left rule, others `soft`); `Prose` cols 5–11, `max-w-prose`. Below `lg`: TOC hidden (no collapsible), prose full width.
3. `Prose` styles: h2 `text-h3` sans 600 (not display; legal is quiet) `mt-14 mb-4`; h3 `text-h4` `mt-8 mb-3`; p `text-body` `soft`, `mb-5`; lists `pl-5` disc, `mb-5`, item gap 8px; links inline style; tables `text-small` with `border-b` rows `py-3`.
4. No CtaBand, no Reveal.

## 11. 404

Feeling: composed, slightly wry, immediately useful.

- `Section spacing="default"` with `min-h-[70dvh]`, content top-aligned.
- `Eyebrow` "404", `mt-6` h1 (`text-h1`, max 18ch), `mt-5` lead `soft`, `mt-10` link list: three ArrowLinks stacked (Home, Services, Contact), gap 16px, then `mt-16` `HorizonField variant="compact" marker={null}`: the horizon with no point on it.
- Grid: text 4 / 6 / cols 1–7.

## 12. Section spacing summary

| Element | Mobile 375 | Tablet 768 | Desktop 1280 |
|---|---|---|---|
| Section padding-block | 72px | ~98px | ~133px |
| Side gutter | 16px | ~26px | 40px |
| Heading block → content | 48px | 48px | 64px |
| Card/step list row gap | 40px | 40px | 56px |
| Header height | 64px | 64px | 72px |

## 13. CtaBand (shared)

Intent: one action, on ink, the last thing before the footer. It sits directly above the footer, separated by `HorizonRule` in `ink-line` so the two ink areas read as two parts.

- `Section surface="ink" spacing="sm"`.
- Grid: title (`text-h2`, display, paper) 4 / 8 / cols 1–8, optional body `lead` `soft` `mt-5` cols 1–7; CTA group 4 / 8 / cols 1–8 `mt-10`, primary (inverted: paper on ink) + optional secondary ArrowLink, gap 24px; stacked full-width primary below `sm`.
- Motion: `Reveal` on the title block only.

## 14. Shared section layouts

**PageHeader.** `Section spacing="none"`, `pt-12 md:pt-16 lg:pt-20`. Eyebrow → h1 `mt-5`; h1 (`text-h1`) spans 4 / 8 / cols 1–9; lead `mt-5 lg:mt-6` spans 4 / 6 / cols 1–7, `soft`; optional `meta` `mt-4`; optional CTA `mt-8`. If `field` (default): `HorizonField variant="compact"` full-bleed, `mt-12 lg:mt-16`, at the bottom; else `pb-12 lg:pb-16`. Always compact; only Home uses the hero field. No motion on text.

**SectionHeading.** `stack`: eyebrow, h2 `mt-4` (4 / 8 / cols 1–8), lead `mt-5` (`max-w-measure`, `soft`). `split` (from `lg` only): eyebrow + h2 cols 1–6, lead cols 8–12 aligned to h2 top (`lg:pt-8` to clear the eyebrow); stacked below `lg`. Heading block → content `mt-12 lg:mt-16`.

**FaqList.** Native `<details>`/`<summary>` (no JS). Each item `border-t` (last also `border-b`). Summary: `h4`-styled text (rendered inside `<h3>` for outline), `py-5`, `flex justify-between gap-6`, 20px chevron right in `soft`, rotates 180deg when open (200ms; none under reduced motion). Answer: `body` `soft`, `pb-6`, `max-w-prose`. Hover: cursor pointer only, no color change. Focus: global ring on `summary`.

## 15. Responsive checks (every page)

- 375px: no horizontal scroll (the field is full-bleed inside an `overflow-hidden` wrapper; `body` has `overflow-x: clip`). All targets 44px. Longest service name ("Cloud & Application Modernization") wraps in h1 at 36px without hyphenation; allow `hyphens: manual` only.
- 768px: two-column grids; header still mobile.
- 1280px: content capped at 1280; text columns never exceed their `max-w-*`.
