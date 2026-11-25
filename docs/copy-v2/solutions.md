# Solutions copy (v2)

Route: `/solutions`. PRD: `docs/product/prd-solutions.md`. Conventions: `docs/positioning-v2.md`. Content file: `src/content/solutions.ts`. Seeded from `docs/copy/services.md` (v1), shortened and re-voiced; v1 sentences about AI strategy as the headline are dropped.

One secondary page, 500 to 700 words, four sections. Every offering block is `[confirm: C17 the sponsor names which of these Horizon has delivered as a project, not as staff, in the last 24 months]`. A block that is not confirmed disappears. With zero confirmed, the page is cut and redirects to `/hire-talent`. The word "solutions" appears only as the page name. No platform names, no partnerships, no metrics, no "AI-first" or "AI-powered".

meta.title: `IT Project Work and Consulting | Horizon Softech`
meta.description: `Horizon Softech also takes on defined IT projects alongside staffing. Tell us the problem and we will say whether a project or a placement fits.`

---

## 1. Header

h1 (max 60): `Need a project delivered, not only people?`
lead (max 220): `Alongside staffing, Horizon takes on defined IT project work, delivered by the same kind of people we place. Start with the problem. We will tell you if a project or a placement fits better.` [confirm: C17]
Jump links: only to visible blocks, labelled with each block's name.

## 2. Offering blocks (`id` anchors `ai`, `data`, `cloud`, `software`)

Order of fields in each block: h2 name, `The situation`, `What we do`, `What you get`. Limits: name max 50, problem max 160, whatWeDo 3 to 5 items each max 120, youGet max 160.

### `ai`

Gate: `[confirm: C17 this offering was sold as a project in the last 24 months]`

name: `AI consulting and engineering`
problem: `You have more AI ideas than budget, or a demo that worked and that nobody trusts in production yet.`
whatWeDo:
- `Review your data, systems and team to see which AI projects are realistic`
- `Rank the ideas by value and effort, and say which to drop`
- `Build one workflow at a time, tested on your own examples`
- `Set limits, monitoring and human review where the risk calls for it`
youGet: `A ranked project list with reasons, or a working application in your environment with a test set, documentation and a runbook.`

### `data`

Gate: `[confirm: C17 this offering was sold as a project in the last 24 months]`

name: `Data engineering and analytics`
problem: `Two reports show two different numbers, a data feed broke and nobody noticed, or the data a project needs is not organized.`
whatWeDo:
- `Build pipelines from your business systems, with monitoring on every load`
- `Organize the data so analysts can answer questions without engineering help`
- `Define each business metric once, so every report uses the same number`
- `Add checks that flag missing, late or odd data before it spreads`
youGet: `Pipelines running in production, a documented data model and metric definitions, and dashboards for the first business area.`

### `cloud`

Gate: `[confirm: C17 this offering was sold as a project in the last 24 months]`

name: `Cloud and application modernization`
problem: `The system that runs a critical process is costly to change, hard to staff and riskier every year.`
whatWeDo:
- `Inventory your systems and rank them by risk and payoff`
- `Move workloads one at a time, with a way back at every step`
- `Rebuild aging applications piece by piece on a stack you can maintain`
- `Put automated build, release and monitoring in place`
youGet: `Systems on a platform you can maintain and staff, runbooks your team uses, and a ranked plan for what is left to move.`

### `software`

Gate: `[confirm: C17 this offering was sold as a project in the last 24 months]`

name: `Custom software development`
problem: `Off-the-shelf tools do not fit how your teams work, and the workarounds are costing time.`
whatWeDo:
- `Agree the workflow and how success will be measured before building`
- `Show working software early, so you can try it with real cases`
- `Test it against real examples from your work`
- `Document it and hand over the code`
youGet: `Software built around your workflow, with the code, the documentation and a handover session for your team.`

## 3. How projects run

heading: `How a project runs` [confirm: C17]
steps (title, body max 160):
1. `Scope` / `We agree one problem, what done looks like and how it will be measured.`
2. `Build` / `You see working software early and often, in your environment.`
3. `Test` / `We check the result against real examples and agree what happens when it is wrong.`
4. `Hand over` / `We document it, train your team and leave you able to run it.`

## 4. Staff or project?

heading: `Staff or project?`
body (max 300): `If you know the skills you need and want to direct the work, you want people: see how we hire for IT roles. If you know the result you need and want someone to carry the work, you want a project. If you are not sure, tell us the problem and we will say which one fits.`
link: `Hire IT talent` → `/hire-talent`

## 5. Closing band

heading (max 50): `Have a project in mind?`
body (max 120): `Tell us the problem. We will say whether we can help, including when the answer is no.`
action: `Talk to us about a project` → `/contact?topic=project`
