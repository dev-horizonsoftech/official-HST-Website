import type { ReactNode } from "react";
import { company } from "@/content/company";
import { jobBoardUi, jobTerms, type JobBoardUi, type JobTerms } from "@/content/jobs";
import type { FactItem, Job } from "@/content/types";
import { confirmed } from "@/lib/content";
import {
  formatJobDate,
  isNewJob,
  jobPath,
  jobPostingJsonLd,
  jobSearchHref,
  locationLabel,
  payLabel,
  postedLabel,
} from "@/lib/jobs";
import { absoluteUrl } from "@/lib/seo";
import { Container } from "@/components/layout/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Badge } from "@/components/ui/badge";
import { BoxedCard } from "@/components/ui/card";
import { EmptyState } from "@/components/sections/EmptyState";
import { FactRows } from "@/components/sections/FactRows";
import { Prose } from "@/components/sections/Prose";
import { StickyAsk } from "@/components/sections/StickyAsk";
import { ApplyAside } from "./ApplyAside";
import { JobCard } from "./JobCard";

export type JobDetailProps = {
  job: Job;
  /** ISO date for the posted label and New badge. */
  today: string;
  /** Display name of the job's skill area. */
  skillName?: string;
  /** "All jobs" link; pass the previous search URL to keep its query string. */
  backHref?: string;
  /**
   * The application form (ApplicationForm or CandidateForm with the job). When
   * given it renders in `section#apply` and "Apply" links to `#apply`;
   * otherwise "Apply" links to `applyHref` (default `/jobs/{key}/apply`).
   */
  applySection?: ReactNode;
  applyHref?: string;
  /** Up to 3 open roles (`similarJobs(job)`); hidden when empty. */
  similar?: readonly Job[];
  /** Detail link per similar job (default `/jobs/{id}-{slug}`). */
  jobHref?: (job: Job) => string;
  /** Search route for the closed-role "similar roles" link (default "/jobs"). */
  searchBase?: string;
  /** Reassurance under the aside button: a confirmed promise only. */
  reassurance?: string;
  /** Shared notices after the description (EEO job footer, pay note, fraud notice) from src/content. */
  legalTail?: ReactNode;
  /** JobPosting JSON-LD for open roles (default true). */
  structuredData?: boolean;
  ui?: JobBoardUi;
  terms?: JobTerms;
};

/**
 * One role in full with the apply action always in reach (components.md E6,
 * prd-jobs.md page 2). One h1; h2 per section. Task surface: no reveals; only
 * hover and the mobile StickyAsk bar move. Closed roles keep their page (links
 * from job boards) with a closed notice instead of any apply action, similar
 * roles moved up, and no JSON-LD.
 */
