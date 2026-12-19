import { existsSync } from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { about } from "@/content/about";
import { company } from "@/content/company";
import { contact } from "@/content/contact";
import { engagementModels } from "@/content/engagementModels";
import {
  engagementModelsPage,
  hireTalentClose,
  hireTalentOverview,
  howWeWork,
  process,
  requestTalentForm,
  requestTalentPage,
  skillAreasPage,
} from "@/content/hireTalent";
import { home } from "@/content/home";
import {
  footer,
  header,
  headerContactLink,
  navItems,
  primaryCta,
  primaryNav,
  skillAreasPageExists,
  skillAreasPageIndexable,
  solutionsPageExists,
  solutionsPageIndexable,
} from "@/content/nav";
import { MIN_CONFIRMED_SKILL_AREAS, skillAreas } from "@/content/skillAreas";
import { solutions } from "@/content/solutions";
import { errorPage, notFound } from "@/content/system";
import type { PageMeta } from "@/content/types";
import {
  confirmed,
  fromFact,
  isReviewMode,
  isReviewTagging,
  isShown,
  resolveText,
  reveal,
  revealed,
  revealFact,
  reviewParts,
  shown,
} from "@/lib/content";
import { ReviewIndicator } from "@/components/review/ReviewIndicator";
import { FactRows } from "@/components/sections/FactRows";
import { FaqList } from "@/components/sections/FaqList";
import { RichTextView } from "@/components/sections/RichTextView";
import { FactValue, Gate, RevealList } from "@/components/sections/Unconfirmed";

const appDir = path.resolve(__dirname, "../../src/app");

/** Content owned by the employer and platform pages (HS-033, HS-040 to HS-042, HS-044). */
const ownContent = {
  about,
  company,
  contact,
  engagementModels,
  engagementModelsPage,
  hireTalentClose,
  hireTalentOverview,
  howWeWork,
  process,
  requestTalentForm,
  requestTalentPage,
  skillAreasPage,
  skillAreas,
  solutions,
  primaryNav,
  navItems,
  primaryCta,
  headerContactLink,
  header,
  footer,
  notFound,
  errorPage,
};

/** Every string anywhere in the content, with its path. */
function collectStrings(value: unknown, at: string, out: { path: string; text: string }[] = []) {
  if (typeof value === "string") out.push({ path: at, text: value });
  else if (Array.isArray(value)) value.forEach((item, index) => collectStrings(item, `${at}[${index}]`, out));
  else if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) collectStrings(child, `${at}.${key}`, out);
  }
  return out;
}

/** Every { title, description, path } object in the content. */
function collectMeta(value: unknown, out: PageMeta[] = []): PageMeta[] {
  if (Array.isArray(value)) value.forEach((item) => collectMeta(item, out));
  else if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    if (typeof record.title === "string" && typeof record.description === "string" && typeof record.path === "string") {
      out.push(record as PageMeta);
    }
    Object.values(record).forEach((child) => collectMeta(child, out));
  }
  return out;
}

