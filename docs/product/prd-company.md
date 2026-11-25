# PRD: Company — About and Contact (HS-029)

Routes: `/about`, `/contact`. Content: `src/content/about.ts`, `src/content/contact.ts` (both rewritten), facts only from `src/content/company.ts`. Depends on: R9, C2, C4, C8, C15.

## Audience and job to be done

| Who | Job to be done |
|---|---|
| Hiring manager or procurement checking the vendor | "Is this a real, established U.S. company? Where is it, how long has it existed, who runs it?" |
| Job seeker checking legitimacy | "Is this firm real before I send my resume?" |
| Anyone with a question that is not a request or an application | "How do I reach the right person?" |

## The one action

About: **Request talent** (employer) with a secondary **Find jobs**. Contact: **Send the message** (routed by topic).

---

## Page 1: `/about`

Target 350–600 words. Problem today: the current About describes a consulting firm and leans on "about two decades" without a confirmed year.

| # | Section | Job | Content slots | Gated / empty |
|---|---|---|---|---|
| 1 | Header | Who Horizon is in one line | h1 (max 60); lead (max 240): IT staffing and consulting firm, U.S. headquarters, places professionals in contract, contract-to-hire and direct-hire roles, also delivers projects | HQ city gated on C4 |
| 2 | At a glance | Facts a procurement person forwards | `FactList` rows: Legal name · Founded · Headquarters · India presence · Engagement models · Skill areas (count) | Each row a gated `Fact`; rows hidden individually; engagement models row always (A3) |
| 3 | Our story | Evolution, honestly | 2–3 paragraphs (max 600 total): began placing IT professionals; added project work; what has stayed the same. Uses `Timeline` only if ≥ 3 dated milestones are confirmed | Year-bearing sentences gated on C4; timeline hidden until C8 milestones |
| 4 | How we behave | Trust as behaviour | 3–4 principles (title max 40, body max 160), each one a practice a candidate or client can check (we tell candidates the client type before submitting; we answer every request; we only post real roles) | Each gated on C6 where it describes a practice |
| 5 | Leadership | Accountable people | cards: name, title, two-sentence bio (max 280), photo optional | Hidden until C15 |
| 6 | Offices | Where we are | US HQ and India entries: label, address, phone | Each gated (C4); section hidden if none |
| 7 | Client types and proof | | client descriptors, one story | Gated (C8, C16) |
| 8 | Closing | Two doors | "Request talent" + "Find jobs" | — |

Not on About: values list from the 2014 site (unconfirmed), stats grid, logo wall, awards.

## Page 2: `/contact`

| # | Section | Content slots | Gated / empty |
|---|---|---|---|
| 1 | Header | h1 (max 50), lead (max 180) | Reply promise gated on C2 |
| 2 | Shortcuts | 3 links above the form so people pick the right path: "Hiring? Request talent" · "Looking for work? Find jobs" · "Received a suspicious message? Fraud alert" | — |
| 3 | Form | see below | — |
| 4 | Offices and direct contact | HQ address, phone, general email; India entry | Each gated (C4); if all gated, the section shows "Use the form above and we will reply" only |

**Form fields** (extends `src/app/actions/contact.ts` and `contactSchema`):

| Field | Type | Required | Validation / options |
|---|---|---|---|
| Topic | select | yes | Hiring talent · Looking for a job · I am a consultant on assignment · Employment verification · Project or solutions inquiry · Supplier or partner inquiry · Something else. Values: `hiring`, `job`, `consultant`, `verification`, `project`, `supplier`, `other` |
| Name | text | yes | 1–100 |
| Email | email | yes | existing rule |
| Company | text | conditional | required when topic is `hiring`, `project`, `supplier` or `verification`; otherwise hidden; max 150 |
| Phone | tel | no | 7–40 |
| Message | textarea | yes | 1–5,000 (existing) |
| Honeypot + elapsed | hidden | — | existing |

- `?topic=` query prefills the select (used by footer "Consultants on assignment" → `consultant`, Solutions → `project`).
- Topic `hiring` shows an inline note under the select: "For a specific role, the request form is faster" with a link; it does not block submission.
- Topic `job` shows: "To apply, use Find jobs or submit your resume. We cannot accept resumes here." and hides the message field's resume wording; no file upload on Contact.
- Topic `supplier` is shown only if the sponsor confirms Horizon accepts subcontractor partners (C18); otherwise the option is absent.
- Delivery: `deliverSubmission("contact", { topic, ... })`; routing per topic is configuration from C2, not code branches.

**States:** idle · submitting · invalid · success (heading, line naming who will reply, reply time gated on C2; focus to heading) · delivery error · not configured · spam. Conditional field changes work without JavaScript by rendering Company as optional with helper text, then validating on the server by topic.

## Acceptance criteria (QA checklist)

About
- [ ] With every `company.ts` fact gated: At a glance shows only the engagement models row and the page still reads complete; no "Founded" label without a value; no Offices heading.
- [ ] No 2014 values list, no client names, no stats.
- [ ] One h1; `Organization` JSON-LD matches confirmed facts only.

Contact
- [ ] Each topic value submits; Company required only for the four topics; server rejects missing Company for those topics even with JS off.
- [ ] `?topic=consultant` and `?topic=project` preselect; an unknown `?topic=` is ignored.
- [ ] `supplier` option absent while C18 is unconfirmed.
- [ ] Success only after delivery; focus moves to the success heading.
- [ ] Office block hides gated fields individually.
- [ ] Legacy `?page_id=626` → `/contact` (single 308); `?page_id=53`, `69`, `72` → `/about`.

## Edge cases

- India office confirmed as "delivery partner, not an office": the entry label reads accordingly and has no address (C4 answer format allows that).
- Employment verification requests may contain personal data; message field helper text tells people not to send SSNs or dates of birth.

## Out of scope

Leadership pages per person; locations directory; press room; internal careers (L3); booking calendar; chat.

## Risks

1. **About with nothing confirmed is thin.** It still works because of the behaviour section and the model facts, but procurement needs C4 before launch. C4 is a launch blocker for About's At a glance (see `content-requests.md`).
2. **Topic routing promises a reader per topic.** If one person reads everything, say so in the success copy.

## Open questions

- Who handles employment verification requests, and is there a fax or portal alternative (C14)?
