import { about } from "@/content/about";
import { accessibilityPage } from "@/content/accessibility";
import { company } from "@/content/company";
import { contact } from "@/content/contact";
import { eeoPage } from "@/content/eeo";
import { fraudAlert } from "@/content/fraud";
import {
  engagementModelsPage,
  hireTalentOverview,
  howWeWork,
  requestTalentPage,
  skillAreasPage,
} from "@/content/hireTalent";
import { home } from "@/content/home";
import { jobSeekers } from "@/content/jobSeekers";
import { privacy, terms } from "@/content/legal";
import { skillAreasPageIndexable, solutionsPageIndexable } from "@/content/nav";
import { solutions } from "@/content/solutions";
import type { PageMeta } from "@/content/types";
import { confirmed, isShown } from "@/lib/content";
import { jobPath, openJobs } from "@/lib/jobs";

/** Absolute URL on the production origin (company.siteUrl is the one base URL). */
export function absoluteUrl(path: string): string {
  return new URL(path, company.siteUrl).toString();
}

/**
 * Every indexable page, in sitemap order (docs/product/sitemap.md, L1 routes).
 * Strict in every mode: review mode never adds a URL. Skill areas needs 3
 * confirmed areas (C3), Solutions one confirmed offering (C17); legal
 * documents join once counsel approves them (their pages are noindex until
 * then). Apply pages are never listed (noindex). Open jobs: `sitemapJobPaths`.
 */
export function sitemapPages(): PageMeta[] {
  return [
    home.meta,
    hireTalentOverview.meta,
    engagementModelsPage.meta,
    ...(skillAreasPageIndexable() ? [skillAreasPage.meta] : []),
    howWeWork.meta,
    requestTalentPage.meta,
    jobSeekers.list.meta,
    jobSeekers.resume.meta,
    jobSeekers.faq.meta,
    fraudAlert.meta,
    ...(solutionsPageIndexable() ? [solutions.meta] : []),
    about.meta,
    contact.meta,
    eeoPage.meta,
    accessibilityPage.meta,
    ...[privacy, terms].filter((doc) => isShown(doc)).map((doc) => doc.meta),
  ];
}

/** One path per open role (`status: "open"`); closed roles keep their page but leave the sitemap. */
export function sitemapJobPaths(): string[] {
  return openJobs().map((job) => jobPath(job));
}

type JsonLdValue = string | number | boolean | JsonLdObject | readonly string[] | readonly JsonLdObject[];
type JsonLdObject = { [key: string]: JsonLdValue };

/**
 * schema.org Organization built only from confirmed company facts. Name and
 * URL are always known; every other field appears once its `confirm` note is
 * removed in src/content/company.ts.
 */
export function organizationJsonLd(): JsonLdObject {
  const data: JsonLdObject = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    url: company.siteUrl,
  };

  const legalName = confirmed(company.legalName);
  if (legalName) data.legalName = legalName;

  const email = confirmed(company.email);
  if (email) data.email = email;

  const phone = confirmed(company.phone);
  if (phone) data.telephone = phone.display;

  const address = confirmed(company.headquarters);
  if (address) {
    data.address = {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.region,
      postalCode: address.postalCode,
      addressCountry: address.country,
    };
  }

  if (company.social.length > 0) data.sameAs = company.social.map((account) => account.href);

  return data;
}

/** JSON for a <script type="application/ld+json">, with `<` escaped so content cannot close the tag. */
export function serializeJsonLd(data: JsonLdObject): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export type { JsonLdObject };
