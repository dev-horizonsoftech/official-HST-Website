# Prime-vendor research, set C: Collabera, The Judge Group, Hays US, Experis, Beacon Hill

Researched 2026-11-24 for the Horizon Softech rebuild. Purpose: understand how mid-sized and specialist U.S. staffing firms structure their sites and how deep the content goes, as inspiration for original material. Nothing here is to be copied. Quoted phrases are under 15 words and are there only to show a pattern.

## Method and limits

- All five sites were read with the project's Playwright library driving system Chrome (headless), which dumped rendered text, headings, links and form fields per page. About 140 pages were opened in total. Five above-the-fold screenshots were taken to judge visual style and then deleted.
- WebFetch was tried first. It read Judge, Hays and Experis, returned 403 for collabera.com, and stopped at a redirect for beaconhillstaffing.com.
- **beaconhillstaffing.com now 301-redirects to bhsg.com** (Beacon Hill Solutions Group). The technologies division lives at `bhsg.com/bh-technologies`. All Beacon Hill findings are from bhsg.com.
- Word counts are from rendered text. "Main" means the page body without header and footer where the site marks it up; where a site has no `<main>` landmark (Hays), the count includes navigation and is flagged.
- Not read, and therefore not described: anything behind a login (Hays "My Hays", Collabera consultant portal, Judge and Beacon Hill timesheet systems), gated PDF downloads (salary guides, reports), the actual apply flows past the first screen, the employer enquiry forms on Hays and Judge (the forms did not render in the automated browser), Collabera's `/news-and-recognition/`, `/lca-posting/` and `/sitemap/` (each rendered an empty body), and Judge's EEO, CCPA and accessibility policy documents (the Corporate Policies page is a list of six document links; the documents themselves were not opened).
- No forms were submitted, no accounts created, no jobs applied for.
- Every number below is the firm's own claim as shown on its site on the day. None was verified independently.

---

## 1. Collabera (collabera.com)

**Pages opened:** `/`, `/contingent-contracting-staffing/`, `/direct-hire-recruitment/`, `/managed-capacity/`, `/recruitment-process-outsourcing-rpo/`, `/banking-financial-services-and-insurance/`, `/find-amazing-talent/`, `/job-search/`, `/job-description/?post=373034`, `/submit-resume/`, `/who-we-are/`, `/diversity-and-inclusion/`, `/corporate-social-responsibility/`, `/blogs/`, `/events/`, `/join-us/`, `/referral-program/`, `/global-talent-assistance/`, `/privacy-policy/`, `/terms-of-use/`, `/contact-us/`. Empty on render: `/news-and-recognition/`, `/lca-posting/`, `/sitemap/`.

### 1.1 Navigation and footer

Primary nav (five mega-menus plus a button):

- **Our Solutions**, grouped under four headings
  - Workforce Talent Solutions: Contingent Workforce, Direct Hire Recruitment, Executive and Retained Search, Recruitment Process Outsourcing
  - Managed Services: Managed Talent Solutions, Managed Team Solutions
  - GCC-as-a-Service (a sub-site, gcc.collabera.com): Design, Build, Scale, Transform, Grow
  - AI Capability Enablers: AI Adoption and Workforce Transformation (training arm), AI-Native Global Talent Platform (remote-talent arm)
- **Industries**: BFSI; Healthcare, Pharma and Life Sciences; Telecom, Media and Technology; Energy, Oil and Gas; Semiconductor
- **Insights**: Events, Blogs
- **About**: Who We Are, Diversity and Inclusion, Corporate Social Responsibility, News and Recognition
- **Join Us**: Join Us, Search Jobs, Submit Resume, Referral Program, Global Talent Assistance, Global Talent Center (internal careers)
- **Contact Us** (button), search icon

Each mega-menu carries two persistent shortcut tiles, "Hire Talent" and "Find Job", plus a promoted event card.

Audience split: a slim bar above the header offers two links, one for employers and one for job seekers. There is no third lane for consultants on assignment in the nav; a "Consultant login" link sits only in the footer.

Footer columns: the four solution groups, Industries, Insights, Quick Links (Terms of Use, Privacy Policy, LCA Posting, Sitemap), About Collabera (D&I, CSR, Contact), Join Us (Careers, Search Jobs, Submit Resume, Referral Program, Consultant login). One-paragraph company descriptor above the columns. No EEO line, no fraud notice, no social icons captured.

Observation: several nav and footer links point at a `staging.` subdomain. That is a live production defect on a firm claiming 160+ Fortune 500 clients, and a reminder that scale does not guarantee polish.

### 1.2 Home page (about 550 words)

1. **Hero**: two-line aspirational slogan (serif italic line over an all-caps word) over a dark, blurred code photograph; one supporting line naming three things they sell. No CTA button in the hero.
2. **Our Solutions**: three columns matching the nav groups, each a one-line promise and its child links.
3. **Capability Enablers**: two cards (training arm, remote-talent platform), each with two stat tiles (learners and countries; candidate count and a 72-hour shortlist promise).
4. **Why Collabera**: five numbered reasons, each a two- or three-word label and one sentence (human plus AI, enterprise track record, speed, compliance and governance, full lifecycle). The section headline strings together tenure, AI and people in three short fragments.
5. **Global Stats**: six counters (active clients, candidates, countries, professionals on assignment, offices worldwide, North American offices) followed by the full city list by country.
6. **Proprietary AI layer**: a named in-house platform with a three-fragment headline and one paragraph.
7. **Industries**: one sentence and five industry links.
8. **Insights**: three latest article titles.

CTAs are weak on the home page: mostly "Learn More" text links; the real conversion points are the top-bar pair and the Contact button.

Proof: 30 years in business, 160+ Fortune 500 clients, 400+ active clients, 9M+ candidates, 5,000+ on assignment, 32 offices. No client logos, no award badges on the home page.

### 1.3 Job seeker side

- **Search** (`/job-search/`): keyword and location inputs; filters are only date posted and industry; sort by relevance or date; "trending searches" chips by industry; about 400 open jobs, 10 per page. No remote toggle, no job-type filter, no pay filter.
- **Job card**: industry label, title, engagement type and location on one line (Contract / Direct Hire / Remote, then city, state), salary range with unit (per hour or per annum), then a list of required skills as tags.
- **Job detail**: title, type and location, salary range, job code, end date and a countdown of days left, free-text description (the sample used "what you can expect / what you'll bring" headings written by the recruiter), skill tags, then a named recruiter with email address, and Apply Now. No EEO paragraph, no benefits block, no duration field on the sample.
- **Job alerts**: none found.
- **Resume submission** (`/submit-resume/`): first name, last name, email, phone, LinkedIn profile, country of interest, resume upload, consent checkbox for terms and privacy.
- **Referral program**: a form that captures the referrer and the referred person, with a resume upload.
- **Global Talent Assistance**: a page for international professionals covering visa sponsorship (H-1B and green card), a month-by-month H-1B timeline, a dedicated visa team and relocation support. This is rare among the five and directly relevant to an IT consulting bench.
- **Consultant benefits and career advice**: no benefits page found. The blog has some candidate-facing pieces but is mostly employer-facing.

### 1.4 Employer side

