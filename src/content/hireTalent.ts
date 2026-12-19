import { fromFact } from "@/lib/content";
import { company } from "./company";
import type { EngagementType, FactItem, FaqItem, Fact, Gated, Link, PageMeta, RichText, TitledItem } from "./types";

/**
 * Hire Talent copy: the five employer routes. Copy: docs/copy-v2/hire-talent.md
 * (pages) and docs/copy-v2/system.md ("Request talent form"). PRD:
 * docs/product/prd-hire-talent.md. Engagement models and skill areas live in
 * their own files; process and proof live here.
 *
 * Every `[confirm: ...]` in the copy is a `confirm` note: the block, item or
 * sentence does not render until the note is deleted. Sections the copy leaves
 * undrafted (client types, stories, industries) are not here and do not render.
 * Assumption A5: no visa, W-2, 1099, corp-to-corp or E-Verify text anywhere.
 */

const C2 = "C2: who reads requests and the reply time";
const C6 = "C6: recruiting and screening practice as it is done today";

export const requestTalentHref = "/hire-talent/request-talent";
const requestTalent: Link = { label: "Request talent", href: requestTalentHref };

/** Closing band shared by every Hire Talent page. Phone and email render only once confirmed (C4). */
export const hireTalentClose = {
  id: "close-title",
  /** v3 hatch label over the close band (HS-087). */
  label: "Request talent",
  heading: "Have a role to fill?",
  body: [
    "Tell us the role, the location and the start date. A recruiter will take it from there.",
    fromFact(company.phone, (phone) => ` Phone ${phone.display}.`),
    fromFact(company.email, (email) => ` Email ${email}.`),
  ] satisfies RichText,
  cta: requestTalent,
} as const;

/** v3 FAQ foot line and button, shared by the Hire Talent pages (HS-087). */
export const hireTalentFaqFoot = {
  label: "Questions",
  prompt: "Have a question that is not here? Ask us.",
  link: { label: "Contact us", href: "/contact" } satisfies Link,
} as const;

/* ------------------------------------------------------------------ */
/* Process (generic steps ship now; detailed steps after C6)            */
/* ------------------------------------------------------------------ */

const whatYouGet = "What you get:";

export const process = {
  /** Generic four-step summary: no claim about speed, volume or checks. Ships now. */
  generic: [
    { title: "Brief", body: "You tell us the role, the location and when you need someone to start." },
    { title: "Search", body: "We recruit candidates whose skills and availability fit the role you described." },
    { title: "Shortlist", body: "We put forward the candidates who match, with the reasons, so you can compare them." },
    { title: "Start", body: "You interview and decide. We help arrange the start once you have chosen." },
  ] as readonly TitledItem[],

  /** Detailed six steps for How we work, gated as a whole on C6. */
  detailed: {
    confirm: C6,
    steps: [
      {
        title: "Brief",
        body: "You send the requisition: skills, location, work arrangement, start date and, if you know it, the rate or salary range. We read it and ask for what is missing before we search.",
        note: { label: whatYouGet, text: "A written summary of the role to confirm before the search starts." },
      },
      {
        title: "Search",
        body: "We recruit for the role: people we already know, people who have sent us resumes and new outreach. We look for the skills you named and for people who can start when you need them.",
        note: { label: whatYouGet, text: "Updates if the search is harder than the brief suggested." },
      },
      {
        title: "Screen",
        body: "A recruiter speaks with each candidate about the work they have done, their availability, location and expectations. We check the resume against the requisition and talk through anything that does not match.",
        note: { label: whatYouGet, text: "Only candidates who fit the requisition, not a pile of resumes." },
      },
      {
        title: "Shortlist and interview",
        body: "We put forward the candidates who match, with a short note on why each one fits. We arrange your interviews and gather feedback after each one, so the next round is better aimed.",
        note: { label: whatYouGet, text: "A shortlist with a note on each candidate, and interview scheduling handled." },
      },
      {
        title: "Offer and start",
        body: "You choose and, where relevant, make the offer. We confirm start details in writing with you and the candidate and check that nothing is left open on either side before day one.",
        note: { label: whatYouGet, text: "Confirmed start details for both sides." },
      },
      {
        title: "Stay in touch",
        body: "After the start we check in. For a contract or contract-to-hire assignment we stay available to both you and the consultant. If something is not working, we want to hear it early.",
        note: {
          label: whatYouGet,
          text: [{ value: "A named contact to call.", confirm: "C2 and C15: a named recruiter per requisition" }],
        },
      },
    ] satisfies TitledItem[],
  },
} as const;

