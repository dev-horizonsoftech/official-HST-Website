import { formCopy } from "@/content/forms";
import { limits, type ErrorCode } from "./limits";

type FieldCopy = { label: string; error?: string };

/**
 * Turns an error code into the message a visitor sees. A field's own `error`
 * copy (docs/copy) covers "missing" and "bad email"; everything else uses the
 * shared defaults in src/content/forms.ts.
 */
export function errorMessage(field: string, code: ErrorCode, copy: FieldCopy | undefined): string {
  if ((code === "required" || code === "invalid_email") && copy?.error) return copy.error;
  if (code === "too_long") {
    const max = limits[field as keyof typeof limits];
    return formCopy.errors.too_long.replace("{max}", String(max ?? ""));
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
  }
  return values;
}
