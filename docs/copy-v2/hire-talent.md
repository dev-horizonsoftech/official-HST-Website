# Hire Talent copy (v2)

Routes: `/hire-talent`, `/hire-talent/engagement-models`, `/hire-talent/skill-areas`, `/hire-talent/how-we-work`, `/hire-talent/request-talent`. PRD: `docs/product/prd-hire-talent.md`. Conventions: `docs/positioning-v2.md`. Content files: `hireTalent.ts`, `engagementModels.ts`, `skillAreas.ts`, `process.ts`, `proof.ts`. Form field labels, help text and messages are in `system.md`.

Written for an enterprise hiring manager and the IT or procurement person beside them. A5 applies: no visa, W-2, 1099, corp-to-corp or E-Verify text anywhere.

---

# Shared content

## `engagementModels.ts` (exactly 3 entries)

Field limits: name max 30, oneLine max 120, bestFor max 160, each howItWorks line max 160. The first howItWorks line is always how the model starts.

### contract

slug: `contract`
name: `Contract`
oneLine: `A skilled professional for a defined project or period. The assignment ends, or is extended, by agreement.`
bestFor: `Project rollouts, backfills, workload peaks, and skills you need for months rather than years.`
howItWorks:
1. `You send the requisition: skills, location, work arrangement, start date and expected length.`
2. `We recruit and screen, then put forward the candidates who match.`
3. `You interview and choose. We confirm the start details with you and the candidate in writing.`
4. `The assignment runs for the agreed period. If the need changes, you tell us and we adjust.`
clientCarries:
- `Interviewing and choosing from the shortlist`
- `Directing the daily work on the assignment`
- `Access, equipment and onboarding for the role`
- `Telling us early if the length or scope changes`
horizonCarries:
- `Finding and screening candidates [confirm: C6 screening practice]`
- `Putting forward only people who match the requisition`
- `Confirming start details before day one`
- `Staying in touch with you and the consultant during the assignment [confirm: C6]`
typicalTimeline: gated, `[confirm: C9 typical contract lengths]`
terms: gated, `[confirm: C9 extension and notice terms]`

### contract-to-hire

slug: `contract-to-hire`
name: `Contract-to-hire`
oneLine: `A contract assignment with a planned option to hire the person permanently.`
bestFor: `Roles where you want to see the work before a permanent offer, or where permanent headcount is not yet approved.`
howItWorks:
1. `You send the requisition and tell us you plan to consider a permanent offer.`
2. `We recruit and screen candidates who are open to a permanent role, and put forward the ones who match.`
3. `You interview and choose. The conversion terms are agreed in writing before the assignment starts.`
4. `The person works as a contractor. At the agreed point you decide whether to make a permanent offer.`
5. `If you convert, we confirm the details with you and the consultant.`
clientCarries:
- `Telling us up front that you intend to consider conversion`
- `Interviewing, directing the daily work and making the conversion decision`
- `Agreeing the conversion terms before the start`
horizonCarries:
- `Recruiting people who want a permanent role`
- `Writing the conversion terms down before day one [confirm: C9 conversion window and any fee]`
- `Coordinating the move to permanent when you decide`
typicalTimeline: gated, `[confirm: C9 typical trial period before conversion]`
terms: gated, `[confirm: C9 conversion fee, if any, and how it is calculated]`

### direct-hire

slug: `direct-hire`
name: `Direct hire`
oneLine: `We find a permanent employee for your team. You hire the person directly.`
bestFor: `Permanent roles you plan to keep: senior engineers, team leads and hard-to-find skills.`
howItWorks:
1. `You send the requisition with the salary range, location and what a good first year looks like.`
2. `We search, screen and put forward a shortlist of candidates who match.`
3. `We help arrange your interviews and gather your feedback after each one.`
4. `You make the offer and the person joins your payroll. We stay in touch through the offer and the start.`
clientCarries:
- `A salary range and a clear role description`
- `Interviews, feedback and the offer itself`
- `Employing the person from day one`
horizonCarries:
- `The search and the screening [confirm: C6]`
- `Coordinating interviews and feedback`
- `Supporting the conversation between you and the candidate through the offer`
typicalTimeline: gated, `[confirm: C9 typical search length]`
terms: gated, `[confirm: C9 fee structure, guarantee or replacement terms]`

