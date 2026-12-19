import Link from "next/link";
import { Banknote, Briefcase, Building2, MapPin, type LucideIcon } from "lucide-react";
import { jobBoardUi, jobTerms, type JobBoardUi, type JobTerms } from "@/content/jobs";
import type { Job } from "@/content/types";
import { engagementLabel, isNewJob, jobPath, locationLabel, payLabel, postedLabel } from "@/lib/jobs";
import { cn } from "@/lib/utils";
import { Arrow } from "@/components/ui/arrow";
import { Badge } from "@/components/ui/badge";

export type JobCardProps = {
  job: Job;
  /** ISO date used for "Posted 3 days ago" and the New badge. */
  today: string;
  /** Display name of the job's skill area (from src/content/skillAreas.ts). */
  skillName?: string;
  /** "row" (results list) or "compact" (media panels, similar roles). */
  variant?: "row" | "compact";
  /** Title heading level (default 3). */
  headingLevel?: 2 | 3 | 4;
  /** Detail link (default `/jobs/{id}-{slug}`). */
  href?: string;
  terms?: JobTerms;
  /** Screen-reader labels for the facts list. */
  factLabels?: JobBoardUi["detail"]["facts"];
};

/**
 * One open role, scannable in two seconds (components.md E3, prd-jobs.md job
 * card fields). The title is the card's only link, stretched over the card;
 * facts are a dl; dates are <time>. Hover and focus only, no reveal.
 */
export function JobCard({
  job,
  today,
  skillName,
  variant = "row",
  headingLevel = 3,
  href,
  terms = jobTerms,
  factLabels = jobBoardUi.detail.facts,
}: JobCardProps) {
  const Heading = `h${headingLevel}` as "h2" | "h3" | "h4";
  const link = href ?? jobPath(job);
  const pay = payLabel(job, terms);
  const location = locationLabel(job, terms);

  const title = (
    <Heading className={cn(variant === "compact" ? "text-h4" : "mt-2 text-h3")}>
      <Link
        href={link}
        className={cn(
          "decoration-on-day decoration-1 underline-offset-[0.22em] group-hover:underline",
          "after:absolute after:inset-0 after: focus-visible:outline-none",
          "focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ring",
        )}
      >
        {job.title}
      </Link>
    </Heading>
  );

  const arrow = (
    <span aria-hidden="true" className="self-center justify-self-end">
      <Arrow
        className="transition-transform duration-(--dur-fast) ease-snap motion-safe:group-hover:translate-x-1 motion-safe:group-focus-within:translate-x-1"
      />
    </span>
  );

  if (variant === "compact") {
    return (
      <article
        data-motion="transform"
        className="group relative grid grid-cols-[1fr_auto] gap-x-4 border border-transparent bg-day p-5 transition-colors duration-(--dur-instant) hover:border-on-day focus-within:border-on-day"
      >
        <div>
          {title}
          <p className="mt-1 meta">
            {location}
            {terms.separator}
            {engagementLabel(job, terms)}
          </p>
        </div>
        {arrow}
      </article>
    );
  }

  const facts: { label: string; value: string; icon: LucideIcon }[] = [
    { label: factLabels.location, value: location, icon: MapPin },
    ...(job.remotePolicy === "remote" ? [] : [{ label: factLabels.work, value: terms.remotePolicy[job.remotePolicy], icon: Building2 }]),
    { label: factLabels.type, value: engagementLabel(job, terms), icon: Briefcase },
    ...(pay ? [{ label: factLabels.pay, value: pay, icon: Banknote }] : []),
  ];
  const date = job.reviewedAt && job.reviewedAt > job.postedAt ? job.reviewedAt : job.postedAt;

  return (
    <article
      data-motion="transform"
      className="group relative grid grid-cols-1 border border-transparent bg-day p-5 transition-colors duration-(--dur-instant) hover:border-on-day focus-within:border-on-day md:p-6 lg:grid-cols-12 lg:gap-x-8"
    >
      <header className="lg:col-span-8">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 meta">
          <span>{job.id}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={date}>{postedLabel(job, today, terms)}</time>
          {isNewJob(job, today) ? <Badge variant="accent">{terms.newBadge}</Badge> : null}
        </p>
        {title}
        <p className="mt-2 max-w-prose text-small text-on-day/90">{job.summary}</p>
        {skillName ? (
          <p className="mt-4">
            <Badge variant="outline">{skillName}</Badge>
          </p>
        ) : null}
      </header>
      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 lg:col-span-3 lg:mt-0 lg:grid-cols-1 lg:content-start">
        {facts.map((fact) => (
          <div key={fact.label} className="flex items-start gap-2 text-small">
            <fact.icon aria-hidden="true" focusable="false" size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-on-day/90" />
            <dt className="sr-only">{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
      <span className="hidden lg:col-span-1 lg:grid">{arrow}</span>
    </article>
  );
}
