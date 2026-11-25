import type { Job, Link, RichText } from "@/content/types";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Badge } from "@/components/ui/badge";
import { BoxedCard } from "@/components/ui/card";
import { EmptyState } from "./EmptyState";

type JobListProps = {
  jobs: readonly Job[];
  /** Shown when there are no jobs. */
  empty: { title: string; body: RichText; action?: Link };
  /** Link on each card. No per-role pages at launch, so it points at the application form. */
  applyLink: Link;
};

/** Open roles, newest first; the designed empty state when there are none (design pages.md 8.1). */
export function JobList({ jobs, empty, applyLink }: JobListProps) {
  if (jobs.length === 0) return <EmptyState title={empty.title} body={empty.body} action={empty.action} />;

  const sorted = [...jobs].sort((a, b) => b.postedAt.localeCompare(a.postedAt));
  return (
    <ul className="flex flex-col gap-4">
      {sorted.map((job) => (
        <li key={job.slug}>
          <JobCard job={job} applyLink={applyLink} />
        </li>
      ))}
    </ul>
  );
}

/** One role: title, fact badges, summary, and the link to apply. */
export function JobCard({ job, applyLink }: { job: Job; applyLink: Link }) {
  return (
    <BoxedCard className="lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-8">
      <div className="lg:col-span-6">
        <h3 className="text-h3">{job.title}</h3>
        <p className="mt-3 max-w-prose text-soft">{job.summary}</p>
      </div>
      <ul className="mt-3 flex flex-wrap gap-2 lg:col-span-4 lg:mt-1">
        <li>
          <Badge>{job.location}</Badge>
        </li>
        <li>
          <Badge>{job.type}</Badge>
        </li>
      </ul>
      <div className="mt-4 lg:col-span-2 lg:mt-0 lg:justify-self-end">
        <ArrowLink href={applyLink.href}>
          {applyLink.label}
          <span className="sr-only">: {job.title}</span>
        </ArrowLink>
      </div>
    </BoxedCard>
  );
}