export function JobDetail({
  job,
  today,
  skillName,
  backHref = "/jobs",
  applySection,
  applyHref,
  similar = [],
  jobHref = jobPath,
  searchBase = "/jobs",
  reassurance,
  legalTail,
  structuredData = true,
  ui = jobBoardUi,
  terms = jobTerms,
}: JobDetailProps) {
  const open = job.status === "open";
  const applyTarget = applySection ? "#apply" : (applyHref ?? `${jobPath(job)}/apply`);
  const { facts: labels, sections } = ui.detail;
  const pay = payLabel(job, terms);
  const workAuthorization = confirmed(job.workAuthorization);
  const clientType = confirmed(job.clientType);
  const date = job.reviewedAt && job.reviewedAt > job.postedAt ? job.reviewedAt : job.postedAt;
  const jsonLd = open && structuredData ? jobPostingJsonLd(job, { name: company.name, url: company.siteUrl }, absoluteUrl) : undefined;

  const facts: FactItem[] = [
    { label: labels.location, value: locationLabel(job, terms) },
    { label: labels.work, value: terms.remotePolicy[job.remotePolicy] },
    { label: labels.type, value: terms.engagement[job.engagementType] },
    ...(job.duration && job.engagementType !== "direct-hire" ? [{ label: labels.duration, value: job.duration }] : []),
    ...(pay ? [{ label: labels.pay, value: pay }] : []),
    ...(skillName ? [{ label: labels.skill, value: skillName }] : []),
  ];

  const similarSection =
    similar.length > 0 ? (
      <section aria-labelledby="similar-roles-title" className="pb-section">
        <Container>
          <h2 id="similar-roles-title" className="text-h3 font-sans font-semibold">
            {ui.detail.similar}
          </h2>
          <ul className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {similar.map((other) => (
              <li key={other.id}>
                <JobCard job={other} today={today} variant="compact" href={jobHref(other)} terms={terms} />
              </li>
            ))}
          </ul>
        </Container>
      </section>
    ) : null;

  return (
    <article aria-labelledby="job-title">
      {jsonLd ? <JsonLd data={jsonLd} /> : null}

      <header className="pt-8 pb-12 lg:pt-12">
        <Container>
          <ArrowLink href={backHref} className="flex-row-reverse [&_svg]:rotate-180">
            {ui.detail.back}
          </ArrowLink>
          <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 meta">
            <span>
              {terms.idLabel} {job.id}
            </span>
            <span aria-hidden="true">·</span>
            <time dateTime={date} title={formatJobDate(date)}>
              {postedLabel(job, today, terms)}
            </time>
            {open && isNewJob(job, today) ? <Badge variant="accent">{terms.newBadge}</Badge> : null}
            {!open ? <Badge variant="neutral">{terms.closedBadge}</Badge> : null}
          </p>
          <h1 id="job-title" className="mt-4 max-w-[22ch] text-h1">
            {job.title}
          </h1>
          <FactRows facts={facts} variant="strip" still className="mt-10" />
          {clientType ? <p className="mt-4 text-small text-soft">{`${sections.client}: ${clientType}`}</p> : null}
          <div data-ask-sentinel="" aria-hidden="true" />
        </Container>
      </header>

      {!open ? (
        <>
          <section className="pb-section-sm lg:hidden">
            <Container>
              <EmptyState
                headingLevel={2}
                title={ui.detail.closed.title}
                body={ui.detail.closed.body}
                action={{ label: ui.detail.closed.similar, href: jobSearchHref({ skill: [job.skillArea] }, searchBase) }}
              />
            </Container>
          </section>
          {similarSection}
        </>
      ) : null}

      <section aria-label={sections.overview} className="pb-section">
        <Container>
          <div className="grid grid-cols-4 gap-x-4 md:grid-cols-8 md:gap-x-6 lg:grid-cols-12 lg:gap-x-8">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <Prose variant="article">
                <h2>{sections.overview}</h2>
                {job.description.overview.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <h2>{sections.responsibilities}</h2>
                <ul>
                  {job.description.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <h2>{sections.requirements}</h2>
                <ul>
                  {job.description.requirements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {job.description.niceToHave.length > 0 ? (
                  <>
                    <h2>{sections.niceToHave}</h2>
                    <ul>
                      {job.description.niceToHave.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </>
                ) : null}
                {workAuthorization ? (
                  <>
                    <h2>{sections.workAuthorization}</h2>
                    <p>{workAuthorization}</p>
                  </>
                ) : null}
              </Prose>
              {legalTail ? <div className="mt-12 max-w-prose border-t border-border pt-6 text-small text-soft">{legalTail}</div> : null}
            </div>
            <div className="col-span-4 mt-12 md:col-span-8 lg:col-span-4 lg:col-start-9 lg:mt-0">
              {open ? (
                <ApplyAside job={job} applyHref={applyTarget} reassurance={reassurance} copy={ui.detail.aside} terms={terms} />
              ) : (
                <BoxedCard className="hidden p-6 lg:block lg:p-6">
                  <EmptyState
                    variant="inline"
                    title={ui.detail.closed.title}
                    body=""
                    action={{ label: ui.detail.closed.similar, href: jobSearchHref({ skill: [job.skillArea] }, searchBase) }}
                  />
                </BoxedCard>
              )}
            </div>
          </div>
        </Container>
      </section>

      {open && applySection ? (
        <section id="apply" aria-labelledby="apply-title" className="pb-section">
          <Container>
            <div className="max-w-narrow">
              <h2 id="apply-title">{ui.detail.applyHeading}</h2>
              <div className="mt-10">{applySection}</div>
            </div>
          </Container>
        </section>
      ) : null}

      {open ? similarSection : null}

      {open ? <StickyAsk variant="bar" prompt={ui.detail.sticky.prompt} action={{ label: ui.detail.sticky.action, href: applyTarget }} /> : null}
    </article>
  );
}
