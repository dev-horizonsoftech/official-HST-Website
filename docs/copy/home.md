# Home copy

Route: `/`. Page job: a CIO or VP Engineering understands in ten seconds what Horizon does and books a call. One action: Book a call (links to `/contact` until a booking tool exists).

Conventions for all copy files: `[confirm: ...]` marks an unconfirmed fact; the sentence must still read correctly with the marker deleted. Fields are labelled so they map to typed objects: `meta`, `h1`, `sections[]` (`id`, `heading`, `body`, `items[]`, `cta`).

## meta

- title: `Horizon Softech | AI Consulting and Engineering`
- description: `Horizon Softech finds the AI work worth doing, builds it to run in production, and staffs the team to keep it running. Troy, Michigan.`

## h1

`Find where AI pays off. Then build it properly.`

subhead: `Horizon Softech is a technology consulting firm in Troy, Michigan. We help IT leaders choose the right AI work, build it to run in production, and put the engineers in place to keep it running.`

cta_primary: `Book a call` → `/contact`
cta_secondary: `See what we do` → `/services`

## Section 1: id `problem`

heading: `Most AI projects do not fail on the model`

body:
They stall on things you could have checked before the first sprint. The use case was picked because it demoed well. The data is in a system nobody can reach. The one engineer who understood it moved on. Nobody owns it after launch.

We work on those problems first, because they decide whether the project pays off.

## Section 2: id `what-we-do`

heading: `Three jobs, one team`

intro: `You can hire us for one of these or all three.`

items:
1. title: `Decide`
   body: `We look at your data, systems and workflows and give you a ranked list of AI projects, with costs, owners and the reasons we left some out.`
   link_label: `AI strategy and consulting` → `/services/ai-strategy-consulting`
2. title: `Build`
   body: `We build the ones worth doing, tested against your own examples, running in your environment, with your team able to maintain them.`
   link_label: `AI application development` → `/services/ai-application-development`
3. title: `Staff`
   body: `We place the engineers who build and run it, or we send a team of ours. The people who screen them have done the job.`
   link_label: `Talent and staffing` → `/services/talent-staffing`

## Section 3: id `services`

heading: `Six services, one accountable team`

body: `AI work sits on data, cloud and software. We cover those too, so you do not have to coordinate four vendors.`

items (card per service, content from `services.md`):
- `AI Strategy & Consulting`: `Know which AI projects to fund and which to skip.`
- `AI Application Development`: `Get from a working demo to a system your staff rely on.`
- `Data Engineering & Analytics`: `Get data pipelines and metrics people trust.`
- `Cloud & Application Modernization`: `Move the systems your business runs on, one at a time.`
- `Custom Software Development`: `Software built around how your teams work.`
- `Talent & Staffing`: `Engineers on your team without a long hiring cycle.`

cta: `All services` → `/services`

## Section 4: id `way-of-working`

heading: `How we work, in four commitments`

items:
1. `We say what not to build.` `Every plan we write includes the projects we advise against, and why.`
2. `We measure before we ship.` `AI systems get tested against real examples from your work, with a score you can read.`
3. `You own what we build.` `Code, documentation and access are handed over. You can run it without us.`
4. `You know who does the work.` `You meet the people on your project before it starts.`

note for hs-pm: these four are Horizon's stated practice. `[confirm: the sponsor accepts each as a commitment the firm will keep]`

## Section 5: id `history`

heading: `Two decades inside enterprise IT`

body:
Horizon began as a technology staffing and services firm and has spent about two decades [confirm: founding year] placing engineers and delivering software inside client teams. That is why we plan AI work around the people and systems that have to run it. Our delivery teams work from Michigan and India [confirm: India presence].

link_label: `About Horizon` → `/about`

## Section 6: id `proof` (reserved, not shown at launch)

heading: `Work we can show`
state: hidden until one client is named with permission. When live: one client name, one sentence of what was done, one measured result, one link to the case study. No carousel.

## Section 7: id `close`

heading: `Tell us what you are trying to fix`

body: `Book a call. Someone who does this work reads every request and replies within one business day [confirm: owner and reply time].`

cta_primary: `Book a call` → `/contact`

## SEO notes (for engineer)

- h1 appears once. Sections use h2; service cards use h3.
- Organization JSON-LD fields come from `company.ts`, not from this file.
