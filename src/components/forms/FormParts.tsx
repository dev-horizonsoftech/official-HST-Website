"use client";

import { useEffect, useRef, useState, type ReactNode, type Ref } from "react";
import NextLink from "next/link";
import { CircleCheck } from "lucide-react";
import type { Link } from "@/content/types";
import type { FormState } from "@/lib/forms/state";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PixelChevron } from "@/components/home/night";
import type { FormChromeCopy } from "@/lib/forms/copy";
import { formSurface } from "./FormField";
import { cn } from "@/lib/utils";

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
      className="border-l-2 border-error py-1 pl-5 text-(--field-ink)"
    >
      <h3 id="form-error-summary-title" className="font-label text-[0.8125rem]/[1.3] tracking-[0.26px] uppercase">
        {title}
      </h3>
      <ul className="mt-3 flex flex-col gap-2 text-[0.9375rem]/[1.6] font-light">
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
    <div className="min-h-112 border-t border-(--field-line) pt-8 text-(--field-ink)">
        <CircleCheck aria-hidden="true" focusable="false" size={20} strokeWidth={1.5} />
        <h3 ref={ref} tabIndex={-1} className="mt-4 text-[2rem]/[2.375rem] font-normal tracking-[-0.03em]">
          {title}
        </h3>
        {body ? <p className="mt-3 max-w-prose text-base/[1.7] font-light text-(--field-soft)">{body}</p> : null}
        <div className="mt-6">
          <ArrowLink href={link.href}>{link.label}</ArrowLink>
        </div>
    </div>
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
 * The submit as the Home door (direction.md section 4; pages.md 1.5): a square filled button,
 * 40 high, with a 40 x 36 icon block inset 2px holding the marching pixel chevron (the Home door's). Hover and keyboard
 * focus drop the fill to an outline and fill the block, as the night door does. Colours follow
 * the form's surface. While pending it reads "Sending", stays focusable (aria-disabled, not
 * disabled) and the form ignores repeat submits; the form's live region announces the state.
 */
export function SubmitButton({ pending, label, retry, copy }: SubmitButtonProps) {
  // Hover and focus hold the marching chevron at frame 1, as the Home door does.
  const [active, setActive] = useState(false);
  return (
    <button
      type="submit"
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
      aria-disabled={pending || undefined}
      className={cn(
        "group/submit relative isolate inline-flex h-10 w-full min-w-[170px] shrink-0 cursor-pointer items-center overflow-hidden pr-4 pl-[54px] text-[0.875rem] tracking-[0.02em] md:w-auto",
        "bg-(--field-ink) text-(--field-surface) ring-1 ring-(--field-ink) ring-inset",
        "[transition:background-color_350ms,color_350ms,scale_120ms] hover:bg-transparent hover:text-(--field-ink) focus-visible:bg-transparent focus-visible:text-(--field-ink) focus-visible:outline-offset-3 active:scale-98",
        "aria-disabled:cursor-progress motion-reduce:transition-none",
      )}
    >
      <span
        aria-hidden="true"
        className="absolute top-0.5 left-0.5 grid h-9 w-10 place-items-center bg-(--field-surface) text-(--field-ink) [transition:background-color_350ms,color_350ms] group-hover/submit:bg-(--field-ink) group-hover/submit:text-(--field-surface) group-focus-visible/submit:bg-(--field-ink) group-focus-visible/submit:text-(--field-surface) motion-reduce:transition-none"
      >
        <PixelChevron hold={active || pending} seed={label} />
      </span>
      <span className="relative">{pending ? copy.submitting : retry ? copy.retry : label}</span>
    </button>
  );
}

/** The form's frame: in v3 the form sits on its section's surface, with no card of its own. */
export function FormCard({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn(formSurface, "text-(--field-ink)", className)}>{children}</div>;
}

/** Reassurance under the submit (at most 120 characters, a confirmed promise only). */
export function Reassurance({ text }: { text?: string }) {
  if (!text) return null;
  return <p className="text-[0.875rem]/[1.6] font-light text-(--field-soft)">{text}</p>;
}

/** Note and consent line under the submit button. */
export function FormFootnote({ note, consent }: { note?: string; consent: { text: string; link: Link } }) {
  return (
    <div className="flex flex-col gap-2 text-[0.875rem]/[1.6] font-light text-(--field-soft)">
      {note ? <p>{note}</p> : null}
      <p>
        {consent.text}{" "}
        <NextLink
          href={consent.link.href}
          className="text-(--field-ink) underline decoration-1 underline-offset-[0.22em] hover:decoration-2"
        >
          {consent.link.label}
        </NextLink>
        .
      </p>
    </div>
  );
}
