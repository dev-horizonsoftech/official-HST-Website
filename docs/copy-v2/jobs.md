# Find Jobs copy (v2)

Routes: `/jobs`, `/jobs/[jobKey]`, `/jobs/[jobKey]/apply`, `/jobs/submit-resume`, `/jobs/faq`. The fraud page is in `fraud-alert.md`. PRD: `docs/product/prd-jobs.md`. Conventions: `docs/positioning-v2.md`. Content file: `src/content/jobSeekers.ts` (copy); roles live in `src/content/jobs.ts`. Form labels, help text, errors and success messages for Apply and Submit resume are in `system.md`.

Written for an experienced U.S. IT professional looking for the next contract or permanent role. Peer voice: pay, terms and the truth first. A5 applies: no visa, work-authorization, H-1B, W-2, 1099 or corp-to-corp wording. The only work-authorization surface is a gated per-job line, and nothing is drafted for it.

No role in this file is real. Where examples appear they are labelled `format only` and never go into `src/content`.

---

# Page 1: `/jobs`

meta.title: `Find IT Jobs in the U.S. | Horizon Softech`
meta.description: `Search contract, contract-to-hire and direct-hire IT roles with U.S. employers. Filter by skill, location and work arrangement. No account needed.`

## 1. Page header

eyebrow: `Find jobs`
h1 (max 60): `Find IT jobs in the U.S.`
lead (max 200): `Contract, contract-to-hire and direct-hire roles with U.S. employers. Search by skill, location and work arrangement. No account needed to apply.`
count label: `{n} open roles` (singular: `1 open role`). Hidden at zero.

## 2. Fraud notice (compact)

text (max 160): `Horizon never asks candidates to pay anything. Read how to spot recruitment fraud.` [confirm: C7 never-ask statement]
link: `Recruitment fraud alert` → `/fraud-alert`
domain sentence (max 120): `Our recruiters write from {domain}.` [confirm: C7 recruiting email domains]
Fallback: the link and a general sentence, `Be careful with job offers. Read how to spot recruitment fraud.`, with no Horizon-specific promise.

## 3. Search and filters

Whole section hidden at zero open jobs. A filter group renders only when it has at least two options. Options with a zero count are not shown.

heading (visually hidden): `Search and filter roles`
- keyword label: `Keyword` · placeholder `Job title or skill`
- `Skill area` (select): first option `All skill areas`; options as `{name} ({count})`
- `Engagement type` (checkboxes): `Contract ({n})` · `Contract-to-hire ({n})` · `Direct hire ({n})`
- `Work arrangement` (checkboxes): `Onsite ({n})` · `Hybrid ({n})` · `Remote ({n})`
- `State` (select): first option `All states`; then states present in open jobs plus `Remote`
- `Sort by` (select): `Newest first` · `Title A to Z`
- submit button: `Search`
- clear link: `Clear all filters`

## 4. Results

result count sentence: `Showing {from} to {to} of {total} roles`
no-match sentence: `No roles match these filters.` with `Clear all filters` link and the resume prompt below it.
pagination: `Previous` · `Next` · page links labelled `Page {n}`; current page `aria-current`.

### Job card (field order)

1. title (link to detail)
2. location line: `{city}, {ST} · {Onsite|Hybrid|Remote}` · or `Remote (U.S.)` · or `Remote ({ST}, {ST})`
3. engagement type badge: `Contract · {duration}` · `Contract-to-hire · {duration}` · `Direct hire`
4. pay: `{$min}-{max} / hour` · `{$min}-{max} / year`. Format only: `$65-75 / hour`
5. skill area name
6. posted label: `Posted {n} days ago` · `Posted today` · `Updated {n} days ago` when reviewedAt is later than postedAt
7. summary (max 200)
8. button: `Apply` (card-level; the title link is the other action)

## 5. Resume prompt (always shown)

heading (max 50): `Not seeing your role?`
body (max 140): `Send us your resume. We look at it against roles as they open.`
button: `Submit your resume` → `/jobs/submit-resume`

## 6. FAQ teaser (always shown)

heading: `Common questions`
three links to `/jobs/faq` (anchors by question):
1. `Do I pay anything to apply?`
2. `What happens after I apply?`
3. `How do I know a message is from Horizon?`
link: `All job seeker questions` → `/jobs/faq`

## States

