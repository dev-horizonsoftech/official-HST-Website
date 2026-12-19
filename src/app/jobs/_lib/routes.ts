import { jobSeekers } from "@/content/jobSeekers";
import type { Job } from "@/content/types";
import { resolveText, shown } from "@/lib/content";
import { jobKey, locationLabel } from "@/lib/jobs";

/**
 * Route-level helpers for the Find Jobs pages (prd-jobs.md). Pure functions,
 * unit-tested in tests/unit/jobs-routes.test.ts.
 */

/**
 * The URL segment prerendered when there are no roles at all. Cache Components
 * requires `generateStaticParams` to return at least one param under
 * `ensureStatic = "navigation"`; this key matches no job (it fails the
 * `j` + digits id pattern), so it prerenders the 404.
 */
export const NO_JOBS_KEY = "none";

/** Static params for `/jobs/[key]` and `/jobs/[key]/apply`: every role in the file (closed ones keep their page). */
export function jobKeyParams(list: readonly Job[]): { key: string }[] {
  return list.length > 0 ? list.map((job) => ({ key: jobKey(job) })) : [{ key: NO_JOBS_KEY }];
}

/** Fits `{title}` into a template, cutting the title (never the rest) to keep the result within `max`. */
export function fitTitle(template: string, title: string, max: number): string {
  const room = max - (template.length - "{title}".length);
  if (title.length <= room) return template.replace("{title}", title);
  const cut = title.slice(0, Math.max(0, room - 1)).trimEnd();
  return template.replace("{title}", `${cut}…`);
}

/** Detail meta title: "{title} - {city, ST | Remote} | Horizon Softech", under 60 characters. */
export function jobMetaTitle(job: Job): string {
  const { template, remote, max } = jobSeekers.detail.metaTitle;
  const place = job.remotePolicy === "remote" || !job.location ? remote : locationLabel(job);
  return fitTitle(template.replace("{place}", place), job.title, max);
}

/** Apply meta title: "Apply: {title} | Horizon Softech", under 60 characters. */
export function applyMetaTitle(job: Job): string {
  return fitTitle(jobSeekers.apply.meta.titleTemplate, job.title, 60);
}

/** "1 open role" / "12 open roles"; undefined at zero (the count is hidden). */
export function openRoleCount(count: number): string | undefined {
  if (count <= 0) return undefined;
  const { one, many } = jobSeekers.list.count;
  return count === 1 ? one : many.replace("{n}", String(count));
}

/**
 * The FAQ teaser rows on /jobs: only questions visible on /jobs/faq, each with its strict-gated
 * answer (FaqSplit tabs carry no per-question anchors, so the rows link nowhere; the block's
 * button goes to /jobs/faq).
 */
export function faqTeaserLinks(): { label: string; href: string; answer: string }[] {
  const visible = new Map(
    jobSeekers.faq.groups.flatMap((group) => shown(group.items)).map((item) => [item.question, item] as const),
  );
  return jobSeekers.list.faqTeaser.questions.flatMap((entry) => {
    const item = visible.get(entry.question);
    return item ? [{ label: entry.label, href: jobSeekers.faq.meta.path, answer: resolveText(item.answer) }] : [];
  });
}
