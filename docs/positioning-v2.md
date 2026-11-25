# Positioning v2: prime-vendor identity (supersedes `docs/positioning.md`)

Owner: hs-cmo. Written 2026-11-24 after the sponsor's repositioning to a vendor company focused on U.S. consulting jobs. Inputs: `docs/product/*`, `docs/research/vendors-a.md`, `-b.md`, `-c.md` (vocabulary and depth only, nothing borrowed), `docs/content-source.md`. Accepted assumptions A1 to A6 and R9 apply.

## Conventions used in every `docs/copy-v2/*.md` file

- `[confirm: ...]` marks an unconfirmed fact or a legal choice. Ids (C1 to C18) refer to `docs/product/content-requests.md`. Every sentence reads correctly with the marker deleted. The engineer transfers a marked line into a `Gated` or `Fact` value with the marker text as its `confirm` note, and the line does not render until the note is removed.
- `Fallback:` says what renders while a marked block is hidden. If there is no fallback line, the block is simply absent (no empty heading, no empty container).
- `[counsel]` marks wording counsel must approve (C5). All legal text is plain-language draft.
- `{braces}` are runtime values (job title, count, name). Maximum lengths come from the PRD slot and are noted as `(max N)`.
- Nothing marked `[confirm]` appears in a meta title, a meta description or a heading.

## The call

**Horizon is presented as a U.S. IT staffing vendor first and a project consultancy second.** The sponsor asked for a prime-vendor identity. I deliver it as behaviour and structure, not as a claim.

1. **We do not write "prime vendor" on the site.** The phrase asserts a contractual status (a direct supplier agreement with named clients). Nothing confirms it. If the sponsor confirms that Horizon holds direct supplier agreements, one line may be added on About and the request page: `[confirm: sponsor states which clients, if any, hold Horizon as a direct supplier; permission to say so]`. Until then, the identity comes from what a prime vendor's site contains: engagement models explained with who carries what, skill areas, a real process, a job board with filters, candidate protection, compliance pages and a request form built for a requisition.
2. **Employers come first in the hierarchy, job seekers get an equal door.** Employers pay. The job board is empty at launch, so the headline cannot depend on it.
3. **Consulting survives as one page.** Solutions is secondary, below the fold, and never in the h1.
4. **"We Build on Trust" appears once, on About**, attached to behaviours a reader can check.

## Positioning statement

**For** hiring managers and IT leaders at U.S. companies with open IT requisitions, **and for** experienced IT professionals looking for their next contract or permanent role, **Horizon Softech** is an IT staffing and consulting firm **that** recruits, screens and submits candidates for contract, contract-to-hire and direct-hire roles, and takes on defined IT projects when a client wants a result rather than headcount. **Unlike** a job board, which hands you a pile of resumes, or a vendor that hides how it works, **we** explain each engagement model, say who carries what, show our process step by step and tell candidates the truth about the role before they are put forward. **Why believe us:** a published process and set of candidate protections we can be held to, a real office and a named contact [confirm: C4], and two decades in IT staffing [confirm: C4 founding year; the site does not say "two decades" until a year is confirmed].

One line an employer repeats to a colleague: "They fill IT roles in the U.S., and they tell you exactly how."
One line a consultant repeats to a friend: "They show the pay, they do not charge you, and a person reads your resume." (Every clause is gated on C6, C2 and C5. The line ships only as far as it is confirmed.)

## The two audience promises

| Audience | Promise (on-page form) | What makes it believable today |
|---|---|---|
| **Employers** (hiring manager, IT or procurement contact) | "Send us the role. We bring you candidates who match it, and we tell you plainly if we cannot." | Each model explained with who carries what; a stepwise process; a "what we do not do" list; a request form that asks for what a recruiter needs (location, arrangement, start, engagement type) |
| **Job seekers** (consultants, engineers, analysts) | "See the role, the pay and the engagement type before you apply. Pay nothing to be considered." [confirm: C6] | Pay range on every posted role (default rule), the fraud page, the FAQ, an apply flow with no account, applicant privacy section and EEO statement |

## Message hierarchy (problem, promise, proof, path)

### Home

