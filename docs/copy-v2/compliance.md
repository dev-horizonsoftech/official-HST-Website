# Compliance and legal copy (v2)

Routes: `/eeo`, `/accessibility`, `/privacy`, `/terms`. The fraud page is in `fraud-alert.md`. PRD: `docs/product/prd-compliance.md`. Conventions: `docs/positioning-v2.md`. Content files: `compliance.ts` (shared snippets), `legal.ts` (privacy, terms), `eeo.ts`, `accessibility.ts`. Reuses the structure of `docs/copy/legal.md` (v1), rewritten for a staffing vendor that collects resumes.

**DRAFTS. NEEDS COUNSEL REVIEW BEFORE PUBLISHING (C5).** Written in plain language by marketing, not by a lawyer. This copy does not state that Horizon is a federal contractor, an E-Verify participant or a visa sponsor, and it must not be edited to say so without sponsor confirmation. If counsel has not approved by Gate 3, the minimal sponsor-accepted fallback is recorded in `docs/backlog.md` (HS-049). Dates render from a constant; the "Last updated" line is hidden until the publication date is confirmed.

Outbound links on these pages go only to `.gov` hosts.

---

# Shared snippets (`compliance.ts`)

## `eeo.footerLine` (max 200, on every page, above the legal bar)

`Horizon Softech provides equal employment opportunity to all applicants and employees. See our EEO and accommodation page.` [counsel: C5]

Link text `EEO and accommodation page` → `/eeo`.

## `eeo.jobFooter` (max 400, every job page and the apply pages)

`Horizon Softech provides equal employment opportunity to all applicants and employees, without regard to race, color, religion, sex, sexual orientation, gender identity, national origin, age, disability, genetic information, veteran status or any other characteristic protected by law.` [counsel: C5 list of protected characteristics, including state and local ones]

## `payNote` (job detail, under the pay range)

`The range is our good-faith estimate for this role. What you are offered depends on your skills, experience and the client's requirements.` [counsel: C5 pay-transparency wording]

## `everify`

Absent. No copy is drafted on purpose, so none can ship by accident (A6, C12).

## `consultantBenefits`

Absent until C13. No items drafted.

---

# `/eeo`

meta.title: `Equal Employment Opportunity | Horizon Softech`
meta.description: `Horizon Softech's equal employment opportunity statement, and how to ask for a reasonable accommodation when you apply or interview.`

## 1. Header

h1 (max 60): `Equal employment opportunity`
last updated: `Last updated {date}` [confirm: publication date]

## 2. Our commitment (`eeo.statement`)

`Horizon Softech provides equal employment opportunity to all applicants and employees. We do not discriminate on the basis of race, color, religion, sex, sexual orientation, gender identity, national origin, age, disability, genetic information, veteran status or any other characteristic protected by federal, state or local law.` [counsel: C5]

`This applies to every part of hiring and employment with us, including recruiting, screening, submitting candidates to clients, pay, assignments and ending an assignment. It applies to applicants and to consultants on assignment.` [counsel: C5]

`We also ask the employers we work with to consider candidates on the same basis. If you think you were treated unfairly by us in a hiring process, tell us at the contact below.` [confirm: C5 whether Horizon wants to make this statement; counsel]

## 3. Requesting an accommodation

heading: `Requesting a reasonable accommodation`
body: `If you have a disability and need an accommodation to apply, to interview or to do a job, tell us. You do not need to say more than what you need. Ask at any point, before or after you apply. We will talk with you about what would help and what is possible.` [counsel: C5]
contact: `Email {accommodation email} or call {accommodation phone}.` [confirm: C5 accommodation contact]
Fallback: `Use the contact form and choose "Something else".` → `/contact?topic=other`

## 4. Required notices

heading: `Required notices`
body: `The U.S. Equal Employment Opportunity Commission publishes a poster that explains your rights as an applicant and employee.`
link: `Read the federal "Know Your Rights" poster` → `https://www.eeoc.gov/poster`