## `skillAreas.ts`: proposed list

**Proposed from the roles the old site listed (`docs/content-source.md` section 6). The sponsor confirms, edits or deletes each one (C3). Fewer than three confirmed hides `/hire-talent/skill-areas`, the Home skill band and the overview skill section.**

Limits: name max 40, summary max 160, each role max 50. AI and machine learning is deliberately left off: there is no placement evidence for it.

| Slug | Name | Summary | Example roles | Evidence on the old site |
|---|---|---|---|---|
| `software-development` | `Software development` | `Developers who build and maintain business applications, from back-end services to web front ends.` | `Java/J2EE developer` · `.NET developer` · `Full-stack developer` · `Application developer` · `Database developer` | Java/J2EE, .NET and database developer postings |
| `data-analytics` | `Data, BI and analytics` | `People who move, model and report on business data so teams can make decisions from it.` | `Oracle BI (OBIEE) developer` · `SSRS report developer` · `BI developer` · `Data analyst` · `Data engineer` · `ETL developer` | OBIEE and SSRS postings |
| `erp-enterprise-platforms` | `ERP and enterprise platforms` | `Analysts and developers for the large business platforms that run finance, supply chain and operations.` | `SAP MM analyst` · `SAP WM analyst` · `SAP PM analyst` · `Pega PRPC developer` · `ERP business analyst` | SAP MM/WM/PM and Pega PRPC postings |
| `engineering-tools` | `Engineering and test tooling` | `Software people for engineering and manufacturing teams: test systems, automation and tooling.` | `Test equipment software developer` · `Automation engineer` · `Tooling software engineer` · `Manufacturing systems analyst` | Automotive test equipment tooling postings |
| `cloud-infrastructure` | `Cloud and infrastructure` | `Engineers who build, run and support the systems and networks that applications sit on.` | `Cloud engineer` · `DevOps engineer` · `Systems administrator` · `Network engineer` · `Infrastructure support analyst` | Infrastructure support page (generic, weak evidence) |
| `qa-testing` | `Quality assurance and testing` | `Testers and quality engineers who check that software works before it reaches users.` | `QA engineer` · `Test automation engineer` · `Performance test engineer` · `UAT analyst` | None on the old site |
| `project-business-analysis` | `Project management and business analysis` | `People who run IT projects and turn business needs into requirements the team can build.` | `IT project manager` · `Business analyst` · `Scrum master` · `Systems analyst` | None on the old site |

Each row carries: `[confirm: C3 sponsor accepts, edits or deletes this skill area and its example roles]`. The four with old-site evidence are the best candidates; the last three are guesses from typical IT staffing and should be accepted only if Horizon has filled such roles.

## `process.ts`: generic steps (ship now) and detailed steps (after C6)

Limits: title max 40, body max 220, clientGets max 120. Four to six steps. The generic version below makes no claim about speed, volume or checks. The detailed version is `[confirm: C6 recruiting process as practised today]` as a whole.

**Detailed steps (used on How we work; the Home and overview summary uses titles plus the first sentence):**

