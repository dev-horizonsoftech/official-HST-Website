import Link from "next/link";
import { FileUp, MessageCircleQuestion, Plus, Search, ShieldAlert, type LucideIcon } from "lucide-react";
import { company } from "@/content/company";
import { home } from "@/content/home";
import { indexLabel } from "@/lib/content";
import { Wordmark } from "@/components/layout/Wordmark";
import { ButtonLink } from "@/components/ui/button";
import { MediaSlot } from "@/components/ui/media-slot";
import { revealedItems, UnconfirmedTag } from "@/components/sections/Unconfirmed";
import { TwoToneHeading } from "./TwoToneHeading";

const icons: Record<(typeof home.seekers.rows)[number]["icon"], LucideIcon> = {
  search: Search,
  resume: FileUp,
  faq: MessageCircleQuestion,
  shield: ShieldAlert,
};

/**
 * 4. The job-seeker block as reference A's green team panel (measured live): panel
 * inset 20px, radius 40, padding 120 0; wordmark, 80px two-tone h2 (750 wide);
 * two columns of 115px-pitch rows (80px round mark, 20px name, index and a 20px
 * cream plus); 120px below, an 847x564 photo (radius 30) with the 45px h3, 17px
 * line and dark pill bottom-aligned beside it. Text on the green is ink, the
 * lighter tone ink at 70% (spec section 5, rule 3).
 */
export function HomeSeekers() {
  const { seekers } = home;
  const points = revealedItems(seekers.points);

  return (
    <section
      aria-labelledby={`${seekers.id}-heading`}
      className="relative z-10 panel-frame bg-green px-[calc(var(--spacing-gutter)-var(--spacing-frame))] py-section text-ink"
    >
      <div className="mx-auto max-w-page">
        <Wordmark name={company.name} variant="on-green" />
        <TwoToneHeading
          id={`${seekers.id}-heading`}
          text={seekers.heading}
          restClassName="text-ink/70"
          className="mt-5 max-w-187.5 text-h2"
        />

        <ul className="mt-22.5 grid gap-x-7 md:grid-cols-2">
          {seekers.rows.map((row, index) => {
            const Icon = icons[row.icon];
            return (
              <li key={row.href} className="border-b border-ink/15">
                <Link href={row.href} className="group/row flex items-center gap-5 rounded-lg py-4.375 md:gap-7.5">
                  <span aria-hidden="true" className="grid size-15 shrink-0 place-items-center rounded-full bg-cream md:size-20">
                    <Icon className="size-6.5" strokeWidth={1.5} />
                  </span>
                  <span className="min-w-0 flex-1 text-h4 underline-offset-4 group-hover/row:underline">{row.label}</span>
                  <span aria-hidden="true" className="text-small text-ink/70">
                    {indexLabel(index + 1)}
                  </span>
                  <span
                    aria-hidden="true"
                    className="grid size-5 shrink-0 place-items-center rounded-full bg-cream transition-transform duration-(--dur-base) ease-snap motion-safe:group-hover/row:rotate-90"
                  >
                    <Plus className="size-3" strokeWidth={2.5} />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-section grid items-end gap-10 lg:grid-cols-[847fr_423fr] lg:gap-12.5">
          <div className="aspect-[847/564] overflow-clip rounded-lg">
            <MediaSlot slot="seekers" />
          </div>
          <div className="flex max-w-105.75 flex-col items-start">
            <h3 className="text-heading-lg">{seekers.blockHeading}</h3>
            <p className="mt-5 text-lead text-ink/80">{seekers.blockLine}</p>
            {points.length > 0 ? (
              <ul className="mt-5 flex flex-col gap-2 text-body">
                {points.map((point) => (
                  <li key={point.text}>
                    {point.text}
                    {point.unconfirmed ? <UnconfirmedTag className="ml-1" /> : null}
                  </li>
                ))}
              </ul>
            ) : null}
            <ButtonLink href={seekers.cta.href} variant="primary" className="mt-7.5">
              {seekers.cta.label}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
