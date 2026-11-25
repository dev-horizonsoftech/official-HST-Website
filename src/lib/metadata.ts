import type { Metadata } from "next";
import { company } from "@/content/company";
import type { PageMeta } from "@/content/types";

/**
 * Root metadata for src/app/layout.tsx. Pages override it through
 * `buildMetadata`. The template only applies to pages that set a plain title
 * (for example the 404); copy titles already carry the brand.
 */
export const rootMetadata: Metadata = {
  metadataBase: new URL(company.siteUrl),
  title: {
    default: company.name,
    template: `%s | ${company.name}`,
  },
  applicationName: company.name,
  openGraph: {
    siteName: company.name,
    locale: company.locale,
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

/**
 * The site-wide Open Graph card (src/app/opengraph-image.tsx). A page-level
 * `openGraph` object replaces the root's file-based image, so every page names
 * it explicitly; Home keeps the file-based one from its own segment.
 */
const SHARE_IMAGE = "/opengraph-image";

type BuildMetadataOptions = {
  /** Set true for pages that must stay out of search (drafts, error pages). */
  noIndex?: boolean;
};

/**
 * The one way to build page metadata: absolute title from content, description,
 * canonical URL and Open Graph. Use in every page:
 *
 *   export const metadata = buildMetadata(home.meta);
 */
export function buildMetadata(meta: PageMeta, options: BuildMetadataOptions = {}): Metadata {
  return {
    title: { absolute: meta.title },
    description: meta.description,
    alternates: { canonical: meta.path },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: meta.path,
      siteName: company.name,
      locale: company.locale,
      type: "website",
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [SHARE_IMAGE],
    },
    ...(options.noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
