import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { jobs, jobTerms } from "@/content/jobs";
import { jobSeekers } from "@/content/jobSeekers";
import { findJobByKey, jobPath, locationLabel } from "@/lib/jobs";
import { buildMetadata } from "@/lib/metadata";
import { CandidateForm } from "@/components/forms/CandidateForm";
import { NightBlocks, PageHero } from "@/components/home/night";
import { ArrowLink } from "@/components/ui/arrow-link";
import { FormSplit } from "@/components/sections";
import { EeoJobFooter, FraudNotice } from "../../_components/Notices";
import { candidateCopy } from "../../_lib/forms";
import { applyMetaTitle, jobKeyParams } from "../../_lib/routes";

/** Static like the job page: unknown ids are real 404s, stale slugs real 308s. */
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return jobKeyParams(jobs);
}

export async function generateMetadata({ params }: PageProps<"/jobs/[key]/apply">): Promise<Metadata> {
  const { key } = await params;
  const found = findJobByKey(key, jobs);
  if (!found) return {};
  const { job } = found;
  // Apply pages are never indexed (prd-jobs.md page 3).
  return buildMetadata(
    { title: applyMetaTitle(job), description: jobSeekers.apply.meta.description, path: `${jobPath(job)}/apply` },
    { noIndex: true },
  );
}

/** prd-jobs.md page 3: one screen, no account. The form posts to actions/apply.ts, which re-checks the role is open. */
export default async function ApplyPage({ params }: PageProps<"/jobs/[key]/apply">) {
  const { key } = await params;
  const found = findJobByKey(key, jobs);
  if (!found) notFound();
  if (!found.canonical) permanentRedirect(`${jobPath(found.job)}/apply`);

  const { job } = found;
  const { apply } = jobSeekers;
  const open = job.status === "open";
  const roleLine = `${locationLabel(job)}${jobTerms.separator}${jobTerms.engagement[job.engagementType]}`;

  return (
    <NightBlocks>
      <PageHero
        id="apply-title"
        label={apply.eyebrow}
        title={apply.h1.replace("{title}", job.title)}
        lead={open ? apply.lead : undefined}
      />

      {/* pages.md section 2: FormSplit (`forms.candidateForm`) on day; the role line and back link sit with the head. */}
      {open ? (
        <FormSplit
          id="apply-form-title"
          anchor="apply-form"
          label={apply.eyebrow}
          title={apply.formHeading}
          blurb={roleLine}
          aside={
            <div className="flex flex-col items-start gap-8">
              <ArrowLink href={jobPath(job)}>{apply.back.label}</ArrowLink>
              <FraudNotice />
            </div>
          }
        >
          <div className="flex flex-col gap-8">
            <CandidateForm copy={candidateCopy("job", job.title)} job={{ id: job.id, title: job.title }} />
            <div className="text-small text-soft">
              <EeoJobFooter />
            </div>
          </div>
        </FormSplit>
      ) : (
        <FormSplit
          id="apply-closed-title"
          label={apply.eyebrow}
          title={apply.closed.title}
          blurb={apply.closed.body}
          aside={<ArrowLink href={apply.closed.link.href}>{apply.closed.link.label}</ArrowLink>}
        >
          {null}
        </FormSplit>
      )}
    </NightBlocks>
  );
}
