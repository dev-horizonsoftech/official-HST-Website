# PRD: Solutions (HS-029)

Route: `/solutions` (one page at L1). Content: `src/content/solutions.ts`, condensed from `src/content/services.ts`. Depends on: A4, R9, C17.

## Audience and job to be done

| Who | Job to be done |
|---|---|
| IT leader already talking to Horizon about staff, or arriving from an old service URL | "Can this vendor also take on a defined project, not only supply people?" |

## The one action

**Talk to us about a project** → `/contact?topic=project`.

## Problem with the current pages

`/services` plus six detail pages (about 600 lines of content in `services.ts`) present Horizon as an AI consultancy. Under the vendor positioning that weight is wrong, and the practices themselves are unconfirmed (open positioning question: which AI offerings are real today).

## Decision

One page, four sections, about 500–700 words. Detail pages return at L2 only for offerings the sponsor confirms are sold today (C17). Old URLs redirect to section anchors (see `sitemap.md`).

| Section id | Name | Merges | Seed copy from `services.ts` |
|---|---|---|---|
| `ai` | AI consulting and engineering | ai-strategy-consulting + ai-application-development | promise lines and capability items, trimmed |
| `data` | Data engineering and analytics | data-engineering-analytics | |
| `cloud` | Cloud and application modernization | cloud-application-modernization | |
| `software` | Custom software development | custom-software-development | |

## Content model (`src/content/solutions.ts`)

```ts
solutions = {
  meta: PageMeta,
  h1: string,            // max 60
  lead: RichText,        // max 220; says project work is delivered by the same people Horizon places
  items: (Gated & {
    id: "ai" | "data" | "cloud" | "software",
    name: string,        // max 50
    problem: string,     // max 160, the buyer's situation
    whatWeDo: string[],  // 3–5 items, max 120 each
    youGet: string,      // max 160, the deliverable
  })[],
  howProjectsRun: { heading; steps: { title; body }[] },   // 3–4 steps, max 160 each; gated as a block on C17
  close: { heading; body; action: Link },                  // action → /contact?topic=project
}
```

Each item is `Gated` on C17. A section whose offering the sponsor does not confirm disappears; its anchor redirect then lands at the page top, which is acceptable.

## Sections in order

| # | Section | Job | Gated / empty |
|---|---|---|---|
| 1 | Header | h1, lead, in-page jump links to visible items | Jump links only for visible items |
| 2 | Four solution blocks (`id` anchors) | problem → what we do → what you get | Each gated (C17). If fewer than 2 are confirmed, the page ships with the confirmed ones and the nav item stays; if 0, `/solutions` is removed from nav and redirects to `/hire-talent` (decision below) |
| 3 | How projects run | 3–4 steps | Gated on C17 |
| 4 | Staff or project? | One short paragraph (max 300) on choosing between placing people and handing over a defined project, linking to Hire Talent | — |
| 5 | Closing band | "Talk to us about a project" | — |

Decision for the zero-confirmed case: Solutions is cut rather than shipped hollow. That changes one nav item and the old-URL redirects (all go to `/hire-talent`).

## Acceptance criteria

- [ ] `/services` and each of the six old detail URLs return one 308 to the mapped destination; `/services/talent-staffing` goes to `/hire-talent`.
- [ ] Anchors `#ai`, `#data`, `#cloud`, `#software` exist for confirmed items; jump links match visible items only.
- [ ] No claim of a named platform partnership, certification, metric or client. No "AI-first", "AI-powered", "end-to-end", "solutions" as a bare noun in body copy (voice rules, `docs/positioning.md`; the page name "Solutions" is the one allowed use).
- [ ] Page is visually and structurally secondary: no hero image or motion heavier than Hire Talent pages (hs-cdo confirms).
- [ ] CTA lands on `/contact` with the "Project" topic preselected.
- [ ] One h1, axe clean, 375px, Lighthouse ≥ 90.

## Out of scope

Per-solution pages (L2); case studies; partner logos and platform marquee (`content-source.md` §4); AI demos or chat on the site (no model budget, operating principle 5).

## Risks

1. Visitors from old service URLs land on a short section instead of a full page and bounce. Low traffic on the 2014 site makes this acceptable.
2. Over-claiming AI capability. Mitigation: C17 gating; the sponsor names which offerings were sold in the last 24 months.

## Open questions

- Which of the four offerings has Horizon delivered as a project (not as staff augmentation) in the last two years (C17)?
