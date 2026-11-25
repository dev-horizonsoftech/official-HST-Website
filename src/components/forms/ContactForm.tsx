"use client";

import { useActionState, type FormEvent } from "react";
import { submitContact } from "@/app/actions/contact";
import { limits } from "@/lib/forms/limits";
import type { ContactField } from "@/lib/forms/schemas";
import { initialFormState } from "@/lib/forms/state";
import { controlClass, describedBy, FormField, textareaClass } from "./FormField";
import { ErrorSummary, FormFootnote, SpamFields, SubmitButton, SuccessPanel, useFormFeedback } from "./FormParts";
import { FormStatus } from "./FormStatus";
import type { FieldCopy, FormChromeCopy, FormOutcomeCopy } from "@/lib/forms/copy";

type ContactFormProps = {
  fields: Record<ContactField, FieldCopy>;
  outcome: FormOutcomeCopy;
  chrome: FormChromeCopy;
};

const fieldIds: Record<ContactField, string> = {
  name: "contact-name",
  email: "contact-email",
  company: "contact-company",
  message: "contact-message",
};

/**
 * Contact form (design pages.md 9). Works without JavaScript: the form posts
 * to the server action and the page re-renders with the returned state.
 * Fields follow docs/copy/contact.md (four only).
 */
export function ContactForm({ fields, outcome, chrome }: ContactFormProps) {
  const [state, formAction, pending] = useActionState(submitContact, initialFormState<ContactField>());
  const { summaryRef, statusRef, successRef, elapsedRef, stampElapsed } = useFormFeedback(state);

  if (state.status === "success") {
    return (
      <SuccessPanel ref={successRef} title={outcome.successTitle} body={outcome.successBody} link={outcome.successLink} />
    );
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    if (pending) {
      event.preventDefault();
      return;
    }
    stampElapsed();
  }

  const failed = state.status === "error" || state.status === "not_configured";
  const statusMessage = pending
    ? chrome.submitting
    : state.status === "not_configured"
      ? outcome.notLive
      : state.status === "error"
        ? outcome.error
        : undefined;

  function control(name: ContactField) {
    const error = state.errors[name];
    const help = fields[name].help;
    return {
      id: fieldIds[name],
      name,
      defaultValue: state.values[name] ?? "",
      readOnly: pending,
      required: !fields[name].optional,
      "aria-required": !fields[name].optional || undefined,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": describedBy(fieldIds[name], { help, error }),
      placeholder: fields[name].placeholder,
    };
  }

  function field(name: ContactField, className?: string) {
    return {
      id: fieldIds[name],
      label: fields[name].label,
      optional: fields[name].optional,
      optionalLabel: chrome.optional,
      help: fields[name].help,
      error: state.errors[name],
      className,
    };
  }

  return (
    <form action={formAction} onSubmit={onSubmit} noValidate aria-busy={pending || undefined} className="flex flex-col gap-y-6">
      <ErrorSummary
        ref={summaryRef}
        errors={state.errors}
        fields={(Object.keys(fieldIds) as ContactField[]).map((name) => ({
          id: fieldIds[name],
          name,
          label: fields[name].label,
        }))}
        copy={chrome}
      />

      <div className="grid grid-cols-1 gap-x-6 gap-y-6 md:grid-cols-2">
        <FormField {...field("name")}>
          <input {...control("name")} type="text" autoComplete="name" maxLength={limits.name} className={controlClass} />
        </FormField>
        <FormField {...field("email")}>
          <input
            {...control("email")}
            type="email"
            autoComplete="email"
            inputMode="email"
            maxLength={limits.email}
            className={controlClass}
          />
        </FormField>
      </div>

      <FormField {...field("company")}>
        <input
          {...control("company")}
          type="text"
          autoComplete="organization"
          maxLength={limits.company}
          className={controlClass}
        />
      </FormField>

      <FormField {...field("message")}>
        <textarea {...control("message")} rows={6} maxLength={limits.message} className={textareaClass} />
      </FormField>

      <SpamFields label={chrome.honeypotLabel} elapsedRef={elapsedRef} />

      <FormStatus
        ref={statusRef}
        state={pending ? "submitting" : failed ? "error" : "idle"}
        message={statusMessage}
        link={failed ? outcome.directEmail : undefined}
      />

      <div className="flex flex-col gap-6">
        <div>
          <SubmitButton pending={pending} label={outcome.submitLabel} retry={state.status === "error"} copy={chrome} />
        </div>
        <FormFootnote note={outcome.note} consent={outcome.consent} />
      </div>
    </form>
  );
}
