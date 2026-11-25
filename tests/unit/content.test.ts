import { describe, expect, it } from "vitest";
import { about } from "@/content/about";
import { careers, jobs } from "@/content/careers";
import { company } from "@/content/company";
import { contact } from "@/content/contact";
import { home } from "@/content/home";
import { cookieBanner, privacy, terms } from "@/content/legal";
import { footer, primaryCta, primaryNav } from "@/content/nav";
import { services, servicesIndex } from "@/content/services";
import { errorPage, notFound } from "@/content/system";
import type { PageMeta } from "@/content/types";
import { confirmed, fromFact, isShown, resolveText, shown } from "@/lib/content";

const allContent = {
  about,
  careers,
  jobs,
  company,
  contact,
  home,
  privacy,
  terms,
  cookieBanner,
  primaryNav,
  primaryCta,
  footer,
  services,
  servicesIndex,
  notFound,
  errorPage,
};

/** Every string anywhere in the content, with its path. */
function collectStrings(value: unknown, path: string, out: { path: string; text: string }[] = []) {
  if (typeof value === "string") out.push({ path, text: value });
  else if (Array.isArray(value)) value.forEach((item, index) => collectStrings(item, `${path}[${index}]`, out));
  else if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) collectStrings(child, `${path}.${key}`, out);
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

const launchRoutes = new Set(["/", "/services", "/about", "/careers", "/contact", "/privacy", "/terms"]);
for (const service of services) launchRoutes.add(`/services/${service.slug}`);

describe("services", () => {
  it("has six services with unique slugs and orders 1 to 6", () => {
    expect(services).toHaveLength(6);
    expect(new Set(services.map((s) => s.slug)).size).toBe(services.length);
    expect(services.map((s) => s.order)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it.each(services.map((s) => [s.slug, s] as const))("%s has every required field", (slug, service) => {
    expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    expect(service.meta.path).toBe(`/services/${slug}`);
    for (const text of [service.title, service.summary, service.h1, resolveText(service.intro)]) {
      expect(text.trim().length).toBeGreaterThan(0);
    }
    expect(shown(service.capabilities.items).length).toBeGreaterThan(0);
    expect(service.engagement.steps.length).toBeGreaterThanOrEqual(3);
    expect(service.outcomes.items.length).toBeGreaterThan(0);
    expect(shown(service.faq.items).length).toBeGreaterThan(0);
    expect(service.cta.action.href).toBe("/contact");
  });
});

describe("page metadata", () => {
  const metas = collectMeta(allContent);

  it("covers every launch route", () => {
    expect(new Set(metas.map((m) => m.path))).toEqual(launchRoutes);
  });

  it.each(metas.map((m) => [m.path, m] as const))("%s has a title under 60 and description under 160", (_path, meta) => {
    expect(meta.title.length).toBeLessThan(60);
    expect(meta.description.length).toBeLessThan(160);
    expect(meta.description.length).toBeGreaterThan(50);
  });
});

describe("navigation", () => {
  const links = [...primaryNav, primaryCta, ...footer.company, ...footer.legal];

  it("only links to internal launch routes", () => {
    for (const link of links) {
      expect(link.href.startsWith("/")).toBe(true);
      expect(link.href.startsWith("//")).toBe(false);
      expect(launchRoutes.has(link.href)).toBe(true);
    }
  });

  it("has no external hrefs anywhere in content (standalone rule)", () => {
    const hrefs = collectStrings(allContent, "content").filter((s) => /\.href$/.test(s.path));
    for (const { path, text } of hrefs) {
      expect(text, path).toMatch(/^(\/|#|mailto:|tel:)/);
    }
  });
});

describe("unconfirmed facts", () => {
  it("no content string contains a raw [confirm marker", () => {
    const offenders = collectStrings(allContent, "content").filter((s) => s.text.includes("[confirm"));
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
    expect(resolveText([fromFact({ value: 3 }, (n) => `${n} years`)])).toBe("3 years");
  });

  it("unconfirmed sentences still read correctly", () => {
    expect(resolveText(about.h1)).toBe("A technology firm that has worked inside client teams");
    expect(resolveText(about.lead)).toBe(
      "Horizon Softech is headquartered in Troy, Michigan. We advise on AI, build it, and staff the teams that run it.",
    );
    expect(resolveText(contact.lead)).toBe("A person who does this work reads every request. No sales sequence.");
    expect(resolveText(home.close.body)).toBe("Book a call. Someone who does this work reads every request.");
    expect(resolveText(about.story.body[0])).toMatch(/^Horizon began as a technology staffing and services firm\. We have placed/);
  });

  it("gates whole sections that rest on unconfirmed material", () => {
    expect(isShown(home.wayOfWorking)).toBe(false);
    expect(isShown(home.history)).toBe(false);
    expect(isShown(home.proof)).toBe(false);
    expect(isShown(about.principles)).toBe(false);
    expect(isShown(privacy)).toBe(false);
    expect(isShown(terms)).toBe(false);
    expect(jobs).toEqual([]);
  });

  it("resolved text never has doubled spaces or a space before punctuation", () => {
    const richTexts = collectStrings(allContent, "content")
      .filter((s) => !/\.(confirm|href|path)$/.test(s.path))
      .map((s) => s.text);
    for (const text of richTexts) expect(text).not.toMatch(/ {2}/);
    for (const service of services) {
      for (const item of shown(service.faq.items)) expect(resolveText(item.answer)).not.toMatch(/\s[.,]/);
    }
  });
});
