import { jobSeekers } from "@/content/jobSeekers";
import { resolveText, shown } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { CandidateForm } from "@/components/forms/CandidateForm";
import { NightBlocks, PageHero, RowList } from "@/components/home/night";
import { FormSplit } from "@/components/sections";
import { FraudNotice } from "../_components/Notices";
import { candidateCopy, confirmedSkillOptions } from "../_lib/forms";

export const metadata = buildMetadata(jobSeekers.resume.meta);

/**
 * prd-jobs.md page 4: the general resume submission when no posted role fits.
 * pages.md section 2: night hero, FormSplit (`forms.candidateForm`) on day, then RowList (what
 * happens next), which renders only with at least two confirmed steps (strict gate, HS-089; the
 * C2 steps are gated). Task surface: no scroll effects.
 */
export default function SubmitResumePage() {
  const { resume } = jobSeekers;
  const steps = shown(resume.next.steps).map((step) => ({ title: step.text }));

  return (
    <NightBlocks>
      <PageHero id="resume-title" label={resume.eyebrow} title={resume.h1} lead={resolveText(resume.lead)} />

      <FormSplit
        id="resume-form-title"
        anchor="resume-form"
        label={resume.eyebrow}
        title={resume.formHeading}
        aside={<FraudNotice />}
      >
        <CandidateForm copy={candidateCopy("resume")} skillAreas={confirmedSkillOptions()} />
      </FormSplit>

      {steps.length >= 2 ? (
        <RowList
          tone="night"
          head={{ id: `${resume.next.id}-title`, label: resume.eyebrow, title: resume.next.heading }}
          rows={steps}
        />
      ) : null}
    </NightBlocks>
  );
}
