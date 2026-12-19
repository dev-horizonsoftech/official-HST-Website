import type { Job, Link, RichText } from "@/content/types";
import { openJobs } from "@/lib/jobs";
import { JobCard } from "@/components/jobs/JobCard";
import { EmptyState } from "./EmptyState";

/**
 * Compatibility shim (design v2 build plan 0): the job components moved to
 * src/components/jobs/. This keeps the v1 /careers call signature compiling
 * until the route is retired (HS-033). New pages use `JobList` from
 * "@/components/jobs/JobList".
 */
export function JobList({
  jobs,
  empty,
}: {
  jobs: readonly Job[];
  empty: { title: string; body: RichText; action?: Link };
  /** v1 prop, ignored: every role now has its own page. */
  applyLink?: Link;
}) {
  const list = openJobs(jobs);
  if (list.length === 0) return <EmptyState title={empty.title} body={empty.body} action={empty.action} />;
  return (
    <ul className="flex flex-col gap-3">
      {list.map((job) => (
        <li key={job.id}>
          <JobCard job={job} today={job.reviewedAt ?? job.postedAt} variant="compact" />
        </li>
      ))}
    </ul>
  );
}

export { JobCard };
