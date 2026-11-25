# Services copy

Routes: `/services` (index) and six details at `/services/[slug]`. Page job: a buyer with a specific problem finds the page that names it and books a call. One action per page: Book a call → `/contact`.

Conventions: `[confirm: ...]` marks an unconfirmed fact and must be removable without breaking the sentence. Engagement steps describe the intended way of working. `[confirm: sponsor confirms the engagement steps match how Horizon delivers]` applies to every service below; durations and prices are deliberately omitted.

Slug change from the August repo: `talent-staffing-solutions` becomes `talent-staffing`.

---

## Index: `/services`

meta
- title: `Services | Horizon Softech`
- description: `Six services from one team: AI strategy, AI applications, data engineering, cloud modernization, custom software and technology staffing.`

h1: `Six services, one accountable team`

intro: `Start with the problem you have. Each service below says what we do about it, how an engagement runs and what you end up with.`

section `by-problem` heading: `Find your starting point`

items (title, summary, slug):
1. `AI Strategy & Consulting` / `Know which AI projects to fund and which to skip.` / `ai-strategy-consulting`
2. `AI Application Development` / `Get from a working demo to a system your staff rely on.` / `ai-application-development`
3. `Data Engineering & Analytics` / `Get data pipelines and metrics people trust.` / `data-engineering-analytics`
4. `Cloud & Application Modernization` / `Move the systems your business runs on, one at a time.` / `cloud-application-modernization`
5. `Custom Software Development` / `Software built around how your teams work.` / `custom-software-development`
6. `Talent & Staffing` / `Engineers on your team without a long hiring cycle.` / `talent-staffing`

section `not-sure` heading: `Not sure which one you need?`
body: `Most clients start with a conversation, not a service. Tell us the problem and we will say which part of this list fits, including when the answer is that you do not need us.`
cta: `Book a call`

---

## 1. AI Strategy & Consulting

slug: `ai-strategy-consulting`
search intent: "AI strategy consulting for enterprise", "AI readiness assessment"
summary: `Know which AI projects to fund and which to skip.`

meta
- title: `AI Strategy Consulting for Enterprises | Horizon`
- description: `A ranked list of AI projects with costs, owners and the reasons we left some out. Horizon Softech helps IT leaders decide before they build.`

h1: `AI strategy that tells you what not to build`

intro:
You have more AI ideas than budget, and every vendor says theirs is the one. We look at your data, systems and workflows and give you a short, ranked list of projects worth doing, with what each costs, who owns it and what has to be true before it starts. We also tell you which ideas to drop, and why.

section `capabilities` heading: `What we do`
1. `AI readiness review`: `We check whether your data, security rules and team can support the projects you have in mind, and report what is missing.`
2. `Use-case discovery`: `We work with the people who do the job today to find tasks AI can take over or speed up.`
3. `Business case per project`: `We estimate cost, risk and expected return for each project so finance can review it.`
4. `Governance basics`: `We set practical rules for data handling, human review and testing, sized to your industry.`

section `engagement` heading: `How an engagement runs`
1. `Listen`: `We interview the people who run the work and review the systems and data they depend on.`
2. `Rank`: `We score each idea on value, feasibility and how soon it pays off.`
3. `Hand over`: `You get a plan with owners and cost ranges, and a readout for your leadership team.`

section `outcomes` heading: `What you end up with`
- `A ranked list of AI projects, with the reasons behind the order`
- `A list of projects we advise against, and why`
- `A readiness report on your data and systems`
- `A plan with owners and cost ranges that your leadership team can approve or reject`

section `faq` heading: `Questions we get`
1. q: `Do we need clean data before we start?` a: `No. Part of the work is finding out how ready your data is. If it is not ready, the plan says what to fix first and what that costs.`
2. q: `Will you recommend that we build with you?` a: `Only where it makes sense. The plan is yours to take to any team, including your own, and it includes projects we advise against.`
3. q: `Who from our side needs to be involved?` a: `A sponsor who can decide, and the people who do the work being looked at. We keep their time requests small and specific.`
4. q: `Is this only for large companies?` a: `No. Mid-market teams often benefit most, because they have fewer people to spare on a project that does not pay off.`

