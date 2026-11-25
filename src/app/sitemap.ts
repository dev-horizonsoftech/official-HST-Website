import type { MetadataRoute } from "next";
import { absoluteUrl, sitemapPages } from "@/lib/seo";

/** Every indexable route, from the page metadata in src/content (src/lib/seo.ts). */
export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapPages().map((page) => ({ url: absoluteUrl(page.path) }));
}