**No jobs at all (launch default)**
title (max 50): `No roles are posted right now`
body (max 200): `We post roles as employers ask us to fill them, so this list changes. Leave your resume and we will look at it when a role comes in that fits.`
primary: `Submit your resume` → `/jobs/submit-resume`
secondary: `Read the job seeker FAQ` → `/jobs/faq`
Header shows no count. Filters and pagination are not rendered.

**No match**: see Results above.

**Loading** (route `loading.tsx`): visually hidden text `Loading roles`. Skeleton of four cards.

**Error** (route `error.tsx`)
title: `We could not load roles`
body: `Something went wrong on our side. Try again, or send us your resume and we will be in touch about roles as they open.`
buttons: `Try again` · link `Submit your resume`

---

# Page 2: `/jobs/[jobKey]` (job detail template)

All copy below is the template. Role content comes from `jobs.ts`.

meta.title template: `{title} - {city, ST | Remote} | Horizon Softech` (truncate the title first to stay under 60)
meta.description template: `{summary}`

## 1. Breadcrumb

`Find jobs` → `/jobs` › `{skill area name}` → `/jobs?skill={slug}` › `{title}` (current)
Accessible name: `Breadcrumb`

## 2. Job header

h1: `{title}`
fact strip labels (a description list):
- `Location` · `{city}, {ST}` or `Remote (U.S.)` or `Remote ({ST}, {ST})`
- `Work arrangement` · `Onsite` / `Hybrid` / `Remote`
- `Engagement type` · `Contract` / `Contract-to-hire` / `Direct hire`
- `Duration` · `{duration}` (hidden for direct hire)
- `Pay` · `{$min}-{max} / hour|year` (hidden when null)
- `Posted` · `{date}`
- `Job ID` · `{id}` (plain selectable text)
client line: `Client: {clientType}` [confirm: C1 sponsor approves the client description for this role]. Hidden unless confirmed.
primary: `Apply` → `/jobs/{key}/apply`

## 3 to 6. Role content

- h2 `About the role` → `overview` paragraphs
- h2 `What you will do` → `responsibilities`
- h2 `What you need` → `requirements`
- h2 `Nice to have` → `niceToHave` (hidden when empty)

## 7. Work authorization

h2 `Work authorization` → `workAuthorization` text. Hidden until confirmed (A5, C10). No copy is drafted on purpose.

## 8. Pay note

h2 `About the pay range`
text: `The range is our good-faith estimate for this role. What you are offered depends on your skills, experience and the client's requirements.` [counsel: C5 pay-transparency wording]
Shown only when the role has pay. If the text is not approved, the range shows without the note.

## 9. Benefits

h2 `Benefits`
intro: `Benefits for consultants on assignment:` followed by `consultantBenefits.items` and its caveat. [confirm: C13 benefits, eligibility rules and caveat]
Hidden until confirmed. No items are drafted.

## 10. Apply band

heading: `Ready to apply?`
button: `Apply` → `/jobs/{key}/apply`
link: `Not quite right? Submit your resume` → `/jobs/submit-resume`

## 11. Legal tail

- EEO: `compliance.eeo.jobFooter` (see `compliance.md`), always.
- Accommodation: `If you need an accommodation to apply or interview, contact us at {accommodation contact}.` [confirm: C5 accommodation contact]. Fallback: `If you need an accommodation to apply or interview, see our EEO and accommodation page.` linking to `/eeo`.
- Fraud: `Horizon never asks candidates to pay anything. [confirm: C7]` plus link `Recruitment fraud alert` → `/fraud-alert`. Fallback: link only, preceded by `Be careful with job offers.`

## 12. Similar roles

heading: `Similar roles`
Up to three cards. Hidden when none.

## Closed role

notice title: `This role is closed`
notice body: `We are no longer accepting applications for this role. See similar roles below, or send us your resume.`
link: `Submit your resume` → `/jobs/submit-resume`
The Apply buttons and apply band are absent. Similar roles sit directly under the header.

---

# Page 3: `/jobs/[jobKey]/apply`

noindex. Form labels, help text and states: `system.md`, "Apply form".

meta.title template: `Apply: {title} | Horizon Softech` (truncate title first)
meta.description: `Apply for this role with Horizon Softech. One short form, no account needed.`

