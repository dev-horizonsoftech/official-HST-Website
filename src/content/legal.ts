import { fromFact } from "@/lib/content";
import { company, formatAddress } from "./company";
import type { Fact, LegalDocument } from "./types";

/**
 * Copy: docs/copy/legal.md. DRAFTS: both documents need counsel approval
 * before they publish, so each document is gated as a whole (`confirm`).
 * Individual unconfirmed facts are also segmented so the text is ready the
 * moment counsel signs off.
 */

const counselApproval = "counsel approves the draft (docs/copy/legal.md: needs legal review before publishing)";

/** Shared "Last updated" date for both documents; set on publication. */
const lastUpdated: Fact<string | null> = { value: null, confirm: "date of publication" };

/** A note for counsel with no visible text. */
const counsel = (note: string): Fact<string | null> => ({ value: null, confirm: `counsel: ${note}` });

const legalName = fromFact(company.legalName, (name) => name, company.name);
const privacyEmail = company.privacyEmail;

export const privacy: LegalDocument = {
  confirm: counselApproval,
  meta: {
    title: "Privacy Policy | Horizon Softech",
    description:
      "What personal information Horizon Softech collects through this website, why, how long we keep it, and how to ask us to change or delete it.",
    path: "/privacy",
  },
  eyebrow: "Legal",
  h1: "Privacy Policy",
  lastUpdated,
  sections: [
    {
      id: "who-we-are",
      heading: "Who we are",
      blocks: [
        {
          kind: "paragraph",
          text: [
            "This website is run by ",
            legalName,
            fromFact(company.headquarters, (address) => ` at ${formatAddress(address)}`),
            '. In this policy, "we" means Horizon Softech.',
            fromFact(privacyEmail, (email) => ` You can reach us at ${email}.`),
          ],
        },
      ],
    },
    {
      id: "what-we-collect",
      heading: "What we collect",
      blocks: [
        {
          kind: "list",
          items: [
            {
              lead: "When you contact us.",
              text: "Your name, work email address, company, and what you tell us you need.",
            },
            {
              lead: "When you apply for a job.",
              text: "Your name, email address, phone number if you give it, a link to your profile or portfolio, your resume if you upload one, and what you tell us about the work you want to do.",
            },
            {
              lead: "Automatically.",
              text: [
                "Basic technical information such as your browser type, the pages you visit and your approximate location",
                { value: null, confirm: "analytics tool, or no analytics; renders as: collected with {tool}" },
                ".",
                {
                  value: null,
                  confirm: "whether cookies are used beyond what the site needs to work, and whether a consent banner is required",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "how-we-use-it",
      heading: "How we use it",
      blocks: [
        {
          kind: "list",
          items: [
            { text: "To reply to you and to arrange a conversation." },
            { text: "To consider you for a role, and to contact you about it." },
            { text: "To understand how the site is used so we can improve it." },
            { text: "To keep the site secure and prevent spam." },
          ],
        },
        {
          kind: "paragraph",
          text: [{ value: "We do not sell your personal information.", confirm: "no sale of personal information" }],
        },
      ],
    },
    {
      id: "who-we-share-it-with",
      heading: "Who we share it with",
      blocks: [
        {
          kind: "paragraph",
          text: [
            "Only the service providers that help us run the site and handle your messages, such as hosting and email delivery",
            { value: null, confirm: "providers" },
            ", and only for those purposes. We may share information if the law requires it.",
          ],
        },
      ],
    },
    {
      id: "how-long-we-keep-it",
      heading: "How long we keep it",
      blocks: [
        {
          kind: "list",
          items: [
            { text: ["Contact messages: ", { value: null, confirm: "retention period" }, "."] },
            {
              text: [
                "Job applications: ",
                { value: null, confirm: "retention period" },
                ", unless you ask us to delete them sooner.",
              ],
            },
            { text: ["Site analytics: ", { value: null, confirm: "retention period" }, "."] },
          ],
        },
      ],
    },
    {
      id: "where-it-is-stored",
      heading: "Where it is stored",
      blocks: [
        {
          kind: "paragraph",
          text: [
            "Your information is stored on servers in ",
            { value: null, confirm: "country or region" },
            ".",
            fromFact(company.india, () => " Because we have a team in India, some staff there may have access to it."),
            counsel("cross-border transfer language"),
          ],
        },
      ],
    },
    {
      id: "your-choices",
      heading: "Your choices",
      blocks: [
        {
          kind: "paragraph",
          text: [
            "You can ask us to show you the information we hold about you, correct it, or delete it.",
            {
              value: null,
              confirm:
                "privacy contact email and response time; renders as: Email {privacy email} and we will reply within {response time}.",
            },
            " If you live in a place with privacy laws that give you further rights, we will honor them.",
            counsel("state which laws apply, for example Michigan and other US state laws, and any international law"),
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
          text: "We limit who can see the information you send us and use reasonable measures to protect it. No system is perfectly secure, and we cannot promise it is.",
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
            "This site is for businesses and job seekers. It is not meant for people under 16 and we do not knowingly collect their information.",
            counsel("confirm age"),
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
          text: "If we change this policy, we will update the date at the top. If a change is significant, we will say so on this page.",
        },
      ],
    },
    {
      id: "contact",
      heading: "Contact",
      blocks: [
        {
          kind: "paragraph",
          text: [fromFact(privacyEmail, (email) => `Questions about privacy: ${email}.`)],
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
      "The terms for using the Horizon Softech website: what you can do with our content, what we promise, and what we do not.",
    path: "/terms",
  },
  eyebrow: "Legal",
  h1: "Terms of Use",
  lastUpdated,
  sections: [
    {
      id: "using-this-site",
      heading: "Using this site",
      blocks: [
        {
          kind: "paragraph",
          text: [
            "By using this website you agree to these terms. If you do not agree, please do not use it. The site is run by ",
            legalName,
            ".",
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
          text: "This site describes our services and lets you contact us or apply for a job. Nothing on it is a contract, an offer or professional advice. Any work we do for you is covered by a separate written agreement.",
        },
      ],
    },
    {
      id: "what-you-may-do",
      heading: "What you may do",
      blocks: [
        {
          kind: "paragraph",
          text: "You may browse the site and share links to it. You may not copy, republish or sell our content, or use the site in a way that breaks the law, harms the site or other people, or tries to gain unauthorized access.",
        },
      ],
    },
    {
      id: "what-you-send-us",
      heading: "What you send us",
      blocks: [
        {
          kind: "paragraph",
          text: "Information you send through the contact or careers forms must be accurate and yours to share. Please do not send confidential information, personal data about other people, or anything you are not entitled to share, until we have agreed in writing how it will be handled. We handle personal information as described in our Privacy Policy.",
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
            "The text, design and other material on this site belong to Horizon Softech",
            { value: " or its licensors", confirm: "licensors" },
            ". Names and logos of other companies belong to those companies.",
            counsel("trademark notice"),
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
            'We work to keep the information on this site accurate, but we do not promise that it is complete, current or error-free. The site is provided "as is", and we do not promise it will always be available.',
            counsel("warranty disclaimer wording"),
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
            "To the extent the law allows, Horizon Softech is not responsible for losses arising from your use of this site. This does not limit anything the law does not allow us to limit.",
            counsel("limitation of liability wording"),
          ],
        },
      ],
    },
    {
      id: "links-to-other-sites",
      heading: "Links to other sites",
      blocks: [
        {
          kind: "paragraph",
          text: "The site may link to other websites. We are not responsible for what is on them.",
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
            { value: "These terms are governed by the laws of the State of Michigan, USA.", confirm: "governing law and venue" },
            counsel("dispute resolution wording"),
          ],
        },
      ],
    },
    {
      id: "contact",
      heading: "Contact",
      blocks: [
        {
          kind: "paragraph",
          text: [fromFact(company.email, (email) => `Questions about these terms: ${email}.`)],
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
