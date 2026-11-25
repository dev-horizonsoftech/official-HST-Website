# About copy

Route: `/about`. Page job: answer "who am I trusting with a system my business runs on?" One action: Book a call → `/contact`. Marker convention as in the other copy files.

## meta

- title: `About Horizon Softech | Technology Consulting`
- description: `Horizon Softech is a technology consulting firm in Troy, Michigan, with roots in staffing and software delivery. How we work and what we will not do.`

## h1

`A technology firm that has worked inside client teams for about two decades [confirm: founding year]`

Note for engineer: if the marker is removed the h1 reads "A technology firm that has worked inside client teams for about two decades". Do not render the marker text.

subhead: `Horizon Softech is headquartered in Troy, Michigan, with a delivery presence in India [confirm: India presence]. We advise on AI, build it, and staff the teams that run it.`

## Section 1: id `story`

heading: `Where we started`

body:
Horizon began as a technology staffing and services firm. For about two decades [confirm: founding year] we have placed engineers with client teams and delivered software for them: portals, applications, reporting and support.

That history shaped how we work. When you spend years inside other people's systems, you learn that most problems are not about technology. They are about who owns what, what the data really looks like, and what happens after launch.

Today we use that experience on AI. Many of our clients are being asked what they are doing about it, and they need someone who will tell the difference between what is real and what is a slide. We advise, we build, and we staff, and we stay for the part after launch.

## Section 2: id `what-we-do`

heading: `What we do now`

body: `Six services under one team: AI strategy, AI applications, data engineering, cloud and application modernization, custom software, and technology staffing. You can hire us for one of them.`

cta: `See our services` → `/services`

## Section 3: id `principles`

heading: `How we work`

intro: `Four commitments, written the way we expect to be held to them.`

items:
1. title: `We say what not to build`
   body: `Every plan we write names the projects we advise against, and why. We would rather lose a project than sell one that will not pay off.`
2. title: `We measure before we ship`
   body: `We test systems against real examples from your work, and give you the score.`
3. title: `You own what we build`
   body: `You get the code, the documentation and the access. You can run it without us.`
4. title: `You know who does the work`
   body: `You meet the people on your project before it starts, and you know who to call.`

note: `[confirm: the sponsor accepts these four as commitments the firm will keep]`

## Section 4: id `trust`

heading: `Trust, in practice`

body:
Our old website said "We Build on Trust." We think trust should be something you can check. So we put it in how we work: we tell you what we do not recommend, we show you test results, and you keep the code. If we get any of that wrong, tell us.

## Section 5: id `offices`

heading: `Where we are`

items:
1. title: `Headquarters, Troy, Michigan`
   body: `637 Big Beaver Rd, Suite 101, Troy, MI 48083 [confirm: address]. Client work, consulting and delivery leadership.`
2. title: `India`
   body: `[confirm: India office status] An engineering team that works alongside our US consultants. Address on the contact page when confirmed.`

note for engineer: render the India block only if `company.ts` has a confirmed India office. Otherwise omit the block; the page still reads correctly.

## Section 6: id `people` (reserved, hidden at launch)

heading: `The people you will work with`
state: hidden until leadership names, roles and bios are confirmed and each person has agreed to be shown.

## Section 7: id `close`

heading: `Talk to us about what you are trying to fix`
cta_primary: `Book a call` → `/contact`
secondary link: `Careers at Horizon` → `/careers`
