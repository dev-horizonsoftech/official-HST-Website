import { fromFact } from "@/lib/content";
import { company, formatAddress } from "./company";
import { primaryCta } from "./nav";
import type { Gated, Link, PageMeta, RichText, TitledItem } from "./types";

/** Copy: docs/copy/about.md. */
export const about = {
  meta: {
    title: "About Horizon Softech | Technology Consulting",
    description:
      "Horizon Softech is a technology consulting firm with roots in staffing and software delivery. How we work and what we will not do.",
    path: "/about",
  } satisfies PageMeta,

  eyebrow: "About",
  /** Reads "A technology firm that has worked inside client teams" until the founding year is confirmed. */
  h1: [
    "A technology firm that has worked inside client teams",
    fromFact(company.foundingYear, () => " for about two decades"),
  ] satisfies RichText,
  lead: [
    "Horizon Softech is headquartered in Troy, Michigan",
    fromFact(company.india, () => ", with a delivery presence in India"),
    ". We advise on AI, build it, and staff the teams that run it.",
  ] satisfies RichText,

  story: {
    id: "story",
    heading: "Where we started",
    body: [
      [
        "Horizon began as a technology staffing and services firm. ",
        fromFact(company.foundingYear, () => "For about two decades we", "We"),
        " have placed engineers with client teams and delivered software for them: portals, applications, reporting and support.",
      ],
      "That history shaped how we work. When you spend years inside other people's systems, you learn that most problems are not about technology. They are about who owns what, what the data really looks like, and what happens after launch.",
      "Today we use that experience on AI. Many of our clients are being asked what they are doing about it, and they need someone who will tell the difference between what is real and what is a slide. We advise, we build, and we staff, and we stay for the part after launch.",
    ] satisfies RichText[],
  },

  whatWeDo: {
    id: "what-we-do",
    heading: "What we do now",
    body: "Six services under one team: AI strategy, AI applications, data engineering, cloud and application modernization, custom software, and technology staffing. You can hire us for one of them.",
    cta: { label: "See our services", href: "/services" } satisfies Link,
  },

  principles: {
    id: "principles",
    confirm: "the sponsor accepts these four as commitments the firm will keep",
    heading: "How we work",
    intro: "Four commitments, written the way we expect to be held to them.",
    items: [
      {
        title: "We say what not to build",
        body: "Every plan we write names the projects we advise against, and why. We would rather lose a project than sell one that will not pay off.",
      },
      {
        title: "We measure before we ship",
        body: "We test systems against real examples from your work, and give you the score.",
      },
      {
        title: "You own what we build",
        body: "You get the code, the documentation and the access. You can run it without us.",
      },
      {
        title: "You know who does the work",
        body: "You meet the people on your project before it starts, and you know who to call.",
      },
    ] satisfies TitledItem[],
  } satisfies Gated & Record<string, unknown>,

  trust: {
    id: "trust",
    heading: "Trust, in practice",
    body: "Our old website said “We Build on Trust.” We think trust should be something you can check. So we put it in how we work: we tell you what we do not recommend, we show you test results, and you keep the code. If we get any of that wrong, tell us." satisfies RichText,
  },

  offices: {
    id: "offices",
    heading: "Where we are",
    items: [
      {
        title: "Headquarters, Troy, Michigan",
        body: [
          fromFact(company.headquarters, (address) => `${formatAddress(address)}. `),
          "Client work, consulting and delivery leadership.",
        ],
        // The title states the city, and docs/content-source.md asks whether this is still the office.
        confirm: company.headquarters.confirm,
      },
      {
        title: "India",
        body: "An engineering team that works alongside our US consultants. Address on the contact page when confirmed.",
        // Render only when company.india is confirmed (docs/copy/about.md).
        confirm: company.india.confirm,
      },
    ] satisfies TitledItem[],
  },

  /** Reserved. Hidden until leadership names, roles and bios are confirmed and each person agrees. */
  people: {
    id: "people",
    confirm: "leadership names, roles and bios, and each person's agreement to be shown",
    heading: "The people you will work with",
  } satisfies Gated & Record<string, unknown>,

  close: {
    id: "close",
    heading: "Talk to us about what you are trying to fix",
    cta: primaryCta,
    secondary: { label: "Careers at Horizon", href: "/careers" } satisfies Link,
  },
} as const;
