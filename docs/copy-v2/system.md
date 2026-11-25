# System copy (v2): navigation, header, footer, error pages, forms

Everything that appears on many pages or inside forms. PRDs: `docs/product/sitemap.md` (nav and footer), and the form sections of `prd-hire-talent.md`, `prd-jobs.md`, `prd-company.md`. Conventions: `docs/positioning-v2.md`. Content files: `nav.ts`, `footer.ts`, `errors.ts`, `forms.ts`.

Voice for system text: one short sentence that says what happened and what to do next. No exclamation marks, no blame, no "oops". Errors name the field and the fix.

---

# Site-wide

siteName: `Horizon Softech`
metadata title pattern: `{page title} | Horizon Softech` (the home page uses its own title)
logo link accessible name: `Horizon Softech, home`
skip link: `Skip to main content`

# Primary navigation

| Order | Label | Href | Children (label → href) |
|---|---|---|---|
| 1 | `Hire Talent` | `/hire-talent` | `Overview` → `/hire-talent` · `Engagement models` → `/hire-talent/engagement-models` · `Skill areas` → `/hire-talent/skill-areas` [confirm: C3, shown only with at least three confirmed areas] · `How we work` → `/hire-talent/how-we-work` · `Request talent` → `/hire-talent/request-talent` |
| 2 | `Find Jobs` | `/jobs` | `Search jobs` → `/jobs` · `Submit your resume` → `/jobs/submit-resume` · `Job seeker FAQ` → `/jobs/faq` · `Recruitment fraud alert` → `/fraud-alert` |
| 3 | `Solutions` | `/solutions` | none [confirm: C17, hidden if no offering is confirmed] |
| 4 | `Company` | `/about` | `About` → `/about` · `Contact` → `/contact` |

Dropdown trigger accessible name: `{label} menu`. The label also links to its overview.
Mobile menu toggle: `Open menu` / `Close menu`. Mobile menu heading (visually hidden): `Main menu`.

# Header actions

text link: `Contact` → `/contact` (moves into the mobile menu)
primary button: `Request talent` → `/hire-talent/request-talent` (stays visible on mobile)

# Footer

tagline (max 100): `IT staffing and consulting for U.S. employers and IT professionals.`

| Column heading | Links |
|---|---|
| `Hire Talent` | `Overview` · `Engagement models` · `Skill areas` [confirm: C3] · `How we work` · `Request talent` |
| `Find Jobs` | `Search jobs` · `Submit your resume` · `Job seeker FAQ` · `Recruitment fraud alert` |
| `Company` | `About` · `Solutions` [confirm: C17] · `Contact` · `Consultants on assignment` → `/contact?topic=consultant` |

contact block heading: `Contact`. Each row hidden until confirmed:
- name: `{legal name}` [confirm: C4] (fallback `Horizon Softech`)
- address: `{HQ address}` [confirm: C4]
- phone: `{phone}` [confirm: C4]
- email: `{email}` [confirm: C4]
- `LinkedIn` → `{url}` [confirm: C15 company LinkedIn URL]

EEO line (above the legal bar, every page): `compliance.eeo.footerLine`, see `compliance.md`.
legal bar, in this order: `Privacy Policy` · `Terms of Use` · `EEO and Accommodation` · `Accessibility` · `Recruitment Fraud`
copyright: `© {year} {legal name}` [confirm: C4 legal name] (fallback `© {year} Horizon Softech`)

# Not found (`/404`)

meta.title: `Page Not Found | Horizon Softech`
h1: `Page not found`
body: `That page does not exist or has moved. Try one of these.`
links: `Hire talent` → `/hire-talent` · `Find jobs` → `/jobs` · `Contact us` → `/contact` · `Home` → `/`

# Error pages

route error (`error.tsx`)
h1: `Something went wrong`
body: `We could not load this page. Try again, or go to the home page.`
buttons: `Try again` · link `Home` → `/`

global error (`global-error.tsx`): same text.

loading (visually hidden): `Loading`

---

# Shared form text

required marker legend (top of every form): `Fields marked * are required.`
optional label suffix: `(optional)`
error summary heading: `Please fix {n} problems before sending` · singular `Please fix 1 problem before sending`
error summary link text: the field's error message, linking to the field
submit button, sending state: `Sending…` (button disabled, form `aria-busy="true"`)
screen-reader status when sending: `Sending your {thing}`
reply promise line: `A recruiter replies within {reply time}.` [confirm: C2 reply time and who replies]
privacy consent line (employers and contact): `By sending this form you agree that we may contact you about your message. See our privacy policy.` → `/privacy#employers`
privacy consent line (applicants): see `jobs.md` (links to `/privacy#applicants`)

