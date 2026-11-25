"use client";

import { useEffect, useRef, type Ref } from "react";
import NextLink from "next/link";
import { CircleCheck, LoaderCircle } from "lucide-react";
import type { Link } from "@/content/types";
import type { FormState } from "@/lib/forms/state";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Button } from "@/components/ui/button";
import type { FormChromeCopy } from "@/lib/forms/copy";

/**
 * Focus and timing for a form driven by useActionState:
 * - focus moves to the error summary, the error box, or the success heading
 *   after each round trip (each result is a new state object);
 * - `stampElapsed` writes the time on the form into a hidden field on submit,
 *   for the server's too-fast check. Without JavaScript the field stays empty
 *   and the server lets it through (the honeypot still applies).
 */
export function useFormFeedback<Field extends string>(state: FormState<Field>) {
  const summaryRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const elapsedRef = useRef<HTMLInputElement>(null);
  const mountedAt = useRef<number | null>(null);

  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (state.status === "invalid") summaryRef.current?.focus();
    else if (state.status === "error" || state.status === "not_configured") statusRef.current?.focus();
    else if (state.status === "success") successRef.current?.focus();
  }, [state]);

  function stampElapsed() {
    if (elapsedRef.current && mountedAt.current !== null) {
      elapsedRef.current.value = String(Date.now() - mountedAt.current);
    }
  }

  return { summaryRef, statusRef, successRef, elapsedRef, stampElapsed };
}

/** Hidden anti-spam fields: a honeypot people never reach, and the timing field. */
export function SpamFields({ label, elapsedRef }: { label: string; elapsedRef: Ref<HTMLInputElement> }) {
  return (
    <>
      <div aria-hidden="true" className="sr-only">
        <label htmlFor="website">{label}</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <input ref={elapsedRef} type="hidden" name="elapsedMs" defaultValue="" />
    </>
  );
}

type ErrorSummaryProps = {
  errors: Partial<Record<string, string>>;
  /** Field order and labels, so links follow the form. */
  fields: readonly { id: string; name: string; label: string }[];
  copy: Pick<FormChromeCopy, "summaryOne" | "summaryMany">;
  ref?: Ref<HTMLDivElement>;
};

/**
 * "Check {n} fields" box at the top of the form, linking to each invalid field.
 * role="group", not "alert": focus moves here after a failed submit and that
 * focus is what announces it. An alert would also fire on render, so screen
 * readers would read the summary twice; the group gives the box its name.
 */
export function ErrorSummary({ errors, fields, copy, ref }: ErrorSummaryProps) {
  const invalid = fields.filter((field) => errors[field.name]);
  if (invalid.length === 0) return null;
  const title = invalid.length === 1 ? copy.summaryOne : copy.summaryMany.replace("{count}", String(invalid.length));

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="group"
      aria-labelledby="form-error-summary-title"
      className="rounded-lg border border-error bg-error-soft p-6 text-small text-foreground"
    >
      <h3 id="form-error-summary-title" className="text-small font-semibold">
        {title}
      </h3>
      <ul className="mt-3 flex flex-col gap-2">
        {invalid.map((field) => (
          <li key={field.name}>
            <a
              href={`#${field.id}`}
              className="underline decoration-error decoration-1 underline-offset-[0.22em] hover:decoration-2"
            >
              {field.label}: {errors[field.name]}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

type SuccessPanelProps = {
  title: string;
  body: string;
  link: Link;
  ref?: Ref<HTMLHeadingElement>;
};

/** Replaces the form after a delivered submission; focus lands on the heading. */
export function SuccessPanel({ title, body, link, ref }: SuccessPanelProps) {
  return (
    <Reveal>
      <div className="min-h-112 rounded-lg border border-success bg-success-soft p-6 lg:p-8">
        <CircleCheck aria-hidden="true" focusable="false" size={20} strokeWidth={1.5} className="text-success" />
        <h3 ref={ref} tabIndex={-1} className="mt-4 text-h3">
          {title}
        </h3>
        {body ? <p className="mt-3 max-w-prose text-soft">{body}</p> : null}
        <div className="mt-6">
          <ArrowLink href={link.href}>{link.label}</ArrowLink>
        </div>
      </div>
    </Reveal>
  );
}

type SubmitButtonProps = {
  pending: boolean;
  label: string;
  /** Label after a failed delivery. */
  retry: boolean;
  copy: Pick<FormChromeCopy, "submitting" | "retry">;
};

/**
 * Primary submit. While pending it shows a spinner and "Sending", stays
 * focusable (aria-disabled, not disabled) and the form ignores repeat submits.
 */
export function SubmitButton({ pending, label, retry, copy }: SubmitButtonProps) {
  return (
    <Button type="submit" aria-disabled={pending || undefined} arrow={!pending} className="w-full md:w-auto">
      {pending ? (
        <>
          <LoaderCircle
            aria-hidden="true"
            focusable="false"
            size={16}
            strokeWidth={1.5}
            className="motion-safe:animate-spin"
          />
          {copy.submitting}
        </>
      ) : retry ? (
        copy.retry
      ) : (
        label
      )}
    </Button>
  );
}

/** Note and consent line under the submit button. */
export function FormFootnote({ note, consent }: { note?: string; consent: { text: string; link: Link } }) {
  return (
    <div className="flex flex-col gap-2 text-small text-soft">
      {note ? <p>{note}</p> : null}
      <p>
        {consent.text}{" "}
        <NextLink
          href={consent.link.href}
          className="text-foreground underline decoration-signal decoration-1 underline-offset-[0.22em] hover:decoration-2"
        >
          {consent.link.label}
        </NextLink>
        .
      </p>
    </div>
  );
}
