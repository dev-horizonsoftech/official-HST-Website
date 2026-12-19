"use client";

import { useActionState, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { submitApplication } from "@/app/actions/application";
import { limits, resumeAccept } from "@/lib/forms/limits";
import { errorMessage } from "@/lib/forms/messages";
import type { ApplicationField } from "@/lib/forms/schemas";
import { initialFormState } from "@/lib/forms/state";
import { controlClass, describedBy, fileClass, FormField, SelectChevron, selectClass, textareaClass } from "./FormField";
import { ErrorSummary, FormCard, FormFootnote, Reassurance, SpamFields, SubmitButton, SuccessPanel, useFormFeedback } from "./FormParts";
import { FormStatus } from "./FormStatus";
import type { FieldCopy, FormChromeCopy, FormOutcomeCopy } from "@/lib/forms/copy";

type ApplicationFormProps = {
  fields: Record<ApplicationField, FieldCopy>;
  /** Open roles. The role select renders only when there is at least one. */
  roles: readonly { slug: string; title: string }[];
  /** Label of the "no specific role" option. */
  generalRoleLabel: string;
  defaultRole?: string;
  outcome: FormOutcomeCopy;
  chrome: FormChromeCopy;
  /** Under the submit: at most 120 characters, a confirmed promise only. */
  reassurance?: string;
  /**
   * Applying for one role (components.md H2): the role goes in a hidden field
   * and a read-only "Applying for: {title}" row shows at the top; the role
   * select is not rendered.
   */
  jobRef?: { value: string; title: string; label: string };
};

const fieldIds: Record<ApplicationField, string> = {
  name: "apply-name",
  email: "apply-email",
  phone: "apply-phone",
  link: "apply-link",
  role: "apply-role",
  resume: "apply-resume",
  message: "apply-message",
};

/** Focus order follows docs/copy/careers.md, with the role select (when roles exist) after the link. */
const order: readonly ApplicationField[] = ["name", "email", "phone", "link", "role", "resume", "message"];

/**
 * General application (design pages.md 8.3, fields per docs/copy/careers.md).
 * The resume is checked for type and size on the server and is not stored.
 * Works without JavaScript; a chosen file must be picked again after a round
 * trip, since browsers cannot refill a file input. With JavaScript, a file over
 * the size limit is caught here: a body over the server-action cap would fail
 * before the action runs and lose the form.
 */
export function ApplicationForm({
  fields,
  roles,
  generalRoleLabel,
  defaultRole,
  outcome,
  chrome,
  reassurance,
  jobRef,
}: ApplicationFormProps) {
  const [state, formAction, pending] = useActionState(submitApplication, initialFormState<ApplicationField>());
  const { summaryRef, statusRef, successRef, elapsedRef, stampElapsed } = useFormFeedback(state);
  const showRoles = roles.length > 0 && !jobRef;
  const resumeRef = useRef<HTMLInputElement>(null);
  const [resumeTooLarge, setResumeTooLarge] = useState(false);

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
    if (resumeTooLarge) {
      event.preventDefault();
      resumeRef.current?.focus();
      return;
    }
    stampElapsed();
  }

  function onResumeChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    setResumeTooLarge(file !== undefined && file.size > limits.resumeBytes);
  }

  const errors = resumeTooLarge
    ? { ...state.errors, resume: errorMessage("resume", "file_size", fields.resume) }
    : state.errors;

  const failed = state.status === "error" || state.status === "not_configured";
  const statusMessage = pending
    ? chrome.submitting
    : state.status === "not_configured"
      ? outcome.notLive
      : state.status === "error"
        ? outcome.error
        : undefined;

  function aria(name: ApplicationField) {
    const error = errors[name];
    return {
      id: fieldIds[name],
      name,
      // The resume is required only when no link is given, so it carries no aria-required.
      "aria-required": (!fields[name].optional && name !== "resume") || undefined,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": describedBy(fieldIds[name], { help: fields[name].help, error }),
    };
  }

  function text(name: ApplicationField) {
    return {
      ...aria(name),
      defaultValue: state.values[name] ?? "",
      readOnly: pending,
      required: !fields[name].optional,
    };
  }

  function field(name: ApplicationField) {
    return {
      id: fieldIds[name],
      label: fields[name].label,
      optional: fields[name].optional,
      optionalLabel: chrome.optional,
      help: fields[name].help,
      error: errors[name],
    };
  }

  const visibleFields = order.filter((name) => name !== "role" || showRoles);

  return (
    <FormCard>
    <form action={formAction} onSubmit={onSubmit} noValidate aria-busy={pending || undefined} className="flex flex-col gap-y-6">
      {jobRef ? (
        <p className="meta">
          {jobRef.label}: <span className="text-foreground">{jobRef.title}</span>
          <input type="hidden" name="role" value={jobRef.value} />
        </p>
      ) : null}

      <ErrorSummary
        ref={summaryRef}
        errors={errors}
        fields={visibleFields.map((name) => ({ id: fieldIds[name], name, label: fields[name].label }))}
        copy={chrome}
      />

      <FormField {...field("name")}>
        <input {...text("name")} type="text" autoComplete="name" maxLength={limits.name} className={controlClass} />
      </FormField>

      <div className="grid grid-cols-1 gap-x-6 gap-y-6 md:grid-cols-2">
        <FormField {...field("email")}>
          <input
            {...text("email")}
            type="email"
            autoComplete="email"
            inputMode="email"
            maxLength={limits.email}
            className={controlClass}
          />
        </FormField>
        <FormField {...field("phone")}>
          <input {...text("phone")} type="tel" autoComplete="tel" maxLength={limits.phone} className={controlClass} />
        </FormField>
      </div>

      <FormField {...field("link")}>
        <input
          {...text("link")}
          type="url"
          inputMode="url"
          autoComplete="url"
          maxLength={limits.link}
          className={controlClass}
        />
      </FormField>

      {showRoles ? (
        <FormField {...field("role")}>
          <div className="relative">
            <select
              {...aria("role")}
              defaultValue={state.values.role ?? defaultRole ?? ""}
              className={selectClass}
            >
              <option value="">{generalRoleLabel}</option>
              {roles.map((role) => (
                <option key={role.slug} value={role.slug}>
                  {role.title}
                </option>
              ))}
            </select>
            <SelectChevron />
          </div>
        </FormField>
      ) : null}

      <FormField {...field("resume")}>
        <input
          {...aria("resume")}
          ref={resumeRef}
          type="file"
          accept={resumeAccept}
          onChange={onResumeChange}
          className={fileClass}
        />
      </FormField>

      <FormField {...field("message")}>
        <textarea {...text("message")} rows={6} maxLength={limits.message} className={textareaClass} />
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
        <Reassurance text={reassurance} />
        <FormFootnote note={outcome.note} consent={outcome.consent} />
      </div>
    </form>
    </FormCard>
  );
}