function pageExists(route: string): boolean {
  return existsSync(path.join(appDir, route.split(/[?#]/)[0], "page.tsx"));
}

const html = (element: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(element);

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("page metadata", () => {
  const metas = collectMeta(ownContent);

  it("covers every employer and company route, each with a page file", () => {
    expect(new Set(metas.map((m) => m.path))).toEqual(
      new Set([
        "/hire-talent",
        "/hire-talent/engagement-models",
        "/hire-talent/skill-areas",
        "/hire-talent/how-we-work",
        "/hire-talent/request-talent",
        "/solutions",
        "/about",
        "/contact",
      ]),
    );
    for (const meta of metas) expect(pageExists(meta.path), meta.path).toBe(true);
  });

  it("has unique titles and descriptions", () => {
    expect(new Set(metas.map((m) => m.title)).size).toBe(metas.length);
    expect(new Set(metas.map((m) => m.description)).size).toBe(metas.length);
  });

  it.each(metas.map((m) => [m.path, m] as const))("%s has a title of 60 or fewer and a description of 160 or fewer", (_p, meta) => {
    expect(meta.title.length).toBeLessThanOrEqual(60);
    expect(meta.description.length).toBeLessThanOrEqual(160);
    expect(meta.description.length).toBeGreaterThan(50);
  });
});

describe("navigation", () => {
  const links = [
    ...navItems.flatMap((item) => [item, ...(item.children ?? [])]),
    primaryCta,
    headerContactLink,
    ...footer.columns.flatMap((column) => column.links),
    ...footer.legalBar,
  ];

  it("has the v2 primary order and the single Request talent button", () => {
    expect(primaryNav.map((item) => item.label)).toEqual(["Hire Talent", "Find Jobs", "Company"]);
    expect(primaryCta).toEqual({ label: "Request talent", href: "/hire-talent/request-talent" });
    expect(footer.legalBar.map((link) => link.label)).toEqual([
      "Privacy Policy",
      "Terms of Use",
      "EEO and Accommodation",
      "Accessibility",
      "Recruitment Fraud",
    ]);
  });

  it("drops Skill areas and Solutions while their content is unconfirmed", () => {
    const hrefs = links.map((link) => link.href);
    expect(skillAreasPageExists()).toBe(false);
    expect(solutionsPageExists()).toBe(false);
    expect(hrefs).not.toContain("/hire-talent/skill-areas");
    expect(hrefs).not.toContain("/solutions");
  });

  it("only links to internal routes", () => {
    for (const link of links) {
      expect(link.href, link.label).toMatch(/^\/(?!\/)/);
    }
  });

  it("has no external hrefs anywhere in content (standalone rule)", () => {
    const hrefs = collectStrings({ ...ownContent, home }, "content").filter((s) => /\.href$/.test(s.path));
    for (const { path: at, text } of hrefs) expect(text, at).toMatch(/^(\/|#|mailto:|tel:)/);
  });
});

describe("hire talent", () => {
  it("has exactly the three engagement models with stable anchors (A3)", () => {
    expect(engagementModels.map((model) => model.slug)).toEqual(["contract", "contract-to-hire", "direct-hire"]);
    for (const model of engagementModels) {
      expect(model.howItWorks.length).toBeGreaterThanOrEqual(3);
      expect(model.howItWorks.length).toBeLessThanOrEqual(5);
      expect(model.name.length).toBeLessThanOrEqual(30);
      expect(model.oneLine.length).toBeLessThanOrEqual(120);
      expect(model.bestFor.length).toBeLessThanOrEqual(160);
      expect(confirmed(model.typicalTimeline)).toBeUndefined();
      expect(confirmed(model.terms)).toBeUndefined();
    }
  });

  it("gates every skill area on C3, so the skill-areas page stays out until 3 are confirmed", () => {
    expect(skillAreas.length).toBe(7);
    expect(shown(skillAreas)).toEqual([]);
    expect(skillAreas.map((area) => area.slug)).not.toContain("ai-ml");
    expect(skillAreasPageIndexable()).toBe(false);
    expect(MIN_CONFIRMED_SKILL_AREAS).toBe(3);
  });

  it("keeps at least three overview FAQ answers with every gated item and sentence hidden", () => {
    const visible = shown(hireTalentOverview.faq.items);
    expect(visible.length).toBeGreaterThanOrEqual(3);
    for (const item of visible) expect(resolveText(item.answer).length).toBeGreaterThan(20);
  });

  it("hides comparison rows that rest on C9 or C10 (no 'Horizon or its partner')", () => {
    const rows = shown(engagementModelsPage.comparison.rows).map((row) => row.label);
    expect(rows).toEqual(["Best for", "How it starts", "You decide"]);
    expect(JSON.stringify(engagementModelsPage)).not.toMatch(/its partner/i);
  });

  it("ships the generic process and hides the detailed one until C6", () => {
    expect(process.generic).toHaveLength(4);
    expect(isShown(process.detailed)).toBe(false);
    expect(process.detailed.steps).toHaveLength(6);
    expect(resolveText(howWeWork.lead)).toBe("If any step is unclear, ask us before you send a requisition.");
  });

  it("ships at least two 'what we do not do' bullets", () => {
    expect(hireTalentOverview.notDo.items.filter((item) => typeof item === "string").length).toBeGreaterThanOrEqual(2);
  });

  it("never mentions visas, H-1B, W-2, 1099, corp-to-corp or E-Verify (A5, A6)", () => {
    const text = collectStrings(ownContent, "content")
      .filter((s) => !/\.confirm$/.test(s.path))
      .map((s) => s.text)
      .join("\n");
    expect(text).not.toMatch(/\bvisa\b|H-1B|\bW-2\b|\b1099\b|corp-to-corp|\bC2C\b|E-Verify/i);
  });
});

describe("solutions", () => {
  it("gates each of the four offerings on C17 and drops the page when none is confirmed", () => {
    expect(solutions.items.map((item) => item.id)).toEqual(["ai", "data", "cloud", "software"]);
    for (const item of solutions.items) expect(item.confirm).toMatch(/^C17/);
    expect(solutionsPageIndexable()).toBe(false);
    expect(solutions.close.cta.href).toBe("/contact?topic=project");
  });

  it("uses no banned phrases in body copy", () => {
    const text = JSON.stringify({ ...solutions, meta: undefined, eyebrow: undefined });
    expect(text).not.toMatch(/AI-first|AI-powered|end-to-end/i);
  });
});

describe("contact", () => {
  it("keeps the supplier topic out until C18 and offers the other six", () => {
    expect(shown(contact.form.topics).map((topic) => topic.value)).toEqual([
      "hiring",
      "job",
      "consultant",
      "verification",
      "project",
      "other",
    ]);
  });

  it("shows only the fallback line while every office fact is unconfirmed", () => {
    expect(contact.offices.items.every((item) => confirmed(item.value) === undefined)).toBe(true);
    expect(contact.offices.fallback.length).toBeGreaterThan(0);
  });
});

describe("unconfirmed facts (strict gates)", () => {
  it("no content string contains a raw [confirm marker", () => {
    const offenders = collectStrings({ ...ownContent, home }, "content").filter((s) => s.text.includes("[confirm"));
    expect(offenders).toEqual([]);
  });

  it("confirmed() hides any fact with a confirm note", () => {
    expect(confirmed({ value: "x", confirm: "pending" })).toBeUndefined();
    expect(confirmed({ value: null })).toBeUndefined();
    expect(confirmed({ value: "x" })).toBe("x");
    expect(confirmed(company.email)).toBeUndefined();
  });

  it("resolveText drops unconfirmed segments and uses the copy fallback", () => {
    expect(resolveText(["a", { value: " b", confirm: "c" }, "."])).toBe("a.");
    expect(resolveText(["a", { value: " b" }, "."])).toBe("a b.");
    expect(resolveText([{ value: "For years we", confirm: "c", fallback: "We" }, " go"])).toBe("We go");
    expect(fromFact({ value: 3, confirm: "x" }, (n) => `${n} years`)).toEqual({ value: "3 years", confirm: "x" });
    expect(resolveText([fromFact({ value: 3, confirm: "x" }, (n) => `${n} years`)])).toBe("");
  });

  it("unconfirmed sentences still read correctly", () => {
    expect(resolveText(about.lead)).toBe(
      "Horizon Softech is an IT staffing and consulting firm. We place IT professionals in contract, contract-to-hire and direct-hire roles with U.S. employers, and we take on defined IT projects alongside.",
    );
    // About story (HS-052): the statement is the copy's fallback sentence; every paragraph after it is gated.
    expect(about.story.statement).toBe(
      "Horizon places IT professionals with U.S. employers, in contract, contract-to-hire and direct-hire roles.",
    );
    for (const paragraph of about.story.paragraphs) expect(resolveText(paragraph)).toBe("");
    expect(resolveText(requestTalentPage.lead)).toBe("Tell us the role, where it sits and when you need someone.");
    expect(resolveText(hireTalentClose.body)).toBe(
      "Tell us the role, the location and the start date. A recruiter will take it from there.",
    );
    expect(resolveText(contact.replyLine)).toBe("");
    expect(resolveText(requestTalentForm.notLive)).toMatch(/Please check back soon\.$/);
  });

  it("resolved text never has doubled spaces", () => {
    for (const { text } of collectStrings(ownContent, "content")) expect(text).not.toMatch(/ {2}/);
  });
});

describe("review mode", () => {
  const gatedFact = { value: "Revealed value", confirm: "C4: test" };
  const gatedBlock = { confirm: "C6: test" };

  it("is off by default in tests and in production, whatever HS_REVIEW says", () => {
    expect(isReviewMode()).toBe(false);
    expect(html(createElement(ReviewIndicator))).toBe("");
    for (const flag of ["1", "tags"]) {
      vi.stubEnv("NODE_ENV", "production");
      vi.stubEnv("HS_REVIEW", flag);
      expect(isReviewMode()).toBe(false);
      expect(isReviewTagging()).toBe(false);
    }
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("HS_REVIEW", "yes");
    expect(isReviewMode()).toBe(false);
  });

  it("development with HS_REVIEW=1 reveals unconfirmed content with no per-item tag and one page indicator", () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("HS_REVIEW", "1");
    expect(isReviewMode()).toBe(true);
    expect(isReviewTagging()).toBe(false);
    expect(revealFact({ value: "Sample", confirm: "sample content" })).toEqual({ value: "Sample", unconfirmed: true });
    const markup = [
      html(createElement(Gate, { block: gatedBlock }, "Block body")),
      html(createElement(RichTextView, { text: ["Shown.", { value: " Revealed.", confirm: "c" }] })),
      html(createElement(FactRows, { facts: [{ label: "Phone", value: gatedFact }] })),
      html(createElement(RevealList, { items: [gatedFact] })),
      html(createElement(FaqList, { id: "faq", items: [{ question: "Q?", answer: "A.", ...gatedBlock }] })),
    ].join("");
    expect(markup).toContain("Block body");
    expect(markup).toContain("Shown. Revealed.");
    expect(markup).toContain("Revealed value");
    expect(markup).toContain("Q?");
    expect(markup).not.toContain("Unconfirmed");
    expect(html(createElement(ReviewIndicator))).toContain("Review mode: includes unconfirmed and sample content");
  });

  it.each(["1", "tags"])("production never reveals or tags, even with HS_REVIEW=%s", (flag) => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("HS_REVIEW", flag);
    expect(html(createElement(ReviewIndicator))).toBe("");
    expect(reveal(gatedBlock)).toBeNull();
    expect(revealFact(gatedFact)).toBeUndefined();
    expect(revealed(skillAreas)).toEqual([]);
    expect(reviewParts(["a", { value: " b", confirm: "c" }])).toEqual([{ kind: "text", text: "a" }]);
    expect(skillAreasPageExists()).toBe(false);
    expect(solutionsPageExists()).toBe(false);

    const markup = [
      html(createElement(Gate, { block: gatedBlock, section: false }, "Hidden block")),
      html(createElement(RichTextView, { text: ["Shown.", { value: " Hidden.", confirm: "c" }] })),
      html(createElement(FactRows, { facts: [{ label: "Phone", value: gatedFact }] })),
      html(createElement(RevealList, { items: [gatedFact] })),
      html(createElement(FaqList, { id: "faq", items: [{ question: "Q?", answer: "A.", ...gatedBlock }] })),
    ].join("");
    expect(markup).toBe("Shown.");
    expect(markup).not.toContain("Unconfirmed");
  });

  it("development with HS_REVIEW=tags reveals unconfirmed content and tags each piece", () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("HS_REVIEW", "tags");
    expect(isReviewMode()).toBe(true);
    expect(isReviewTagging()).toBe(true);
    expect(html(createElement(ReviewIndicator))).toContain("Review mode");
    expect(reveal(gatedBlock)).toBe("unconfirmed");
    expect(reveal({})).toBe("confirmed");
    expect(revealFact(gatedFact)).toEqual({ value: "Revealed value", unconfirmed: true });
    expect(revealFact({ value: null, confirm: "x" })).toBeUndefined();
    expect(revealed(skillAreas)).toHaveLength(skillAreas.length);
    expect(skillAreasPageExists()).toBe(true);
    expect(solutionsPageExists()).toBe(true);

    const tag = /data-unconfirmed=""[^>]*>Unconfirmed</;
    const cases = [
      html(createElement(Gate, { block: gatedBlock }, "Block body")),
      html(createElement(RichTextView, { text: ["Shown.", { value: " Revealed.", confirm: "c" }] })),
      html(createElement(FactRows, { facts: [{ label: "Phone", value: gatedFact }] })),
      html(createElement(RevealList, { items: [gatedFact] })),
      html(createElement(FaqList, { id: "faq", items: [{ question: "Q?", answer: "A.", ...gatedBlock }] })),
      html(createElement(FactValue<string>, { fact: gatedFact })),
    ];
    for (const markup of cases) expect(markup).toMatch(tag);
    expect(cases[1]).toContain("Revealed.");
  });

  it("keeps strict helpers strict in review mode (metadata, JSON-LD, sitemap)", () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("HS_REVIEW", "1");
    expect(confirmed(gatedFact)).toBeUndefined();
    expect(isShown(gatedBlock)).toBe(false);
    expect(shown(skillAreas)).toEqual([]);
    expect(resolveText(["a", { value: " b", confirm: "c" }])).toBe("a");
    expect(skillAreasPageIndexable()).toBe(false);
    expect(solutionsPageIndexable()).toBe(false);
  });

  it("leaves confirmed content untagged", () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("HS_REVIEW", "tags");
    expect(html(createElement(Gate, { block: {} }, "Plain"))).toBe("Plain");
    expect(html(createElement(RichTextView, { text: "Plain" }))).toBe("Plain");
  });
});
