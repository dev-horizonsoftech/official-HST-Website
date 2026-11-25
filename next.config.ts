import path from "node:path";
import type { NextConfig } from "next";

/**
 * Old WordPress pages (`/?page_id=N`) and their new routes, from
 * docs/content-source.md section 3 (HS-019). Ids not listed here, and other
 * old query URLs such as `/?cat=7`, fall through to Home because `/` ignores
 * the query string. Next passes the request query on to the destination
 * (`/about?page_id=53`); the canonical URL on every page points search engines
 * at the clean path.
 */
export const legacyPageRedirects: readonly { pageId: number; destination: string }[] = [
  { pageId: 53, destination: "/about" }, // Overview
  { pageId: 55, destination: "/services/talent-staffing" }, // Mission (the recruiting process)
  { pageId: 57, destination: "/about" }, // Why Horizon
  { pageId: 87, destination: "/services/talent-staffing" }, // Staffing Related Info
  { pageId: 90, destination: "/services" }, // IT Projects
  { pageId: 92, destination: "/services/custom-software-development" }, // Client Applications
  { pageId: 95, destination: "/services/custom-software-development" }, // Portals
  { pageId: 97, destination: "/services/custom-software-development" }, // Web apps
  { pageId: 99, destination: "/services/data-engineering-analytics" }, // Reporting tools
  { pageId: 101, destination: "/services/custom-software-development" }, // Mobile applications
  { pageId: 103, destination: "/services/cloud-application-modernization" }, // Cloud Technologies
  { pageId: 112, destination: "/services/cloud-application-modernization" }, // Infrastructure support
  { pageId: 114, destination: "/services/cloud-application-modernization" }, // Maintains Projects
  { pageId: 353, destination: "/services/cloud-application-modernization" }, // Application Support
  { pageId: 66, destination: "/services/data-engineering-analytics" }, // Big Data
  { pageId: 69, destination: "/about" }, // Clients/Partners
  { pageId: 72, destination: "/careers" }, // Culture & Values
  { pageId: 74, destination: "/careers" }, // Benefits
  { pageId: 76, destination: "/careers" }, // Open Jobs
  { pageId: 626, destination: "/contact" }, // Contact us
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Resume uploads are validated at 5 MB; the default 1 MB cap would reject them before validation.
    serverActions: { bodySizeLimit: "6mb" },
  },
  async redirects() {
    return legacyPageRedirects.map(({ pageId, destination }) => ({
      source: "/",
      has: [{ type: "query" as const, key: "page_id", value: String(pageId) }],
      destination,
      permanent: true,
    }));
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