- **Engagement models**: contingent workforce (contract), direct hire, executive and retained search, RPO, managed talent (programme oversight of a contingent workforce), managed teams (a whole team with an engagement manager and KPIs), build-operate capability centres offshore, hire-train-deploy programmes.
- **Service page template** (contingent page, about 370 main words): H1 and two-sentence promise, "Talk to Our Team" button, five numbered "why partner" reasons, four "what we offer" cards, four differentiators, five FAQs in an accordion, closing enquiry form. Every service page follows this pattern.
- **Practice areas**: not organised by technology skill. The site sells by engagement model and industry, not by cloud/data/security practices.
- **Industries**: five. The BFSI page (about 380 main words) lists four sub-domains with example role types, three stats, three staffing approaches, and anonymised "top supplier" rankings at named kinds of bank.
- **Process language**: screening, compliance checks, onboarding, assignment management, engagement and issue resolution are named but not laid out as a step diagram. The managed-teams page gives a concrete ramp-up time (three to four weeks).
- **Supplier-diversity angle**: the firm states it is a certified Minority Business Enterprise and tells buyers they earn Tier 1 diversity credit by using it. That is a procurement argument, placed as reason number three on the service page.
- **Request-talent form** (same on every service page and on `/find-amazing-talent/`): first name, last name, email, company, phone, category dropdown (staff augmentation, direct placement, talent development, remote platform, GCC, other), free-text message. Seven fields.

### 1.5 Company side

- **Who We Are** (about 480 words): founding year and original name, the rename, a values paragraph, impact statement.
- **Diversity and Inclusion** (about 330 words): MBE certification and NMSDC membership, hiring practices as four bullets, named partnership categories.
- **CSR** (about 350 words): one named charity with a five-year fundraising total, Earth Day volunteering with hours and headcount, an education drive. Specific numbers, modest scale.
- **Events**: upcoming sponsorships and a dated recap list (procurement and industry conferences, charity golf).
- **Locations**: all office addresses on the Contact page, with one shared phone number and a dedicated mailbox for employment verification.
- **Leadership**: no leadership page found in the nav or footer.
- **Careers at the firm**: three tracks (consultant network, a graduate account-management programme, corporate roles).
- **Press**: News and Recognition page exists but rendered empty.

### 1.6 Resources

- Blog branded as its own publication with a tagline; one featured essay and a list of recent titles. Titles are practical and employer-facing (build/buy/borrow frameworks, model comparisons, role explainers, industry skill shortages). Individual articles were not opened, so no word count.
- Events page as above.
- No salary guide, no gated report, no case-study library found.

### 1.7 Compliance and legal surface

- Privacy Policy (about 1,000 words) and Terms of Use (about 1,400 words).
- "LCA Posting" in the footer (Labor Condition Application notices, an H-1B employer obligation), linking to a document.
- Employment-verification mailbox on the Contact page.
- Not found on any page opened: EEO statement, E-Verify notice, accessibility statement, candidate fraud warning, a separate California notice. Pay ranges are shown on job cards and details.
- This is the thinnest compliance surface of the five.

### 1.8 Depth measures

- Roughly 30 to 35 distinct marketing pages plus blog posts and about 400 job pages.
- Home about 550 words; service page about 370 to 490; industry page about 380.
- Job categories: jobs are tagged by client industry (dozens of free-form labels), not by a fixed function taxonomy. Industries marketed: 5.

### 1.9 Visual and tonal style

Dark, near-black hero with teal and warm sand/gold accents; white content sections below. Three typefaces: a serif italic for display flourishes, a geometric sans for headings and nav, a humanist sans for body. Very large numerals for stats. Imagery is abstract (code, textures) rather than people. Moderate density, counters animate on scroll. Tone is confident and slogan-led, with short fragments; body copy is plain.

### 1.10 What a much smaller firm could take

- The uniform service-page template (promise, five reasons, what you get, FAQs, form) is cheap to produce and reads as organised.
- Showing pay range, engagement type and a named recruiter with an email on each job is a trust signal that needs no scale.
- A visa and work-authorisation page for international consultants, with a plain timeline, is directly relevant and honest.
- A supplier-diversity statement, only if Horizon Softech holds a real certification.
- Only at their size: nine million candidates, 32 offices, "top five supplier" claims, the proprietary AI platform, offshore capability centres.
- Avoid: the missing EEO and fraud notices, stat counters without sources, staging links.

---

## 2. The Judge Group (judge.com)

**Pages opened:** `/`, `/talent-staffing-executive-search/`, `/talent-staffing-executive-search/it-staffing/`, `/talent-staffing-executive-search/direct-hire/`, `/it-consulting/`, `/industries/`, `/industries/banking-financial-services-insurance/`, `/jobs/`, `/jobs/details/1164559/`, `/about-judge/`, `/about-judge/job-seekers/`, `/about-judge/awards/`, `/about-judge/locations/`, `/about-judge/leadership/`, `/about-judge/environmental-social-governance/`, `/about-judge/corporate-policies/`, `/about-judge/internal-judge-careers/`, `/resources/`, `/resources/case-studies/executive-productivity-reimagined-with-ai/`, `/resources/blogs/ai-upskilling-at-50000-employees-vs-500-what-actually-changes/`, `/contact-us/`, `/privacy/`, `/html-sitemap/`.

### 2.1 Navigation and footer

Two-tier header. Black utility bar: Resources, Find a Job, Contact Us, search, country switch (USA / India). Main bar:

- **About Judge**: Leadership, Internal Judge Careers, Awards, Locations, ESG, Technology Partners, Job Seekers
- **IT Consulting**: an AI adoption studio, a named CMS practice, Cloud Migration, Infrastructure and Wireless, Strategic Roadmaps and Delivery, IT and Business Transformation, View more
- **Talent, Staffing, and Executive Search**: IT Staffing, Healthcare Staffing, Direct Hire (with Engineering Staffing beneath), PMaaS (project management as a service), TalentOps, Executive Search, a creative studio, View more
- **Learning Solutions**: AI training and upskilling, Organizational Change Management, Custom Learning, L&D Staffing, Facilitated Events and Bootcamps, View more
- **Industries We Serve**: Aerospace and Defense, BFSI, Government, Healthcare, Life Sciences, Manufacturing and Supply Chain, Technology/Communications/Media, View more

Audience split: the main nav is entirely for buyers. Job seekers get one utility link (Find a Job), a long "Job Seekers" page filed under About, and a persistent chat-style button at the bottom right labelled for candidates. Consultants on assignment get a Timesheets link in the footer and a customer-service email on the Contact page.

Footer: the five nav groups repeated in full, then a legal row: Privacy and Cookie Policy, Timesheets, TIC (health-plan Transparency in Coverage machine-readable files), EEO, CCPA, Accessibility, Sitemap, and "Do Not Sell or Share My Personal Information". Social: Facebook, X, TikTok, LinkedIn, Instagram, email.

### 2.2 Home page (about 560 main words)

1. **Hero**: a short "your partner in X and Y" headline at left in brand blue, a one-sentence descriptor at right naming the three business lines. No button.
2. **Rotating feature panel**: image left, tinted text panel right, cycling through about ten offerings (a retention-focused hiring product, PMaaS, AI adoption studio, AI services, leadership programme, managed capacity, delivery models, healthcare staffing, IT staffing). Each has a three-beat tagline, a short paragraph and "Learn More". One slide opens with a question and a statistic about early attrition.
3. **Proof band**: three figures (Fortune 100 clients, candidate database size, consultants).
4. **Featured Resources**: three case studies and one blog post.
5. **Closing CTA**: mission line and one "Let's connect" button.

Headline pattern: three short imperatives or benefit fragments separated by full stops. Proof on home: 60 of the Fortune 100, 8M+ candidates, 10,000+ consultants, "since 1970" in the logo.

### 2.3 Job seeker side

