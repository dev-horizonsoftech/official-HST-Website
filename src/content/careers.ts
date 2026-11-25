import { fromFact } from "@/lib/content";
import { company } from "./company";
import type { Gated, Job, Link, PageMeta, RichText, TitledItem } from "./types";

/**
 * Open roles. Empty at launch: no current listing exists in any source
 * (docs/copy/careers.md, "Source finding"). Add roles newest first; each needs
 * every Job field. No per-role pages at launch.
 */
export const jobs: readonly Job[] = [];

/** Copy: docs/copy/careers.md. */
export const careers = {
  meta: {
    title: "Careers at Horizon Softech | Engineering Roles",
    description:
      "Work on real client systems at Horizon Softech. See open roles or send us a general application.",
    path: "/careers",
  } satisfies PageMeta,

  eyebrow: "Careers",
  h1: "Work on systems that real businesses run on",
  lead: "Horizon is a technology consulting firm. Our engineers build for clients, so you will see your work in use. Here is what we offer and how to apply.",

  whatItsLike: {
    id: "what-its-like",
    heading: "What the work is like",
    body: "You work on client projects across AI, data, cloud and custom software. You will often work inside a client's team, and you will answer to a named person at Horizon who knows your work." satisfies RichText,
    items: [
      {
        title: "Real client work",
        body: "You build and maintain systems that people depend on, not demos.",
      },
      {
        title: "AI in your day",
        body: "Engineers use AI tools in their work and help clients decide where AI belongs.",
        confirm: "current practice",
      },
      {
        title: "Straight talk",
        body: "We tell you what a project is, who it is for and what you are expected to deliver, before you accept.",
      },
      {
        title: "Career guidance",
        body: [
          "We have helped technology professionals find their next role",
          fromFact(company.foundingYear, () => " for about two decades"),
          ". Our own people get that guidance too.",
        ],
      },
    ] satisfies TitledItem[],
  },

  who: {
    id: "who",
    heading: "Who we look for",
    body: "Engineers and technology professionals who care about doing the job well. People who explain their work clearly, say when something will not work, and enjoy solving the problem in front of them. We hire on fundamentals first, so a role listed here is a starting point, not a checklist." satisfies RichText,
  },

  openRoles: {
    id: "open-roles",
    heading: "Open roles",
    empty: {
      title: "No roles are open right now",
      body: "We hire as client work comes in, so roles open and close. Send a general application and we will read it when one fits.",
      action: { label: "Send a general application", href: "#apply" } satisfies Link,
    },
    /** JobCard link to the form (no per-role pages at launch). Engineer-drafted, pending hs-cmo review. */
    applyLink: { label: "Apply for this role", href: "#apply" } satisfies Link,
  },

  /** Form copy for ApplicationForm (built in a later ticket). */
  apply: {
    id: "apply",
    heading: "General application",
    body: [
      "Tell us what you do best.",
      { value: " A person at Horizon reads every application.", confirm: "owner of applications" },
    ] satisfies RichText,
    fields: {
      /** `error` messages below are engineer-drafted (docs/copy/careers.md has none), pending hs-cmo review. */
      name: { label: "Name", error: "Please enter your name." },
      email: { label: "Email", error: "Please enter your email address." },
      phone: { label: "Phone", optional: true },
      link: { label: "Link to your LinkedIn profile or portfolio", optional: true },
      /** Shown only when roles are open. Engineer-drafted, pending hs-cmo review. */
      role: { label: "Role", optional: true, generalOption: "General application" },
      resume: {
        label: "Resume",
        help: "PDF or Word, optional if a link is given",
        confirm: "file size limit and storage, with the privacy review",
      },
      message: { label: "What kind of work do you want to do?", error: "Please tell us what kind of work you want to do." },
    },
    submitLabel: "Send application",
    success: {
      title: "Thank you",
      body: [
        "We have your application. If a role fits, we will contact you.",
        { value: null, confirm: "retention period, for: We keep applications for {period} unless you ask us to delete them." },
      ] satisfies RichText,
    },
    error: [
      "Something went wrong and we could not send your application. Try again",
      fromFact(company.careersEmail, (email) => `, or email ${email}`),
      ".",
    ] satisfies RichText,
    /**
     * Shown when the application is valid but form delivery is not switched on
     * yet (src/lib/forms/deliver.ts). Engineer-drafted, pending hs-cmo review.
     */
    notLive: [
      "Online applications are not switched on yet, so your application has not been sent.",
      fromFact(company.careersEmail, (email) => ` Please email it to ${email} instead.`),
    ] satisfies RichText,
    /** mailto: fallback under the error and not-live messages; renders only once the address is confirmed. */
    directEmail: {
      label: company.careersEmail,
      href: fromFact(company.careersEmail, (email) => `mailto:${email}`),
    },
    /** Engineer-drafted (design pages.md 9: success panel link), pending hs-cmo review. */
    successLink: { label: "Back to home", href: "/" } satisfies Link,
    consent: {
      text: "By sending this you agree to our",
      link: { label: "Privacy Policy", href: "/privacy" } satisfies Link,
    },
  },

  /** Reserved. Hidden until benefits are confirmed (docs/content-source.md section 5). */
  benefits: {
    id: "benefits",
    confirm: "current benefits",
    heading: "What we offer",
  } satisfies Gated & Record<string, unknown>,

  close: {
    id: "close",
    body: "Looking to hire engineers instead?",
    link: { label: "Talent and staffing", href: "/services/talent-staffing" } satisfies Link,
  },
} as const;
