import { cacheLife } from "next/cache";

/**
 * The current year for the footer copyright. Cached so prerendering does not
 * read the clock on every request (Cache Components forbids a bare new Date()).
 */
export async function getCurrentYear(): Promise<number> {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

/**
 * Today's ISO date (UTC) for job posted labels and New badges. Cached for a
 * day so static job pages can prerender (Cache Components forbids a bare
 * new Date() in a prerender); the labels refresh when the cache expires.
 */
export async function getToday(): Promise<string> {
  "use cache";
  cacheLife("days");
  return new Date().toISOString().slice(0, 10);
}
