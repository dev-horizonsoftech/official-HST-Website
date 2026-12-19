"use client";

import { useActionState, useState, type FormEvent } from "react";
import { useQueryParam } from "./useQueryParam";
import { submitContact } from "@/app/actions/contact";
import type { Link } from "@/content/types";
import { limits } from "@/lib/forms/limits";
import type { ContactField } from "@/lib/forms/schemas";
import { initialFormState } from "@/lib/forms/state";
import { ArrowLink } from "@/components/ui/arrow-link";
import { controlClass, describedBy, FormField, SelectChevron, selectClass, textareaClass } from "./FormField";
import { ErrorSummary, FormCard, FormFootnote, Reassurance, SpamFields, SubmitButton, SuccessPanel, useFormFeedback } from "./FormParts";
import { FormStatus } from "./FormStatus";
import type { ChoiceOption, FieldCopy, FormChromeCopy, FormOutcomeCopy } from "@/lib/forms/copy";

export type ContactTopicCopy = {
  /** Visible topics only (gated ones removed by the page). */
  options: ChoiceOption[];
  placeholder: string;
  /** Topics that make Company required; the server enforces the same list. */
  companyRequiredFor: readonly string[];
  /** Inline note under the select, per topic. Never blocks sending. */
  notes: Partial<Record<string, { text: string; links: Link[] }>>;
  /** Extra message help per topic (e.g. verification: no SSNs). */
  messageHelp: Partial<Record<string, string>>;
};

type ContactFormProps = {
  fields: Record<ContactField, FieldCopy>;
  topics: ContactTopicCopy;
  outcome: FormOutcomeCopy;
  chrome: FormChromeCopy;
  /** `?topic=` prefill (already checked against the visible options by the page). */
  defaultTopic?: string;
  /** Under the submit: at most 120 characters, a confirmed promise only. */
  reassurance?: string;
};

const fieldIds: Record<ContactField, string> = {
  topic: "contact-topic",
  name: "contact-name",
  email: "contact-email",
  company: "contact-company",
  phone: "contact-phone",
  message: "contact-message",
};

const order: readonly ContactField[] = ["topic", "name", "email", "company", "phone", "message"];

/**
 * Contact form with a topic selector (prd-company.md, page 2). Works without
 * JavaScript: the form posts to the server action, Company shows as optional
 * with its help text, and the server requires it for the listed topics. With
 * JavaScript the Company label follows the chosen topic and the topic note
 * appears under the select.
 */
export function ContactForm({ fields, topics, outcome, chrome, defaultTopic, reassurance }: ContactFormProps) {
  const [state, formAction, pending] = useActionState(submitContact, initialFormState<ContactField>());
  const { summaryRef, statusRef, successRef, elapsedRef, stampElapsed } = useFormFeedback(state);
  const [topic, setTopic] = useState<string>(state.values.topic ?? defaultTopic ?? "");
  // `?topic=` prefill, read on the client; an unknown value is ignored. Applied when it changes.
  const queried = useQueryParam("topic");
  const prefill = queried && topics.options.some((option) => option.value === queried) ? queried : undefined;
  const [appliedPrefill, setAppliedPrefill] = useState<string | undefined>(undefined);
  if (prefill !== appliedPrefill) {
    setAppliedPrefill(prefill);
    if (prefill && !state.values.topic) setTopic(prefill);
  }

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

  const companyRequired = topics.companyRequiredFor.includes(topic);
  const note = topics.notes[topic];
  const messageHelp = [fields.message.help, topics.messageHelp[topic]].filter(Boolean).join(" ") || undefined;

  // Company: required for some topics. Its help text only shows while the rule is not yet applied.
  const fieldOverrides: Partial<Record<ContactField, FieldCopy>> = {
    company: { ...fields.company, optional: !companyRequired, help: companyRequired ? undefined : fields.company.help },
    message: { ...fields.message, help: messageHelp },
  };
  const copyOf = (name: ContactField): FieldCopy => fieldOverrides[name] ?? fields[name];

  function aria(name: ContactField) {
    const error = state.errors[name];
    const copy = copyOf(name);
    return {
      id: fieldIds[name],
      name,
      "aria-required": !copy.optional || undefined,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": describedBy(fieldIds[name], { help: copy.help, error }),
    };
  }

  function control(name: ContactField) {
    const copy = copyOf(name);
    return {
      ...aria(name),
      defaultValue: state.values[name] ?? "",
      readOnly: pending,
      required: !copy.optional,
      placeholder: copy.placeholder,
    };
  }

  function field(name: ContactField, className?: string) {
    const copy = copyOf(name);
    return {
      id: fieldIds[name],
      label: copy.label,
      optional: copy.optional,
      optionalLabel: chrome.optional,
      help: copy.help,
      error: state.errors[name],
      className,
    };
  }

  return (
    <FormCard>
      <form action={formAction} onSubmit={onSubmit} noValidate aria-busy={pending || undefined} className="flex flex-col gap-y-6">
        <ErrorSummary
          ref={summaryRef}
          errors={state.errors}
          fields={order.map((name) => ({ id: fieldIds[name], name, label: copyOf(name).label }))}
          copy={chrome}
        />

        <div>
          <FormField {...field("topic")}>
            <div className="relative md:max-w-md">
              <select
                {...aria("topic")}
                required
                value={topic}
                onChange={(event) => setTopic(event.target.value)}
                className={selectClass}
              >
                <option value="">{topics.placeholder}</option>
                {topics.options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <SelectChevron />
            </div>
          </FormField>
          {note ? (
            <div className="mt-3 text-small text-soft">
              <p>{note.text}</p>
              <ul className="mt-1 flex flex-wrap gap-x-6">
                {note.links.map((link) => (
                  <li key={link.href}>
                    <ArrowLink href={link.href}>{link.label}</ArrowLink>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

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
          <FormField {...field("company")}>
            <input
              {...control("company")}
              type="text"
              autoComplete="organization"
              maxLength={limits.company}
              className={controlClass}
            />
          </FormField>
          <FormField {...field("phone")}>
            <input {...control("phone")} type="tel" autoComplete="tel" maxLength={limits.phone} className={controlClass} />
          </FormField>
        </div>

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
          <Reassurance text={reassurance} />
          <FormFootnote note={outcome.note} consent={outcome.consent} />
        </div>
      </form>
    </FormCard>
  );
}
