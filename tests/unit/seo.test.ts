import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import nextConfig, {
  buildRedirects,
  hasConfirmedSolution,
  legacyPageRedirects,
  retiredRouteRedirects,
} from "../../next.config";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { company } from "@/content/company";
import type { Fact } from "@/content/types";
import { confirmed } from "@/lib/content";
import { absoluteUrl, organizationJsonLd, serializeJsonLd, sitemapJobPaths, sitemapPages } from "@/lib/seo";

const appDir = path.resolve(__dirname, "../../src/app");

/** True when a page file exists for the path (the fragment and query are ignored). */
function routeExists(route: string): boolean {
  const pathname = route.split(/[?#]/)[0];
  return existsSync(path.join(appDir, pathname, "page.tsx"));
}

/** Every string inside a value (leaf strings of objects and arrays). */
function leafStrings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (typeof value === "number") return [String(value)];
  if (Array.isArray(value)) return value.flatMap(leafStrings);
  if (value && typeof value === "object") return Object.values(value).flatMap(leafStrings);
  return [];
}

describe("sitemap", () => {
  const pages = sitemapPages();
  const entries = sitemap();

  it("lists one absolute URL on the company origin per indexable page, then open jobs", () => {
    expect(entries.map((entry) => entry.url)).toEqual(
      [...pages.map((page) => page.path), ...sitemapJobPaths()].map((p) => absoluteUrl(p)),
    );
    for (const entry of entries) expect(entry.url.startsWith(company.siteUrl)).toBe(true);
    expect(new Set(entries.map((entry) => entry.url)).size).toBe(entries.length);
  });

  it("drops retired routes and pages that are gated (skill areas, solutions, apply)", () => {
    const paths = pages.map((page) => page.path);
    for (const retired of ["/services", "/careers", "/hire-talent/skill-areas", "/solutions"]) {
      expect(paths).not.toContain(retired);
    }
    expect(paths.some((p) => p.endsWith("/apply"))).toBe(false);
  });

  it.each(pages.map((page) => [page.path, page] as const))(
    "%s exists and has a title of 60 or fewer and a description of 160 or fewer",
    (route, meta) => {
      expect(routeExists(route), `no page file for ${route}`).toBe(true);
      expect(meta.title.length).toBeLessThanOrEqual(60);
      expect(meta.description.length).toBeLessThanOrEqual(160);
      expect(meta.description.length).toBeGreaterThan(0);
    },
  );

  it("robots points at the sitemap on the same origin and keeps apply pages out", () => {
    const rules = robots();
    expect(rules.sitemap).toBe(absoluteUrl("/sitemap.xml"));
    expect(JSON.stringify(rules.rules)).toContain("/jobs/*/apply");
  });
});

/** Every v2 destination, without the fragment. */
const v2Routes = new Set([
  "/",
  "/hire-talent",
  "/hire-talent/engagement-models",
  "/hire-talent/how-we-work",
  "/hire-talent/request-talent",
  "/jobs",
  "/jobs/faq",
  "/solutions",
  "/about",
  "/contact",
]);

describe("redirects", () => {
  it("are all permanent: 8 retired routes plus one per legacy page id", async () => {
    const redirects = (await nextConfig.redirects?.()) ?? [];
    expect(redirects).toHaveLength(retiredRouteRedirects.length + legacyPageRedirects.length);
    expect(retiredRouteRedirects).toHaveLength(8);
    expect(legacyPageRedirects).toHaveLength(20);
    for (const redirect of redirects) expect(redirect.permanent).toBe(true);

    const legacy = redirects.filter((redirect) => redirect.has);
    const ids = legacy.map((redirect) => {
      expect(redirect.source).toBe("/");
      const query = redirect.has?.find((item) => item.type === "query");
      expect(query?.type === "query" ? query.key : undefined).toBe("page_id");
      return query?.value;
    });
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("map the sitemap.md table exactly", () => {
    const map = Object.fromEntries(legacyPageRedirects.map((r) => [r.pageId, r.destination]));
    expect(map).toEqual({
      53: "/about",
      55: "/hire-talent/how-we-work",
      57: "/hire-talent",
      87: "/hire-talent/engagement-models",
      90: "/solutions",
      92: "/solutions#software",
      95: "/solutions#software",
      97: "/solutions#software",
      101: "/solutions#software",
      99: "/solutions#data",
      66: "/solutions#data",
      103: "/solutions#cloud",
      112: "/solutions#cloud",
      114: "/solutions#cloud",
      353: "/solutions#cloud",
      69: "/about",
      72: "/about",
      74: "/jobs/faq",
      76: "/jobs",
      626: "/contact",
    });
    expect(Object.fromEntries(retiredRouteRedirects.map((r) => [r.source, r.destination]))).toEqual({
      "/services": "/solutions",
      "/services/ai-strategy-consulting": "/solutions#ai",
      "/services/ai-application-development": "/solutions#ai",
      "/services/data-engineering-analytics": "/solutions#data",
      "/services/cloud-application-modernization": "/solutions#cloud",
      "/services/custom-software-development": "/solutions#software",
      "/services/talent-staffing": "/hire-talent",
      "/careers": "/jobs",
    });
  });

  it("never chain: no destination is itself a redirect source", () => {
    const sources = new Set(retiredRouteRedirects.map((r) => r.source));
    for (const { destination } of [...retiredRouteRedirects, ...legacyPageRedirects]) {
      const pathname = destination.split(/[?#]/)[0];
      expect(sources.has(pathname), destination).toBe(false);
      expect(pathname).not.toBe("/");
      expect(v2Routes.has(pathname), destination).toBe(true);
    }
  });

  it("send everything aimed at /solutions to /hire-talent while no offering is confirmed (C17)", async () => {
    expect(hasConfirmedSolution()).toBe(false);
    const live = (await nextConfig.redirects?.()) ?? [];
    expect(live).toEqual(buildRedirects(false));
    const destinations = live.map((redirect) => redirect.destination);
    expect(destinations.some((d) => d.startsWith("/solutions"))).toBe(false);
    expect(live.find((r) => r.source === "/services")?.destination).toBe("/hire-talent");
    expect(destinations.filter((d) => d === "/hire-talent")).toHaveLength(19); // 17 Solutions-bound, plus talent-staffing and page_id 57
  });

  it("restore /solutions and its anchors once one offering is confirmed", () => {
    expect(hasConfirmedSolution([{ confirm: "C17" }, {}])).toBe(true);
    const table = buildRedirects(true);
    const bySource = Object.fromEntries(table.filter((r) => !("has" in r)).map((r) => [r.source, r.destination]));
    expect(bySource["/services"]).toBe("/solutions");
    expect(bySource["/services/ai-strategy-consulting"]).toBe("/solutions#ai");
    const legacy = Object.fromEntries(
      table.slice(retiredRouteRedirects.length).map((r, index) => [String(legacyPageRedirects[index]?.pageId), r.destination]),
    );
    expect(legacy["92"]).toBe("/solutions#software");
    expect(legacy["103"]).toBe("/solutions#cloud");
    expect(table.filter((r) => r.destination.startsWith("/solutions"))).toHaveLength(17);
  });

  it("retire the old route files", () => {
    for (const source of retiredRouteRedirects.map((r) => r.source)) expect(routeExists(source), source).toBe(false);
  });
});

describe("Organization JSON-LD", () => {
  const data = organizationJsonLd();
  const json = serializeJsonLd(data);

  it("names the company and its URL", () => {
    expect(data["@type"]).toBe("Organization");
    expect(data.name).toBe(company.name);
    expect(data.url).toBe(company.siteUrl);
  });

  it("holds no value from an unconfirmed company fact", () => {
    const unconfirmed = (Object.values(company) as unknown[]).filter(
      (fact): fact is Fact<unknown> =>
        typeof fact === "object" && fact !== null && "confirm" in fact && fact.confirm !== undefined,
    );
    expect(unconfirmed.length).toBeGreaterThan(0);
    for (const fact of unconfirmed) {
      for (const text of leafStrings(fact.value)) {
        expect(json, `unconfirmed fact "${text}" leaked into JSON-LD`).not.toContain(JSON.stringify(text).slice(1, -1));
      }
    }
    const fields: Record<string, Fact<unknown>> = {
      legalName: company.legalName,
      email: company.email,
      telephone: company.phone,
      address: company.headquarters,
    };
    for (const [field, fact] of Object.entries(fields)) {
      if (confirmed(fact) === undefined) expect(data, field).not.toHaveProperty(field);
    }
  });

  it("cannot close its script tag", () => {
    expect(json).not.toContain("<");
  });
});
