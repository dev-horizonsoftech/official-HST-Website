import type { MetadataRoute } from "next";
import { absoluteUrl, sitemapJobPaths, sitemapPages } from "@/lib/seo";

/** Every indexable route, from the page metadata in src/content, then every open role (src/lib/seo.ts). */
export default function sitemap(): MetadataRoute.Sitemap {
  return [...sitemapPages().map((page) => page.path), ...sitemapJobPaths()].map((path) => ({ url: absoluteUrl(path) }));
}
