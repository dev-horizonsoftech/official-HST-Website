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