cta: heading `Deciding where to start with AI?` label `Book a call`

---

## 2. AI Application Development

slug: `ai-application-development`
search intent: "custom AI application development", "build RAG assistant", "LLM application in production"
summary: `Get from a working demo to a system your staff rely on.`

meta
- title: `AI Application Development for Business | Horizon`
- description: `We build AI applications that run in production, tested on your own examples. Assistants, document processing and workflow automation from Horizon.`

h1: `AI applications that hold up after the demo`

intro:
A demo takes a weekend. A system your staff rely on needs testing, limits on what it can do, monitoring and a plan for when it is wrong. We build AI applications for one specific workflow at a time, test them against real examples from your work, and run them in your environment so your team can maintain them.

section `capabilities` heading: `What we build`
1. `Assistants that answer from your documents`: `Staff or customers ask a question and get an answer drawn from your own policies and product material, with the source shown.`
2. `Document and request processing`: `AI reads incoming documents and requests, pulls out what matters and routes the exceptions to a person.`
3. `Workflow automation with review`: `Drafting, triage and data entry handled by AI, with people approving what carries risk.`
4. `Testing and monitoring`: `A test set built from your real cases, so quality is a score you can read and track after launch.`
5. `Choice of model`: `We pick the model for each task and keep it behind one interface, so you can change it later.`

section `engagement` heading: `How an engagement runs`
1. `Scope one workflow`: `We pick one task that matters and agree how success will be measured before building.`
2. `Build in your environment`: `You see working software early, not slides, and you can try it with real cases.`
3. `Test and hand over`: `We run the test set, set limits and monitoring, document it and train your team.`

section `outcomes` heading: `What you end up with`
- `A working application running in your cloud account`
- `A test set and a baseline score for how well it performs`
- `Documentation and a runbook your team can follow`
- `Training for the people who will use it and the people who will maintain it`

section `faq` heading: `Questions we get`
1. q: `Which AI models do you use?` a: `The one that fits the task, the data rules and the budget. We keep the model behind a single interface so changing it later is a small job.`
2. q: `How do you handle wrong answers?` a: `We test for them before launch, set limits on what the system may do, show sources, and route uncertain cases to a person.`
3. q: `Can our data stay in our own environment?` a: `Yes. We build in your environment by default and design around your data rules.`
4. q: `Do you start with a pilot?` a: `We start with one workflow, built to run in production. If it does not earn its place, you have learned that cheaply.`

cta: heading `Have a workflow in mind?` label `Book a call`

---

## 3. Data Engineering & Analytics

slug: `data-engineering-analytics`
search intent: "data engineering consulting", "build a data pipeline and warehouse", "data readiness for AI"
summary: `Get data pipelines and metrics people trust.`

meta
- title: `Data Engineering and Analytics Consulting | Horizon`
- description: `Data pipelines, a modeled warehouse and one definition of each metric. Horizon Softech builds the data foundation that reporting and AI need.`

h1: `Data your reports and your AI can rely on`

intro:
Two reports give two different numbers. A pipeline broke last week and nobody noticed until a customer did. The AI project you want depends on data nobody has organized. We build the data layer under all of it: pipelines that bring your systems together, a model people can navigate, and checks that catch problems before they reach a dashboard.

section `capabilities` heading: `What we do`
1. `Pipelines from your systems`: `We move data from your ERP, CRM and operational systems on a schedule, and monitor each load.`
2. `A warehouse people can use`: `We organize the data so analysts can answer questions without asking engineering.`
3. `One definition per metric`: `We define each business metric once, so every report uses the same number.`
4. `Reports and dashboards`: `Dashboards built for the people who read them, starting with the questions leadership asks most.`
5. `Checks on the data itself`: `Tests and alerts that flag missing, late or odd data before it spreads.`

section `engagement` heading: `How an engagement runs`
1. `Map`: `We list your data sources, who owns each one, and the questions the business needs answered.`
2. `Build the first area`: `We start with the area where better data matters most and finish it, including documentation.`
3. `Extend`: `We add areas one at a time, with the same checks and documentation each time.`

