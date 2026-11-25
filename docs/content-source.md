# Content source (HS-005)

Captured 2026-11-24. Nothing here is confirmed by the sponsor. Every fact carries a source tag and a status. Status `confirm` means it must not ship until the sponsor says yes.

Sources:
- **OLD** = https://horizonsoftech.net/ (WordPress, copyright 2014). All 20 pages fetched successfully on 2026-11-24 over HTTPS.
- **AUG** = the August 2026 repo at `~/Horizon Softech/website` (read only). Files: `src/lib/services.ts`, `src/lib/insights.ts`, `src/app/*/page.tsx`, `src/components/site-footer.tsx`, `docs/specs/2026-08-03-website-revamp-design.md`, `README.md`.

## 1. Problems found on the old site (read before reusing anything)

1. **Spam injection.** Hidden pharmaceutical spam text in Russian and English sits inside the bodies of Big Data (`page_id=66`), Culture & Values (72), Infrastructure support (112) and Maintains Projects (114). The site has been compromised at some point. Treat all old copy as untrusted and tell the sponsor; the WordPress host should be audited before any DNS cutover.
2. **Text that is not Horizon's.** Reporting tools (`page_id=99`) is written in the name of another company ("Inirus") and describes its team and tooling. Web apps (97) describes a monitoring product. Maintains Projects (114) is generic project-server timesheet documentation. None of it is reusable.
3. **Third-party headlines.** The home page news area cites an analyst "MarketScape" mention, a "PEAK Matrix" placement and a 2013 executive survey. These read as generic feed items, not statements about Horizon. Do not use or imply them.
4. **Inconsistent contact data.** Three email addresses, two phone numbers, one with a misspelled domain (see section 3).
5. **Dated claims.** "Leading", "innovative", "premier", "unsurpassed" success ratio, "best" customer service, "24x7 sourcing". All unverifiable; none reused.

## 2. Company facts