/* ------------------------------------------------------------------ */
/* Page 1: /hire-talent                                                 */
/* ------------------------------------------------------------------ */

export const hireTalentOverview = {
  meta: {
    title: "Hire IT Talent: Contract and Direct Hire | Horizon",
    description:
      "Hire IT contractors and permanent staff in the U.S. See how contract, contract-to-hire and direct hire work, then send us your requisition.",
    path: "/hire-talent",
  } satisfies PageMeta,

  eyebrow: "Hire talent",
  h1: "Fill your open IT requisitions with people who can do the work",
  // hs-cmo content review 2026-12-18 (hireTalent.lead).
  lead: "Send us the role. We bring you candidates whose skills fit, on contract, contract-to-hire or direct hire. You interview and decide.",
  cta: requestTalent,
  /** v3 hero index of the section's pages; skill areas only while that page exists (C3). */
  index: {
    label: "In this section",
    links: [
      { label: "Engagement models", href: "/hire-talent/engagement-models" },
      { label: "Skill areas", href: "/hire-talent/skill-areas" },
      { label: "How we work", href: "/hire-talent/how-we-work" },
      { label: "Request talent", href: requestTalentHref },
    ] satisfies Link[],
  },
  secondary: { label: "See engagement models", href: "/hire-talent/engagement-models" } satisfies Link,

  /**
   * Proof strip: no heading, hidden with zero confirmed items. The skill-area
   * count is computed from confirmed areas in the page (C3).
   */
  proof: {
    items: [
      {
        // A typed number, not computed from a date: the sponsor supplies it with the founding year.
        label: "Years in business",
        value: { value: null, confirm: "C8: founding year and years in business" },
      },
      {
        label: "Headquarters",
        value: fromFact(company.headquarters, (address) => `${address.city}, ${address.region}`),
      },
    ] satisfies FactItem[],
    skillAreasLabel: "Skill areas",
  },

  models: {
    id: "models",
    label: "Engagement models",
    heading: "Three ways to hire",
    intro: "Each model is explained in full, including who carries what, on the engagement models page.",
    bestForLabel: "Best for:",
    /** "How {name} works" → /hire-talent/engagement-models#{slug} */
    linkLabel: "How {name} works",
  },

  skills: {
    id: "skill-areas",
    label: "Skill areas",
    heading: "IT skill areas we recruit for",
    intro: "Not every role fits a category. If yours is not here, tell us what you need.",
    rolesLabel: "Typical roles:",
    link: { label: "All skill areas", href: "/hire-talent/skill-areas" } satisfies Link,
  },

  howItWorks: {
    id: "how-it-works",
    label: "How it works",
    heading: "How we fill a role",
    intro: "Four steps from requisition to start date.",
    link: { label: "How we work", href: "/hire-talent/how-we-work" } satisfies Link,
  },

  /**
   * The one service template (hs-cmo content review 2026-12-18, section 2): who it is for, what
   * you have at the end, how we engage, what changes. Built only from facts the site already
   * states; nothing here waits on a confirm.
   */
  template: {
    id: "at-a-glance",
    label: "At a glance",
    heading: "What hiring through us looks like",
    items: [
      {
        label: "Who it is for",
        title: "Hiring managers with an open IT role",
        body: "IT leaders and hiring managers filling contract, contract-to-hire or direct-hire roles on U.S. IT teams.",
      },
      {
        label: "What you have at the end",
        title: "The person you chose, in the role",
        body: "Start details confirmed with you and the candidate before day one.",
      },
      {
        label: "How we engage",
        title: "Contract, contract-to-hire or direct hire",
        body: "One request form covers all three. Choose the model for each role, or tell us you are not sure yet.",
      },
      {
        label: "What changes",
        title: "You decide at each step",
        body: "You see who we put forward and why, and you decide at the end of each step.",
      },
    ],
  },

  notDo: {
    id: "what-we-do-not-do",
    label: "Scope",
    heading: "What we do not do",
    intro: "Knowing where our work ends makes it easier to tell whether we are the right vendor.",
    items: [
      "We do not run managed-service or vendor-management programs for clients.",
      "We do not do executive search.",
      "We do not offer fixed-scope project staffing under a statement of work.",
      { value: "We do not put a candidate forward without the candidate's agreement.", confirm: C6 },
    ] satisfies (string | Fact<string>)[],
  },

  faq: {
    id: "faq",
    heading: "Questions from hiring managers",
    items: [
      {
        question: "How quickly can you send candidates?",
        answer: [
          "It depends on the skill, the location, the rate and how many people are looking for the same profile.",
          {
            value: " After we read your requisition we tell you what we see in the market, before you commit to anything.",
            confirm: "C9: typical time to first shortlist",
          },
        ],
      },
      {
        question: "How do you screen candidates?",
        answer:
          "A recruiter talks with each candidate about the work they have done, checks the resume against your requisition and confirms availability and location. The steps are on the How we work page.",
        confirm: C6,
      },
      {
        question: "Can I convert a contractor to a permanent employee?",
        answer: [
          "Yes. That is what contract-to-hire is for.",
          {
            value:
              " The conversion terms are agreed in writing before the assignment starts, so nobody negotiates them after you have decided you want the person.",
            confirm: "C9: conversion window and any fee",
          },
        ],
      },
      {
        question: "What if the person does not work out?",
        answer: [
          "Tell your Horizon contact as soon as you see a problem.",
          {
            value: " We talk it through with you and decide next steps together.",
            confirm: "C9: replacement or guarantee terms, only if Horizon offers one",
          },
        ],
      },
      {
        question: "Do you work with our vendor management system?",
        answer:
          "Many companies buy contract labor through a vendor management system or an approved supplier list. If yours does, say so on the request form and we will tell you whether we can supply through it before you spend time on candidates.",
        confirm: "C9: whether Horizon supplies through client VMS or MSP programs",
      },
    ] satisfies FaqItem[],
  },

  close: hireTalentClose,
} as const;

