/**
 * What a form action returns to `useActionState`. Serializable and shaped for
 * the UI only: messages are already resolved from src/content.
 *
 * - `invalid`: field errors to show; `values` refill the form.
 * - `success`: delivered (only when deliverSubmission returned ok).
 * - `not_configured`: valid, but delivery is not wired yet; nothing was sent.
 * - `error`: delivery failed, or the spam checks tripped (same message, so a
 *   bot learns nothing and a person who was too quick simply sends again).
 */
export type FormStatusKind = "idle" | "invalid" | "success" | "not_configured" | "error";

export type FormState<Field extends string> = {
  status: FormStatusKind;
  /** Resolved message per invalid field. */
  errors: Partial<Record<Field, string>>;
  /** Text values to refill the form after a round trip (never files). */
  values: Partial<Record<Field, string>>;
};

export function initialFormState<Field extends string>(): FormState<Field> {
  return { status: "idle", errors: {}, values: {} };
}
