# Home copy (v2)

Route: `/`. PRD: `docs/product/prd-home.md`. Target 450 to 600 visible words. Conventions: see `docs/positioning-v2.md`. Content file: `src/content/home.ts`.

meta.title: `Horizon Softech | U.S. IT Staffing and Consulting`
meta.description: `Horizon Softech places IT professionals in U.S. contract, contract-to-hire and direct-hire roles. Hire IT talent or find your next role.`

---

## 1. Hero (`hero`)

eyebrow (max 40): `IT staffing and consulting · U.S.`
When C4 is confirmed the city replaces "U.S.": `IT staffing and consulting · Troy, MI [confirm: C4 city]`

h1 (max 70): `We place IT professionals in U.S. contract and direct-hire roles`

lead (max 200): `Horizon Softech is an IT staffing and consulting firm. Employers bring us the role, we bring candidates. IT professionals bring us their skills and we look for the contract or permanent role to fit.`

employerCta: label `Request talent` href `/hire-talent/request-talent`
seekerCta: label `Find jobs` href `/jobs`

## 2. Two doors (`doors`)

### employer

heading (max 40): `Hire IT talent`
body (max 120): `Contract, contract-to-hire or direct hire, for the IT role on your requisition.`
links (3, in this order):
1. `Engagement models` → `/hire-talent/engagement-models`
2. `Skill areas` → `/hire-talent/skill-areas` [confirm: C3, at least three areas]
3. `How we work` → `/hire-talent/how-we-work`

Fallback if skill areas are not live: link 2 becomes `Request talent` → `/hire-talent/request-talent`.

### seeker

heading (max 40): `Find your next IT role`
body (max 120): `Search open U.S. roles, or leave your resume for roles still to come.`
links (3):
1. `Search jobs` → `/jobs`
2. `Submit your resume` → `/jobs/submit-resume`
3. `Job seeker FAQ` → `/jobs/faq`

## 3. Latest roles (`latestRoles`)

Rendered only when 3 or more roles are open (C1). Otherwise absent.

heading: `Latest roles`
allLabel: `See all {n} roles`
Cards are the same card as `/jobs`.

## 4. Engagement models (`models`)

heading: `Three ways to hire`
intro (max 160): `Pick the model that matches how long you need the person and what you plan to do next.`

Cards come from `engagementModels.ts` (name and `oneLine`), each linking to `/hire-talent/engagement-models#{slug}`. Link label on each card: `How {name} works`.

## 5. Skill areas (`skills`)

Hidden if fewer than 3 areas are confirmed (C3). Otherwise: confirmed areas as chips, each with three example roles.

heading: `IT skill areas we recruit for` [confirm: C3 list]
intro (max 140): `Roles we recruit for most often. Do not see yours? Tell us what you need.`
link label (per area): `Hire for this` → `/hire-talent/request-talent`

## 6. How it works (`process`)

heading: `From requisition to start date`
intro (max 140): `Four steps. You decide at the end of each one.`
steps (title max 40, one line max 100), generic version, true of any honest vendor and free of speed or volume claims:
1. `Brief` / `You tell us the role, the location and when you need someone.`
2. `Search` / `We recruit candidates whose skills and availability fit.`
3. `Shortlist` / `We put forward the candidates who match, with the reasons.`
4. `Start` / `You interview and decide. We help arrange the start.`

Detailed version (C6): see `hire-talent.md`, How we work.
link: label `How we work` href `/hire-talent/how-we-work`

## 7. Proof band (`proof`)

Hidden entirely when it has zero confirmed items. No heading and no placeholder.

heading: `Horizon in numbers` (shown only with at least one item)
items (up to 3, `{ value; label }`):
- value `{years}` label `Years in business` [confirm: C8 founding year]
- value `{n}` label `{evidenced count, for example "Contractors placed in {year}"}` [confirm: C8 count and its source]
- or one story card instead (see Hire Talent): `{clientType}: {metric.value} {metric.label}` [confirm: C16 client consent]

## 8. For job seekers (`seekers`)

heading (max 50): `For IT professionals`
points (each max 100; each hidden until confirmed; section ships with at least the heading, one sentence and the button):
1. `You never pay to be considered or placed.` [confirm: C6 no fee to candidates]
2. `A recruiter reads your resume.` [confirm: C2 who reads submissions]
3. `We tell you about the role and the type of client before we put you forward.` [confirm: C6 practice]

Fallback sentence if all three are hidden: `See the role and the pay before you apply. No account needed.`
cta: label `Submit your resume` href `/jobs/submit-resume`

## 9. Solutions teaser (`solutions`)

body (max 140): `Need a project delivered, not only people? Horizon also takes on defined IT project work.`
link: label `Solutions` href `/solutions`

## 10. Where to find us (`facts`)

Each row hidden until confirmed. Band hidden if no row is confirmed. No placeholder.

heading: `Where to find us`
rows (label / value):
- `Headquarters` / `{address}` [confirm: C4 street address]
- `Phone` / `{phone}` [confirm: C4 the number that is answered]
- `India` / `{status line}` [confirm: C4 India presence and wording: office, delivery partner or not mentioned]
- `Founded` / `{year}` [confirm: C4 founding year]

## 11. Closing CTA (`close`)

heading (max 50): `Hiring, or looking? Start here.`
employerCta: `Request talent` → `/hire-talent/request-talent`
seekerCta: `Find jobs` → `/jobs`

---

## Structured data note (for the engineer)

`Organization` JSON-LD: `name` "Horizon Softech" always. Add address, telephone and foundingDate only after C4. No `sameAs` until the LinkedIn URL is confirmed.
