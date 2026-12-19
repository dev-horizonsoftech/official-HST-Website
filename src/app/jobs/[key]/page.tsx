import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { jobs } from "@/content/jobs";
import { skillAreas } from "@/content/skillAreas";
import { getToday } from "@/lib/date";
import { findJobByKey, jobPath, similarJobs } from "@/lib/jobs";
import { buildMetadata } from "@/lib/metadata";
import { JobDetailNight } from "@/components/jobs/JobDetailNight";
import { jobKeyParams, jobMetaTitle } from "../_lib/routes";

/**
 * Every job page is static. With Partial Prefetching on, an unlisted key would
 * otherwise get the App Shell and a 200 before notFound() streams in; this
 * makes the first request wait, so an unknown id is a real 404 and a stale
 * slug a real 308.
 */
export const ensureStatic = "navigation";

/** Every role in src/content/jobs.ts, open or closed (closed roles keep their page for links from job boards). */
export function generateStaticParams() {
  return jobKeyParams(jobs);
}

const skillNames: Readonly<Record<string, string>> = Object.fromEntries(skillAreas.map((area) => [area.slug, area.name]));

export async function generateMetadata({ params }: PageProps<"/jobs/[key]">): Promise<Metadata> {
  const { key } = await params;
  const found = findJobByKey(key, jobs);
  if (!found) return {};
  const { job } = found;
  // Closed roles stay reachable but out of search.
  return buildMetadata({ title: jobMetaTitle(job), description: job.summary, path: jobPath(job) }, { noIndex: job.status !== "open" });
}

/** prd-jobs.md page 2, v3. JobPosting JSON-LD (open roles only, confirmed fields only) is built by JobDetailNight. */
export default async function JobPage({ params }: PageProps<"/jobs/[key]">) {
  const { key } = await params;
  const found = findJobByKey(key, jobs);
  if (!found) notFound();
  if (!found.canonical) permanentRedirect(jobPath(found.job));

  const { job } = found;
  const today = await getToday();

  return (
    <JobDetailNight job={job} today={today} skillName={skillNames[job.skillArea]} similar={similarJobs(job, jobs)} />
  );
}