## 5. E-Verify

Absent until C12. No copy drafted.

---

# `/accessibility`

Max 450 words.

meta.title: `Accessibility Statement | Horizon Softech`
meta.description: `Our commitment to an accessible website, how we test it, known limits and how to report a barrier or ask for another format.`

h1 (max 60): `Accessibility statement`
last reviewed: `Last reviewed {date}` [confirm: date of the last review]

## Our commitment

`We want everyone to be able to use this website, including people who use screen readers, keyboards or voice control, and people with low vision or color blindness. We build to the Web Content Accessibility Guidelines (WCAG) 2.2, level AA.`

## What we test

`We test pages with automated accessibility checks, by using the keyboard alone, on a 375 pixel wide screen, and with reduced motion switched on. Every image has a text description. Forms say what went wrong and where.`

## Known limits

`As of {date}, we know of no accessibility problems on this site.` [confirm: result of the latest review; if issues are found, list them here instead]

## Tell us about a barrier

`If something on this site is hard to use, or you want information in another format, tell us. Say what page you were on and what happened. We will reply and try to fix it or give you the information another way.`
contact: `Email {accessibility email} or call {phone}.` [confirm: C2 accessibility contact]
Fallback: `Use the contact form and choose "Something else".` → `/contact?topic=other`

---

# `/privacy`

meta.title: `Privacy Policy | Horizon Softech`
meta.description: `What personal information Horizon Softech collects through this website, why, how long we keep it, and how to ask us to change or delete it.`

h1 (max 60): `Privacy policy`
last updated: `Last updated {date}` [confirm: publication date]

Anchors are stable; forms link to `#employers`, `#applicants`.

## `#scope` Who we are and what this covers

`This website is run by {legal name} ("Horizon Softech", "we"). [confirm: C4 exact legal name] We are an IT staffing and consulting firm. This policy covers personal information we collect through this website and through the forms on it: from visitors, from employers and other business contacts, and from people who apply for jobs or send us a resume. For how we handle information in other ways, such as phone calls, email and our contracts with clients, ask us at the contact below.`

## `#visitors` Website visitors

`When you only browse this site, we do not ask who you are. We keep basic technical records that the hosting service needs to deliver and protect the site, such as your network address and the pages requested. We do not use advertising or analytics cookies on this site. [confirm: analytics decision; update this sentence if analytics or cookies are added, and counsel to say whether a consent banner is then required]`

## `#employers` Employers and business contacts

`When you use the request form or the contact form, we collect your name, work email, phone number if you give it, your company, your role and what you tell us you need. We use it to reply, to understand the role, to recruit for it and to keep a record of our conversation. We do not use it for advertising.`

## `#applicants` Applicants and consultants

**What we collect.** `When you apply for a job or submit a resume, we collect your name, email address, phone number, city and state, your resume, a link to your profile or portfolio if you give one, and anything you choose to tell us about the work you want. We ask for nothing else at this stage. We do not ask for your Social Security number, bank details or identity documents when you apply.`

**Why.** `We use it to consider you for the role you applied for and for other roles that fit your skills, now and later, and to contact you about them.`

**Who sees it.** `Horizon recruiters and the staff who support them. We share your information with a client only when you have agreed to be put forward for that role. [confirm: C6 candidate-consent practice] We share it with service providers who help us run this site and handle messages, only for those purposes. [confirm: providers]`

**How long we keep it.** `We keep applications and resumes for {retention period}, unless you ask us to delete them sooner. [confirm: C5 retention period]`

**Your requests.** `You can ask to see what we hold about you, to correct it or to have it deleted. Use the contact below. See "Your choices and requests".`

## `#california` Notice at collection for California residents