## Generic status messages (all four forms)

**Delivery error**
heading: `We could not send your {thing}`
body: `Something went wrong and your {thing} was not sent. What you entered is still on this page. Try again in a moment.` Then, only when confirmed: `Or contact us at {email} or {phone}.` [confirm: C4]
button: `Try again`
(`{thing}` is `request`, `application`, `resume` or `message`.)

**Not configured (the honest "form not switched on" state)**
heading: `This form is not switched on yet`
body: `Nothing you enter here will be sent. We are still setting it up.` Then, only when confirmed: `Until then, email us at {email}.` [confirm: C2 and C4, the delivery route and a monitored address]
Fallback when no email is confirmed: `Please check back soon.`
Variants by form: Apply and Submit resume use `Applications and resumes are not switched on yet` as the heading and `Nothing you attach or enter here will be sent.` as the first sentence.
Never shown with a success tone. Never offers a fake confirmation.

**Spam or unknown failure** (looks like a generic error to the sender)
heading: `Something went wrong`
body: `Please check what you entered and try again.`

---

# Request talent form (`/hire-talent/request-talent`)

| Field | Label | Help text (max 120) | Options / placeholder | Errors |
|---|---|---|---|---|
| name | `Your name *` | none | | empty: `Enter your name.` · over 100: `Your name must be 100 characters or fewer.` |
| email | `Work email *` | `We reply to this address.` | | empty: `Enter your work email.` · invalid: `Enter an email address like name@company.com.` |
| phone | `Phone (optional)` | `If you prefer a call.` | | invalid: `Enter a phone number with digits, spaces and + ( ) - . only.` · short: `The phone number must be at least 7 characters.` |
| company | `Company *` | none | | empty: `Enter your company.` · over 150: `The company name must be 150 characters or fewer.` |
| yourRole | `Your role (optional)` | `For example, Engineering Manager.` | | over 100: `Your role must be 100 characters or fewer.` |
| roles | `Role or roles to fill *` | `For example, "Two SAP MM analysts" or "Senior Java developer".` | | empty or under 2: `Tell us which role or roles you need to fill.` · over 150: `Use 150 characters or fewer. Put more in Details.` |
| engagementType | `Engagement type *` | `Not sure? Pick "Not sure yet" and we will help you choose.` | `Contract` · `Contract-to-hire` · `Direct hire` · `Not sure yet` | none chosen: `Choose an engagement type.` |
| count | `Number of people (optional)` | `A whole number.` | | `Enter a whole number from 1 to 99.` |
| location | `Work location *` | `City and state, or "Remote, U.S."` | | empty: `Enter the work location, for example Detroit, MI or Remote, U.S.` · over 100: `Use 100 characters or fewer.` |
| arrangement | `Work arrangement (optional)` | none | `Onsite` · `Hybrid` · `Remote` | none |
| start | `When do you need someone? *` | none | `As soon as possible` · `Within 30 days` · `1 to 3 months` · `Planning ahead` | none chosen: `Choose when you need someone to start.` |
| details | `Details (optional)` | `Key skills, expected length, rate or salary range if you know it, and how you interview. Do not paste confidential company information.` | | over 3,000: `Details must be 3,000 characters or fewer.` |

Query prefill: `?type=contract|contract-to-hire|direct-hire` preselects the engagement type. An unknown value is ignored.
Hidden fields: honeypot and elapsed time (no label; honeypot is hidden from assistive technology).
Submit button: `Send request`
Consent line: see "Shared form text".

**Success**
heading: `Request received` (focus moves here)
body: `Thank you. A recruiter will read your request and reply. [confirm: C2 reply time and who replies] See how we work while you wait.`
If engagement type was "Not sure yet", add: `Still deciding on a model? Compare contract, contract-to-hire and direct hire.`
links: `How we work` → `/hire-talent/how-we-work` · `Engagement models` → `/hire-talent/engagement-models`

---

# Apply form (`/jobs/[jobKey]/apply`)