- **Search** (`/jobs/`): keyword; type checkboxes (Contract, Permanent, Remote); 12 category checkboxes (Accounting and Financial, Administrative, Creative and Marketing, Distribution, Engineering, Executive Search, Healthcare, Information Technology, Legal, Manufacturing, Retail and Supermarket, Scientific and Clinical); country, state, city or ZIP with a distance slider; search by job ID. About 2,100 results. Two paragraphs of introductory copy sit above the search (about 200 words), which is unusual and SEO-driven.
- **Job card**: title, location (or REMOTE), posted date, two-line excerpt, type tag, category tag, pay range with currency and unit.
- **Job detail**: back link, title, Job ID, location, type, category, pay range, posted date, description (intro sentence, Key Responsibilities, Qualifications), then an **inline application form on the same page**: first name, last name, email (required), phone, country, address, city, state, ZIP, resume upload (required). Beneath the form, a consent paragraph covering automated texts and calls. A related-jobs list follows. The description's own text carries the recruiter contact line; an EEO sentence was not visible in the rendered body of the sample.
- **Job Seekers page** (about 1,970 main words, the deepest candidate page of the five): why work with them, a section explaining **how they use AI in recruiting and what it means for candidates**, a named AI "virtual recruiter" with an explicit statement that contact from it is not a scam plus a disclaimer about AI accuracy, a candidate newsletter sign-up, a benefits list for contractors (choice of ACA-compliant medical plans, dental, and more), a third-party star rating from verified job seekers (4.6 from about 2,200), six short resume how-tos, four related articles, and 11 FAQs (is there a fee, are all jobs listed, will my employer know, what happens when my contract ends, do contractors get benefits).
- **Job alerts**: not found as a distinct feature.
- **Visa and sponsorship**: the IT Staffing page has a section on work visa and sponsorship support; the Contact page links to a visa page.

### 2.4 Employer side

- **Engagement models**: contract/temporary, contract-to-hire, direct hire, executive search, managed capacity (teams), PMaaS, managed services, plus consulting and learning as separate lines.
- **IT Staffing page** (about 1,620 main words): intro, three "why" blocks, ten skill areas each with a paragraph and a link (Agile, Software and Web Development, PMO and Business Analysis, Data and Analytics, AI/ML, IT Security and Risk, Digital and Creative, Enterprise Platforms, Network/Telecom/Support, Cloud), delivery-model section, visa support section, seven FAQs aimed at buyers (how long it takes, cost, ROI), a **client star rating (4.9 from 183 verified clients)**, case studies, related resources, "Meet the Team" with named people, closing CTA.
- **Industries**: 10 on the index (the seven in the nav plus Automotive, Media and Entertainment, Semiconductor). The BFSI page runs about 1,270 main words.
- **Process**: the staffing overview describes vetting and a proprietary applicant-tracking system; described in prose, not as numbered steps.
- **Request talent**: the Contact page (about 120 words) routes by audience (Employers, Job Seekers, Consultants, visa questions) with phone and email. The employer form itself did not render for me.

### 2.5 Company side

- **About** (about 2,050 main words): descriptor, mission, vision, six named core values, history, and more.
- **Leadership**: named executives with photos.
- **Locations**: 30+ offices across the U.S., Canada and India.
- **ESG** (about 900 words): environmental initiatives as bullets, social commitments, governance. Honest about being a low-footprint services firm.
- **Awards**: a short paragraph naming the bodies that have recognised them, then a badge list (39 words of text; the rest is images).
- **Corporate Policies**: six document links (Accessibility Conformance, Anti-Bribery, CCPA, Cybersecurity, EEO, GDPR).
- **Internal careers** (about 550 words): culture, growth, mentoring programme, health and wealth benefits.
- **Technology Partners**: a partner page under consulting.
- Privately held; no investor section.

### 2.6 Resources

One filterable library of **595 items**: type (Blogs, Case Studies, News, Videos, White Papers), service (10), industry (15), category (about 37 tags, including Career Advice, Interview Tips, Job Search, Cybersecurity, ERP, named platforms). Sort by newest, oldest, A to Z. Sampled case study: about 620 words, ungated, anonymised client. Sampled blog: about 820 words, ungated. No salary guide found.

### 2.7 Compliance and legal surface

- Footer legal row with EEO, CCPA and Accessibility as separate links (all to the Corporate Policies page of documents), "Do Not Sell or Share", Privacy and Cookies Policy (about 5,000 words), TIC link.
- SMS and call consent wording directly under the application form.
- AI-in-recruiting disclosure and a "this is not a scam" note about their AI recruiter on the Job Seekers page. No standalone fraud-warning page found.
- Pay ranges on every job card and detail sampled.
- E-Verify: not mentioned on any page opened.

### 2.8 Depth measures

- The HTML sitemap is about 480 words of links: on the order of 90 to 110 marketing pages, plus 595 resources and about 2,100 jobs.
- Home about 560 words; service page 1,400 to 1,950; industry page about 1,270; About about 2,050; Job Seekers about 1,970.
- Job categories: 12. Industries: 10. IT skill areas: 10.

### 2.9 Visual and tonal style

White background, royal blue headings, black utility bar, pale periwinkle panels. One grotesque sans throughout at regular weight, generous sizes, outlined pill buttons. Imagery is abstract light-trail and technology photography on the home page with team photography deeper in. A vintage script logo carrying the founding year contrasts with the modern layout and quietly signals tenure. Low motion beyond the rotating panel. Tone: plain, explanatory, long-form; pages read like well-structured articles.

### 2.10 What a much smaller firm could take

- Long, structured service pages with buyer FAQs. Depth of explanation is free and signals competence.
- The candidate FAQ list (fees, confidentiality, what happens when a contract ends, benefits) answers real anxieties and costs nothing.
- An honest "how we use AI in recruiting" statement, and a clear "how to tell a message is really from us" note.
- Inline application on the job page with only two required fields plus resume.
- A footer legal row that names EEO, CCPA and Accessibility separately.
- A single filterable resources library, even with 10 items, designed to grow.
- Only at their size: Fortune 100 counts, 8M-candidate database, verified-review volumes in the thousands, three business lines with separate nav groups.

---

## 3. Hays US (hays.com/en-US)

**Pages opened:** `/en-US`, `/jobs`, `/job-search?q=developer`, `/job-detail/software-developer-(e3)-florida_1187271`, `/jobs/contractors`, `/jobs/why-hays`, `/jobs/job-alerts`, `/account/submit-resume`, `/recruitment`, `/recruitment/why-hays`, `/recruitment-services/temporary-contract-staffing`, `/workforce-solutions/sow-management`, `/project-services`, `/recruitment/technology`, `/recruitment/industries-professions`, `/insights`, `/insights/case-studies`, `/insights/case-studies/11-expert-roles-filled-in-2-months-…`, `/salary-guides`, `/salary-guide/calculator`, `/about-us`, `/about-us/diversity-equity-inclusion-promise`, `/careers`, `/contact-us`, `/site-help`, `/sitemap`, `/legal/phishing-scams`, `/legal/california-privacy-notices`, `/legal/accessibility`.

### 3.1 Navigation and footer

Utility row: region and language selector (about 25 country sites), Contact Us, Login/Register. Four top-level items:

- **Jobseekers**: Overview, Job Search, Permanent Roles, Temporary Roles, Contract Roles (pre-filtered searches), Submit Resume, Why Hays, Contractor Hub; two promoted downloads (a jobseeker toolkit and an interview guide)
- **Employers**: Overview; Why Hays (Case Studies, Testimonials); Recruitment Services (Permanent Recruitment, Temporary and Contract Staffing); Workforce Solutions (MSP, Contractor Management Outsourcing, RPO, Direct Sourcing, Statement of Work, VMS, Total Workforce Solutions, Worker Resource Tracking); Project Services; Industries and Professions (Accounting and Finance, Construction and Property, Engineering, Human Resources, Life Sciences, Technology)
- **Insights**: Overview, Career Advice, Hiring Advice, Salary Guides, Salary Checker, Featured Reports (four named), Services Guides (three named)
- **About Us**: Overview, Our Leaders, DE&I Promise, parent company site, Work for Hays (Life at Hays, What we Offer, internal roles)