/* ------------------------------------------------------------------ */
/* Page 2: /hire-talent/engagement-models                               */
/* ------------------------------------------------------------------ */

/** One comparison row. A row renders only when every cell is confirmed; gated rows are absent, not blank. */
export type ComparisonRow = Gated & {
  label: string;
  cells: Record<EngagementType, string | null>;
};

export const engagementModelsPage = {
  meta: {
    title: "Contract, Contract-to-Hire and Direct Hire | Horizon",
    description:
      "How each hiring model works, who carries what, when to use it and how it starts. Compare contract, contract-to-hire and direct hire.",
    path: "/hire-talent/engagement-models",
  } satisfies PageMeta,

  eyebrow: "Engagement models",
  h1: "Three ways to hire an IT professional",
  // hs-cmo content review 2026-12-18 (hireTalent.models.lead).
  lead: "Three models, one question: how long do you need the person? Here is who does what in each.",

  /** v3 cells: the three models, each linking to its section below (HS-087). */
  models: {
    id: "the-models",
    label: "The models",
    heading: "What each model is",
  },

  /** v3 Prose: how each model runs and who carries what; section ids are the model slugs (Home links to them). */
  detail: { label: "Who does what" },

  comparison: {
    id: "compare",
    label: "Compare",
    heading: "Compare the three models",
    caption: "Comparison of contract, contract-to-hire and direct hire",
    /** Header of the row-label column (screen readers). */
    rowHeader: "Model",
    rows: [
      {
        label: "Best for",
        cells: {
          contract: "Projects, backfills and peaks",
          "contract-to-hire": "Roles you want to try before you hire",
          "direct-hire": "Permanent roles you plan to keep",
        },
      },
      {
        label: "How it starts",
        cells: {
          contract: "Requisition, shortlist, interview, start",
          "contract-to-hire": "Requisition, shortlist, interview, start",
          "direct-hire": "Requisition, shortlist, interviews, offer",
        },
      },
      {
        // The contract cell ("on terms agreed in writing") waits on C9, so the whole row waits.
        label: "Path to a permanent role",
        cells: {
          contract: "Possible, on terms agreed in writing",
          "contract-to-hire": "Built in: you decide when to offer",
          "direct-hire": "Already permanent: the hire is the goal",
        },
        confirm: "C9: conversion from a contract assignment",
      },
      {
        label: "You decide",
        cells: {
          contract: "Who to hire and for how long",
          "contract-to-hire": "Who to hire and whether to convert",
          "direct-hire": "Who to hire and on what offer",
        },
      },
      {
        // No cell copy is drafted on purpose (A5); "Horizon or its partner" is not allowed as a guess.
        label: "Who employs the person",
        cells: { contract: null, "contract-to-hire": null, "direct-hire": null },
        confirm: "C10 and counsel: employment structure for each model (A5)",
      },
      {
        label: "Who runs payroll",
        cells: { contract: null, "contract-to-hire": null, "direct-hire": null },
        confirm: "C10: payroll for each model",
      },
      {
        label: "Typical length",
        cells: { contract: null, "contract-to-hire": null, "direct-hire": null },
        confirm: "C9: typical length of each model",
      },
    ] satisfies ComparisonRow[],
  },

  model: {
    bestForLabel: "Best for",
    howItWorksHeading: "How it works",
    clientCarriesHeading: "What you carry",
    horizonCarriesHeading: "What Horizon carries",
    typicalTimelineLabel: "Typical length",
    termsLabel: "Terms",
    /** "Request {name}" → /hire-talent/request-talent?type={slug} */
    requestLabel: "Request {name}",
  },

  choosing: {
    id: "which-fits",
    label: "Choosing",
    heading: "Which one fits?",
    scenarios: [
      {
        model: "contract",
        text: "You need someone in two weeks for a six-month rollout, and the budget ends with the project.",
      },
      {
        model: "contract-to-hire",
        text: "You are not sure the role will become permanent, and you want to see the person work first.",
      },
      {
        model: "direct-hire",
        text: "You have approved headcount and a salary range, and you want the person to stay.",
      },
    ] satisfies { model: EngagementType; text: string }[],
  },

  faq: {
    id: "faq",
    heading: "Questions about the models",
    items: [
      {
        question: "Can a contract assignment be extended?",
        answer:
          "Usually, when both sides agree and the work continues. Tell us early if you expect to extend so we can check the consultant's availability.",
        confirm: "C9: extension terms",
      },
      {
        question: "What changes if I convert a contractor?",
        answer:
          "The person moves from the assignment to your team as a permanent employee. The terms for that step are written down before the assignment starts.",
        confirm: "C9: conversion terms and any fee",
      },
      {
        question: "How much notice do I give to end an assignment?",
        answer: "Notice terms are agreed in writing before the assignment starts.",
        confirm: "C9: notice terms",
      },
      {
        question: "Can I use more than one model at once?",
        answer:
          "Yes. Many teams use contract for project work and direct hire for roles they plan to keep. One request form covers both; choose the model for each role.",
      },
    ] satisfies FaqItem[],
  },

  close: hireTalentClose,
} as const;