section `outcomes` heading: `What you end up with`
- `Pipelines running in production, with monitoring`
- `A documented data model and a list of metric definitions`
- `Dashboards for the first business area`
- `Data quality checks that alert the right person`

section `faq` heading: `Questions we get`
1. q: `Do we need a data warehouse for AI?` a: `Not always. It depends on the project. We tell you what the project needs and avoid building more than that.`
2. q: `Which tools do you use?` a: `We work with the platform you already have where we can, and recommend a change only when it solves a problem you have.`
3. q: `Can you fix our reports without rebuilding everything?` a: `Often, yes. We start by finding why the numbers disagree and fix that first.`
4. q: `How do you handle sensitive data?` a: `We work inside your access rules and keep sensitive fields out of places they do not need to be.`

cta: heading `Reports that disagree? Data not ready?` label `Book a call`

---

## 4. Cloud & Application Modernization

slug: `cloud-application-modernization`
search intent: "application modernization services", "cloud migration consulting", "legacy system modernization"
summary: `Move the systems your business runs on, one at a time.`

meta
- title: `Cloud and Application Modernization | Horizon`
- description: `Move legacy systems to modern platforms one at a time, with a way back at each step. Horizon Softech plans, migrates and supports them.`

h1: `Modernize the system your business runs on, without a big-bang cutover`

intro:
The system that runs a critical process is old, costly to change and hard to staff. Replacing it all at once is too risky, and leaving it alone gets riskier every year. We move it in pieces, in an order based on risk and payoff, with a way back at every step, and we leave you with the tooling and documentation to keep going.

section `capabilities` heading: `What we do`
1. `Cloud migration`: `We move workloads one at a time, with a rollback plan for each move.`
2. `Rebuilding aging applications`: `We rebuild an application piece by piece on a maintainable stack, and check each piece against how the old one behaves.`
3. `Delivery pipelines`: `Automated build, test and release, so later changes ship faster and with fewer surprises.`
4. `Monitoring and runbooks`: `You can see how the system is doing and your team knows what to do when it is not.`
5. `Ongoing support`: `We can keep running what we move for as long as you want us to. [confirm: managed support is offered and what it includes]`

section `engagement` heading: `How an engagement runs`
1. `Inventory`: `We list your systems and what depends on what, then rank them by risk and payoff.`
2. `Move the first one`: `We start with a system that proves the method without putting the business at risk.`
3. `Repeat`: `We write down what we learned, so each later move is cheaper and calmer than the first.`

section `outcomes` heading: `What you end up with`
- `Systems running on a platform you can maintain and staff`
- `Automated build and release in place`
- `Monitoring and runbooks your team uses`
- `A ranked plan for the systems still to move`

section `faq` heading: `Questions we get`
1. q: `Do we have to move everything to the cloud?` a: `No. Some systems should stay where they are. The inventory tells you which and why.`
2. q: `How do you avoid downtime?` a: `We move in stages, run old and new side by side where we can, and agree the rollback before each step.`
3. q: `Can you take over support after the move?` a: `Yes, if you want that. You can also take it in house, and we will document what your team needs. [confirm: support offer]`
4. q: `Which cloud do you work with?` a: `The one you use or have chosen. We do not push a provider. [confirm: which providers Horizon works with, to list them here]`

cta: heading `Have a system you are afraid to touch?` label `Book a call`

---

## 5. Custom Software Development

slug: `custom-software-development`
search intent: "custom software development company", "build a customer portal", "custom web and mobile app development"
summary: `Software built around how your teams work.`

meta
- title: `Custom Software Development | Horizon Softech`
- description: `Customer portals, internal tools and web and mobile apps built around your workflow, with the code and documentation handed over to you.`

h1: `Software built around your workflow`

intro:
Your team runs a process on spreadsheets, email and workarounds because no product quite fits. We design and build the portal, application or mobile app around how the work is actually done, and hand you the code, documentation and tests so you are not tied to us.

section `capabilities` heading: `What we build`
1. `Web applications and portals`: `Customer portals, internal tools and partner sites with sign-in and permissions that match your rules.`
2. `Mobile apps`: `iOS and Android apps for staff or customers.`
3. `Connections to your systems`: `Clean links between the new software and the ERP, CRM or other systems it must work with.`
4. `Design with the people who use it`: `We sketch and test screens with real users before we write the code.`