| Field | Label | Help text | Errors |
|---|---|---|---|
| jobId (hidden) | none | | closed or unknown: use the "role closed" message below |
| firstName | `First name *` | | `Enter your first name.` · over 50: `Use 50 characters or fewer.` |
| lastName | `Last name *` | | `Enter your last name.` · over 50: `Use 50 characters or fewer.` |
| email | `Email *` | `We write to you at this address.` | `Enter your email address.` · invalid: `Enter an email address like name@example.com.` |
| phone | `Phone *` | `A number where a recruiter can reach you.` | `Enter your phone number.` · invalid: `Enter a phone number with digits, spaces and + ( ) - . only.` · short: `The phone number must be at least 7 characters.` |
| cityState | `City and state *` | `For example, Troy, MI.` | `Enter your city and state.` · over 100: `Use 100 characters or fewer.` |
| resume | `Resume *` | `PDF, DOC or DOCX, up to 5 MB.` | none attached: `Attach your resume.` · wrong type: `Attach a PDF, DOC or DOCX file.` · too large: `Your file is larger than 5 MB. Attach a smaller one.` |
| link | `LinkedIn or portfolio link (optional)` | `A link that starts with https://` | `Enter a link that starts with https://` |
| notes | `Anything we should know (optional)` | `For example, when you could start, or the work arrangement you want.` | over 2,000: `Use 2,000 characters or fewer.` |

Not rendered at launch: any work-authorization question (A5). Not rendered: SMS consent, marketing opt-in.
Submit button: `Send application`
Values are kept after an error, except the file; on error the help text for the file reads `Attach your resume again.`

**Success**
heading: `Application sent` (focus moves here)
body: `Thank you. We have your application for {title}. A recruiter will review it and contact you if it fits. [confirm: C2 reply promise]`
links: `See similar roles` → `/jobs` · `Back to all jobs` → `/jobs`

**Role closed error**
heading: `This role has closed`
body: `We are no longer taking applications for it. See open roles, or send us your resume for future ones.`
links: `See open roles` → `/jobs` · `Submit your resume` → `/jobs/submit-resume`

---

# Submit resume form (`/jobs/submit-resume`)

Fields: as the Apply form minus jobId, plus the three below. Resume stays required; a link alone is not enough.

| Field | Label | Help text | Options | Errors |
|---|---|---|---|---|
| skillArea | `Main skill area *` | `Pick the closest match.` | confirmed `skillAreas` names, plus `Other` | `Choose your main skill area.` |
| engagement | `Preferred engagement (optional)` | `Tick any that suit you.` | `Contract` · `Contract-to-hire` · `Direct hire` | none |
| arrangement | `Preferred work arrangement (optional)` | `Tick any that suit you.` | `Onsite` · `Hybrid` · `Remote` | none |

Submit button: `Send resume`

**Success**
heading: `Resume received` (focus moves here)
body: `Thank you. A recruiter will review your resume against open and upcoming roles and contact you if there is a fit. [confirm: C2] We do not reply to every resume.` [confirm: C2 whether this is the practice]
links: `Search jobs` → `/jobs` · `Read the job seeker FAQ` → `/jobs/faq`

---

# Contact form (`/contact`)

| Field | Label | Help text | Options | Errors |
|---|---|---|---|---|
| topic | `What is this about? *` | none | `Hiring talent` (`hiring`) · `Looking for a job` (`job`) · `I am a consultant on assignment` (`consultant`) · `Employment verification` (`verification`) · `Project or consulting inquiry` (`project`) · `Supplier or partner inquiry` (`supplier`) [confirm: C18, absent until confirmed] · `Something else` (`other`) | `Choose a topic.` |
| name | `Your name *` | | | `Enter your name.` · over 100: `Your name must be 100 characters or fewer.` |
| email | `Email *` | | | `Enter your email address.` · invalid: `Enter an email address like name@example.com.` |
| company | `Company *` (required for `hiring`, `project`, `supplier`, `verification`; otherwise `Company (optional)`) | `Required for hiring, project, supplier and verification topics.` | | `Enter your company.` · over 150: `The company name must be 150 characters or fewer.` |
| phone | `Phone (optional)` | | | invalid: `Enter a phone number with digits, spaces and + ( ) - . only.` |
| message | `Message *` | default: `Tell us what you need.` · `verification` topic adds: `Do not send Social Security numbers or dates of birth.` | | `Enter a message.` · over 5,000: `Your message must be 5,000 characters or fewer.` |

Inline notes under the topic select (do not block sending):
- `hiring`: `For a specific role, the request form is faster.` link `Request talent` → `/hire-talent/request-talent`
- `job`: `To apply, use Find jobs or submit your resume. We cannot accept resumes here.` links `Find jobs` → `/jobs` · `Submit your resume` → `/jobs/submit-resume`
- `consultant`, `verification`, `project`, `supplier`, `other`: none

`?topic=consultant` and `?topic=project` preselect the topic. An unknown value is ignored. Without JavaScript the company field is always shown, as optional with the help text above, and the server validates by topic.
Submit button: `Send message`

**Success**
heading: `Message sent` (focus moves here)
body: `Thank you. Your message is with {who handles this topic}, and they will reply. [confirm: C2 owner per topic and reply time]`
fallback: `Thank you. We have your message and will reply.`
link: `Back to the home page` → `/`