Audience split: the cleanest of the five. The first two nav words are the two audiences. Contractors get their own hub under Jobseekers. A logged-in account ("My Hays") holds saved jobs, alerts and applications.

Footer: four short columns mirroring the nav (four links each), then a legal row of eleven: Accessibility, Disclaimer, Privacy Policy, Cookies Policy, Terms of Use, Do Not Sell My Personal Information, **Phishing Scams**, Sitemap, Site help/FAQs, Media Center, Contact Us, plus Cookie Preferences. LinkedIn and Instagram only.

### 3.2 Home page (about 590 words including nav)

1. **Hero**: dark navy panel, brand name then a value proposition as the H1, one supporting sentence, one button to contact; photograph of colleagues at right.
2. **Positioning block**: headline with the second half in italics, three short paragraphs naming the six specialisms.
3. **Two-slide audience carousel**: one slide for job seekers (find a job), one for employers (discover services).
4. **Services**: three cards (talent resourcing, workforce solutions, project services) with child links.
5. **One client testimonial** with name, title and company.
6. **Insights** teaser.

Proof on home: essentially none in numbers. One named testimonial. Hays US is small relative to its global parent (the Contact page says nine U.S. offices) and the U.S. site leans on specialism and insight rather than U.S. scale. This is the most useful model for a firm that cannot quote large numbers.

### 3.3 Job seeker side

- **Jobs landing** (`/jobs`): search box with keyword, location and three job-type checkboxes (Contracting, Permanent, Temporary); then copy on why professionals choose them.
- **Search results**: keyword and location; filters for Pay, Job Type, Distance, Industry (URL parameters also show specialism, sub-specialism, flexible-working type and pay type); sort by relevance, date, title; 20 per page; "Get alerts for this search"; "View Saved Jobs". 161 results for "developer".
- **Job card**: title, location, pay (free text, sometimes including bonus and benefits), date.
- **Job detail**: summary panel (Location, Profession, Industry, Pay, Closing date), share, then description in a consistent order: a one-line title-type-city-pay summary; a **pay-transparency sentence** explaining that final pay depends on qualifications and experience; a **work-authorisation sentence** (must be authorised, sponsorship not available); "Our client is seeking…"; Role Description; Skills and Requirements; Benefits/Other Compensation; a "Why Hays?" paragraph on what working with their recruiter is like; a pointer to career advice; an **EEO and inclusion paragraph**; a **reasonable-accommodation paragraph**; a drug-testing note. Two apply buttons: apply with the site, apply with LinkedIn. Recommended jobs follow.
- **Job alerts** (`/jobs/job-alerts`): explained in four steps; alerts are created from a search result and confirmed by email.
- **Submit resume**: first name, last name, email, resume upload (local drive, Google Drive, Dropbox), specialism dropdown, office dropdown, privacy consent.
- **Contractor Hub** (about 720 words): why contractors use them, a comparison against other agencies as four points, a four-step matching process (qualification review, consultation interview, client matching, contract), contractor career advice, rate benchmarking.
- **Career advice**: large. The Insights hub rendered about 9,600 words of listing, filterable by audience (career advice versus hiring advice).

### 3.4 Employer side

- **Engagement models**: permanent recruitment, temporary and contract staffing, MSP, contractor management outsourcing (payrolling of client-sourced contractors), RPO, direct sourcing, SOW management, VMS, total workforce solutions, worker resource tracking, project services.
- **Service page template** (temp and contract, about 700 words): H1, one-line tagline, "Get in touch"; "what you need to know" intro; three benefit cards in a carousel; six specialism links; an enquiry section; five FAQs (how it works, when to use it, how fast, how compliance and misclassification are handled, cross-border hiring); closing band.
- **SOW page** (about 940 words): frames the problem (fragmented spend, misclassification risk), then benefits.
- **Technology page** (about 780 words): why, expertise, then a taxonomy of sub-specialisms in groups: Data and AI; Cloud and Infrastructure; ERP and CRM (five named platforms); Project Delivery, Change and Technology Leadership; Cyber Security, Governance and Risk; and more.
- **Industries and professions**: six specialisms; each has its own page.
- **Process**: described as understanding the brief, tailored assessment, technology-assisted matching. Compliance and misclassification get explicit FAQ answers.
- **Request talent**: "Let us help you hire" section on service pages; the form fields did not render for me.

### 3.5 Company side

- **About** (about 1,100 words including nav): who they are, split by audience, expertise, purpose.
- **Our Leaders**, **DE&I Promise** (about 590 words, written as "we believe / we will" statements), link out to the listed parent's corporate site for investor information.
- **Work for Hays** (about 1,080 words): what sets them apart, offer, life at the firm, learning, hiring process and FAQs, employee voices.
- **Media Center** in the footer.
- **Locations**: office finder; nine U.S. offices stated.

### 3.6 Resources

- **Salary and Hiring Trends Guide**: annual, with an archive of prior years; download is behind a "get the guide" step (gated, not opened).
- **Salary Checker**: an interactive calculator by role and location.
- **Featured reports and service guides**: about seven named, gated.
- **Insights hub**: articles split by audience.
- **Case studies**: grouped by solution (permanent/contract, MSP, RPO); titles lead with a number (hires made, days taken, fill rate). Sampled case study about 640 words including nav, ungated.
- **Site help / FAQs**: three groups (website, job seeker, organisation).

### 3.7 Compliance and legal surface

The strongest of the five.

- **Phishing Scams** page (about 760 words) linked from every footer: what job scams look like, warning signs, what the firm will never do, how to report.
- **California Privacy Notices** page: a notice for non-employees and a rights-request form, with a customer-service phone and email.
- **Accessibility statement** (about 490 words): cites WCAG 2.2 and EN 301 549, lists what is supported, admits known gaps.
- EEO, reasonable-accommodation, pay-transparency and work-authorisation sentences inside every job description sampled.
- Disclaimer, Privacy Policy, Cookies Policy, Terms of Use, cookie-consent modal with a "required only" option.
- E-Verify: not mentioned on any page opened.

### 3.8 Depth measures

- Sitemap page about 500 words of links: roughly 70 to 90 U.S. marketing pages, plus a large insights library.
- Home about 590; service page 700 to 940; specialism page about 780; About about 1,100 (all including nav, so body copy is perhaps 150 to 200 words less).
- Specialisms: 6. Technology sub-specialisms: about 20 across five groups. Job types: 3.

### 3.9 Visual and tonal style

Deep navy with a bright mid-blue for buttons, white content areas. One contemporary sans family; headings in semibold with **one phrase per headline set in italics** as a signature device. People photography, candid and diverse, in workplace settings. Carousels are used heavily for benefit cards. Low motion. Tone: measured, British-inflected plain English, insight-led; talks about "specialist talent" and "going beyond the brief" rather than about its own size.

### 3.10 What a much smaller firm could take

- Lead with specialism and insight, not scale. Their U.S. home page carries no numbers and still reads as credible.
- The job-description skeleton: summary line, pay-transparency sentence, work-authorisation sentence, role, requirements, benefits, EEO, accommodation.
- A phishing/scam page in the footer and an accessibility statement that admits gaps.
- A contractor page with a four-step "how we match you" and a plain comparison.
- Buyer FAQs on each service page that address compliance and misclassification.
- Case-study titles that lead with one true number.
- Only at their size: annual salary survey with thousands of respondents, salary calculator, MSP/VMS/RPO suite, 25-country selector, account portal with saved jobs.

