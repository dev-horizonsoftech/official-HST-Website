import { about } from "@/content/about";
import { careers } from "@/content/careers";
import { company } from "@/content/company";
import { contact } from "@/content/contact";
import { home } from "@/content/home";
import { privacy, terms } from "@/content/legal";
import { services, servicesIndex } from "@/content/services";
import type { PageMeta } from "@/content/types";
import { confirmed, isShown } from "@/lib/content";

/** Absolute URL on the production origin (company.siteUrl is the one base URL). */
export function absoluteUrl(path: string): string {
  return new URL(path, company.siteUrl).toString();
}

/**
 * Every indexable page, in sitemap order. Legal documents join only once
 * counsel approves them (their pages are noindex until then).
 */
export function sitemapPages(): PageMeta[] {
  return [
    home.meta,
    servicesIndex.meta,
    ...services.map((service) => service.meta),
    about.meta,
    careers.meta,
    contact.meta,
    ...[privacy, terms].filter((doc) => isShown(doc)).map((doc) => doc.meta),
  ];
}

type JsonLdObject = { [key: string]: string | JsonLdObject | readonly string[] };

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