| Fact | Value | Source | Status |
|---|---|---|---|
| Name on site | Horizon Softech, Inc (also "Horizon Softech Inc.") | OLD `page_id=53`, `page_id=626`, AUG footer | confirm: exact legal name, state of incorporation |
| Site title | "Horizonsoftech \| We Build on Trust" | OLD home `<title>` | retiring as headline |
| Headquarters | 637 Big Beaver Rd, Suite #101, Troy, MI 48083, USA (job pages write "637 E Big Beaver Rd") | OLD `page_id=626`, `page_id=76`; AUG footer | confirm: is "E" part of the street name; still the office? |
| India office | 1-8-344, NBT Nagar Rd, Patigadda, Begumpet, Hyderabad, Telangana 500016 | OLD `page_id=626` | confirm: still operating, staffed, public |
| Phone | 248-662-1606 (appears twice on the home page; 248-662-1602 appears once on the home page) | OLD home, `page_id=626`; AUG contact page | confirm: which number is answered |
| Fax | 248-688-9655 | OLD home header | do not ship unless sponsor asks |
| General email | info@horizonsoftech.net | OLD home, `page_id=626`; AUG | confirm: monitored, who owns it |
| HR email | hr@horizonsoftech.net | OLD `page_id=76` | confirm |
| Careers email (India) | career@horizonsofttech.net (domain is misspelled with two t's) | OLD `page_id=626` | treat as an error; confirm correct address |
| Social | Twitter @inc_softech | OLD home | confirm: active; add LinkedIn page URL |
| Founding year | not stated anywhere on the old site. AUG says "over twenty years" and "20+ years" | AUG `about/page.tsx` | confirm: founding year |
| Offices and operations "in USA and India" | stated | OLD `page_id=53` | confirm |
| Customer types | "Fortune 1000, small and mid-sized companies and new economy businesses" in the U.S. and India | OLD `page_id=53` | confirm |
| Values listed | Safety, Integrity, Quality, Profit, Growth, Family, Community | OLD `page_id=72` | confirm |
| "Why Horizon" claim | recruiters talk to hiring managers at a technical level; candidate summaries; "success ratio of resumes submitted to offers extended is unsurpassed" | OLD `page_id=57` | the ratio claim is unprovable; not reused |
| Sponsor named in AUG README | Mohan Edara (Project Sponsor) | AUG README | internal team list; not a public leadership bio. confirm if he is a leader to show |
| Leadership, team, certifications, partnerships | none stated on old site | OLD | nothing to source |

## 3. Old site map and URLs

Menu as rendered. Every page uses a `?page_id=N` URL on `https://horizonsoftech.net/`. Proposed destination is a suggestion for HS-019 redirects.

| Old URL | Old page title | Content found | Proposed new URL |
|---|---|---|---|
| `/` | Home ("We Build on Trust") | phone and fax header, menu, news widgets, "Current Positions USA", "Connect With Us", footer "Copyright 2014 Horizonsoftech.net" | `/` |
| `/?page_id=53` | Overview | company intro, USA and India, values of trust | `/about` |
| `/?page_id=55` | Mission | actually the recruiting process: 7 steps (resume screen, communication check, degree and work history verification, references, phone or online technical test, add to database, market to clients) | `/services/talent-staffing` |
| `/?page_id=57` | Why Horizon | staffing quality pitch | `/about` |
| `/?page_id=87` | Staffing Related Info | contract, contract-to-hire, direct placement; technical interviews and background checks on all candidates; benefits of outsourcing hiring | `/services/talent-staffing` |
| `/?page_id=90` | IT Projects | empty parent page | `/services` |
| `/?page_id=92` | Client Applications | application development and maintenance, generic | `/services/custom-software-development` |
| `/?page_id=95` | Portals | enterprise portals, generic | `/services/custom-software-development` |
| `/?page_id=97` | Web apps | monitoring product text, not Horizon's | `/services/custom-software-development` |
| `/?page_id=99` | Reporting tools | text written for another company | `/services/data-engineering-analytics` |
| `/?page_id=101` | Mobile applications | one generic paragraph | `/services/custom-software-development` |
| `/?page_id=103` | Cloud Technologies | generic cloud benefits | `/services/cloud-application-modernization` |
| `/?page_id=112` | Infrastructure support | generic, contains spam | `/services/cloud-application-modernization` |
| `/?page_id=114` | Maintains Projects | generic timesheet documentation, contains spam | `/services/cloud-application-modernization` |
| `/?page_id=353` | Application Support | generic: fixing errors, assisting users, documentation upgrades | `/services/cloud-application-modernization` |
| `/?page_id=66` | Big Data | generic essay, contains spam | `/services/data-engineering-analytics` |
| `/?page_id=69` | Clients/Partners | logo images only, no text (see section 4) | `/about` |
| `/?page_id=72` | Culture & Values | values and "who we are looking for", contains spam | `/careers` |
| `/?page_id=74` | Benefits | see section 5 | `/careers` |
| `/?page_id=76` | Open Jobs | see section 6 | `/careers` |
| `/?page_id=626` | Contact us | HQ and India addresses, phone, email, form (name, email, subject, message) | `/contact` |
| `/?cat=7` | "Read more" link from the home page (not fetched) | unknown | `/` |

Menu parents "Home", "About Us", "Services", "IT Services", "Application Development", "Application Support", "Infrastructure Project", "Careers" appear as menu headings. `page_id=353` Application Support and `page_id=66` Big Data are top-level service entries. Pretty URLs and `?p=` post URLs were not enumerated; HS-019 should also catch `/?s=`, `/feed`, `/wp-admin` with 404 or 410, not redirects.

## 4. Clients and partners named on the old site

`page_id=69` shows about 30 logo images uploaded in December 2013 under `wp-content/uploads/2013/12/`. There is no text, no case study and no statement of the relationship. The names below are read from image alt text or file names and are best guesses.

- Identifiable from the file or alt text: 3M, Accenture, Apple (unclear), Blue Cross Blue Shield, Cognizant ("cog"), Comerica, Cisco ("csco"), EMC, Farmers Insurance, HCL, HP, JP Morgan Chase (two files), Citibank, TCS, UnitedHealth Group, Xerox ("xerx"), Syntel (two files), PeopleFluent, Covendis, State of Michigan ("stateofmg").
- Unclear: "csz", "ESI", "fed", "pbx", "pga", "sers", "syn", "tech", "tek", "ak", "index".

Status: **confirm every one.** Several are IT services firms that are more likely vendors or prime contractors than end clients. Logos are trademarks used with unknown permission, and the images are 2013 vintage. No logo and no client name ships in launch copy. The proof strategy in `docs/positioning.md` covers how they enter later.

AUG reuses no client names. It lists platforms (AWS, Azure, Google Cloud, OpenAI, Anthropic, Databricks, Snowflake, SAP, Salesforce, ServiceNow, Kubernetes, Terraform, React, Python, PostgreSQL) as a marquee. That implies partnerships Horizon has not shown; not reused.

## 5. Benefits (OLD `page_id=74`)

- H1B visa processing, H1B transfers, visa extension and spouse/family visa, green card processing
- Competitive remuneration package
- 401(k) plan
- Medical insurance for employees and family
- Vacation
- In-house training and certification
- Guest house accommodation

Job postings add: "Dental, medical and optical insurance." Status: confirm all; they are 2014-era and read as consultant-bench benefits. Not shipped in launch copy.

## 6. Job listings (OLD `page_id=76`)

The page holds about a dozen postings of two kinds. Neither is a current opening:
- Roughly 8 numbered "Position" blocks titled Software Developer/Analyst (2 to 15 openings each), Troy, MI "and various unanticipated locations within US", full time 40 hours, no telecommuting, degree and experience requirements, apply by postal mail to HR. One Database Developer block (2 openings, Troy MI / Atlanta GA).
- About ten skill-specific descriptions (Java/J2EE, Pega PRPC, OBIEE/Oracle BI, SAP MM/WM, .NET/SSRS, automotive test equipment tooling), plus "SAP MM/PM Analyst for multiple locations across US" with `hr@horizonsoftech.net`.

These read as consultant-bench or immigration-compliance postings, years old. **Not carried to the new site.** AUG careers lists five roles (AI Engineer, Full-Stack Developer, Data Engineer, Project Manager, QA Engineer) as open positions with "mailto" apply links; the repo gives no evidence they are real, and they carry an internal ticket note. **Treated as unconfirmed; Careers launches with an empty state and a general application.**

## 7. Copy mined from AUG (reused with edits)

- Six service names, slugs and capability lists in `src/lib/services.ts`. Slugs reused except `talent-staffing-solutions` (becomes `talent-staffing`; the word "solutions" is banned as a standalone noun). The launch copy rewrites every sentence and removes AUG claims that imply facts: "replacement guarantee terms", "90-day support runway", "typically 3 quick wins and 2 strategic builds", "2-3 weeks of interviews", "Snowflake, Databricks, Postgres", "AWS or Azure" (a platform list belongs in a confirmed capability statement), "pre-vetted" and "two decades of placing engineers who deliver".
- Positioning line from the August spec: "enterprise consulting, now AI-first"; staffing history as evolution; "We Build on Trust" retires as headline.
- AUG About page: Troy HQ, USA plus India delivery, four values, a stats grid ("20+ years", "2 countries", "6 practice areas", "Fortune 1000 to mid-size clients served"). The stats grid is not reused.
- AUG contact promise "replies within two business days"; launch promise is one business day, marked confirm.
- AUG insights (three August 2026 articles with first-person claims such as "every consultant on our bench now works with AI tooling daily"). Insights is outside launch scope; claims not reused.
- AUG footer and contact page: same HQ and phone as the old site, so no new facts.
- AUG README names an internal team (sponsor, product manager, developers). Internal; not public copy.

## 8. What could not be sourced

- Founding year, legal entity details, state of incorporation, headcount
- Leadership names, bios, photos
- Any named client, case study, metric, testimonial, certification, award or partner status
- Current open roles, current benefits
- Office addresses beyond the 2014 pages; India office status
- LinkedIn URL; analytics tool; mail delivery route; hosting facts for the old site
- Industry experience (AUG's six industries have no support in the old site)
