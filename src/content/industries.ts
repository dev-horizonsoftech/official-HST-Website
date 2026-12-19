import type { Industry } from "./types";

/**
 * Industries Horizon places consultants in (design v2 IndustryGrid). EMPTY:
 * no industry history is confirmed (docs/product/sitemap.md, PM decision 4;
 * content request C11). Every entry needs sponsor confirmation and ships with
 * a `confirm` note until then.
 */
export const industries: readonly Industry[] = [];
