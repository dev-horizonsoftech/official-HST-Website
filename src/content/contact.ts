import { fromFact } from "@/lib/content";
import { company, formatAddress } from "./company";
import type { FactItem, Gated, Link, PageMeta, RichText } from "./types";

/**
 * Contact. Copy: docs/copy-v2/company.md ("/contact") and docs/copy-v2/system.md
 * ("Contact form"). PRD: docs/product/prd-company.md, page 2.
 */

/** Topic values (prd-company.md). Option values only; `contactTopics` below holds the labels. */
export type ContactTopic = "hiring" | "job" | "consultant" | "verification" | "project" | "supplier" | "other";

export type ContactTopicOption = Gated & { value: ContactTopic; label: string };

export const contact = {
  meta: {
    title: "Contact Horizon Softech | Hiring, Jobs, Projects",
    description:
      "Contact Horizon Softech about hiring IT talent, finding a job, a project, employment verification or anything else. Choose a topic and we will route it.",
    path: "/contact",
  } satisfies PageMeta,

  eyebrow: "Contact",
  h1: "Contact Horizon Softech",
  /** Hero lead (content-review.md section 4); the reply promise follows it once confirmed. */
  lead: "Tell us what you need. We send your message to the right person.",
  /** The reply promise, appended to the lead; renders only once the reply time and its owner are confirmed (C2). */
  replyLine: [fromFact(company.replyTime, (time) => ` We reply within ${time}.`)] satisfies RichText,

  /** "What do you need": four options matching the site's doors (content-review.md section 3). */
  shortcuts: {
    id: "need",
    label: "Topics",
    heading: "What do you need?",
    items: [
      {
        title: "Hire IT talent",
        body: "Send us the role, where it sits and when you need someone.",
        link: { label: "Request talent", href: "/hire-talent/request-talent" },
      },
      {
        title: "Find a job",
        body: "Search open IT roles, or leave your resume if none fits.",
        link: { label: "Find jobs", href: "/jobs" },
      },
      {
        title: "Discuss a project",
        body: "Tell us about the work in the form below.",
        link: { label: "Start a message", href: "/contact?topic=project#form" },
      },
      {
        title: "Something else",
        body: "Employment verification, a question from a consultant, or anything else.",
        link: { label: "Start a message", href: "/contact?topic=other#form" },
      },
    ] satisfies { title: string; body: string; link: Link }[],
  },

  /** One line beside the form for anyone who received a suspicious message. */
  fraud: {
    text: "Received a suspicious message?",
    link: { label: "Fraud alert", href: "/fraud-alert" } satisfies Link,
  },

  form: {
    id: "form",
    heading: "Send a message",
    fields: {
      topic: {
        label: "What is this about?",
        error: "Choose a topic.",
        errors: { invalid_option: "Choose a topic." },
      },
      name: {
        label: "Your name",
        error: "Enter your name.",
        errors: { too_long: "Your name must be 100 characters or fewer." },
      },
      email: {
        label: "Email",
        error: "Enter your email address.",
        errors: { invalid_email: "Enter an email address like name@example.com." },
      },
      company: {
        label: "Company",
        // Without JavaScript the field shows as optional with this help; the server validates by topic.
        help: "Required for hiring, project, supplier and verification topics.",
        error: "Enter your company.",
        errors: { too_long: "The company name must be 150 characters or fewer." },
      },
      phone: {
        label: "Phone",
        optional: true,
        errors: { invalid_phone: "Enter a phone number with digits, spaces and + ( ) - . only." },
      },
      message: {
        label: "Message",
        help: "Tell us what you need.",
        error: "Enter a message.",
        errors: { too_long: "Your message must be 5,000 characters or fewer." },
      },
    },
    /** Extra help on the message field for the verification topic. */
    verificationHelp: "Do not send Social Security numbers or dates of birth.",

    topics: [
      { value: "hiring", label: "Hiring talent" },
      { value: "job", label: "Looking for a job" },
      { value: "consultant", label: "I am a consultant on assignment" },
      { value: "verification", label: "Employment verification" },
      { value: "project", label: "Project or consulting inquiry" },
      {
        value: "supplier",
        label: "Supplier or partner inquiry",
        confirm: "C18: Horizon accepts subcontractor and partner inquiries",
      },
      { value: "other", label: "Something else" },
    ] satisfies ContactTopicOption[],

    /** Topics that make Company required (the server enforces it). */
    companyRequiredFor: ["hiring", "project", "supplier", "verification"] satisfies ContactTopic[],

    /** Inline notes under the topic select; they never block sending. */
    topicNotes: {
      hiring: {
        text: "For a specific role, the request form is faster.",
        links: [{ label: "Request talent", href: "/hire-talent/request-talent" }],
      },
      job: {
        text: "To apply, use Find jobs or submit your resume. We cannot accept resumes here.",
        links: [
          { label: "Find jobs", href: "/jobs" },
          { label: "Submit your resume", href: "/jobs/submit-resume" },
        ],
      },
    } satisfies Partial<Record<ContactTopic, { text: string; links: Link[] }>>,

    placeholder: "Select…",
    submitLabel: "Send message",
    success: {
      title: "Message sent",
      // The version naming who handles each topic waits on C2 (owner per topic and reply time).
      body: "Thank you. We have your message and will reply." satisfies RichText,
    },
    error: [
      "We could not send your message. Something went wrong and your message was not sent. What you entered is still on this page. Try again in a moment.",
      fromFact(company.email, (email) => ` Or contact us at ${email}.`),
    ] satisfies RichText,
    notLive: [
      "This form is not switched on yet. Nothing you enter here will be sent. We are still setting it up.",
      fromFact(company.email, (email) => ` Until then, email us at ${email}.`, " Please check back soon."),
    ] satisfies RichText,
    successLink: { label: "Back to the home page", href: "/" } satisfies Link,
    /** mailto: fallback under the error and not-live messages; renders only once the address is confirmed. */
    directEmail: {
      label: company.email,
      href: fromFact(company.email, (email) => `mailto:${email}`),
    },
    consent: {
      text: "By sending this form you agree that we may contact you about your message. See our",
      link: { label: "privacy policy", href: "/privacy#employers" } satisfies Link,
    },
  },

  /** Rows hidden individually until confirmed (C4); with none, the fallback line shows. */
  offices: {
    id: "offices",
    heading: "Offices and direct contact",
    items: [
      { label: "Address", value: fromFact(company.headquarters, (address) => `${company.name}, ${formatAddress(address)}`) },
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
      { label: "India", value: fromFact(company.india, (india) => india.address ?? india.label) },
    ] satisfies FactItem[],
    fallback: "Use the form above and we will reply.",
  },
} as const;
