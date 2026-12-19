"use client";

import { useActionState, type FormEvent } from "react";
import { useQueryParam } from "./useQueryParam";
import { submitRequestTalent } from "@/app/actions/request-talent";
import type { RequestTalentFormCopy } from "@/lib/forms/copy";
import { limits, ranges } from "@/lib/forms/limits";
import type { RequestTalentField } from "@/lib/forms/schemas";
import { initialFormState } from "@/lib/forms/state";
import {
  ChoiceGroup,
  choiceRowClass,
  controlClass,
  describedBy,
  FormField,
  radioClass,
  SelectChevron,
  selectClass,
  textareaClass,
} from "./FormField";
import { ErrorSummary, FormCard, FormFootnote, Reassurance, SpamFields, SubmitButton, SuccessPanel, useFormFeedback } from "./FormParts";
import { FormStatus } from "./FormStatus";

type RequestTalentFormProps = {
  /** From `requestTalentFormCopy()` (src/lib/forms/copy.ts). */
  copy: RequestTalentFormCopy;
  /** `?type=` prefill from model-page links: contract, contract-to-hire or direct-hire. */
  defaultEngagement?: string;
  /** Under the submit: at most 120 characters, a confirmed promise only. */
  reassurance?: string;
};

const fieldIds: Record<RequestTalentField, string> = {
  name: "request-name",
  email: "request-email",
  phone: "request-phone",
  company: "request-company",
  yourRole: "request-your-role",
  roles: "request-roles",
  engagement: "request-engagement",
  headcount: "request-headcount",
  location: "request-location",
  workArrangement: "request-work-arrangement",
  start: "request-start",
  details: "request-details",
};

const order: readonly RequestTalentField[] = [
  "name",
  "email",
  "phone",
  "company",
  "yourRole",
  "roles",
  "engagement",
  "headcount",
  "location",
  "workArrangement",
  "start",
  "details",
];

/**
 * The employer conversion (prd-hire-talent.md, page 5): one screen, fields
 * from the PRD table, in a form card. Works without JavaScript; values come
 * back after a round trip. Same contract as the contact form: success only
 * when delivered, `not_configured` says plainly nothing was sent.
 */
export function RequestTalentForm({ copy, defaultEngagement, reassurance }: RequestTalentFormProps) {
  const { fields, options, outcome, chrome } = copy;
  const [state, formAction, pending] = useActionState(submitRequestTalent, initialFormState<RequestTalentField>());
  const { summaryRef, statusRef, successRef, elapsedRef, stampElapsed } = useFormFeedback(state);
  const queriedType = useQueryParam("type");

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
  const statusMessage = pending
    ? chrome.submitting
    : state.status === "not_configured"
      ? outcome.notLive
      : state.status === "error"
        ? outcome.error
        : undefined;

  function aria(name: RequestTalentField) {
    const error = errors[name];
    return {
      id: fieldIds[name],
      name,
      "aria-required": !fields[name].optional || undefined,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": describedBy(fieldIds[name], { help: fields[name].help, error }),
    };
  }

  function text(name: RequestTalentField) {
    return {
      ...aria(name),
      defaultValue: state.values[name] ?? "",
      readOnly: pending,
      required: !fields[name].optional,
      placeholder: fields[name].placeholder,
    };
  }

  function field(name: RequestTalentField) {
    return {
      id: fieldIds[name],
      label: fields[name].label,
      optional: fields[name].optional,
      optionalLabel: chrome.optional,
      help: fields[name].help,
      error: errors[name],
    };
  }

  // `?type=` prefill from the model pages, read on the client; an unknown value is ignored.
  const queried = queriedType ?? defaultEngagement;
  const prefill = queried && options.engagement.some((option) => option.value === queried) ? queried : undefined;
  const engagementDefault = state.values.engagement ?? prefill ?? "";
  const workDefault = state.values.workArrangement ?? "";

  return (
    <FormCard>
      <form action={formAction} onSubmit={onSubmit} noValidate aria-busy={pending || undefined} className="flex flex-col gap-y-6">
        <ErrorSummary
          ref={summaryRef}
          errors={errors}
          fields={order.map((name) => ({
            id: name === "workArrangement" ? `${fieldIds[name]}-${options.workArrangement[0]?.value}` : fieldIds[name],
            name,
            label: fields[name].label,
          }))}
          copy={chrome}
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <FormField {...field("name")}>
            <input {...text("name")} type="text" autoComplete="name" maxLength={limits.name} className={controlClass} />
          </FormField>
          <FormField {...field("email")}>
            <input {...text("email")} type="email" autoComplete="email" inputMode="email" maxLength={limits.email} className={controlClass} />
          </FormField>
          <FormField {...field("phone")}>
            <input {...text("phone")} type="tel" autoComplete="tel" maxLength={limits.phone} className={controlClass} />
          </FormField>
          <FormField {...field("company")}>
            <input {...text("company")} type="text" autoComplete="organization" maxLength={limits.company} className={controlClass} />
          </FormField>
          <FormField {...field("yourRole")}>
            <input {...text("yourRole")} type="text" autoComplete="organization-title" maxLength={limits.yourRole} className={controlClass} />
          </FormField>
          <FormField {...field("roles")}>
            <input {...text("roles")} type="text" maxLength={limits.roles} className={controlClass} />
          </FormField>
          <FormField {...field("engagement")}>
            <div className="relative">
              <select
                // Remounts once when a prefill arrives after hydration, so the uncontrolled default applies.
                key={state.values.engagement ? "submitted" : (prefill ?? "none")}
                {...aria("engagement")}
                required
                defaultValue={engagementDefault} className={selectClass}>
                <option value="">{options.placeholder}</option>
                {options.engagement.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <SelectChevron />
            </div>
          </FormField>
          <FormField {...field("headcount")}>
            <input
              {...text("headcount")}
              type="number"
              inputMode="numeric"
              min={ranges.headcount.min}
              max={ranges.headcount.max}
              step={1}
              className={controlClass}
            />
          </FormField>
        </div>

        <FormField {...field("location")}>
          <input {...text("location")} type="text" maxLength={limits.location} className={controlClass} />
        </FormField>

        <ChoiceGroup
          id={fieldIds.workArrangement}
          legend={fields.workArrangement.label}
          optional={fields.workArrangement.optional}
          optionalLabel={chrome.optional}
          error={errors.workArrangement}
        >
          {options.workArrangement.map((option) => {
            const id = `${fieldIds.workArrangement}-${option.value}`;
            return (
              <label key={option.value} htmlFor={id} className={choiceRowClass}>
                <input
                  id={id}
                  type="radio"
                  name="workArrangement"
                  value={option.value}
                  defaultChecked={workDefault === option.value}
                  className={radioClass}
                />
                {option.label}
              </label>
            );
          })}
        </ChoiceGroup>

        <FormField {...field("start")}>
          <div className="relative md:max-w-sm">
            <select {...aria("start")} required defaultValue={state.values.start ?? ""} className={selectClass}>
              <option value="">{options.placeholder}</option>
              {options.start.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <SelectChevron />
          </div>
        </FormField>

        <FormField {...field("details")}>
          <textarea {...text("details")} rows={6} maxLength={limits.details} className={textareaClass} />
        </FormField>

        <SpamFields label={chrome.honeypotLabel} elapsedRef={elapsedRef} />

        <FormStatus
          ref={statusRef}
          state={pending ? "submitting" : failed ? "error" : "idle"}
          message={statusMessage}
          link={failed ? outcome.directEmail : undefined}
        />

        <div className="flex flex-col gap-4">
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
