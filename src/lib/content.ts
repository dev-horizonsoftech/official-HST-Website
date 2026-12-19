import type { Fact, Gated, RichText } from "@/content/types";

/*
 * Two tiers of gate:
 *
 * 1. Strict (`confirmed`, `isShown`, `shown`, `richParts`, `resolveText`):
 *    production semantics everywhere, always. Metadata, JSON-LD, the sitemap,
 *    robots and any component that cannot tag what it shows use these.
 *
 * 2. Review-aware (`reveal`, `revealFact`, `revealed`, `reviewParts`,
 *    `isUnconfirmed`): identical to strict, except in local REVIEW MODE, where
 *    they also return unconfirmed content so the sponsor can judge a full page.
 *    Only renderers that tag what they reveal (`UnconfirmedTag`, `Gate`,
 *    `RichTextView`, and the list components) call these. The badge itself
 *    only renders with HS_REVIEW=tags.
 *
 * Review mode is on only when NODE_ENV is not "production" AND HS_REVIEW is set:
 *   HS_REVIEW=1     reveals unconfirmed (and sample) content with no per-item
 *                   tag; one fixed ReviewIndicator pill shows on every page.
 *   HS_REVIEW=tags  the same, plus an "Unconfirmed" badge on each revealed piece.
 * `next build` sets NODE_ENV to "production" and inlines it, so a production
 * build ignores both values completely.
 */

/** True only in local review mode (HS_REVIEW=1 or tags). Read at call time so tests can stub the env. */
export function isReviewMode(): boolean {
  if (process.env.NODE_ENV === "production") return false;
  return process.env.HS_REVIEW === "1" || process.env.HS_REVIEW === "tags";
}

/** True only with HS_REVIEW=tags in development: each revealed piece carries a badge. */
export function isReviewTagging(): boolean {
  return isReviewMode() && process.env.HS_REVIEW === "tags";
}

/** How a gated block renders: confirmed, revealed in review mode (tag it), or not at all. */
export type RevealState = "confirmed" | "unconfirmed" | null;

/** Review-aware `isShown`: "unconfirmed" only in review mode. */
export function reveal(block: Gated | undefined | null): RevealState {
  if (!block) return null;
  if (block.confirm === undefined) return "confirmed";
  return isReviewMode() ? "unconfirmed" : null;
}

/** True for a block or fact that still carries a confirm note (inside review mode: tag it). */
export function isUnconfirmed(block: Gated | undefined | null): boolean {
  return Boolean(block) && block?.confirm !== undefined;
}

/** Review-aware `shown`: in review mode unconfirmed items stay in (tag each with `isUnconfirmed`). */
export function revealed<T extends Gated>(items: readonly T[]): T[] {
  return isReviewMode() ? [...items] : shown(items);
}

/**
 * Review-aware `confirmed`: the value plus whether it is only shown because of
 * review mode. A null value never renders, in any mode.
 */
export function revealFact<T>(
  fact: Fact<T> | T | undefined,
): { value: NonNullable<T>; unconfirmed: boolean } | undefined {
  if (fact === undefined || fact === null) return undefined;
  if (!isFact<T>(fact)) return { value: fact as NonNullable<T>, unconfirmed: false };
  if (fact.value === null || fact.value === undefined) return undefined;
  if (fact.confirm === undefined) return { value: fact.value as NonNullable<T>, unconfirmed: false };
  return isReviewMode() ? { value: fact.value as NonNullable<T>, unconfirmed: true } : undefined;
}

/**
 * The single gate for unconfirmed facts: returns the value only when the fact
 * has no `confirm` note and a non-null value. Everything that renders a Fact
 * goes through here.
 */
export function confirmed<T>(fact: Fact<T> | T | undefined): NonNullable<T> | undefined {
  if (fact === undefined || fact === null) return undefined;
  if (isFact<T>(fact)) {
    if (fact.confirm !== undefined) return undefined;
    return fact.value ?? undefined;
  }
  return fact as NonNullable<T>;
}

/** True when a gated block (section or item) may render. */
export function isShown(block: Gated | undefined | null): boolean {
  return Boolean(block) && block?.confirm === undefined;
}

/** Keeps only the items with no `confirm` note. */
export function shown<T extends Gated>(items: readonly T[]): T[] {
  return items.filter((item) => isShown(item));
}

/** Joins the confirmed segments of a RichText into a plain string (a highlight becomes plain text). Strict in every mode. */
export function resolveText(text: RichText | undefined): string {
  return richParts(text)
    .map((part) => part.text)
    .join("");
}

/**
 * A resolved piece of RichText: plain text, or the page's one highlighted
 * phrase. `unconfirmed` is set only by `reviewParts` in review mode.
 */
export type RichPart = { kind: "text" | "highlight"; text: string; unconfirmed?: boolean };

/**
 * The confirmed pieces of a RichText, in order, with adjacent plain text
 * merged. `resolveText` joins them. Strict in every mode.
 */
export function richParts(text: RichText | undefined): RichPart[] {
  return parts(text, false);
}

/**
 * Review-aware `richParts`: in review mode an unconfirmed segment renders
 * with its own value, marked `unconfirmed` so `RichTextView` can tag it.
 */
export function reviewParts(text: RichText | undefined): RichPart[] {
  return parts(text, isReviewMode());
}

function parts(text: RichText | undefined, review: boolean): RichPart[] {
  if (text === undefined) return [];
  if (typeof text === "string") return text === "" ? [] : [{ kind: "text", text }];
  const result: RichPart[] = [];
  for (const segment of text) {
    let part: RichPart;
    if (typeof segment === "string") part = { kind: "text", text: segment };
    else if (isHighlight(segment)) part = { kind: "highlight", text: segment.highlight };
    else if (review && segment.confirm !== undefined && segment.value)
      part = { kind: "text", text: segment.value, unconfirmed: true };
    else part = { kind: "text", text: confirmed(segment) ?? segment.fallback ?? "" };
    if (part.text === "") continue;
    const last = result[result.length - 1];
    if (part.kind === "text" && !part.unconfirmed && last?.kind === "text" && !last.unconfirmed) last.text += part.text;
    else result.push(part);
  }
  return result;
}

function isHighlight(value: unknown): value is { highlight: string } {
  return typeof value === "object" && value !== null && "highlight" in value;
}

/**
 * Derives a sentence piece from a fact while keeping its confirm note, so a
 * company fact used inside copy stays gated by the same note.
 * Content files use this; the result is still plain data.
 */
export function fromFact<T>(
  fact: Fact<T | null>,
  format: (value: T) => string,
  fallback?: string,
): Fact<string | null> {
  const derived: Fact<string | null> = {
    value: fact.value === null ? null : format(fact.value),
  };
  if (fact.confirm !== undefined) derived.confirm = fact.confirm;
  if (fallback !== undefined) derived.fallback = fallback;
  return derived;
}

/** "01", "02" ... */
export function indexLabel(index: number): string {
  return String(index).padStart(2, "0");
}

function isFact<T>(value: unknown): value is Fact<T> {
  return typeof value === "object" && value !== null && "value" in value;
}