h1: `Apply: {title}`
role line: `{city}, {ST} · {engagement type}` or `Remote (U.S.) · {engagement type}`
back link: `Back to the role` → `/jobs/{key}`
lead (max 160): `One short form and your resume. No account needed.`
fraud sentence: `Horizon never asks candidates to pay anything. [confirm: C7] Read how to spot recruitment fraud.` Fallback: `Be careful with job offers. Read how to spot recruitment fraud.` Link → `/fraud-alert`
consent sentence under the button: `We use what you send to consider you for this role and similar roles. See how we handle applicant data.` with `how we handle applicant data` → `/privacy#applicants`.
Closed role: title `This role is closed`, body `We are no longer accepting applications for it.`, link `See open roles` → `/jobs`. Unknown role: 404.

---

# Page 4: `/jobs/submit-resume`

meta.title: `Submit Your Resume | Horizon Softech`
meta.description: `Leave your resume with Horizon. A recruiter reviews it against open and upcoming IT roles and gets in touch when there is a fit.`

h1 (max 60): `Submit your resume`
lead (max 200): `No role that fits right now? Leave your resume. We compare it against roles as they open and contact you when one fits. A recruiter reads it. [confirm: C2 who reads submissions]`

## What happens next (3 lines)

1. `You send your resume and a few details.`
2. `A recruiter reviews it against open and upcoming roles. [confirm: C2]`
3. `We contact you only when there is a fit. We do not promise a reply to every resume. [confirm: C2 whether this is the practice]`

No step names a timeframe unless C2 is confirmed.

fraud sentence: same as the apply page.
consent sentence: `We use what you send to consider you for roles now and in the future. See how we handle applicant data.` with link to `/privacy#applicants`.

---

# Page 5: `/jobs/faq`

meta.title: `Job Seeker FAQ | Horizon Softech`
meta.description: `Plain answers for IT job seekers: cost, what happens after you apply, contract basics, pay, safety and how we use your data.`

h1 (max 60): `Job seeker questions`
lead (max 200): `Short answers to what experienced consultants ask us most. If yours is not here, use the contact form.`
Each answer max 120 words. A question marked "hidden until confirmed" is absent from HTML and from FAQPage JSON-LD. At least six questions must be visible; the ungated ones below number seven.

## Working with us

**Do I pay anything to apply or be placed?**
No. You never pay Horizon to be considered, submitted or placed. If anyone asks you for money in our name, stop and read our fraud alert. [confirm: C6 no fee to candidates]

**What happens after I apply?**
A recruiter reviews your application against the role. If it fits, we contact you to talk about the work, the client type, the pay and the next step. If it does not fit, we may keep your resume to consider you for roles that open later, unless you ask us to delete it. [confirm: C5 retention]

**Will you send my resume to a client without asking me?**
No. We tell you about the role and the type of client first, and we put you forward only when you agree. [confirm: C6 practice, hidden until confirmed]

## Contract roles

**What is the difference between contract, contract-to-hire and direct hire?**
Contract: a defined assignment for a set period. Contract-to-hire: a contract assignment with a planned option for the client to hire you permanently. Direct hire: a permanent job with the client from the start. Each job page shows which type the role is. More detail is on the engagement models page. (Link: `/hire-talent/engagement-models`.)

**How long do contracts last?**
It depends on the project. Each posted contract role states its expected duration, and many can be extended if the work continues and everyone agrees.

**Who is my employer on a contract?**
Hidden until confirmed. `[confirm: C10 sponsor supplies the answer and what may be said publicly; no draft provided on purpose]`

## Pay and benefits

**How is pay set?**
Each role shows a pay range. The range is our good-faith estimate; what you are offered depends on your skills, experience and what the client needs. If a role shows no range, ask the recruiter before you apply. [counsel: C5]

**Are benefits offered on contract roles?**
Hidden until confirmed. `[confirm: C13 benefits for consultants on assignment; no draft provided on purpose]`

## Safety and privacy

**How do I know a message is really from Horizon?**
Check the sender against the addresses on our fraud alert page, and never act on a message that asks for money. When in doubt, contact us using the details on our Contact page. Our recruiters write from {domain}. [confirm: C7 recruiting email domains] (Link: `/fraud-alert`.)

**How do you use my data, and how do I ask you to delete it?**
We use your resume and details to consider you for roles. You can ask to see, correct or delete what we hold. The applicant section of our privacy policy explains how, and who to ask. (Link: `/privacy#applicants`.)

**Do you use automated tools to decide who gets a role?**
Hidden until confirmed. `[confirm: C6 whether any automated screening is used; wording must match /privacy#ai]`

closing band: heading `Still have a question?` · body `Use the contact form and pick "Looking for a job".` · button `Contact us` → `/contact?topic=job`
