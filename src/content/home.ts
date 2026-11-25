import { fromFact } from "@/lib/content";
import { company } from "./company";
import { primaryCta } from "./nav";
import type { Gated, Link, PageMeta, RichText, TitledItem } from "./types";

/** Copy: docs/copy/home.md. Section ids match the copy file. */
export const home = {
  meta: {
    title: "Horizon Softech | AI Consulting and Engineering",
    description:
      "Horizon Softech finds the AI work worth doing, builds it to run in production, and staffs the team to keep it running. Troy, Michigan.",
    path: "/",
  } satisfies PageMeta,

  hero: {
    title: "Find where AI pays off. Then build it properly.",
    lead: "Horizon Softech is a technology consulting firm in Troy, Michigan. We help IT leaders choose the right AI work, build it to run in production, and put the engineers in place to keep it running.",
    primaryCta,
    secondaryCta: { label: "See what we do", href: "/services" } satisfies Link,
  },

  problem: {
    id: "problem",
    heading: "Most AI projects do not fail on the model",
    body: [
      "They stall on things you could have checked before the first sprint. The use case was picked because it demoed well. The data is in a system nobody can reach. The one engineer who understood it moved on. Nobody owns it after launch.",
      "We work on those problems first, because they decide whether the project pays off.",
    ] satisfies RichText[],
  },

  whatWeDo: {
    id: "what-we-do",
    heading: "Three jobs, one team",
    intro: "You can hire us for one of these or all three.",
    items: [
      {
        title: "Decide",
        body: "We look at your data, systems and workflows and give you a ranked list of AI projects, with costs, owners and the reasons we left some out.",
        link: { label: "AI strategy and consulting", href: "/services/ai-strategy-consulting" },
      },
      {
        title: "Build",
        body: "We build the ones worth doing, tested against your own examples, running in your environment, with your team able to maintain them.",
        link: { label: "AI application development", href: "/services/ai-application-development" },
      },
      {
        title: "Staff",
        body: "We place the engineers who build and run it, or we send a team of ours. The people who screen them have done the job.",
        link: { label: "Talent and staffing", href: "/services/talent-staffing" },
      },
    ] satisfies TitledItem[],
  },

  /** Cards come from src/content/services.ts (title + summary). */
  services: {
    id: "services",
    eyebrow: "Services",
    heading: "Six services, one accountable team",
    body: "AI work sits on data, cloud and software. We cover those too, so you do not have to coordinate four vendors.",
    cta: { label: "All services", href: "/services" } satisfies Link,
  },

  wayOfWorking: {
    id: "way-of-working",
    confirm: "the sponsor accepts each of the four as a commitment the firm will keep",
    heading: "How we work, in four commitments",
    items: [
      {
        title: "We say what not to build.",
        body: "Every plan we write includes the projects we advise against, and why.",
      },
      {
        title: "We measure before we ship.",
        body: "AI systems get tested against real examples from your work, with a score you can read.",
      },
      {
        title: "You own what we build.",
        body: "Code, documentation and access are handed over. You can run it without us.",
      },
      {
        title: "You know who does the work.",
        body: "You meet the people on your project before it starts.",
      },
    ] satisfies TitledItem[],
  } satisfies Gated & Record<string, unknown>,

  /**
   * The heading itself states the unconfirmed founding-year claim ("Two
   * decades"), and the copy gives no fallback heading, so the whole section
   * is gated on the founding year.
   */
  history: {
    id: "history",
    confirm: "founding year (the heading states two decades); hs-cmo to supply a fallback heading if needed sooner",
    heading: "Two decades inside enterprise IT",
    body: [
      "Horizon began as a technology staffing and services firm",
      fromFact(
        company.foundingYear,
        () => " and has spent about two decades placing engineers and delivering software inside client teams",
      ),
      ". That is why we plan AI work around the people and systems that have to run it. Our delivery teams work from Michigan",
      fromFact(company.india, () => " and India"),
      ".",
    ] satisfies RichText,
    link: { label: "About Horizon", href: "/about" } satisfies Link,
  } satisfies Gated & Record<string, unknown>,

  /** Reserved. Hidden until one client is named with permission. */
  proof: {
    id: "proof",
    confirm: "one client named with written permission, one sentence of what was done, one measured result",
    heading: "Work we can show",
    facts: [] as { label: string; value: string }[],
  } satisfies Gated & Record<string, unknown>,

  close: {
    id: "close",
    heading: "Tell us what you are trying to fix",
    body: [
      "Book a call. Someone who does this work reads every request",
      fromFact(company.replyTime, (time) => ` and replies within ${time}`),
      ".",
    ] satisfies RichText,
    cta: primaryCta,
  },
} as const;
