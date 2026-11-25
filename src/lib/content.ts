import type { Fact, Gated, RichText } from "@/content/types";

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

/** Joins the confirmed segments of a RichText into a plain string. */
export function resolveText(text: RichText | undefined): string {
  if (text === undefined) return "";
  if (typeof text === "string") return text;
  return text
    .map((segment) => {
      if (typeof segment === "string") return segment;
      return confirmed(segment) ?? segment.fallback ?? "";
    })
    .join("");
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
