"use client";

import type { Ref } from "react";
import type { Link } from "@/content/types";

type FormStatusProps = {
  state: "idle" | "submitting" | "success" | "error";
  /** Shown in the error box (error), or announced only (submitting). */
  message?: string;
  /** mailto: fallback under an error. */
  link?: Link;
  /** Focus target for the error box. */
  ref?: Ref<HTMLDivElement>;
};

/**
 * The form's single `aria-live="polite"` region, above the submit button
 * (design pages.md 9). Announces "Sending" while pending and shows the error
 * box (delivery failed or not switched on); success replaces the whole form.
 */
export function FormStatus({ state, message, link, ref }: FormStatusProps) {
  return (
    <div role="status" aria-live="polite" aria-atomic="true">
      {state === "submitting" && message ? <span className="sr-only">{message}</span> : null}
      {state === "error" && message ? (
        <div
          ref={ref}
          tabIndex={-1}
          className="rounded-lg border border-error bg-error-soft p-6 text-small text-foreground"
        >
          <p>{message}</p>
          {link ? (
            <p className="mt-3">
              <a
                href={link.href}
                className="font-medium underline decoration-signal decoration-1 underline-offset-[0.22em] hover:decoration-2"
              >
                {link.label}
              </a>
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
