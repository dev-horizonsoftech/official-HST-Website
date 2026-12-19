import { fromFact } from "@/lib/content";
import { compliance } from "./compliance";
import type { FaqItem, Fact, Gated, Link, PageMeta, RichText } from "./types";

/**
 * Find Jobs page copy (docs/product/prd-jobs.md, copy: docs/copy-v2/jobs.md):
 * /jobs, /jobs/[jobKey], /jobs/[jobKey]/apply, /jobs/submit-resume, /jobs/faq.
 * Roles themselves live in src/content/jobs.ts (empty until the sponsor
 * supplies real ones); board vocabulary (filters, card lines, empty states)
 * is `jobBoardUi` / `jobTerms` there. Form labels and outcomes are in
 * src/content/forms.ts (`candidateForm`).
 *
 * A5: no visa, work-authorization, H-1B, W-2, 1099 or corp-to-corp wording.
 */

const resumeLink: Link = { label: "Submit your resume", href: "/jobs/submit-resume" };
const faqLink: Link = { label: "Read the job seeker FAQ", href: "/jobs/faq" };

export type FaqGroup = { id: string; heading: string; items: readonly FaqItem[] };

export const jobSeekers = {
  resumeLink,

  list: {
    meta: {
      title: "Find IT Jobs in the U.S. | Horizon Softech",
      description:
        "Search contract, contract-to-hire and direct-hire IT roles with U.S. employers. Filter by skill, location and work arrangement. No account needed.",
      path: "/jobs",
    } satisfies PageMeta,
    eyebrow: "Find jobs",
    h1: "Find IT jobs in the U.S.",
    /** hs-cmo draft, 2026-12-18 (content-review.md 4). */
    lead: "Search contract, contract-to-hire and direct-hire IT roles. Filter by skill and location. No account needed.",
    /** Hidden at zero. */
    count: { one: "1 open role", many: "{n} open roles" },
    /** No-roles state: secondary action under the empty state. */
    noneSecondary: faqLink,
    resumePrompt: {
      id: "resume-prompt",
      label: "Your resume",
      heading: "Not seeing your role?",
      body: "Send us your resume. We look at it against roles as they open.",
      action: resumeLink,
    },
    faqTeaser: {
      id: "common-questions",
      label: "Before you apply",
      /** Row kinds: a question row, and the fraud alert row. */
      kinds: { question: "Question", safety: "Safety" },
      heading: "Common questions",
      /** Each links to /jobs/faq, shown only while its question is visible there (matched by question text). */
      questions: [
        { label: "Do I pay anything to apply?", question: "Do I pay anything to apply or be placed?" },
        { label: "What happens after I apply?", question: "What happens after I apply?" },
        { label: "How do I know a message is from Horizon?", question: "How do I know a message is really from Horizon?" },
      ],
      all: { label: "All job seeker questions", href: "/jobs/faq" } satisfies Link,
    },
  },

  detail: {
    /** "{title} - {city, ST | Remote} | Horizon Softech", title truncated first to stay under 60. */
    metaTitle: { template: "{title} - {place} | Horizon Softech", remote: "Remote", max: 60 },
    applyBand: { heading: "Ready to apply?", resume: { label: "Not quite right? Submit your resume", href: "/jobs/submit-resume" } },
  },

  apply: {
    meta: {
      /** Title template, truncated first to stay under 60. */
      titleTemplate: "Apply: {title} | Horizon Softech",
      description: "Apply for this role with Horizon Softech. One short form, no account needed.",
    },
    eyebrow: "Find jobs",
    h1: "Apply: {title}",
    back: { label: "Back to the role" },
    /** Visually hidden h2 over the form (keeps heading order; engineer-drafted). */
    formHeading: "Your details",
    lead: "One short form and your resume. No account needed.",
    consent: {
      text: "We use what you send to consider you for this role and similar roles. See",
      link: { label: "how we handle applicant data", href: "/privacy#applicants" } satisfies Link,
    },
    closed: {
      title: "This role is closed",
      body: "We are no longer accepting applications for it.",
      link: { label: "See open roles", href: "/jobs" } satisfies Link,
    },
  },

  resume: {
    meta: {
      title: "Submit Your Resume | Horizon Softech",
      description:
        "Leave your resume with Horizon. We compare it against open and upcoming IT roles and get in touch when there is a fit.",
      path: "/jobs/submit-resume",
    } satisfies PageMeta,
    eyebrow: "Find jobs",
    h1: "Submit your resume",
    lead: [
      "No role that fits right now? Leave your resume. We compare it against roles as they open and contact you when one fits.",
      { value: " A recruiter reads it.", confirm: "C2 who reads submissions" },
    ] satisfies RichText,
    next: {
      id: "what-happens-next",
      heading: "What happens next",
      /** No step names a timeframe unless C2 is confirmed. Rendered only with at least two visible steps. */
      steps: [
        { text: "You send your resume and a few details." },
        { text: "A recruiter reviews it against open and upcoming roles.", confirm: "C2 who reviews submissions" },
        {
          text: "We contact you only when there is a fit. We do not promise a reply to every resume.",
          confirm: "C2 whether this is the practice",
        },
      ] as readonly (Gated & { text: string })[],
    },
    /** Visually hidden h2 over the form (keeps heading order; engineer-drafted). */
    formHeading: "Your details",
    consent: {
      text: "We use what you send to consider you for roles now and in the future. See",
      link: { label: "how we handle applicant data", href: "/privacy#applicants" } satisfies Link,
    },
  },

  faq: {
    meta: {
      title: "Job Seeker FAQ | Horizon Softech",
      description:
        "Plain answers for IT job seekers: cost, what happens after you apply, contract basics, pay, safety and how we use your data.",
      path: "/jobs/faq",
    } satisfies PageMeta,
    eyebrow: "Find jobs",
    h1: "Job seeker questions",
    /** hs-cmo draft, 2026-12-18 (content-review.md 4). */
    lead: "Answers on applying, what happens next, and how to tell a real message from Horizon.",
    /** FaqSplit head (engineer-drafted, pending hs-cmo review). */
    split: { id: "questions", label: "Job seeker FAQ", heading: "Questions by topic" },
    groups: [
      {
        id: "working-with-us",
        heading: "Working with us",
        items: [
          {
            question: "Do I pay anything to apply or be placed?",
            answer: "No. You never pay Horizon to be considered, submitted or placed. If anyone asks you for money in our name, stop and read our fraud alert.",
            link: { label: "Recruitment fraud alert", href: "/fraud-alert" },
            confirm: "C6 no fee to candidates",
          },
          {
            question: "What happens after I apply?",
            answer: [
              "We review your application against the role. If it fits, we contact you to talk about the work and the next step.",
              {
                value:
                  " If it does not fit, we may keep your resume to consider you for roles that open later, unless you ask us to delete it.",
                confirm: "C5 retention",
              },
            ],
          },
          {
            question: "Will you send my resume to a client without asking me?",
            answer: "No. We tell you about the role and the type of client first, and we put you forward only when you agree.",
            confirm: "C6 practice: candidate consent before submission",
          },
        ],
      },
      {
        id: "contract-roles",
        heading: "Contract roles",
        items: [
          {
            question: "What is the difference between contract, contract-to-hire and direct hire?",
            answer:
              "Contract: a defined assignment for a set period. Contract-to-hire: a contract assignment with a planned option for the client to hire you permanently. Direct hire: a permanent job with the client from the start. Each job page shows which type the role is. More detail is on the engagement models page.",
            link: { label: "Engagement models", href: "/hire-talent/engagement-models" },
          },
          {
            question: "How long do contracts last?",
            answer:
              "It depends on the project. Each posted contract role states its expected duration, and many can be extended if the work continues and everyone agrees.",
          },
          {
            question: "Who is my employer on a contract?",
            answer: "",
            confirm: "C10 sponsor supplies the answer and what may be said publicly; no draft provided on purpose",
          },
        ],
      },
      {
        id: "pay-and-benefits",
        heading: "Pay and benefits",
        items: [
          {
            question: "How is pay set?",
            answer: [
              "Each role shows a pay range.",
              {
                value: " The range is our good-faith estimate; what you are offered depends on your skills, experience and what the client needs.",
                confirm: "counsel: C5 pay-transparency wording",
              },
              " If a role shows no range, ask the recruiter before you apply.",
            ],
          },
          {
            question: "Are benefits offered on contract roles?",
            answer: "",
            confirm: "C13 benefits for consultants on assignment; no draft provided on purpose",
          },
        ],
      },
      {
        id: "safety-and-privacy",
        heading: "Safety and privacy",
        items: [
          {
            question: "How do I know a message is really from Horizon?",
            answer: [
              "Check the sender against the addresses on our fraud alert page, and never act on a message that asks for money. When in doubt, contact us using the details on our Contact page.",
              fromFact(compliance.recruitingDomains, (domains) => ` Our recruiters write from ${domains}.`),
            ],
            link: { label: "Recruitment fraud alert", href: "/fraud-alert" },
          },
          {
            question: "How do you use my data, and how do I ask you to delete it?",
            answer:
              "We use your resume and details to consider you for roles. You can ask to see, correct or delete what we hold. The applicant section of our privacy policy explains how, and who to ask.",
            link: { label: "How we handle applicant data", href: "/privacy#applicants" },
          },
          {
            question: "Do you use automated tools to decide who gets a role?",
            answer: "",
            confirm: "C6 whether any automated screening is used; wording must match /privacy#ai",
          },
        ],
      },
    ] as readonly FaqGroup[],
    close: {
      id: "still-have-a-question",
      label: "Still asking",
      heading: "Still have a question?",
      body: 'Use the contact form and pick "Looking for a job".',
      action: { label: "Contact us", href: "/contact?topic=job" } satisfies Link,
    },
  },
} as const;

/** Re-exported so the job pages read every shared notice from one import. */
export const jobNotices = {
  fraud: compliance.fraudNotice,
  eeoJobFooter: compliance.eeo.jobFooter as Fact<string>,
  accommodation: compliance.accommodation,
  payNote: compliance.payNote,
};