---

## 4. Experis, the ManpowerGroup IT brand (experis.com)

**Pages opened:** `/`, `/en/for-businesses`, `/en/for-businesses/services/staffing-services`, `/en/for-businesses/services/professional-services`, `/en/for-businesses/expertise`, `/en/for-businesses/expertise/software-and-cloud-engineering`, `/en/for-job-seekers`, `/en/for-job-seekers/working-with-experis`, `/en/for-job-seekers/experis-academy`, `/en/search?page=1&searchKeyword=IT`, `/en/job/416853/…`, `/en/all-jobs`, `/en/industries`, `/en/industries/financial-services-and-insurance`, `/en/insights`, `/en/insights/articles/5-tech-tips-for-your-job-search`, `/en/tech-talent-outlook`, `/en/cio-outlook`, `/en/about-us`, `/en/about-us/leadership`, `/en/about-us/social-responsibilty`, `/en/about-us/corporate-careers`, `/en/about-us/locations`, `/en/about-us/contact-us`, `/en/california-policy`, `/en/accessibility-policy`, `/en/privacy-policy/north-america-privacy-policy`, `/en/terms-conditions`, `/en/sitemap`.

### 4.1 Navigation and footer

- **For Businesses**: AI Services (separate campaign site), Professional Services, Staffing Services, Expertise (Strategy and Transformation; Software and Cloud Engineering; Quality Assurance and Engineering; Data, Analytics and AI; Service Management; DevOps and DevSecOps)
- **For Job Seekers**: Search IT Jobs, Working with Experis, Experis Academy, International Programs
- **Industries**: Healthcare, Technology, Life Sciences, Financial Services and Insurance, Retail and CPG, Public Sector, Video Games
- **Insights**: Tech Talent Outlook, CIO Outlook
- **About Us**: Leadership, Media, Events, Social Responsibility, Corporate Careers, Locations, Contact Us
- Search Jobs (with icon), account icon, Contact Us, locale selector

Audience split: explicit in the first two nav labels and repeated as the two hero buttons. Consultants on assignment get a "Care Hotline" phone number with hours on the Contact page, and Academy training that is described as exclusive to them.

Footer: the five nav groups in full; newsletter sign-up (email, country, postal code, two consent checkboxes); legal row: Terms of Use, Cookie Policy, North America Privacy Policy, Accessibility Policy, California Notice at Collection, View All Jobs, Sitemap; a third-party privacy seal; four social links. A chat widget greets visitors.

### 4.2 Home page (about 515 main words)

1. **Hero**: pastel gradient with glassy 3D shapes echoing the logo mark and a cut-out photo of two people; a one-sentence thesis headline about human ingenuity and technology; one supporting line; **two equal buttons, one per audience**.
2. **Intro**: one-sentence claim of leadership, short paragraph, "Get in Touch".
3. **Services**: three cards (AI, professional, staffing), each a single benefit sentence.
4. **Why us**: three stat tiles (Fortune 500 share, consultants deployed, upskilling courses).
5. **Reach**: a two-sentence headline pairing a U.S. ranking with a country count.
6. **Expertise**: six cards, each with a two-part rhyming-structure tagline ("verb noun, verb noun").
7. **Thought leadership** carousel: three reports with "Get Report".
8. **Case studies**: six cards whose titles lead with a result (users migrated, percentage reduction, dollars saved).
9. **Analyst recognition**: one named analyst ranking, five years running.
10. **Recognition** logos with footnotes for each award's source.
11. **Newsletter**.

Proof: 80% of the Fortune 500, 912,000 consultants deployed annually, 7,000 courses, 75 countries, a top-five U.S. ranking, analyst "Leader" status, ethics and equality awards. These are group-scale claims inherited from the parent.

### 4.3 Job seeker side

- **Search**: keyword ("job title, keyword, or industry") and location or ZIP; filters: sort order, industry, job type; "Create alert for future jobs"; 10 per page; about 2,300 results for "IT". A separate "View All Jobs" page lists every title as plain links (about 8,700 words), an SEO index.
- **Job card**: posted date, title, city and state, industry, job type, two-line excerpt, "view more details".
- **Job detail**: title; reference number, posted date, job type, industry; Apply Now, Save, Share; then description in a fixed house template: an opening sentence ("Our client, a [type of organisation], is seeking a [role]…"); Job Title; Location; Pay Range; "What's the Job?" (responsibilities); "What's Needed?" (requirements); "What's in it for me?" (benefits of the role); a standard **consultant benefits list** (medical, dental, vision, HSA/FSA, life and disability insurance, 401(k) with match, weekly pay) prefaced by a waiting-period note; a closing call to apply; a boilerplate paragraph about the parent group; a side panel with location map and a consultant testimonial. An EEO sentence was not visible in the rendered text of the sample.
  - Defect worth noting: the live listing sampled still showed unfilled template placeholders in square brackets, and its body title differed from its page title. Templates help consistency but need a publish check.
- **Job alerts**: a modal asking for email, country and postal code.
- **Working with Experis** (about 200 main words): work modes, three benefit headings (compensation, health, training), featured jobs, testimonial.
- **Experis Academy** (about 400 words): free, self-paced training for consultants, with success stories.
- **Career advice**: articles in the Insights hub (sampled job-search article about 640 main words, ungated).

### 4.4 Employer side

- **Engagement models**: Staffing Services = staff augmentation and direct placement. Professional Services = **three clearly defined tiers**: project services (fixed scope, shared risk), managed services (ongoing ownership with SLAs), managed teams (dedicated team, client owns outcomes, vendor manages performance). The one-sentence definition of who owns what in each tier is the clearest explanation of engagement models among the five.
- **Staffing page** (about 370 main words): tagline, a speed claim ("up to 2x faster"), two service blocks, cross-links to professional services and expertise.
- **Practice areas**: six. The Software and Cloud page (about 255 main words) lists sub-services, each with one sentence (architecture design, application development, modernisation, and so on).
- **Industries**: seven, including the unusual Video Games. FS&I page about 200 main words: one paragraph, four specialty labels, a tenure claim.
- **Process**: "AI-driven insights, proven assessment methods and expert recruiters aligned by skill domain"; managing the "entire talent life cycle" from recruitment and onboarding to development. No step diagram.
- **Request-talent form** (Contact page, embedded marketing form): first name, last name, email, company, job title (optional), phone (optional), state/region, country, postal code (optional), then **intent checkboxes**: looking for work; hiring permanent technology talent; hiring contractors/consultants; outsourcing a project or managed service; AI services; legal or privacy concern; additional information. One form routes every audience.

### 4.5 Company side

- **About** (about 520 main words): "we invest in your outcomes" framing, three stat tiles, reach, awards.
- **Leadership**: long page (about 1,900 words with bios).
- **Media**, **Events**.
- **Social Responsibility** (about 170 main words): parent-group sustainability position and UN goals, linking out.
- **Corporate Careers** (about 140 main words): four reasons, testimonial.
- **Locations**: branch finder with address, phone and hours; some states are served by a "virtual team" and say so.
- **Parent**: the group name sits under the logo, in job boilerplate (with its stock ticker) and in all legal pages.

### 4.6 Resources

- **Tech Talent Outlook**: a quarterly employer survey (stated as 4,000+ employers in 42 countries) with a U.S. net hiring figure; summary on page, report download.
- **CIO Outlook**: annual, stated as nearly 2,000 technology leaders; campaign page.
- **Insights hub**: filter by content type, topic, subtopic; several articles a week with question-form titles.
- **Case studies**: result-led titles; listed on home and the hub.
- No salary guide found on the U.S. site.