section `engagement` heading: `How an engagement runs`
1. `Design`: `We map the workflow and show you clickable screens first, when changes are cheap.`
2. `Build`: `You see working releases on a test site, and your team can try each one.`
3. `Launch and hand over`: `We roll it out, train your team, and give you the source code, documentation and automated tests.`

section `outcomes` heading: `What you end up with`
- `A working application in production`
- `The source code, owned by you`
- `Documentation and automated tests`
- `Trained users and a team that can maintain it`

section `faq` heading: `Questions we get`
1. q: `Should we build or buy?` a: `If a product fits at a reasonable cost, buy it. We say so when we see it. We build when your process is the advantage.`
2. q: `Who owns the code?` a: `You do. We hand over source code, documentation and access. [confirm: sponsor approves default IP terms]`
3. q: `How do you handle changes mid-project?` a: `Working releases come early, so you spot what is wrong while changes are small, and we agree changes in writing.`
4. q: `Can you take over software someone else built?` a: `Often, yes. We start by reading the code and tell you what we find before agreeing to anything.`

cta: heading `Tell us the process that needs better software` label `Book a call`

---

## 6. Talent & Staffing

slug: `talent-staffing`
search intent: "IT staffing company Michigan", "contract software engineers", "technology staffing and direct hire"
summary: `Engineers on your team without a long hiring cycle.`

meta
- title: `IT Staffing and Technology Talent | Horizon Softech`
- description: `Contract, contract-to-hire and direct placement of technology professionals, screened by people who have done the work. Troy, Michigan.`

h1: `Engineers on your team, screened by people who have done the job`

intro:
Horizon began in technology staffing, and it is still how many clients first meet us. If you need engineers on your team without running a long hiring cycle, we find them, check them and put them in place. The same screening now covers the AI, data and cloud roles that are hardest to fill.

section `capabilities` heading: `What we offer`
1. `Contract`: `Engineers on your team for a set period, to add capacity or specific skills.`
2. `Contract-to-hire`: `Try a person on real work before you offer a permanent role.`
3. `Direct placement`: `We run the search for a permanent technology role, from profile to accepted offer.`
4. `Team augmentation`: `A small group of our engineers with a lead, when you need capacity and a point of accountability. [confirm: Horizon fields managed teams]`
5. `AI, data and cloud roles`: `Practical technical checks for these roles, beyond matching keywords on a resume.`

section `engagement` heading: `How an engagement runs`
1. `Understand the role`: `We talk to the hiring manager about the environment, the work and what good looks like.`
2. `Screen`: `Recruiters check communication, work history, credentials and references, and test technical skills by interview or test. [confirm: this is the current process; it is taken from the 2014 site]`
3. `Support`: `We check in during onboarding and afterwards, so problems surface early.`

section `outcomes` heading: `What you end up with`
- `A short list of screened candidates, with a written summary of each`
- `Interviews with people who fit the role, not a stack of resumes`
- `A person in the seat and a point of contact for both sides`
- `A route from contract to permanent when it fits`

section `faq` heading: `Questions we get`
1. q: `How do you screen candidates?` a: `Recruiters verify work history and credentials, check references and test technical skills. You see a written summary of each candidate. [confirm: process]`
2. q: `Can you fill AI and data roles?` a: `We will tell you plainly what the market looks like for the role and how long it is likely to take. [confirm: Horizon's recent record in these roles]`
3. q: `What are the engagement types?` a: `Contract, contract-to-hire and direct placement. [confirm: all three are currently offered]`
4. q: `Do you also handle projects, or only people?` a: `Both. Many clients start with a placement and later ask us to take on a project. The other five services on this site cover that.`

cta: heading `Need engineers on your team?` label `Book a call`

---

## Shared service-page structure (for the engineer)

Section order for each detail page: h1, intro, capabilities (h2), engagement (h2), outcomes (h2), faq (h2, can output FAQPage JSON-LD), cta band (h2). Related services row: link to two other services chosen in `src/content/services.ts`, not here. Page-level CTA label is always `Book a call`.
