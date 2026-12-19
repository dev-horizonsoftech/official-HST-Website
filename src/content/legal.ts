import { fromFact } from "@/lib/content";
import { company } from "./company";
import type { Fact, LegalDocument } from "./types";

/**
 * /privacy and /terms (docs/product/prd-compliance.md, copy:
 * docs/copy-v2/compliance.md). DRAFTS written for a staffing vendor that
 * collects resumes: both need counsel approval before they publish (C5), so
 * each document is gated as a whole (`confirm`) and the pages stay noindex.
 * Individual unconfirmed facts are segmented as well, so the text is ready
 * the moment counsel and the sponsor sign off.
 *
 * Anchors are stable: forms link to /privacy#employers and #applicants, and
 * the PRD names #scope, #visitors, #california, #ai, #rights, #security,
 * #changes and #contact.
 */

const counselApproval = "counsel approves the draft (C5; docs/copy-v2/compliance.md: needs counsel review before publishing)";

/** Shared "Last updated" date for both documents; set on publication. */
const lastUpdated: Fact<string | null> = { value: null, confirm: "publication date" };

/** A note for counsel with no visible text. */
const counsel = (note: string): Fact<string | null> => ({ value: null, confirm: `counsel: ${note}` });

/** "{legal name}" in a sentence; falls back to the trading name. */
const legalName = fromFact(company.legalName, (name) => name, company.name);

const contactFormFallback = ' Use the contact form and choose "Something else".';