/* ------------------------------------------------------------------ */
/* Page 3: /hire-talent/skill-areas (only with 3+ confirmed areas)      */
/* ------------------------------------------------------------------ */

export const skillAreasPage = {
  meta: {
    title: "IT Skill Areas We Recruit For | Horizon Softech",
    description:
      "The IT skill areas Horizon recruits for and the roles in each. Find your area, then send us your requisition.",
    path: "/hire-talent/skill-areas",
  } satisfies PageMeta,

  eyebrow: "Skill areas",
  h1: "IT skill areas we recruit for",
  lead: "These are the role families we recruit for. Each one lists typical roles, and you can ask for a role that is not on the list.",
  rolesHeading: "Typical roles",
  /** "See open {name} roles" → /jobs?skill={slug}; only when the area has an open job. */
  jobsLinkLabel: "See open {name} roles",

  /** v3 cells of the confirmed areas (HS-087). */
  areas: { id: "areas", label: "Role families", heading: "Role families we recruit for" },

  notListed: {
    id: "not-listed",
    label: "Not listed",
    heading: "Do not see your role?",
    body: "Tell us what you need. If we can recruit for it, we will say so. If we cannot, we will say that too.",
    link: requestTalent,
    /** Second row: the open roles (HS-087). */
    jobsLink: { label: "Browse open IT roles", href: "/jobs" } satisfies Link,
  },

  close: hireTalentClose,
} as const;