1. title `Brief` · body `You send the requisition: skills, location, work arrangement, start date and, if you know it, the rate or salary range. We read it and ask for what is missing before we search.` · clientGets `A written summary of the role to confirm before the search starts. [confirm: C6]`
2. title `Search` · body `We recruit for the role: people we already know, people who have sent us resumes and new outreach. We look for the skills you named and for people who can start when you need them.` · clientGets `Updates if the search is harder than the brief suggested. [confirm: C6]`
3. title `Screen` · body `A recruiter speaks with each candidate about the work they have done, their availability, location and expectations. We check the resume against the requisition and talk through anything that does not match.` · clientGets `Only candidates who fit the requisition, not a pile of resumes. [confirm: C6]`
4. title `Shortlist and interview` · body `We put forward the candidates who match, with a short note on why each one fits. We arrange your interviews and gather feedback after each one, so the next round is better aimed.` · clientGets `A shortlist with a note on each candidate, and interview scheduling handled. [confirm: C6]`
5. title `Offer and start` · body `You choose and, where relevant, make the offer. We confirm start details in writing with you and the candidate and check that nothing is left open on either side before day one.` · clientGets `Confirmed start details for both sides. [confirm: C6]`
6. title `Stay in touch` · body `After the start we check in. For a contract or contract-to-hire assignment we stay available to both you and the consultant. If something is not working, we want to hear it early.` · clientGets `A named contact to call. [confirm: C2, C15 named recruiter]`

**Generic four-step summary** (overview and Home; no gating needed):
1. `Brief` / `You tell us the role, the location and when you need someone.`
2. `Search` / `We recruit candidates whose skills and availability fit.`
3. `Shortlist` / `We put forward the candidates who match, with the reasons.`
4. `Start` / `You interview and decide. We help arrange the start.`

## `proof.ts` slots (all gated, copy written when material arrives)

- `yearsInBusiness`: label `Years in business` [confirm: C8 founding year]
- `clientTypes`: heading `Who we work with` [confirm: C8 client types cleared for description]. Item pattern: `{industry} companies in {region}`
- `stories[]`: card pattern `{clientType}. {situation}. {approach}. Result: {metric.value} {metric.label}.` [confirm: C16 client consent and a measured result]
- `metrics[]`: pattern `{value}` / `{label}` [confirm: C8 figure with its source]

---

# Page 1: `/hire-talent` (overview)

Target 450 to 650 visible words.

meta.title: `Hire IT Talent: Contract and Direct Hire | Horizon`
meta.description: `Hire IT contractors and permanent staff in the U.S. See how contract, contract-to-hire and direct hire work, then send us your requisition.`

## 1. Page header

eyebrow: `Hire talent`
h1 (max 70): `Fill your open IT requisitions with people who can do the work`
lead (max 220): `Send us the role. We recruit, screen and put forward candidates for contract, contract-to-hire and direct-hire positions on U.S. IT teams. You interview, and you decide.`
primary: `Request talent` → `/hire-talent/request-talent`
secondary: `See engagement models` → `/hire-talent/engagement-models`

## 2. Proof strip

Hidden entirely with zero confirmed items. No heading.
items (value / label max 40): `{years}` / `Years in business` [confirm: C8]; `{city}, {state}` / `Headquarters` [confirm: C4]; `{n}` / `Skill areas` [confirm: C3 count of confirmed areas]

## 3. Three ways to hire

heading: `Three ways to hire`
intro: `Each model is explained in full, including who carries what, on the engagement models page.`
Cards from `engagementModels.ts`: name, oneLine, `bestFor` as "Best for", link `How {name} works` → `/hire-talent/engagement-models#{slug}`.

## 4. Skill areas

Hidden if fewer than 3 areas are confirmed (C3).
heading: `IT skill areas we recruit for` [confirm: C3 list]
intro: `Not every role fits a category. If yours is not here, tell us what you need.`
Per area: name, summary, three example roles. link: `All skill areas` → `/hire-talent/skill-areas`

## 5. How it works (summary)

heading: `How we fill a role`
intro (max 140): `Four steps from requisition to start date.`
Steps: generic four-step summary above (detailed once C6 is confirmed).
link: `How we work` → `/hire-talent/how-we-work`

## 6. What we do not do