export const privacy: LegalDocument = {
  confirm: counselApproval,
  meta: {
    title: "Privacy Policy | Horizon Softech",
    description:
      "What personal information Horizon Softech collects through this website, why, how long we keep it, and how to ask us to change or delete it.",
    path: "/privacy",
  },
  eyebrow: "Legal",
  h1: "Privacy policy",
  lastUpdated,
  sections: [
    {
      id: "scope",
      heading: "Who we are and what this covers",
      links: [{ label: "the contact below", href: "#contact" }],
      blocks: [
        {
          kind: "paragraph",
          text: [
            "This website is run by ",
            legalName,
            ' ("Horizon Softech", "we"). We are an IT staffing and consulting firm. This policy covers personal information we collect through this website and through the forms on it: from visitors, from employers and other business contacts, and from people who apply for jobs or send us a resume. For how we handle information in other ways, such as phone calls, email and our contracts with clients, ask us at the contact below.',
          ],
        },
      ],
    },
    {
      id: "visitors",
      heading: "Website visitors",
      blocks: [
        {
          kind: "paragraph",
          text: [
            "When you only browse this site, we do not ask who you are. We keep basic technical records that the hosting service needs to deliver and protect the site, such as your network address and the pages requested.",
            {
              value: " We do not use advertising or analytics cookies on this site.",
              confirm:
                "analytics decision; update this sentence if analytics or cookies are added, and counsel to say whether a consent banner is then required",
            },
          ],
        },
      ],
    },
    {
      id: "employers",
      heading: "Employers and business contacts",
      links: [{ label: "the request form", href: "/hire-talent/request-talent" }, { label: "the contact form", href: "/contact" }],
      blocks: [
        {
          kind: "paragraph",
          text: "When you use the request form or the contact form, we collect your name, work email, phone number if you give it, your company, your role and what you tell us you need. We use it to reply, to understand the role, to recruit for it and to keep a record of our conversation. We do not use it for advertising.",
        },
      ],
    },
    {
      id: "applicants",
      heading: "Applicants and consultants",
      links: [{ label: "the contact below", href: "#contact" }, { label: "Your choices and requests", href: "#rights" }],
      blocks: [
        {
          kind: "list",
          items: [
            {
              lead: "What we collect.",
              text: "When you apply for a job or submit a resume, we collect your name, email address, phone number, city and state, your resume, a link to your profile or portfolio if you give one, and anything you choose to tell us about the work you want. We ask for nothing else at this stage. We do not ask for your Social Security number, bank details or identity documents when you apply.",
            },
            {
              lead: "Why.",
              text: "We use it to consider you for the role you applied for and for other roles that fit your skills, now and later, and to contact you about them.",
            },
            {
              lead: "Who sees it.",
              text: [
                "Horizon recruiters and the staff who support them.",
                {
                  value: " We share your information with a client only when you have agreed to be put forward for that role.",
                  confirm: "C6 candidate-consent practice",
                },
                {
                  value: " We share it with service providers who help us run this site and handle messages, only for those purposes.",
                  confirm: "service providers",
                },
              ],
            },
            {
              lead: "How long we keep it.",
              text: [
                fromFact<string>(
                  { value: null, confirm: "C5 retention period" } as Fact<string | null>,
                  (period) => `We keep applications and resumes for ${period}, unless you ask us to delete them sooner.`,
                ),
              ],
            },
            {
              lead: "Your requests.",
              text: 'You can ask to see what we hold about you, to correct it or to have it deleted. Use the contact below. See "Your choices and requests".',
            },
          ],
        },
      ],
    },
    {
      id: "california",
      heading: "Notice at collection for California residents",
      blocks: [
        {
          kind: "paragraph",
          text: [
            {
              value:
                "If you live in California and apply to us, this notice tells you what we collect and why when you apply. We collect: identifiers (name, email address, phone number), professional and employment-related information (your resume and what you tell us about your work), and your city and state. We collect it to consider you for roles and to contact you. We do not sell your personal information and we do not share it for cross-context behavioral advertising.",
              confirm:
                "C5 whether this is accurate and complete; counsel to confirm the notice is required and to supply required contents including retention and rights",
            },
            counsel("C5 California notice, retention period and rights wording"),
          ],
        },
      ],
    },
    {
      id: "ai",
      heading: "Use of automated tools in hiring",
      blocks: [
        {
          kind: "paragraph",
          text: [
            {
              value: "We do not use automated tools to decide whether to reject an applicant. A person reviews every application.",
              confirm: "C6 whether any automated screening is used; if any is, replace this text with a plain description",
            },
          ],
        },
      ],
    },
    {
      id: "rights",
      heading: "Your choices and requests",
      links: [{ label: "the contact form", href: "/contact" }],
      blocks: [
        {
          kind: "paragraph",
          text: [
            "You can ask us to show you the information we hold about you, correct it or delete it.",
            fromFact<{ email: string; responseTime: string }>(
              { value: null, confirm: "C5 privacy contact (company.privacyEmail) and response time" },
              ({ email, responseTime }) => ` Email ${email} and we will reply within ${responseTime}.`,
              contactFormFallback,
            ),
            {
              value: " If you live in a place with privacy laws that give you more rights, we will honor them.",
              confirm: "counsel: C5 which laws apply",
            },
          ],
        },
      ],
    },
    {
      id: "security",
      heading: "Security",
      blocks: [
        {
          kind: "paragraph",
          text: "We limit who can see the information you send us and we use reasonable measures to protect it. No system is perfectly secure, and we cannot promise that it is.",
        },
      ],
    },
    {
      id: "storage",
      heading: "Where it is stored",
      blocks: [
        {
          kind: "paragraph",
          text: [
            fromFact<string>(
              { value: null, confirm: "hosting facts (country or region)" } as Fact<string | null>,
              (region) => `Your information is stored on servers in ${region}.`,
            ),
            {
              value: " Because Horizon has a team in India, some staff there may have access to it.",
              confirm: "C4 India presence; counsel: cross-border transfer wording",
            },
          ],
        },
      ],
    },
    {
      id: "children",
      heading: "Children",
      blocks: [
        {
          kind: "paragraph",
          text: [
            {
              value:
                "This site is for businesses and job seekers. It is not meant for people under 16, and we do not knowingly collect their information.",
              confirm: "counsel: confirm the age",
            },
          ],
        },
      ],
    },
    {
      id: "changes",
      heading: "Changes to this policy",
      blocks: [
        {
          kind: "paragraph",
          text: "If we change this policy, we will update the date at the top. If a change matters, we will say so on this page.",
        },
      ],
    },
    {
      id: "contact",
      heading: "Contact",
      links: [{ label: "the contact form", href: "/contact" }],
      blocks: [
        {
          kind: "paragraph",
          text: [
            "Questions about privacy:",
            fromFact(company.privacyEmail, (email) => ` ${email}.`, contactFormFallback),
          ],
        },
      ],
    },
  ],
};

