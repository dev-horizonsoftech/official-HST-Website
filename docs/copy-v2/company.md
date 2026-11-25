# Company copy (v2): About and Contact

Routes: `/about`, `/contact`. PRD: `docs/product/prd-company.md`. Conventions: `docs/positioning-v2.md`. Content files: `about.ts`, `contact.ts`; facts only from `company.ts`. Contact form labels, help text and states are in `system.md`.

Written for a procurement person or hiring manager checking whether the vendor is real, and for a job seeker checking legitimacy before sending a resume.

---

# `/about`

Target 350 to 600 visible words. Not on this page: the 2014 values list, a stats grid, a logo wall, awards.

meta.title: `About Horizon Softech | IT Staffing and Consulting`
meta.description: `Who Horizon Softech is: an IT staffing and consulting firm that places professionals in contract, contract-to-hire and direct-hire roles.`

## 1. Header

h1 (max 60): `Horizon Softech: IT staffing and consulting`
lead (max 240): `Horizon Softech is an IT staffing and consulting firm in the United States. [confirm: C4 U.S. headquarters] We place IT professionals in contract, contract-to-hire and direct-hire roles with U.S. employers, and we take on defined IT projects alongside.`

## 2. At a glance

heading: `At a glance`
Rows are a `FactList`. Each row except engagement models is hidden until confirmed. No label shows without a value.
- `Legal name` / `{legal name}` [confirm: C4 exact legal name and state of incorporation]
- `Founded` / `{year}` [confirm: C4]
- `Headquarters` / `{address}` [confirm: C4]
- `India` / `{status line}` [confirm: C4 office, delivery partner or not mentioned]
- `Engagement models` / `Contract, contract-to-hire, direct hire` (always shown)
- `Skill areas` / `{n} areas` [confirm: C3 count of confirmed areas]

## 3. Our story

heading: `Our story`
body (max 600 characters in total):
`Horizon places IT professionals with U.S. employers, in contract, contract-to-hire and direct-hire roles. It also takes on project work for clients who want a result rather than headcount. [confirm: C17 project work] What has stayed the same is the job: understand the role properly, find someone who can do it, and be straight with both sides. [confirm: C8 history; the founding year and any milestones come from the sponsor]`

Fallback: the first sentence only.
A `Timeline` renders only with three or more confirmed dated milestones (C8). No copy is drafted.

## 4. How we behave

heading: `We build on trust, and here is what that means`
intro (max 140): `Trust is a set of habits you can check. These are ours.`
principles (title max 40, body max 160; each gated because each describes a practice):
1. title `We tell candidates the facts` · body `Before we put someone forward, we tell them about the role and the type of client.` [confirm: C6]
2. title `We answer every request` · body `Every employer request and every application gets a reply from a person.` [confirm: C2 reply practice]
3. title `We post real roles` · body `Every role on this site is a real requisition from a real employer. We close roles that are filled.` [confirm: C1 owner and review cadence]
4. title `We say what we cannot do` · body `If we cannot fill a role or cannot help, we say so early.` [confirm: C6]

The section is hidden if no principle is confirmed.

## 5. Leadership

Hidden until C15.
heading: `Leadership` [confirm: C15]
card: name, title, bio (max 280, two sentences), photo optional (`alt` is the person's name and title).

## 6. Offices

Hidden if no entry is confirmed.
heading: `Offices`
- `United States` / `{address}` / `{phone}` [confirm: C4]
- `India` / `{address or "delivery partner, no office"}` [confirm: C4 status and wording]

## 7. Who we work with

Hidden until C8 and C16. Client descriptors and one story. No copy drafted.

## 8. Closing

heading (max 50): `Hiring, or looking?`
employer: `Request talent` → `/hire-talent/request-talent`
seeker: `Find jobs` → `/jobs`

---

# `/contact`

meta.title: `Contact Horizon Softech | Hiring, Jobs, Projects`
meta.description: `Contact Horizon Softech about hiring IT talent, finding a job, a project, employment verification or anything else. Choose a topic and we will route it.`

## 1. Header

h1 (max 50): `Contact Horizon Softech`
lead (max 180): `Choose the topic that fits and we will send your message to the right person. For a specific role, the request form is faster.`
reply line: `We reply to every message within {reply time}.` [confirm: C2 reply time and who replies]

## 2. Shortcuts

Three links above the form:
- `Hiring? Request talent` → `/hire-talent/request-talent`
- `Looking for work? Find jobs` → `/jobs`
- `Received a suspicious message? Fraud alert` → `/fraud-alert`

## 3. Form

heading: `Send a message`
Fields, options, topic notes and states: `system.md`, "Contact form".

## 4. Offices and direct contact

heading: `Offices and direct contact`
- `Address` / `{HQ address}` [confirm: C4]
- `Phone` / `{phone}` [confirm: C4 the number that is answered]
- `Email` / `{general email}` [confirm: C4 monitored inbox and owner]
- `India` / `{entry}` [confirm: C4]

Fallback when every row is hidden: `Use the form above and we will reply.`
