"use client";

import NextLink from "next/link";
import { useActionState, type FormEvent, type ReactNode } from "react";
import { submitRequestTalent } from "@/app/actions/request-talent";
import type { RequestTalentFormCopy } from "@/lib/forms/copy";
import { limits } from "@/lib/forms/limits";
import type { RequestTalentField } from "@/lib/forms/schemas";
import { initialFormState } from "@/lib/forms/state";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ErrorSummary, SpamFields, SuccessPanel, useFormFeedback } from "@/components/forms/FormParts";
import { FormStatus } from "@/components/forms/FormStatus";

/** The short form's fields: every required field of the request-talent schema, plus details. */
const shortFields = ["name", "email", "company", "roles", "location", "engagement", "start", "details"] as const;
type ShortField = (typeof shortFields)[number];

const ids: Record<ShortField, string> = {
  name: "home-request-name",
  email: "home-request-email",
  company: "home-request-company",
  roles: "home-request-roles",
  location: "home-request-location",
  engagement: "home-request-engagement",
  start: "home-request-start",
  details: "home-request-details",
};

/* Reference A's glass form controls (measured live): 13px labels 10px above the
   field; fields 43px, rgba(255,255,255,.35), radius 20, padding 12/16; choice
   chips 40px, radius 30, padding 10/13/10/10 with a 16px round mark. */
const fieldClass =
  "h-10.75 w-full rounded-tile bg-glass px-4 text-body text-ink placeholder:text-ink/60 outline-none focus-visible:shadow-ring-ink aria-invalid:shadow-[0_0_0_2px_var(--color-error)]";
const labelClass = "text-small text-ink";
const errorClass = "text-small text-error";

/**
 * The request-talent short form inside reference A's glass card, posting to the
 * real server action and schema. Works without JavaScript (a plain POST round
 * trip echoes values and errors).
 */
export function HomeRequestForm({ copy, brand, intro }: { copy: RequestTalentFormCopy; brand: ReactNode; intro: string }) {
  const { fields, options, outcome, chrome } = copy;
  const [state, formAction, pending] = useActionState(submitRequestTalent, initialFormState<RequestTalentField>());
  const { summaryRef, statusRef, successRef, elapsedRef, stampElapsed } = useFormFeedback(state);

  if (state.status === "success") {
    return <SuccessPanel ref={successRef} title={outcome.successTitle} body={outcome.successBody} link={outcome.successLink} />;
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    if (pending) {
      event.preventDefault();
      return;
    }
    stampElapsed();
  }

  const errors = state.errors;
  const failed = state.status === "error" || state.status === "not_configured";
  const statusMessage = pending ? chrome.submitting : state.status === "not_configured" ? outcome.notLive : state.status === "error" ? outcome.error : undefined;

  const describe = (name: ShortField) => {
    const parts = [fields[name].help ? `${ids[name]}-help` : null, errors[name] ? `${ids[name]}-error` : null].filter(Boolean);
    return parts.length > 0 ? parts.join(" ") : undefined;
  };

  function text(name: ShortField, extra: { type?: string; autoComplete?: string; inputMode?: "email" | "text" } = {}) {
    return (
      <div className="flex flex-col gap-2.5">
        <label htmlFor={ids[name]} className={labelClass}>
          {fields[name].label}
        </label>
        <input
          id={ids[name]}
          name={name}
          type={extra.type ?? "text"}
          autoComplete={extra.autoComplete}
          inputMode={extra.inputMode}
          required
          aria-required
          aria-invalid={errors[name] ? true : undefined}
          aria-describedby={describe(name)}
          defaultValue={state.values[name] ?? ""}
          readOnly={pending}
          maxLength={limits[name as keyof typeof limits]}
          placeholder={fields[name].placeholder}
          className={fieldClass}
        />
        {errors[name] ? (
          <p id={`${ids[name]}-error`} className={errorClass}>
            {errors[name]}
          </p>
        ) : null}
      </div>
    );
  }

  function chips(name: "engagement" | "start", list: { value: string; label: string }[]) {
    const current = state.values[name] ?? "";
    return (
      <fieldset aria-describedby={describe(name)} aria-invalid={errors[name] ? true : undefined} className="flex flex-col gap-2.5">
        <legend className={cn(labelClass, "mb-2.5")}>{fields[name].label}</legend>
        <div className="flex flex-wrap gap-2.5">
          {list.map((option) => {
            const id = `${ids[name]}-${option.value}`;
            return (
              <label
                key={option.value}
                htmlFor={id}
                className="inline-flex h-10 cursor-pointer items-center gap-2.5 rounded-md bg-glass py-2.5 pr-3.25 pl-2.5 text-small text-ink has-[:checked]:bg-tile has-[:focus-visible]:shadow-ring-ink"
              >
                <input
                  id={id}
                  type="radio"
                  name={name}
                  value={option.value}
                  required
                  defaultChecked={current === option.value}
                  className="peer size-4 shrink-0 cursor-pointer appearance-none rounded-full bg-tile/75 checked:bg-ink focus-visible:outline-none"
                />
                {option.label}
              </label>
            );
          })}
        </div>
        {errors[name] ? (
          <p id={`${ids[name]}-error`} className={errorClass}>
            {errors[name]}
          </p>
        ) : null}
      </fieldset>
    );
  }

  return (
    <form action={formAction} onSubmit={onSubmit} noValidate aria-busy={pending || undefined} className="flex flex-col gap-7.5">
      {brand}
      <p className="text-emphasis text-ink">{intro}</p>
      <ErrorSummary
        ref={summaryRef}
        errors={errors}
        fields={shortFields.map((name) => ({
          id: name === "engagement" || name === "start" ? `${ids[name]}-${(name === "engagement" ? options.engagement : options.start)[0]?.value}` : ids[name],
          name,
          label: fields[name].label,
        }))}
        copy={chrome}
      />
      <div className="grid gap-5 md:grid-cols-2">
        {text("name", { autoComplete: "name" })}
        {text("email", { type: "email", autoComplete: "email", inputMode: "email" })}
        {text("company", { autoComplete: "organization" })}
        {text("roles")}
      </div>
      {text("location")}
      {chips("engagement", options.engagement)}
      {chips("start", options.start)}
      <div className="flex flex-col gap-2.5">
        <label htmlFor={ids.details} className={labelClass}>
          {fields.details.label} <span className="text-ink/70">{chrome.optional}</span>
        </label>
        <textarea
          id={ids.details}
          name="details"
          rows={5}
          maxLength={limits.details}
          defaultValue={state.values.details ?? ""}
          readOnly={pending}
          aria-invalid={errors.details ? true : undefined}
          aria-describedby={describe("details")}
          className={cn(fieldClass, "h-31.25 resize-none py-3")}
        />
        {errors.details ? (
          <p id={`${ids.details}-error`} className={errorClass}>
            {errors.details}
          </p>
        ) : null}
      </div>
      <SpamFields label={chrome.honeypotLabel} elapsedRef={elapsedRef} />
      <FormStatus ref={statusRef} state={pending ? "submitting" : failed ? "error" : "idle"} message={statusMessage} link={failed ? outcome.directEmail : undefined} />
      <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
        <p className="max-w-60 text-small text-ink">
          {outcome.consent.text}{" "}
          <NextLink href={outcome.consent.link.href} className="underline underline-offset-4">
            {outcome.consent.link.label}
          </NextLink>
          .
        </p>
        <Button type="submit" variant="primary" loading={pending} aria-disabled={pending || undefined}>
          {pending ? chrome.submitting : state.status === "error" ? chrome.retry : outcome.submitLabel}
        </Button>
      </div>
    </form>
  );
}
