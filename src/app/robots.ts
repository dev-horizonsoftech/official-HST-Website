import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

/** Apply pages are noindex and kept out of crawls (docs/product/sitemap.md, "Fate of existing routes"). */
const disallowedPaths = ["/jobs/*/apply"] as const;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: [...disallowedPaths] },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
