import { formCopy } from "@/content/forms";
import { limits, minimums, ranges, type ErrorCode } from "./limits";

type FieldCopy = { label: string; error?: string; errors?: Partial<Record<ErrorCode, string>> };

/**
 * Turns an error code into the message a visitor sees. A field's `errors[code]`
 * wins; then its own `error` copy covers "missing" and "bad email"; everything
 * else uses the shared defaults in src/content/forms.ts.
 */
export function errorMessage(field: string, code: ErrorCode, copy: FieldCopy | undefined): string {
  // A field's message for this exact code (docs/copy-v2/system.md writes one per field and code).
  const own = copy?.errors?.[code];
  if (own) return own;
  if ((code === "required" || code === "invalid_email") && copy?.error) return copy.error;
  if (code === "too_long") {
    const max = limits[field as keyof typeof limits];
    return formCopy.errors.too_long.replace("{max}", String(max ?? ""));
  }
  if (code === "too_short") {
    const min = minimums[field as keyof typeof minimums];
    return formCopy.errors.too_short.replace("{min}", String(min ?? ""));
  }
  if (code === "out_of_range") {
    const range = ranges[field as keyof typeof ranges];
    return formCopy.errors.out_of_range.replace("{min}", String(range?.min ?? "")).replace("{max}", String(range?.max ?? ""));
  }
  return formCopy.errors[code];
}

/** Resolves every field error, keeping only fields that have copy. */
export function resolveErrors<Field extends string>(
  errors: Partial<Record<Field, ErrorCode>>,
  fieldCopy: Partial<Record<Field, FieldCopy>>,
): Partial<Record<Field, string>> {
  const resolved: Partial<Record<Field, string>> = {};
  for (const field of Object.keys(errors) as Field[]) {
    const code = errors[field];
    if (code) resolved[field] = errorMessage(field, code, fieldCopy[field]);
  }
  return resolved;
}

/** The text values to send back so the form refills after a round trip. */
export function echoValues<Field extends string>(
  raw: Record<string, unknown>,
  fields: readonly Field[],
): Partial<Record<Field, string>> {
  const values: Partial<Record<Field, string>> = {};
  for (const field of fields) {
    const value = raw[field];
    if (typeof value === "string") values[field] = value.slice(0, limits.message);
    // Checkbox groups echo as a comma-separated list of option values.
    else if (Array.isArray(value))
      values[field] = value.filter((item): item is string => typeof item === "string").join(",").slice(0, limits.message);
  }
  return values;
}