export const terms: LegalDocument = {
  confirm: counselApproval,
  meta: {
    title: "Terms of Use | Horizon Softech",
    description:
      "The terms for using the Horizon Softech website: what you may do with it, what job postings are and are not, and what we do not promise.",
    path: "/terms",
  },
  eyebrow: "Legal",
  h1: "Terms of use",
  lastUpdated,
  sections: [
    {
      id: "using-this-site",
      heading: "Using this site",
      blocks: [
        {
          kind: "paragraph",
          text: [
            "By using this website you agree to these terms. If you do not agree, please do not use it.",
            fromFact(company.legalName, (name) => ` The site is run by ${name}.`),
          ],
        },
      ],
    },
    {
      id: "what-the-site-is-for",
      heading: "What the site is for",
      blocks: [
        {
          kind: "paragraph",
          text: "This site describes our IT staffing and consulting work, lists open roles, and lets you contact us, request talent or apply for a job. Nothing on it is a contract or professional advice. Any work we do for you is covered by a separate written agreement.",
        },
      ],
    },
    {
      id: "job-postings",
      heading: "Job postings",
      blocks: [
        {
          kind: "paragraph",
          text: "A job posting on this site is not an offer of employment. Applying for a role does not create an employment relationship with Horizon Softech or with the client. Roles, pay ranges and requirements can change, and a role can close at any time.",
        },
      ],
    },
    {
      id: "what-you-may-do",
      heading: "What you may do",
      blocks: [
        {
          kind: "paragraph",
          text: "You may browse the site and share links to it. You may not copy, republish or sell our content, or use the site in a way that breaks the law, harms the site or other people, or tries to get unauthorized access.",
        },
      ],
    },
    {
      id: "what-you-send-us",
      heading: "What you send us",
      links: [{ label: "privacy policy", href: "/privacy" }],
      blocks: [
        {
          kind: "paragraph",
          text: "Information you send through our forms must be accurate and yours to share. Do not send confidential information, personal data about other people, or anything you are not entitled to share. For an employment-verification request, do not send Social Security numbers or dates of birth through the form. We handle personal information as our privacy policy describes.",
        },
      ],
    },
    {
      id: "our-content",
      heading: "Our content",
      blocks: [
        {
          kind: "paragraph",
          text: [
            {
              value: "The text, design and other material on this site belong to Horizon Softech or its licensors.",
              confirm: "ownership of site content and licensors",
            },
            {
              value: " Names and logos of other companies belong to those companies.",
              confirm: "counsel: trademark notice",
            },
          ],
        },
      ],
    },
    {
      id: "no-guarantees",
      heading: "No guarantees",
      blocks: [
        {
          kind: "paragraph",
          text: [
            {
              value:
                'We work to keep the information on this site accurate, but we do not promise that it is complete, current or free of errors. The site is provided "as is" and we do not promise it will always be available.',
              confirm: "counsel: warranty disclaimer wording",
            },
          ],
        },
      ],
    },
    {
      id: "our-responsibility",
      heading: "Our responsibility",
      blocks: [
        {
          kind: "paragraph",
          text: [
            {
              value:
                "To the extent the law allows, Horizon Softech is not responsible for losses that come from your use of this site. This does not limit anything the law does not allow us to limit.",
              confirm: "counsel: limitation of liability wording",
            },
          ],
        },
      ],
    },
    {
      id: "links",
      heading: "Links to other sites",
      blocks: [
        {
          kind: "paragraph",
          text: "The site may link to other websites, including government sites. We are not responsible for what is on them.",
        },
      ],
    },
    {
      id: "changes",
      heading: "Changes",
      blocks: [
        {
          kind: "paragraph",
          text: "We may change these terms or the site at any time. The date at the top shows the latest version.",
        },
      ],
    },
    {
      id: "governing-law",
      heading: "Governing law",
      blocks: [
        {
          kind: "paragraph",
          text: [
            fromFact<string>(
              { value: null, confirm: "C4 governing law and venue; counsel: dispute-resolution wording" } as Fact<string | null>,
              (state) => `These terms are governed by the laws of the State of ${state}, USA.`,
            ),
          ],
        },
      ],
    },
    {
      id: "contact",
      heading: "Contact",
      links: [{ label: "the contact form", href: "/contact" }],
      blocks: [
        {
          kind: "paragraph",
          text: [
            "Questions about these terms:",
            fromFact(company.email, (email) => ` ${email}.`, " Use the contact form."),
          ],
        },
      ],
    },
  ],
};

/**
 * Shared legal-page labels. `pending` renders in place of a document body
 * while the document is gated on counsel approval (engineer-drafted, plain
 * words, no legal content; pending hs-cmo review).
 */
export const legalPage = {
  lastUpdatedLabel: "Last updated",
  tocLabel: "On this page",
  pending: {
    /** v3 (HS-090): the pending note sits in a RowList; its h2 and label. */
    heading: "Under review",
    label: "Legal",
    body: "This page is being reviewed and will be published here once it is approved.",
    link: { label: "Ask us a question", href: "/contact" },
  },
} as const;

/** Cookie banner draft (HS-018). Not rendered at launch. */
export const cookieBanner = {
  confirm: "analytics decision and counsel confirms a banner is required",
  text: "We use cookies to keep this site working and, with your consent, to understand how it is used.",
  accept: "Accept",
  decline: "Decline",
} as const;
