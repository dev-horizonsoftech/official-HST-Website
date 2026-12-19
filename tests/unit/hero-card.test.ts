import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HomeHero } from "@/components/home/HomeHero";
import { homeHero } from "@/content/homeHero";

/*
 * HS-051: the Home hero's floating card. Review mode cannot be toggled on a running
 * dev server, so the production behaviour (no sample figure, no sample logo, the
 * fallback label instead) is proven here by rendering the hero under each mode.
 */

const { card } = homeHero;

/** The card link's markup, from its opening tag to the first closing anchor. */
function cardMarkup(): string {
  const page = renderToStaticMarkup(createElement(HomeHero));
  // The card is the hero's only link to the board that carries an aria-label.
  const start = [...page.matchAll(/<a [^>]*>/g)].find(
    (m) => m[0].includes(`href="${card.href}"`) && m[0].includes("aria-label="),
  )?.index ?? -1;
  expect(start).toBeGreaterThanOrEqual(0);
  return page.slice(start, page.indexOf("</a>", start) + "</a>".length);
}

const decode = (text: string) =>
  text.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

/** The link's aria-label. */
function accessibleName(markup: string): string {
  const match = markup.match(/^<a [^>]*aria-label="([^"]*)"/);
  expect(match).not.toBeNull();
  return decode(match?.[1] ?? "");
}

/**
 * The card's visible text the way axe's label-content-name-mismatch reads it: every text
 * node in document order joined with NO separator (so missing whitespace between blocks
 * fuses words), and aria-hidden does not exclude on-screen text (the sample logo).
 */
function visibleText(markup: string): { strings: string[]; joined: string } {
  const strings: string[] = [];
  let joined = "";
  for (const token of markup.match(/<[^>]+>|[^<]+/g) ?? []) {
    if (token.startsWith("<")) continue;
    const text = decode(token);
    joined += text;
    if (text.trim()) strings.push(text.trim());
  }
  return { strings, joined };
}

/** axe's token rule: lower case, anything not a letter or digit splits words. */
const tokens = (text: string) => text.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);

/** axe's test: the visible tokens appear in the name as one contiguous run. */
function containedInName(visible: string, name: string): boolean {
  const needle = tokens(visible);
  const haystack = tokens(name);
  for (let i = 0; i + needle.length <= haystack.length; i++) {
    if (needle.every((word, j) => haystack[i + j] === word)) return true;
  }
  return false;
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("Home hero card", () => {
  it("keeps its sample figure and logo out of the content's production shape", () => {
    expect(card.stat.confirm).toBe("sample content");
    expect(card.logo.confirm).toBe("sample content");
    expect(card.fallback).not.toBe("");
  });

  it.each([
    ["production", "1", [card.chip, card.line, card.fallback]],
    ["development", "1", [card.logo.text, card.chip, card.line, card.stat.value, card.stat.label]],
  ] as const)("WCAG 2.5.3: the accessible name contains the visible text (%s, HS_REVIEW=%s)", (env, flag, expected) => {
    vi.stubEnv("NODE_ENV", env);
    vi.stubEnv("HS_REVIEW", flag);
    const markup = cardMarkup();
    const name = accessibleName(markup);
    const { strings, joined } = visibleText(markup);

    // Every string the card shows, in order, and nothing else.
    expect(strings).toEqual(expected);
    // axe's check on the fused text: fails if blocks run together ("rolesSearch") or a string is missing.
    expect(containedInName(joined, name)).toBe(true);
    // And the name says nothing the card does not show.
    expect(tokens(name)).toEqual(tokens(joined));
  });

  it.each(["1", "tags"])("production (HS_REVIEW=%s ignored): no sample figure or logo, fallback row instead", (flag) => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("HS_REVIEW", flag);
    const markup = cardMarkup();

    expect(markup).toContain(`href="${card.href}"`);
    expect(markup).toContain(card.chip);
    expect(markup).toContain(card.line);
    expect(markup).toContain("data-hero-card-fallback");
    expect(markup).toContain(card.fallback);
    expect(markup).not.toContain("data-hero-card-stat");
    expect(markup).not.toContain("data-hero-card-logo");
    expect(markup).not.toContain(card.stat.label);
    expect(markup).not.toContain(card.logo.text);
    expect(markup).not.toContain("Unconfirmed");
  });

  it("review mode (HS_REVIEW=1, development): sample figure and logo, no fallback, no tags", () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("HS_REVIEW", "1");
    const markup = cardMarkup();

    expect(markup).toContain("data-hero-card-stat");
    expect(markup).toContain(card.stat.value);
    expect(markup).toContain(card.stat.label);
    expect(markup).toContain("data-hero-card-logo");
    expect(markup).toContain(card.logo.text);
    expect(markup).not.toContain("data-hero-card-fallback");
    expect(markup).not.toContain("Unconfirmed");
  });

  it("review mode with tags marks both sample pieces", () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("HS_REVIEW", "tags");
    expect(cardMarkup().match(/data-unconfirmed=""/g)).toHaveLength(2);
  });

  it.each(["production", "development"] as const)("is one link with no nested link or form control (%s)", (env) => {
    vi.stubEnv("NODE_ENV", env);
    vi.stubEnv("HS_REVIEW", "1");
    const markup = cardMarkup();

    expect(markup.match(/<a[\s>]/g)).toHaveLength(1);
    expect(markup).not.toMatch(/<(form|input|button|select|textarea)[\s>]/);
    // The accessible name comes from aria-label; the photo tile and arrow are decorative.
    expect(markup).toMatch(/<span aria-hidden="true" class="relative hidden/);
  });
});