heading: `What we do not do`
intro: `Knowing where our work ends makes it easier to tell whether we are the right vendor.`
bullets (each max 100):
1. `We do not run managed-service or vendor-management programs for clients.`
2. `We do not do executive search.`
3. `We do not offer fixed-scope project staffing under a statement of work.`
4. `We do not put a candidate forward without the candidate's agreement.` [confirm: C6 practice]

Bullets 1 to 3 follow accepted assumption A3 (three models only). Bullet 4 is a practice and ships only when confirmed.

## 7. Who we work with

Hidden until C8. heading: `Who we work with` [confirm: C8]. Up to six descriptors from `proof.clientTypes`.

## 8. Story

Hidden until C16. One anonymised story card from `proof.stories`.

## 9. Industries

Hidden until C11 (L2). No copy written.

## 10. FAQ (`hireTalent.faq`)

heading: `Questions from hiring managers`
At least three answers remain visible with every gated sentence hidden.

1. q: `How quickly can you send candidates?` · a: `It depends on the skill, the location, the rate and how many people are looking for the same profile. After we read your requisition we tell you what we see in the market, before you commit to anything. [confirm: C9 typical time to first shortlist]`
2. q: `How do you screen candidates?` · a: `A recruiter talks with each candidate about the work they have done, checks the resume against your requisition and confirms availability and location. The steps are on the How we work page. [confirm: C6 screening practice]`
3. q: `Can I convert a contractor to a permanent employee?` · a: `Yes. That is what contract-to-hire is for. The conversion terms are agreed in writing before the assignment starts, so nobody negotiates them after you have decided you want the person. [confirm: C9 window and any fee]`
4. q: `What if the person does not work out?` · a: `Tell your Horizon contact as soon as you see a problem. We talk it through with you and decide next steps together. [confirm: C9 replacement or guarantee terms, only if Horizon offers one]`
5. q: `Do you work with our vendor management system?` · a: `Many companies buy contract labor through a vendor management system or an approved supplier list. If yours does, say so on the request form and we will tell you whether we can supply through it before you spend time on candidates. [confirm: C9 whether Horizon supplies through client VMS or MSP programs]`

## 11. Closing band

heading (max 50): `Have a role to fill?`
body (max 120): `Tell us the role, the location and the start date. A recruiter will take it from there.`
button: `Request talent` → `/hire-talent/request-talent`
contact lines: phone `{phone}` [confirm: C4] · email `{email}` [confirm: C4]. Hidden until confirmed; the button always shows.

---

# Page 2: `/hire-talent/engagement-models`

meta.title: `Contract, Contract-to-Hire and Direct Hire | Horizon`
meta.description: `How each hiring model works, who carries what, when to use it and how it starts. Compare contract, contract-to-hire and direct hire.`

## 1. Header

h1 (max 60): `Three ways to hire an IT professional`
lead (max 200): `Contract, contract-to-hire and direct hire solve different problems. Here is what each one is, who does what, and how to choose.`

## 2. Comparison table

Real `<table>` with header cells; stacks to cards below 640 px. Cells max 80 characters. Gated rows are absent, not blank.

heading: `Compare the three models`
caption (screen-reader): `Comparison of contract, contract-to-hire and direct hire`
columns: `Contract` · `Contract-to-hire` · `Direct hire`

| Row label | Contract | Contract-to-hire | Direct hire |
|---|---|---|---|
| `Best for` | `Projects, backfills and peaks` | `Roles you want to try before you hire` | `Permanent roles you plan to keep` |
| `How it starts` | `Requisition, shortlist, interview, start` | `Requisition, shortlist, interview, start` | `Requisition, shortlist, interviews, offer` |
| `Path to a permanent role` | `Possible, on terms agreed in writing [confirm: C9]` | `Built in: you decide when to offer` | `Already permanent: the hire is the goal` |
| `You decide` | `Who to hire and for how long` | `Who to hire and whether to convert` | `Who to hire and on what offer` |
| `Who employs the person` | gated, `[confirm: C10 and counsel: employment structure for each model, A5]` | gated | gated |
| `Who runs payroll` | gated, `[confirm: C10]` | gated | gated |
| `Typical length` | gated, `[confirm: C9]` | gated | gated |

