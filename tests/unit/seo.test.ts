import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import nextConfig, { legacyPageRedirects } from "../../next.config";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { company } from "@/content/company";
import { getService } from "@/content/services";
import type { Fact } from "@/content/types";
import { confirmed } from "@/lib/content";
import { absoluteUrl, organizationJsonLd, serializeJsonLd, sitemapPages } from "@/lib/seo";

const appDir = path.resolve(__dirname, "../../src/app");

/** True when a page file exists for the path, including the services [slug] route. */
function routeExists(route: string): boolean {
  const serviceSlug = route.match(/^\/services\/([^/]+)$/)?.[1];
  if (serviceSlug) {
    return Boolean(getService(serviceSlug)) && existsSync(path.join(appDir, "services/[slug]/page.tsx"));
  }
  return existsSync(path.join(appDir, route, "page.tsx"));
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

  it("lists one absolute URL on the company origin per indexable page", () => {
    expect(entries.map((entry) => entry.url)).toEqual(pages.map((page) => absoluteUrl(page.path)));
    for (const entry of entries) expect(entry.url.startsWith(company.siteUrl)).toBe(true);
    expect(new Set(entries.map((entry) => entry.url)).size).toBe(entries.length);
  });

  it.each(pages.map((page) => [page.path, page] as const))(
    "%s exists and has a title under 60 and a description under 160",
    (route, meta) => {
      expect(routeExists(route), `no page file for ${route}`).toBe(true);
      expect(meta.title.length).toBeLessThan(60);
      expect(meta.description.length).toBeLessThan(160);
      expect(meta.description.length).toBeGreaterThan(0);
    },
  );

  it("robots points at the sitemap on the same origin", () => {
    expect(robots().sitemap).toBe(absoluteUrl("/sitemap.xml"));
  });
});

describe("legacy redirects", () => {
  it("are permanent, query-matched on /, one per old page id", async () => {
    const redirects = (await nextConfig.redirects?.()) ?? [];
    expect(redirects).toHaveLength(legacyPageRedirects.length);
    const ids = redirects.map((redirect) => {
      expect(redirect.source).toBe("/");
      expect(redirect.permanent).toBe(true);
      const query = redirect.has?.find((item) => item.type === "query");
      expect(query?.type === "query" ? query.key : undefined).toBe("page_id");
      return query?.value;
    });
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(legacyPageRedirects.map((r) => [r.pageId, r.destination] as const))(
    "page_id=%s goes to %s, a route that exists",
    (_id, destination) => {
      expect(destination).not.toBe("/");
      expect(routeExists(destination)).toBe(true);
    },
  );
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
