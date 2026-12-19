import type { Address, Fact } from "./types";

/**
 * The only place for company facts. Sources: docs/content-source.md and the
 * `[confirm: ...]` markers in docs/copy. A fact with a `confirm` note does not
 * render anywhere until the note is removed.
 */
export const company = {
  name: "Horizon Softech",
  legalName: {
    value: "Horizon Softech Inc.",
    confirm: "legal entity name",
  } satisfies Fact<string>,

  /** Production origin, used for canonical URLs and Open Graph. */
  siteUrl: "https://horizonsoftech.net",
  locale: "en_US",

  /** City as it appears in copy. */
  headquartersCity: "Troy, Michigan",
  headquarters: {
    value: {
      street: "637 Big Beaver Rd, Suite 101",
      city: "Troy",
      region: "MI",
      postalCode: "48083",
      country: "USA",
    },
    confirm: "address",
  } satisfies Fact<Address>,

  india: {
    value: null,
    confirm: "India office status, address and whether to publish it",
  } as Fact<{ label: string; address: string | null } | null>,

  /** Used in copy as "about two decades". */
  foundingYear: {
    value: null,
    confirm: "founding year",
  } as Fact<number | null>,

  phone: {
    value: { display: "248-662-1606", href: "tel:+12486621606" },
    confirm: "phone number",
  } satisfies Fact<{ display: string; href: string }>,

  email: {
    value: "info@horizonsoftech.net",
    confirm: "monitored contact address and its owner",
  } satisfies Fact<string>,

  careersEmail: {
    value: null,
    confirm: "careers email address",
  } as Fact<string | null>,

  privacyEmail: {
    value: null,
    confirm: "privacy contact email",
  } as Fact<string | null>,

  /** Reply promise used on Home and Contact. */
  replyTime: {
    value: "one business day",
    confirm: "owner of the inbox and reply time",
  } satisfies Fact<string>,

  /**
   * Email domains Horizon recruiters write from (C7), joined as they should
   * read in a sentence ("horizonsoftech.net"). Read by the fraud alert and job
   * seeker FAQ through compliance.ts.
   */
  recruitingDomains: {
    value: null,
    confirm: "C7 recruiting email domains (e.g. horizonsoftech.net), joined as they should read in a sentence",
  } as Fact<string | null>,

  /** Social accounts: none confirmed, none shown. */
  social: [] as readonly { label: string; href: string }[],
} as const;

export function formatAddress(address: Address): string {
  return `${address.street}, ${address.city}, ${address.region} ${address.postalCode}, ${address.country}`;
}
