# Careers copy

Route: `/careers`. Second audience: engineers and technology professionals. Same plain voice, no dilution of the buyer story, linked from the footer and About. One action: apply, or send a general application. Marker convention as in the other copy files.

## Source finding for hs-pm and hs-sde

No real, current job listing exists in the sources. The old site lists years-old postings (see `docs/content-source.md` section 6). The August repo lists five roles with no evidence they are open. **Launch with the empty state below and the general application.** The listing component must render the empty state when `jobs` is empty, and each job, when added, needs: `title`, `location`, `type`, `summary`, `responsibilities[]`, `requirements[]`, `slug`.

## meta

- title: `Careers at Horizon Softech | Engineering Roles`
- description: `Work on real client systems at Horizon Softech in Troy, Michigan. See open roles or send us a general application.`

## h1

`Work on systems that real businesses run on`

subhead: `Horizon is a technology consulting firm. Our engineers build for clients, so you will see your work in use. Here is what we offer and how to apply.`

## Section 1: id `what-its-like`

heading: `What the work is like`

body:
You work on client projects across AI, data, cloud and custom software. You will often work inside a client's team, and you will answer to a named person at Horizon who knows your work.

items:
1. title: `Real client work`
   body: `You build and maintain systems that people depend on, not demos.`
2. title: `AI in your day`
   body: `Engineers use AI tools in their work and help clients decide where AI belongs. [confirm: current practice]`
3. title: `Straight talk`
   body: `We tell you what a project is, who it is for and what you are expected to deliver, before you accept.`
4. title: `Career guidance`
   body: `We have helped technology professionals find their next role for about two decades [confirm: founding year]. Our own people get that guidance too.`

## Section 2: id `who`

heading: `Who we look for`

body:
Engineers and technology professionals who care about doing the job well. People who explain their work clearly, say when something will not work, and enjoy solving the problem in front of them. We hire on fundamentals first, so a role listed here is a starting point, not a checklist.

## Section 3: id `open-roles`

heading: `Open roles`

empty_state:
heading: `No roles are open right now`
body: `We hire as client work comes in, so roles open and close. Send a general application and we will read it when one fits.`
cta: `Send a general application` → `#apply`

listings: none confirmed (see source finding).

## Section 4: id `apply`

heading: `General application`

body: `Tell us what you do best. A person at Horizon reads every application [confirm: owner].`

form fields (as few as possible):
- `Name` (required)
- `Email` (required)
- `Phone` (optional)
- `Link to your LinkedIn profile or portfolio` (optional)
- `Resume` (file upload: PDF or Word, optional if a link is given) [confirm: file size limit and storage, with the privacy review]
- `What kind of work do you want to do?` (free text, required)

submit label: `Send application`

success state: heading `Thank you` body: `We have your application. If a role fits, we will contact you. We keep applications for [confirm: retention period] unless you ask us to delete them.`

error state: `Something went wrong and we could not send your application. Try again, or email [confirm: careers email address].`

consent line: `By sending this you agree to our Privacy Policy.` → `/privacy`

## Section 5: id `benefits` (reserved, hidden at launch)

heading: `What we offer`
state: hidden until benefits are confirmed. The 2014 site listed visa support, retirement plan, medical, vacation, training and a guest house; none is confirmed for today (see `docs/content-source.md` section 5). Do not publish.

## Section 6: id `close`

body: `Looking to hire engineers instead?` link_label: `Talent and staffing` → `/services/talent-staffing`
