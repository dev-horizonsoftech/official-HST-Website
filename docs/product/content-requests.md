# Content requests for the sponsor (HS-029)

What Varun needs to supply to unlock gated slots in the v2 site. Ordered by priority: **Blocker** = the L1 site cannot launch honestly without it; **High** = launch works without it but reads thin, get it before Gate 3; **Next** = unlocks an L2 page.
Each answer goes into `src/content/*.ts` by removing a `confirm` note (see `src/content/types.ts`). A short written answer is enough; where permission is needed, a forwarded email is the evidence.

| ID | Priority | What to supply | Why it matters | Unlocks |
|---|---|---|---|---|
| C1 | Blocker | **Real open roles**, each with: title, skill area, city/state or remote states, onsite/hybrid/remote, contract / contract-to-hire / direct hire, duration, pay range, responsibilities, requirements, and who supplied it. Plus: **who owns the job list** and commits to reviewing it weekly. If there are no roles today, say so | Find Jobs is the core of a vendor site. An empty board is honest but weak; a stale board is worse. The owner matters as much as the roles | `/jobs` results, job pages, Home "Latest roles" (at 3+ roles), JSON-LD for Google Jobs |
| C2 | Blocker | **Who reads each form** (request talent, applications, resumes, contact by topic), the reply time Horizon will actually keep, and the **mail delivery decision** (kickoff question 30) | Every form is built but delivers nowhere today. A form that silently fails is the worst launch defect a vendor can have | All five forms; every "we reply within…" line |
| C3 | Blocker | **Skill areas Horizon really fills**: accept, edit or delete the 8 drafted in `prd-hire-talent.md`, with 3–8 example roles each | Drives the job filter, the Hire Talent skill page and the Home skill band. Fewer than 3 confirmed hides all three | `/hire-talent/skill-areas`, skill filter, Home section 5 |
| C4 | Blocker | **Core company facts**: exact legal name and state of incorporation, founding year, HQ street address (is it "E Big Beaver Rd"?), the phone that is answered, the monitored general email, India office status (office with staff, delivery partner, or not to be mentioned) | Procurement and candidates both check that a vendor is real. Today no address, phone or year renders anywhere | Footer contact, About "At a glance", Contact offices, Organization JSON-LD, fraud "how to check" |
| C5 | Blocker | **Counsel review**: EEO wording and accommodation contact; applicant privacy section incl. California notice; resume retention period; pay-transparency rule for postings (especially remote roles); whether Horizon is a federal contractor or subcontractor (and so whether voluntary self-identification belongs in the apply flow) | Collecting resumes without an applicant notice and posting remote roles without pay ranges are the two legal exposures in this plan | `/eeo`, `/privacy#applicants`, `#california`, job pay note, apply consent text |
| C6 | High | **The recruiting process as practised today**: steps from request to start; which checks are done (technical interview, references, employment history, background check); whether candidates are always asked before their resume goes to a client; whether candidates ever pay anything (expected answer: never); whether any automated screening is used | The process is the main proof a small vendor has. Writing a process Horizon does not follow would breach rule 9 | How we work (detailed version), Home process, job seeker FAQ, privacy `#ai`, About "How we behave" |
| C7 | High | **Recruitment fraud facts**: the email domain(s) recruiters use, channels Horizon never uses, what Horizon may legitimately ask for and when, where to report a suspicious message | Staffing scams use real firms' names. A domain list is the single most useful line on the fraud page | `/fraud-alert`, fraud notices on jobs, FAQ |
| C8 | High | **Proof you can stand behind**: confirmed years in business; client *types* served (industry + size + region, e.g. "Tier 1 automotive suppliers in Michigan"), cleared for description; any count you can evidence (people placed last year, repeat clients) with its source | The research shows every vendor puts proof in the first two screens. We have none confirmed | Home proof band, Hire Talent proof strip and client types, About |
| C9 | High | **Engagement model terms**: typical contract lengths, contract-to-hire conversion window and any fee, direct-hire guarantee or replacement terms, whether Horizon works through client VMS / MSP programmes | Hiring managers compare vendors on these mechanics | Engagement models table rows, Hire Talent FAQ answers |
| C10 | High | **Employment structure and work authorisation stance**: does Horizon employ consultants on W-2, work with corp-to-corp, sponsor visas? What may be said publicly? (assumption A5) | Every U.S. IT candidate asks; the site is silent until you decide | Job `workAuthorization` line, apply form question, FAQ "who is my employer", models table "who employs" |
| C11 | Next | **Industries served**, with at least one placement or project per industry | Industry pages without history would be invented | `/hire-talent/industries` (L2), overview industries section |
| C12 | Next | **E-Verify participation** (yes / no) (assumption A6) | Some candidates and clients look for it; it must not appear unless true | `/eeo` E-Verify section |
| C13 | Next | **Benefits for consultants on assignment** (medical, dental, vision, 401(k), paid leave; eligibility rules) | Benefits on contract jobs are a standard candidate decision factor | Job detail benefits block, FAQ |
| C14 | Next | **Consultant-on-assignment operations**: timesheet system, pay schedule, who to contact for payroll, benefits, employment verification | A consultants hub is cheap and signals Horizon treats consultants as its people | `/consultants` (L2), Contact verification routing |
| C15 | Next | **People**: leadership names, titles, two-sentence bios, photos with consent; recruiter names to show on jobs; company LinkedIn URL | A named person is stronger proof than any adjective | About leadership, recruiter on job (L2), footer LinkedIn |
| C16 | Next | **One to three placement stories** with client consent: situation, what Horizon did, result with one number, client described by type | Anonymised stories are the standard vendor proof format | Home and Hire Talent story card, case studies (L2) |
| C17 | Next | **Which Solutions offerings were sold as projects** (not staff) in the last 24 months: AI, data, cloud, software | Solutions shows only what is real; zero confirmed means the page is cut | `/solutions` sections, L2 detail pages |
| C18 | Next | **Supplier / subcontractor partners**: does Horizon accept subvendors? | Decides whether Contact offers a "Supplier or partner" topic | Contact topic list |

## Top eight, in one line each

1. C1 Real roles and an owner for the job list.
2. C2 Form owners, reply time, mail delivery route.
3. C3 Confirmed skill areas.
4. C4 Legal name, founding year, address, phone, email, India status.
5. C5 Counsel: EEO, applicant privacy, pay transparency, retention, federal contractor status.
6. C6 The recruiting and screening process as practised.
7. C7 Recruiting email domain and fraud facts.
8. C8 Years in business and client types you can describe.

## What happens if a Blocker is still open at Gate 3 (2027-02-09)

| Request | Launch anyway? | Fallback |
|---|---|---|
| C1 | Yes | Empty-state board; nav already leads with Hire Talent |
| C2 | **No** | Forms cannot ship without delivery; the alternative is replacing forms with a confirmed email address, which itself needs C2 |
| C3 | Yes | Skill sections hidden; job filter shows only areas used by real jobs |
| C4 | **No** | A vendor site with no address, phone or legal name fails procurement and candidate trust checks |
| C5 | Only with the sponsor's written acceptance of the minimal EEO and privacy fallback, logged in HS-049 | |
