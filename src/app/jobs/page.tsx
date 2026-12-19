import { Suspense, type ReactNode } from "react";
import type { Metadata } from "next";
import { jobBoardUi, jobs } from "@/content/jobs";
import { jobNotices, jobSeekers } from "@/content/jobSeekers";
import { skillAreas } from "@/content/skillAreas";
import { getToday } from "@/lib/date";
import { resolveText } from "@/lib/content";
import { emptyJobQuery, hasFilters, openJobs, parseJobQuery, type JobQuery, type SearchParamsInput } from "@/lib/jobs";
import { buildMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";
import { JobList } from "@/components/jobs/JobList";
import { JobSearchBar } from "@/components/jobs/JobSearchBar";
import {
  BlockHead,
  CloseBand,
  Grain,
  Hairlines,
  NightBlocks,
  PageHero,
  RowList,
  toneClass,
  type RowItem,
} from "@/components/home/night";
import { faqTeaserLinks, openRoleCount } from "./_lib/routes";

/*
 * /jobs (prd-jobs.md page 1; v3 per docs/design/v3/pages.md): the night PageHero, the board on
 * day, the "before you apply" rows and the resume close band. The unfiltered list, or the empty
 * state, is in the static HTML. Filtered views read searchParams, which Cache Components renders
 * at request time inside <Suspense>; the fallback is the full unfiltered board, so a visitor
 * without JavaScript always sees the roles. Every control is a plain GET form to /jobs.
 */

const skillSlugs = skillAreas.map((area) => area.slug);
/** Every area's name, confirmed or not: a job naming an area is the evidence for showing it (prd-jobs.md). */
const skillNames = Object.fromEntries(skillAreas.map((area) => [area.slug, area.name]));

export async function generateMetadata({ searchParams }: PageProps<"/jobs">): Promise<Metadata> {
  const base = buildMetadata(jobSeekers.list.meta);
  // With no roles there is nothing to filter: keep the page fully static.
  if (openJobs(jobs).length === 0) return base;
  const query = parseJobQuery(await searchParams, skillSlugs);
  const narrowed = hasFilters(query) || query.sort !== emptyJobQuery.sort || query.page > 1;
  // Filtered URLs: noindex, follow; the canonical stays /jobs (from buildMetadata).
  return narrowed ? { ...base, robots: { index: false, follow: true } } : base;
}

/** The teaser questions that are visible on /jobs/faq, then the fraud alert (strict gate: no review tags here). */
function beforeYouApplyRows(): RowItem[] {
  const { faqTeaser } = jobSeekers.list;
  const { fraud } = jobNotices;
  const fraudLine = [resolveText(fraud.sentence), resolveText([fraud.domainSentence])].filter(Boolean).join(" ");
  return [
    ...faqTeaserLinks()
      .filter((link) => link.answer.length > 0)
      .map((link) => ({ title: link.label, kind: faqTeaser.kinds.question, description: link.answer })),
    { title: fraud.link.label, kind: faqTeaser.kinds.safety, description: fraudLine, href: fraud.link.href },
  ];
}

export default async function JobsPage({ searchParams }: PageProps<"/jobs">) {
  const { list, resumeLink } = jobSeekers;
  const today = await getToday();
  const openCount = openJobs(jobs).length;
  const { board, empty } = jobBoardUi;
  const count = openRoleCount(openCount);

  return (
    <>
      <PageHero
        id="jobs-title"
        label={count ? `${list.eyebrow} · ${count}` : list.eyebrow}
        title={list.h1}
        lead={list.lead}
        doors={[resumeLink]}
      />
      <NightBlocks>
        {openCount === 0 ? (
          <RowList
            head={{ id: `${board.id}-heading`, label: board.label, title: empty.none.title }}
            rows={[]}
            empty={empty.none.body}
          />
        ) : (
          <BoardSection>
            <Suspense fallback={<JobBoard query={emptyJobQuery} today={today} />}>
              <FilteredJobBoard searchParams={searchParams} today={today} />
            </Suspense>
          </BoardSection>
        )}

        <RowList
          head={{ id: `${list.faqTeaser.id}-heading`, label: list.faqTeaser.label, title: list.faqTeaser.heading }}
          rows={beforeYouApplyRows()}
          cta={list.faqTeaser.all}
        />

        <CloseBand
          head={{
            id: `${list.resumePrompt.id}-heading`,
            label: list.resumePrompt.label,
            title: list.resumePrompt.heading,
            blurb: list.resumePrompt.body,
          }}
          doors={[list.resumePrompt.action]}
        />
      </NightBlocks>
    </>
  );
}

/** The board on day: hatch label and h2, then the search bar, filters and results. */
function BoardSection({ children }: { children: ReactNode }) {
  const { board, results } = jobBoardUi;
  return (
    <section
      aria-labelledby={`${board.id}-heading`}
      data-theme="day"
      className={cn(toneClass.day, "pt-24 pb-24 md:pt-30 md:pb-30 lg:pt-[170px] lg:pb-[170px]")}
    >
      <Grain />
      <BlockHead
        id={`${board.id}-heading`}
        tone="day"
        label={board.label}
        title={results.heading}
        className="px-5 md:px-6 lg:px-10"
        spring="quick"
      />
      <div className="relative z-20 mt-14 px-5 md:px-6 lg:mt-[68px] lg:px-10">{children}</div>
      <Hairlines tone="day" />
    </section>
  );
}

async function FilteredJobBoard({ searchParams, today }: { searchParams: Promise<SearchParamsInput>; today: string }) {
  const query = parseJobQuery(await searchParams, skillSlugs);
  return <JobBoard query={query} today={today} />;
}

/** Keyword search, filters, results and states for one query. */
function JobBoard({ query, today }: { query: JobQuery; today: string }) {
  return (
    <>
      <JobSearchBar
        defaults={{ q: query.q }}
        hidden={{
          skill: query.skill,
          type: query.type,
          work: query.work,
          state: query.state ? [query.state] : [],
          sort: query.sort !== emptyJobQuery.sort ? [query.sort] : [],
        }}
        className="mb-10"
      />
      <JobList
        jobs={jobs}
        query={query}
        today={today}
        skillNames={skillNames}
        skillOrder={skillSlugs}
        resumeLink={jobSeekers.resumeLink}
        noneSecondary={jobSeekers.list.noneSecondary}
      />
    </>
  );
}
