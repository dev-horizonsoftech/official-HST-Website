import { candidateForm } from "@/content/forms";
import { jobSeekers } from "@/content/jobSeekers";
import { skillAreas } from "@/content/skillAreas";
import { resolveText, shown } from "@/lib/content";
import { candidateFormCopy, type CandidateFormCopy, type ChoiceOption } from "@/lib/forms/copy";

/**
 * CandidateForm copy for the apply and submit-resume pages: the shared form
 * copy plus each page's own success text, delivery error and consent line
 * (docs/copy-v2/jobs.md and system.md). Every fact is resolved here, strictly,
 * so the client form receives plain strings only.
 */
export function candidateCopy(mode: "job" | "resume", roleTitle = ""): CandidateFormCopy {
  const base = candidateFormCopy(mode);
  const source = mode === "job" ? candidateForm.apply : candidateForm.resume;
  const page = mode === "job" ? jobSeekers.apply : jobSeekers.resume;
  return {
    ...base,
    outcome: {
      ...base.outcome,
      successBody: resolveText(source.success.body).replace("{title}", roleTitle),
      successLink: source.successLink,
      error: source.error,
      consent: page.consent,
    },
  };
}

/** Skill area options for the resume form: confirmed areas only ("Other" is always added by the form). */
export function confirmedSkillOptions(): ChoiceOption[] {
  return shown(skillAreas).map((area) => ({ value: area.slug, label: area.name }));
}
