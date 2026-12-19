import { candidateForm, formCopy } from "@/content/forms";
import { requestTalentForm } from "@/content/hireTalent";
import type { Fact, Link, RichText } from "@/content/types";
import { confirmed, resolveText } from "@/lib/content";

/**
 * Resolved copy the pages pass to the client forms. Pages read src/content and
 * resolve every RichText and Fact here (gating unconfirmed facts) so the
 * client receives plain strings only.
 */

export type FieldCopy = {
  label: string;
  optional?: boolean;
  help?: string;
  placeholder?: string;
};

export type FormChromeCopy = {
  optional: string;
  submitting: string;
  retry: string;
  summaryOne: string;
  /** Contains "{count}". */
  summaryMany: string;
  honeypotLabel: string;
};

export type FormOutcomeCopy = {
  submitLabel: string;
  successTitle: string;
  successBody: string;
  successLink: Link;
  /** Delivery failed. */
  error: string;
  /** Valid, but delivery is not switched on yet. */
  notLive: string;
  /** mailto: fallback, only when the address is a confirmed fact. */
  directEmail?: Link;
  note?: string;
  consent: { text: string; link: Link };
};

/** Shared form chrome from src/content/forms.ts. */
export function formChrome(): FormChromeCopy {
  return {
    optional: formCopy.optional,
    submitting: formCopy.submitting,
    retry: formCopy.retry,
    summaryOne: formCopy.summary.one,
    summaryMany: formCopy.summary.many,
    honeypotLabel: formCopy.honeypotLabel,
  };
}

type OutcomeSource = {
  submitLabel: string;
  success: { title: string; body: RichText };
  successLink: Link;
  error: RichText;
  notLive: RichText;
  directEmail: { label: Fact<string | null> | string; href: Fact<string | null> };
  note?: string;
  consent: { text: string; link: Link };
};

/** A form's outcome copy with every unconfirmed fact dropped. */
export function formOutcome(source: OutcomeSource): FormOutcomeCopy {
  const label = confirmed(source.directEmail.label);
  const href = confirmed(source.directEmail.href);
  return {
    submitLabel: source.submitLabel,
    successTitle: source.success.title,
    successBody: resolveText(source.success.body),
    successLink: source.successLink,
    error: resolveText(source.error),
    notLive: resolveText(source.notLive),
    directEmail: label && href ? { label, href } : undefined,
    note: source.note,
    consent: source.consent,
  };
}

/** Field copy without content-only keys (confirm notes, server error text). */
export function fieldCopy<Field extends string>(
  fields: Record<Field, { label: string; optional?: boolean; help?: string; placeholder?: string; confirm?: string }>,
): Record<Field, FieldCopy> {
  const result = {} as Record<Field, FieldCopy>;
  for (const name of Object.keys(fields) as Field[]) {
    const { label, optional, help, placeholder } = fields[name];
    result[name] = { label, optional, help, placeholder };
  }
  return result;
}

export type ChoiceOption = { value: string; label: string };

/** Everything RequestTalentForm needs, resolved to plain strings. */
export type RequestTalentFormCopy = {
  fields: Record<keyof typeof requestTalentForm.fields, FieldCopy>;
  options: { engagement: ChoiceOption[]; workArrangement: ChoiceOption[]; start: ChoiceOption[]; placeholder: string };
  outcome: FormOutcomeCopy;
  chrome: FormChromeCopy;
};

const toOptions = (record: Readonly<Record<string, string>>): ChoiceOption[] =>
  Object.entries(record).map(([value, label]) => ({ value, label }));

/** Request-talent form copy from src/content/hireTalent.ts, unconfirmed facts dropped. */
export function requestTalentFormCopy(): RequestTalentFormCopy {
  const { options } = requestTalentForm;
  return {
    fields: fieldCopy(requestTalentForm.fields),
    options: {
      engagement: toOptions(options.engagement),
      workArrangement: toOptions(options.workArrangement),
      start: toOptions(options.start),
      placeholder: options.placeholder,
    },
    outcome: formOutcome({ ...requestTalentForm, success: requestTalentForm.success }),
    chrome: formChrome(),
  };
}

/** Everything CandidateForm needs, resolved to plain strings. */
export type CandidateFormCopy = {
  fields: Record<keyof typeof candidateForm.fields, FieldCopy>;
  options: {
    engagement: ChoiceOption[];
    work: ChoiceOption[];
    otherSkillArea: string;
    placeholder: string;
    workAuthorization: ChoiceOption[];
  };
  applyingFor: string;
  outcome: FormOutcomeCopy;
  chrome: FormChromeCopy;
};

/** Candidate form copy: "resume" (submit resume) or "job" (apply to a role). */
export function candidateFormCopy(mode: "resume" | "job"): CandidateFormCopy {
  const { options } = candidateForm;
  const outcomeSource = mode === "job" ? candidateForm.apply : candidateForm.resume;
  return {
    fields: fieldCopy(candidateForm.fields),
    options: {
      engagement: toOptions(options.engagement),
      work: toOptions(options.work),
      otherSkillArea: options.otherSkillArea,
      placeholder: options.placeholder,
      workAuthorization: [...options.workAuthorization],
    },
    applyingFor: candidateForm.applyingFor,
    outcome: formOutcome({
      ...candidateForm,
      submitLabel: outcomeSource.submitLabel,
      success: outcomeSource.success,
    }),
    chrome: formChrome(),
  };
}