### 4.7 Compliance and legal surface

- **California Notice at Collection** for applicants (about 1,190 main words), linked in the footer by name.
- **Accessibility Policy** (about 170 main words; cites WCAG 2.0).
- North America Privacy Policy, Cookie Policy, Terms (about 3,400 words).
- Legal or privacy concern as an option in the contact form.
- Pay range in job descriptions; benefits eligibility wording.
- Not found on pages opened: a dedicated fraud/scam warning page, an EEO statement in the job body, E-Verify.

### 4.8 Depth measures

- Sitemap suggests roughly 60 to 80 marketing pages, plus insights and about 2,300 jobs.
- Home about 515; service page about 370; practice page about 255; industry page about 200; About about 520 (main words). **Pages are short.** Breadth and proof carry the site, not long copy.
- Practice areas: 6. Industries: 7. Job types: contract and permanent. Job industries: a filter list (Technology and IT; Creative, Media and Entertainment; Science and Research; and others).

### 4.9 Visual and tonal style

The most "tech brand" of the five: lavender-to-sky-blue gradients, translucent 3D capsule shapes, electric-blue pill buttons, an orange chat button. One neo-grotesque sans, bold headings. Cut-out people photography over illustration. Airy, low density, card-based. Tone: upbeat, short declaratives, paired-verb taglines, casual question headings in job posts.

### 4.10 What a much smaller firm could take

- Two equal hero buttons, one per audience.
- One-sentence definitions of each engagement model that say who owns the outcome.
- A fixed job-post template with plain question headings and a standard benefits block, with a publish check.
- A single contact form with intent checkboxes instead of several forms.
- Short pages are acceptable if each one says one clear thing; not every page needs 1,500 words.
- Footnoting the source of every award or ranking shown.
- Honest "served virtually" wording for locations without an office.
- Only at their size: Fortune 500 percentages, analyst rankings, a proprietary quarterly survey, a 7,000-course academy, the parent's name as borrowed credibility.

---

## 5. Beacon Hill, technologies division (bhsg.com; beaconhillstaffing.com redirects here)

**Pages opened:** `/`, `/bh-technologies`, `/bh-technologies/digital-creative`, `/onebeacon`, `/professional-services`, `/our-services/staff-augmentation`, `/our-services/contract-to-hire`, `/our-services/direct-hire`, `/partner-with-us`, `/why-partner-with-beacon-hill`, `/who-we-are`, `/history`, `/leadership`, `/locations`, `/locations/alpharetta`, `/employee-impact-committee`, `/careers`, `/news`, `/industry-insights`, two insight items, `/beacon-hill-market-intelligence`, `/jobs/`, `/jobs/job-search/?_categories=technology`, one job detail, `/jobs/submit-resume/`, `/meet-your-recruiters`, `/useful-links`, `/role/process-engineering`, `/bhsg-warns-job-seekers-of-impersonation-scam`, `/privacy-policy`, `/trademarks-and-legal-statement`, plus the XML sitemap index. One FAQ URL returned a server error.

### 5.1 Navigation and footer

Two-row header. Top row: Locations, Careers, **Active Clients and Consultants** (dropdown), and an outlined "Partner With Us" button. Main row, four menus whose labels are verb phrases addressed to the reader:

- **About Beacon Hill Solutions Group**: Who We Are, Why Beacon Hill, Leadership, Locations, Industry Insights, News, History, Employee IMPACT Committee, Market Intelligence; then the eight divisions (Associates, Financial, Government Services, HR, Legal, Life Sciences, Technologies, OneBeacon)
- **Hire Expert Talent**: Staff Augmentation, Contract to Hire, Direct Hire, Executive Search; then by specialty: Accounting and Finance, Administrative and Professional, Digital and Creative, Federal Subcontracting, Government Services, Healthcare, Human Resources, Legal, Life Sciences, Technology
- **Find Your Next Job**: Search Jobs, Meet Your Recruiters, Submit Your Resume, Internal Careers; then ten category shortcuts into the search
- **Optimize Your Business With Professional Services**: Professional Services and Consulting, Specialized Consulting Practices, Technology Consulting and Services, OneBeacon Workforce Solutions, Life Sciences Consulting, Legal Managed Review, Global Talent Services and Onshore Consulting, Financial Consulting
- **Active Clients and Consultants**: consultant Timesheets and Useful Links; client Approve Timesheets, ePay Client Portal, Terms and Conditions

Audience split: the only site of the five with **three explicit lanes**: hire, find a job, and a utility menu for people already working with them (both sides).

Footer: corporate address and phone; Our Divisions; About; **For Consultants** (Timesheets, Employee Benefits, Employee Downloads, Secure File Exchange, Unemployment Filing, Paid Sick Leave); **For Clients** (Approve Timesheets, Terms and Conditions, ePay portal); a bottom row with Resources for Current Contractors, Submit a Resume, Trademarks and Legal Statement, Privacy Policy, Cookie Policy, Site Pages, Site Search, Cookie Information; social links plus three **third-party review profiles** (employer-review and client-satisfaction sites).

### 5.2 Home page (about 950 main words)

1. **Hero**: navy field with a halftone dot burst and a cut-out photo of four people shaking hands; a full-sentence H1 claiming to be among the largest, then a three-word alliterative slogan in very large serif; a paragraph that explicitly pairs **institutional scale with boutique care**; "Get to know us"; three stat tiles (internal experts, repeat-client share among top customers, consultants deployed daily).
2. **Staffing and Recruitment Services**: four one-sentence benefits, button.
3. **Professional Services and Consulting**: four one-sentence points, button.
4. **Client Success** x3: each a case-study teaser with a client quote attributed by title and company type (not name). One headline is built from two numbers.
5. **Job seeker band**: open-position count, search button, and a **scam alert link** directly beneath.
6. **Solutions-driven** band and an **internal careers** band.
7. **Recent News and Insights**: five cards labelled by type.
8. **Closing CTA**.
9. **Explore Our Divisions**: eight cards with one-line descriptions.
10. **Nationwide reach**: office count and button.

Proof: $1B+ revenue descriptor, 1,500+ internal staff, 98% of top-500 customers repeat, 8,000 consultants daily, 60+ offices, 1,000+ open jobs, local business-journal rankings in the news feed. The "big firm, boutique feel" message is the direct answer to how a non-giant presents itself.

### 5.3 Job seeker side

- **Jobs landing** (`/jobs/`, about 1,090 words): search, ten industry tiles, latest jobs, "what we offer" (health package, HSAs, 401(k), payroll and benefits administration, travel discounts), recruiter-partnership copy, a carousel of **recently placed candidates** (first name and initial), a quarterly newsletter sign-up, and a five-step "How We Hire".
- **Search**: keyword, city or state; **faceted filters with live counts**: Remote (yes/no), State, Job Category, Job Sub Category (for technology: IT Project Management, Applications, Infrastructure, Software Development and Engineering, IT Support, and five more), Skill Sets and Industry Specialties, Role Type (Permanent/Contract), Contract Type (Temporary/Contract, Direct, Full-Time, Temp to Hire, Part-Time), Schedule. About 1,010 jobs, 92 in technology. The richest filter set of the five.
- **Job card**: title, city and state (with REMOTE flag), contract type and schedule, pay with unit, posted date, "Details and Apply".
- **Job detail**: breadcrumb, title, location, contract type, pay, posted date, Job ID, Apply Now; "About the Role" (must have, nice to have, responsibilities); a line giving the local office phone number; second apply prompt; "Explore Similar Roles" with counts (same category, same state, remote, all); **weekly job-alert sign-up**; share links; other jobs; three **dated candidate testimonials** from a review service; then an **EEO statement** naming individuals with disabilities and protected veterans, and a company boilerplate. Apply form (modal): name, email, phone, resume upload, additional details, portfolio link, and a **yes/no choice about completing a voluntary self-identification form**.
- **Submit resume**: name, email, phone, resume (file types and size limit stated), primary field of interest, other fields (checkboxes), nearest office, portfolio link.
- **Meet Your Recruiters** (about 980 words): three stats, how a recruiter supports the search step by step.
- **Resources for current contractors** (`/useful-links`, about 440 words): a genuine operations page. Timesheet deadline stated to the hour and day, timesheet system link, benefits guide and ACA eligibility downloads for the plan year, required notices, who to contact for assignment, payroll or benefits questions, unemployment filing by state, paid sick leave information, FAQs, secure file exchange.
- **Scam warning** (about 900 words): a letter to the community explaining impersonation, listing the only legitimate email domains, what recruiters will always and never do, and how to report. Also echoed as a banner line on that page and a link on the home page.