/* ------------------------------------------------------------------ */
/* Page 4: /hire-talent/how-we-work                                     */
/* ------------------------------------------------------------------ */

export const howWeWork = {
  meta: {
    title: "How We Fill IT Roles: Our Process | Horizon Softech",
    description:
      "The steps Horizon follows from your requisition to a start date: brief, search, screen, shortlist, offer and follow-up.",
    path: "/hire-talent/how-we-work",
  } satisfies PageMeta,

  eyebrow: "How we work",
  h1: "How we fill an IT role, step by step",
  /** "Six steps" is true only of the detailed process, so that sentence waits on C6 with it. */
  lead: [
    { value: "Six steps, each with something you can check. ", confirm: C6 },
    "If any step is unclear, ask us before you send a requisition.",
  ] satisfies RichText,

  steps: { id: "process", label: "Step by step", heading: "The process" },

  screening: {
    id: "screening",
    label: "Screening",
    heading: "How we screen candidates",
    intro: "Checks differ by role and by client. These are the ones we use.",
    checks: [
      { value: "A conversation with a recruiter about the work the candidate has actually done.", confirm: C6 },
      {
        value: "A check of the resume against your requisition, with questions on anything that does not match.",
        confirm: C6,
      },
      { value: "A technical conversation or assessment, where the role calls for one.", confirm: "C6: technical screening practice" },
      { value: "Reference checks.", confirm: C6 },
      { value: "Confirmation of availability, location and work arrangement.", confirm: C6 },
      {
        // The old site claimed degree verification and background checks; none ships unless confirmed current.
        value: "Background checks when the client requires them.",
        confirm: "C6: background-check practice",
      },
    ] satisfies Fact<string>[],
  },

  commitments: {
    id: "commitments",
    label: "Commitments",
    heading: "What you can expect from us",
    items: [
      {
        title: "A named recruiter",
        body: "One person owns your requisition and answers your calls.",
        confirm: "C2 and C15: a named recruiter per requisition",
      },
      {
        title: "A reply to every request",
        body: "Every request gets a reply. We tell you plainly if we cannot fill the role.",
        confirm: C2,
      },
      {
        title: "Candidates who agree",
        body: "We put candidates forward only with their agreement.",
        confirm: C6,
      },
      {
        title: "Plain feedback",
        body: "If the search is harder than the brief suggested, you hear it from us early.",
        confirm: C6,
      },
    ] satisfies TitledItem[],
  },

  /** EEO wording waits on counsel (HS-049). The E-Verify line is absent on purpose (A6, C12). */
  compliance: {
    id: "compliance",
    heading: "Compliance basics",
    body: "Horizon provides equal employment opportunity to every applicant and employee.",
    link: { label: "Read our EEO statement", href: "/eeo" } satisfies Link,
    confirm: "counsel: EEO wording (HS-049)",
  },

  faq: {
    id: "faq",
    heading: "Questions about our process",
    items: [
      {
        question: "What do you need from me to start?",
        answer:
          "The role title, the skills that matter most, the location and work arrangement, the start date and, if you know them, the length and rate or salary range. The request form asks for exactly this and nothing more.",
      },
      {
        question: "Will I interview every candidate you speak to?",
        answer:
          "No. You interview the ones we put forward. We speak to more people than we put forward, because many conversations show that the role is not the right fit for the person, or the person for the role.",
        confirm: C6,
      },
      {
        question: "Can I give feedback after an interview?",
        answer:
          "Please do. Feedback after each interview helps us aim the next one, and it is the fastest way to improve the shortlist.",
      },
      {
        question: "What if you cannot fill the role?",
        answer: "We say so, and we say why, so you can change the brief or look elsewhere without losing weeks.",
        confirm: C6,
      },
      {
        question: "Do you handle onboarding?",
        answer:
          "We confirm start details with you and the candidate. Access, equipment and onboarding for the role stay with your team, because you know your systems and rules.",
        confirm: "C6: scope of onboarding help",
      },
    ] satisfies FaqItem[],
  },

  close: hireTalentClose,
} as const;

