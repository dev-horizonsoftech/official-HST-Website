import path from "node:path";
import type { NextConfig } from "next";
import { solutions } from "./src/content/solutions";

/**
 * Old WordPress pages (`/?page_id=N`) mapped straight to their v2 routes, with
 * no chains (docs/product/sitemap.md, "Legacy WordPress ?page_id= redirects").
 * Ids not listed here, and other old query URLs such as `/?cat=7`, fall
 * through to Home because `/` ignores the query string. Next passes the
 * request query on to the destination (`/about?page_id=53`); the canonical
 * URL on every page points search engines at the clean path.
 */
export const legacyPageRedirects: readonly { pageId: number; destination: string }[] = [
  { pageId: 53, destination: "/about" }, // Overview
  { pageId: 55, destination: "/hire-talent/how-we-work" }, // Mission (the recruiting process)
  { pageId: 57, destination: "/hire-talent" }, // Why Horizon
  { pageId: 87, destination: "/hire-talent/engagement-models" }, // Staffing Related Info
  { pageId: 90, destination: "/solutions" }, // IT Projects
  { pageId: 92, destination: "/solutions#software" }, // Client Applications
  { pageId: 95, destination: "/solutions#software" }, // Portals
  { pageId: 97, destination: "/solutions#software" }, // Web apps
  { pageId: 101, destination: "/solutions#software" }, // Mobile applications
  { pageId: 99, destination: "/solutions#data" }, // Reporting tools
  { pageId: 66, destination: "/solutions#data" }, // Big Data
  { pageId: 103, destination: "/solutions#cloud" }, // Cloud Technologies
  { pageId: 112, destination: "/solutions#cloud" }, // Infrastructure support
  { pageId: 114, destination: "/solutions#cloud" }, // Maintains Projects
  { pageId: 353, destination: "/solutions#cloud" }, // Application Support
  { pageId: 69, destination: "/about" }, // Clients/Partners
  { pageId: 72, destination: "/about" }, // Culture & Values
  { pageId: 74, destination: "/jobs/faq" }, // Benefits
  { pageId: 76, destination: "/jobs" }, // Open Jobs
  { pageId: 626, destination: "/contact" }, // Contact us
];

/**
 * Retired v1 routes (sitemap.md, "Fate of existing routes"). Each goes straight
 * to its final v2 destination. Any other `/services/<slug>` stays a 404.
 */
export const retiredRouteRedirects: readonly { source: string; destination: string }[] = [
  { source: "/services", destination: "/solutions" },
  { source: "/services/ai-strategy-consulting", destination: "/solutions#ai" },
  { source: "/services/ai-application-development", destination: "/solutions#ai" },
  { source: "/services/data-engineering-analytics", destination: "/solutions#data" },
  { source: "/services/cloud-application-modernization", destination: "/solutions#cloud" },
  { source: "/services/custom-software-development", destination: "/solutions#software" },
  { source: "/services/talent-staffing", destination: "/hire-talent" },
  { source: "/careers", destination: "/jobs" },
];

/**
 * While no Solutions offering is confirmed (C17) the page is a 404, so every
 * redirect aimed at /solutions goes straight to /hire-talent instead
 * (prd-solutions.md, zero-confirmed case). Same gate as the page and nav:
 * an item with no `confirm` note. Review mode never changes redirects.
 */
export function hasConfirmedSolution(items: readonly { confirm?: string }[] = solutions.items): boolean {
  return items.some((item) => item.confirm === undefined);
}

/** A destination after the Solutions gate: /solutions and its anchors fall back to /hire-talent. */
export function gatedDestination(destination: string, solutionsLive: boolean): string {
  if (solutionsLive) return destination;
  return destination.split("#")[0] === "/solutions" ? "/hire-talent" : destination;
}

/** The full redirect table for a given Solutions state (exported for tests). */
export function buildRedirects(solutionsLive: boolean = hasConfirmedSolution()) {
  return [
    ...retiredRouteRedirects.map(({ source, destination }) => ({
      source,
      destination: gatedDestination(destination, solutionsLive),
      permanent: true,
    })),
    ...legacyPageRedirects.map(({ pageId, destination }) => ({
      source: "/",
      has: [{ type: "query" as const, key: "page_id", value: String(pageId) }],
      destination: gatedDestination(destination, solutionsLive),
      permanent: true,
    })),
  ];
}

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Resume uploads are validated at 5 MB; the default 1 MB cap would reject them before validation.
    serverActions: { bodySizeLimit: "6mb" },
  },
  async redirects() {
    return buildRedirects();
  },
  turbopack: {
    root: path.resolve("."),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
