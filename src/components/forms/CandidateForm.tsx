"use client";

import { useActionState, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { submitJobApplication } from "@/app/actions/apply";
import { submitResume } from "@/app/actions/submit-resume";
import type { CandidateFormCopy, ChoiceOption } from "@/lib/forms/copy";
import { limits, resumeAccept } from "@/lib/forms/limits";
import { errorMessage } from "@/lib/forms/messages";
import type { JobApplicationField, ResumeField } from "@/lib/forms/schemas";
import { initialFormState, type FormState } from "@/lib/forms/state";
import {
  checkboxClass,
  ChoiceGroup,
  choiceRowClass,
  controlClass,
  describedBy,
  fileClass,
  FormField,
  radioClass,
  SelectChevron,
  selectClass,
  textareaClass,
} from "./FormField";
import { ErrorSummary, FormCard, FormFootnote, Reassurance, SpamFields, SubmitButton, SuccessPanel, useFormFeedback } from "./FormParts";
import { FormStatus } from "./FormStatus";

type CandidateField = ResumeField | JobApplicationField;
type CandidateAction = (previous: FormState<CandidateField>, formData: FormData) => Promise<FormState<CandidateField>>;

type CandidateFormProps = {
  /** From `candidateFormCopy(mode)` (src/lib/forms/copy.ts). */
  copy: CandidateFormCopy;
  /**
   * Apply to this role (prd-jobs.md page 3): hidden job id, an "Applying for"
   * row, no skill area or preference questions. Without it the form is the
   * general resume submission (page 4).
   */
  job?: { id: string; title: string };
  /** Confirmed skill areas for the select; "Other" is always offered. */
  skillAreas?: readonly ChoiceOption[];
  /** Under the submit: at most 120 characters, a confirmed promise only. */
  reassurance?: string;
};

const ids: Record<CandidateField, string> = {
  jobId: "candidate-job",
  firstName: "candidate-first-name",
  lastName: "candidate-last-name",
  email: "candidate-email",
  phone: "candidate-phone",
  cityState: "candidate-city-state",
  skillArea: "candidate-skill-area",
  preferredEngagement: "candidate-engagement",
  preferredWork: "candidate-work",
  resume: "candidate-resume",
  link: "candidate-link",
  notes: "candidate-notes",
  workAuthorization: "candidate-work-authorization",
};

/**
 * Submit resume and apply to a role (prd-jobs.md pages 3 and 4), one screen,
 * no account. The resume is required, checked for type and size on the server
 * and never stored; with JavaScript a file over the limit is caught here
 * before it reaches the server-action body cap. The work-authorisation
 * question renders only once its options are confirmed in content (A5).
 */
export function CandidateForm({ copy, job, skillAreas = [], reassurance }: CandidateFormProps) {
  const { fields, options, outcome, chrome } = copy;
  const action = (job ? submitJobApplication : submitResume) as unknown as CandidateAction;
  const [state, formAction, pending] = useActionState(action, initialFormState<CandidateField>());
  const { summaryRef, statusRef, successRef, elapsedRef, stampElapsed } = useFormFeedback(state);
  const resumeRef = useRef<HTMLInputElement>(null);
  const [resumeTooLarge, setResumeTooLarge] = useState(false);
  const askAuthorization = options.workAuthorization.length > 0;

  if (state.status === "success") {
    return <SuccessPanel ref={successRef} title={outcome.successTitle} body={outcome.successBody} link={outcome.successLink} />;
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

  const errors: Partial<Record<CandidateField, string>> = resumeTooLarge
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

  function aria(name: CandidateField) {
    const error = errors[name];
    return {
      id: ids[name],
      name,
      "aria-required": !fields[name].optional || undefined,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": describedBy(ids[name], { help: fields[name].help, error }),
    };
  }

  function text(name: CandidateField) {
    return {
      ...aria(name),
      defaultValue: state.values[name] ?? "",
      readOnly: pending,
      required: !fields[name].optional,
      placeholder: fields[name].placeholder,
    };
  }

  function field(name: CandidateField) {
    return {
      id: ids[name],
      label: fields[name].label,
      optional: fields[name].optional,
      optionalLabel: chrome.optional,
      help: fields[name].help,
      error: errors[name],
    };
  }

  function checkboxes(name: "preferredEngagement" | "preferredWork", list: readonly ChoiceOption[]) {
    const chosen = (state.values[name] ?? "").split(",");
    return (
      <ChoiceGroup
        id={ids[name]}
        legend={fields[name].label}
        optional={fields[name].optional}
        optionalLabel={chrome.optional}
        help={fields[name].help}
        error={errors[name]}
      >
        {list.map((option) => {
          const id = `${ids[name]}-${option.value}`;
          return (
            <label key={option.value} htmlFor={id} className={choiceRowClass}>
              <input
                id={id}
                type="checkbox"
                name={name}
                value={option.value}
                defaultChecked={chosen.includes(option.value)}
                className={checkboxClass}
              />
              {option.label}
            </label>
          );
        })}
      </ChoiceGroup>
    );
  }

  const order: CandidateField[] = [
    ...(job ? (["jobId"] as const) : []),
    "firstName",
    "lastName",
    "email",
    "phone",
    "cityState",
    ...(job ? [] : (["skillArea", "preferredEngagement", "preferredWork"] as const)),
    "resume",
    "link",
    "notes",
    ...(askAuthorization ? (["workAuthorization"] as const) : []),
  ];
  const summaryTarget = (name: CandidateField) =>
    name === "preferredEngagement"
      ? `${ids[name]}-${options.engagement[0]?.value}`
      : name === "preferredWork"
        ? `${ids[name]}-${options.work[0]?.value}`
        : name === "workAuthorization"
          ? `${ids[name]}-${options.workAuthorization[0]?.value}`
          : name === "jobId"
            ? "candidate-applying-for"
            : ids[name];

  return (
    <FormCard>
      <form action={formAction} onSubmit={onSubmit} noValidate aria-busy={pending || undefined} className="flex flex-col gap-y-6">
        {job ? (
          <p id="candidate-applying-for" tabIndex={-1} className="meta">
            {copy.applyingFor}: <span className="text-foreground">{job.title}</span>
            <input type="hidden" name="jobId" value={job.id} />
          </p>
        ) : null}

        <ErrorSummary
          ref={summaryRef}
          errors={errors}
          fields={order.map((name) => ({ id: summaryTarget(name), name, label: fields[name].label }))}
          copy={chrome}
        />

        {job && errors.jobId ? (
          <p className="rounded-lg border border-error bg-error-soft p-4 text-small text-foreground">{errors.jobId}</p>
        ) : null}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <FormField {...field("firstName")}>
            <input {...text("firstName")} type="text" autoComplete="given-name" maxLength={limits.firstName} className={controlClass} />
          </FormField>
          <FormField {...field("lastName")}>
            <input {...text("lastName")} type="text" autoComplete="family-name" maxLength={limits.lastName} className={controlClass} />
          </FormField>
          <FormField {...field("email")}>
            <input {...text("email")} type="email" autoComplete="email" inputMode="email" maxLength={limits.email} className={controlClass} />
          </FormField>
          <FormField {...field("phone")}>
            <input {...text("phone")} type="tel" autoComplete="tel" maxLength={limits.phone} className={controlClass} />
          </FormField>
        </div>

        <FormField {...field("cityState")}>
          <input {...text("cityState")} type="text" autoComplete="address-level2" maxLength={limits.cityState} className={controlClass} />
        </FormField>

        {job ? null : (
          <>
            <FormField {...field("skillArea")}>
              <div className="relative md:max-w-md">
                <select {...aria("skillArea")} required defaultValue={state.values.skillArea ?? ""} className={selectClass}>
                  <option value="">{options.placeholder}</option>
                  {skillAreas.map((area) => (
                    <option key={area.value} value={area.value}>
                      {area.label}
                    </option>
                  ))}
                  <option value="other">{options.otherSkillArea}</option>
                </select>
                <SelectChevron />
              </div>
            </FormField>
            {checkboxes("preferredEngagement", options.engagement)}
            {checkboxes("preferredWork", options.work)}
          </>
        )}

        <FormField {...field("resume")}>
          <input
            {...aria("resume")}
            ref={resumeRef}
            type="file"
            required
            accept={resumeAccept}
            onChange={onResumeChange}
            className={fileClass}
          />
        </FormField>

        <FormField {...field("link")}>
          <input {...text("link")} type="url" inputMode="url" autoComplete="url" maxLength={limits.link} className={controlClass} />
        </FormField>

        <FormField {...field("notes")}>
          <textarea {...text("notes")} rows={5} maxLength={limits.notes} className={textareaClass} />
        </FormField>

        {askAuthorization ? (
          <ChoiceGroup id={ids.workAuthorization} legend={fields.workAuthorization.label} error={errors.workAuthorization}>
            {options.workAuthorization.map((option) => {
              const id = `${ids.workAuthorization}-${option.value}`;
              return (
                <label key={option.value} htmlFor={id} className={choiceRowClass}>
                  <input
                    id={id}
                    type="radio"
                    name="workAuthorization"
                    value={option.value}
                    defaultChecked={state.values.workAuthorization === option.value}
                    className={radioClass}
                  />
                  {option.label}
                </label>
              );
            })}
          </ChoiceGroup>
        ) : null}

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