### 5.4 Employer side

- **Engagement models**: staff augmentation (temporary/contract), contract to hire, direct hire, executive search; within the technology division also consulting and advisory, managed services, project execution, integrated teams, federal subcontracting, global/onshore delivery; a separate brand for MSP/VMS/RPO programmes.
- **Service pages** (700 to 850 main words each): a benefits-led explainer in second person with plain subheads (flexibility, budget, quality, risk), then the divisions that deliver it.
- **Technologies division page** (about 2,900 main words, the longest page in this set): two-sentence headline; nine capability anchors (AI and ML, Application Services, Data and Analytics, Digital Strategy, Cloud Services, Infrastructure, Organizational Development and Change Management, Platform Services, Security); eight industries each with a four-word outcome phrase; then **eight engagement models, each with a paragraph and four or five bullets**; a staff-augmentation block that names role-specific technical screening and **identity-verification and fraud-prevention controls**; "Proven Performance at Scale" stats (a top-ten U.S. IT staffing ranking with year, consultants deployed annually, years in business, locations); named division leadership; five featured case studies; the enquiry form; cross-links to other divisions.
- **Role pages** (`/role/…`): the XML sitemap lists 16 pages of 50 role URLs (up to about 800). The sampled one (about 890 main words) has a one-paragraph definition, "Request Talent", related roles, a job-seeker cross-link, "why partner" points and FAQs. A further 56 sitemap pages of individual FAQ URLs exist (up to about 2,800). This is programmatic, role-level SEO at a scale a small firm should not imitate, but the page shape is instructive.
- **Location pages**: each office has a page with a local headline, hire/jobs split, an "About the Office" paragraph and a services list (sampled: about 320 main words).
- **Process**: the "How We Hire" five steps for candidates; for clients, qualification of both role and consultant, employer-of-record responsibilities, compliance and audit-readiness.
- **Request-talent form** (`/partner-with-us`): first name, last name, business email, company, job title, phone; service required (radio: staff augmentation; direct hire or executive search; consulting and services; federal subcontracting; other); specialty needed (dropdown of ten); office location (state); free text with a prompt suggesting what to include (roles, skills, timeline); marketing-consent checkbox. Above the form, two redirects: job seekers to the job search, would-be vendors to a separate form.

### 5.5 Company side

- **Who We Are** (about 560 words): founding principles (four named values), investment, growth.
- **History**: a year-by-year timeline with milestones and awards per year.
- **Leadership** (about 1,560 words): filterable by division, with a board.
- **Locations**: 60+ offices indexed by state, each with its own page.
- **Employee IMPACT Committee** (about 1,190 words): the inclusion and employee-resource-network page, with objective, structure and networks.
- **News**: 532 items filterable by division; mostly office openings, local rankings and workplace awards.
- **Careers** (about 1,430 words): a branded internal-recruiting slogan, a CEO letter, early-career and experienced tracks, uncapped commission.
- **Why Partner**: four traits; repeatedly says "privately held" as a reason it can move quickly and act in clients' interests.
- **Trademarks and Legal Statement**: a long list of registered marks.

### 5.6 Resources

- **Industry Insights**: 694 items; filters for division (10), audience (Job Seekers, Employers, Employees), and type (Articles, Infographics, White Papers, Videos, Case Studies, Ebooks). Sampled article about 840 words; sampled case study about 400 words. Ungated.
- **Monthly employment report** as a recurring article series.
- **Market Intelligence** page: wage and job-change figures and a monthly statistics report going back years; one gated report.
- Quarterly job-seeker newsletter.

### 5.7 Compliance and legal surface

- EEO statement on every job page, with veterans and disability wording; voluntary self-identification option in the apply form.
- Impersonation-scam warning page, linked from the home page.
- Consultant pages for paid sick leave, unemployment filing, ACA eligibility and benefits notices.
- Client Terms and Conditions published.
- Privacy Policy (short, about 300 words, mostly about analytics), Cookie Policy, consent manager, a third-party accessibility widget.
- Pay shown on most job cards (some "NA", and a few with obviously mis-entered units).
- Not found on pages opened: E-Verify, a named California notice, a written accessibility statement.

### 5.8 Depth measures

- XML sitemap index: 1 homepage, 7 divisions, 16 division sub-pages, 8 industry sitemaps, about 800 role pages, about 2,800 FAQ pages, 14 pages of resources, 11 pages of news, 6 of leadership, 60+ locations. Excluding programmatic pages, roughly 120 to 150 hand-built pages.
- Home about 950; service page 700 to 850; division page about 2,900; role page about 890; location page about 320.
- Job categories: 10, with about 10 technology sub-categories. Industries on the technology page: 8. Specialties in the enquiry form: 10.

### 5.9 Visual and tonal style

Traditional corporate: navy and white with a brighter blue, a high-contrast serif for display, a clean geometric sans for body and nav, upper-case outlined buttons with letter-spacing. Posed, suited people photography with a halftone graphic motif. Dense and long; pages scroll a lot. Little motion. Tone: assured, relationship-first, a little formal; makes a virtue of being privately held and locally present.

### 5.10 What a much smaller firm could take

- The third lane: a utility area for consultants and clients already engaged (timesheets, pay schedule, benefits documents, who to call). This is operational content a small firm already has, and it signals a functioning back office better than any stat.
- The "boutique care" half of their positioning, stated without the scale half.
- A dated scam notice listing the only legitimate email domains.
- EEO statement and voluntary self-identification in the apply flow.
- A five-step "how we hire" for candidates, and an enquiry form whose free-text prompt tells the buyer what to include.
- Engagement models each explained with a paragraph and four bullets on one page.
- Honest filter facets with counts, even if counts are small.
- Linking to third-party review profiles only where genuine reviews exist.
- Only at their size: 60 office pages, 800 role pages, revenue and ranking claims, eight divisions, a monthly proprietary statistics series.

---

## Cross-firm comparison

