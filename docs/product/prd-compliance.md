# PRD: Legal and compliance (HS-029)

Routes: `/privacy` (rewrite), `/terms` (update), `/eeo` (new), `/accessibility` (new), `/fraud-alert` (new). Shared snippets: `src/content/compliance.ts` (new). Existing: `src/content/legal.ts`, `LegalBody` section component.
Depends on: A5, A6, R9, C5 (counsel), C7, C12.

**Standing caveat.** These pages are statements of fact about Horizon. The PM defines structure and required slots; hs-cmo drafts plain-language text; **counsel approves the final wording of `/privacy`, `/eeo` and the job pay note before launch** (C5). Nothing here is legal advice, and nothing is copied from another firm's legal text (standalone rule).

## Audience and job to be done

| Who | Job to be done |
|---|---|
| Applicant | "What happens to my resume and data? Will I be treated fairly? Can I ask for an accommodation? Is this message really from Horizon?" |
| Employer / procurement | "Does this vendor have the basic compliance a supplier needs?" |
| Disabled visitor | "Can I use this site, and who do I tell if I cannot?" |

## The one action

Per page: Privacy → exercise a right (email the privacy contact); EEO → request an accommodation; Fraud → verify or report; Accessibility → report a barrier.

**PM decision on outbound links.** CLAUDE.md rule 8 bans links to another company's site. A U.S. government page (EEOC, FTC) is not a company, and the notices are useless without them. Outbound links to `.gov` hosts are allowed on legal pages and the job seeker FAQ only; every other external host stays banned. hs-qa enforces this with an allowlist.

## Shared content: `src/content/compliance.ts`

```ts
compliance = {
  eeo: {
    footerLine: Fact<string>,       // one sentence, max 200, in footer on every page
    jobFooter: Fact<string>,        // max 400, on every job and the apply pages
    statement: RichText[],          // /eeo body paragraphs
  },
  accommodation: { body: RichText; contact: Fact<{ email: string; phone?: string } | null> },
  everify: Fact<string | null>,     // A6: hidden until confirmed (C12)
  payNote: Fact<string | null>,     // job detail, under the pay range (C5)
  consultantBenefits: Gated & { intro: string; items: string[]; caveat: string },  // C13
  fraud: { domains: Fact<string[] | null>; neverAsk: string[]; mayAsk: Gated & { items: string[] }; reportContact: Fact<string | null> },
}
```

Rule: `eeo.footerLine` and `eeo.jobFooter` ship with draft wording that hs-cmo writes and counsel approves. If counsel has not approved by Gate 3, the EEO lines still ship in a minimal form the sponsor accepts in writing (A6 says an EEO statement appears), and that acceptance is logged in the backlog.

---

## `/eeo` — Equal employment opportunity and accommodation

| # | Section | Content | Gated |
|---|---|---|---|
| 1 | Header | h1 "Equal employment opportunity" (max 60), last-updated date | date gated |
| 2 | Our commitment | `eeo.statement`: protected characteristics as counsel lists them; applies to applicants and consultants | counsel (C5) |
| 3 | Requesting an accommodation | how to ask during application or interview; the contact | contact gated (C5); without it the section says to use the contact form with topic "Something else" |
| 4 | Required notices | link to the federal "Know Your Rights" poster on the EEOC site | — |
| 5 | E-Verify | participation statement | hidden until C12 (A6) |

## `/privacy` — rewrite of the existing policy

Required sections (anchors stable, used by forms):