Row labels `Who employs the person`, `Who runs payroll` and `Typical length` are hidden until their cells are confirmed. No cell may say "Horizon or its partner".

## 3. One section per model (`id` = slug)

For each model, render from `engagementModels.ts`:
- h2: `{name}` (anchors `#contract`, `#contract-to-hire`, `#direct-hire`)
- one line: `oneLine`
- label `Best for`: `bestFor`
- list heading `How it works`: `howItWorks`
- two-column list headings `What you carry` / `What Horizon carries`
- label `Typical length`: `typicalTimeline` (gated C9)
- label `Terms`: `terms` (gated C9)
- link: `Request {name}` → `/hire-talent/request-talent?type={slug}`

## 4. Choosing a model

heading: `Which one fits?`
scenarios (each max 160):
1. `You need someone in two weeks for a six-month rollout, and the budget ends with the project.` → `Contract`
2. `You are not sure the role will become permanent, and you want to see the person work first.` → `Contract-to-hire`
3. `You have approved headcount and a salary range, and you want the person to stay.` → `Direct hire`

Each scenario is followed by the model name as a link to its section.

## 5. FAQ

heading: `Questions about the models`
1. q: `Can a contract assignment be extended?` · a: `Usually, when both sides agree and the work continues. Tell us early if you expect to extend so we can check the consultant's availability. [confirm: C9 extension terms]`
2. q: `What changes if I convert a contractor?` · a: `The person moves from the assignment to your team as a permanent employee. The terms for that step are written down before the assignment starts. [confirm: C9 conversion terms and any fee]`
3. q: `How much notice do I give to end an assignment?` · a: `Notice terms are agreed in writing before the assignment starts. [confirm: C9 notice terms]`
4. q: `Can I use more than one model at once?` · a: `Yes. Many teams use contract for project work and direct hire for roles they plan to keep. One request form covers both; choose the model for each role.`

## 6. Closing band

Same as the overview closing band.

---

# Page 3: `/hire-talent/skill-areas`

Exists only with 3 or more confirmed areas. With fewer it returns 404 and is absent from nav, footer and sitemap.

meta.title: `IT Skill Areas We Recruit For | Horizon Softech`
meta.description: `The IT skill areas Horizon recruits for and the roles in each. Find your area, then send us your requisition.`

## 1. Header

h1 (max 60): `IT skill areas we recruit for` [confirm: C3 list]
lead (max 200): `These are the role families we recruit for. Each one lists typical roles, and you can ask for a role that is not on the list.`

## 2. One block per confirmed area (`id` = slug)

- h2: `{name}`
- body: `{summary}`
- list heading: `Typical roles`; items: `exampleRoles`
- link (only when the area has at least one open job): `See open {name} roles` → `/jobs?skill={slug}`

## 3. Role not listed

heading: `Do not see your role?`
body (max 140): `Tell us what you need. If we can recruit for it, we will say so. If we cannot, we will say that too.`
link: `Request talent` → `/hire-talent/request-talent`

## 4. Closing band

Same as the overview closing band.

---

# Page 4: `/hire-talent/how-we-work`

meta.title: `How We Fill IT Roles: Our Process | Horizon Softech`
meta.description: `The steps Horizon follows from your requisition to a start date: brief, search, screen, shortlist, offer and follow-up.`

## 1. Header

h1 (max 60): `How we fill an IT role, step by step`
lead (max 200): `Six steps, each with something you can check. If any step is unclear, ask us before you send a requisition.`

## 2. Steps

heading: `The process`
Render the six detailed steps from `process.ts` above. Each shows title, body, and a line headed `What you get` with `clientGets`. The whole block is `[confirm: C6]`.
Fallback: the generic four-step summary with the same headings and no `What you get` lines.

## 3. How we screen