/* ------------------------------------------------------------------ */
/* Page 5: /hire-talent/request-talent                                  */
/* ------------------------------------------------------------------ */

export const requestTalentPage = {
  meta: {
    title: "Request IT Talent | Horizon Softech",
    description:
      "Send Horizon your open IT requisition: role, location, engagement type and start date. One short form for hiring managers.",
    path: requestTalentHref,
  } satisfies PageMeta,

  eyebrow: "Request talent",
  h1: "Request IT talent",
  lead: [
    "Tell us the role, where it sits and when you need someone.",
    { value: " A recruiter reads every request and replies.", confirm: C2 },
  ] satisfies RichText,

  form: { id: "request-form", heading: "Your requisition" },

  next: {
    id: "what-happens-next",
    heading: "What happens next",
    steps: [
      { value: "A recruiter reads your request.", confirm: "C2: who reads requests" },
      "We contact you to confirm the details we need, if any.",
      "We tell you plainly whether we can fill the role, and how.",
    ] satisfies (string | Fact<string>)[],
  },

  direct: {
    id: "direct-contact",
    heading: "Direct contact",
    items: [
      {
        label: "Phone",
        value: fromFact(company.phone, (phone) => phone.display),
        href: fromFact(company.phone, (phone) => phone.href),
      },
      {
        label: "Email",
        value: company.email,
        href: fromFact(company.email, (email) => `mailto:${email}`),
      },
    ] satisfies FactItem[],
  },

  jobSeekers: { text: "Looking for a job?", link: { label: "Find jobs", href: "/jobs" } satisfies Link },
} as const;

/**
 * Request-talent form copy (docs/copy-v2/system.md, "Request talent form").
 * Labels drop the copy's "*" and "(optional)": the form adds the optional
 * marker itself. `errors` holds the copy's message per error code.
 */