| Level | Message |
|---|---|
| Problem | Employer: an open requisition and no time to screen a hundred resumes. Seeker: job posts that hide pay, client or contract type |
| Promise | We place IT professionals in U.S. contract, contract-to-hire and direct-hire roles. Two doors, one firm |
| Proof | Three engagement models in plain words, a step-by-step process, candidate protections, real office details (as confirmed) |
| Path | Employer: Request talent. Seeker: Find jobs |

### Hire Talent (employer pages)

| Level | Message |
|---|---|
| Problem | "I need a person who can do this job, and I cannot afford a bad submittal" |
| Promise | A named process from brief to start, with candidates you interview and decide on |
| Proof | Model mechanics, screening checks [confirm: C6], honest scope, then proof as it arrives (client types, stories) |
| Path | Request talent (every page) |

### Find Jobs (seeker pages)

| Level | Message |
|---|---|
| Problem | "Is this role real, what does it pay, and is this firm legitimate?" |
| Promise | Roles shown in full with pay and engagement type; a clear route when none fits |
| Proof | Pay shown, fraud alert, FAQ answers, EEO and privacy |
| Path | Apply (job page). Submit your resume (no match) |

### Solutions, About, Contact

Solutions: "Need a project delivered, not only people?" Path: Talk to us about a project. About: "Is this a real firm?" Path: Request talent, then Find jobs. Contact: one form routed by topic.

## Voice rules

1. Plain, confident, specific. Short sentences. Say it the way a delivery manager would say it on a call.
2. **Employer register:** operational and exact. Requisition, submittal, shortlist, start date. Never "talent solutions", never "partner".
3. **Job seeker register:** peer to peer. Direct address ("you"), pay and terms first, no hype, no exclamation marks, no "rockstar", "ninja" or "dream job".
4. Problem first, then result. Technology names only as role examples.
5. Banned words: leading, innovative, cutting-edge, synergy, end-to-end, seamless, robust, world-class, best-in-class, "solutions" as a bare noun (the nav label "Solutions" is the one allowed use). Also avoid: premier, unsurpassed, trusted partner, transform, unlock, journey, game-changing, top talent, pre-vetted, "AI-first", "AI-powered", "bench", "resource" (for a person), "headhunter", "body shop".
6. No number, name, award, logo, ranking, testimonial, guarantee, placement count, time-to-fill claim or office location unless confirmed. Nothing is promised about speed.
7. Say what Horizon does not do. It is the cheapest credibility available.
8. One message and one action per page. "U.S." is written with periods. No em-dash chains.
9. Never name another company. Never mention a visa, W-2, 1099, corp-to-corp or E-Verify (A5, A6).

## Vocabulary: staffing terms, used correctly

| Use | Meaning on this site | Avoid |
|---|---|---|
| **Requisition** (or "req") | The employer's open role. First use on a page: "requisition (the open role)" | "job order" (internal jargon), "opportunity" |
| **Submittal** | A candidate put forward to the employer for review, with the candidate's agreement [confirm: C6]. Use "submit a candidate", sparingly | "send resumes" (sounds like a dump) |
| **Shortlist** | The few candidates the employer interviews | "pipeline of top talent" |
| **Contract** | A defined assignment for a set period | "temp", "freelance", "gig" |
| **Contract-to-hire** | Contract assignment with a planned option to hire permanently | "temp-to-perm" (use only in a search-intent synonym, not in headings) |
| **Direct hire** | A permanent hire the employer makes directly, found by Horizon | "perm placement" in headings |
| **Conversion** | Moving a contractor to a permanent employee. Terms are agreed in writing before the start [confirm: C9] | Promising a fee or window |
| **Consultant** (on assignment) | A person working on a Horizon contract assignment. Used for people placed, in footer and contact | "resource", "body", "bench" |
| **Candidate** | A person being considered, before placement | "applicant" in employer copy (use "applicant" only in legal text) |
| **IT professional** | Neutral word for both audiences when naming the people Horizon places | "talent" outside the nav label and the "Hire talent" door (employer-facing, one word) |
| **Skill area** | A group of roles Horizon recruits for | "vertical", "practice" |
| **Work arrangement** | Onsite, hybrid or remote | "workplace flexibility" |
| **Assignment** | One engagement of one consultant at one client | "deployment" |
| **Vendor management system (VMS)** | A client's system for buying contingent labor. Mentioned only in an FAQ with a gated answer | Claiming to supply through any named VMS |
| **Direct supplier / prime vendor** | Contract status. Not used until confirmed (see "The call") | Any wording that implies it |