`If you live in California and apply to us, this notice tells you what we collect and why when you apply. We collect: identifiers (name, email address, phone number), professional and employment-related information (your resume and what you tell us about your work), and your city and state. We collect it to consider you for roles and to contact you. We do not sell your personal information and we do not share it for cross-context behavioral advertising. [confirm: C5 whether this is accurate and complete; counsel to confirm the notice is required and to supply required contents including retention and rights]`

[counsel: C5 California notice, retention period and rights wording]

## `#ai` Use of automated tools in hiring

Hidden until confirmed.
`We do not use automated tools to decide whether to reject an applicant. A person reviews every application. [confirm: C6 whether any automated screening is used; if any is, replace this text with a plain description]`

## `#rights` Your choices and requests

`You can ask us to show you the information we hold about you, correct it or delete it. Email {privacy email} and we will reply within {response time}. [confirm: C5 privacy contact and response time] If you live in a place with privacy laws that give you more rights, we will honor them. [counsel: C5 which laws apply]`
Fallback for the contact: `Use the contact form and choose "Something else".`

## `#security` Security

`We limit who can see the information you send us and we use reasonable measures to protect it. No system is perfectly secure, and we cannot promise that it is.`

## Where it is stored

`Your information is stored on servers in {country or region}. [confirm: hosting facts] Because Horizon has a team in India, some staff there may have access to it. [confirm: C4 India presence] [counsel: cross-border transfer wording]`

## Children

`This site is for businesses and job seekers. It is not meant for people under 16, and we do not knowingly collect their information. [counsel: confirm the age]`

## `#changes` Changes to this policy

`If we change this policy, we will update the date at the top. If a change matters, we will say so on this page.`

## `#contact` Contact

`Questions about privacy: {privacy email}. [confirm: C5 privacy contact] Fallback: use the contact form and choose "Something else".`

---

# `/terms`

meta.title: `Terms of Use | Horizon Softech`
meta.description: `The terms for using the Horizon Softech website: what you may do with it, what job postings are and are not, and what we do not promise.`

h1 (max 60): `Terms of use`
last updated: `Last updated {date}` [confirm: publication date]

## Using this site

`By using this website you agree to these terms. If you do not agree, please do not use it. The site is run by {legal name}. [confirm: C4 legal name]`

## What the site is for

`This site describes our IT staffing and consulting work, lists open roles, and lets you contact us, request talent or apply for a job. Nothing on it is a contract or professional advice. Any work we do for you is covered by a separate written agreement.`

## Job postings

`A job posting on this site is not an offer of employment. Applying for a role does not create an employment relationship with Horizon Softech or with the client. Roles, pay ranges and requirements can change, and a role can close at any time.`

## What you may do

`You may browse the site and share links to it. You may not copy, republish or sell our content, or use the site in a way that breaks the law, harms the site or other people, or tries to get unauthorized access.`

## What you send us

`Information you send through our forms must be accurate and yours to share. Do not send confidential information, personal data about other people, or anything you are not entitled to share. For an employment-verification request, do not send Social Security numbers or dates of birth through the form. We handle personal information as our privacy policy describes.`

## Our content

`The text, design and other material on this site belong to Horizon Softech or its licensors. [confirm] Names and logos of other companies belong to those companies. [counsel: trademark notice]`

## No guarantees

`We work to keep the information on this site accurate, but we do not promise that it is complete, current or free of errors. The site is provided "as is" and we do not promise it will always be available. [counsel: warranty disclaimer wording]`

## Our responsibility

`To the extent the law allows, Horizon Softech is not responsible for losses that come from your use of this site. This does not limit anything the law does not allow us to limit. [counsel: limitation of liability wording]`

## Links to other sites

`The site may link to other websites, including government sites. We are not responsible for what is on them.`

## Changes

`We may change these terms or the site at any time. The date at the top shows the latest version.`

## Governing law

`These terms are governed by the laws of the State of {state}, USA. [confirm: C4 governing law and venue] [counsel: dispute-resolution wording]`

## Contact

`Questions about these terms: {contact email}. [confirm: C4] Fallback: use the contact form.`
