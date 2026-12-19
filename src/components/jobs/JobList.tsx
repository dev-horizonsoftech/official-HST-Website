import type { ReactNode } from "react";
import Link from "next/link";
import { jobBoardUi, jobTerms, type JobBoardUi, type JobTerms } from "@/content/jobs";
import type { Job, Link as LinkType } from "@/content/types";
import {
  clearedQuery,
  facetCounts,
  filterJobs,
  hasFilters,
  jobPath,
  jobSearchHref,
  openJobs,
  paginate,
  REMOTE_STATE,
  withoutFilter,
  type FilterGroup,
  type JobQuery,
  type SkillNames,
} from "@/lib/jobs";
import { cn } from "@/lib/utils";
import { Chip } from "@/components/ui/badge";
import { EmptyState } from "@/components/sections/EmptyState";
import { JobCard } from "./JobCard";
import { JobFilters } from "./JobFilters";
import { JobResultsRegion, JobSearchProvider } from "./JobSearchProvider";
import { JobSortSelect } from "./JobSortSelect";

export type JobListProps = {
  /** The whole collection (closed roles are dropped here). */
  jobs: readonly Job[];
  /** From `parseJobQuery(await searchParams, skillSlugs)`. */
  query: JobQuery;
  /** ISO date for posted labels and New badges. */
  today: string;
  /** Skill area slug to name (keyword matching, filter labels, card badges). */
  skillNames?: SkillNames;
  /** Skill filter order (default: by name). */
  skillOrder?: readonly string[];
  /** Search route (default "/jobs"). */
  action?: string;
  /** Detail link per job (default `/jobs/{id}-{slug}`). */
  jobHref?: (job: Job) => string;
  /** Resume route: the main action of the empty states. */
  resumeLink: LinkType;
  /** Second action when no role is open at all (e.g. the job seeker FAQ). */
  noneSecondary?: LinkType;
  /** The job feed failed (future ATS loader): shows the error state with a retry link. */
  error?: boolean;
  /** Interface copy (default src/content/jobs.ts `jobBoardUi`). */
  ui?: JobBoardUi;
  terms?: JobTerms;
};

/**
 * Search results with filters, count, sort, applied chips, pagination and the
 * empty and error states (components.md E4, prd-jobs.md page 1). A server
 * component: every control is a link or a GET form, enhanced by the client
 * filters. Task surface: no reveals, no scroll effects.
 */