heading: `How we screen candidates`
intro (max 120): `Checks differ by role and by client. These are the ones we use.` [confirm: C6 which checks are practised today]
checks (each max 120, each gated on C6, up to six):
1. `A conversation with a recruiter about the work the candidate has actually done.` [confirm: C6]
2. `A check of the resume against your requisition, with questions on anything that does not match.` [confirm: C6]
3. `A technical conversation or assessment, where the role calls for one.` [confirm: C6 technical screening practice]
4. `Reference checks.` [confirm: C6]
5. `Confirmation of availability, location and work arrangement.` [confirm: C6]
6. `Background checks when the client requires them.` [confirm: C6 background-check practice; the old site claimed degree verification and background checks, none ships unless confirmed current]

Section hidden entirely if none is confirmed.

## 4. What you can expect from us

heading: `What you can expect from us`
commitments (3 to 4, each gated):
1. title `A named recruiter` · body `One person owns your requisition and answers your calls.` [confirm: C2, C15]
2. title `A reply to every request` · body `Every request gets a reply. We tell you plainly if we cannot fill the role.` [confirm: C2 reply time]
3. title `Candidates who agree` · body `We put candidates forward only with their agreement.` [confirm: C6]
4. title `Plain feedback` · body `If the search is harder than the brief suggested, you hear it from us early.` [confirm: C6]

## 5. Compliance basics

heading: `Compliance basics`
body (max 160): `Horizon provides equal employment opportunity to every applicant and employee. [counsel]`
link: `Read our EEO statement` → `/eeo`
The E-Verify line is absent (A6, C12). No copy is drafted for it on purpose.

## 6. FAQ

heading: `Questions about our process`
1. q: `What do you need from me to start?` · a: `The role title, the skills that matter most, the location and work arrangement, the start date and, if you know them, the length and rate or salary range. The request form asks for exactly this and nothing more.`
2. q: `Will I interview every candidate you speak to?` · a: `No. You interview the ones we put forward. We speak to more people than we put forward, because many conversations show that the role is not the right fit for the person, or the person for the role.` [confirm: C6 practice]
3. q: `Can I give feedback after an interview?` · a: `Please do. Feedback after each interview helps us aim the next one, and it is the fastest way to improve the shortlist.`
4. q: `What if you cannot fill the role?` · a: `We say so, and we say why, so you can change the brief or look elsewhere without losing weeks. [confirm: C6 practice]`
5. q: `Do you handle onboarding?` · a: `We confirm start details with you and the candidate. Access, equipment and onboarding for the role stay with your team, because you know your systems and rules. [confirm: C6 scope of onboarding help]`

## 7. Closing band

Same as the overview closing band.

---

# Page 5: `/hire-talent/request-talent`

Not noindexed. One screen; the form is the page. Field labels, help text, errors and status messages are in `system.md` under "Request talent form".

meta.title: `Request IT Talent | Horizon Softech`
meta.description: `Send Horizon your open IT requisition: role, location, engagement type and start date. One short form for hiring managers.`

## 1. Header

h1 (max 50): `Request IT talent`
lead (max 160): `Tell us the role, where it sits and when you need someone. A recruiter reads every request and replies. [confirm: C2 reply and reply time]`

## 2. Form

Fields and states: see `system.md`.
Consent sentence under the button: `By sending this form you agree that we may contact you about your request. See our privacy policy.` with `privacy policy` → `/privacy#employers`.

## 3. What happens next (side panel)

heading: `What happens next`
steps (each max 100):
1. `A recruiter reads your request. [confirm: C2 who reads it]`
2. `We contact you to confirm the details we need, if any.`
3. `We tell you plainly whether we can fill the role, and how.`

## 4. Direct contact

phone `{phone}` [confirm: C4] · email `{email}` [confirm: C4]. Hidden until confirmed.

## 5. For job seekers

line (max 80): `Looking for a job? Find jobs` with `Find jobs` → `/jobs`.