## Proof strategy with no confirmed proof

Rule 9 says every proof slot is gated and every page reads complete without it. The credibility carriers, in order of strength:

1. **Process candour.** Name each step, who does it, and what the client or candidate receives. Explain what each engagement model costs the client in effort, not only what it offers. Say what Horizon does not do. (Hire Talent, How we work.)
2. **Candidate protection.** The fraud alert, the no-fee statement [confirm: C6], pay shown on every posting, what happens to a resume, a reasonable-accommodation route. A vendor that protects the candidate protects the employer's brand too. (Jobs, FAQ, fraud alert, EEO.)
3. **Compliance in plain language.** EEO, accessibility, privacy with an applicant section, terms that say a posting is not an offer. Draft, counsel-reviewed before Gate 3 (C5). Never claims federal contractor, E-Verify or visa status.
4. **Real address and phone, when confirmed** (C4). Shown on every closing band and in the footer. A procurement person checks this first.
5. **Structure itself.** 17 routes, a request form shaped like a requisition, a job board with filters and pay, a FAQ with real answers. Depth signals an operating vendor. It is cheap and it is true.

### How proof enters when it arrives (strongest first)

| Rank | Proof | Where it lands | Request |
|---|---|---|---|
| 1 | Named client with written permission and one measured result | Case study (L2), Home proof band | C16 |
| 2 | Anonymised story by client type, one metric, client-approved wording | Home and Hire Talent story card | C16 |
| 3 | Client types served (industry, size, region), cleared for description | Hire Talent client-types list, About | C8 |
| 4 | Years in business, one evidenced count with its source | Home proof band, overview proof strip | C8 |
| 5 | Leadership names, titles, bios | About leadership | C15 |
| 6 | Logos | Last. Per-logo permission. The 2013 logo set is not used | none |

First three stories to write, each carrying one number: (1) a contract placement that converted to permanent (people converted, months on assignment); (2) a difficult-to-fill requisition filled (role family and weeks from brief to start, client-approved); (3) a repeat-client relationship (years of repeat business, described by client type).

### Never, until confirmed

Placement counts, time-to-fill, "fill rate", repeat-client percentage, "Fortune 500 clients", named clients, a guarantee or replacement period, certifications, "prime vendor", "preferred supplier", awards, rankings, background-check or degree-verification claims.

## Lead capture

- Employers: the request form (name, work email, company, roles to fill, engagement type, location, start; details optional). Reply promise gated on C2.
- Job seekers: apply (per role) or submit resume. Candidates who land on the employer form are redirected by a line at its top.
- Everything else: Contact with a topic selector.
- Owner and reply time are unassigned until C2. Until then no page says "we reply within...".
- Secondary offer: none at launch. A skill-area overview or rate guide is an L2 asset.

## First 30 days after launch (measure and publish)

- **Day 0 to 3:** email existing clients and partners from a named person, not a no-reply address. One note: what changed, one link. One LinkedIn post. Do not name clients.
- **Week 1:** one real submission through each form every day until delivery is confirmed (C2). Reply inside the promised window.
- **Weeks 2 to 4:** publish three real roles (C1) to unlock the Home latest-roles band. Publish one candidate-facing note on how Horizon screens, from the actual practice (C6).
- **Measure:** request-talent submissions and who sent them (title, company size, role family); share that became a conversation; job-board views, applications and resumes submitted; job-seeker FAQ and fraud-alert views; search impressions for "IT staffing" plus role-family queries; legacy URL redirects hit.
- **Not measured:** traffic for its own sake.

## Open questions this positioning depends on

1. Which skill areas does Horizon really fill (C3)? Fewer than three hides the skill-area page.
2. Is "no fee to candidates" true (C6)? Several candidate lines depend on it.
3. Does Horizon hold any direct-supplier agreements that it may state (see "The call")?
4. Who reads each form, and what reply time will be kept (C2)?
5. What does Horizon say about who employs consultants on contract (C10)? The employment-structure rows stay hidden until then.

## Next 72 hours

Sponsor: send C3, C2 and C4 in one reply: the skill areas Horizon fills (edit the seven proposed in `docs/copy-v2/hire-talent.md`), who reads each form and the reply time, and the legal name, address, phone, email and founding year. These three answers unlock more of the site than anything else, and C2 and C4 are launch blockers.
