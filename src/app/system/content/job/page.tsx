import { Suspense } from "react";
import { previewContent as p, sampleJobs, sampleSkillNames, sampleToday } from "@/content/preview-content";
import type { Job } from "@/content/types";
import { candidateFormCopy } from "@/lib/forms/copy";
import { findJobByKey, jobKey, similarJobs } from "@/lib/jobs";
import { buildMetadata } from "@/lib/metadata";
import { CandidateForm } from "@/components/forms/CandidateForm";
import { JobDetail } from "@/components/jobs/JobDetail";
import { JobListSkeleton } from "@/components/jobs/JobList";

export const metadata = buildMetadata({ ...p.meta, path: "/system/content/job" }, { noIndex: true });

const previewJobHref = (job: Job) => `/system/content/job?key=${jobKey(job)}`;

async function Detail({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const key = typeof params.key === "string" ? params.key : jobKey(sampleJobs[2]);
  const job = (findJobByKey(key, sampleJobs) ?? findJobByKey(jobKey(sampleJobs[2]), sampleJobs))?.job as Job;
  return (
    <JobDetail
      job={job}
      today={sampleToday}
      skillName={sampleSkillNames[job.skillArea]}
      backHref="/system/content#jobs"
      similar={similarJobs(job, sampleJobs)}
      jobHref={previewJobHref}
      searchBase="/system/content"
      reassurance={p.reassurance}
      structuredData
      applySection={<CandidateForm copy={candidateFormCopy("job")} job={{ id: job.id, title: job.title }} />}
    />
  );
}

/** Job detail preview with fixtures: `?key=j9003-…`; a closed role at `?key=j9100-sample-closed-role`. */
export default function JobDetailPreviewPage(props: PageProps<"/system/content/job">) {
  return (
    <Suspense fallback={<JobListSkeleton />}>
      <Detail searchParams={props.searchParams} />
    </Suspense>
  );
}