| Anchor | Section | Notes |
|---|---|---|
| `#scope` | Who we are and what this covers | legal name gated (C4) |
| `#visitors` | Website visitors | what the site collects (form data only; no analytics or ad cookies at launch — confirm when HS analytics decision lands) |
| `#employers` | Employers and business contacts | request-talent and contact forms |
| `#applicants` | **Applicants and consultants** | what we collect (forms, resumes), why (consider for this and similar roles), who sees it (Horizon recruiters; clients only with the candidate's consent — gated on C6), retention period (gated on C5), how to ask for access, correction, deletion |
| `#california` | California notice at collection (applicants and employees) | required content per counsel (C5); hidden only if counsel advises it is not required |
| `#ai` | Use of automated tools in hiring | states whether any automated screening is used; at launch the honest default is "we do not use automated decision-making to reject applicants" — **gated on C6**, hidden until confirmed |
| `#rights` | Your choices and requests | privacy contact (gated); response time (gated) |
| `#security`, `#changes`, `#contact` | | |

No "Do Not Sell or Share" link at launch, because no data is sold or shared for advertising and no third-party trackers load. If analytics or ad pixels are added, this decision reopens (ticket required).

## `/terms` — update

Replace consulting-specific language; add: job postings are not offers of employment; applying does not create an employment relationship; site content about roles may change. Keep the existing `LegalDocument` shape.

## `/accessibility`

Sections: commitment (target WCAG 2.2 AA, which is the build standard in `CLAUDE.md`); what we test (axe, keyboard, 375px, reduced motion); known limitations (list, may be empty — if empty, say none known as of the date); how to report a barrier or ask for content in another format (contact gated on C2; fallback: contact form); date of last review. Max 450 words.

## `/fraud-alert` — Recruitment fraud

Audience: job seekers and anyone who received a message claiming to be Horizon. Target 350–550 words.

| # | Section | Content | Gated |
|---|---|---|---|
| 1 | Header | h1 (max 50), one-line lead | — |
| 2 | How we contact you | our real email domain(s); we do not interview by chat apps only (only if true) | domains gated (C7); practice lines gated (C7) |
| 3 | We will never | ask you to pay a fee; ask you to buy equipment or send money; ask for bank details, SSN or ID copies before an offer (wording confirmed by C7) | `neverAsk` list ships with the fee line at minimum (C7 confirms) |
| 4 | What we may ask for, and when | e.g. identity and work-eligibility documents after an offer | gated `mayAsk` (C7); note A5 — no visa wording |
| 5 | How to check | reply to a known address; call the published phone number | phone gated (C4) |
| 6 | How to report | to Horizon (contact gated); to the FTC (government link allowed) | |

Linked from: footer legal bar, Find Jobs footer column, `/jobs` notice, every job detail, apply pages, submit-resume, Contact shortcuts, job seeker FAQ.

## Acceptance criteria (QA checklist)

- [ ] EEO footer line renders on every page; EEO job footer on every job detail and apply page.
- [ ] No E-Verify, visa, H-1B, W-2, 1099 or corp-to-corp text anywhere on the site while gated (site-wide grep test on built HTML, shared with Hire Talent).
- [ ] `/privacy#applicants`, `#california`, `#rights` anchors exist; apply, submit-resume and request forms link to the right anchors.
- [ ] `/fraud-alert` renders with every gated slot empty and still tells a reader what to never do and how to report to the FTC.
- [ ] Outbound links on legal pages go only to `.gov` hosts; hs-qa's link check allowlists `.gov` and fails any other external host.
- [ ] Each legal page: one h1, last-updated date (hidden until confirmed), `LegalBody` anchors, axe clean, 375px.
- [ ] Footer legal bar has exactly: Privacy Policy, Terms of Use, EEO and Accommodation, Accessibility, Recruitment Fraud.
- [ ] Counsel approval for `/privacy`, `/eeo` and `payNote` is recorded in `docs/backlog.md` (HS-049) before Gate 3; if not, the minimal sponsor-accepted fallback is recorded instead.

## Out of scope (launch)

State-by-state poster page; LCA / H-1B public access file page (A5); AI governance policy; cookie banner (no non-essential cookies); rights request web form (email route only); ethics hotline; affirmative action plan text (only if Horizon is a federal contractor — question in C5).

## Risks

1. **Launching privacy text written for a consultancy while collecting resumes.** Fix is in this PRD; counsel time is the constraint (C5). **Sponsor must book counsel now.**
2. **Federal contractor obligations.** If Horizon holds federal or state contracts (the old site listed a State of Michigan logo), affirmative action and VEVRAA language may be required. Asked in C5.
3. **Fraud page without a confirmed domain is weaker.** C7 is a one-line answer; get it early.

## Open questions

- Is Horizon a federal contractor or subcontractor (C5)?
- Retention period for resumes and applications (C5)?
- Does Horizon participate in E-Verify (C12)?