export const requestTalentForm = {
  fields: {
    name: {
      label: "Your name",
      error: "Enter your name.",
      errors: { too_long: "Your name must be 100 characters or fewer." },
    },
    email: {
      label: "Work email",
      help: "We reply to this address.",
      error: "Enter your work email.",
      errors: { invalid_email: "Enter an email address like name@company.com." },
    },
    phone: {
      label: "Phone",
      optional: true,
      help: "If you prefer a call.",
      errors: { invalid_phone: "Enter a phone number with digits, spaces and + ( ) - . only." },
    },
    company: {
      label: "Company",
      error: "Enter your company.",
      errors: { too_long: "The company name must be 150 characters or fewer." },
    },
    yourRole: {
      label: "Your role",
      optional: true,
      help: "For example, Engineering Manager.",
      errors: { too_long: "Your role must be 100 characters or fewer." },
    },
    roles: {
      label: "Role or roles to fill",
      help: "For example, “Two SAP MM analysts” or “Senior Java developer”.",
      error: "Tell us which role or roles you need to fill.",
      errors: {
        too_short: "Tell us which role or roles you need to fill.",
        too_long: "Use 150 characters or fewer. Put more in Details.",
      },
    },
    engagement: {
      label: "Engagement type",
      help: "Not sure? Pick “Not sure yet” and we will help you choose.",
      error: "Choose an engagement type.",
      errors: { invalid_option: "Choose an engagement type." },
    },
    headcount: {
      label: "Number of people",
      optional: true,
      help: "A whole number.",
      errors: { out_of_range: "Enter a whole number from 1 to 99." },
    },
    location: {
      label: "Work location",
      help: "City and state, or “Remote, U.S.”",
      error: "Enter the work location, for example Detroit, MI or Remote, U.S.",
      errors: {
        too_short: "Enter the work location, for example Detroit, MI or Remote, U.S.",
        too_long: "Use 100 characters or fewer.",
      },
    },
    workArrangement: { label: "Work arrangement", optional: true },
    start: {
      label: "When do you need someone?",
      error: "Choose when you need someone to start.",
      errors: { invalid_option: "Choose when you need someone to start." },
    },
    details: {
      label: "Details",
      optional: true,
      help: "Key skills, expected length, rate or salary range if you know it, and how you interview. Do not paste confidential company information.",
      errors: { too_long: "Details must be 3,000 characters or fewer." },
    },
  },
  options: {
    engagement: {
      contract: "Contract",
      "contract-to-hire": "Contract-to-hire",
      "direct-hire": "Direct hire",
      "not-sure": "Not sure yet",
    },
    workArrangement: { onsite: "Onsite", hybrid: "Hybrid", remote: "Remote" },
    start: {
      asap: "As soon as possible",
      "within-30-days": "Within 30 days",
      "1-3-months": "1 to 3 months",
      "planning-ahead": "Planning ahead",
    },
    /** Empty first option of every select (never preselect). */
    placeholder: "Select…",
  },
  submitLabel: "Send request",
  success: {
    title: "Request received",
    // The reply time joins after "reply" once C2 confirms it.
    body: "Thank you. A recruiter will read your request and reply. See how we work while you wait." satisfies RichText,
  },
  error: [
    "We could not send your request. Something went wrong and your request was not sent. What you entered is still on this page. Try again in a moment.",
    fromFact(company.email, (email) => ` Or contact us at ${email}.`),
  ] satisfies RichText,
  notLive: [
    "This form is not switched on yet. Nothing you enter here will be sent. We are still setting it up.",
    fromFact(company.email, (email) => ` Until then, email us at ${email}.`, " Please check back soon."),
  ] satisfies RichText,
  successLink: { label: "How we work", href: "/hire-talent/how-we-work" } satisfies Link,
  /** mailto: fallback under the error and not-live messages; renders only once the address is confirmed. */
  directEmail: {
    label: company.email,
    href: fromFact(company.email, (email) => `mailto:${email}`),
  },
  consent: {
    text: "By sending this form you agree that we may contact you about your request. See our",
    link: { label: "privacy policy", href: "/privacy#employers" } satisfies Link,
  },
} as const;
