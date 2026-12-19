import Link from "next/link";
import type { Job, SkillArea } from "@/content/types";
import { shown } from "@/lib/content";
import { jobSearchHref, openJobs } from "@/lib/jobs";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowCircle } from "@/components/ui/arrow-circle";
import { Badge } from "@/components/ui/badge";

type SkillAreaGridProps = {
  /** Confirmed areas render (6 to 12); items with a `confirm` note are dropped. */
  areas: readonly SkillArea[];
  /** The jobs collection: open-role counts are computed, never typed by hand. */
  jobs: readonly Job[];
  /** "{count} open roles" copy, from src/content. */
  countLabel: { one: string; many: string };
  /** Search route the tiles link to (default "/jobs"). */
  basePath?: string;
};

/** Open roles per skill area (open jobs only). */
export function skillAreaCounts(jobs: readonly Job[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const job of openJobs(jobs)) counts[job.skillArea] = (counts[job.skillArea] ?? 0) + 1;
  return counts;
}

/** Skill areas as doors into the job search (components.md G6). */
export function SkillAreaGrid({ areas, jobs, countLabel, basePath = "/jobs" }: SkillAreaGridProps) {
  const visible = shown(areas);
  if (visible.length === 0) return null;
  const counts = skillAreaCounts(jobs);

  return (
    <Reveal as="ul" stagger className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {visible.map((area) => {
        const count = counts[area.slug] ?? 0;
        const countText = count > 0 ? (count === 1 ? countLabel.one : countLabel.many.replace("{count}", String(count))) : undefined;
        return (
          <Link
            key={area.slug}
            href={jobSearchHref({ skill: [area.slug] }, basePath)}
            aria-label={countText ? `${area.name}, ${countText}` : area.name}
            className="group flex h-full min-h-52 flex-col rounded-lg border border-transparent bg-stone p-6 transition-colors duration-(--dur-instant) ease-snap hover:border-foreground hover:bg-surface focus-visible:border-foreground focus-visible:bg-surface"
          >
            <span className="flex items-start justify-between gap-4">
              <span className="font-display text-title">{area.name}</span>
              <ArrowCircle />
            </span>
            <ul className="mt-auto flex flex-wrap gap-1.5 pt-6">
              {area.exampleRoles.slice(0, 6).map((role) => (
                <li key={role}>
                  <Badge variant="outline">{role}</Badge>
                </li>
              ))}
            </ul>
            {countText ? <span className="mt-4 meta">{countText}</span> : null}
          </Link>
        );
      })}
    </Reveal>
  );
}