| | Collabera | Judge Group | Hays US | Experis | Beacon Hill |
|---|---|---|---|---|---|
| **1. Nav and audience split** | 5 menus by solution/industry; two-link audience bar on top; consultant login in footer only | 5 buyer menus; job seekers via utility link and one long page; timesheets in footer | 4 menus: Jobseekers, Employers, Insights, About; contractor hub; account login | 5 menus: For Businesses, For Job Seekers, Industries, Insights, About; care hotline for consultants | 4 verb-phrase menus plus a dedicated "Active Clients and Consultants" menu; three lanes |
| **2. Home page** | ~550 words; slogan hero, no CTA; 6 stat counters; office list | ~560 words; partner headline; rotating 10-offer panel; 3 stats; resources | ~590 words; value-prop hero, one CTA; no numbers; one named testimonial | ~515 words; thesis headline; two audience buttons; stats, analyst rank, award logos | ~950 words; scale-plus-boutique hero; 3 stats; 3 case studies; scam link; 8 divisions |
| **3. Job seeker side** | 2 filters; card shows type, pay, skill tags; detail has job code, end date, named recruiter; visa help page; no alerts | Type, 12 categories, location radius, job ID; inline apply form; 11 candidate FAQs; AI-use disclosure; benefits list | Pay, type, distance, industry filters; alerts; saved jobs; detail has pay-transparency, authorisation, EEO, accommodation text; contractor hub | Industry and type filters; alerts; fixed question-heading template; standard benefits block; free academy | 8 facets with counts incl. remote and sub-category; weekly alerts; EEO and self-ID; contractor operations page; recruiter page |
| **4. Employer side** | Contract, direct, exec search, RPO, managed talent/teams; sells by model and industry; 7-field form | Contract, C2H, direct, exec search, managed capacity, PMaaS; 10 IT skill areas; buyer FAQs; client star rating | Perm, temp/contract, MSP, CMO, RPO, SOW, VMS, direct sourcing; tech taxonomy of ~20 sub-specialisms | Staff aug, direct placement; project / managed services / managed teams defined by who owns outcome; one form with intent checkboxes | Staff aug, C2H, direct, exec search, consulting, managed, project, integrated teams, federal; 9 tech capabilities; detailed form |
| **5. Company side** | About, D&I (MBE), CSR with figures, events, careers tracks; no leadership page | About with mission/values, leadership, awards, 30+ locations, ESG, policies, internal careers | About, leaders, DE&I promise, parent link, careers, media centre; 9 U.S. offices | About, leadership, media, events, social responsibility, careers, branch finder; parent named everywhere | Who we are, history timeline, leadership by division, 60+ office pages, inclusion committee, 532 news items, careers |
| **6. Resources** | Branded blog, events; no guide or case library | One library of 595 items, 4 filter axes; case studies ~620 words, blogs ~820; ungated | Annual salary guide (gated), salary checker, reports, guides, case studies, large advice hub | Quarterly talent survey, annual CIO report, weekly articles, result-led case studies | 694 insights, 6 types, audience filter; monthly employment report; market statistics; newsletter |
| **7. Compliance surface** | Privacy, terms, LCA posting; no EEO, fraud or accessibility page found | EEO, CCPA, accessibility as policy documents; SMS consent; AI disclosure; TIC | Phishing page, CA notices, accessibility statement, EEO and accommodation in jobs; strongest | CA notice at collection, accessibility policy, regional privacy; no fraud page found | EEO on jobs, self-ID, scam letter, sick-leave and unemployment pages, client T&Cs; short privacy policy |
| **8. Depth** | ~30-35 pages; service ~370-490 words; 5 industries | ~90-110 pages; service ~1,400-1,950; 10 industries; 12 job categories | ~70-90 pages; service ~700-940 (with nav); 6 specialisms | ~60-80 pages; service ~370; 6 practices; 7 industries | ~120-150 hand-built plus ~3,600 programmatic; division page ~2,900; 10 job categories |
| **9. Visual and tone** | Dark hero, teal and gold, serif-italic flourishes, abstract imagery; slogan-led | White and royal blue, one grotesque, abstract tech imagery, heritage logo; explanatory | Navy and bright blue, italic phrase in headlines, candid people photos; measured | Pastel gradients, 3D shapes, electric-blue pills, cut-out people; upbeat | Navy, display serif, posed corporate photos, halftone motif; formal, relationship-first |
| **10. Transferable to a small firm** | Uniform service template; recruiter on every job; visa page | Long explanatory pages; candidate FAQs; AI-use statement; inline apply | Specialism over scale; job-post skeleton; scam and accessibility pages | Two-button hero; outcome-ownership definitions; one routed form | Consultant/client utility lane; boutique positioning; scam notice; EEO and self-ID |

## Common patterns across all five

1. **Two audiences are addressed from the first screen.** Every site gives employers and job seekers a visible, labelled path in the header or hero. Three of the five also give people already on assignment somewhere to go (a menu, a hotline, or at least a timesheet link).
2. **Engagement models are named in the same vocabulary.** Contract or staff augmentation, contract-to-hire, direct hire, and at least one managed or project-based model appear on every site, usually as the first thing under the employer menu.
3. **Industries get their own pages.** Between five and ten each, with financial services, healthcare/life sciences and technology on every list.
4. **A live, searchable job board with pay shown.** All five expose real openings with keyword and location search, an engagement-type label, a job ID or reference, and a pay range or rate on most postings.
5. **A resume drop-off separate from applying to a job.** Each has a "submit your resume" or talent-network form of roughly five to eight fields with a file upload.
6. **Proof is a short row of numbers plus third-party validation.** Tenure, client counts, candidate or consultant counts and office counts, backed by rankings, awards, certifications or review-site ratings. Client names are almost never shown; case studies and testimonials are attributed by role and company type.
7. **Buyer-facing FAQs and repeated enquiry CTAs.** Service pages end in a form or a "talk to us" button; four of five add an FAQ accordion on service pages.
8. **An about cluster and an insights area exist regardless of size.** Every site has about, careers-at-the-firm, an inclusion or responsibility page, locations, and a blog or insights hub with ungated articles; the larger ones add gated flagship reports.

Also common but not universal: a California privacy notice (four of five); EEO text on the job page (two of five clearly, policy documents on a third); a fraud warning for job seekers (three of five in some form); job alerts (three of five). **E-Verify was not mentioned on any page opened at any of the five.**

## Where they differ, and the three most distinctive ideas

- **Copy depth varies by a factor of five** (Experis about 370 words per service page, Judge up to 1,950) with no visible loss of credibility at the short end. Structure and specificity matter more than length.
- **Compliance surface varies widely.** Hays and Beacon Hill put candidate protection in front of the reader; Collabera barely has any.

Most distinctive ideas:

1. **Beacon Hill's third lane for active consultants and clients**, with real operating detail (timesheet cut-off, pay and benefits documents, who to call). It proves a working back office, which is exactly what a client's vendor-management team and a prospective consultant both want to know, and it requires no scale.
2. **Hays's compliance-forward job description and footer**: every posting carries pay-transparency, work-authorisation, EEO and accommodation sentences, and the footer links a scam-awareness page and an accessibility statement that admits gaps. Trust is built from candour rather than numbers.
3. **Judge's candidate-side transparency about AI and process**: a plain statement of how AI is used in screening, a note on how to tell a genuine automated contact from a scam, and eleven candidate FAQs that answer the awkward questions (fees, confidentiality, end of contract, benefits).

Honourable mentions: Experis's one-sentence definitions of who owns the outcome in each engagement model; Collabera's visa-support page with a month-by-month timeline and a named recruiter with an email on each job.

## Notes for Horizon Softech (rule 9 applies)

- None of the figures above may be reused or approximated. Any Horizon Softech number shown must come from `src/content/company.ts` and be confirmed by the sponsor.
- Items that need a sponsor answer before they can ship: whether the firm is enrolled in E-Verify; any diversity or small-business certification; benefits actually offered to W-2 consultants; visa sponsorship practice; which states' pay-transparency rules apply to posted roles; the legitimate recruiter email domain(s) for a scam notice; the timesheet and payroll process for a consultant resources page.
- Defects seen on these sites to avoid: staging URLs in production navigation, unfilled template placeholders in live job posts, mis-entered pay units, award pages with no text, policy links that resolve to an empty page.
