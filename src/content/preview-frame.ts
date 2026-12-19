import type { Link, PageMeta } from "./types";

/**
 * Fixtures for the hidden design-system preview route /system/frame (HS-027,
 * Engineer 1). Every string is plainly sample text, never a claim. The route is
 * noindex, out of the sitemap, 404s in production, and is deleted at Gate 3.
 */

const sampleLink = (label: string): Link => ({ label, href: "/system/frame" });

export const previewFrame = {
  meta: {
    title: "System preview: frame and scenes (sample)",
    description: "Internal preview of design v2 frame components with sample text. Not a public page.",
    path: "/system/frame",
  } satisfies PageMeta,

  metaCentered: {
    title: "System preview: centred hero (sample)",
    description: "Internal preview of the design v2 centred hero with sample text. Not a public page.",
    path: "/system/frame/centered",
  } satisfies PageMeta,

  metaHeader: {
    title: "System preview: page header and asks (sample)",
    description: "Internal preview of the design v2 page header, sticky ask and CTA band. Not a public page.",
    path: "/system/frame/header",
  } satisfies PageMeta,

  heroFramed: {
    eyebrow: "Sample eyebrow",
    title: "Sample display headline across three lines",
    lead: "Sample lead paragraph. It shows the measure, the colour on ink and how two lines of supporting text sit under the display headline.",
    primary: sampleLink("Sample accent"),
    secondary: sampleLink("Sample secondary"),
    pipeline: {
      label: "Sample pipeline label",
      caption: "Illustrative",
      stages: ["Stage one", "Stage two", "Stage three", "Stage four", "Stage five"],
      current: 2,
      description:
        "Illustration: a sample item moves through stage one, stage two, stage three, stage four and stage five. Current stage: stage three.",
    },
  },

  sections: {
    buttons: { id: "preview-buttons", title: "Buttons on paper, ink and ember" },
    links: { id: "preview-links", title: "Arrow link, arrow circle and highlight" },
    reveal: { id: "preview-reveal", title: "Sample word reveal heading with a marked phrase", highlight: "marked phrase" },
    stack: { id: "preview-stack", title: "Sample stacking cards" },
    centered: { id: "preview-centered" },
    pageHeader: { id: "preview-page-header" },
  },

  buttonLabels: {
    accent: "Sample accent",
    primary: "Sample primary",
    secondary: "Sample secondary",
    ghost: "Sample ghost",
    small: "Sample small",
    large: "Sample large",
    disabled: "Sample disabled",
    loading: "Sample loading",
    arrowLink: "Sample arrow link",
    circleCard: "Sample card with arrow circle",
  },

  surfaces: { paper: "Paper", ink: "Ink", ember: "Ember" },

  revealBlocks: [
    "Sample block one. Block reveals rise 16px and fade in once as they enter the viewport.",
    "Sample block two. With JavaScript off or reduced motion on, this text is simply visible.",
    "Sample block three. Content in the first viewport never animates.",
  ],

  staggerItems: ["Sample item one", "Sample item two", "Sample item three", "Sample item four", "Sample item five", "Sample item six"],

  statement: {
    id: "preview-statement",
    eyebrow: "Sample eyebrow",
    text: "Sample pinned statement that lights word by word as the visitor scrolls through it",
    highlight: "word by word",
    caption: "Sample caption under the statement",
  },

  stack: [
    {
      title: "Sample card one",
      body: "Sample body text for the first card. Each card pins sixteen pixels below the one before it at desktop sizes.",
      terms: ["Sample term", "Sample term two", "Sample term three"],
      schematic: {
        variant: "pipeline" as const,
        stages: ["Stage one", "Stage two", "Stage three", "Stage four"],
        current: 1,
        label: "Illustration: a sample item moves through four stages. Current stage: stage two.",
      },
    },
    {
      title: "Sample card two",
      body: "Sample body text for the second card. Below 1024px wide the cards sit in normal flow.",
      terms: ["Sample term", "Sample term two"],
      schematic: {
        variant: "coverage" as const,
        points: [
          { label: "Sample A", x: 1, y: 0 },
          { label: "Sample B", x: 4, y: 1 },
          { label: "Sample C", x: 2, y: 2 },
          { label: "Sample D", x: 5, y: 3 },
        ],
        label: "Illustration: four sample points labelled A to D on a grid.",
      },
    },
    {
      title: "Sample card three",
      body: "Sample body text for the third card. Under reduced motion nothing is sticky.",
      link: sampleLink("Sample card link"),
    },
  ],

  darkBand: {
    id: "preview-dark-band",
    eyebrow: "Sample eyebrow",
    title: "Sample dark band heading",
    lead: "Sample lead for the dark band. The panel rises from 0.96 to full size as it enters.",
    body: "Sample child content for the band.",
  },

  heroCentered: {
    title: { plain: "Sample centred headline on line one", accent: "sample accent phrase." },
    lead: "Sample supporting line for the centred hero. Two lines at 520 pixels wide.",
    seeker: { prompt: "Sample prompt?", label: "Sample link", href: "/system/frame" },
    employer: sampleLink("Sample button"),
    illustrationLabel: "Illustration: a sample route rising to a ring.",
    showcaseLabel: "Illustration: sample artwork.",
    card: {
      label: "Sample label",
      title: "Sample card title",
      rows: [{ name: "Sample row one", line: "Sample line" }, { name: "Sample row two" }, { name: "Sample row three" }],
      link: sampleLink("Sample card link"),
    },
    strip: { label: "Sample strip", items: ["Sample one", "Sample two", "Sample three"] },
  },

  pageHeader: {
    eyebrow: "Sample eyebrow",
    title: "Sample page header title",
    lead: "Sample page header lead. The ask sentinel sits at its bottom edge.",
    meta: "Sample meta line",
    cta: sampleLink("Sample accent"),
    back: sampleLink("Sample back link"),
  },

  ask: {
    eyebrow: "Sample eyebrow",
    prompt: "Sample sticky ask prompt",
    terms: ["Sample term", "Sample term two"],
    action: sampleLink("Sample action"),
    reassurance: "Sample reassurance line under the action.",
    barPrompt: "Sample bar prompt",
    barAction: sampleLink("Sample"),
  },

  subpages: {
    label: "Preview pages",
    links: [
      { label: "Frame and scenes", href: "/system/frame" },
      { label: "Centred hero", href: "/system/frame/centered" },
      { label: "Page header, sticky ask, CTA band", href: "/system/frame/header" },
    ] satisfies Link[],
  },

  cta: {
    id: "preview-cta-title",
    title: "Sample closing ask heading",
    body: "Sample body that removes the last objection. Confirmed promises only on real pages.",
    cta: sampleLink("Sample accent"),
    secondary: sampleLink("Sample secondary"),
  },
} as const;