export function JobList({
  jobs,
  query,
  today,
  skillNames = {},
  skillOrder,
  action = "/jobs",
  jobHref = jobPath,
  resumeLink,
  noneSecondary,
  error = false,
  ui = jobBoardUi,
  terms = jobTerms,
}: JobListProps) {
  if (error) {
    return (
      <EmptyState
        variant="error"
        headingLevel={2}
        title={ui.empty.error.title}
        body={ui.empty.error.body}
        primary={{ label: ui.empty.error.retry, href: jobSearchHref(query, action) }}
        secondary={resumeLink}
      />
    );
  }

  if (openJobs(jobs).length === 0) {
    return (
      <EmptyState
        headingLevel={2}
        field
        title={ui.empty.none.title}
        body={ui.empty.none.body}
        primary={resumeLink}
        action={noneSecondary}
      />
    );
  }

  const results = filterJobs(jobs, query, skillNames);
  const facets = facetCounts(jobs, query, skillNames, skillOrder);
  const page = paginate(results, query.page);
  const filtered = hasFilters(query);
  const countText =
    page.total === 1 ? ui.results.count.one : ui.results.count.many.replace("{count}", String(page.total));

  const chips: { group: FilterGroup; value: string; label: string }[] = [
    ...query.skill.map((value) => ({ group: "skill" as const, value, label: skillNames[value] ?? value })),
    ...query.type.map((value) => ({ group: "type" as const, value, label: terms.engagement[value] })),
    ...query.work.map((value) => ({ group: "work" as const, value, label: terms.remotePolicy[value] })),
    ...(query.state
      ? [{ group: "state" as const, value: query.state, label: query.state === REMOTE_STATE ? terms.remoteStateOption : query.state }]
      : []),
  ];

  const sortHidden: [string, string][] = [];
  if (query.q) sortHidden.push(["q", query.q]);
  for (const value of query.skill) sortHidden.push(["skill", value]);
  for (const value of query.type) sortHidden.push(["type", value]);
  for (const value of query.work) sortHidden.push(["work", value]);
  if (query.state) sortHidden.push(["state", query.state]);

  const filterProps = { action, query, facets, skillNames, resultCount: page.total, terms, copy: ui.filters };

  return (
    <JobSearchProvider>
      <div className="grid grid-cols-4 gap-x-4 md:grid-cols-8 md:gap-x-6 lg:grid-cols-12 lg:gap-x-8">
        <aside
          aria-label={ui.filters.label}
          className="hidden lg:sticky lg:top-[calc(var(--spacing-header-offset)+1rem)] lg:col-span-3 lg:block lg:self-start"
        >
          <JobFilters mode="aside" {...filterProps} />
        </aside>

        <div className="col-span-4 md:col-span-8 lg:col-span-9">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b-2 border-day-line pb-4">
            <p role="status" aria-live="polite" aria-atomic="true" className="text-ui font-semibold">
              {countText}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <div className="lg:hidden">
                <JobFilters mode="sheet" {...filterProps} />
              </div>
              <JobSortSelect
                action={action}
                sort={query.sort}
                hidden={sortHidden}
                idPrefix="job-results"
                label={ui.results.sortLabel}
                submitLabel={ui.results.sortLabel}
                options={terms.sort}
              />
            </div>
          </div>

          {chips.length > 0 ? (
            <div className="mt-4">
              <h2 className="sr-only">{ui.filters.applied}</h2>
              <ul className="flex flex-wrap items-center gap-2">
                {chips.map((chip) => (
                  <li key={`${chip.group}-${chip.value}`}>
                    <Chip
                      label={chip.label}
                      removeHref={jobSearchHref(withoutFilter(query, chip.group, chip.value), action)}
                      removeLabel={ui.filters.remove.replace("{label}", chip.label)}
                    />
                  </li>
                ))}
                <li>
                  <Link
                    href={jobSearchHref(clearedQuery(query), action)}
                    scroll={false}
                    className="inline-flex h-9 items-center px-3.5 text-small font-medium text-on-day transition-colors duration-(--dur-instant) hover:bg-day-hairline-hairline"
                  >
                    {ui.filters.clearAll}
                  </Link>
                </li>
              </ul>
            </div>
          ) : null}

          <JobResultsRegion className="mt-6">
            <h2 id="job-results-title" className="sr-only">
              {ui.results.heading}
            </h2>
            {page.total === 0 ? (
              <EmptyState
                variant="filtered"
                title={ui.empty.filtered.title}
                body={ui.empty.filtered.body}
                primary={resumeLink}
                secondary={filtered ? { label: ui.filters.clearAll, href: jobSearchHref(clearedQuery(query), action) } : undefined}
              />
            ) : (
              <ol aria-labelledby="job-results-title" className="flex flex-col gap-3">
                {page.items.map((job) => (
                  <li key={job.id}>
                    <JobCard
                      job={job}
                      today={today}
                      skillName={skillNames[job.skillArea]}
                      href={jobHref(job)}
                      terms={terms}
                      factLabels={ui.detail.facts}
                    />
                  </li>
                ))}
              </ol>
            )}
          </JobResultsRegion>

          {page.pageCount > 1 ? (
            <nav aria-label={ui.results.pagination} className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="meta">
                {ui.results.range
                  .replace("{from}", String(page.from))
                  .replace("{to}", String(page.to))
                  .replace("{total}", String(page.total))}
              </p>
              <ul className="flex flex-wrap items-center gap-2">
                {page.page > 1 ? (
                  <li>
                    <PageLink href={jobSearchHref({ ...query, page: page.page - 1 }, action)}>{ui.results.previous}</PageLink>
                  </li>
                ) : null}
                {Array.from({ length: page.pageCount }, (_, index) => index + 1).map((number) => (
                  <li key={number}>
                    <PageLink
                      href={jobSearchHref({ ...query, page: number }, action)}
                      current={number === page.page}
                      label={ui.results.page.replace("{n}", String(number))}
                    >
                      {number}
                    </PageLink>
                  </li>
                ))}
                {page.page < page.pageCount ? (
                  <li>
                    <PageLink href={jobSearchHref({ ...query, page: page.page + 1 }, action)}>{ui.results.next}</PageLink>
                  </li>
                ) : null}
              </ul>
            </nav>
          ) : null}
        </div>
      </div>
    </JobSearchProvider>
  );
}

function PageLink({
  href,
  current = false,
  label,
  children,
}: {
  href: string;
  current?: boolean;
  label?: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      aria-label={label}
      className={cn(
        "inline-flex h-11 min-w-11 items-center justify-center border px-4 text-ui transition-colors duration-(--dur-instant)",
        current ? "border-on-day bg-on-day text-day" : "border-day-line hover:border-on-day hover:bg-day-hairline",
      )}
    >
      {children}
    </Link>
  );
}

/** Route loading state (prd-jobs.md: a skeleton of 4 cards, no spinner-only state). */
export function JobListSkeleton({ label = jobBoardUi.results.loading }: { label?: string }) {
  return (
    <div role="status" aria-busy="true" aria-label={label} className="flex flex-col gap-3">
      {[0, 1, 2, 3].map((row) => (
        <div key={row} className="h-36 bg-day-hairline" />
      ))}
    </div>
  );
}
