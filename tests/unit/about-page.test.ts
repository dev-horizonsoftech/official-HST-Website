import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutStory } from "@/components/about/AboutStory";
import { aboutStats } from "@/components/about/aboutStats";
import { about } from "@/content/about";
import { engagementModels } from "@/content/engagementModels";
import { MIN_CONFIRMED_SKILL_AREAS, skillAreas } from "@/content/skillAreas";
import { shown } from "@/lib/content";

/*
 * HS-052: the About hero and story block. Review mode cannot be toggled on the running
 * dev server, so production behaviour (no sample content, nothing unconfirmed, no label
 * without its figure, no facts heading when no fact shows) is proven here by rendering
 * the sections under each mode.
 */

const hero = () => renderToStaticMarkup(createElement(AboutHero));
const story = () => renderToStaticMarkup(createElement(AboutStory));
const decode = (text: string) => text.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");

const { story: s, facts } = about;
const modelCount = String(shown(engagementModels).length);
const skillAreasLive = shown(skillAreas).length >= MIN_CONFIRMED_SKILL_AREAS;
/** Figures production can show today: the model count, plus the skill areas once C3 is met (Founded is null). */
const liveFigures = 1 + (skillAreasLive ? 1 : 0);

/** The figure row's items as [figure, label] pairs. */
function statPairs(markup: string): [string, string][] {
  const list = markup.match(/<ul data-reveal="group"[^>]*>([\s\S]*?)<\/ul>/)?.[1] ?? "";
  return [...list.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map((item) => {
    const spans = [...item[1].matchAll(/<span class="([^"]*)">([^<]*)/g)];
    return [decode(spans[0]?.[2] ?? ""), decode(spans[1]?.[2] ?? "").trim()];
  });
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("About content (HS-052)", () => {
  it("keeps every sample piece behind the sample note, reading as sample", () => {
    expect(s.note.confirm).toBe("sample content");
    expect(s.note.signature).toMatch(/^Sample /);
    for (const logo of s.note.logos) expect(logo).toMatch(/^Sample /);
  });

  it("gates every story paragraph and every company fact", () => {
    for (const paragraph of s.paragraphs) for (const segment of paragraph) expect(segment.confirm).toBeTruthy();
    for (const item of facts.items) expect(typeof item.value === "object" && item.value.confirm).toBeTruthy();
  });

  it("keeps the principles block Engineer B reads unchanged", () => {
    expect(about.principles.id).toBe("principles");
    expect(about.principles.items).toHaveLength(4);
  });

  it("builds the figure row in reference order with the C3 rule", () => {
    const stats = aboutStats();
    expect(stats.map((stat) => stat.label)).toEqual(["Founded", "Engagement models", "Skill areas"]);
    expect(stats[1].value).toBe(modelCount);
    if (!skillAreasLive) expect(stats[2].value).toMatchObject({ confirm: expect.stringMatching(/^C3/) });
  });
});

describe.each(["1", "tags"])("About in production (HS_REVIEW=%s ignored)", (flag) => {
  it("hero: one h1, the strict lead, the engagement models as the trust row", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("HS_REVIEW", flag);
    const markup = hero();

    expect(markup.match(/<h1[\s>]/g)).toHaveLength(1);
    expect(markup).toContain(about.h1);
    expect(markup).not.toContain("in the United States");
    for (const model of shown(engagementModels)) expect(markup).toContain(model.name);
    expect(markup).toContain('data-media-slot="about-hero"');
    expect(markup).toContain('fetchPriority="high"');
    expect(markup).not.toContain("Unconfirmed");
  });

  it("story: statement only in the card, no sample piece, no unconfirmed fact", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("HS_REVIEW", flag);
    const markup = story();

    expect(markup).toContain(s.statement);
    expect(markup).not.toContain("data-about-sample");
    expect(markup).not.toMatch(/Sample/);
    expect(markup).not.toContain("Unconfirmed");
    for (const paragraph of s.paragraphs) for (const segment of paragraph) expect(markup).not.toContain(segment.value);
    for (const slot of [s.images.beside, ...s.images.below]) expect(markup).toContain(`data-media-slot="${slot}"`);
  });

  it("figure row: absent while fewer than two figures show (today only the model count is real)", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("HS_REVIEW", flag);
    const markup = story();

    expect(liveFigures).toBeLessThan(2);
    expect(markup).not.toContain('data-reveal="group"');
    expect(markup).not.toContain("text-figure");
    expect(markup).not.toContain(">Engagement models<");
  });

  it("facts block: absent, heading and all, while no company fact is confirmed", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("HS_REVIEW", flag);
    const markup = story();

    expect(markup).not.toContain("data-about-facts");
    expect(markup).not.toContain(facts.heading);
    for (const item of facts.items) expect(markup).not.toContain(`>${item.label}<`);
  });
});

describe("About in review mode (HS_REVIEW=1, development)", () => {
  it("shows the sample quote mark, signature and ticker, untagged", () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("HS_REVIEW", "1");
    const markup = story();

    expect(markup).toContain('data-about-sample="quote"');
    expect(markup).toContain('data-about-sample="signature"');
    expect(markup).toContain('data-about-sample="ticker"');
    expect(markup).toContain(s.note.signature);
    for (const paragraph of s.paragraphs) for (const segment of paragraph) expect(decode(markup)).toContain(segment.value);
    expect(markup).not.toContain("Unconfirmed");
  });

  it("ticker: one spoken copy, the duplicate hidden", () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("HS_REVIEW", "1");
    // From the ticker to the photos that follow the card (the figure row's list comes later).
    const ticker = (story().split('data-about-sample="ticker"')[1] ?? "").split("data-media-slot")[0];

    expect(ticker.match(/<ul[\s>]/g)).toHaveLength(2);
    expect(ticker.match(/<ul aria-hidden="true"/g)).toHaveLength(1);
  });

  it("figure row: two or more figures, each label with its figure, at the figure size", () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("HS_REVIEW", "1");
    const pairs = statPairs(story());

    expect(pairs.length).toBeGreaterThanOrEqual(2);
    for (const [figure, label] of pairs) {
      expect(figure).not.toBe("");
      expect(label).not.toBe("");
    }
    expect(pairs).toContainEqual([modelCount, "Engagement models"]);
    expect(story()).toContain("text-figure");
    expect(story()).not.toContain("text-panel");
  });

  it("facts block: chip h3 under the section h2, then a dl of the facts with the phone linked", () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("HS_REVIEW", "1");
    const markup = story();
    const block = markup.split("data-about-facts")[1] ?? "";

    expect(markup.indexOf("<h2")).toBeLessThan(markup.indexOf("<h3"));
    expect(block).toMatch(new RegExp(`<h3 class="flex"><span[^>]*>[\\s\\S]*?</span>${facts.heading}</span></h3>`));
    expect(block).toContain("<dl");
    expect(block.match(/<dt[\s>]/g)).toHaveLength(facts.items.filter((item) => typeof item.value !== "object" || item.value.value !== null).length);
    expect(block).toContain('href="tel:+12486621606"');
    // Its own construction: no cream card fill and no 2px ink rule from FactRows.
    expect(block.split("</dl>")[0]).not.toMatch(/bg-cream p-|border-t-2/);
  });

  it("tags each revealed piece under HS_REVIEW=tags", () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("HS_REVIEW", "tags");
    expect(story()).toContain('data-unconfirmed=""');
  });
});
